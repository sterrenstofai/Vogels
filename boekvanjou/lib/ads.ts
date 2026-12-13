// Advertenties bij Meta (Instagram en Facebook): uitgaven lezen, campagnes pauzeren
// en dagbudgetten bijstellen. Met META_ADS_TOKEN en META_AD_ACCOUNT staat het aan.
// Geschreven naar de Graph API van Meta en nog niet met een echt advertentieaccount getest.
//
// Koppelen van advertentie naar bestelling gaat via het adres in de advertentie:
//   ?utm_source=meta&utm_campaign={{campaign.id}}
// Meta vult {{campaign.id}} zelf in, en dat nummer vinden wij terug bij het bezoek en de bestelling.
import { leesDocument, zetDocument } from './store';

const API = () => (process.env.META_API || 'https://graph.facebook.com').replace(/\/$/, '');
const TOKEN = () => process.env.META_ADS_TOKEN || '';
const ACCOUNT = () => (process.env.META_AD_ACCOUNT || '').replace(/^act_/, '');
export const adsMode = () => (TOKEN() && ACCOUNT() ? 'meta' : 'uit');

export type Campagne = { id: string; naam: string; actief: boolean; dagbudgetCents: number | null; uitgavenCents: number; vertoningen: number; klikken: number };

async function graph(pad: string, init?: RequestInit) {
  const res = await fetch(`${API()}/${pad}`, { ...init, headers: { Authorization: `Bearer ${TOKEN()}`, ...(init?.headers ?? {}) }, signal: AbortSignal.timeout(15000) });
  const r = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Meta ${res.status}: ${r?.error?.message ?? 'onbekende fout'}`);
  return r;
}

export async function leesCampagnes(vanaf: string, tot: string): Promise<Campagne[]> {
  if (adsMode() !== 'meta') return [];
  const bereik = encodeURIComponent(JSON.stringify({ since: vanaf, until: tot }));
  const [c, i] = await Promise.all([
    graph(`act_${ACCOUNT()}/campaigns?fields=name,effective_status,daily_budget&limit=100`),
    graph(`act_${ACCOUNT()}/insights?level=campaign&fields=campaign_id,spend,impressions,clicks&time_range=${bereik}&limit=100`),
  ]);
  const cijfers = new Map<string, { spend?: string; impressions?: string; clicks?: string }>((i.data ?? []).map((x: { campaign_id: string }) => [x.campaign_id, x]));
  return (c.data ?? []).map((x: { id: string; name: string; effective_status: string; daily_budget?: string }) => {
    const n = cijfers.get(x.id);
    return { id: x.id, naam: x.name, actief: x.effective_status === 'ACTIVE', dagbudgetCents: x.daily_budget ? Number(x.daily_budget) : null, uitgavenCents: Math.round(Number(n?.spend ?? 0) * 100), vertoningen: Number(n?.impressions ?? 0), klikken: Number(n?.clicks ?? 0) };
  });
}

const zet = (id: string, velden: Record<string, string>) => {
  if (!/^\d{5,30}$/.test(id)) throw new Error('ongeldige campagne');
  return graph(id, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(velden).toString() });
};
export const zetActief = (id: string, aan: boolean) => zet(id, { status: aan ? 'ACTIVE' : 'PAUSED' });
// Werkt voor campagnes met een budget op campagneniveau; staat het budget op de advertentieset, dan weigert Meta dit.
export const zetDagbudget = (id: string, cents: number) => zet(id, { daily_budget: String(Math.round(cents)) });

// ---- sturen ----
export type Instellingen = { automatisch: boolean; maxDagbudgetCents: number; stapPct: number; doelPct: number };
export const STANDAARD: Instellingen = { automatisch: false, maxDagbudgetCents: 5000, stapPct: 20, doelPct: 50 };
export const leesInstellingen = async (): Promise<Instellingen> => ({ ...STANDAARD, ...((await leesDocument<Partial<Instellingen>>('instellingen')) ?? {}) });
export const zetInstellingen = (i: Instellingen) => zetDocument('instellingen', i);

export type Advies = 'opschalen' | 'afbouwen' | 'pauzeren' | 'laten staan' | 'te weinig gegevens';
// De regel: een bestelling mag aan advertenties hooguit `doel` kosten. Ruim daaronder schalen we op,
// erboven bouwen we af, en wie twee keer het doel uitgeeft zonder één bestelling gaat op pauze.
export function advies(uitgavenCents: number, bestellingen: number, doelCents: number): Advies {
  if (uitgavenCents <= 0) return 'te weinig gegevens';
  if (bestellingen === 0) return uitgavenCents >= doelCents * 2 ? 'pauzeren' : 'te weinig gegevens';
  const perBestelling = uitgavenCents / bestellingen;
  // Eén of twee bestellingen zeggen nog weinig; pas oordelen als er genoeg is uitgegeven of besteld.
  if (bestellingen < 3 && uitgavenCents < doelCents * 2) return 'te weinig gegevens';
  if (perBestelling > doelCents) return 'afbouwen';
  if (bestellingen >= 3 && perBestelling <= doelCents * 0.7) return 'opschalen';
  return bestellingen >= 3 ? 'laten staan' : 'te weinig gegevens';
}

type Logregel = { at: string; campagne: string; wat: string; door: string };
export const leesAdsLog = async () => (await leesDocument<Logregel[]>('adslog')) ?? [];
export async function logAds(r: Omit<Logregel, 'at'>) {
  await zetDocument('adslog', [{ at: new Date().toISOString(), ...r }, ...(await leesAdsLog())].slice(0, 60));
}
