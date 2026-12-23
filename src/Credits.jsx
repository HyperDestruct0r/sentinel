import { useState } from 'react';
import { cycleUsage } from './usage';
import { DEMO } from './services/creditService';
const labels = { monthly_allocation: 'Monthly allocation', analysis_deduction: 'Analysis deduction', analysis_refund: 'Analysis refund', bonus_grant: 'Bonus grant', admin_adjustment: 'Adjustment' };
export const fmt = (n) => n.toLocaleString('en-US');

export default function Credits({ data }) {
  const [type, setType] = useState('all');
  const [range, setRange] = useState('cycle');
  const [from, setFrom] = useState('');
  if (!data) return <div className="page"><h1>Credits &amp; Usage</h1><p className="empty">Credit information is unavailable until the backend is connected.</p></div>;
  const { balance: b, account, transactions } = data;
  const rows = transactions.filter((t) => (type === 'all' || t.type === type) && (!from || t.at >= from));
  const u = cycleUsage(data, DEMO);
  const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  const start = range === 'cycle' ? (b.cycleStart ?? day(new Date().getUTCDate() - 1)) : day(Number(range) - 1);
  const spend = transactions.filter((t) => t.type === 'analysis_deduction' && t.at >= start).sort((x, y) => x.at.localeCompare(y.at));
  const peak = Math.max(1, ...spend.map((t) => -t.amount));
  const stats = [['Available', fmt(b.total)], ['Monthly', fmt(b.monthly)], ['Bonus', fmt(b.bonus)], [DEMO ? 'Used this cycle (sample)' : 'Used this cycle', u ? fmt(u.total) : 'Not supplied'], ...(u?.monthly != null ? [['From monthly', fmt(u.monthly)], ['From bonus', fmt(u.bonus)]] : []), ['Monthly allocation', fmt(b.allowance)], ['Plan', account.plan], ['Next refresh', b.nextRefresh]];
  return <div className="page">
    <h1>Credits &amp; Usage</h1>
    <p className="muted">Monthly credits are spent first and expire at refresh. Bonus credits carry over and do not expire. Failed analyses are refunded, and viewing reports and history is free. {DEMO && 'All figures here are sample data; nothing is charged, refunded or reset.'}</p>
    <dl className="stats">{stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <label className="muted">Monthly credits remaining
      <progress max={b.allowance} value={b.monthly} /></label>
    <div className="page-head"><h2>Deductions over time</h2>
      <select aria-label="Chart range" value={range} onChange={(e) => setRange(e.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="cycle">Current cycle</option></select></div>
    <p className="muted">Before refunds.</p>
    {spend.length ? <ul className="bars">{spend.map((t) => <li key={t.id}><span>{t.at}</span><i aria-hidden="true" style={{ width: `${-t.amount / peak * 55}%` }}/><span>{fmt(-t.amount)}</span></li>)}</ul> : <p className="empty">No deductions in this period.</p>}
    <div className="page-head"><h2>Transactions</h2>
      <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)}/></label>
      <select aria-label="Transaction type" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="all">All types</option>
        {Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select></div>
    {rows.length ? <div className="table-wrap"><table><thead><tr><th>Date</th><th>Type</th><th>Credit pool</th><th>Description</th><th>Credits</th><th>Balance</th><th>Analysis</th></tr></thead>
      <tbody>{rows.map((t) => <tr key={t.id}><td>{t.at}</td><td>{labels[t.type]}</td><td>{({ monthly: 'Monthly', bonus: 'Bonus' })[t.source ?? { monthly_allocation: 'monthly', bonus_grant: 'bonus' }[t.type]] ?? 'Not supplied'}</td><td>{t.description}</td><td className={t.amount > 0 ? 'plus' : 'minus'}>{t.amount > 0 ? '+' : ''}{fmt(t.amount)}</td><td>{t.resultingBalance != null ? fmt(t.resultingBalance) : '–'}</td><td>{t.analysisId ?? '–'}</td></tr>)}</tbody></table></div>
      : <p className="empty">No matching transactions.</p>}
  </div>;
}
