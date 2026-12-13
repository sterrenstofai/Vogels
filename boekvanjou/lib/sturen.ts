// Bijsturen van campagnes: met de hand vanuit het beheer, of vanzelf volgens de regel.
import { adsMode, leesAdsLog, leesInstellingen, logAds, zetActief, zetDagbudget, type Instellingen } from './ads';
import { overzicht, type Rij } from './dashboard';

const MIN_DAGBUDGET = 500; // onder vijf euro per dag heeft een campagne geen zin

export async function stuur(r: Rij, wat: 'pauzeer' | 'hervat' | 'omhoog' | 'omlaag', inst: Instellingen, door: string): Promise<string> {
  const c = r.meta;
  if (!c) throw new Error('deze campagne is niet aan Meta gekoppeld');
  if (wat === 'pauzeer' || wat === 'hervat') {
    await zetActief(c.id, wat === 'hervat');
    await logAds({ campagne: c.naam, wat: wat === 'hervat' ? 'hervat' : 'op pauze gezet', door });
    return wat === 'hervat' ? 'Hervat.' : 'Op pauze gezet.';
  }
  if (c.dagbudgetCents == null) throw new Error('het budget van deze campagne staat op de advertentieset; pas het daar aan');
  const factor = 1 + (wat === 'omhoog' ? 1 : -1) * inst.stapPct / 100;
  const nieuw = Math.max(MIN_DAGBUDGET, Math.min(inst.maxDagbudgetCents, Math.round(c.dagbudgetCents * factor)));
  if (nieuw === c.dagbudgetCents) return wat === 'omhoog' ? 'Het budget staat al op het maximum.' : 'Het budget staat al op het minimum.';
  await zetDagbudget(c.id, nieuw);
  const euro = (n: number) => '€ ' + (n / 100).toFixed(2).replace('.', ',');
  await logAds({ campagne: c.naam, wat: `dagbudget van ${euro(c.dagbudgetCents)} naar ${euro(nieuw)}`, door });
  return `Dagbudget is nu ${euro(nieuw)}.`;
}

// Draait vanuit de achtergrondtaak. Hooguit één ingreep per campagne per dag, op basis van de laatste zeven dagen.
export async function stuurAutomatisch() {
  // Eerst de goedkope controle: staat het aan? Pas dan alle cijfers ophalen.
  if (adsMode() !== 'meta' || !(await leesInstellingen()).automatisch) return 0;
  const o = await overzicht(7);
  const vandaag = new Date().toISOString().slice(0, 10);
  // Wat vandaag al is aangepast, met de hand of vanzelf, laten we tot morgen met rust.
  const alGedaan = new Set((await leesAdsLog()).filter((l) => l.at.slice(0, 10) === vandaag).map((l) => l.campagne));
  let n = 0;
  for (const r of o.rijen) {
    if (!r.meta || !r.meta.actief || alGedaan.has(r.meta.naam)) continue;
    const wat = r.advies === 'opschalen' ? 'omhoog' : r.advies === 'afbouwen' ? 'omlaag' : r.advies === 'pauzeren' ? 'pauzeer' : null;
    if (!wat) continue;
    try { const uit = await stuur(r, wat, o.instellingen, 'automatisch'); if (!/al op het/.test(uit)) n++; } catch (e) { console.error('[sturen]', e); }
  }
  return n;
}
