// Tellingen van bezoek en stappen op de site, per dag en per campagne.
import { leesDocument, leesMetingen, wisMetingen, zetDocument, type Meting } from './store';

export const STAPPEN_SITE = ['bezoek', 'verhaal', 'ontwerp'] as const;
const net = (v: unknown, standaard: string) => (typeof v === 'string' && /^[\w .:\-]{1,60}$/.test(v.trim()) ? v.trim() : standaard);
export const herkomst = (v: unknown) => {
  const o = (v && typeof v === 'object' ? v : {}) as { bron?: unknown; campagne?: unknown };
  return { bron: net(o.bron, 'direct'), campagne: net(o.campagne, '') };
};
// Eén naam per campagne: de campagne als die is meegegeven, anders de bron.
export const sleutel = (h: { bron: string; campagne: string }) => h.campagne || h.bron || 'direct';

export type DagTelling = Record<string, { bron: string; bezoek: number; verhaal: number; ontwerp: number }>;
function tel(ms: Meting[]): DagTelling {
  const uit: DagTelling = {};
  for (const m of ms) {
    if (!(STAPPEN_SITE as readonly string[]).includes(m.stap)) continue;
    const r = (uit[sleutel(m)] ??= { bron: m.bron, bezoek: 0, verhaal: 0, ontwerp: 0 });
    r[m.stap as (typeof STAPPEN_SITE)[number]]++;
  }
  return uit;
}

export const dagVan = (d: Date) => d.toISOString().slice(0, 10);
export const laatsteDagen = (n: number) => Array.from({ length: n }, (_, i) => dagVan(new Date(Date.now() - (n - 1 - i) * 864e5)));

// Een afgesloten dag heeft een samenvatting; vandaag tellen we de losse gebeurtenissen.
export async function tellingVan(dag: string): Promise<DagTelling> {
  return (await leesDocument<DagTelling>(`stats/${dag}`)) ?? tel(await leesMetingen(dag));
}

// Vat afgesloten dagen samen en ruimt de losse gebeurtenissen op (draait vanuit de achtergrondtaak).
export async function vatSamen() {
  const vandaag = dagVan(new Date());
  for (const dag of laatsteDagen(4)) {
    if (dag === vandaag || (await leesDocument(`stats/${dag}`))) continue;
    const ms = await leesMetingen(dag);
    if (!ms.length) continue;
    await zetDocument(`stats/${dag}`, tel(ms));
    await wisMetingen(dag);
  }
}
