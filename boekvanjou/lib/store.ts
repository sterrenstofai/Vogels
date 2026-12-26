// Opslag van bestellingen en bestanden. Alles loopt via een eenvoudige
// sleutel-waardeopslag met twee uitvoeringen: bestanden op schijf (lokaal) en
// Netlify Blobs (op Netlify, of met STORE=blobs). De Blobs-uitvoering is
// geschreven naar de documentatie en nog niet op Netlify zelf getest.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import type { Format } from './pricing';

export type PageState = { status: 'pending' | 'running' | 'done' | 'failed'; jobId?: string; attempts: number; version: number };
export type OrderStatus = 'draft' | 'awaiting_payment' | 'paid' | 'generating' | 'review' | 'printing' | 'shipped' | 'failed' | 'refunded';
export type Order = {
  id: string;
  createdAt: string;
  storySlug: string;
  format: Format;
  aantal: number;
  childName: string;
  opdracht: string;
  stijl?: 'getekend' | 'realistisch'; // ontbreekt bij oudere bestellingen: dan getekend
  email: string;
  shipping: { naam: string; straat: string; postcode: string; plaats: string; land: string };
  totaalCents: number;
  status: OrderStatus;
  paymentId?: string;
  paidAt?: string;
  hasPhoto: boolean;
  refKey?: string; // geheime code waarmee de beelddienst de foto mag ophalen
  consentAt?: string;
  pages: PageState[];
  regenerationsLeft: number;
  printOrderId?: string;
  drukker?: string;
  inkoopCents?: number; // wat de drukker rekent, druk en verzending samen
  approvedAt?: string;
  track?: { code: string; url?: string };
  shippedAt?: string;
  refundedAt?: string;
  herkomst?: { bron: string; campagne: string }; // via welke advertentie of site de klant kwam
  fotoAt?: string;
  platenGemaakt?: number; // aantal aanvragen aan de beelddienst, voor de kosten
  gemaild?: string[]; // welke berichten al verstuurd zijn, zodat niets dubbel gaat
  error?: string;
};

// ---- sleutel-waardeopslag ----
interface KV {
  get(key: string): Promise<Buffer | null>;
  set(key: string, data: Buffer | string): Promise<void>;
  del(key: string): Promise<void>;
  list(prefix: string): Promise<string[]>;
  // Schrijft alleen als de sleutel nog niet bestaat; geeft terug of dat gelukt is.
  setNieuw(key: string, data: string): Promise<boolean>;
}

const DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || '.data');
const schijf: KV = {
  async get(key) { try { return await fs.readFile(path.join(DIR, key)); } catch { return null; } },
  async set(key, data) {
    const p = path.join(DIR, key);
    await fs.mkdir(path.dirname(p), { recursive: true });
    const tmp = p + '.' + randomBytes(4).toString('hex');
    await fs.writeFile(tmp, data);
    await fs.rename(tmp, p);
  },
  async del(key) { await fs.rm(path.join(DIR, key), { force: true }); },
  async setNieuw(key, data) {
    const p = path.join(DIR, key);
    await fs.mkdir(path.dirname(p), { recursive: true });
    try { await fs.writeFile(p, data, { flag: 'wx' }); return true; } catch { return false; }
  },
  async list(prefix) {
    const namen = await fs.readdir(path.join(DIR, prefix)).catch(() => [] as string[]);
    return namen.filter((n) => !/\.[a-f0-9]{8}$/.test(n)).map((n) => prefix + n);
  },
};

