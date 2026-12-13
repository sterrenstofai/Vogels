import { NextResponse } from 'next/server';
import { adminEmail } from '@/lib/auth';
import { leesInstellingen, logAds, zetInstellingen } from '@/lib/ads';

const tussen = (v: unknown, min: number, max: number, anders: number) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Math.round(Number(v)))) : anders);

export async function POST(req: Request) {
  const wie = await adminEmail();
  if (!wie) return NextResponse.json({ fout: 'Geen toegang.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const oud = await leesInstellingen();
  const nieuw = {
    automatisch: b.automatisch === true,
    maxDagbudgetCents: tussen(Number(b.maxDagbudget) * 100, 500, 100000, oud.maxDagbudgetCents),
    stapPct: tussen(b.stapPct, 5, 50, oud.stapPct),
    doelPct: tussen(b.doelPct, 10, 90, oud.doelPct),
  };
  await zetInstellingen(nieuw);
  if (nieuw.automatisch !== oud.automatisch) await logAds({ campagne: 'alle campagnes', wat: nieuw.automatisch ? 'automatisch bijsturen aangezet' : 'automatisch bijsturen uitgezet', door: wie });
  return NextResponse.json({ ok: true });
}
