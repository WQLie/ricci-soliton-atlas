// Independent numerical checks of the finite-radius display.
const assert=require('node:assert/strict');
global.window=global;
require('./warped-lab.js');
const {solve,presets}=WarpedLab;
let worst=0,checks=0;
for(const [slug,[d,e,K,u]] of Object.entries(presets)){
 const steady=slug.endsWith('steady')||slug.includes('ivey');
 for(const b of [1.6,2,5])for(const seed of [.15,u,2.3]){
  const w=solve({d,u:seed,steady,factors:[[e,b,K]],L:30},2);
  const tol=1e-6;
  const {R}=w.results;
  assert.ok(w.traceErr<tol&&w.drift<tol,slug);
  const sigma=((e-1)*K/(b*b)+(steady?0:.5))/(d+1);
  const kappa=(seed-(steady?0:.5)+e*sigma)/d;
  const limits=[0,kappa,-sigma,K/(b*b)];
  assert.ok(w.results['K min'].lo>=Math.min(...limits)-tol);
  assert.ok(w.results['K max'].hi<=Math.max(...limits)+tol);
  assert.ok(R.zeros.length<=1);
  assert.ok(R.hi<=Math.max(0,R.initial)+tol);
  worst=Math.max(worst,w.traceErr,w.drift);checks++;
 }
}
for(const L of [1,2,4,8,15,25]){
 const w=solve({d:2,u:1/3,factors:[[2,2,1]],steady:true,L},2);
 const exact=1-(1/L-1/Math.tanh(L))**2;
 assert.ok(Math.abs(w.results.R.end-exact)<1e-7);
}
for(const d of [1,2,3,5]){
 const w=solve({d,u:.75,factors:[[3,4,-1],[1,1,0],[2,1,1]],steady:false,L:25},2);
 assert.ok(w.traceErr<1e-6);
 assert.ok(w.results['K min'].lo>=-.25-1.5/(d+1)-1e-6);
 assert.ok(w.results['K max'].hi<=Math.max(1,w.k)+1e-6);
}
console.log(checks,'two-factor, 4 four-factor, 6 closed-form comparisons passed. Largest two-factor residual',worst);
// Include the borderline u=1/2, a nearly fixed factor and mixed Einstein constants.
// These samples check the numerical display. The proof of the bounds is separate.
const seeds=[[[2,1]],[[2,100]],[[2,.125],[2,15]],[[2,8],[2,-.4],[3,0]],[[2,-.495],[3,6]],[[3,.1],[5,1],[2,25]]];
let profiles=0;
for(const d of [1,2,3,5,9])for(const u of [.03,.3,.499,.5,.501,.8,2])for(const list of seeds){
 const factors=list.map(([m,T])=>[m,Math.sqrt((m-1)/Math.abs(T||1)),Math.sign(T)]);
 const a=solve({d,u,factors,steady:false,L:8},2).results;
 assert.equal(a['Ric min'].lo,-.5);
 assert.equal(a['Ric s'].initial,u-.5);
 assert.equal(a['Ric 1'].initial,u-.5);
 if(u<.5)assert.ok(a['Ric max'].hi<0);
 else assert.equal(a['Ric max'].hi,u-.5);
 if(u<=.5)for(const key of Object.keys(a).filter(k=>/^Ric (s|\d+)$/.test(k)))assert.equal(a[key].zeros.length,0);
 profiles++;
}
console.log(profiles,'Ricci profile comparisons passed.');
