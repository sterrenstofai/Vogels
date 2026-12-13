import { NextResponse } from 'next/server';
import { checkPayment, getOrder, publicView } from '@/lib/orders';
import { advance } from '@/lib/pipeline';
import { alsVrij } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  // Is een ander verzoek al met deze bestelling bezig, dan tonen we alleen de stand van nu.
  const stand = async () => { const o = await getOrder(id); return o ? publicView(o) : null; };
  const view = await alsVrij(id, async () => {
    let order = await getOrder(id);
    if (!order) return null;
    order = await checkPayment(order);
    try {
      order = await advance(order);
    } catch (e) {
      console.error('[pipeline]', e);
    }
    return publicView(order);
  }, stand);
  if (!view) return NextResponse.json({ fout: 'Bestelling niet gevonden.' }, { status: 404 });
  return NextResponse.json(view, { headers: { 'Cache-Control': 'no-store' } });
}
