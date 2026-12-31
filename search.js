// Exact substring search for the static reader. One- and two-unit terms use direct
// document lists. Longer terms use positional triples so even phrases spanning
// several words or formulas retain the existing normalisation and substring rules.
(function(host){
 'use strict';
 function bucket(token){
  let n=0;
  for(let i=0;i<token.length;i++)n=(n*131+token.charCodeAt(i))>>>0;
  return token.length===3?n%1024:1024+n%128;
 }
 function compile(text,save){
  const groups=Array.from({length:1152},()=>new Map()),starts=[];
  let cursor=0;
  function put(word,value){
   const g=groups[bucket(word)];
   let a=g.get(word);
   if(!a)g.set(word,a=[]);
   a.push(value);
  }
  function add(s,doc){
   starts.push([cursor,doc]);
   for(let k=1;k<3;k++){
    const terms=new Set();
    for(let i=0;i<=s.length-k;i++)terms.add(s.slice(i,i+k));
    for(const word of terms)put(word,doc);
   }
   for(let i=0;i<=s.length-3;i++)put(s.slice(i,i+3),cursor+i);
   cursor+=s.length+1; // a phrase cannot bridge different entries
  }
  // Most records have a single bilingual search string. Only status-specific
  // translations need two documents, with distinct language tags.
  Object.values(text).forEach((s,i)=>{
   if(Array.isArray(s)){add(s[0],3*i+1);add(s[1],3*i+2)}
   else add(s,3*i);
  });
  groups.forEach((group,i)=>{
   for(const list of group.values())for(let j=list.length-1;j>0;j--)list[j]-=list[j-1];
   save('terms/'+i,Object.fromEntries(group));
   group.clear();
  });
  return starts;
 }
 function pieces(term){
  if(term.length<4)return [[term,0]];
  const result=[];
  for(let i=0;i<term.length-3;i+=3)result.push([term.slice(i,i+3),i]);
  result.push([term.slice(-3),term.length-3]);
  return result;
 }
 function reader(load){
  const recent=new Map();
  function resource(name){
   if(!recent.has(name)){
    if(recent.size>=36)recent.delete(recent.keys().next().value);
    const pending=load(name).catch(e=>{recent.delete(name);throw e});
    recent.set(name,pending);
   }
   return recent.get(name);
  }
  async function match(term,starts,lang){
   const parts=await Promise.all(pieces(term).map(async([piece,offset])=>{
    const obj=await resource('terms/'+bucket(piece));
    let pos=-offset;
    return (obj[piece]||[]).map(delta=>pos+=delta);
   }));
   const hits=new Set();
   const include=doc=>{if(doc%3===0||doc%3===lang+1)hits.add(Math.floor(doc/3))};
   if(term.length<3){parts[0].forEach(include);return hits}
   parts.sort((a,b)=>a.length-b.length);
   const checks=parts.slice(1).map(a=>new Set(a));
   let j=0;
   for(const pos of parts[0]){
    if(pos<0||!checks.every(set=>set.has(pos)))continue;
    while(j+1<starts.length&&starts[j+1][0]<=pos)j++;
    include(starts[j][1]);
   }
   return hits;
  }
  return async function query(parts,starts,lang,rows){
   const words=[...new Set(parts.filter(Boolean))];
   if(!words.length)return new Set(rows.map(d=>d.slug));
   // Cap request fan-out for long pasted passages.
   if(words.reduce((n,w)=>n+Math.ceil(w.length/3),0)>9){
    const full=await resource('search');
    return new Set(rows.filter(d=>{
     const text=full[d.slug];
     return words.every(w=>(Array.isArray(text)?text[lang]:text).includes(w));
    }).map(d=>d.slug));
   }
   const sets=await Promise.all(words.map(w=>match(w,starts,lang)));
   return new Set(rows.filter((d,i)=>sets.every(s=>s.has(i))).map(d=>d.slug));
  };
 }
 host.AtlasSearch={compile,reader};
})(typeof window==='undefined'?module.exports:window);