function blobs(): KV {
  const store = async () => (await import('@netlify/blobs')).getStore({ name: 'boekvanjou', consistency: 'strong' });
  return {
    // Op Netlify komt het lezen van een sleutel die niet bestaat niet terug (gemeten met /api/cron/proef).
    // Daarom kijken we eerst of de sleutel er is; dat antwoordt wel meteen. Blijft het lezen toch hangen,
    // dan melden we een fout in plaats van te doen alsof er niets staat.
    async get(key) {
      const st = await store();
      if (!(await st.list({ prefix: key })).blobs.some((b) => b.key === key)) return null;
      const d = await binnenTijd(st.get(key, { type: 'arrayBuffer' }), 8000, () => { throw new Error(`opslag gaf geen antwoord op ${key}`); });
      return d ? Buffer.from(d) : null;
    },
    async set(key, data) { await (await store()).set(key, typeof data === 'string' ? data : new Uint8Array(data).buffer as ArrayBuffer); },
    async del(key) { await (await store()).delete(key); },
    async setNieuw(key, data) { return (await (await store()).set(key, data, { onlyIfNew: true })).modified; },
    // Een map opvragen kan bij Netlify blijven hangen als er niets in staat; na vier seconden gaan we uit van leeg.
    async list(prefix) {
      const werk = (async () => (await (await store()).list({ prefix })).blobs.map((b) => b.key))();
      return binnenTijd(werk, 4000, () => { console.error(`[opslag] map ${prefix} gaf geen antwoord`); return []; });
    },
  };
}

// Op Netlify is de schijf alleen-lezen, dus daar moet het Blobs zijn. Tijdens het draaien
// zet Netlify niet NETLIFY maar wel NETLIFY_BLOBS_CONTEXT; STORE=blobs dwingt het af.
export const opNetlify = () => !!(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || (globalThis as { netlifyBlobsContext?: unknown }).netlifyBlobsContext);
export const storeMode = () => (process.env.STORE === 'blobs' || (opNetlify() && process.env.STORE !== 'schijf') ? 'blobs' : 'schijf');
// Wacht op `werk`, maar hooguit `ms` milliseconden. De wekker wordt altijd opgeruimd: een wekker die
// blijft staan gaat op Netlify af bij een volgende aanroep en gaf daar valse foutmeldingen.
export function binnenTijd<T>(werk: Promise<T>, ms: number, bijTeLaat: () => T): Promise<T> {
  let wekker: ReturnType<typeof setTimeout> | undefined;
  const laat = new Promise<T>((r, nee) => { wekker = setTimeout(() => { try { r(bijTeLaat()); } catch (e) { nee(e); } }, ms); });
  return Promise.race([werk, laat]).finally(() => clearTimeout(wekker));
}

let _kv: KV | undefined;
const kv = () => (_kv ??= storeMode() === 'blobs' ? blobs() : schijf);

// ---- bestellingen en bestanden ----
const ID = /^[a-f0-9]{32}$/;
const FILE = /^[a-z0-9-]+\.(jpg|png|pdf)$/;
export const newId = () => randomBytes(16).toString('hex');
export const validId = (id: string) => ID.test(id);
const fileKey = (id: string, name: string) => {
  if (!ID.test(id) || !FILE.test(name)) throw new Error('ongeldig pad');
  return `files/${id}/${name}`;
};

export async function getOrder(id: string): Promise<Order | null> {
  if (!ID.test(id)) return null;
  const d = await kv().get(`orders/${id}.json`);
  try { return d ? JSON.parse(d.toString('utf8')) : null; } catch { return null; }
}
export async function saveOrder(order: Order) {
  await kv().set(`orders/${order.id}.json`, JSON.stringify(order, null, 1));
  // Zolang er platen gemaakt worden staat er een merkteken onder werk/. De klok kijkt alleen daarnaar
  // en zet de site pas aan als er iets ligt; zonder werk kost de klok dan bijna niets.
  if (order.status === 'generating') await kv().set(`werk/${order.id}`, String(Date.now()));
  else await kv().del(`werk/${order.id}`).catch(() => {});
}
// Merktekens van eerdere dagen opruimen (de klok zet er één per dag).
export async function ruimDagenOp(vandaag: string) {
  for (const k of await kv().list('dag/')) if (k !== `dag/${vandaag}`) await kv().del(k).catch(() => {});
}
export const deleteOrder = async (id: string) => { if (ID.test(id)) await kv().del(`orders/${id}.json`); };

