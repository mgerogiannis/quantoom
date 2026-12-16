import assert from 'node:assert/strict';
import { test } from 'node:test';
import katex from 'katex';
import { lessons,groups } from '../lib/curriculum';
import * as m from '../lib/learning-math';
import { simulate,probability } from '../lib/quantum';
const near=(a:number,b:number,tolerance=1e-8)=>assert.ok(Math.abs(a-b)<tolerance,`${a} != ${b}`);
const matrixNear=(a:m.Matrix,b:m.Matrix)=>{assert.equal(a.length,b.length);a.forEach((row,i)=>row.forEach((z,j)=>{near(z.r,b[i][j].r);near(z.i,b[i][j].i)}))};

test('all lessons have bilingual content, valid mathematics, unique routes and acyclic prerequisites',()=>{
 assert.equal(lessons.length,63);assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
 for(const l of lessons){
  assert.ok(groups.some(g=>g.id===l.group));assert.ok(Number.isFinite(l.exercise.answer));
  const texts=[l.title,l.definition,l.intuition,l.example,...l.steps,l.exercise.question,l.exercise.explanation,l.reflection,l.solution,l.caution];
  for(const text of texts)for(const locale of ['en','el'] as const){assert.ok(text[locale].length>0);for(const match of text[locale].matchAll(/\$([^$]+)\$/g))katex.renderToString(match[1],{throwOnError:true,strict:'ignore'});}
  katex.renderToString(l.formula,{throwOnError:true,strict:'ignore'});
  for(const id of l.prerequisites)assert.ok(lessons.some(p=>p.id===id),`${l.id} missing ${id}`);
 }
 const visit=(id:string,path:string[])=>{assert.ok(!path.includes(id),`Prerequisite cycle: ${path},${id}`);for(const p of lessons.find(l=>l.id===id)!.prerequisites)visit(p,[...path,id]);};
 lessons.forEach(l=>visit(l.id,[]));
});
test('complex conjugation, adjoints and Pauli Y retain imaginary signs',()=>{
 const v=[m.c(Math.SQRT1_2),m.c(0,Math.SQRT1_2)],rho=m.outer(v);
 near(rho[0][1].i,-.5);matrixNear(m.adjoint(rho),rho);matrixNear(m.multiply(m.Y,m.Y),m.I);
 near(m.toBloch(rho)[1],1);matrixNear(m.blochState(m.toBloch(rho)),rho);
});
test('partial trace distinguishes coherent Bell, product and classical states',()=>{
 const bell=m.bellState(.5);near(m.purity(bell),1);matrixNear(m.partialTrace(bell,2,2,'B'),m.scale(m.I,.5));
 const classical=m.realMatrix([[.5,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,.5]]);near(m.purity(classical),.5);
 const product=m.tensor(m.outer([m.c(Math.SQRT1_2),m.c(Math.SQRT1_2)]),m.outer([m.c(1),m.c(0)]));
 matrixNear(m.partialTrace(product,2,2,'A'),m.realMatrix([[1,0],[0,0]]));near(m.purity(m.partialTrace(product,2,2,'B')),1);
});
test('purification reductions give their target states at endpoints and in the interior',()=>{
 for(const p of [0,.1,.3,.5,.9,1])matrixNear(m.partialTrace(m.bellState(p),2,2,'B'),m.realMatrix([[p,0],[0,1-p]]));
});
test('all noise models preserve trace, obey Kraus completeness and Choi normalization',()=>{
 for(const noise of ['bit','dephase','depolarize','damp'] as const)for(const p of [0,.1,.5,1]){
  const ks=m.krausOperators(noise,p),rho=m.blochState(m.radial(.7,1.3,.8)),out=m.channel(rho,ks),J=m.choi(ks);
  matrixNear(m.completeness(ks),m.I);near(m.trace(out).r,1);near(m.trace(J).r,2);matrixNear(m.partialTrace(J,2,2,'A'),m.I);
  near(m.trace(m.multiply(m.Z,out)).r,m.trace(m.multiply(m.adjointMap(m.Z,ks),rho)).r);
  assert.ok(m.length(m.toBloch(out))<=1+1e-8);
 }
 matrixNear(m.channel(m.realMatrix([[0,0],[0,1]]),m.krausOperators('damp',1)),m.realMatrix([[1,0],[0,0]]));
});
test('state distances respect fidelity convention, support conditions and metric bounds',()=>{
 near(m.qubitFidelity([0,0,1],[1,0,0]),Math.SQRT1_2);near(m.qubitDistance([0,0,1],[0,0,-1]),1);
 near(m.relativeEntropy([0,0,1],[0,0,0]),1);assert.equal(m.relativeEntropy([0,0,0],[0,0,1]),Infinity);
 near(m.relativeEntropy([0,0,1],[0,0,1]),0);near(m.entropyQubit([0,0,0]),1);near(m.entropyQubit([0,1,0]),0);
 for(const ra of [0,.3,1])for(const rb of [0,.6,1])for(const angle of [0,1,Math.PI]){
  const a:m.V3=[0,0,ra],b=m.radial(angle,.7,rb),D=m.qubitDistance(a,b),F=m.qubitFidelity(a,b),P=Math.sqrt(Math.max(0,1-F*F));
  assert.ok(1-F<=D+1e-8);assert.ok(D<=P+1e-8);assert.ok(P<=Math.sqrt(2*D)+1e-8);
 }
});
test('exact Pauli half-diamond formula includes the half factor',()=>{
 near(m.pauliDistance(m.pauliProbabilities('bit',.1),m.pauliProbabilities('bit',.4)),.3);
 near(m.pauliDistance(m.pauliProbabilities('bit',0),m.pauliProbabilities('bit',1)),1);
 near(m.pauliDistance(m.pauliProbabilities('bit',0),m.pauliProbabilities('depolarize',1)),.75);
});
test('SVD handles collapse, negative eigenvalues and shear',()=>{
 assert.deepEqual(m.singularValues2([[3,0],[0,-2]]),[3,2]);near(m.singularValues2([[1,2],[2,4]])[1],0);
 const [a,b]=m.singularValues2([[1,1],[0,1]]);near(a*b,1);near(a*a+b*b,3);
});
test('Fock tail is not hidden by renormalization and converges as cutoff increases',()=>{
 near(m.fockProbabilities(0,10)[0],1);const ps=m.fockProbabilities(4,40);near(ps.reduce((a,b)=>a+b,0),1);
 const weight8=ps.slice(0,8).reduce((a,b)=>a+b,0),weight16=ps.slice(0,16).reduce((a,b)=>a+b,0);assert.ok(weight8<weight16);assert.ok(weight8<1);
});
test('single bit-flip syndromes correct; two errors can cause a logical flip',()=>{
 assert.deepEqual(m.syndrome([1,0,0]),[1,0]);assert.deepEqual(m.syndrome([0,1,0]),[1,1]);assert.deepEqual(m.syndrome([0,0,1]),[0,1]);
 assert.deepEqual(m.syndrome([1,1,0]),m.syndrome([0,0,1]));assert.deepEqual(m.syndrome([1,1,1]),[0,0]);
});
test('existing simulator still produces Bell probabilities',()=>{
 const state=simulate([{id:'h',name:'H',targets:[0]},{id:'cx',name:'CX',targets:[0,1]}],2);
 near(probability(state[0]),.5);near(probability(state[3]),.5);near(probability(state[1]),0);near(probability(state[2]),0);
});
