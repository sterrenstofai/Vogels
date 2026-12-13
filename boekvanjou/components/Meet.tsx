'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Telt bezoeken en stappen, zonder cookies en zonder iets over de bezoeker te bewaren:
// alleen "er was een bezoek via campagne X" en "iemand opende de ontwerper".
// Waar de bezoeker vandaan kwam onthouden we alleen in dit tabblad.
export function leesHerkomst(): { bron: string; campagne: string } {
  try {
    const bewaard = sessionStorage.getItem('herkomst');
    if (bewaard) return JSON.parse(bewaard);
    const q = new URLSearchParams(location.search);
    let bron = q.get('utm_source') || (q.get('fbclid') ? 'meta' : q.get('gclid') ? 'google' : '');
    if (!bron && document.referrer) { const h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h !== location.hostname) bron = h; }
    const h = { bron: (bron || 'direct').slice(0, 60), campagne: (q.get('utm_campaign') || '').slice(0, 60) };
    sessionStorage.setItem('herkomst', JSON.stringify(h));
    return h;
  } catch { return { bron: 'direct', campagne: '' }; }
}

const stapVan = (pad: string) => (pad.startsWith('/ontwerpen/') ? 'ontwerp' : pad.startsWith('/verhalen/') ? 'verhaal' : null);

export function Meet() {
  const pad = usePathname();
  useEffect(() => {
    if (/^\/(beheer|mijn|api|optie)/.test(pad)) return;
    try {
      const h = leesHerkomst();
      const gedaan: string[] = JSON.parse(sessionStorage.getItem('gemeten') || '[]');
      const nu = [gedaan.length ? null : 'bezoek', stapVan(pad)].filter((s): s is string => !!s && !gedaan.includes(s));
      if (!nu.length) return;
      sessionStorage.setItem('gemeten', JSON.stringify([...gedaan, ...nu]));
      for (const stap of nu) navigator.sendBeacon('/api/meet', new Blob([JSON.stringify({ stap, ...h })], { type: 'application/json' }));
    } catch {}
  }, [pad]);
  return null;
}
