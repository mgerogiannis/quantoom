'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { groups, lessons } from '@/lib/curriculum';
import { useStudy } from './StudyProvider';
export default function StudyShell({children}: {children:React.ReactNode}) {
  const {lang,setLang,completed}=useStudy(), path=usePathname();
  const [query,setQuery]=useState(''),[open,setOpen]=useState(false);
  const text=(en:string,el:string)=>lang==='en'?en:el;
  const clean=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const matches=lessons.filter(l=>clean(`${l.title.en} ${l.title.el} ${l.id}`).includes(clean(query)));
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
  return <div className="study-app" lang={lang}>
    <a className="skip-link" href="#study-content">{text('Skip to content','Μετάβαση στο περιεχόμενο')}</a>
    <header className="study-header"><div className="study-brand"><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="study-sidebar" aria-label={text('Toggle navigation','Εμφάνιση μενού')}>☰</button><Link href="/" onClick={()=>setOpen(false)}><span className="study-mark">Q</span>quantoom<span className="study-tag">STUDY</span></Link></div><div className="header-breadcrumb">{text('Quantum information','Κβαντική πληροφορία')}<span>/</span>{path.startsWith('/simulator')?text('Simulator','Προσομοιωτής'):text('Study notes','Σημειώσεις μελέτης')}</div><div className="study-language" role="group" aria-label={text('Language','Γλώσσα')}><button aria-pressed={lang==='el'} onClick={()=>setLang('el')}>ΕΛ</button><button aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button></div></header>
    {open&&<button className="sidebar-backdrop" onClick={()=>setOpen(false)} aria-label={text('Close navigation','Κλείσιμο μενού')}/>}
    <aside id="study-sidebar" className={`study-sidebar ${open?'is-open':''}`} aria-label={text('Study navigation','Πλοήγηση μελέτης')}>
      <Link className={`side-main ${path==='/'?'current':''}`} href="/" onClick={()=>setOpen(false)}><span>◫</span>{text('Overview','Επισκόπηση')}</Link>
      <Link className={`side-main simulator-link ${path.startsWith('/simulator')?'current':''}`} href="/simulator" onClick={()=>setOpen(false)}><span>⌘</span>{text('Simulator','Προσομοιωτής')}<span className="side-arrow">↗</span></Link>
      <label className="topic-search"><span>{text('Find a concept','Βρες μια έννοια')}</span><div><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={text('Trace, Hilbert, fidelity…','Ίχνος, Hilbert, πιστότητα…')}/></div></label>
      <div className="sidebar-heading">{text('SUBJECTS','ΘΕΜΑΤΙΚΕΣ ΕΝΟΤΗΤΕΣ')}<span>{lessons.length}</span></div>
      <nav className="topic-nav">{query?<><p className="search-count" role="status">{matches.length} {text('results','αποτελέσματα')}</p>{matches.map(l=><Link className={path===`/learn/${l.id}`?'current':''} key={l.id} href={`/learn/${l.id}`} onClick={()=>setOpen(false)}>{l.title[lang]}</Link>)}</>:groups.map((g,i)=>{const items=lessons.filter(l=>l.group===g.id),active=items.some(l=>path===`/learn/${l.id}`);return <details key={`${g.id}-${active}`} open={active||undefined}><summary><span className="group-number">0{i+1}</span><span>{g.title[lang]}</span><span className="chevron">⌄</span></summary><div>{items.map(l=><Link aria-current={path===`/learn/${l.id}`?'page':undefined} className={path===`/learn/${l.id}`?'current':''} key={l.id} href={`/learn/${l.id}`} onClick={()=>setOpen(false)}><span className={`topic-dot ${completed.includes(l.id)?'done':''}`}>{completed.includes(l.id)?'✓':''}</span>{l.title[lang]}</Link>)}</div></details>})}</nav>
      <Link href="/glossary" onClick={()=>setOpen(false)} className={`side-main ${path==='/glossary'?'current':''}`}><span>α</span>{text('Notation and glossary','Συμβολισμοί και γλωσσάρι')}</Link>
      <div className="sidebar-progress"><div><span>{text('Your progress','Η πρόοδός σου')}</span><strong>{completed.filter(id=>lessons.some(l=>l.id===id)).length}/{lessons.length}</strong></div><progress max={lessons.length} value={completed.filter(id=>lessons.some(l=>l.id===id)).length}/><small>{text('Saved in this browser','Αποθηκεύεται σε αυτόν τον browser')}</small></div>
    </aside>
    <main inert={open} id="study-content" className={`study-main ${path.startsWith('/simulator')?'simulator-main':''}`} tabIndex={-1}>{children}</main>
  </div>;
}
