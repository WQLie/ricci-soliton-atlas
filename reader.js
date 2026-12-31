// Static public reader. The home page requires no network round trips after the HTML.
window.AtlasPages=(()=>{
 'use strict';
 const {release,assets,entriesBySlug,home,ode,radial,tree}=window.ATLAS_SEED;
 const data=window.ATLAS_DATA=[],facts=window.ATLAS_FACTS=[];
 window.AtlasBriefs=Object.create(null);
 window.AtlasODE={...ode,add(){}};
 window.AtlasRadialSet=new Set(radial);
 const meta=new Map(),lookups=new Map(),pending=new Map();
 window.atlasShelf=d=>meta.get(d.slug).shelf;
 const valid=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
 const sha=s=>/^[a-f0-9]{40}$/.test(s);
 const recovered=sha(release)&&location.pathname.endsWith('/index-'+release+'.html');
 if(recovered)history.replaceState(null,'','./'+location.search+location.hash);
 function once(key,task){
  if(!pending.has(key))pending.set(key,Promise.resolve().then(task).catch(err=>{
   pending.delete(key);
   throw err;
  }));
  return pending.get(key);
 }
 // The current commit is used for recovery only, never as the cache key of every file.
 // Keep the hash route, filters and query string. Never reload a form or follow a stale
 // failure after the user has moved on. The recovery URL doubles as a loop guard.
 async function recover(){
  if(recovered||!sha(release)||location.hash.startsWith('#admin'))return false;
  const before=location.href,controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),5000);
  try{
   const res=await fetch('data/manifest.json?check='+Date.now(),{cache:'no-store',signal:controller.signal});
   if(!res.ok)return false;
   const next=(await res.json()).release;
   if(!sha(next)||next===release||before!==location.href)return false;
   const file='index-'+next+'.html';
   // When a publish is still propagating, do not navigate to a missing page.
   const probe=await fetch(file,{method:'HEAD',cache:'no-cache',signal:controller.signal});
   if(!probe.ok||before!==location.href)return false;
   location.replace(file+location.search+location.hash);
   return true;
  }catch{return false}finally{clearTimeout(timer)}
 }
 function path(id,ext){
  if(!/^[a-f0-9]{24}$/.test(id))throw Error('Unknown Atlas resource');
  return 'reader/v/'+id+'.'+ext;
 }
 // Cache only successful, parsed, immutable data. Never put drafts, error pages,
 // API manifests or the unversioned HTML in persistent storage.
 let store;
 function storage(){
  if(!store)store=Promise.resolve().then(()=>window.caches?.open('ricci-atlas-reader-v1')).catch(()=>null);
  return store;
 }
 let writes=0;
 async function remember(cache,url,response){
  if(!cache||!response)return;
  try{
   await cache.put(url,response);
   if(writes++%12===0){
    const keys=await cache.keys();
    if(keys.length>112)await Promise.all(keys.slice(0,keys.length-96).map(k=>cache.delete(k)));
   }
  }catch{} // Storage may be disabled or full.
 }
 async function json(name){
  const id=name.startsWith('terms/')?api.buckets[Number(name.slice(6))]:
   name.startsWith('entries/')?entriesBySlug[name.slice(8)]:assets[name];
  const url=path(id,'json'), cache=await storage();
  if(cache)try{
   const hit=await cache.match(url);
   if(hit){
    const body=await hit.json();
    if(body.schema===1&&body.payload!=null)return body.payload;
   }
  }catch{}
  for(let attempt=0;attempt<2;attempt++){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),attempt?14000:8500);
   try{
    const res=await fetch(url,{signal:controller.signal,cache:attempt?'reload':'force-cache'});
    if(!res.ok)throw Error('HTTP '+res.status+' '+name);
    const copy=cache?res.clone():null,body=await res.json();
    if(body.schema!==1||body.payload==null)throw Error('Invalid reader data');
    remember(cache,url,copy);
    return body.payload;
   }catch(e){if(attempt)throw e}
   finally{clearTimeout(timer)}
  }
 }
 const resource=file=>once(file,()=>new Promise((resolve,reject)=>{
  const style=file.endsWith('.css'),node=document.createElement(style?'link':'script');
  const url=path(assets[file],style?'css':'js');
  if(style){node.rel='stylesheet';node.href=url}else node.src=url;
  node.onload=()=>resolve();
  node.onerror=()=>{node.remove();reject(Error(file))};
  document.head.appendChild(node);
 }));
 // Keep readable TeX until the renderer and its stylesheet are both available.
 // Replace only individual expressions, preserving open proofs, inputs and the route.
 let typesetting=false;
 function hydrate(){
  if(!api.mathReady)return;
  const nodes=Array.from(document.querySelectorAll('[data-atlas-tex]'));
  let pos=0;
  function frame(){
   const start=performance.now();
   while(pos<nodes.length){
    const el=nodes[pos++];
    if(!el.isConnected)continue;
    const displayMode=el.dataset.atlasTex==='block';
    try{el.outerHTML=window.katex.renderToString(el.textContent,{displayMode,throwOnError:true})}
    catch{el.removeAttribute('data-atlas-tex')}
    if(performance.now()-start>=8){requestAnimationFrame(frame);return}
   }
  }
  if(nodes.length)requestAnimationFrame(frame);
 }
 const math=()=>once('math',async()=>{
  await Promise.all(['katex.min.js','reader/math.css'].map(resource));
  if(!window.katex)throw Error('KaTeX');
  api.mathReady=true;
  hydrate();
 });
 function typeset(){
  if(api.mathReady||typesetting)return;
  typesetting=true;
  math().catch(()=>{
   typesetting=false;
   if(location.hash.startsWith('#admin'))return;
   const notice=document.getElementById('notice');
   if(!notice||!document.querySelector('[data-atlas-tex]'))return;
   const chinese=document.documentElement.lang.startsWith('zh');
   const retry=document.createElement('button');
   retry.textContent=chinese?'重试排版':'Retry typesetting';
   retry.onclick=()=>{notice.textContent='';typeset()};
   notice.textContent=chinese?'公式暂以 TeX 显示。':'Formulas shown in TeX. ';
   notice.appendChild(retry);
  });
 }
 const tables=()=>once('tables',()=>resource('reader/tables.js'));
 const tools=()=>once('tools',()=>Promise.all([resource('reader/tools.js'),resource('calculator.css')]));
 const index=()=>once('index',async()=>{
  const {index:catalog,starts,buckets}=await json('catalogue');
  api.starts=starts;
  api.buckets=buckets;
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
 async function prepare(slug,target,selection){
  if(!slug||slug==='atlas')return;
  const requests=[index()];
  if(slug==='guide'){
   typeset();
   await Promise.all([...requests,once('guide',async()=>{api.guide=await json('guide')})]);return;
  }
  if(slug==='references'){
   typeset();
   await Promise.all([...requests,once('bibliography',async()=>{api.references=await json('bibliography')})]);return;
  }
  if(slug==='nil7'||slug==='nil8')requests.push(tables());
  if(slug==='fano')requests.push(tools(),resource('fano.js'));
  if(slug==='notes')requests.push(resource('reader/notes.js'));
  if(!['atlas','nil7','nil8','fano','notes'].includes(slug)){
   requests.push(tools());
   if(slug==='admin')requests.push(resource('editor.js'),math());
   const wanted=slug==='compare'?selection:slug==='admin'?[target]:[slug];
   for(const id of [...new Set(wanted.filter(id=>valid(id)&&Object.hasOwn(entriesBySlug,id)))].slice(0,3))
    requests.push(entry(id));
   if(!['compare','admin'].includes(slug)&&!Object.hasOwn(entriesBySlug,slug))throw Error('Unknown entry');
  }
  if(slug!=='admin')typeset();
  await Promise.all(requests);
  if(slug!=='admin'&&!api.mathReady&&!typesetting)typeset();
 }
 const api={home,tree,mathReady:false,indexReady:false,meta,lookups,index,math,typeset,tables,prepare,search,recover,
  download:'reader/ricci-solitons.json?v='+encodeURIComponent(release)};
 return api;
})();
