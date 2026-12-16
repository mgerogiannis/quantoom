// Small, deterministic complex linear algebra for the teaching labs.
export type C = { r: number; i: number };
export type Matrix = C[][];
export const c = (r: number, i = 0): C => ({ r, i });
export const plus = (a: C, b: C) => c(a.r + b.r, a.i + b.i);
export const times = (a: C, b: C) => c(a.r*b.r - a.i*b.i, a.r*b.i + a.i*b.r);
export const conjugate = (a: C) => c(a.r, -a.i);
export const abs2 = (a: C) => a.r*a.r + a.i*a.i;
export const scale = (a: Matrix, k: number): Matrix => a.map(row => row.map(z => c(z.r*k,z.i*k)));
export const adjoint = (a: Matrix): Matrix => a[0].map((_,j) => a.map(row => conjugate(row[j])));
export const multiply = (a: Matrix,b: Matrix): Matrix => a.map(row => b[0].map((_,j) => row.reduce((s,z,k) => plus(s,times(z,b[k][j])),c(0))));
export const add = (a: Matrix,b: Matrix): Matrix => a.map((row,i) => row.map((z,j) => plus(z,b[i][j])));
export const trace = (a: Matrix): C => a.reduce((s,row,i) => plus(s,row[i]),c(0));
export const identity = (n: number): Matrix => Array.from({length:n},(_,i) => Array.from({length:n},(_,j) => c(i===j?1:0)));
export const outer = (v: C[]): Matrix => v.map(a => v.map(b => times(a,conjugate(b))));
export const tensor = (a: Matrix,b: Matrix): Matrix => a.flatMap(row => b.map(br => row.flatMap(z => br.map(w => times(z,w)))));
export const realMatrix = (a: number[][]): Matrix => a.map(row => row.map(z=>c(z)));
export const X = realMatrix([[0,1],[1,0]]);
export const Y = [[c(0),c(0,-1)],[c(0,1),c(0)]];
export const Z = realMatrix([[1,0],[0,-1]]);
export const H = scale(realMatrix([[1,1],[1,-1]]),Math.SQRT1_2);
export const I = identity(2);
export const clamp = (n: number,low=0,high=1) => Math.min(high,Math.max(low,n));
export const fmt = (n: number) => !Number.isFinite(n) ? '∞' : Math.abs(n)<0.00005?'0':n.toFixed(4).replace(/\.?0+$/,'');
export const formatC = (z: C) => Math.abs(z.i)<1e-8?fmt(z.r):`${Math.abs(z.r)<1e-8?'':fmt(z.r)}${z.i<0?'−':Math.abs(z.r)<1e-8?'':'+'}${fmt(Math.abs(z.i))}i`;
export const purity = (a: Matrix) => trace(multiply(a,a)).r;
export type V3 = [number,number,number];
export const dot = (a: V3,b: V3) => a.reduce((s,v,i) => s+v*b[i],0);
export const length = (a: V3) => Math.sqrt(dot(a,a));
export const blochState = (r: V3): Matrix => [[c((1+r[2])/2),c(r[0]/2,-r[1]/2)],[c(r[0]/2,r[1]/2),c((1-r[2])/2)]];
export const toBloch = (a: Matrix): V3 => [2*a[0][1].r,-2*a[0][1].i,a[0][0].r-a[1][1].r];
export const stateVector = (theta: number,phi: number): C[] => [c(Math.cos(theta/2)),c(Math.sin(theta/2)*Math.cos(phi),Math.sin(theta/2)*Math.sin(phi))];
export const radial = (theta: number,phi: number,r=1): V3 => [r*Math.sin(theta)*Math.cos(phi),r*Math.sin(theta)*Math.sin(phi),r*Math.cos(theta)];
export const binaryEntropy = (p: number) => (p<=0||p>=1)?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
export const entropyQubit = (a: V3) => binaryEntropy((1+clamp(length(a)))/2);
export const qubitDistance = (a: V3,b: V3) => Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0))/2;
export function qubitFidelity(a: V3,b: V3): number {
  const mixedOverlap = Math.sqrt(Math.max(0,(1-dot(a,a))*(1-dot(b,b))));
  return Math.sqrt(clamp((1+dot(a,b)+mixedOverlap)/2));
}
export function relativeEntropy(a: V3,b: V3): number {
  const rb=length(b),ra=length(a);
  if(rb>1-1e-10) return qubitDistance(a,b)<1e-9?0:Infinity;
  if(rb<1e-12) return 1-entropyQubit(a);
  const lPlus=Math.log2((1+rb)/2),lMinus=Math.log2((1-rb)/2);
  const cross=(lPlus+lMinus)/2+(lPlus-lMinus)*dot(a,b)/(2*rb);
  return Math.max(0,-binaryEntropy((1+clamp(ra))/2)-cross);
}
export function partialTrace(a: Matrix,da: number,db: number,discard: 'A'|'B'): Matrix {
  const n=discard==='B'?da:db,m=discard==='B'?db:da;
  return Array.from({length:n},(_,i) => Array.from({length:n},(_,j) => Array.from({length:m},(_,k) => discard==='B'?a[i*db+k][j*db+k]:a[k*db+i][k*db+j]).reduce(plus,c(0))));
}
export type Noise = 'bit'|'dephase'|'depolarize'|'damp';
export function krausOperators(noise: Noise,p: number): Matrix[] {
  if(noise==='bit') return [scale(I,Math.sqrt(1-p)),scale(X,Math.sqrt(p))];
  if(noise==='dephase') return [scale(I,Math.sqrt(1-p)),scale(Z,Math.sqrt(p))];
  if(noise==='depolarize') return [scale(I,Math.sqrt(1-3*p/4)),... [X,Y,Z].map(a=>scale(a,Math.sqrt(p/4)))];
  return [realMatrix([[1,0],[0,Math.sqrt(1-p)]]),realMatrix([[0,Math.sqrt(p)],[0,0]])];
}
export const channel = (rho: Matrix,ks: Matrix[]): Matrix => ks.map(k=>multiply(multiply(k,rho),adjoint(k))).reduce(add,scale(rho,0));
export const adjointMap = (o: Matrix,ks: Matrix[]): Matrix => ks.map(k=>multiply(multiply(adjoint(k),o),k)).reduce(add,scale(o,0));
export const completeness = (ks: Matrix[]): Matrix => ks.map(k=>multiply(adjoint(k),k)).reduce(add,scale(I,0));
export function choi(ks: Matrix[]): Matrix {
  // Output–reference ordering; unnormalized |Omega> = |00> + |11>.
  return ks.map(k=>outer(k.flat())).reduce(add,scale(identity(4),0));
}
export const bellState = (p: number): Matrix => outer([c(Math.sqrt(p)),c(0),c(0),c(Math.sqrt(1-p))]);
export const pauliProbabilities = (noise: Exclude<Noise,'damp'>,p: number): number[] => noise==='bit'?[1-p,p,0,0]:noise==='dephase'?[1-p,0,0,p]:[1-3*p/4,p/4,p/4,p/4];
export const pauliDistance = (a: number[],b: number[]) => a.reduce((s,p,i)=>s+Math.abs(p-b[i]),0)/2;
export function singularValues2(a: number[][]): [number,number] {
  const u=a[0][0]**2+a[1][0]**2,v=a[0][1]**2+a[1][1]**2,w=a[0][0]*a[0][1]+a[1][0]*a[1][1];
  const d=Math.sqrt((u-v)**2+4*w*w);
  return [Math.sqrt(Math.max(0,(u+v+d)/2)),Math.sqrt(Math.max(0,(u+v-d)/2))];
}
export function fockProbabilities(mean: number,n: number): number[] {
  const ps=[Math.exp(-mean)];
  for(let k=1;k<n;k++) ps.push(ps[k-1]*mean/k);
  return ps;
}
export const syndrome = (errors: number[]): [number,number] => [errors[0]^errors[1],errors[1]^errors[2]];
