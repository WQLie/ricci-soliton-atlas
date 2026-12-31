/* Used by the offline reader, Pages and the data exporter. */
window.AtlasScholar=(()=>{
 'use strict';
 const base='https://wqlie.github.io/ricci-soliton-atlas/';
 const keys=['ric','sectional','operator','scalar','pic','pic1','pic2','precision'];
 function inRange(c,n){
  return !n||(!c.anyDimOnly&&(!c.dims||c.dims.includes(n))&&(!c.min||n>=c.min)&&
   (!c.max||n<=c.max)&&(!c.step||(n-c.min)%c.step===0));
 }
 function accepts(key,actual,want){
  if(!want||actual===want)return true;
  if(key==='ric'&&want==='semipositive')return ['flat','positive','nonnegative'].includes(actual);
  return key.startsWith('pic')&&want==='atleast'&&['weak','strict'].includes(actual);
 }
 // Do not take unions across cases. Unknown values cannot witness a sign.
 function match(row,f){
  const signs={...row.signs,ric:row.ric},n=Number(f.dim);
  const ok=c=>keys.every(k=>!f[k]||accepts(k,c?.signs[k]??signs[k]??'unlisted',f[k]));
  if(ok())return {scope:'family',cases:[]};
  if(f.scope==='family'||!row.review)return null;
  const cases=row.review.cases.filter(c=>!c.conditional&&inRange(c,n)&&ok(c));
  return cases.length?{scope:'member',cases}:null;
 }
 function origin(d,r,k){
  if(k==='parameters')return 'atlas_derivation';
  const a=r.evidence?.[k];
  if(a)return {reference:'cited_statement',derived:'atlas_derivation',calculation:'atlas_calculation',definition:'definition',review:'needs_verification'}[a.kind];
  if(k==='odeSource')return 'literature_input';
  if(window.AtlasODE.keys.includes(k))return 'atlas_derivation';
  if(k.startsWith('extension'))return 'atlas_extension';
  if(d.status==='candidate')return 'candidate';
  return r.fields[k].slice(2).flat().length?'cited_statement':'unclassified';
 }
 function citation(d,r,k,label,release){
  const url=base+'#'+d.slug+'/'+k,key='ars-'+d.slug+'-'+k;
  const revision=/^[0-9a-f]{40}$/.test(release)?release:null;
  const title=d.name[0]+' — '+label;
  const note=key+(revision?', revision '+revision:'');
  const text=x=>String(x).split('$').map((s,i)=>i%2?'$'+s+'$':s.replace(/([#%&_{}])/g,'\\$1')).join('');
  const bibtex='@misc{'+key+',\n  author = {Li, Wen-Qi},\n  title = {{Atlas of Ricci Solitons} — {'+text(title)+'}},\n  howpublished = {\\url{'+url+'}},\n  note = {'+note+'}\n}';
  return {id:key,url,revision,origin:origin(d,r,k),bibtex,latex:'\\cite{'+key+'}',
   revisionUrl:revision?'https://github.com/WQLie/ricci-soliton-atlas/tree/'+revision:undefined};
 }
 function source(url){
  const u=new URL(url),path=u.pathname.replace(/\/$/,'');
  if(/^(www\.)?arxiv\.org$/i.test(u.hostname)&&/^\/(abs|pdf|html)\//.test(path)){
   const key=path.replace(/^\/(abs|pdf|html)\//,'').replace(/\.pdf$/,'').replace(/v\d+$/,'').toLowerCase();
   return {id:'arxiv-'+key.replaceAll('/','-'),url:'https://arxiv.org/abs/'+key};
  }
  if(/^(dx\.)?doi\.org$/.test(u.hostname))return {id:'doi-'+path.slice(1).toLowerCase().replace(/[^a-z0-9.]+/g,'-'),url:'https://doi.org'+path.toLowerCase()};
  u.hash='';
  let h=2166136261;
  for(const ch of u.href)h=Math.imul(h^ch.charCodeAt(0),16777619);
  return {id:'ref-'+(h>>>0).toString(36),url:u.href};
 }
 function links(r,k){
  const primary=new Set(),inputs=new Set(),seen=new Set();
  function visit(x,first){
   if(seen.has(x)||!r.fields[x])return;
   seen.add(x);
   const a=r.evidence?.[x];
   const ids=a?.kind==='reference'?a.refs:r.fields[x].slice(2).flat();
   for(const i of ids)(first?primary:inputs).add(i);
   for(const i of a?.refs||[])inputs.add(i);
   for(const b of a?.basis||[])visit(b,false);
   if(x!=='odeSource'&&window.AtlasODE.keys.includes(x))visit('odeSource',false);
  }
  visit(k,true);
  for(const i of primary)inputs.delete(i);
  return {primary:[...primary],inputs:[...inputs]};
 }
 function bibliography(entries){
  const map=new Map();
  for(const {d,r,refs} of entries){
   const uses=refs.map(()=>({}));
   const add=(n,role,k)=>{
    const set=(uses[n-1][role]??=[]);
    if(!set.includes(k))set.push(k);
   };
   for(const k of Object.keys(r.fields)){
    const {primary,inputs}=links(r,k),kind=origin(d,r,k);
    const role=kind==='cited_statement'?'cited':kind==='needs_verification'?'review':
      kind==='literature_input'||kind.startsWith('atlas_')?'input':'context';
    for(const n of primary)add(n,role,k);
    for(const n of inputs)add(n,'input',k);
   }
   const collect=(ref,roles)=>{
    const item=source(ref.url),{id}=item;
    if(!map.has(id))map.set(id,{...item,label:ref.label,uses:[]});
    const entry=map.get(id);
    if(entry.url!==item.url)throw Error('Reference key collision '+id);
    const headline=ref.label.split(' · ').slice(0,2).join(' · ');
    const score=s=>s.length-(/ · (?:Appendix|Proposition|Propositions|Theorem|Lemma|Thm|Table|Remark|§|Corollary|Definition|Eq\.)/i.test(s)?1000:0);
    if(entry.uses.length===0||score(headline)>score(entry.label))entry.label=headline;
    entry.uses.push({slug:d.slug,label:ref.label,url:ref.url,roles});
   };
   refs.forEach((ref,i)=>collect(ref,uses[i]));
   for(const ref of r.review?.refs||[])collect(ref,{parameters:['parameters']});
  }
  return [...map.values()].sort((a,b)=>a.label.localeCompare(b.label,'en')||a.id.localeCompare(b.id));
 }
 return {keys,match,source,links,origin,citation,bibliography,base};
})();
