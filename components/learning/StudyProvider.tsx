'use client';
import { createContext, useContext, useMemo, useSyncExternalStore, useEffect } from 'react';
import type { Locale } from '@/lib/learning-types';
const EVENT = 'quantoom-study-change';
function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify); window.addEventListener('storage', notify);
  return () => { window.removeEventListener(EVENT, notify); window.removeEventListener('storage', notify); };
}
function read(key: string, fallback: string) { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } }
function save(key: string, value: string) { try { localStorage.setItem(key, value); } catch { /* Private browsing can disable storage. */ } window.dispatchEvent(new Event(EVENT)); }
const Context = createContext<{ lang: Locale; setLang: (l: Locale) => void; completed: string[]; toggleComplete: (id: string) => void }>({lang:'el',setLang:()=>{},completed:[],toggleComplete:()=>{}});
export function StudyProvider({children}: {children: React.ReactNode}) {
  const storedLang = useSyncExternalStore(subscribe, () => read('quantoom-language','el'), () => 'el');
  const raw = useSyncExternalStore(subscribe, () => read('quantoom-completed','[]'), () => '[]');
  const lang: Locale = storedLang === 'en' ? 'en' : 'el';
  const completed = useMemo<string[]>(() => { try { const a=JSON.parse(raw); return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]; } catch { return []; } },[raw]);
  useEffect(() => { document.documentElement.lang=lang; },[lang]);
  return <Context.Provider value={{lang, setLang:l=>save('quantoom-language',l), completed, toggleComplete:id=>save('quantoom-completed',JSON.stringify(completed.includes(id)?completed.filter(x=>x!==id):[...completed,id]))}}>{children}</Context.Provider>;
}
export const useStudy = () => useContext(Context);
