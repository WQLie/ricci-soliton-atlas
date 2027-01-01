// Compile a complete self-contained UTF-8 page for GitHub Pages and offline use.
// Run node build.cjs after editing data, styles or computations.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n').trim();
const changes=path.join(__dirname,'_data','atlas');
const revisions=Object.fromEntries((fs.existsSync(changes)?fs.readdirSync(changes):[]).filter(f=>f.endsWith('.json')).sort().map(f=>[f.slice(0,-5),JSON.parse(read(path.join('_data','atlas',f)))]));
// A browser can upload a monthly revision file alongside subfamilies.json at
// the repository root in one commit. Per-entry files remain fully supported.
for(const file of fs.readdirSync(__dirname).filter(f=>/^atlas-batch-\d{6}\.json$/.test(f)).sort()){
 const batch=JSON.parse(read(file));
 if(!batch||typeof batch!=='object'||Array.isArray(batch))throw Error('Expected revision map in '+file);
 for(const [id,revision] of Object.entries(batch)){
  if(!/^r\d{17}-[a-z0-9-]+$/.test(id)||!id.endsWith('-'+revision.slug)||revision.schema!==1||
     !revision.change||typeof revision.change!=='object'||Array.isArray(revision.change)||Object.hasOwn(revisions,id))
   throw Error('Invalid or duplicate batch revision '+id+' in '+file);
  revisions[id]=revision;
 }
}
const snapshot=Object.fromEntries(Object.keys(revisions).sort().map(k=>[k,revisions[k]]));
const css=['katex.css','calculator.css','atlas.css'].map(read).join('\n');
const js=['katex.min.js','shrink.js','solitons.js','toric.js','calculator.js','figures.js','properties.js','invariants.js','models.js','census-compact.js','census-open.js','census-real.js','registry.js','steady-add.js','expanding-add.js','steady-more.js','expanding-more.js','census-extra.js','census-wink.js','census-nuts.js','census-discovery.js','census-next.js','census-segre.js','census-filiform.js','census-zhang.js','census-kottler.js','flow-limits.js','curvature.js','polytope.js','briefs.js','toric-fibres.js','census-line-extensions.js','ode.js','ode-rotational.js','ode-surfaces.js','ode-kahler.js','ode-exact.js','ode-warped.js','warped-refinement.js','warped-bounds.js','ode-bundles.js','ode-hopf.js','ode-invariant.js','ode-chi.js','ode-extra.js','ode-nuts.js','ode-simple.js','ode-rank.js','ode-global.js','ode-quotient.js','warped-sharp.js','ricci-turns.js','ode-triaxial.js','warped-lab.js','census-resolutions.js','census-grassmann.js','census-iwasawa.js','census-two-step.js','census-closed-g2.js','nil-families.js','nil7.js','census-einstein.js','census-ou.js','census-older-bundles.js','census-older-expanding.js','census-older-einstein.js','nil8.js','census-direct-sums.js','editor.js','scholar.js','atlas.js']
  .map(f=>'\n/* '+f+' */\n'+read(f).replace(/<\/script/gi,'<\\/script')).join('\n;\n');
