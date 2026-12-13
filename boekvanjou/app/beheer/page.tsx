import Link from 'next/link';
import { notFound } from 'next/navigation';
import { adminEmail } from '@/lib/auth';
import { overzicht } from '@/lib/dashboard';
import { leesAdsLog } from '@/lib/ads';
import { getStory } from '@/lib/stories';
import { euro } from '@/lib/pricing';
import { koppelingen } from '@/lib/stand';
import { Campagneknoppen, Stuurinstellingen } from './Sturen';

export const metadata = { title: 'Beheer', robots: { index: false } };
export const dynamic = 'force-dynamic';
const pct = (deel: number, geheel: number) => (geheel > 0 ? `${(deel / geheel * 100).toFixed(deel / geheel < 0.1 ? 1 : 0).replace('.', ',')}%` : '—');
const kort = (dag: string) => new Date(dag).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });

export default async function Beheer({ searchParams }: { searchParams: Promise<{ dagen?: string }> }) {
  if (!(await adminEmail())) notFound();
  const dagen = [1, 7, 30, 90].includes(Number((await searchParams).dagen)) ? Number((await searchParams).dagen) : 7;
  const [o, log] = await Promise.all([overzicht(dagen), leesAdsLog()]);
  const k = o.kpi;
  const top = Math.max(1, ...o.trechter.map(([, n]) => n));
  const maxDag = Math.max(1, ...o.perDag.map((d) => d.omzetCents));
  const bezoek = o.trechter[0][1];

  return (
    <main className="pagina">
      <div className="wrap">
        <nav className="beheernav" aria-label="Beheer"><strong>Overzicht</strong><Link href="/beheer/bestellingen">Bestellingen</Link><Link href="/beheer/mail">Mail</Link></nav>
        <div className="mijnkop" style={{ marginBottom: 26 }}>
          <h1>Overzicht.</h1>
          <div className="periode" role="group" aria-label="Periode">
            {[[1, 'Vandaag'], [7, '7 dagen'], [30, '30 dagen'], [90, '90 dagen']].map(([n, t]) => <Link key={n} href={`/beheer?dagen=${n}`} aria-current={n === dagen ? 'true' : undefined}>{t}</Link>)}
          </div>
        </div>

        <div className="cijfers">
          <div className="cijfer"><b>{euro(k.omzet)}</b><span>omzet incl. btw</span></div>
          <div className="cijfer"><b>{k.bestellingen}</b><span>bestellingen · {pct(k.bestellingen, bezoek)} van de bezoekers</span></div>
          <div className="cijfer"><b>{euro(k.marge)}</b><span>marge na druk, platen en betalen{k.geschat ? ' (deels geschat)' : ''}</span></div>
          <div className="cijfer"><b>{o.adsAan ? euro(k.uitgaven) : '—'}</b><span>{o.adsAan ? `advertenties · ${k.bestellingen ? euro(Math.round(k.uitgaven / k.bestellingen)) : '—'} per bestelling` : 'advertenties niet gekoppeld'}</span></div>
          <div className="cijfer"><b>{euro(k.winst)}</b><span>blijft over na advertenties</span></div>
        </div>

        {o.actie.length > 0 && (
          <section className="paneel">
            <h2>Actie nodig</h2>
            <ul className="actielijst">
              {o.actie.map(({ order, reden }) => <li key={order.id}><Link href={`/beheer/${order.id}`}>{getStory(order.storySlug)?.titel} voor {order.childName}</Link><span>{reden}</span></li>)}
            </ul>
          </section>
        )}

        <section className="paneel">
          <h2>Van bezoek tot boek</h2>
          <div className="trechter">
            {o.trechter.map(([naam, n], i) => (
              <div key={naam}><span>{naam}</span><div className="staaf"><i style={{ width: `${Math.max(n / top * 100, n ? 1.5 : 0)}%` }} /></div><b>{n}</b><em>{i === 0 ? '' : pct(n, o.trechter[i - 1][1])}</em></div>
            ))}
          </div>
          <p className="noot">Het percentage is het deel dat doorgaat vanaf de stap erboven. Bezoek wordt geteld zonder cookies en zonder gegevens van de bezoeker.</p>
        </section>

        {dagen > 1 && (
          <section className="paneel">
            <h2>Per dag</h2>
            <div className="dagen" role="img" aria-label={`Omzet per dag over ${dagen} dagen`}>
              {o.perDag.map((d) => <div key={d.dag} title={`${kort(d.dag)}: ${euro(d.omzetCents)}, ${d.bestellingen} bestellingen, ${d.bezoek} bezoeken`}><i style={{ height: `${d.omzetCents / maxDag * 100}%` }} /></div>)}
            </div>
            <p className="noot">{kort(o.perDag[0].dag)} tot {kort(o.perDag[o.perDag.length - 1].dag)} · hoogste dag {euro(maxDag === 1 ? 0 : maxDag)}</p>
            <details><summary className="noot">Toon de cijfers per dag</summary>
              <div className="tabelwrap"><table className="lijst"><thead><tr><th>Dag</th><th className="num">Bezoek</th><th className="num">Bestellingen</th><th className="num">Omzet</th></tr></thead>
                <tbody>{o.perDag.slice().reverse().map((d) => <tr key={d.dag}><td>{kort(d.dag)}</td><td className="num">{d.bezoek}</td><td className="num">{d.bestellingen}</td><td className="num">{euro(d.omzetCents)}</td></tr>)}</tbody></table></div>
            </details>
          </section>
        )}

        <section className="paneel">
          <h2>Campagnes en herkomst</h2>
          {o.adsFout && <p className="fout">Meta gaf een fout: {o.adsFout}</p>}
          {!o.adsAan && <p className="noot">Advertenties zijn nog niet gekoppeld. Je ziet hieronder al waar bezoekers en bestellingen vandaan komen. Met een koppeling komen de uitgaven erbij en kun je hier pauzeren en budgetten bijstellen.</p>}
          {o.rijen.length === 0 ? <p className="grijs">Nog geen bezoek in deze periode.</p> : (
            <div className="tabelwrap"><table className="lijst">
              <thead><tr><th>Campagne of bron</th><th className="num">Bezoek</th><th className="num">Ontwerper</th><th className="num">Bestellingen</th><th className="num">Omzet</th><th className="num">Uitgegeven</th><th className="num">Per bestelling</th><th className="num">Dagbudget</th><th>Advies</th><th></th></tr></thead>
              <tbody>
                {o.rijen.map((r) => (
                  <tr key={r.naam}>
                    <td>{r.meta ? r.meta.naam : r.naam}{r.meta && !r.meta.actief && <> <span className="label">op pauze</span></>}<br /><span className="noot">{r.meta ? 'Meta' : r.bron}</span></td>
                    <td className="num">{r.bezoek}</td><td className="num">{r.ontwerp}</td><td className="num">{r.bestellingen}</td><td className="num">{euro(r.omzetCents)}</td>
                    <td className="num">{r.meta ? euro(r.meta.uitgavenCents) : '—'}</td>
                    <td className="num">{r.meta && r.bestellingen ? euro(Math.round(r.meta.uitgavenCents / r.bestellingen)) : '—'}</td>
                    <td className="num">{r.meta?.dagbudgetCents != null ? euro(r.meta.dagbudgetCents) : '—'}</td>
                    <td>{r.meta ? <span className={`label ${{ opschalen: 'goed', afbouwen: 'let', pauzeren: 'fout' }[r.advies as string] ?? ''}`}>{r.advies}</span> : ''}</td>
                    <td>{r.meta && <Campagneknoppen id={r.meta.id} actief={r.meta.actief} heeftBudget={r.meta.dagbudgetCents != null} stap={o.instellingen.stapPct} />}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          )}
          {o.adsAan && <p className="noot">Een bestelling mag aan advertenties hooguit {euro(o.doelCents)} kosten ({o.instellingen.doelPct}% van de marge per bestelling). Ruim daaronder is het advies opschalen, daarboven afbouwen. Het advies kijkt naar de gekozen periode.</p>}
        </section>

        <section className="paneel">
          <h2>Bijsturen</h2>
          <Stuurinstellingen start={{ ...o.instellingen, maxDagbudget: o.instellingen.maxDagbudgetCents / 100 }} gekoppeld={o.adsAan} />
          {log.length > 0 && (
            <details open={log.length < 6}><summary className="noot">Wat er is bijgestuurd</summary>
              <ul className="actielijst">{log.slice(0, 20).map((l, i) => <li key={i}><span>{new Date(l.at).toLocaleString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span><span>{l.campagne}: {l.wat} ({l.door})</span></li>)}</ul>
            </details>
          )}
        </section>

        <section className="paneel">
          <h2>Diensten</h2>
          <dl className="gegevens">{Object.entries({ ...koppelingen(), Advertenties: o.adsAan ? 'Meta' : 'niet gekoppeld' }).map(([n, v]) => <div key={n} style={{ display: 'contents' }}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>
        </section>
      </div>
    </main>
  );
}
