// De klok. Draait elke vijf minuten, maar zet de site alleen aan als er iets te doen is:
// als er platen gemaakt worden (een merkteken onder werk/), of één keer per dag voor het opruimen,
// het samenvatten van de tellers en het bijsturen van advertenties. Anders stopt hij meteen.
// Een bestelling waarvan de klant de pagina open heeft, loopt ook zonder klok door.
import { getStore } from '@netlify/blobs';

export default async () => {
  const site = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '');
  if (!site || !process.env.CRON_SECRET) return new Response('niet ingesteld');

  // Alleen mappen opvragen: dat antwoordt op Netlify altijd, ook als er niets in staat.
  const st = getStore({ name: 'boekvanjou', consistency: 'strong' });
  const vandaag = new Date().toISOString().slice(0, 10);
  const [werk, dag] = await Promise.all([st.list({ prefix: 'werk/' }), st.list({ prefix: `dag/${vandaag}` })]);
  const dagelijks = dag.blobs.length === 0;
  if (!werk.blobs.length && !dagelijks) return new Response('niets te doen');
  if (dagelijks) await st.set(`dag/${vandaag}`, new Date().toISOString());

  const res = await fetch(`${site}/api/cron/tick`, { headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` } });
  return new Response(await res.text(), { status: res.status });
};

export const config = { schedule: '*/5 * * * *' };
