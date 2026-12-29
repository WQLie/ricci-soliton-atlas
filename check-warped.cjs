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
