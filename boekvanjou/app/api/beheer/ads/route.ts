import { NextResponse } from 'next/server';
import { adminEmail } from '@/lib/auth';
import { overzicht } from '@/lib/dashboard';
import { stuur } from '@/lib/sturen';

// Eén campagne bijsturen vanuit het beheer.
export async function POST(req: Request) {
  const wie = await adminEmail();
  if (!wie) return NextResponse.json({ fout: 'Geen toegang.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (!['pauzeer', 'hervat', 'omhoog', 'omlaag'].includes(b.wat)) return NextResponse.json({ fout: 'Onbekende handeling.' }, { status: 400 });
  try {
    const o = await overzicht(7);
    const r = o.rijen.find((x) => x.meta?.id === String(b.id));
    if (!r) return NextResponse.json({ fout: 'Campagne niet gevonden.' }, { status: 404 });
    return NextResponse.json({ melding: await stuur(r, b.wat, o.instellingen, wie) });
  } catch (e) {
    return NextResponse.json({ fout: e instanceof Error ? e.message : 'Er ging iets mis.' }, { status: 502 });
  }
}
