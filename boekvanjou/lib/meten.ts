// Tellingen van bezoek en stappen op de site, per dag en per campagne.
import { leesDocument, werkDocumentBij, wisDocument, zetDocument } from './store';

export const STAPPEN_SITE = ['bezoek', 'verhaal', 'ontwerp'] as const;
const net = (v: unknown, standaard: string) => (typeof v === 'string' && /^[\w .:\-]{1,60}$/.test(v.trim()) ? v.trim() : standaard);
export const herkomst = (v: unknown) => {
  const o = (v && typeof v === 'object' ? v : {}) as { bron?: unknown; campagne?: unknown };
  return { bron: net(o.bron, 'direct'), campagne: net(o.campagne, '') };
};
// Eén naam per campagne: de campagne als die is meegegeven, anders de bron.
export const sleutel = (h: { bron: string; campagne: string }) => h.campagne || h.bron || 'direct';

export type DagTelling = Record<string, { bron: string; bezoek: number; verhaal: number; ontwerp: number }>;
export type Stap = (typeof STAPPEN_SITE)[number];

export const dagVan = (d: Date) => d.toISOString().slice(0, 10);
export const laatsteDagen = (n: number) => Array.from({ length: n }, (_, i) => dagVan(new Date(Date.now() - (n - 1 - i) * 864e5)));

// De tellers van vandaag staan verdeeld over een paar documenten, zodat veel bezoek tegelijk
// niet op één slot hoeft te wachten. Een afgesloten dag wordt samengevoegd tot één document.
const DELEN = 8;
const leeg = () => ({ bezoek: 0, verhaal: 0, ontwerp: 0 });

export function tel(stap: Stap, h: { bron: string; campagne: string }) {
  const deel = Math.floor(Math.random() * DELEN);
  return werkDocumentBij(`stats/${dagVan(new Date())}-s${deel}`, (oud) => {
    let t: DagTelling = {};
    try { t = oud ? JSON.parse(oud) : {}; } catch {}
    // Meer dan 300 verschillende bronnen op één dag is geen echt verkeer; de rest telt als "overig".
    const naam = t[sleutel(h)] || Object.keys(t).length < 300 ? sleutel(h) : 'overig';
    const r = (t[naam] ??= { bron: h.bron, ...leeg() });
    r[stap]++;
    return JSON.stringify(t);
  });
}

async function delenVan(dag: string): Promise<DagTelling> {
  const uit: DagTelling = {};
  const delen = await Promise.all(Array.from({ length: DELEN }, (_, i) => leesDocument<DagTelling>(`stats/${dag}-s${i}`)));
  for (const d of delen) for (const [naam, v] of Object.entries(d ?? {})) {
    const r = (uit[naam] ??= { bron: v.bron, ...leeg() });
    for (const st of STAPPEN_SITE) r[st] += v[st] ?? 0;
  }
  return uit;
}

export const tellingVan = async (dag: string): Promise<DagTelling> => (await leesDocument<DagTelling>(`stats/${dag}`)) ?? (await delenVan(dag));

// Voegt de delen van afgesloten dagen samen (draait vanuit de achtergrondtaak).
export async function vatSamen() {
  const vandaag = dagVan(new Date());
  for (const dag of laatsteDagen(4)) {
    if (dag === vandaag || (await leesDocument(`stats/${dag}`))) continue;
    const t = await delenVan(dag);
    if (!Object.keys(t).length) continue;
    await zetDocument(`stats/${dag}`, t);
    await Promise.all(Array.from({ length: DELEN }, (_, i) => wisDocument(`stats/${dag}-s${i}`).catch(() => {})));
  }
}
