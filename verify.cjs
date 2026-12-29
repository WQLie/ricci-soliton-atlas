// Offline check of the published data, starting from the primitive ray generators.
// node verify.cjs               full table
// node verify.cjs 0 4           first of four disjoint shards
'use strict';
const {Polytope:P}=require('./polytope.js');
global.window={};
require('./fano.js');
const rows=window.FANO;
const start=Number(process.argv[2]||0),step=Number(process.argv[3]||1);
const assert=require('node:assert/strict');
assert(Number.isInteger(start)&&Number.isInteger(step)&&start>=0&&start<step);
assert.equal(new Set(rows.map(x=>x[0])).size,8635);
for(const [d,n,k] of [[2,5,3],[3,18,5],[4,124,12],[5,866,23],[6,7622,51]]){
  const group=rows.filter(x=>x[1][0].length===d);
  assert.equal(group.length,n);
  assert.equal(group.filter(x=>x[4]).length,k);
}
let worst=0,count=0,maxResidual=0,negative=0;
for(let i=start;i<rows.length;i+=step){
  const [id,A,D,chi,ke,dens,r,m,lo,hi,betti,nullity]=rows[i];
  const v=P.compute(A,40);
  const t=P.fixedPoints(A,v);
  if(t.ricMin < -1e-6)negative++;
  assert.deepEqual(t.bettiEven,betti,id);
  assert.equal(t.nullityLower??null,nullity,id);
  assert.equal(t.ricMin < -1e-6,lo < -1e-6,id);
  assert(Math.max(Math.abs(lo-t.ricMin),Math.abs(hi-t.ricMax))<1e-8,id);
  assert.equal(t.bettiEven.reduce((s,x)=>s+x,0),chi,id);
  if(v.rho===1)assert.equal(t.nullityLower,v.d*(v.d+2),id);
  if(id==='P1xP1')assert.equal(t.nullityLower,6,id);
  assert.equal(v.D,D,id);
  assert.equal(v.chi,chi,id);
  assert.equal(Number(v.ke),ke,id);
  const error=Math.max(Math.abs(dens-v.density),Math.abs(r-v.rMax),Math.abs(m-v.meanR));
  assert(error<1e-8,id+' difference '+error);
  worst=Math.max(worst,error);
  maxResidual=Math.max(maxResidual,v.res);
  count++;
}
console.log({count,worst,maxResidual,negative});
