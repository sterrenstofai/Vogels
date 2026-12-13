import { herkomst, tel, STAPPEN_SITE, type Stap } from '@/lib/meten';
import { magDoor } from '@/lib/limiet';

// Neemt één telling aan: een stap en waar de bezoeker vandaan kwam. Verder niets.
export async function POST(req: Request) {
  if (!magDoor(req, 'meet', 60)) return new Response(null, { status: 204 });
  const b = await req.json().catch(() => null);
  if (b && (STAPPEN_SITE as readonly string[]).includes(b.stap)) await tel(b.stap as Stap, herkomst(b)).catch((e) => console.error('[meet]', e));
  return new Response(null, { status: 204 });
}
