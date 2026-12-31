// Run after node export.cjs in a clean checkout. Checks local static files only.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'_site');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const api=p=>JSON.parse(read('data/'+p+'.json'));
const ctx={URL,window:{}};
vm.runInNewContext(read('scholar.js'),ctx);
const {match,source}=ctx.window.AtlasScholar;
const previewThrough=api('members').previewThrough;
const M=api('manifest'), rows=api('members').entries, refs=api('references').references;
const slugs=new Map(rows.map(r=>[r.slug,r]));
function find(slug,f){
 const row=slugs.get(slug);
 if(f.dim&&!ctx.window.AtlasScholar.dimension(row.dimensionRule,f.dim))return null;
 return match({...row,review:row},f);
}
assert.equal(rows.length,M.entries);
const strict=find('round-cylinder',{pic:'strict',dim:4});
assert.equal(strict.scope,'member');
assert.equal(strict.cases.length,1);
assert(!find('round-cylinder',{pic:'strict',dim:4,scope:'family'}));
assert(!find('round-cylinder',{pic:'strict',dim:3}));
assert(!find('taub-nut-ads',{operator:'negative',sectional:'mixed'}));
assert(find('taub-nut-ads',{operator:'mixed',sectional:'negative'}));
assert(!find('grassmann-expander',{ric:'negative',scalar:'positive'}));
assert(find('grassmann-expander',{ric:'mixed',scalar:'positive',dim:12}));
assert(!find('grassmann-expander',{ric:'mixed',scalar:'positive',dim:14}));
assert(find('complex-hyperbolic-subgroup',{sectional:'nonpositive',dim:11}));
assert(!find('complex-hyperbolic-subgroup',{sectional:'nonpositive_zero',dim:11}));
assert(find('complex-hyperbolic-subgroup',{sectional:'nonpositive_zero',dim:10}));
assert(!find('wink-twistor-expander',{dim:7,scalar:'negative'}));
assert(!find('wink-twistor-expander',{dim:15,scalar:'positive'}));
assert(find('wink-twistor-expander',{dim:15,scalar:'negative'}));
assert.equal(find('a2-rank-one-extension',{operator:'mixed',sectional:'mixed'}).scope,'family');
for(const [slug,dim] of [['e6-invariant-einstein',78],['e7-invariant-einstein',133],['e8-invariant-einstein',248]]){
 assert(find(slug,{dim,ric:'positive'}));
 assert(!find(slug,{dim:dim+1}));
}
for(const dim of [10,12,68,1000])assert(find('nghiem-horospherical-rank-two',{dim}));
for(const dim of [8,14,66])assert(!find('nghiem-horospherical-rank-two',{dim}));
for(const slug of ['gaussian-shrinker','round-cylinder']){
 assert(find(slug,{dim:4,kahler:'true',sectional:'nonnegative_zero'}));
 assert(!find(slug,{dim:5,kahler:'true'}));
}
assert(!find('round-cylinder',{dim:4,kahler:'true',pic:'strict'}));
assert(find('round-cylinder',{dim:4,kahler:'false',pic:'strict'}));
assert(!find('gaussian-shrinker',{dim:1,operator:'flat'}));
assert(find('gaussian-shrinker',{dim:'9007199254740994',kahler:'true'}));
assert(!find('gaussian-shrinker',{dim:'9007199254740993',kahler:'true'}));
assert(find('sphere',{dim:4,sectional:'nonnegative'}));
assert(!find('sphere',{dim:4,sectional:'nonnegative_zero'}));
assert(find('direct-products',{dim:6,kahler:'true',ric:'positive',compact:'true'}));
assert(!find('direct-products',{dim:8,kahler:'true',ric:'positive',compact:'true'}));
assert(!find('finite-quotients',{dim:6,kahler:'true',ric:'positive'}));
assert(find('koiso-cao-projective',{dim:6,ric:'mixed'}));
assert(!find('koiso-cao-projective',{dim:4}));
assert(find('pasquier-bn',{dim:18,ric:'positive'}));
assert(find('pasquier-bn',{dim:54,ric:'mixed'}));
assert(!find('pasquier-bn',{dim:54,ric:'positive'}));
assert(!find('fik-expander',{ric:'negative',scalar:'positive'}));
assert(find('fik-expander',{ric:'nonpositive_zero',scalar:'negative'}));
assert(!find('fik-expander',{ric:'negative',scalar:'nonpositive_zero'}));
for(const r of rows){
 if(r.ric==='other')assert(r.cases.length,r.slug);
 assert.equal(Boolean(find(r.slug,{evidence:'screened'})),!r.needsVerification.length&&!['candidate','unpublished'].includes(r.status));
 assert(find(r.slug,{evidence:r.status}));
}
const guide=api('guide');
assert.equal(guide.items.length,M.guideRecords);
assert.equal(guide.release,M.release);
for(const r of guide.items){
 assert.deepEqual(api('guide/'+r.id),{schema:M.schema,release:M.release,...r});
 for(const link of r.links){
  assert(api(link.slug).guide.some(g=>g.id===r.id&&g.url===r.url));
  assert.equal(api(link.slug+(link.field?'/'+link.field:'')).url,link.url);
 }
}
const fields=new Map(),ids=new Set(),reviewed=new Set();
let cases=0,conditional=0,links=0;
for(const row of rows){
 const {slug}=row,raw=api(slug);
 fields.set(slug,new Set(Object.keys(raw.properties)));
 if(raw.review){
  reviewed.add(slug);
  const {review}=raw;
  for(const c of review.cases){
   if(c.conditional){conditional++;assert(!row.cases.some(b=>b.id===c.id));continue}
   cases++;
   assert(row.cases.some(b=>b.id===c.id),slug+'/'+c.id);
   assert(find(slug,c.signs),slug+'/'+c.id);
   if(!c.anyDimOnly&&row.dimensions.length&&(!c.min||c.min<=previewThrough)){
    const valid=row.dimensions.filter(n=>(!c.dims||c.dims.includes(n))&&(!c.min||n>=c.min)&&(!c.max||n<=c.max)&&(!c.step||!((n-c.min)%c.step)));
    assert(valid.length,slug+'/'+c.id+' dimension');
    for(const dim of valid)assert(find(slug,{...c.signs,dim}),slug+'/'+dim+'/'+c.id);
   }
  }
  for(const lang of ['en','zh']){
   const a=api(lang+'/'+slug+'/parameters');
   assert.equal(a.review.note,review.note[lang]);
   assert.equal(a.citation.id,'ars-'+slug+'-parameters');
   assert.equal(a.review.cases.length,review.cases.length);
  }
 }
 for(const k of fields.get(slug)){
  const id='ars-'+slug+'-'+k;
  assert(!ids.has(id),id);ids.add(id);
  for(const prefix of ['','en/','zh/']){
   const item=api(prefix+slug+'/'+k);
   const c=item.citation;
   assert.equal(c.id,id);assert.equal(item.release,M.release);
   assert.equal(c.url,item.url);assert.equal(c.origin,item.properties[k].origin);
   assert(c.bibtex.includes(c.url)&&c.latex.includes(id));
   if(/^[a-f0-9]{40}$/.test(M.release))assert.equal(c.revision,M.release);
  }
 }
}
assert.equal(ids.size,M.propertyRecords);assert.equal(reviewed.size,M.reviewedFamilies);
assert.equal(refs.length,M.referenceCount);
for(const ref of refs){
 const article=api('references/'+ref.id);
 assert.equal(article.release,M.release);
 for(const u of article.uses){
  assert.equal(source(u.url).id,ref.id);
  assert(slugs.has(u.slug));
  for(const key of Object.values(u.roles).flat()){
   assert(key==='parameters'?reviewed.has(u.slug):fields.get(u.slug).has(key),u.slug+'/'+key);
   links++;
  }
 }
}
const f=api('references/arxiv-2509.05470').uses.filter(u=>u.slug==='fik');
assert(f.some(u=>u.url.endsWith('#page=7')&&u.roles.cited?.includes('sectional')));
assert(f.some(u=>u.url.endsWith('#page=104')&&u.roles.input?.includes('odePlanes')));
console.log('PASS', {families:reviewed.size,cases,conditional,properties:ids.size,references:refs.length,links});
