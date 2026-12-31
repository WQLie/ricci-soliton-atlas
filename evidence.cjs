'use strict';
// Match the checked claim, metric, supporting fields and references after editor revisions.
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const fingerprint=(a,field,model,statements,references)=>createHash('sha256').update(JSON.stringify([
 field, model, a.basis.map(k=>statements[k]), a.refs.map(n=>references[n-1])
])).digest('hex').slice(0,32);
exports.fingerprint=fingerprint;
exports.resolve=({init,js,snapshot,read})=>{
 const vm=require('node:vm');
 let entries;
 const env={URL,URLSearchParams,TextEncoder,console,document:{compatMode:'CSS1Compat',addEventListener(){}},
   addEventListener(){},ATLAS_SNAPSHOT:snapshot,collectAtlas:c=>{entries=c.entries}};
 env.window=env;
 vm.runInNewContext(init+'\n'+read('fano.js')+'\n;\n'+js,env,{timeout:90000});
 const ledger=JSON.parse(read('evidence.json')),result={};
 let used=0;
 for(const {d,r,refs} of entries){
  const records=ledger[d.slug];if(!records)continue;
  const fields=Object.fromEntries(Object.entries(r.fields).map(([k,v])=>[k,v.slice(0,2)]));
  const model=[d.metric,d.formula||null,d.type,d.dim,d.compact??null,d.summary];
  const literature=refs.map(x=>[x.label,x.url]);
  const output={},additional=[],visiting=new Set();
  const check=k=>{
   if(Object.hasOwn(output,k))return output[k].kind!=='review';
   assert(!visiting.has(k),d.slug+'/'+k+' circular evidence');visiting.add(k);
   const a=records[k];used++;
   assert(['derived','reference','definition','calculation','review'].includes(a.kind));
   assert(a.note.length===2&&a.note.every(s=>typeof s==='string'&&s.trim()));
   const aligned=fields[k]&&fingerprint(a,fields[k],model,fields,literature)===a.stamp;
   const depends=a.basis.map(key=>!Object.hasOwn(records,key)||check(key)).every(Boolean);
   visiting.delete(k);
   if(!aligned||(!depends&&a.kind!=='review')){
    console.warn('Review changed input:',d.slug,k);
    if(fields[k])output[k]={kind:'review',refs:[],basis:[],note:['An input changed or needs checking. The earlier attribution is withheld.','依据已变更或需复核，暂不沿用先前的来源标注。']};
    return false;
   }
   const {stamp,extra,...row}=a;
   row.refs=[...row.refs];
   assert(row.refs.every(id=>Number.isInteger(id)&&id>0&&refs[id-1]?.url));
   assert(row.basis.every(key=>fields[key]&&key!==k));
   for(const ref of extra||[]){
    assert(/^https?:\/\//.test(ref.url)&&ref.label);
    let n=[...refs,...additional].findIndex(s=>s.url===ref.url&&s.label===ref.label);
    if(n===-1)n=refs.length+additional.push({label:ref.label,url:ref.url})-1;
    if(!row.refs.includes(n+1))row.refs.push(n+1);
   }
   assert(row.kind!=='reference'||row.refs.length);
   output[k]=row;return row.kind!=='review';
  };
  Object.keys(records).forEach(check);
  result[d.slug]={output,additional};
 }
 console.log('Evidence rows processed:',used);
 return result;
};
