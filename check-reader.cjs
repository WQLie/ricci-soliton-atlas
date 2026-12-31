// Run with node check-reader.cjs after node export.cjs. No network or browser needed.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const site=process.argv[2]||path.join(__dirname,'_site');
const read=p=>fs.readFileSync(path.join(site,p),'utf8');
const seed=JSON.parse(read('index.html').match(/^window\.ATLAS_SEED=(.+)$/m)[1]);
const catalogue=JSON.parse(read('reader/catalogue.json')).payload;
assert.equal(Object.keys(seed.entriesBySlug).length,catalogue.index.length);
for(const f of fs.readdirSync(path.join(site,'reader/v'))){
 const hash=createHash('sha256').update(fs.readFileSync(path.join(site,'reader/v',f))).digest('hex').slice(0,24);
 assert(f.startsWith(hash+'.'),f);
}
const load=id=>JSON.parse(read('reader/v/'+id+'.json')).payload;
const {buckets,index,starts}=load(seed.assets.catalogue);
assert.deepEqual({index,starts},catalogue);
for(const [d] of index)assert.deepEqual(load(seed.entriesBySlug[d.slug]),JSON.parse(read('reader/entries/'+d.slug+'.json')).payload);
for(const [i,id] of buckets.entries())assert.deepEqual(load(id),JSON.parse(read('reader/terms/'+i+'.json')).payload);
const changes=new Map();
const cache={match:async key=>changes.get(key)?.clone(),put:async(k,v)=>changes.set(k,v),keys:async()=>[...changes.keys()]};
const next='b'.repeat(40);
function session({offline=false,stale=false,denied=false,route='#fik/sectional',recovered=false}={}){
 const redirect=[],requests=[],deferred=[];
 const current=recovered?next:'a'.repeat(40);
 const location=new URL('https://example.org/atlas/'+(recovered?'index-'+current+'.html':'')+'?lang=zh'+route);
 location.replace=dest=>redirect.push(dest);
 const doc={head:{appendChild(node){
  if(node.src?.includes(seed.assets['katex.min.js']))deferred.push(()=>{ctx.katex={renderToString:s=>'<i>'+s+'</i>'};node.onload()});
  else node.onload();
 }},createElement:()=>({}),querySelectorAll:()=>[]};
 const ctx={document:doc,caches:{open:async()=>{if(denied)throw Error('blocked');return cache}},
  history:{replaceState:(a,b,u)=>{location.href=new URL(u,location).href}},
  location,AbortController,setTimeout,clearTimeout,console,ATLAS_SEED:{...seed,release:current},
  fetch:async (p,opt)=>{
   requests.push(p);
   if(offline)throw Error('offline');
   if(p.startsWith('data/manifest'))return Response.json({release:next});
   if(opt?.method==='HEAD')return new Response('');
   if(stale)return new Response('',{status:404});
   return new Response(read(p));
  }};
 ctx.window=ctx;
 vm.createContext(ctx);
 for(const file of ['search.js','reader.js'])vm.runInContext(read(file),ctx);
 const client=ctx.AtlasPages;
 client.onIndex=()=>{};
 return {client,redirect,requests,deferred};
}
async function check(){
 const a=session();
 await a.client.prepare('fik','sectional',[]);
 assert.equal(a.client.indexReady,true);
 assert(a.client.lookups.get('fik').spaceTex);
 assert.equal(a.client.mathReady,false);
 a.deferred[0]();await a.client.math();
 assert.equal(a.client.mathReady,true);
 assert.equal(changes.size,2);
 const b=session({offline:true});
 await b.client.prepare('fik','sectional',[]);
 assert.equal(b.requests.length,0);
 const c=session({denied:true});
 await c.client.prepare('fik','sectional',[]);
 assert.equal(c.requests.length,2);
 const d=session({stale:true,denied:true});
 await assert.rejects(d.client.index(),/404/);
 assert.equal(await d.client.recover(),true);
 assert.deepEqual(d.redirect,['index-'+next+'.html?lang=zh#fik/sectional']);
 for(const test of [{recovered:true},{route:'#admin/fik'},{offline:true}]){
  const e=session(test);
  assert.equal(await e.client.recover(),false);
  assert.equal(e.redirect.length,0);
 }
 console.log('PASS',index.length,'entries,',buckets.length,'search shards, deferred math, repeat JSON, blocked storage, stale page recovery and loop guard');
}
check().catch(e=>{console.error(e);process.exitCode=1});