const fano=read('fano.js').replace(/<\/script/gi,'<\\/script');
const license=read('KATEX-LICENSE.txt');
const nilRows=JSON.stringify(JSON.parse(read('nil7.json'))).replaceAll('<','\\u003c');
const init=`window.ATLAS_DATA=[];
window.ATLAS_FACTS=[];
window.CENSUS=[];
window.NIL7_ROWS=${nilRows};
window.NIL8_ROWS=${JSON.stringify(JSON.parse(read("nil8.json"))).replaceAll("<","\\u003c")};`;
// Keep the last substantive edit per built-in entry. Read only JSON from the
// previous page, and evaluate the current catalogue without starting the UI.
function staticHistory(){
 const vm=require('node:vm'),{createHash}=require('node:crypto');
 const previous=fs.existsSync(path.join(__dirname,'index.html'))&&read('index.html').match(/^window\.ATLAS_HISTORY=(.+);$/m);
 const prior=previous?JSON.parse(previous[1]):null;
 const env={URL,URLSearchParams,TextEncoder};
 env.window=env;
 vm.runInNewContext(init+'\n'+js.slice(0,js.indexOf('/* atlas.js */')),env,{timeout:30000});
 const records=new Map(env.ATLAS_FACTS.map(r=>[r.id,r]));
 const now=new Date().toISOString(),history={};
 for(const d of env.ATLAS_DATA){
  const {facts,size}=env.atlasContent({...d,...records.get(d.id)});
  const row={facts:createHash('sha256').update(facts).digest('hex').slice(0,24),size};
  const old=prior?.[d.slug];
  if(prior&&(!old||env.atlasChanged(old,row))){
   row.at=now;row.added=!old;
  }else if(old?.at){
   row.at=old.at;row.added=old.added;
  }else if(!prior&&['ou-circle-shrinker','ou-toric-shrinker'].includes(d.slug)){
   // Last two source revisions before tracking began (e96d5cb).
   row.at='2026-12-31T06:28:52.000Z';row.added=false;
  }
  history[d.slug]=row;
 }
 const index=new Map(env.ATLAS_DATA.map(d=>[d.slug,d]));
 // A compact read-only projection of the same checked-in snapshot.
 for(const {slug,change} of Object.values(snapshot)){
  const prev=index.get(slug);
  const entry={...prev,slug,...change};
  if(!prev||'family' in change||'type' in change)entry.group=entry.type==='shrinking'?entry.family:entry.type;
  index.set(slug,entry);
 }
 const entries=Array.from(index.values(),d=>({...d,shelf:env.atlasShelf(d)}));
 vm.runInNewContext(fano,env,{timeout:15000});
 return {history,entries,fanoCount:env.FANO.length};
}
const {history,entries,fanoCount}=staticHistory();
const escape=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const names={shrinking:['Shrinkers','收缩型'],steady:['Steady solitons','稳态'],expanding:['Expanders','膨胀型'],einstein:['Einstein','Einstein']};
const lists=Object.keys(names).map(key=>[key,entries.filter(d=>d.shelf===key).sort((a,b)=>a.slug<b.slug?-1:1)]);
const pair=(en,zh)=>en===zh?escape(en):`<span lang="en">${escape(en)}</span><span lang="zh-Hans">${escape(zh)}</span>`;
const head=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="Wen-Qi Li">
<link rel="icon" href="data:,">
<style>
#early,body.lite{box-sizing:border-box;max-width:1020px;margin:0 auto;padding:0 24px 30px;font:18px/1.5 'Times New Roman',Times,'Songti SC',SimSun,serif;color:#171717}
#early a,.lite a,.lite button{color:#164689;text-underline-offset:.14em}
#early h1,.lite h1{text-align:center;margin:34px 0 6px;font-size:clamp(26px,5vw,39px);line-height:1.2;letter-spacing:-.02em}
#early p,.lite p{margin:.8em 0}
#early .by,.lite .by{text-align:center;margin:0 0 21px;font-style:italic;font-size:1.07em}
#early .links,.lite .links{border-block:1px solid #888;display:flex;gap:.3em 1.45em;flex-wrap:wrap;justify-content:center;padding:8px 0;font-size:17px}
#early .wait{color:#555;font-size:16px;text-align:center}
html[lang=en] :is(#early,.lite) span[lang=zh-Hans],html[lang=zh-Hans] :is(#early,.lite) span[lang=en]{display:none}
@media(max-width:540px){#early,body.lite{font-size:16px;padding-inline:15px}}
</style>
<script>try{if(localStorage.getItem('ars-lang')==='zh')document.documentElement.lang='zh-Hans'}catch{}</script>`;
const title=`<h1>Atlas of Ricci Solitons</h1><p class="by">by Wen-Qi Li</p>`;
const links=prefix=>lists.map(([k,v])=>`<a href="${prefix}${k}">${pair(...names[k])} (${v.length})</a>`).join('');
// Make the first few KB displayable even during a stalled transfer. The main
// script runs before the large toric table, including on an offline copy.
const reviewed=require('./evidence.cjs').resolve({init,js,snapshot,read});
const html=`${head}
<title>Atlas of Ricci Solitons</title>
</head>
<body>
<header id="nav"><div id="early">${title}
<div class="links">${links('#atlas/')}</div>
<p class="wait" role="status">${pair('Loading the full atlas…','正在载入完整图谱…')} &ensp;<a href="lite.html">${pair('Lightweight catalogue','轻量目录')}</a> · <a href="" onclick="location.reload();return false">${pair('Retry','重新加载')}</a></p>
<noscript>Enable JavaScript for the full atlas. <a href="lite.html">浏览轻量目录</a></noscript>
</div></header>
<main id="main"></main>
<footer id="foot"></footer>
<div id="notice" role="status"></div>
<!-- KaTeX 0.16.22
${license}
-->
<style>${css}
#foot:empty{display:none}body:has(#early){padding:0;margin:0 auto}</style>
<script id="atlas-core">
${init}
window.ATLAS_FANO_COUNT=${fanoCount};
window.ATLAS_HISTORY=${safe(history)};
window.ATLAS_SNAPSHOT=${safe(snapshot)};
window.ATLAS_GUIDE=${safe(JSON.parse(read('research-guide.json')))};
window.ATLAS_REVIEWS=${safe(JSON.parse(read('parameter-reviews.json')))};
window.ATLAS_EVIDENCE=${safe(reviewed)};
${js}
</script>
<script>
${fano}
window.dispatchEvent(new Event('atlas-fano-ready'));
</script>
</body>
</html>
`;
// Keep mathematical titles legible without the KaTeX font bundle.
const plain=s=>s.replaceAll('$','').replace(/\\mathbb\s*([BCD])/g,(_,x)=>({B:'𝔹',C:'ℂ',D:'𝔻'})[x])
 .replace(/\\(?:operatorname|mathrm)\{([^{}]+)\}/g,'$1').replaceAll('_\\beta','ᵦ')
 .replaceAll('^n','ⁿ').replace(/_(\d)/g,(_,n)=>'₀₁₂₃₄₅₆₇₈₉'[n]);
const lite=`${head}
<title>Catalogue · Atlas of Ricci Solitons</title>
<style>
.lite section{margin:1.4em 0}.lite :is(ol,li){padding-block:0}.lite li{break-inside:avoid}.lite h2{border-bottom:1px solid #aaa;font-size:1.24em;margin:0 0 .6em}
.lite li{margin:.4em 0;overflow-wrap:anywhere}.lite li small{display:block;color:#555}
.lite ol{padding-left:2.2em}.lite button{font:inherit;background:none;border:none;text-decoration:underline;cursor:pointer}
.lite input{max-width:100%;box-sizing:border-box;font:inherit;padding:.17em .45em;width:19em}
</style></head><body class="lite">
${title}<div class="links">${links('#')}</div>
<p><a href="./#atlas">${pair('Full atlas','完整图谱')}</a> · <button id="lang">${pair('中文','English')}</button></p>
<p><input type="search" id="search" aria-label="Search / 检索" placeholder="Search / 检索"> <output id="total" aria-live="polite">${entries.length}</output></p>
${lists.map(([k,v])=>`<section id="${k}"><h2>${pair(...names[k])}</h2><ol>${v.map(d=>{
 if(!/^[a-z0-9-]+$/.test(d.slug))throw Error('Invalid slug '+d.slug);
 const status=d.status==='candidate'?pair(' · awaiting verification',' · 待核验'):d.status==='unpublished'?pair(' · unpublished',' · 未发表'):'';
 return `<li><a href="./#${d.slug}">${pair(...d.name.map(plain)).replaceAll('^{1,1}','<sup>1,1</sup>')}</a>${status}<small>${escape([d.authors,d.year].filter(Boolean).join(' · '))}</small></li>`;
}).join('\n')}</ol></section>`).join('\n')}
<script>
const input=document.querySelector('#search'),total=document.querySelector('#total');
const normal=s=>s.normalize('NFD').toLowerCase().replace(/[\\u0300-\\u036f\\s–—-]/g,'');
const items=Array.from(document.querySelectorAll('li'),li=>[li,normal(li.textContent+li.firstElementChild.hash)]);
input.oninput=()=>{
 const q=normal(input.value);let n=0;
 for(const [el,text] of items){el.hidden=!text.includes(q);if(!el.hidden)n++}
 for(const s of document.querySelectorAll('section'))s.hidden=!s.querySelector('li:not([hidden])');
 total.textContent=n;
};
document.querySelector('#lang').onclick=()=>{
 const html=document.documentElement;html.lang=html.lang==='en'?'zh-Hans':'en';
 try{localStorage.setItem('ars-lang',html.lang==='en'?'en':'zh')}catch{}
};
if(location.protocol==='file:')for(const link of document.querySelectorAll('a[href^="./#"]'))link.href='index.html'+link.hash;
for(const a of document.querySelectorAll('.links a'))a.onclick=()=>{input.value='';input.oninput()};
input.oninput();
</script></body></html>
`;
const base='/ricci-soliton-atlas/';
const valid=['atlas','notes','compare','admin','nil7','nil8','fano','chtx-plane-line',...entries.map(d=>d.slug)];
const missing=`${head}
<title>Page not found · Atlas of Ricci Solitons</title>
<meta name="robots" content="noindex">
</head><body class="lite">
${title}<div class="links"><a href="${base}">${pair('Full atlas','完整图谱')}</a><a href="${base}lite.html">${pair('Lightweight catalogue','轻量目录')}</a></div>
<p>${pair('This address is unavailable. Use the catalogue to find an entry.','未找到此地址，可从目录查找条目。')}</p>
<script>
const base=${safe(base)},known=new Set(${safe(valid)});
if(location.pathname.startsWith(base)){
 const route=location.pathname.slice(base.length).replace(/^\\/+|\\/+$/g,'').replace(/\\.html$/i,'');
 if(known.has(route.split('/')[0])&&/^[a-zA-Z0-9.,_\\/-]+$/.test(route)){
  location.replace(base+'#'+route+location.search);
 }
}
</script></body></html>
`;
for(const [name,body] of Object.entries({'index.html':html,'lite.html':lite,'404.html':missing})){
 if(body.includes('\uFFFD'))throw Error('Invalid UTF-8 in '+name);
 fs.writeFileSync(path.join(__dirname,name),body,'utf8');
}
