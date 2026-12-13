// Maakt één plaat met Google Gemini. Dit is een achtergrondfunctie: Netlify antwoordt
// meteen en laat het werk tot een kwartier doorlopen, wat een gewoon verzoek niet mag.
import { voerUit } from '../../lib/providers/gemini';

export default async (req: Request) => {
  const geheim = process.env.CRON_SECRET || '';
  if (!geheim || req.headers.get('authorization') !== `Bearer ${geheim}`) return new Response('geen toegang', { status: 403 });
  const { jobId } = (await req.json().catch(() => ({}))) as { jobId?: string };
  if (!jobId || !/^[a-f0-9]{32}$/.test(jobId)) return new Response('ongeldig', { status: 400 });
  await voerUit(jobId);
  return new Response('klaar');
};
