// Static data service for GitHub Pages. Run node export.cjs in a fresh checkout.
// No third-party libraries, network calls, server, API keys or repository writes at runtime.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const base='https://wqlie.github.io/ricci-soliton-atlas/';
const release=process.env.GITHUB_SHA||'local';
const site=path.join(__dirname,'_site'),check=process.argv.includes('--check');
const schema=1;
require('./build.cjs');
const html=read('index.html');
let catalogue;
const scope={URL,URLSearchParams,TextEncoder,console,document:{compatMode:'CSS1Compat',addEventListener(){}},
 addEventListener(){},collectAtlas(value){catalogue=value}};
scope.window=scope;
const script=html.match(/<script id="atlas-core">([\s\S]*?)<\/script>/)[1];
// The toric table follows the application in the streamed reader.
vm.runInNewContext(read('fano.js'),scope,{filename:'fano.js',timeout:30000});
vm.runInNewContext(script,scope,{filename:'atlas-inline.js',timeout:90000});
const {entries,terms}=catalogue;
const paths=new Set(),directories=new Set();
let bytes=0;
function save(name,content){
 assert(/^[a-zA-Z0-9_./-]+$/.test(name)&&!name.includes('..')&&!name.startsWith('/'),name);
 assert(!paths.has(name),'Duplicate route '+name);
 paths.add(name);
 bytes+=Buffer.byteLength(content);
 if(check)return;
 const file=path.join(site,name),parent=path.dirname(file);
 if(!directories.has(parent)){fs.mkdirSync(parent,{recursive:true});directories.add(parent)}
 fs.writeFileSync(file,content);
}
function json(name,payload){
 const text=JSON.stringify(payload);
 assert(!text.includes('\uFFFD'),'Bad encoding in '+name);
 save('data/'+name+'.json',text+'\n');
}
// Never keep deleted entries in successive builds, or follow a link to an older directory.
if(!check&&fs.existsSync(site))throw Error('Use a clean checkout or move the old _site directory before building.');
for(const f of fs.readdirSync(__dirname)){
 if(/^[a-zA-Z0-9_-]+\.(js|cjs|py|html|css|json|txt|md)$/.test(f)&&!['index.html','changes.json','evidence.json'].includes(f))save(f,read(f));
}
save('CITATION.cff',read('CITATION.cff'));
save('changes.json',JSON.stringify(scope.ATLAS_SNAPSHOT)+'\n');
const scholar=scope.AtlasScholar;
catalogue.references=scholar.bibliography(entries);
const refsIndex=catalogue.references.map(({id,label,url,uses})=>{
 const slugs=new Set(uses.map(u=>u.slug));
 const link=base+'#references/'+id;
 json('references/'+id,{schema,release,id,label,url,link,uses:uses.map(u=>({...u,entry:base+'#'+u.slug}))});
 return {id,label,url,link,entries:slugs.size,api:base+'data/references/'+id+'.json'};
});
json('references',{schema,release,references:refsIndex});
const members=[];
const dims=Array.from({length:256},(_,i)=>i+1);
const ledger=JSON.parse(read('parameter-reviews.json'));
const localized=(v,lang)=>lang?v[lang==='zh'?1:0]:{en:v[0],zh:v[1]};
function parameters(r,lang){
 const a=r.review;
 if(!a)return;
 const {stamp,...info}=a;
 return {...info,note:localized(a.note,lang),cases:a.cases.map(c=>({...c,label:localized(c.label,lang)}))};
}
for(const {d,r,shelf} of entries){
 const slug=d.slug,dimensions=dims.filter(n=>catalogue.view.fits(d,n));
 const a=r.review;
 if(a){
  assert(a===scope.ATLAS_REVIEWS[slug]&&a.note.length===2&&a.basis.length,slug);
  const ids=new Set();
  for(const c of a.cases){
   assert(/^[a-z0-9-]+$/.test(c.id)&&!ids.has(c.id)&&c.label.length===2,slug+'/'+c.id);
   ids.add(c.id);
   assert(!c.step||c.min&&c.step>0,slug);
   assert((Object.keys(c.signs).length||typeof c.kahler==='boolean')&&Object.keys(c.signs).every(k=>scholar.keys.includes(k)),slug);
  }
  for(const k of [...a.basis,...a.cases.flatMap(c=>c.basis||[])])assert(Object.hasOwn(r.fields,k),slug+'/'+k+' unknown parameter basis');
  for(const text of [...a.note,...a.cases.flatMap(c=>c.label)]){
   assert(text.trim()&&text.split('$').length%2===1,slug+' inline math');
   text.split('$').forEach((s,i)=>{if(i%2)scope.katex.renderToString(s,{throwOnError:true})});
  }
 }
 members.push({slug,name:localized(d.name),shelf,dimensions,dimensionRule:scholar.dimensionRule(d),
  ...scholar.profile(d,r),compact:d.compact??null,kahler:d.kahler??null,dim:d.dim,ric:r.ric,signs:r.signs,
  url:base+'#'+slug+(a?'/parameters':''),cases:parameters(r)?.cases.filter(c=>!c.conditional).map(({basis,...c})=>c)||[]});
}
assert.equal(Object.keys(ledger).length,entries.filter(e=>e.r.review).length,'Unknown parameter family');
json('members',{schema,release,dimensionLimit:null,previewThrough:256,entries:members});
const bySlug=new Map(entries.map(({d,r})=>[d.slug,{d,r}]));
const guideReverse=new Map(),seenGuide=new Set();
const guide=scope.ATLAS_GUIDE.map(row=>{
 const {id,section,kind,status,asOf,source}=row;
 assert(/^[a-z0-9-]+$/.test(id)&&!seenGuide.has(id),id);
 seenGuide.add(id);
 assert(['counterexamples','relations','classification'].includes(section)&&row.links.length,id);
 assert(!source||source.label&&new URL(source.url).protocol==='https:',id);
 for(const pair of [row.title,row.note]){
  assert(pair.length===2,id);
  for(const text of pair){
   assert(text.trim()&&text.split('$').length%2===1,id);
   text.split('$').forEach((s,i)=>{if(i%2)scope.katex.renderToString(s,{throwOnError:true})});
  }
 }
 const url=base+'#guide/'+section+'/'+id;
 const links=row.links.map(path=>{
  const [slug,field,...rest]=path.split('/');
  assert(!rest.length&&bySlug.has(slug),id+' '+path);
  const {d,r}=bySlug.get(slug);
  assert(!field||(field==='parameters'?r.review:Object.hasOwn(r.fields,field)),id+' '+path);
  if(section==='counterexamples')assert(d.status!=='candidate',id);
  const back=guideReverse.get(slug)||[];
  if(!back.some(o=>o.id===id))back.push({id,section,kind,url,api:base+'data/guide/'+id+'.json'});
  guideReverse.set(slug,back);
  return {slug,field,name:localized(d.name),status:d.status||'standard',needsVerification:r.needsVerification,url:base+'#'+path,api:base+'data/'+path+'.json'};
 });
 const item={id,section,kind,title:localized(row.title),note:localized(row.note),links,source,status,asOf,url};
 json('guide/'+id,{schema,release,...item});
 return item;
});
json('guide',{schema,release,items:guide});
require('./pages.cjs')({read,save,scope,catalogue,release});
const norm={shrinking:0.5,steady:0,expanding:-0.5};
const local=(pair,lang)=>!Array.isArray(pair)?pair:lang?pair[lang==='zh'?1:0]:{en:pair[0],zh:pair[1]};
const index=[],inverted={},stats={};
const extras={
 sectional:['odeSource','odeSystem','odePlanes','odeRange','odeBounds'],
 ricci:['ricciHorizontal','ricciVertical','odeSource','odeRicci','odeRange','odeRicciSigns'],
 scalar:['range','scalarMean','odeSource','odeRange'],operator:['odeSource','odeOperator'],
 stability:['linear','dynamical','index','nullity'],spectrum:['functionSpectrum','tensorSpectrum','gap']
};
// Reference numbers identify cited inputs. A citation alone does not establish that
// every assertion in a statement is a theorem of the cited paper.
function origin(d,key,refs){
 if(key==='odeSource')return 'literature_input';
 if(scope.AtlasODE.keys.includes(key))return 'atlas_derivation';
 if(key.startsWith('extension'))return 'atlas_extension';
 if(d.status==='candidate')return 'candidate';
 return refs.length?'cited_statement':'unclassified';
}
const fanoMoments=JSON.parse(read('fano-moments.json'));
function fieldSet(d,r,refs,briefs,lang){
 const out={};
 for(const [k,a] of Object.entries(r.fields)){
  assert(/^[a-zA-Z][a-zA-Z0-9]*$/.test(k)&&k!=='fields'&&terms[k],d.slug+'/'+k);
  assert(typeof a[0]==='string'&&typeof a[1]==='string',d.slug+'/'+k);
  const citations=[...new Set(a.slice(2).flat())];
  for(const n of citations)assert(Number.isInteger(n)&&n>0&&refs[n-1]?.url,d.slug+'/'+k+' reference '+n);
  out[k]={label:local(terms[k],lang),statement:local(a,lang),origin:origin(d,k,citations),citations};
  if(citations.some(n=>refs[n-1].url.startsWith('https://github.com/WQLie/ricci-soliton-manuscripts/blob/')))out[k].manuscriptStatus='unpublished';
  const audit=r.evidence?.[k];
  if(audit){
   const item=out[k];
   item.origin={reference:'cited_statement',derived:'atlas_derivation',calculation:'atlas_calculation',definition:'definition',review:'needs_verification'}[audit.kind];
   if(audit.kind==='reference')item.citations=[...audit.refs];
   const via=new Set(),seen=new Set();
   function inputs(key){
    if(seen.has(key))return;seen.add(key);
    const link=r.evidence[key];
    for(const n of link?.refs||[])via.add(n);
    for(const n of r.fields[key].slice(2).flat())via.add(n);
    for(const b of link?.basis||[])inputs(b);
    if(scope.AtlasODE.keys.includes(key)&&key!=='odeSource'&&r.fields.odeSource)inputs('odeSource');
   }
   inputs(k);
   for(const n of item.citations)via.delete(n);
   for(const n of via)assert(refs[n-1]?.url,d.slug+'/'+k+' missing input reference');
   const keys=audit.basis.length?audit.basis:(audit.kind==='reference'?[]:['metric']);
   item.evidence={kind:audit.kind,note:local(audit.note,lang),basis:keys.map(field=>({field,url:base+'#'+d.slug+'/'+field})),inputCitations:[...via]};
  }
  // This describes the finite computation only, not an entire unpublished construction.
  if(d.slug==='ou-toric-shrinker'&&k==='extensionCensus'&&a[0].includes('Integer arithmetic verifies the signs')){
   out[k].computation={evidence:'integer_certificate',scope:'fixed_point_census_only',
    code:'https://github.com/WQLie/ricci-soliton-atlas/blob/'+(release==='local'?'main':release)+'/check-ou7.cjs'};
  }
  // Only attach a reproducible calculation while the audited inputs match.
  if(audit?.check==='fano-moments'){
   assert(k==='entropy'&&audit.kind==='calculation'&&Object.hasOwn(fanoMoments,d.slug),d.slug);
   out[k].computation={evidence:'rational_intervals',scope:'moment_integrals_only',
    bounds:'decimal_strings_lower_upper',scaledVolumeUnit:'(4*pi)^complex_dimension',
    code:'https://github.com/WQLie/ricci-soliton-atlas/blob/'+(release==='local'?'main':release)+'/check-fano.py',
    ...fanoMoments[d.slug]};
  }
  if(briefs[k])out[k].brief=local(briefs[k],lang);
  if(!lang){
   (inverted[k]??=[]).push(d.slug);
   stats[out[k].origin]=(stats[out[k].origin]||0)+1;
  }
 }
 return out;
}
function credits(d){
 const credit={};
 for(const k of ['authors','year','extensionBy','recordedBy','submittedBy','creditDate','review']){
  if(d[k])credit[k]=d[k];
 }
 if(d.manuscript)credit.manuscript=d.manuscript;
 return credit;
}
for(const {d,r,refs,briefs,shelf,group,stability,avr,computed} of entries){
 const {slug,type,dim}=d;
 assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&Object.hasOwn(norm,type),slug);
 const status=d.status||'standard';
 const core={slug,name:local(d.name),type,shelf,dim,compact:d.compact??null,kahler:d.kahler??null,status,needsVerification:r.needsVerification,geometryRule:r.geometryRule};
 index.push({...core,group,ric:r.ric});
 const credit=credits(d);
 const allSources=refs.map((ref,i)=>({id:i+1,label:ref.label,url:ref.url,referenceId:scholar.source(ref.url).id}));
 for(const lang of [null,'en','zh']){
  const p=(lang?lang+'/':'')+slug;
  const properties=fieldSet(d,r,refs,briefs,lang);
  const names=Object.keys(properties);
  const header={schema,release,version:'1.0',terms:base+'#notes/terms',lang:lang||'en+zh',...core,name:local(d.name,lang),
   lambda:norm[type],spaceTex:d.spaceTex,gradient:d.gradient!==false,credit,url:base+'#'+slug};
  const review=parameters(r,lang);
  if(review)json(p+'/parameters',{...header,url:header.url+'/parameters',field:'parameters',review,citation:scholar.citation(d,r,'parameters','Parameter ranges',release)});
  const full={...header,group,review,guide:guideReverse.get(slug),dimensionRule:scholar.dimensionRule(d),fits:d.fits||null,symmetry:d.symmetry||null,
   summary:local(d.summary,lang),metric:local(d.metric,lang),formula:d.formula||null,avr,
   filters:{ric:r.ric,end:r.end,stability,signs:r.signs},properties,sources:allSources};
  if(computed)full.calculation={evidence:'numerical',values:computed,certified:false};
  json(p,full);
  json(p+'/fields',{schema,release,slug,name:header.name,status,needsVerification:r.needsVerification,parameters:review?base+'data/'+p+'/parameters.json':undefined,fields:Object.fromEntries(names.map(k=>[k,properties[k].label]))});
  for(const key of names){
   const citation=scholar.citation(d,r,key,terms[key][0],release);
   assert.equal(citation.origin,properties[key].origin,slug+'/'+key);
   const more=extras[key]||[];
   const keys=[key,...more.filter(k=>Object.hasOwn(properties,k))];
   const sourceIds=new Set(keys.flatMap(k=>[...properties[k].citations,...(properties[k].evidence?.inputCitations||[])]));
   const subset=Object.fromEntries(keys.map(k=>[k,properties[k]]));
   const sources=allSources.filter(s=>sourceIds.has(s.id));
   if(key.startsWith('ode')&&key!=='odeSource'&&properties.odeSource){
    subset.odeSource=properties.odeSource;
    for(const id of properties.odeSource.citations)if(!sourceIds.has(id))sources.push(allSources[id-1]);
   }
   const inputs=properties[key].evidence;
   const model=(inputs?.basis.some(t=>t.field==='metric')||d.manuscript&&['ricciHorizontal','ricciVertical','ricci','scalar','hamiltonian'].includes(key))?{metric:full.metric,formula:full.formula,assumptions:full.summary}:undefined;
   json(p+'/'+key,{...header,model,url:header.url+'/'+key,field:key,citation,parameters:review?base+'data/'+p+'/parameters.json':undefined,properties:subset,sources});
  }
 }
}
index.sort((a,b)=>a.slug.localeCompare(b.slug,'en'));
json('index',{schema,release,entries:index});
json('fields',{schema,release,fields:Object.fromEntries(Object.entries(inverted).map(([k,slugs])=>[k,{...local(terms[k]),entries:slugs.length}]))});
for(const [field,slugs] of Object.entries(inverted))json('by-field/'+field,{schema,release,field,slugs:slugs.sort()});

