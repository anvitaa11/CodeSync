import {api,DEMO} from './api';
export interface AuthRequest{name?:string;email:string;password:string}
export interface AuthResponse{token:string}
export async function authenticate(mode:'login'|'register',body:AuthRequest,remember:boolean){
  const token=DEMO?'demo-token':(await api.post<AuthResponse>(`/auth/${mode}`,body)).data.token;
  (remember?localStorage:sessionStorage).setItem('token',token);
}
