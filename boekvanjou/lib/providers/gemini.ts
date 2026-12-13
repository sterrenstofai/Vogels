// Platen maken met Google Gemini (Nano Banana 3). Eén aanvraag duurt tot een minuut of
// langer, te lang voor een gewoon verzoek aan de site. Daarom loopt het werk los:
// op Netlify in een achtergrondfunctie, lokaal gewoon op de achtergrond in het proces.
// De opdracht, de uitkomst en het beeld staan zolang in de opslag onder jobs/.
//
// De foto gaat mee in de aanvraag zelf en hoeft dus niet via een openbaar adres opgehaald te worden.
import { getFile, leesJob, zetJob } from '../store';

export type GeminiTaak = { orderId: string; metEerste: boolean; tekst: string; at: number };

const API = () => (process.env.GEMINI_API || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');
const wacht = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function voerUit(jobId: string): Promise<void> {
  const klaar = (uit: { ok: true } | { fout: string }) => zetJob(`${jobId}.uit.json`, JSON.stringify(uit));
  try {
    const ruw = await leesJob(`${jobId}.in.json`);
    if (!ruw) return;
    const taak = JSON.parse(ruw.toString('utf8')) as GeminiTaak;
    const foto = await getFile(taak.orderId, 'foto.jpg');
    if (!foto) return void (await klaar({ fout: 'de foto is er niet meer' }));
    const eerste = taak.metEerste ? await getFile(taak.orderId, 'pagina-0.jpg') : null;
    const beeld = (b: Buffer) => ({ type: 'image', mime_type: 'image/jpeg', data: b.toString('base64') });
    const body = JSON.stringify({
      model: process.env.GEMINI_MODEL || 'gemini-nano-banana-3',
      input: [{ type: 'text', text: taak.tekst }, beeld(foto), ...(eerste ? [beeld(eerste)] : [])],
      response_format: { type: 'image', mime_type: 'image/jpeg', aspect_ratio: '1:1', image_size: '2K' },
    });

    for (let poging = 0; ; poging++) {
      const res = await fetch(`${API()}/v1beta/interactions`, {
        method: 'POST',
        headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY || '', 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20' },
        body,
        signal: AbortSignal.timeout(280_000),
      });
      // Te druk of een storing bij Google: even wachten en opnieuw, hooguit vier keer.
      const melding = res.ok ? '' : (await res.text()).slice(0, 300);
      // Een limiet van nul betekent dat betaald gebruik niet aan staat: wachten helpt dan niet.
      const geenTegoed = /free tier|limit: 0|billing/i.test(melding);
      if ((res.status === 429 || res.status >= 500) && !geenTegoed && poging < 4) { await wacht(8000 * (poging + 1)); continue; }
      if (!res.ok) return void (await klaar({ fout: geenTegoed ? 'Google staat dit model niet toe zonder betaald gebruik op het project van de sleutel' : `Gemini ${res.status}: ${melding}` }));
      const r = await res.json();
      type Deel = { type?: string; data?: string };
      const delen: Deel[] = (r.steps ?? []).filter((s: { type?: string }) => s.type === 'model_output').flatMap((s: { content?: Deel[] }) => s.content ?? []);
      const data = delen.find((d) => d.type === 'image' && d.data)?.data;
      if (!data) return void (await klaar({ fout: 'geen beeld in het antwoord (mogelijk geweigerd door het beeldfilter)' }));
      await zetJob(`${jobId}.jpg`, Buffer.from(data, 'base64'));
      return void (await klaar({ ok: true }));
    }
  } catch (e) {
    await klaar({ fout: e instanceof Error ? e.message : 'onbekende fout' }).catch(() => {});
  }
}
