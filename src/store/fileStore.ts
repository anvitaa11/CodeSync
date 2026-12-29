import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export interface CodeFile{id:string;name:string;content:string}
const ext:Record<string,string>={java:'java',py:'python',js:'javascript',ts:'typescript',cpp:'cpp',html:'html',css:'css',sql:'sql',json:'json'};
export const languageOf=(n:string)=>ext[n.split('.').pop()??'']??'plaintext';
interface State{files:CodeFile[];tabs:string[];active:string;open:(id:string)=>void;close:(id:string)=>void;add:(name:string)=>void;rename:(id:string,name:string)=>void;remove:(id:string)=>void;edit:(id:string,content:string)=>void}
export const useFiles=create<State>()(persist((set,get)=>({
  files:[{id:'1',name:'Main.java',content:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, CodeSync");\n  }\n}\n'},{id:'2',name:'app.ts',content:'export const sum = (a: number, b: number) => a + b;\n'}],
  tabs:['1'],active:'1',
  open:id=>set(s=>({active:id,tabs:s.tabs.includes(id)?s.tabs:[...s.tabs,id]})),
  close:id=>set(s=>{const tabs=s.tabs.filter(t=>t!==id);return {tabs,active:s.active===id?tabs.at(-1)??'':s.active}}),
  add:name=>{const id=crypto.randomUUID();set(s=>({files:[...s.files,{id,name,content:''}]}));get().open(id)},
  rename:(id,name)=>set(s=>({files:s.files.map(f=>f.id===id?{...f,name}:f)})),
  remove:id=>{get().close(id);set(s=>({files:s.files.filter(f=>f.id!==id)}))},
  edit:(id,content)=>set(s=>({files:s.files.map(f=>f.id===id?{...f,content}:f)}))
}),{name:'codesync-files'}));
