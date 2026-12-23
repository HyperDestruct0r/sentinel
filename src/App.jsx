import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ShieldCheck, Plus, Send, Code2, ChevronDown, Menu, X, Bot, User, Sparkles, AlertTriangle, FileCode2, Clock3, Settings2, Coins } from 'lucide-react';
import { analyzeCode } from './services/analysisApi';
import { credits, DEMO } from './services/creditService';
import Credits, { fmt } from './Credits.jsx';
import History from './History.jsx';
import Settings, { DEFAULTS } from './Settings.jsx';
import Admin from './Admin.jsx';
import Attachments from './Attachments.jsx';
import { LegalDoc, Onboarding, Footer } from './Legal.jsx';

const Prefs = createContext(DEFAULTS);
const RANK = ['low', 'medium', 'high', 'critical'];

const starterPrompts = [
  { icon: Code2, title: 'Review a code snippet', text: 'Review this code for potential security vulnerabilities and explain the evidence.' },
  { icon: ShieldCheck, title: 'Explain a security issue', text: 'Explain how to recognize and remediate common web application security weaknesses.' },
  { icon: FileCode2, title: 'Review a project design', text: 'What security concerns should I consider when reviewing this application architecture?' }
];

function Severity({ value }) {
  return <span className={`severity ${value}`}>{value}</span>;
}

