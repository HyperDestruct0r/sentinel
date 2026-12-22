import { fmt } from './Credits.jsx';
export const MODES = ['Security review', 'Explain concept', 'Remediation guidance'];
const KEY = 'sentinel-prefs', DEFAULTS = { mode: MODES[0], compact: false, rows: 5, wrap: true };
export function loadPrefs() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return DEFAULTS; }
}
export function savePrefs(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch { return false; }
}

export default function Settings({ prefs, onChange, saved, data, go }) {
  const set = (k, v) => onChange({ ...prefs, [k]: v });
  return <div className="page"><h1>Settings</h1>
    <p className="muted" role="status">{saved ? 'Preferences are saved in this browser only.' : 'This browser blocked storage. Preferences last until reload.'}</p>
    <h2>Account</h2><p>{data?.account.username ?? 'Not signed in'} · {data?.account.plan ?? 'No plan data'}</p>
    <h2>Appearance</h2><label><input type="checkbox" checked={prefs.compact} onChange={(e) => set('compact', e.target.checked)}/> Compact text</label>
    <h2>Workspace and editor</h2>
    <label>Default analysis mode <select value={prefs.mode} onChange={(e) => set('mode', e.target.value)}>{MODES.map((m) => <option key={m}>{m}</option>)}</select></label>
    <label>Code editor height <select value={prefs.rows} onChange={(e) => set('rows', Number(e.target.value))}><option value={5}>Small</option><option value={10}>Large</option></select></label>
    <label><input type="checkbox" checked={prefs.wrap} onChange={(e) => set('wrap', e.target.checked)}/> Wrap long lines</label>
    <h2>Security</h2><p className="muted">Sign-in and session details need backend authentication, which is not connected.</p>
    <h2>Plan and credits</h2>
    {data ? <p>Monthly allocation {fmt(data.balance.allowance)} · Bonus {fmt(data.balance.bonus)} · Next refresh {data.balance.nextRefresh}</p> : <p className="muted">Unavailable.</p>}
    <button className="link" onClick={() => go('credits')}>Open Credits &amp; Usage</button>
  </div>;
}
