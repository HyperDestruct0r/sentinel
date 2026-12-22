import { useState } from 'react';
import { demoAdmin } from './services/adminService';
import { fmt } from './Credits.jsx';

export default function Admin() {
  const [q, setQ] = useState(''), [id, setId] = useState(null), [amount, setAmount] = useState(''), [reason, setReason] = useState('');
  const [review, setReview] = useState(false), [msg, setMsg] = useState(''), [filter, setFilter] = useState('');
  const user = demoAdmin.search('').find((u) => u.id === id);
  const rows = demoAdmin.history().filter((g) => `${g.to} ${g.reason}`.toLowerCase().includes(filter.toLowerCase()));
  function confirm() {
    try { demoAdmin.grant(id, Number(amount), reason); setMsg('Demo grant recorded. No real credits were issued.'); setAmount(''); setReason(''); }
    catch (e) { setMsg(e.message); }
    setReview(false);
  }
  const edit = (set) => (e) => { set(e.target.value); setReview(false); setMsg(''); };
  return <div className="page">
    <h1>Bonus credits</h1>
    <p className="empty">Demonstration only. There is no administrator authorization yet, nothing is saved, and no real credits are granted.</p>
    <input className="search" aria-label="Search users" placeholder="Search by name or ID" value={q} onChange={(e) => setQ(e.target.value)}/>
    {demoAdmin.search(q).map((u) => <button key={u.id} className="user-row" disabled={u.self} aria-pressed={id === u.id} onClick={() => { setId(u.id); setReview(false); setMsg(''); }}>
      <strong>{u.name}{u.self && ' (you)'}</strong><small>{u.id} · Monthly {fmt(u.monthly)} · Bonus {fmt(u.bonus)} · Total {fmt(u.monthly + u.bonus)}</small></button>)}
    {!demoAdmin.search(q).length && <p className="empty">No matching users.</p>}
    {user && <form onSubmit={(e) => { e.preventDefault(); setReview(true); }}>
      <h2>Grant to {user.name}</h2>
      <label>Amount <input className="search" type="number" min="1" step="1" required value={amount} onChange={edit(setAmount)}/></label>
      <label>Reason <input className="search" required maxLength={200} value={reason} onChange={edit(setReason)}/></label>
      {review ? <div className="empty"><p>Grant {fmt(Number(amount))} bonus credits to {user.name}? Reason: {reason}</p>
        <button type="button" className="new-chat" onClick={confirm}>Confirm grant</button><button type="button" className="link" onClick={() => setReview(false)}>Cancel</button></div>
        : <button className="new-chat">Review grant</button>}
    </form>}
    <p role="status">{msg}</p>
    <h2>Grant history</h2>
    <input className="search" aria-label="Filter grants" placeholder="Filter by recipient or reason" value={filter} onChange={(e) => setFilter(e.target.value)}/>
    {rows.length ? <div className="table-wrap"><table><thead><tr><th>Time</th><th>Recipient</th><th>Amount</th><th>Reason</th><th>Granted by</th></tr></thead>
      <tbody>{rows.map((g) => <tr key={g.key}><td>{g.at}</td><td>{g.to}</td><td>+{fmt(g.amount)}</td><td>{g.reason}</td><td>{g.by}</td></tr>)}</tbody></table></div> : <p className="empty">No grants to show.</p>}
  </div>;
}
