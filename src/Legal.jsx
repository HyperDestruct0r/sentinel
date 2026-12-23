import { META, DOCS } from './legalContent';

export function LegalDoc({ id, onBack }) {
  const jump = (i) => document.getElementById(`s${i}`)?.scrollIntoView();
  return <article className="legal">
    <button className="link" onClick={onBack}>Back to Sentinel</button>
    <h1>{META[id].title}</h1>
    <p className="notice"><strong>Working draft, not legally effective.</strong> Operational details need verification, a jurisdiction must be established, and qualified legal review is required.</p>
    <p className="muted">Version {META[id].version}. Effective date: {META.effective}. Last updated: {META.updated}.</p>
    <nav aria-label="Contents"><ol>{DOCS[id].map(([h], i) => <li key={h}><button className="link" onClick={() => jump(i)}>{h}</button></li>)}</ol></nav>
    {DOCS[id].map(([h, t], i) => <section id={`s${i}`} key={h}><h2>{i + 1}. {h}</h2>{t.split('\n').map((p) => <p key={p}>{p}</p>)}</section>)}
  </article>;
}

export function Onboarding({ checks, setChecks, open, onContinue, declined, setDeclined }) {
  if (declined) return <div className="legal"><h1>Acceptance is required to use Sentinel</h1><p>You need to accept both the Terms of Service and the Privacy Policy to continue. Your choice has not been sent to or recorded on a server. This page stays open; close the tab yourself if you want to leave.</p><button className="secondary" onClick={() => setDeclined(false)}>Return to acceptance</button></div>;
  return <div className="legal">
    <h1>Welcome to Sentinel</h1>
    <p>Sentinel is an AI-assisted workspace for software security analysis. Before getting started, please review the following documents governing the use of Sentinel.</p>
    <p className="notice"><strong>Prototype notice:</strong> This is a simulated acceptance experience. Your selections are not submitted to a server or recorded as legally meaningful acceptance.</p>
    {['terms', 'privacy'].map((id) => <div className="accept" key={id}>
      <label><input type="checkbox" checked={checks[id]} onChange={(e) => setChecks({ ...checks, [id]: e.target.checked })}/> I have reviewed the draft {META[id].title}</label>
      <button className="link" onClick={() => open(id)}>Read it</button>
    </div>)}
    <button className="primary" disabled={!checks.terms || !checks.privacy} onClick={onContinue}>Continue</button>
    <button className="secondary" onClick={() => setDeclined(true)}>Decline</button>
  </div>;
}

export const Footer = ({ open }) => <footer className="footer">
  <button className="link" onClick={() => open('terms')}>Terms of Service</button>
  <button className="link" onClick={() => open('privacy')}>Privacy Policy</button>
  <details><summary>About Sentinel</summary>AI-assisted security analysis, in the SecScan context.</details>
  <span>Version 0.1.0, preview</span>
</footer>;
