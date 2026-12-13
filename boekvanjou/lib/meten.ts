// Tellingen van bezoek en stappen op de site, per dag en per campagne.
import { leesDocument, werkDocumentBij } from './store';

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

// Telt één stap bij in de tellers van vandaag.
export function tel(stap: Stap, h: { bron: string; campagne: string }) {
  return werkDocumentBij(`stats/${dagVan(new Date())}`, (oud) => {
    let t: DagTelling = {};
    try { t = oud ? JSON.parse(oud) : {}; } catch {}
    const namen = Object.keys(t);
    // Meer dan 300 verschillende bronnen op één dag is geen echt verkeer; de rest telt als "overig".
    const naam = t[sleutel(h)] || namen.length < 300 ? sleutel(h) : 'overig';
    const r = (t[naam] ??= { bron: h.bron, bezoek: 0, verhaal: 0, ontwerp: 0 });
    r[stap]++;
    return JSON.stringify(t);
  });
}

export const tellingVan = async (dag: string): Promise<DagTelling> => (await leesDocument<DagTelling>(`stats/${dag}`)) ?? {};
