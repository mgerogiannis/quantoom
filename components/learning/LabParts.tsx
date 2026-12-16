'use client';
import type { ReactNode } from 'react';
import { fmt,formatC,type Matrix,type V3 } from '@/lib/learning-math';
export function Range({label,value,onChange,min=0,max=1,step=.01,unit=''}:{label:string;value:number;onChange:(n:number)=>void;min?:number;max?:number;step?:number;unit?:string}){
 return <label className="lab-range"><span>{label}<output>{fmt(value)}{unit}</output></span><input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(+e.target.value)}/></label>;
}
export function MatrixView({matrix,label,diagonal=false,selected,onSelect}:{matrix:Matrix;label:string;diagonal?:boolean;selected?:[number,number][];onSelect?:(i:number,j:number)=>void}){
 return <div className="matrix-view"><span className="matrix-label">{label}</span><div className="matrix-scroll"><table aria-label={label}><tbody>{matrix.map((row,i)=><tr key={i}>{row.map((z,j)=>{const hot=selected?.some(([r,c])=>r===i&&c===j)||diagonal&&i===j;return <td key={j} className={hot?'matrix-hot':''} style={{background:hot?undefined:`rgba(${z.r<0?'223,146,115':'86,193,166'},${Math.min(.24,Math.sqrt(z.r*z.r+z.i*z.i)*.17)})`}}>{onSelect?<button onClick={()=>onSelect(i,j)} aria-label={`${label} [${i+1}, ${j+1}] = ${formatC(z)}`}>{formatC(z)}</button>:formatC(z)}</td>})}</tr>)}</tbody></table></div></div>;
}
export function Metrics({items}:{items:[string,string|number][]}){return <div className="lab-metrics" aria-live="polite">{items.map(([label,value])=><div key={label}><span>{label}</span><strong>{typeof value==='number'?fmt(value):value}</strong></div>)}</div>}
export function Plane({children,label='Coordinate plane',unit=35}:{children:ReactNode;label?:string;unit?:number}){
 return <svg className="coordinate-plane" viewBox="0 0 360 300" role="img" aria-label={label}><title>{label}</title>{Array.from({length:11},(_,i)=><g key={i}><line x1={180+(i-5)*unit} y1="10" x2={180+(i-5)*unit} y2="290" className="grid-line"/><line x1="10" y1={150+(i-5)*unit} x2="350" y2={150+(i-5)*unit} className="grid-line"/></g>)}<line x1="10" y1="150" x2="350" y2="150" className="axis-line"/><line x1="180" y1="10" x2="180" y2="290" className="axis-line"/><text x="338" y="168">x</text><text x="190" y="20">y</text><text x={180+unit-4} y="167">1</text><text x="186" y={150-unit+4}>1</text>{children}</svg>;
}
export function Arrow({x,y,color='var(--study-green)',label='',unit=35,dashed=false}:{x:number;y:number;color?:string;label?:string;unit?:number;dashed?:boolean}){
 const px=180+x*unit,py=150-y*unit,a=Math.atan2(-y,x),size=9;
 return <g><line x1="180" y1="150" x2={px} y2={py} stroke={color} strokeWidth="2.5" strokeDasharray={dashed?'5 4':undefined}/>{Math.hypot(x,y)>.01&&<path d={`M${px},${py} L${px-size*Math.cos(a-.4)},${py-size*Math.sin(a-.4)} L${px-size*Math.cos(a+.4)},${py-size*Math.sin(a+.4)} Z`} fill={color}/>}<circle cx={px} cy={py} r="3" fill={color}/><text x={px+9} y={py-9} style={{fill:color}}>{label}</text></g>;
}
export function Bloch({vectors,label}:{vectors:{r:V3;color?:string;name:string}[];label:string}){
 const project=([x,y,z]:V3)=>[160+103*(.8253356*x+.5646425*y),150+103*(-.1936147*x+.2830058*y-.9393727*z)];
 const curve=Array.from({length:81},(_,i)=>project([Math.cos(i*Math.PI/40),Math.sin(i*Math.PI/40),0]));
 return <svg className="bloch-study" viewBox="0 0 320 300" role="img" aria-label={label}><title>{label}</title><circle cx="160" cy="150" r="103" fill="#132724" stroke="#46605b"/><path d={curve.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')} fill="none" stroke="#48645d" strokeDasharray="4 4"/>{([[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'|0⟩'],[0,0,-1,'|1⟩']] as [number,number,number,string][]).map(([x,y,z,name])=>{const [px,py]=project([x,y,z]);return <g key={name}><line x1="160" y1="150" x2={px} y2={py} stroke="#638079" strokeDasharray="3 4"/><text x={px+5} y={py-5}>{name}</text></g>})}{vectors.map(({r,color='var(--study-green)',name})=>{const [x,y]=project(r);return <g key={name}><line x1="160" y1="150" x2={x} y2={y} stroke={color} strokeWidth="3"/><circle cx={x} cy={y} r="5" fill={color}/><text x={x+8} y={y+16} style={{fill:color}}>{name}</text></g>})}<circle cx="160" cy="150" r="2" fill="#fff"/></svg>;
}
export function Bars({values,labels,title}:{values:number[];labels:string[];title:string}){return <div className="lab-bars" aria-label={title}><span className="matrix-label">{title}</span>{values.map((p,i)=><div className="lab-bar" key={i}><code>{labels[i]}</code><div><i style={{width:`${Math.max(0,Math.min(1,p))*100}%`}}/></div><output>{fmt(p)}</output></div>)}</div>}
