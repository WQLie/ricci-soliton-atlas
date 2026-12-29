/* Analytical supplements. A source records only the inputs attributed to it.
   The other rows are calculations in the atlas convention, with no priority claim. */
window.AtlasODE=(()=>{
 const terms={
  odeSource:['Literature','文献已有'],
  odeSystem:['Coordinates and ODE','坐标与方程'],
  odeRicci:['Ricci and scalar curvature','Ricci 与标量曲率'],
  odeOperator:['Curvature operator','曲率算子谱'],
  odePlanes:['Sectional curvature','截面曲率'],
  odeRange:['Global ranges','全局值域'],
  odeProof:['Derivation and checks','推导与核查'],
  odeTip:['Pole, singular orbit or cusp','极点、奇异轨道或尖点端'],
  odeEnd:['At infinity','无穷远展开']
 };
 const keys=Object.keys(terms);
 const models=new Map(window.ATLAS_DATA.map(d=>[d.slug,d]));
 const facts=new Map(window.ATLAS_FACTS.map(r=>[r.id,r]));
 function add(slugs,init){
  for(const slug of slugs.split(/\s+/).filter(Boolean)){
   const r=facts.get(models.get(slug)?.id);
   if(!r)throw Error('Unknown model '+slug);
   const ref=(label,url)=>{
    const i=r.sources.findIndex(s=>s.url===url);
    return i>=0?i+1:r.sources.push({label,url});
   };
   function put(k,en,zh,refs=[],brief){
    if(!keys.includes(k)||!en||!zh||r.fields[k]||refs.some(n=>!r.sources[n-1]))throw Error('Invalid ODE row '+slug+'/'+k);
    r.fields[k]=[en,zh,refs];
    if(brief)(window.AtlasBriefs[slug]??={})[k]=brief;
   }
   init(put,ref,slug,r);
  }
 }
 return {keys,terms,add};
})();
