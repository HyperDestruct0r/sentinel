import { useState } from 'react';
import { FileCode2, X } from 'lucide-react';
import { ALLOWED, MAX_FILES, MAX_BYTES } from './config';
const ext = (n) => n.split('.').pop().toLowerCase();
const size = (b) => b < 1024 ? `${b} B` : `${(b / 1024).toFixed(1)} KB`;

export default function Attachments({ files, setFiles }) {
  const [errors, setErrors] = useState([]);
  const [preview, setPreview] = useState(null);
  async function open(f) {
    try { setPreview({ file: f, text: await f.slice(0, 20000).text() }); }
    catch { setErrors([`${f.name}: could not be read`]); }
  }
  function add(list) {
    const next = [...files], bad = [];
    for (const f of list) {
      if (!ALLOWED.includes(ext(f.name))) bad.push(`${f.name}: unsupported type`);
      else if (f.size > MAX_BYTES) bad.push(`${f.name}: larger than ${size(MAX_BYTES)}`);
      else if (next.some((x) => x.name === f.name && x.size === f.size)) bad.push(`${f.name}: already attached`);
      else if (next.length >= MAX_FILES) bad.push(`${f.name}: limit is ${MAX_FILES} files`);
      else next.push(f);
    }
    setFiles(next); setErrors(bad);
  }
  return <div className="attach" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}>
    <label className="file-pick">Attach files or drop them here
      <input type="file" multiple accept={ALLOWED.map((e) => `.${e}`).join(',')} onChange={(e) => { add(e.target.files); e.target.value = ''; }}/></label>
    <small>{files.length ? `${files.length}/${MAX_FILES} attached` : `No files. Up to ${MAX_FILES} source files, ${size(MAX_BYTES)} each.`}</small>
    {files.length > 0 && <button className="link" onClick={() => { setFiles([]); setErrors([]); }}>Clear all</button>}
    <ul>{files.map((f) => <li key={f.name + f.size}><FileCode2 size={14}/><button className="link name" aria-label={`Preview ${f.name}`} onClick={() => open(f)}>{f.name}</button><small>{ext(f.name).toUpperCase()} · {size(f.size)}</small>
      <button className="icon-button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x !== f))}><X size={14}/></button></li>)}</ul>
    {preview && files.includes(preview.file) && <section className="preview" aria-label={`Preview of ${preview.file.name}`}>
      <button className="link" onClick={() => setPreview(null)}>Close preview</button>{preview.file.size > 20000 && <small> Showing the start of the file.</small>}
      <pre tabIndex={0}>{preview.text || '(empty file)'}</pre></section>}
    <div role="alert">{errors.map((e) => <p key={e}>{e}</p>)}</div>
  </div>;
}
