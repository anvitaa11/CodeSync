import {useEffect,useState} from 'react';
import {useParams} from 'react-router-dom';
import Editor,{loader} from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
import {FileCode,Pencil,Plus,Trash2,X} from 'lucide-react';
import {toast} from 'sonner';
import {useTheme} from '../context/ThemeProvider';
import {useFiles,languageOf} from '../store/fileStore';
import {execute} from '../services/executionService';
import {errorText} from '../services/api';
import {connect,WS_URL} from '../services/collaborationService';
self.MonacoEnvironment={getWorker:(_,l)=>l==='typescript'||l==='javascript'?new TsWorker():l==='json'?new JsonWorker():l==='css'?new CssWorker():l==='html'?new HtmlWorker():new EditorWorker()};
loader.config({monaco});
export default function WorkspacePage(){
  const {id='demo'}=useParams(), {dark}=useTheme(), s=useFiles(), file=s.files.find(f=>f.id===s.active);
  const [ed,setEd]=useState<monaco.editor.IStandaloneCodeEditor|null>(null), [size,setSize]=useState(14), [wrap,setWrap]=useState(false), [input,setInput]=useState(''), [output,setOutput]=useState('Run a file to see output.'), [busy,setBusy]=useState(false), [status,setStatus]=useState('local only');
  const fileId=file?.id;
  useEffect(()=>{const f=useFiles.getState().files.find(x=>x.id===fileId);if(!WS_URL||!ed||!f)return;return connect(`${id}:${f.id}`,ed,f.content,setStatus)},[ed,fileId,id]);
  const ask=(current='')=>{const n=window.prompt('File name, e.g. main.py',current)?.trim();if(!n)return;if(s.files.some(f=>f.name===n)){toast.error('That name already exists.');return}return n};
  const run=async()=>{if(!file)return;setBusy(true);try{setOutput((await execute({language:languageOf(file.name),code:file.content,input})).output)}catch(e){setOutput(errorText(e))}finally{setBusy(false)}};
  return <div className="flex flex-col md:h-[calc(100vh-3.5rem)] md:flex-row">
    <aside className="border-b border-line bg-side p-2 md:w-56 md:border-r">
      <div className="mb-2 flex items-center justify-between font-medium">Files<button className="btn" aria-label="New file" onClick={()=>{const n=ask();if(n)s.add(n)}}><Plus size={14}/></button></div>
      {s.files.map(f=><div key={f.id} className={`flex items-center gap-2 rounded px-2 py-1 ${f.id===s.active?'bg-bg text-accent':''}`}>
        <button className="flex flex-1 items-center gap-2 truncate" onClick={()=>s.open(f.id)}><FileCode size={14}/>{f.name}</button>
        <button aria-label={`Rename ${f.name}`} onClick={()=>{const n=ask(f.name);if(n)s.rename(f.id,n)}}><Pencil size={13}/></button>
        <button aria-label={`Delete ${f.name}`} onClick={()=>{if(window.confirm(`Delete ${f.name}?`))s.remove(f.id)}}><Trash2 size={13}/></button></div>)}
    </aside>
    <section className="flex min-w-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-line p-2">
        {s.tabs.map(t=>{const f=s.files.find(x=>x.id===t);return f&&<span key={t} className={`btn ${t===s.active?'border-accent':''}`}><button onClick={()=>s.open(t)}>{f.name}</button><button aria-label="Close tab" onClick={()=>s.close(t)}><X size={12}/></button></span>})}
        <span className="flex-1"/>
        <span className="text-xs text-muted">Saved in browser. Collaboration: {WS_URL?status:'off (no server set)'}</span>
        <button className="btn" onClick={()=>navigator.clipboard.writeText(location.href).then(()=>toast.success('Link copied'),()=>toast.error('Copy failed'))}>Invite</button>
        <button className="btn" onClick={()=>setSize(Math.max(10,size-1))}>A-</button><button className="btn" onClick={()=>setSize(Math.min(24,size+1))}>A+</button>
        <button className="btn" onClick={()=>setWrap(!wrap)}>Wrap {wrap?'on':'off'}</button>
        <button className="btn" disabled={!file||!['javascript','typescript','json','css','html'].includes(languageOf(file.name))} onClick={()=>ed?.getAction('editor.action.formatDocument')?.run()}>Format</button>
        <button className="btn primary" disabled={!file||busy} onClick={run}>{busy?'Running':'Run'}</button>
      </div>
      <div className="h-[55vh] md:h-auto md:flex-1">{file?<Editor path={file.id} language={languageOf(file.name)} value={WS_URL?undefined:file.content} defaultValue={file.content} theme={dark?'vs-dark':'vs'} options={{fontSize:size,wordWrap:wrap?'on':'off',automaticLayout:true,minimap:{enabled:false}}} onMount={setEd} onChange={v=>s.edit(file.id,v??'')}/>:<p className="p-6 text-muted">Select or create a file.</p>}</div>
      <div className="grid gap-2 border-t border-line p-2 md:grid-cols-3"><textarea className="field" rows={4} placeholder="Custom input" value={input} onChange={e=>setInput(e.target.value)}/><pre aria-live="polite" className="panel overflow-auto md:col-span-2">{output}</pre></div>
    </section>
  </div>;
}
