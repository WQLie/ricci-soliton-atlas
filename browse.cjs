'use strict';
// Build a small navigation tree from the same disjoint groups as the reader.
// The split within a family is for browsing, not a uniqueness or classification theorem.
const assert=require('node:assert/strict');
module.exports=(entries,spec)=>{
 const tree={},bySlug=new Map(),split=new Map();
 for(const [family,branches] of Object.entries(spec)){
  const keys=new Set();
  for(const {key,name,slugs} of branches){
   assert(/^[a-z0-9-]+$/.test(key)&&key!=='more'&&!keys.has(key),'Duplicate branch '+key);
   assert(name.length===2&&name.every(Boolean));
   keys.add(key);
   for(const slug of slugs){
    assert(!split.has(slug),'Duplicate navigation record '+slug);
    split.set(slug,{family,key});
   }
  }
 }
 for(const {d,shelf,group} of entries){
  const root=tree[shelf]??={count:0,groups:{}};
  const address=shelf+'/'+group;
  const row=root.groups[group]??={count:0,examples:[],branches:(spec[address]||[]).map(({key,name})=>({key,name,count:0,examples:[]}))};
  root.count++;row.count++;
  let dest=row;
  if(row.branches.length){
   const saved=split.get(d.slug);
   const key=saved?.family===address?saved.key:'more';
   dest=row.branches.find(b=>b.key===key);
   // New or reclassified records are always visible without manual changes.
   if(!dest){
    dest={key:'more',name:['Further examples','其他例子'],count:0,examples:[]};
    row.branches.push(dest);
   }
   bySlug.set(d.slug,key);
   dest.count++;
  }
  if(!d.name.some(x=>x.includes('$'))&&dest.examples.length<2)dest.examples.push([d.slug,d.name,d.status]);
 }
 for(const root of Object.values(tree))for(const row of Object.values(root.groups)){
  row.branches=row.branches.filter(b=>b.count);
  if(row.branches.length)assert.equal(row.count,row.branches.reduce((n,b)=>n+b.count,0));
 }
 assert.equal(Object.values(tree).reduce((n,r)=>n+r.count,0),entries.length);
 return {tree,bySlug};
};
