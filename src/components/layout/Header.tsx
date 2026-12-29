import {Link,useNavigate} from 'react-router-dom';
import {Code2,LogOut,Moon,Sun} from 'lucide-react';
import {useTheme} from '../../context/ThemeProvider';
import {getToken,logout,DEMO} from '../../services/api';
export default function Header(){
  const {dark,toggle}=useTheme(), nav=useNavigate();
  return <header className="flex h-14 items-center gap-3 border-b border-line bg-side px-4">
    <Link to="/" className="flex items-center gap-2 font-semibold"><Code2 size={18} className="text-accent"/>CodeSync</Link>
    {DEMO&&<span className="rounded border border-line px-2 text-xs text-muted">Demo mode</span>}
    <span className="flex-1"/>
    <button className="btn" onClick={toggle} aria-label="Toggle theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
    {getToken()?<><Link className="btn" to="/dashboard">Dashboard</Link><button className="btn" aria-label="Log out" onClick={()=>{logout();nav('/login')}}><LogOut size={16}/></button></>:<Link className="btn" to="/login">Sign in</Link>}
  </header>;
}
