import {lazy,Suspense,type ReactNode} from 'react';
import {Navigate,Route,Routes,useLocation} from 'react-router-dom';
import {Toaster} from 'sonner';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import {getToken} from './services/api';
import {useTheme} from './context/ThemeProvider';
const WorkspacePage=lazy(()=>import('./pages/WorkspacePage'));
const Private=({children}:{children:ReactNode})=>getToken()?<>{children}</>:<Navigate to="/login" replace/>;
export default function App(){
  const {dark}=useTheme();useLocation();
  return <><Header/><Toaster theme={dark?'dark':'light'}/><Suspense fallback={<p className="p-6">Loading</p>}><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/login" element={<AuthPage key="l" mode="login"/>}/>
    <Route path="/register" element={<AuthPage key="r" mode="register"/>}/>
    <Route path="/dashboard" element={<Private><DashboardPage/></Private>}/>
    <Route path="/workspace/:id" element={<Private><WorkspacePage/></Private>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Suspense></>;
}
