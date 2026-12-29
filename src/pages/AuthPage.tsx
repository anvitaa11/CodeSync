import {useState,type FormEvent} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {toast} from 'sonner';
import {authenticate} from '../services/authService';
import {errorText,DEMO} from '../services/api';
export default function AuthPage({mode}:{mode:'login'|'register'}){
  const reg=mode==='register', nav=useNavigate();
  const [v,setV]=useState({name:'',email:'',password:'',confirm:''}), [show,setShow]=useState(false), [remember,setRemember]=useState(false), [error,setError]=useState(''), [busy,setBusy]=useState(false);
  async function submit(e:FormEvent){e.preventDefault();
    if(reg&&!v.name.trim())return setError('Enter your full name.');
    if(!/^\S+@\S+\.\S+$/.test(v.email))return setError('Enter a valid email.');
    if(v.password.length<8)return setError('Password needs at least 8 characters.');
    if(reg&&v.password!==v.confirm)return setError('Passwords do not match.');
    setBusy(true);setError('');
    try{await authenticate(mode,{name:reg?v.name:undefined,email:v.email,password:v.password},remember);nav('/dashboard')}catch(x){setError(errorText(x))}finally{setBusy(false)}
  }
  const field=(k:keyof typeof v,label:string,type='text')=><label className="block">{label}<input className="field mt-1" type={type} value={v[k]} onChange={e=>setV({...v,[k]:e.target.value})}/></label>;
  return <form noValidate onSubmit={submit} className="panel mx-auto mt-12 max-w-sm space-y-3">
    <h1 className="text-xl font-semibold">{reg?'Create account':'Sign in'}</h1>
    {DEMO&&<p className="text-muted">Demo: any valid email and 8+ characters. Nothing is sent or stored.</p>}
    {reg&&field('name','Full name')}{field('email','Email','email')}{field('password','Password',show?'text':'password')}{reg&&field('confirm','Confirm password',show?'text':'password')}
    <div className="flex justify-between"><label><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember me</label><button type="button" className="text-accent" onClick={()=>setShow(!show)}>{show?'Hide':'Show'} password</button></div>
    {error&&<p role="alert" className="font-medium">{error}</p>}
    <button className="btn primary w-full" disabled={busy}>{busy?'Please wait':reg?'Register':'Log in'}</button>
    <div className="flex justify-between text-accent"><Link to={reg?'/login':'/register'}>{reg?'I have an account':'Create account'}</Link>{!reg&&<button type="button" onClick={()=>toast('Password reset needs a backend endpoint.')}>Forgot password?</button>}</div>
  </form>;
}
