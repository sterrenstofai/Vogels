import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { COOKIE, beheerders } from '@/lib/auth';
import { newId, putRecord } from '@/lib/store';
import { magDoor } from '@/lib/limiet';

const DAG = 24 * 60 * 60;

// Inloggen als beheerder met een geheime link, voor zolang er nog geen mail verstuurd kan worden.
// Het geheim staat in ADMIN_SECRET; zonder die instelling bestaat deze ingang niet.
export async function GET(req: Request) {
  const geheim = process.env.ADMIN_SECRET || '';
  const gegeven = new URL(req.url).searchParams.get('s') || '';
  const wie = beheerders()[0];
  const nee = () => new NextResponse('Niet gevonden', { status: 404 });
  if (!magDoor(req, 'beheerlogin', 10) || geheim.length < 24 || !wie) return nee();
  if (gegeven.length !== geheim.length || !timingSafeEqual(Buffer.from(gegeven), Buffer.from(geheim))) return nee();
  const sid = newId() + newId();
  await putRecord('sessions', sid, { email: wie, exp: Date.now() + 7 * DAG * 1000 });
  const res = new NextResponse(null, { status: 303, headers: { Location: '/beheer' } });
  res.cookies.set(COOKIE, sid, { httpOnly: true, sameSite: 'lax', secure: new URL(req.url).protocol === 'https:', path: '/', maxAge: 7 * DAG });
  return res;
}
