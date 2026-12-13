import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { checkPayment } from '@/lib/orders';
import { advance } from '@/lib/pipeline';
import { stuurAutomatisch } from '@/lib/sturen';
import { vatSamen } from '@/lib/meten';
import { deleteFile, deleteFiles, deleteOrder, getOrder, listAllOrders, ruimRecordsOp, saveOrder, alsVrij } from '@/lib/store';

export const dynamic = 'force-dynamic';
const DAG = 24 * 60 * 60 * 1000;

// Draait elke paar minuten. Zet bestellingen door als de klant de pagina heeft
// dichtgedaan, en ruimt op: oude ontwerpen, onbetaalde bestellingen en foto's die te lang blijven liggen.
const TE_LAAT = Symbol('te laat');

export async function GET(req: Request) {
  const geheim = process.env.CRON_SECRET || '';
  const gegeven = new URL(req.url).searchParams.get('s') || req.headers.get('authorization')?.replace(/^Bearer /, '') || '';
  if (!geheim || gegeven.length !== geheim.length || !timingSafeEqual(Buffer.from(gegeven), Buffer.from(geheim))) return NextResponse.json({ fout: 'Geen toegang.' }, { status: 403 });

  const uit = { doorgezet: 0, verwijderd: 0, fotos: 0 };
  // Hoe lang elk onderdeel duurt, in milliseconden: handig als de taak traag wordt.
  const duur: Record<string, number> = {};
  let t = Date.now();
  const klok = (naam: string) => { duur[naam] = Date.now() - t; t = Date.now(); };
  // De taak mag hooguit twintig seconden duren; wat dan niet af is, komt de volgende keer.
  const start = Date.now();
  const opTijd = () => Date.now() - start < 20_000;
  // Elk onderdeel krijgt een eigen limiet; wat vastloopt wordt overgeslagen en genoemd.
  const traag: string[] = [];
  const binnen = async <T,>(naam: string, ms: number, werk: Promise<T>, anders: T): Promise<T> => {
    const uitkomst = await Promise.race([werk.catch((e) => { console.error(`[tick] ${naam}`, e); return anders; }), new Promise<symbol>((r) => setTimeout(() => r(TE_LAAT), ms))]);
    if (uitkomst === TE_LAAT) { traag.push(naam); console.error(`[tick] ${naam} duurde langer dan ${ms} ms`); return anders; }
    return uitkomst as T;
  };
  const alle = await binnen('lezen', 8000, listAllOrders(), []);
  klok('lezen');
  let gedaan = 0;
  const vast: string[] = [];
  for (const o of alle) {
    if (!opTijd()) break;
    gedaan++;
    const oud = Date.now() - new Date(o.createdAt).getTime();
    if ((o.status === 'draft' && oud > 7 * DAG) || (o.status === 'awaiting_payment' && oud > 14 * DAG)) {
      await binnen(`verwijderen ${o.id.slice(0, 8)}`, 5000, deleteFiles(o.id).then(() => deleteOrder(o.id)), undefined); uit.verwijderd++;
      continue;
    }
    if (o.status === 'awaiting_payment' || o.status === 'generating') {
      // Eén bestelling krijgt hooguit acht seconden; loopt ze vast, dan gaan we door met de volgende.
      const werk = alsVrij(o.id, async () => {
        let order = await getOrder(o.id);
        if (!order) return;
        order = await checkPayment(order);
        await advance(order).catch((e) => console.error('[tick]', e));
      }, async () => {});
      const opTijdKlaar = await Promise.race([werk.then(() => true, () => true), new Promise<boolean>((r) => setTimeout(() => r(false), 8000))]);
      if (opTijdKlaar) uit.doorgezet++; else { vast.push(`${o.id.slice(0, 8)} (${o.status})`); console.error(`[tick] bestelling ${o.id} liep vast in stand ${o.status}`); }
    }
    // Een foto die 90 dagen na betaling nog niet tot een boek heeft geleid, gaat weg.
    if (o.hasPhoto && ['generating', 'review', 'failed'].includes(o.status) && oud > 90 * DAG) {
      await deleteFile(o.id, 'foto.jpg');
      await saveOrder({ ...o, hasPhoto: false, refKey: undefined }); uit.fotos++;
    }
  }
  klok('bestellingen');
  if (!opTijd()) return NextResponse.json({ ...uit, afgebroken: 'bestellingen', aantal: alle.length, gedaan, vast, traag, duur });
  await binnen('opruimen', 5000, ruimRecordsOp(), undefined);
  klok('opruimen');
  if (!opTijd()) return NextResponse.json({ ...uit, afgebroken: 'opruimen', aantal: alle.length, traag, duur });
  await binnen('samenvatten', 5000, vatSamen(), undefined);
  klok('samenvatten');
  const bijgestuurd = await binnen('sturen', 6000, stuurAutomatisch(), 0);
  klok('sturen');
  return NextResponse.json({ ...uit, bijgestuurd, aantal: alle.length, vast, traag, duur });
}
