import { useRef, useState } from 'react';
import { ShieldCheck, Plus, Send, Paperclip, Code2, ChevronDown, Menu, X, Bot, User, Sparkles, AlertTriangle, CheckCircle2, FileCode2, Clock3, Settings2 } from 'lucide-react';
import { analyzeCode } from './services/analysisApi';

const starterPrompts = [
  { icon: Code2, title: 'Review a code snippet', text: 'Review this code for potential security vulnerabilities and explain the evidence.' },
  { icon: ShieldCheck, title: 'Explain a security issue', text: 'Explain how to recognize and remediate common web application security weaknesses.' },
  { icon: FileCode2, title: 'Review a project design', text: 'What security concerns should I consider when reviewing this application architecture?' }
];

function Severity({ value }) {
  return <span className={`severity ${value}`}>{value}</span>;
}

function FindingCard({ finding }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <section className="finding">
      <button className="finding-head" onClick={() => setExpanded(!expanded)}>
        <span className="finding-icon"><AlertTriangle size={17} /></span>
        <span className="finding-title-wrap">
          <strong>{finding.title}</strong>
          <small>{finding.file} · lines {finding.lineStart}–{finding.lineEnd}</small>
        </span>
        <Severity value={finding.severity} />
        <ChevronDown className={expanded ? 'rotate' : ''} size={17} />
      </button>
      {expanded && <div className="finding-body">
        <div className="confidence">Confidence estimate: {Math.round(finding.confidence * 100)}%</div>
        <p>{finding.description}</p>
        <h4>Evidence</h4>
        <pre className="code-evidence"><code>{finding.evidence}</code></pre>
        <h4>Potential impact</h4>
        <p>{finding.impact}</p>
        <h4>Suggested remediation</h4>
        <p>{finding.remediation}</p>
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
  const [mode, setMode] = useState('Security review');
  const endRef = useRef(null);

  async function submit(text = input) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMessage = { role: 'user', content: trimmed, code: showCode ? code : '' };
    setMessages((old) => [...old, userMessage]);
    setInput('');
    setBusy(true);
    try {
      const result = await analyzeCode({ message: trimmed, code: showCode ? code : '', filename });
      setMessages((old) => [...old, { role: 'assistant', content: result.message, findings: result.findings || [], demo: true }]);
    } catch {
      setMessages((old) => [...old, { role: 'assistant', content: 'The analysis request failed. Check the backend connection and try again.', findings: [] }]);
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 30);
    }
  }

  function startNew() {
    setMessages([]);
    setInput('');
    setCode('');
    setShowCode(false);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={21}/></div>
          <div><strong>Sentinel</strong><span>CYBERSECURITY AI</span></div>
          <button className="icon-button close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><X size={18}/></button>
        </div>
        <button className="new-chat" onClick={startNew}><Plus size={17}/> New conversation</button>
        <div className="nav-label">WORKSPACE</div>
        <button className="nav-item active"><Bot size={17}/> Security assistant</button>
        <button className="nav-item" onClick={() => alert('Scan history will be added when the backend is connected.')}><Clock3 size={17}/> Scan history</button>
        <div className="sidebar-bottom">
          <div className="connection"><span className="status-dot"/> <span>Frontend demo</span><small>Backend not connected</small></div>
          <button className="nav-item" onClick={() => alert('Backend settings will be implemented during integration.')}><Settings2 size={17}/> Settings</button>
          <div className="profile"><div className="avatar">U</div><div><strong>Workspace user</strong><small>Local preview</small></div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={19}/></button>
            <span className="crumb">Workspace</span><span className="slash">/</span><strong>Security assistant</strong>
          </div>
          <div className="top-right"><span className="model-pill"><span className="status-dot"/> Mock model</span><button className="icon-button" title="Settings"><Settings2 size={18}/></button></div>
        </header>

        <div className="chat-scroll">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon"><Sparkles size={23}/></div>
              <div className="eyebrow">SECURITY ANALYSIS WORKSPACE</div>
              <h1>What are we securing<br/><span>today?</span></h1>
              <p className="welcome-copy">Review code, understand potential vulnerabilities, and explore practical remediation with your cybersecurity assistant.</p>
              <div className="starter-grid">
                {starterPrompts.map(({ icon: Icon, title, text }) => <button className="starter-card" key={title} onClick={() => submit(text)}><span><Icon size={18}/></span><strong>{title}</strong><small>{text}</small></button>)}
              </div>
              <div className="demo-banner"><AlertTriangle size={16}/><span><strong>Preview mode:</strong> responses are simulated. No code is sent to a backend or scanned by a real model yet.</span></div>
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
            <textarea value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste code here. It will stay in this browser preview; no backend is connected." rows={5}/>
          </div>}
          <div className="composer">
            <div className="composer-tools">
              <button className={`tool-button ${showCode ? 'selected' : ''}`} onClick={() => setShowCode(!showCode)}><Paperclip size={15}/> {showCode ? 'Code attached' : 'Add code'}</button>
              <div className="mode-select"><span className="mode-dot"/> <select value={mode} onChange={(e) => setMode(e.target.value)} aria-label="Analysis mode"><option>Security review</option><option>Explain concept</option><option>Remediation guidance</option></select></div>
            </div>
            <div className="composer-input-row">
              <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }} placeholder="Ask about code security, vulnerabilities, or remediation…" rows={2}/>
              <button className="send-button" onClick={() => submit()} disabled={!input.trim() || busy} aria-label="Send message"><Send size={17}/></button>
            </div>
          </div>
          <div className="disclaimer">AI-generated security analysis can be incorrect. Review findings before acting on them. <span>·</span> Shift + Enter for a new line</div>
        </div>
      </main>
    </div>
  );
}
