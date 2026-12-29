import {useState} from 'react';
import {Link} from 'react-router-dom';
export default function DashboardPage(){
  const [items,setItems]=useState<string[]>(()=>JSON.parse(localStorage.getItem('workspaces')??'["Sample workspace"]'));
  const [q,setQ]=useState(''), [name,setName]=useState('');
  const create=()=>{const n=name.trim();if(!n||items.includes(n))return;const next=[...items,n];setItems(next);setName('');localStorage.setItem('workspaces',JSON.stringify(next))};
  return <main className="mx-auto max-w-4xl space-y-4 p-6">
    <h1 className="text-2xl font-semibold">Your workspaces</h1>
    <p className="text-muted">Demo data, saved in this browser.</p>
    <div className="flex flex-wrap gap-2"><input className="field max-w-xs" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/><input className="field max-w-xs" placeholder="New workspace name" value={name} onChange={e=>setName(e.target.value)}/><button className="btn primary" onClick={create} disabled={!name.trim()}>Create workspace</button></div>
    <div className="grid gap-3 sm:grid-cols-2">{items.filter(i=>i.toLowerCase().includes(q.toLowerCase())).map(i=><Link key={i} className="panel hover:border-accent" to={`/workspace/${encodeURIComponent(i)}`}>{i}</Link>)}</div>
  </main>;
}
