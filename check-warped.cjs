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
// Numerical regressions only. The unboundedness argument in the atlas
// uses a scaling limit and never infers a count from these runs.
for(const fine of [1,2,4]){
 // Samples below have respectively two, one or no changing signs among
 // the radial and collapsing directions on [0,30]. They test the plot only.
 for(const [d,u,nRad,nSph] of [[2,.8,1,1],[3,1.5,1,0],[5,3,0,0]]){
  const z=solve({d,u,L:30,steady:false,factors:[[2,1,-.25],[1,2,0]]},fine);
  for(const [key,n] of [['Ric s',nRad],['Ric 1',nSph],['Ric 2',0],['Ric 3',0]]){
   const zeros=z.results[key].zeros,turns=z.bands[key].turns;
   assert.equal(zeros.length,n);
   assert.equal(turns.length,n);
   if(n)assert.ok(turns[0].min&&turns[0].value<0&&turns[0].left>zeros[0][1]);
  }
 }
 // Small initial sphere. Include the lower endpoint U=1/2 and
 // parameters on both sides of the minimum of the limiting profile.
 for(const [m,u,nRad,nSph] of [[2,.62,1,0],[2,.75,1,0],[2,.8,3,2],[2,.96,1,2],
                               [3,1,1,0],[3,1.1,3,2],[3,1.2,1,2],[4,1.3,3,2]]){
  const z=solve({d:1,u,L:16,steady:false,factors:[[m,.001,1]]},fine);
  for(const [key,n,signs] of [['Ric s',nRad,[true,false,true]],['Ric 1',1,[true]],['Ric 2',nSph,[false,true]]]){
   assert.equal(z.results[key].zeros.length,n);
   assert.deepEqual(z.bands[key].turns.map(t=>t.min),signs);
  }
 }
 const a=solve({d:1,u:4/5,L:10,steady:false,factors:[[2,.01,1]]},fine);
 assert.deepEqual(a.bands['Ric s'].turns.map(t=>t.min),[true,false,true]);
 assert.equal(a.results['Ric s'].zeros.length,3);
 assert.equal(a.bands['Ric 1'].turns.length,1);
 const b=solve({d:2,u:5/6,L:10,steady:false,factors:[[2,.001,1]]},fine);
 for(const k of ['Ric 1','Ric 2']){
  assert.ok(b.results[k].zeros.length>=5);
  assert.ok(b.bands[k].turns.length>=5);
 }
 if(fine===2)assert.ok(Math.max(a.traceErr,b.traceErr)<1e-4);
 for(const u of [.501,.8,2.5])for(const T of [-.45,-.1,0]){
  const a=solve({d:1,u,L:30,steady:false,factors:[[2,1,T],[1,2,0]]},fine);
  for(const key of ['Ric s','Ric 1']){
   assert.equal(a.results[key].zeros.length,1);
   assert.deepEqual(a.bands[key].turns.map(t=>t.min),[true]);
  }
  for(const key of ['Ric 2','Ric 3'])assert.equal(a.bands[key].turns.length,0);
 }
}
console.log('Turning-point and sign-bracket regressions passed at three step sizes.');

// The integral and derivative approaches use separate observables on the same mesh.
for(const fine of [1,2,4]){
 for(const [u,sgn] of [[.8,1],[.9,-1]]){
  const {depth,bands}=solve({d:1,u,L:10,steady:false,factors:[[2,.01,1]]},fine);
  assert.ok(depth&&depth.err<5e-6);
  assert.equal(Math.sign(depth.diff),sgn);
  const {P,N,M,B}=bands['Ric s'].variation;
  assert.ok(P>0&&N>0&&B>0&&M>0);
  assert.equal(Math.sign(B*B-M**3),sgn);
  assert.ok(Math.abs(depth.diff-(B*B-M**3)/(M*B))<1e-10);
  assert.ok(Math.abs(depth.first-bands['Ric s'].turns[0].value)<5e-6);
  assert.ok(Math.abs(depth.last-bands['Ric s'].turns[2].value)<5e-6);
 }
 assert.equal(solve({d:1,u:.8,L:.012,steady:false,factors:[[2,.01,1]]},fine).depth,null);
}
console.log('Both orderings of the radial minima checked.');
