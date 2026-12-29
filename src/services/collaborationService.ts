import * as Y from 'yjs';
import {WebsocketProvider} from 'y-websocket';
import {MonacoBinding} from 'y-monaco';
import type {editor} from 'monaco-editor';
export const WS_URL:string=import.meta.env.VITE_WS_URL??'';
export function connect(room:string,ed:editor.IStandaloneCodeEditor,initial:string,onState:(s:string)=>void){
  const doc=new Y.Doc(), provider=new WebsocketProvider(WS_URL,room,doc), text=doc.getText('code');
  let binding:MonacoBinding|undefined, status='connecting';
  const report=()=>onState(`${status}, ${provider.awareness.getStates().size} in file`);
  provider.awareness.setLocalStateField('user',{name:`User ${doc.clientID%1000}`});
  provider.on('status',(e:{status:string})=>{status=e.status;report()});
  provider.awareness.on('change',report);
  provider.on('sync',(ok:boolean)=>{const model=ed.getModel();if(!ok||binding||!model)return;
    if(!text.length)text.insert(0,initial);
    binding=new MonacoBinding(text,model,new Set([ed]),provider.awareness)});
  return ()=>{binding?.destroy();provider.destroy();doc.destroy()};
}
