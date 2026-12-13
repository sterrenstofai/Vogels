import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

export const dynamic = 'force-dynamic';

// Meet hoe snel de opslag op elke soort vraag antwoordt. Alleen met het geheim van de achtergrondtaak.
export async function GET(req: Request) {
  const geheim = process.env.CRON_SECRET || '';
  const gegeven = new URL(req.url).searchParams.get('s') || '';
  if (!geheim || gegeven.length !== geheim.length || !timingSafeEqual(Buffer.from(gegeven), Buffer.from(geheim))) return NextResponse.json({ fout: 'Geen toegang.' }, { status: 403 });
  const { getStore } = await import('@netlify/blobs');
  const uit: Record<string, string> = {};
  const meet = async (naam: string, werk: () => Promise<unknown>) => {
    const t = Date.now();
    const r = await Promise.race([werk().then((v) => `ok ${JSON.stringify(v)?.slice(0, 40)}`, (e) => `fout ${String(e).slice(0, 80)}`), new Promise<string>((x) => setTimeout(() => x('GEEN ANTWOORD'), 6000))]);
    uit[naam] = `${Date.now() - t} ms · ${r}`;
  };
  for (const c of ['strong', 'eventual'] as const) {
    const st = getStore({ name: 'boekvanjou', consistency: c });
    const k = `proef/${c}-${Date.now()}`;
    await meet(`${c}: lezen wat niet bestaat`, () => st.get(`${k}-nee`));
    await meet(`${c}: schrijven`, () => st.set(k, 'x'));
    await meet(`${c}: lezen wat bestaat`, () => st.get(k));
    await meet(`${c}: alleen-als-nieuw (bestaat al)`, () => st.set(k, 'y', { onlyIfNew: true }));
    await meet(`${c}: alleen-als-nieuw (nieuw)`, () => st.set(`${k}-n`, 'y', { onlyIfNew: true }));
    await meet(`${c}: met kenmerken lezen`, () => st.getWithMetadata(k).then((r) => !!r));
    await meet(`${c}: map met inhoud`, () => st.list({ prefix: 'orders/' }).then((r) => r.blobs.length));
    await meet(`${c}: lege map`, () => st.list({ prefix: `leeg-${Date.now()}/` }).then((r) => r.blobs.length));
    await meet(`${c}: wissen`, () => Promise.all([st.delete(k), st.delete(`${k}-n`)]).then(() => 'ok'));
    await meet(`${c}: wissen wat niet bestaat`, () => st.delete(`${k}-nee`));
  }
  return NextResponse.json(uit);
}
