import { herkomst, dagVan, STAPPEN_SITE } from '@/lib/meten';
import { logMeting } from '@/lib/store';
import { magDoor } from '@/lib/limiet';

// Neemt één telling aan: een stap en waar de bezoeker vandaan kwam. Verder niets.
export async function POST(req: Request) {
  if (!magDoor(req, 'meet', 60)) return new Response(null, { status: 204 });
  const b = await req.json().catch(() => null);
  if (b && (STAPPEN_SITE as readonly string[]).includes(b.stap)) await logMeting(dagVan(new Date()), { stap: b.stap, ...herkomst(b) }).catch(() => {});
  return new Response(null, { status: 204 });
}
