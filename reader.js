// Public reader. An empty collection is sufficient to show the precomputed home page.
// No census scripts, ODE calculations, revision replay or supplementary tables at startup.
window.AtlasPages=(()=>{
 'use strict';
 const {release,home,ode,radial,tree}=window.ATLAS_SEED;
 const data=window.ATLAS_DATA=[],facts=window.ATLAS_FACTS=[];
 window.AtlasBriefs=Object.create(null);
 window.AtlasODE={...ode,add(){}};
 window.AtlasRadialSet=new Set(radial);
 const meta=new Map(),lookups=new Map(),pending=new Map();
 window.atlasShelf=d=>meta.get(d.slug).shelf;
 const url=file=>file+'?v='+encodeURIComponent(release);
 function once(key,task){
  if(!pending.has(key))pending.set(key,Promise.resolve().then(task).catch(err=>{
   pending.delete(key);
   throw err;
  }));
  return pending.get(key);
 }
 async function json(name){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
  try{
   const res=await fetch(url('reader/'+name+'.json'),{signal:controller.signal});
   if(!res.ok)throw Error('HTTP '+res.status+' '+name);
   const body=await res.json();
   if(body.release!==release)throw Error('Atlas version changed');
   return body.payload;
  }finally{clearTimeout(timer)}
 }
 const resource=file=>once(file,()=>new Promise((resolve,reject)=>{
  const style=file.endsWith('.css'),node=document.createElement(style?'link':'script');
  if(style){node.rel='stylesheet';node.href=url(file)}else node.src=url(file);
  node.onload=()=>resolve();
  node.onerror=()=>{node.remove();reject(Error(file))};
  document.head.appendChild(node);
 }));
 const math=()=>once('math',async()=>{
  await Promise.all(['katex.min.js','reader/math.css'].map(resource));
  if(!window.katex)throw Error('KaTeX');
  api.mathReady=true;
 });
 const tables=()=>once('tables',()=>resource('reader/tables.js'));
 const tools=()=>once('tools',()=>Promise.all([resource('reader/tools.js'),resource('calculator.css')]));
 const index=()=>once('index',async()=>{
  const {index:catalog,starts}=await json('catalogue');
  api.starts=starts;
  for(const [d,shelf,calculator,summary,r,keys] of catalog){
   r.fields=Object.fromEntries(keys.map(k=>[k,true]));
   r.id=d.id;
   data.push(d);facts.push(r);
   meta.set(d.slug,{shelf,calculator,summary,d,r});
   lookups.set(d.slug,d);
  }
  api.indexReady=true;
  api.onIndex();
 });
 const entry=slug=>once('entry/'+slug,async()=>{
  const [d,r,briefs,base]=await json('entries/'+slug);
  await index();
  const item=meta.get(slug);
  if(!item||d.slug!==slug||d.id!==item.d.id||r.id!==d.id)throw Error('Entry mismatch');
  Object.assign(item.d,d);
  Object.assign(item.r,r);
  window.AtlasBriefs[slug]=briefs;
  item.base=base;
 });
 const query=AtlasSearch.reader(json);
 const search=(parts,lang)=>query(parts,api.starts,lang,data);
 const valid=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
 async function prepare(slug,target,selection){
  if(!slug||slug==='atlas')return;
  const requests=[index(),math()];
  if(slug==='nil7'||slug==='nil8')requests.push(tables());
  if(slug==='fano')requests.push(tools(),resource('fano.js'));
  if(slug==='notes')requests.push(resource('reader/notes.js'));
  if(!['atlas','nil7','nil8','fano','notes'].includes(slug)){
   requests.push(tools());
   if(slug==='compare'||slug==='admin'){
    requests.push(index().then(()=>{
     const wanted=slug==='compare'?selection:[target];
     const ids=[...new Set(wanted.filter(id=>lookups.has(id)))].slice(0,3);
     return Promise.all(ids.map(entry));
    }));
   }else if(valid(slug))requests.push(entry(slug));
  }
  await Promise.all(requests);
 }
 const api={home,tree,mathReady:false,indexReady:false,meta,lookups,index,math,tables,prepare,search,
  download:url('reader/ricci-solitons.json')};
 return api;
})();
