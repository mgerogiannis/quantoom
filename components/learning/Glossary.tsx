'use client';
import Link from 'next/link';
import { useState } from 'react';
import { lessons } from '@/lib/curriculum';
import { useStudy } from './StudyProvider';
import { MathText,Prose } from './Math';
const symbols=[
 ['z^*,\\bar z','Complex conjugate','Συζυγής μιγαδικού','conjugation'],
 ['A^T','Transpose','Ανάστροφος πίνακας','adjoint'],
 ['A^\\dagger','Adjoint / conjugate transpose','Συζυγής ανάστροφος','adjoint'],
 ['A^{-1}','Inverse','Αντίστροφος πίνακας','inverse'],
 ['\\operatorname{tr}A','Trace','Ίχνος','trace'],
 ['\\operatorname{rank}A','Rank','Βαθμός','rank'],
 ['A\\succeq0','Positive semidefinite','Θετικά ημιορισμένος','positive'],
 ['I_A,\\mathbf1_A','Identity on A','Ταυτοτικός στο A','matrices'],
 ['\\mathcal H_A','Hilbert space of A','Χώρος Hilbert του A','hilbert'],
 ['L(\\mathcal H_A)','Linear operators on A','Γραμμικοί τελεστές στο A','matrices'],
 ['|\\psi\\rangle,\\langle\\psi|','Ket and bra','Ket και bra','dirac'],
 ['\\otimes','Tensor product','Τανυστικό γινόμενο','tensor-product'],
 ['\\rho_A','Density operator','Τελεστής πυκνότητας','density-matrices'],
 ['\\operatorname{tr}_B','Partial trace over B','Μερικό ίχνος ως προς B','partial-trace'],
 ['E_x','POVM effect','Τελεστής αποτελέσματος POVM','povm'],
 ['\\mathcal E^\\dagger','Adjoint map','Συζυγής απεικόνιση','adjoint-channel'],
 ['K_k','Kraus operator','Τελεστής Kraus','kraus'],
 ['J_{BR}','Unnormalized Choi matrix','Μη κανονικοποιημένος πίνακας Choi','choi'],
 ['\\|A\\|_1','Trace norm (Schatten 1)','Νόρμα ίχνους (Schatten 1)','trace-norm'],
 ['\\|A\\|_\\infty','Operator norm (Schatten ∞)','Τελεστική νόρμα (Schatten ∞)','operator-norm'],
 ['D,\\delta_{\\rm tr}','Trace distance','Απόσταση ίχνους','trace-distance'],
 ['F(\\rho,\\sigma)','Root fidelity','Ριζική πιστότητα','fidelity'],
 ['P(\\rho,\\sigma)','Purified distance','Καθαροποιημένη απόσταση','purified-distance'],
 ['\\|\\mathcal E\\|_\\diamond','Diamond norm','Διαμαντική νόρμα','diamond-distance'],
 ['S(\\rho),H(A)_\\rho','Von Neumann entropy','Εντροπία von Neumann','von-neumann'],
 ['D_{\\rm rel}(\\rho\\|\\sigma)','Quantum relative entropy','Κβαντική σχετική εντροπία','relative-entropy'],
 ['[A,B]','Commutator','Μεταθέτης','measurements-stabilizers'],
];
export default function Glossary(){const{lang}=useStudy(),[query,setQuery]=useState(''),t=(en:string,el:string)=>lang==='en'?en:el,normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=normalize(query),filtered=lessons.filter(l=>normalize(`${l.title.en} ${l.title.el} ${l.id}`).includes(q));return <div className="study-page glossary-page"><div className="page-eyebrow">REFERENCE / ΑΝΑΦΟΡΑ</div><h1>{t('Notation and glossary','Συμβολισμοί και γλωσσάρι')}</h1><p className="page-description">{t('A symbol can have different conventions across papers. These are the definitions used in Quantoom.','Ένα σύμβολο μπορεί να έχει διαφορετικές συμβάσεις από paper σε paper. Εδώ βρίσκεις τους ορισμούς που χρησιμοποιεί το Quantoom.')}</p><div className="glossary-table"><table><caption>{t('Notation used in the lessons','Συμβολισμοί των μαθημάτων')}</caption><thead><tr><th>{t('Symbol','Σύμβολο')}</th><th>English</th><th>Ελληνικά</th></tr></thead><tbody>{symbols.map(([symbol,en,el,id])=><tr key={symbol}><td><MathText value={symbol}/></td><td><Link href={`/learn/${id}`}>{en}</Link></td><td><Link href={`/learn/${id}`}>{el}</Link></td></tr>)}</tbody></table></div><div className="section-label"><h2>{t('All concepts','Όλες οι έννοιες')}</h2></div><label className="glossary-search">{t('Search in either language','Αναζήτηση σε οποιαδήποτε γλώσσα')}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Hilbert, ίχνος, fidelity…"/></label><p className="search-count" role="status">{filtered.length} {t('concepts','έννοιες')}</p><div className="glossary-concepts">{filtered.map(l=><article key={l.id}><h2><Link href={`/learn/${l.id}`}>{l.title[lang]} ↗</Link></h2><small>{l.title[lang==='el'?'en':'el']}</small><p><Prose text={l.definition[lang]}/></p></article>)}</div></div>}
