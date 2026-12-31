// Public site only. Keep build.cjs's self-contained reader for offline use.
// All projections are made after the editor has validated the same snapshot as the API.
'use strict';
const assert=require('node:assert/strict');
const {gzipSync}=require('node:zlib');
module.exports=({read,save,scope,catalogue,release})=>{
 const {entries,view}=catalogue;
 const {tree,bySlug}=require('./browse.cjs')(entries,JSON.parse(read('subfamilies.json')));
 const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
 const files=(...names)=>names.map(f=>read(f).trim()).join('\n;\n');
 const pack=(name,payload)=>save('reader/'+name+'.json',JSON.stringify({release,payload}));
 const index=[],text=Object.create(null);
 const keys='id slug type group family name dim fits compact kahler gradient status spaceTex authors extensionBy submittedBy recordedBy'.split(' ');
 for(const {d,r,shelf} of entries){
  const meta=Object.fromEntries(keys.map(k=>[k,d[k]]));
  if(bySlug.has(d.slug))meta.branch=bySlug.get(d.slug);
  const {ric,end,mode,signs}=r;
  const quick=view.summary(d);
  index.push([meta,shelf,view.calculator(d),quick,{ric,end,mode,signs},Object.keys(r.fields)]);
  const en=view.search(d,false),zh=view.search(d,true);
  text[d.slug]=en===zh?en:[en,zh];
  pack('entries/'+d.slug,[d,r,scope.AtlasBriefs[d.slug]||{},view.base(d.slug)]);
 }
 const starts=require('./search.js').AtlasSearch.compile(index.map(([d])=>text[d.slug]),pack);
 pack('catalogue',{index,starts});
 save('katex.min.js',read('katex.min.js'));
 let fonts=0;
 const fontCss=read('katex.css').replace(/url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g,(_,encoded)=>{
  const font='font-'+(++fonts)+'.woff2';
  save('reader/'+font,Buffer.from(encoded,'base64'));
  return 'url('+font+')';
 });
 save('reader/math.css',fontCss);
 pack('search',text);
 save('reader/tables.js','window.NIL7_ROWS='+safe(scope.NIL7_ROWS)+';window.NIL8_ROWS='+safe(scope.NIL8_ROWS)+';\n'+files('nil7.js','nil8.js'));
 save('reader/ricci-solitons.json',JSON.stringify(view.download(),null,2));
 save('reader/tools.js',files('toric.js','invariants.js','calculator.js','figures.js','warped-lab.js','polytope.js'));
 // Keep references to closure-scoped math notation within the source module.
 save('reader/notes.js',files('ode-global.js'));
 const seed={release,tree,home:[view.home(false),view.home(true)],ode:{terms:scope.AtlasODE.terms,keys:scope.AtlasODE.keys},
             radial:[...scope.AtlasRadialSet]};
 const core=['window.ATLAS_SEED='+safe(seed),files('search.js','reader.js','curvature.js','editor.js','atlas.js')].join('\n;\n');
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
 console.log('Homepage:',Buffer.byteLength(html),'bytes, gzip:',size,'bytes');
};
