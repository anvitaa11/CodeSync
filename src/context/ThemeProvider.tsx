import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
const Ctx=createContext({dark:false,toggle:()=>{}});
export const useTheme=()=>useContext(Ctx);
export function ThemeProvider({children}:{children:ReactNode}){
  const [dark,setDark]=useState(()=>{const s=localStorage.getItem('theme');return s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches});
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark]);
  const toggle=()=>{localStorage.setItem('theme',dark?'light':'dark');setDark(!dark)};
  return <Ctx.Provider value={{dark,toggle}}>{children}</Ctx.Provider>;
}
