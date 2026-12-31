/* Used by the offline reader, Pages and the data exporter. */
window.AtlasScholar=(()=>{
 'use strict';
 const base='https://wqlie.github.io/ricci-soliton-atlas/';
 const keys=['ric','sectional','operator','scalar','pic','pic1','pic2','precision'];
 // Compact dimension descriptors travel with the public index. Compare decimal
 // integers exactly, including values outside the JS safe integer range.
 function dimensionRule(d){
  const s=d.slug,cartan=s.match(/^einstein-(real|complex|quaternionic)-(matrix|grassmann)-/);
  // Nghiem, Theorem A and Table 2. AI gives 10, BDI gives 4(r-2) for r >= 5.
  if(s==='nghiem-horospherical-rank-two')return {kind:'range',min:12,step:4,extra:[10]};
  if(cartan)return {kind:cartan[2],a:{real:1,complex:2,quaternionic:4}[cartan[1]]};
  if(/^(symplectic|orthogonal)-flag-/.test(s)||s.startsWith('grassmann-'))
   return {kind:'flag',e:s.startsWith('symplectic-')?1:s.startsWith('orthogonal-')?-1:0,steady:d.type==='steady'};
  if(['free-two-step','nikolayevsky-central-relation','pasquier-closed-blowup','pasquier-bn','pasquier-cn'].includes(s))return {kind:s};
  const rule=d.fits||(/^\d+$/.test(d.dim)?d.dim:d.dim.includes('2m')?'4+even':d.dim.match(/\d+$/)[0]+'+');
  if(!rule.includes('+'))return {kind:'list',values:rule.split(',').map(Number)};
  const [min,step]=rule.split('+');
  return {kind:'range',min:+min,step:!step?1:['even','odd'].includes(step)?2:4};
 }
 function root(x){
  if(x<2n)return x;
  let a=1n<<BigInt(Math.ceil(x.toString(2).length/2)),b=(a+x/a)/2n;
  while(b<a){a=b;b=(a+x/a)/2n}
  return a;
 }
 let lastN,divs,partial;
 function factors(n){
  if(lastN===n)return divs;
  lastN=n;divs=[];
  // Bound trial division for pathological inputs. An incomplete test is
  // displayed separately and can never serve as a witness.
  const m=root(n);partial=m>100000n;
  for(let r=2n;r<=m&&r<=100000n;r++)if(n%r===0n)divs.push(r);
  return divs;
 }
 function dimension(rule,n){
  if(!n)return true;
  n=BigInt(n);
  if(n<1n)return false;
  const k=rule.kind;
  if(k==='list')return rule.values.some(v=>n===BigInt(v));
  if(k==='range')return !!rule.extra?.some(v=>n===BigInt(v))||n>=rule.min&&(n-BigInt(rule.min))%BigInt(rule.step)===0n;
  if(k==='free-two-step'||k==='nikolayevsky-central-relation'){
   const t=k==='free-two-step'?n:n+1n;
   return t>=(k==='free-two-step'?6:10)&&root(8n*t+1n)**2n===8n*t+1n;
  }
  if(k==='matrix'){
   const a=BigInt(rule.a),r=(a-2n+root((a-2n)**2n+8n*a*(n+1n)))/(2n*a);
   return r>=3n&&r-1n+a*r*(r-1n)/2n===n;
  }
  if(k==='pasquier-bn'||k==='pasquier-closed-blowup'){
   const l=(root(9n+4n*n)-3n)/2n;
   if(l>=3n&&l*(l+3n)===n)return true;
   if(k==='pasquier-bn')return false;
   if([14n,18n,46n].includes(n))return true;
  }
  if(k==='grassmann'){
   const a=BigInt(rule.a);
   if(n%a)return false;
   return factors(n).some(r=>r>=(a===1n?3n:2n)&&(n/r)%a===0n&&n/r/a>=r)||(partial?null:false);
  }
  if(k==='flag'){
   const e=BigInt(rule.e);
   return factors(n).some(r=>{
    const u=n/r-(e?r+e:0n)-2n;
    if(u%2n)return false;
    const q=u/2n;
    return q>=(e===-1n?3:2)&&!(e===1n&&q%2n)&&(!rule.steady||(q+e-1n)%r===0n);
   })||(partial?null:false);
  }
  if(k!=='pasquier-cn'&&k!=='pasquier-closed-blowup')throw Error('Unknown dimension rule');
  return factors(n).some(r=>{const t=n/r+3n*r-3n;return !(t%4n)&&t>=4n*r})||(partial?null:false);
 }
 function profile(d,r){
  const s=d.slug,zeros=[];
  const cartan=/^einstein-(real|complex|quaternionic)-(matrix|grassmann)-/.test(s);
  const product=['round-cylinder','sphere-product','cigar-product','steady-cigar-line','steady-bryant-product','cigar-screw','cigar-klein-bottle','zhang-cigar-holonomy'].includes(s);
  if(cartan||product)zeros.push('sectional','operator');
  if(d.kahler===true||['quaternionic-projective','cayley-plane','einstein-quaternionic-hyperbolic','einstein-cayley-hyperbolic'].includes(s))zeros.push('operator');
  if(['nonnegative','nonpositive'].includes(r.ric))zeros.push('ric');
  return {geometryRule:r.review?.geometryRule,zeros:[...new Set(zeros)],status:d.status||'standard',
   needsVerification:Object.keys(r.evidence||{}).filter(k=>r.evidence[k].kind==='review')};
 }
 function inRange(c,n){
  return !n||(!c.anyDimOnly&&(!c.dims||c.dims.some(x=>n===BigInt(x)))&&(!c.min||n>=c.min)&&
   (!c.max||n<=c.max)&&(!c.step||(n-BigInt(c.min))%BigInt(c.step)===0n));
 }
 function accepts(key,actual,want,zeros){
  if(!want||actual===want)return true;
  if(want==='nonnegative'||want==='semipositive')return ['flat','positive','nonnegative','semipositive'].includes(actual);
  if(want==='nonpositive')return ['flat','negative','nonpositive'].includes(actual);
  if(want==='nonnegative_zero'||want==='nonpositive_zero')
   return actual==='flat'||(zeros.includes(key)&&actual===want.split('_')[0]);
  return key.startsWith('pic')&&want==='atleast'&&['weak','strict'].includes(actual);
 }
 function geometry(row,n){
  if(!n)return row.kahler;
  if(n%2n)return false;
  const rule=row.geometryRule;
  if(rule==='parity')return true;
  if(rule==='surface')return n===2n;
  if(rule==='spheres'&&n===4n)return true;
  if(rule==='hyperbolic'&&n>2n)return false;
  return row.kahler;
 }
 function match(row,f){
  const n=f.dim?BigInt(f.dim):0n;
  if(n&&n<2n&&(f.sectional||f.operator))return null;
  const signs={...row.signs,ric:row.ric};
  const ka=geometry(row,n);
  if(f.evidence==='screened'&&(['unpublished','candidate'].includes(row.status)||row.needsVerification?.length))return null;
  if(f.evidence&&f.evidence!=='screened'&&row.status!==f.evidence)return null;
  if(f.kahler==='null'&&ka!=null)return null;
  const ok=c=>{
   if(f.kahler&&f.kahler!=='null'&&String(c?.kahler??ka)!==f.kahler)return false;
   if(f.compact&&String(c?.compact??row.compact)!==f.compact)return false;
   const zeros=[...(row.zeros||[]),...(c?.zeros||[])];
   return keys.every(k=>{
    if(!f[k])return true;
    const low=n&&((k==='pic'&&n<4n)||(k==='pic1'&&n<3n)||(k==='pic2'&&n<2n));
    return accepts(k,low?'na':c?.signs[k]??signs[k]??'unlisted',f[k],zeros);
   });
  };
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
 return {dimensionRule,dimension,profile,geometry,keys,match,source,links,origin,citation,bibliography,base};
})();
