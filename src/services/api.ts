import axios from 'axios';
export const DEMO=import.meta.env.VITE_DEMO_MODE!=='false';
export const api=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL??'http://localhost:8080/api',timeout:10000});
export const getToken=()=>sessionStorage.getItem('token')??localStorage.getItem('token');
export const logout=()=>{sessionStorage.removeItem('token');localStorage.removeItem('token')};
api.interceptors.request.use(c=>{const t=getToken();if(t)c.headers.Authorization=`Bearer ${t}`;return c});
api.interceptors.response.use(r=>r,e=>{if(axios.isAxiosError(e)&&e.response?.status===401&&!e.config?.url?.startsWith('/auth')){logout();location.assign('/login')}return Promise.reject(e)});
export const errorText=(e:unknown)=>axios.isAxiosError<{message?:string}>(e)?e.response?.data?.message??e.message:'Something went wrong';
