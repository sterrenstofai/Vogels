'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

async function stuur(pad: string, body: object) {
  const res = await fetch(pad, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const d = await res.json().catch(() => ({}));
  return res.ok ? (d.melding as string) || 'Opgeslagen.' : `Mislukt: ${d.fout || 'onbekende fout'}`;
}

export function Campagneknoppen({ id, actief, heeftBudget, stap }: { id: string; actief: boolean; heeftBudget: boolean; stap: number }) {
  const router = useRouter();
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState('');
  const doe = async (wat: string, vraag: string) => {
    if (!window.confirm(vraag)) return;
    setBezig(true);
    setMelding(await stuur('/api/beheer/ads', { id, wat }));
    setBezig(false);
    router.refresh();
  };
  return (
    <div className="knoppen" style={{ gap: 6 }}>
      {heeftBudget && <button className="knop2" disabled={bezig} onClick={() => doe('omhoog', `Het dagbudget met ${stap}% verhogen?`)}>+{stap}%</button>}
      {heeftBudget && <button className="knop2" disabled={bezig} onClick={() => doe('omlaag', `Het dagbudget met ${stap}% verlagen?`)}>−{stap}%</button>}
      <button className="knop2" disabled={bezig} onClick={() => doe(actief ? 'pauzeer' : 'hervat', actief ? 'Deze campagne op pauze zetten?' : 'Deze campagne weer aanzetten?')}>{actief ? 'Pauzeer' : 'Hervat'}</button>
      {melding && <span className="noot" role="status">{melding}</span>}
    </div>
  );
}

export function Stuurinstellingen({ start, gekoppeld }: { start: { automatisch: boolean; maxDagbudget: number; stapPct: number; doelPct: number }; gekoppeld: boolean }) {
  const router = useRouter();
  const [melding, setMelding] = useState('');
  const [auto, setAuto] = useState(start.automatisch);
  return (
    <form className="stuur" onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      if (auto && !start.automatisch && !window.confirm('Automatisch bijsturen past budgetten aan en zet campagnes op pauze zonder dat je het eerst ziet. Aanzetten?')) return;
      setMelding(await stuur('/api/beheer/instellingen', { automatisch: auto, maxDagbudget: f.get('max'), stapPct: f.get('stap'), doelPct: f.get('doel') }));
      router.refresh();
    }}>
      <label>Een bestelling mag aan advertenties kosten (% van de marge)<input type="text" inputMode="numeric" name="doel" defaultValue={start.doelPct} /></label>
      <label>Stap per bijsturing (%)<input type="text" inputMode="numeric" name="stap" defaultValue={start.stapPct} /></label>
      <label>Hoogste dagbudget per campagne (€)<input type="text" inputMode="numeric" name="max" defaultValue={start.maxDagbudget} /></label>
      <label className="vink"><input type="checkbox" checked={auto} disabled={!gekoppeld} onChange={(e) => setAuto(e.target.checked)} /><span>Stuur automatisch bij: één keer per dag per campagne het advies uitvoeren, nooit boven het hoogste dagbudget.{!gekoppeld && ' Kan pas als advertenties gekoppeld zijn.'}</span></label>
      <button className="knop2">Bewaar</button>
      {melding && <span className="noot" role="status">{melding}</span>}
    </form>
  );
}
