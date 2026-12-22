import { useState } from 'react';
const day = (d) => d.toLocaleDateString('en-CA');
const summary = (f) => Object.entries(f.reduce((a, x) => ({ ...a, [x.severity]: (a[x.severity] || 0) + 1 }), {})).map(([k, n]) => `${n} ${k}`).join(', ') || 'no findings';

export default function History({ items, Card }) {
  const [q, setQ] = useState(''), [on, setOn] = useState(''), [order, setOrder] = useState('new');
  const rows = items.filter((h) => h.name.toLowerCase().includes(q.toLowerCase()) && (!on || day(h.at) === on))
    .sort((a, b) => order === 'new' ? b.at - a.at : a.at - b.at);
  return <div className="page"><h1>Scan history</h1>
    <p className="muted">Demo history lasts for this session only and is cleared on reload. Opening a scan runs nothing and costs nothing.</p>
    <input className="search" aria-label="Filter by name" placeholder="Filter by name" value={q} onChange={(e) => setQ(e.target.value)}/>
    <div className="page-head"><label>Date <input type="date" value={on} onChange={(e) => setOn(e.target.value)}/></label>
      <select aria-label="Sort" value={order} onChange={(e) => setOrder(e.target.value)}><option value="new">Newest first</option><option value="old">Oldest first</option></select></div>
    {rows.map((h) => <details className="scan" key={h.id}><summary>{h.name}<small>{h.at.toLocaleString()} · {h.type} · Completed (demo) · {summary(h.findings)}</small></summary>
      {h.findings.map((f) => <Card key={f.id} finding={f}/>)}</details>)}
    {!rows.length && <p className="empty">{items.length ? 'No scans match these filters.' : 'No scans yet. Attach or paste code in the assistant.'}</p>}
  </div>;
}
