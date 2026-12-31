// Public site only. Keep build.cjs's self-contained reader for offline use.
// All projections are made after the editor has validated the same snapshot as the API.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {gzipSync}=require('node:zlib');
module.exports=({read,save,scope,catalogue,release})=>{
 const {entries,view}=catalogue;
 const {tree,bySlug}=require('./browse.cjs')(entries,JSON.parse(read('subfamilies.json')));
 const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
 const files=(...names)=>names.map(f=>read(f).trim()).join('\n;\n');
 // Keep the existing public files. The interactive reader addresses its own
 // immutable copies by content, so a change to one entry does not evict others.
 const assets={},entriesBySlug={},buckets=[],written=new Set();
 function immutable(body,suffix){
  const id=createHash('sha256').update(body).digest('hex').slice(0,24);
  const path='reader/v/'+id+'.'+suffix;
  if(!written.has(path)){save(path,body);written.add(path)}
  return id;
 }
 function asset(name,body){
  assets[name]=immutable(body,name.split('.').pop());
 }
 function pack(name,payload){
  save('reader/'+name+'.json',JSON.stringify({release,payload}));
  const value=name==='catalogue'?{...payload,buckets}:payload;
  const id=immutable(JSON.stringify({schema:1,payload:value}),'json');
  if(name.startsWith('terms/'))buckets[Number(name.slice(6))]=id;
  else if(name.startsWith('entries/'))entriesBySlug[name.slice(8)]=id;
  else assets[name]=id;
 }
 pack('bibliography',catalogue.references);
 pack('guide',scope.ATLAS_GUIDE);
 const index=[],text=Object.create(null);
 const keys='id slug type group family name dim fits compact kahler gradient status spaceTex authors extensionBy submittedBy recordedBy'.split(' ');
 for(const {d,r,shelf} of entries){
  const meta=Object.fromEntries(keys.map(k=>[k,d[k]]));
  if(bySlug.has(d.slug))meta.branch=bySlug.get(d.slug);
  const {ric,end,mode,signs,review}=r;
  const quick=view.summary(d);
  index.push([meta,shelf,view.calculator(d),quick,{ric,end,mode,signs,...scope.AtlasScholar.profile(d,r),review:review?{cases:review.cases.filter(c=>!c.conditional).map(({basis,...c})=>c)}:undefined},Object.keys(r.fields)]);
  const en=view.search(d,false),zh=view.search(d,true);
  text[d.slug]=en===zh?en:[en,zh];
  pack('entries/'+d.slug,[d,r,scope.AtlasBriefs[d.slug]||{},view.base(d.slug)]);
 }
 const starts=require('./search.js').AtlasSearch.compile(index.map(([d])=>text[d.slug]),pack);
 pack('catalogue',{index,starts});
 save('katex.min.js',read('katex.min.js'));
 for(const file of ['katex.min.js','calculator.css','fano.js','editor.js'])asset(file,read(file));
 const fontFiles=new Map();
 let fonts=0;
 const fontCss=read('katex.css').replace(/url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g,(_,encoded)=>{
  const font='font-'+(++fonts)+'.woff2';
  const bytes=Buffer.from(encoded,'base64');
  save('reader/'+font,bytes);
  fontFiles.set(font,immutable(bytes,'woff2')+'.woff2');
  return 'url('+font+')';
 });
 save('reader/math.css',fontCss);
 asset('reader/math.css',fontCss.replace(/font-\d+\.woff2/g,name=>fontFiles.get(name)));
 function script(name,body){save(name,body);asset(name,body)}
 pack('search',text);
 script('reader/tables.js','window.NIL7_ROWS='+safe(scope.NIL7_ROWS)+';window.NIL8_ROWS='+safe(scope.NIL8_ROWS)+';\n'+files('nil7.js','nil8.js'));
 save('reader/ricci-solitons.json',JSON.stringify(view.download(),null,2));
 script('reader/tools.js',files('toric.js','invariants.js','calculator.js','figures.js','warped-lab.js','polytope.js'));
 // Keep references to closure-scoped math notation within the source module.
 script('reader/notes.js',files('ode-global.js'));
 const seed={release,assets,entriesBySlug,tree,home:[view.home(false),view.home(true)],ode:{terms:scope.AtlasODE.terms,keys:scope.AtlasODE.keys},
             radial:[...scope.AtlasRadialSet]};
 const core=['window.ATLAS_SEED='+safe(seed),files('search.js','reader.js','curvature.js','scholar.js','atlas.js')].join('\n;\n');
 const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8">\n'+
  '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="author" content="Wen-Qi Li">'+
  '<link rel="icon" href="data:,"><title>Atlas of Ricci Solitons</title>\n<style>'+read('atlas.css')+'</style></head>\n'+
  '<body><header id="nav"></header><main id="main"><div class="mast"><h1>Atlas of Ricci Solitons</h1>'+
  '<p>by Wen-Qi Li</p></div><p class="reader-message"><a href="lite.html">Lightweight catalogue · 轻量目录</a> · '+
  '<a href="api.html">Data &amp; AI · 数据与 AI</a></p></main><footer id="foot"></footer><div id="notice" role="status"></div>\n'+
  '<script id="atlas-core">\n'+core.replace(/<\/script/gi,'<\\/script')+'\n</script></body></html>\n';
 // Do not silently ship the entire dataset if a future feature changes the build.
 const size=gzipSync(html).length;
 assert(size<=120*1024,'Homepage gzip budget exceeded: '+size+' bytes');
 assert(!html.includes('\uFFFD'));
 assert.equal(index.length,Object.keys(text).length);
 save('index.html',html);
 // An old document can switch to a known deployment even when a CDN ignores query strings.
 if(/^[a-f0-9]{40}$/.test(release))save('index-'+release+'.html',html);
 console.log('Homepage:',Buffer.byteLength(html),'bytes, gzip:',size,'bytes');
};
