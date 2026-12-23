import { MODES } from './config';
export { MODES };
export const DEFAULTS = { mode: MODES[0], compact: false, rows: 5, wrap: true, fontSize: 13, autoExpand: true, reduceMotion: false, confirmSubmit: false, displayName: '', username: '', email: '', depth: 'Standard', severity: 'Low', remediation: true, concepts: true, report: 'Detailed', landing: 'Security assistant', lineNumbers: false, layout: 'Centered', timeout: '30 minutes', notifyDone: true, notifyFail: true, notifyRefresh: false, notifyLow: true };

// [section, note, [key, label, options?]]. Booleans render as checkboxes, strings without options as text.
// Controls with no frontend behavior are disabled.
const OFF = ['username', 'email', 'depth', 'concepts', 'landing', 'timeout', 'notifyDone', 'notifyFail', 'notifyRefresh', 'notifyLow'];

const SECTIONS = [
  ['Account and profile', 'Display name changes the sidebar for this session. No account exists.', [['displayName', 'Display name'], ['username', 'Username'], ['email', 'Email address']]],
  ['Analysis preferences', 'These change how sample findings are shown. Disabled items need the backend.', [['mode', 'Default analysis mode', MODES], ['autoExpand', 'Expand findings automatically'], ['depth', 'Analysis depth', ['Quick', 'Standard', 'Comprehensive']], ['severity', 'Minimum severity to emphasize', ['Low', 'Medium', 'High', 'Critical']], ['remediation', 'Include remediation recommendations'], ['concepts', 'Explain security concepts'], ['report', 'Report presentation', ['Detailed', 'Summary']]]],
  ['Editor and workspace', 'Line numbers turn wrapping off so numbers stay aligned. A landing page needs saved settings.', [['fontSize', 'Editor font size', [12, 13, 15, 17]], ['rows', 'Editor height (lines)', [5, 10, 16]], ['wrap', 'Wrap long lines (when line numbers are off)'], ['lineNumbers', 'Line numbers'], ['landing', 'Default landing page', ['Security assistant', 'Scan history']], ['layout', 'Workspace layout', ['Centered', 'Wide']]]],
  ['Notifications', 'Not yet connected. No notifications are sent.', [['notifyDone', 'Analysis completed'], ['notifyFail', 'Analysis failed'], ['notifyRefresh', 'Monthly credit refresh'], ['notifyLow', 'Low credits']]],
  ['Privacy and security', 'The confirmation prompt works. Session timeout needs server authentication. Multi-factor authentication is a future capability.', [['confirmSubmit', 'Confirm before submitting source code'], ['timeout', 'Session timeout preference', ['15 minutes', '30 minutes', '1 hour']]]],
  ['Application', 'Sentinel currently has a dark theme only.', [['compact', 'Compact density'], ['reduceMotion', 'Reduce motion']]]
];

export default function Settings({ prefs, onChange, clearHistory, historyCount, open }) {
  const set = (k, v) => onChange({ ...prefs, [k]: v });
  return <div className="page settings"><h1>Settings</h1>
    <p className="notice">Preview mode — Settings are not connected. You can explore and change these preferences, but changes are temporary and are not saved to your account or synchronized with a server.</p>
    {SECTIONS.map(([title, note, fields]) => <section key={title}><h2>{title}</h2><p className="muted">{note}</p>
      {fields.map(([k, label, options]) => <label className="field" key={k}><span>{label}{OFF.includes(k) && <small className="muted"> (not yet available)</small>}</span>
        {options ? <select disabled={OFF.includes(k)} value={prefs[k]} onChange={(e) => set(k, typeof options[0] === 'number' ? Number(e.target.value) : e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
          : typeof prefs[k] === 'boolean' ? <input type="checkbox" disabled={OFF.includes(k)} checked={prefs[k]} onChange={(e) => set(k, e.target.checked)}/>
          : <input disabled={OFF.includes(k)} value={prefs[k]} placeholder="Demo value" onChange={(e) => set(k, e.target.value)}/>}
      </label>)}
      {title === 'Privacy and security' && <button className="secondary" disabled={!historyCount} onClick={clearHistory}>Clear session scan history ({historyCount})</button>}
    </section>)}
    <section><h2>Legal</h2><button className="link" onClick={() => open('terms')}>Terms of Service</button> <button className="link" onClick={() => open('privacy')}>Privacy Policy</button></section>
  </div>;
}
