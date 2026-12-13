// Alle cijfers voor het beheerscherm, over de laatste N dagen.
import { AANNAMES, BTW } from './pricing';
import { listAllOrders, type Order } from './store';
import { dagVan, laatsteDagen, sleutel, tellingVan } from './meten';
import { advies, adsMode, leesCampagnes, leesInstellingen, type Advies, type Campagne } from './ads';

const inPeriode = (iso: string | undefined, vanaf: string) => !!iso && iso.slice(0, 10) >= vanaf;
const UUR = 36e5;

// Wat een bestelling ons kost, in centen: echte drukprijs als die bekend is, anders de schatting.
export function kosten(o: Order) {
  const druk = o.inkoopCents ?? Math.round((AANNAMES.druk[o.format] * o.aantal + AANNAMES.verzendingNL) * 100);
  const platen = Math.round((o.platenGemaakt ?? AANNAMES.beelden) * AANNAMES.kostenPerBeeld * 100);
  return { druk, platen, betalen: Math.round(AANNAMES.betaalkosten * 100), geschat: o.inkoopCents == null };
}
export const margeVan = (o: Order) => { const k = kosten(o); return Math.round(o.totaalCents / (1 + BTW)) - k.druk - k.platen - k.betalen; };

export type Rij = { naam: string; bron: string; bezoek: number; ontwerp: number; bestellingen: number; omzetCents: number; margeCents: number; meta?: Campagne; advies: Advies };

export async function overzicht(dagen: number) {
  const dagenLijst = laatsteDagen(dagen);
  const vanaf = dagenLijst[0];
  const [orders, tellingen, instellingen] = await Promise.all([listAllOrders(), Promise.all(dagenLijst.map(tellingVan)), leesInstellingen()]);
  let campagnes: Campagne[] = [], adsFout = '';
  try { campagnes = await leesCampagnes(vanaf, dagVan(new Date())); } catch (e) { adsFout = e instanceof Error ? e.message : 'onbekende fout'; }

  const betaald = orders.filter((o) => inPeriode(o.paidAt, vanaf) && !o.refundedAt);
  const som = (f: (o: Order) => number) => betaald.reduce((s, o) => s + f(o), 0);
  const omzet = som((o) => o.totaalCents), marge = som(margeVan);
  const uitgaven = campagnes.reduce((s, c) => s + c.uitgavenCents, 0);

  const site = { bezoek: 0, verhaal: 0, ontwerp: 0 };
  const rijen = new Map<string, Rij>();
  const rij = (naam: string, bron: string) => { let r = rijen.get(naam); if (!r) rijen.set(naam, (r = { naam, bron, bezoek: 0, ontwerp: 0, bestellingen: 0, omzetCents: 0, margeCents: 0, advies: 'te weinig gegevens' })); return r; };
  for (const t of tellingen) for (const [naam, v] of Object.entries(t)) {
    site.bezoek += v.bezoek; site.verhaal += v.verhaal; site.ontwerp += v.ontwerp;
    const r = rij(naam, v.bron); r.bezoek += v.bezoek; r.ontwerp += v.ontwerp;
  }
  for (const o of betaald) { const h = o.herkomst ?? { bron: 'direct', campagne: '' }; const r = rij(sleutel(h), h.bron); r.bestellingen++; r.omzetCents += o.totaalCents; r.margeCents += margeVan(o); }

  // Het doel per bestelling: een deel van de marge die een bestelling gemiddeld oplevert.
  const margePerBestelling = betaald.length ? marge / betaald.length : Math.round((36.65 - 22) * 100);
  const doelCents = Math.round(margePerBestelling * instellingen.doelPct / 100);
  for (const c of campagnes) { const r = rij(c.id, 'meta'); r.meta = c; r.naam = c.id; r.advies = advies(c.uitgavenCents, r.bestellingen, doelCents); }

  const perDag = dagenLijst.map((dag, i) => ({
    dag,
    bezoek: Object.values(tellingen[i]).reduce((s, v) => s + v.bezoek, 0),
    bestellingen: betaald.filter((o) => o.paidAt!.slice(0, 10) === dag).length,
    omzetCents: betaald.filter((o) => o.paidAt!.slice(0, 10) === dag).reduce((s, o) => s + o.totaalCents, 0),
  }));

  const nu = Date.now(), oud = (iso: string | undefined, uren: number) => !!iso && nu - new Date(iso).getTime() > uren * UUR;
  const actie = orders.flatMap((o): { order: Order; reden: string }[] => {
    if (o.status === 'failed') return [{ order: o, reden: 'Platen maken is mislukt' }];
    if (o.status === 'generating' && oud(o.fotoAt ?? o.paidAt, 0.5)) return [{ order: o, reden: 'Platen maken duurt al langer dan een half uur' }];
    if (o.status === 'paid' && oud(o.paidAt, 48)) return [{ order: o, reden: 'Betaald, maar al twee dagen geen foto' }];
    if (o.status === 'review' && oud(o.fotoAt ?? o.paidAt, 72)) return [{ order: o, reden: 'Klaar om na te kijken, al drie dagen geen akkoord' }];
    if (o.status === 'printing' && oud(o.approvedAt, 240)) return [{ order: o, reden: 'Tien dagen bij de drukker, nog geen volgcode' }];
    return [];
  });

  const inP = (f: (o: Order) => string | undefined) => orders.filter((o) => inPeriode(f(o), vanaf)).length;
  return {
    dagen, instellingen, doelCents, adsAan: adsMode() === 'meta', adsFout,
    kpi: { omzet, bestellingen: betaald.length, marge, uitgaven, winst: marge - uitgaven, geschat: betaald.some((o) => kosten(o).geschat) },
    trechter: [
      ['Bezoek', site.bezoek], ['Verhaal bekeken', site.verhaal], ['Ontwerper geopend', site.ontwerp],
      ['Ontwerp opgeslagen', inP((o) => o.createdAt)], ['Betaald', betaald.length], ['Foto ingestuurd', inP((o) => o.fotoAt)], ['Naar de drukker', inP((o) => o.approvedAt)], ['Verzonden', inP((o) => o.shippedAt)],
    ] as [string, number][],
    perDag, actie,
    rijen: [...rijen.values()].sort((a, b) => (b.meta?.uitgavenCents ?? 0) - (a.meta?.uitgavenCents ?? 0) || b.omzetCents - a.omzetCents || b.bezoek - a.bezoek),
  };
}