function FindingCard({ finding }) {
  const [expanded, setExpanded] = useState(null);
  const p = useContext(Prefs);
  const minor = RANK.indexOf(finding.severity) < RANK.indexOf(p.severity.toLowerCase());
  const shown = expanded ?? (p.autoExpand && !minor);
  const full = p.report === 'Detailed';
  return (
    <section className="finding">
      <button className="finding-head" onClick={() => setExpanded(!shown)} aria-expanded={shown}>
        <span className="finding-icon"><AlertTriangle size={17} /></span>
        <span className="finding-title-wrap">
          <strong>{finding.title}</strong>
          <small>{finding.file} · lines {finding.lineStart}–{finding.lineEnd}{minor && ' · below your emphasis level'}</small>
        </span>
        <Severity value={finding.severity} />
        <ChevronDown className={shown ? 'rotate' : ''} size={17} />
      </button>
      {shown && <div className="finding-body">
        <div className="confidence">Confidence estimate: {Math.round(finding.confidence * 100)}%</div>
        <p>{finding.description}</p>
        {full && <><h4>Evidence</h4>
        <pre className="code-evidence"><code>{finding.evidence}</code></pre>
        <h4>Potential impact</h4>
        <p>{finding.impact}</p>
        </>}
        {p.remediation && <><h4>Suggested remediation</h4>
        <p>{finding.remediation}</p></>}
        <div className="review-note"><AlertTriangle size={14}/> Potential finding only. Verify the data flow and surrounding code before classifying it as a confirmed vulnerability.</div>
      </div>}
    </section>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');
  const [filename, setFilename] = useState('pasted-code.py');
  const [busy, setBusy] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [prefs, setPrefs] = useState(DEFAULTS);
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [checks, setChecks] = useState({ terms: false, privacy: false });
  const [legal, setLegal] = useState(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState(prefs.mode);
  function changePrefs(p) { if (p.mode !== prefs.mode) setMode(p.mode); setPrefs(p); }
  const endRef = useRef(null);
  const gutterRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [view, setView] = useState('assistant');
  const [overview, setOverview] = useState(null);
  const [estimate, setEstimate] = useState(null);
  const [history, setHistory] = useState([]);
  useEffect(() => {
    credits.getOverview().then(setOverview).catch(() => setOverview(null));
    credits.getEstimate().then(setEstimate).catch(() => setEstimate(null));
  }, []);
  const short = DEMO && overview && estimate && overview.balance.total < estimate.credits;
  const blocked = !DEMO || short;
  const go = (v) => { setView(v); setSidebarOpen(false); };
  const title = { assistant: 'Security assistant', history: 'Scan history', credits: 'Credits & Usage', settings: 'Settings', admin: 'Bonus credits (demo)' }[view];

  async function submit(text = input) {
    const pasted = showCode && code.trim() ? code : '';
    const trimmed = text.trim() || (files.length ? 'Review the attached files.' : pasted ? 'Review the pasted code.' : '');
    if (!trimmed || busy || blocked) return;
    if (prefs.confirmSubmit && (files.length || pasted) && !window.confirm('Submit this source code to the demo analysis?')) return;
    setBusy(true);
    setError('');
    const payload = [];
    for (const f of files) {
      try { payload.push({ name: f.name, content: await f.text() }); }
      catch { setBusy(false); setError(`Could not read ${f.name}. Remove it or attach it again.`); return; }
    }
    if (pasted) payload.push({ name: filename.trim() || 'pasted-code.txt', content: pasted });
    const userMessage = { role: 'user', content: files.length ? `${trimmed}\nAttached: ${files.map((f) => f.name).join(', ')}` : trimmed, code: pasted };
    setMessages((old) => [...old, userMessage]);
    setInput('');
    try {
      const result = await analyzeCode({ message: trimmed, mode, files: payload });
      setMessages((old) => [...old, { role: 'assistant', content: result.message, findings: result.findings || [], demo: true }]);
      setFiles([]);
      if (pasted) { setCode(''); setShowCode(false); }
      if (payload.length) setHistory((old) => [{ id: Date.now(), name: payload.map((f) => f.name).join(', '), at: new Date(), type: mode, findings: result.findings || [] }, ...old]);
    } catch {
      setMessages((old) => [...old, { role: 'assistant', content: 'The analysis request failed. Check the backend connection and try again.', findings: [] }]);
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 30);
    }
  }

  const canSend = Boolean(input.trim() || files.length || (showCode && code.trim()));

  function startNew() {
    setMessages([]);
    setInput('');
    setCode('');
    setShowCode(false);
    setFiles([]);
    setSidebarOpen(false);
    setView('assistant');
  }

  // Backend contract for acceptance: see BACKEND_CONTRACT.md
  if (legal) return <LegalDoc id={legal} onBack={() => setLegal(null)}/>;
  if (!accepted) return <Onboarding checks={checks} setChecks={setChecks} open={setLegal} onContinue={() => setAccepted(true)} declined={declined} setDeclined={setDeclined}/>;

  return (
    <Prefs.Provider value={prefs}>
    <div style={{ '--editor-size': `${prefs.fontSize}px` }} data-still={prefs.reduceMotion || undefined} className={`app-shell ${prefs.compact ? 'compact' : ''} ${prefs.layout === 'Wide' ? 'wide' : ''}`}>
      {sidebarOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={21}/></div>
          <div><strong>Sentinel</strong><span>CYBERSECURITY AI</span></div>
          <button className="icon-button close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><X size={18}/></button>
        </div>
        <button className="new-chat" onClick={startNew}><Plus size={17}/> New conversation</button>
        <div className="nav-label">WORKSPACE</div>
        <button className={`nav-item ${view === 'assistant' ? 'active' : ''}`} onClick={() => go('assistant')}><Bot size={17}/> Security assistant</button>
        <button className={`nav-item ${view === 'history' ? 'active' : ''}`} onClick={() => go('history')}><Clock3 size={17}/> Scan history</button>
        <div className="nav-label account">ACCOUNT</div>
        <button className={`nav-item ${view === 'credits' ? 'active' : ''}`} onClick={() => go('credits')}><Coins size={17}/> Credits &amp; Usage</button>
        <button className={`nav-item ${view === 'settings' ? 'active' : ''}`} onClick={() => go('settings')}><Settings2 size={17}/> Settings</button>
        {DEMO && <button className={`nav-item ${view === 'admin' ? 'active' : ''}`} onClick={() => go('admin')}><ShieldCheck size={17}/> Admin (demo)</button>}
        <div className="sidebar-bottom">
          {overview && <button className="balance-card" onClick={() => go('credits')}><small>Available credits{DEMO && ' (sample)'}</small><strong>{fmt(overview.balance.total)}</strong><small>Monthly {fmt(overview.balance.monthly)}, bonus {fmt(overview.balance.bonus)}</small><span>Credits &amp; Usage</span></button>}
          <div className="profile"><div className="avatar">U</div><div><strong>{prefs.displayName || (overview?.account.username ?? 'Not signed in')}</strong><small>{overview?.account.plan ?? 'No plan data'}</small></div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={19}/></button>
            <span className="crumb">Workspace</span><span className="slash">/</span><strong>{title}</strong>
          </div>
          <div className="top-right">{overview && <button className="top-balance" onClick={() => go('credits')}>{fmt(overview.balance.total)} credits{DEMO && ' (sample)'}</button>}<span className="model-pill" role="status"><span className="status-dot"/> {DEMO ? 'Demo mode' : 'Analysis unavailable'}</span></div>
        </header>

        {view === 'admin' && DEMO && <div className="chat-scroll"><Admin/></div>}
        {view === 'credits' && <div className="chat-scroll"><Credits data={overview}/></div>}
        {view === 'settings' && <div className="chat-scroll"><Settings prefs={prefs} onChange={changePrefs} clearHistory={() => setHistory([])} historyCount={history.length} open={setLegal}/></div>}
        {view === 'history' && <div className="chat-scroll">{DEMO ? <History items={history} Card={FindingCard}/> : <p className="page empty">History is unavailable until the backend is connected.</p>}</div>}
        {view === 'assistant' && <><div className="chat-scroll">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon"><Sparkles size={23}/></div>
              <div className="eyebrow">SECURITY ANALYSIS WORKSPACE</div>
              <h1>What are we securing<br/><span>today?</span></h1>
              <p className="welcome-copy">Review code, understand potential vulnerabilities, and explore practical remediation with your cybersecurity assistant.</p>
              <div className="starter-grid">
                {starterPrompts.map(({ icon: Icon, title, text }) => <button className="starter-card" key={title} onClick={() => submit(text)}><span><Icon size={18}/></span><strong>{title}</strong><small>{text}</small></button>)}
              </div>
              {DEMO && <p className="muted">Demo mode: responses are samples. Nothing is sent or scanned.</p>}
            </div>
          ) : (
            <div className="message-list">
              {messages.map((m, i) => <div className={`message-row ${m.role}`} key={i}>
                <div className={`message-avatar ${m.role}`}>{m.role === 'assistant' ? <Bot size={17}/> : <User size={17}/>}</div>
                <div className="message-content">
                  <div className="message-author">{m.role === 'assistant' ? 'Sentinel' : 'You'}</div>
                  <p>{m.content}</p>
                  {m.code && <pre className="attached-code"><code>{m.code}</code></pre>}
                  {m.demo && <div className="demo-label">DEMO DATA · NOT A REAL SCAN</div>}
                  {m.findings?.map((f) => <FindingCard key={f.id} finding={f}/>)}
                </div>
              </div>)}
              {busy && <div className="typing"><span/><span/><span/> Analyzing demo response…</div>}
              <div ref={endRef}/>
            </div>
          )}
        </div>

        <div className="composer-area">
          {showCode && <div className="code-attachment">
            <div className="code-attachment-head"><div><Code2 size={16}/><strong>Code to review</strong></div><button className="icon-button" onClick={() => setShowCode(false)} aria-label="Remove code"><X size={16}/></button></div>
            <input className="filename-input" value={filename} onChange={(e) => setFilename(e.target.value)} aria-label="Filename"/>
            <div className="editor" style={{ '--rows': prefs.rows }}>{prefs.lineNumbers && <pre className="gutter" ref={gutterRef} aria-hidden="true">{code.split('\n').map((_, i) => i + 1).join('\n')}</pre>}<textarea aria-label="Code to review" spellCheck={false} onScroll={(e) => { if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop; }} value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste code here. It stays in this browser." rows={prefs.rows} wrap={prefs.wrap && !prefs.lineNumbers ? 'soft' : 'off'}/></div>
          </div>}
          <Attachments files={files} setFiles={setFiles}/>
          {error && <div className="estimate" role="alert">{error}</div>}
          <div className="estimate" role="status">{!DEMO ? 'Analysis is unavailable until the backend is connected.' : short ? `Not enough credits: ${fmt(overview.balance.total)} available, about ${fmt(estimate.credits)} needed.` : !canSend ? 'Add a message, file or code to see a sample estimate.' : estimate && overview ? `Sample estimate: ${fmt(estimate.credits)} credits, leaving about ${fmt(overview.balance.total - estimate.credits)}. Demo runs are not charged.` : 'No cost estimate available.'}</div>
          <div className="composer">
            <div className="composer-tools">
              <button className={`tool-button ${showCode ? 'selected' : ''}`} onClick={() => setShowCode(!showCode)}><Code2 size={15}/> {showCode ? 'Code attached' : 'Add code'}</button>
              <div className="mode-select"><span className="mode-dot"/> <select value={mode} onChange={(e) => setMode(e.target.value)} aria-label="Analysis mode"><option>Security review</option><option>Explain concept</option><option>Remediation guidance</option></select></div>
            </div>
            <div className="composer-input-row">
              <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }} placeholder="Ask about code security, vulnerabilities, or remediation…" rows={2}/>
              <button className="send-button" onClick={() => submit()} disabled={!canSend || busy || blocked} aria-label="Send message"><Send size={17}/></button>
            </div>
          </div>
          <div className="disclaimer">AI-generated security analysis can be incorrect. Review findings before acting on them. <span>·</span> Shift + Enter for a new line</div>
        </div>
        </>}
        <Footer open={setLegal}/>
      </main>
    </div>
    </Prefs.Provider>
  );
}