export async function listAllOrders(): Promise<Order[]> {
  const keys = await kv().list('orders/');
  const uit = (await Promise.all(keys.filter((k) => k.endsWith('.json')).map((k) => getOrder(k.slice(7, -5))))).filter((o): o is Order => !!o);
  return uit.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function listOrders(email: string): Promise<Order[]> {
  return (await listAllOrders()).filter((o) => o.status !== 'draft' && o.email.toLowerCase() === email.toLowerCase());
}

export const putFile = (id: string, name: string, data: Buffer | Uint8Array) => kv().set(fileKey(id, name), Buffer.from(data));
export const getFile = (id: string, name: string) => kv().get(fileKey(id, name)).catch(() => null);
export const deleteFile = (id: string, name: string) => kv().del(fileKey(id, name));
// Wist alle bestanden van een bestelling. De namen liggen vast, dus de map hoeft niet opgevraagd te worden.
export async function deleteFiles(id: string) {
  if (!ID.test(id)) return;
  const namen = ['foto.jpg', 'boek.pdf', 'omslag.pdf', 'druk-gelato.pdf', ...Array.from({ length: 40 }, (_, i) => `pagina-${i}.jpg`)];
  await Promise.all(namen.map((n) => kv().del(fileKey(id, n)).catch(() => {})));
}

// ---- werk in uitvoering van de beelddienst (opdracht, uitkomst en beeld per plaat) ----
const JOB = /^[a-f0-9]{32}\.(in\.json|uit\.json|jpg)$/;
const jobKey = (naam: string) => { if (!JOB.test(naam)) throw new Error('ongeldig pad'); return `jobs/${naam}`; };
export const zetJob = (naam: string, data: Buffer | string) => kv().set(jobKey(naam), data);
export const leesJob = (naam: string) => kv().get(jobKey(naam)).catch(() => null);
export const wisJob = (naam: string) => kv().del(jobKey(naam)).catch(() => {});

// ---- metingen en instellingen: kleine documenten ----
const DOC = /^(stats\/\d{4}-\d{2}-\d{2}(-s\d)?|instellingen|adslog)$/;

// Leest een document, laat `fn` de nieuwe inhoud maken en schrijft die weg. Een kort slot zorgt dat twee
// schrijvers elkaar niet overschrijven. Lukt het slot niet binnen een paar seconden, dan slaan we deze keer over.
export async function werkDocumentBij(naam: string, fn: (oud: string | null) => string): Promise<boolean> {
  if (!DOC.test(naam)) throw new Error('ongeldig pad');
  const slot = `locks/doc-${naam.replace('/', '-')}`;
  let heeft = false;
  for (let i = 0; i < 20 && !heeft; i++) {
    heeft = await kv().setNieuw(slot, String(Date.now()));
    if (heeft) break;
    // Alleen een slot dat er aantoonbaar te lang ligt ruimen we op; is het net vrijgegeven, dan proberen we gewoon opnieuw.
    const sinds = Number((await kv().get(slot))?.toString());
    if (Number.isFinite(sinds) && sinds > 0 && Date.now() - sinds > 8000) await kv().del(slot);
    await wacht(60 + Math.random() * 140);
  }
  if (!heeft) return false;
  try {
    await kv().set(`${naam}.json`, fn((await kv().get(`${naam}.json`))?.toString('utf8') ?? null));
    return true;
  } finally { await kv().del(slot).catch(() => {}); }
}
export const wisDocument = (naam: string) => { if (!DOC.test(naam)) throw new Error('ongeldig pad'); return kv().del(`${naam}.json`); };
export async function leesDocument<T>(naam: string): Promise<T | null> {
  if (!DOC.test(naam)) throw new Error('ongeldig pad');
  try { const d = await kv().get(`${naam}.json`); return d ? (JSON.parse(d.toString('utf8')) as T) : null; } catch { return null; }
}
export async function zetDocument(naam: string, data: unknown) {
  if (!DOC.test(naam)) throw new Error('ongeldig pad');
  await kv().set(`${naam}.json`, JSON.stringify(data));
}

// ---- losse gegevens: inloglinks, sessies en verstuurde mail ----
type Soort = 'logins' | 'sessions';
export type Record_ = { email: string; exp: number };
const recKey = (soort: Soort, id: string) => {
  if (!/^[a-f0-9]{64}$/.test(id)) throw new Error('ongeldig pad');
  return `${soort}/${id}.json`;
};
export const putRecord = (soort: Soort, id: string, data: Record_) => kv().set(recKey(soort, id), JSON.stringify(data));
export async function getRecord(soort: Soort, id: string): Promise<Record_ | null> {
  try {
    const d = await kv().get(recKey(soort, id));
    const r = d ? (JSON.parse(d.toString('utf8')) as Record_) : null;
    return r && r.exp > Date.now() ? r : null;
  } catch { return null; }
}
export async function delRecord(soort: Soort, id: string) { try { await kv().del(recKey(soort, id)); } catch {} }
export async function ruimRecordsOp() {
  for (const soort of ['logins', 'sessions'] as Soort[])
    for (const k of await kv().list(`${soort}/`)) {
      const d = await kv().get(k);
      try { if (!d || JSON.parse(d.toString('utf8')).exp < Date.now()) await kv().del(k); } catch { await kv().del(k); }
    }
}

export type MailLog = { at: string; aan: string; onderwerp: string; tekst: string; verstuurd: boolean; fout?: string };
export const logMail = (m: MailLog) => kv().set(`mail/${m.at.replace(/[^0-9]/g, '')}-${randomBytes(3).toString('hex')}.json`, JSON.stringify(m));
export async function listMail(max = 100): Promise<MailLog[]> {
  const keys = (await kv().list('mail/')).sort().reverse().slice(0, max);
  const uit = await Promise.all(keys.map(async (k) => { const d = await kv().get(k); try { return d ? (JSON.parse(d.toString('utf8')) as MailLog) : null; } catch { return null; } }));
  return uit.filter((m): m is MailLog => !!m);
}

// Eén bewerking per bestelling tegelijk, ook als er meerdere servers draaien:
// binnen dit proces een wachtrij, daarbuiten een slot in de opslag. Een slot dat
// blijft liggen (bijvoorbeeld na een afgebroken verzoek) vervalt na 40 seconden.
const VERVALT = 40_000;
async function pakSlot(id: string): Promise<boolean> {
  const key = `locks/${id}`;
  if (await kv().setNieuw(key, String(Date.now()))) return true;
  const oud = Number((await kv().get(key))?.toString());
  // Net vrijgegeven (er staat niets meer): meteen nog een keer proberen. Anders alleen overnemen als het slot verlopen is.
  if (!Number.isFinite(oud) || oud <= 0) return kv().setNieuw(key, String(Date.now()));
  if (Date.now() - oud < VERVALT) return false;
  await kv().del(key);
  return kv().setNieuw(key, String(Date.now()));
}
function wacht(ms: number) { return new Promise((r) => setTimeout(r, ms)); }

const locks = new Map<string, Promise<unknown>>();
function inRij<T>(id: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(id) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  const tail = next.catch(() => {});
  locks.set(id, tail);
  tail.then(() => { if (locks.get(id) === tail) locks.delete(id); });
  return next;
}

// Voor handelingen van de klant of de beheerder: wacht tot de bestelling vrij is.
export function withLock<T>(id: string, fn: () => Promise<T>): Promise<T> {
  if (!ID.test(id)) return fn();
  return inRij(id, async () => {
    let heeft = false;
    for (let i = 0; i < 30 && !(heeft = await pakSlot(id)); i++) await wacht(300);
    try { return await fn(); } finally { if (heeft) await kv().del(`locks/${id}`).catch(() => {}); }
  });
}

// Voor het doorzetten op de achtergrond: is een ander al bezig, dan slaan we deze beurt over.
export function alsVrij<T>(id: string, fn: () => Promise<T>, anders: () => Promise<T>): Promise<T> {
  if (!ID.test(id)) return anders();
  return inRij(id, async () => {
    if (!(await pakSlot(id))) return anders();
    try { return await fn(); } finally { await kv().del(`locks/${id}`).catch(() => {}); }
  });
}