// These two tables are separate from the main catalogue. Do not identify a
// fixed-point test with a global Ricci bound or count rows as further families.
const fano=[],nil7=[];
for(const [id,A,degree,chi,ke,density,rMax,meanR,ricMin,ricMax,bettiEven,nullityLower] of scope.FANO){
 const code=id.replaceAll(' ','-'),m=A[0].length,rho=A.length-m;
 fano.push(code);
 json('fano/'+code,{schema,release,id,url:base+'#fano/'+code,lambda:0.5,complexDimension:m,
  degree,chi,rho,bettiEven,ke:!!ke,inwardNormals:A,indexLower:rho-1,nullityLower,
  numerical:{density,meanR,rMax,ricMinAtFixedPoints:ricMin,ricMaxAtFixedPoints:ricMax,certified:false},
  method:base+'#fano'});
}
json('fano/index',{schema,release,codes:fano});
for(const row of scope.NIL7_ROWS){
 nil7.push(row.code);
 json('nil7/'+row.code,{schema,release,url:base+'#nil7/'+row.code,lambda:-0.5,
  source:'https://arxiv.org/pdf/1311.4214v1',
  conventions:{brackets:'[ijk,s] gives coefficient sign(s) sqrt(abs(s) times scale) along E_k in [E_i,E_j]',
   inertia:'negative, zero, positive',planes:'lexicographic coordinate pairs (i,j), i < j'},...row});
}
json('nil7/index',{schema,release,codes:nil7});
const nil8=[];
for(const row of catalogue.nil8){
 nil8.push(row.key);
 json('nil8/'+row.key,{schema,release,url:base+'#nil8/'+row.key,lambda:-0.5,...row});
}
json('nil8/index',{schema,release,codes:nil8});
json('manifest',{schema,release,base,guide:base+'data/guide.json',guideRecords:guide.length,version:'1.0',terms:base+'#notes/terms',corrections:base+'#notes/credits',author:'Wen-Qi Li',languages:['en','zh'],lambda:norm,
 dimensionRule:'members.json',members:base+'data/members.json',references:base+'data/references.json',referenceCount:refsIndex.length,reviewedFamilies:Object.keys(ledger).length,citationId:'ars-{slug}-{field}',
 entries:index.length,propertyRecords:Object.values(stats).reduce((a,b)=>a+b,0),
 origins:stats,fano:fano.length,nil7:nil7.length,nil8:nil8.length,docs:base+'api.html',index:base+'data/index.json'});
for(const item of ['fik','fik/sectional','fik/stability','fik/fields','zh/fik/sectional','en/fik/stability','index','fano/P2','nil7/37A']){
 assert(paths.has('data/'+item+'.json'),item);
}
assert.equal(index.length,new Set(index.map(x=>x.slug)).size);
console.log({entries:index.length,fields:Object.keys(inverted).length,stats,fano:fano.length,nil7:nil7.length,
 files:paths.size,bytes,check});
