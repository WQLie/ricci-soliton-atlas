/* Analytical supplements. A source records only the inputs attributed to it.
   The other rows are calculations in the atlas convention, with no priority claim. */
window.AtlasODE=(()=>{
 const terms={
  odeSource:['Literature','文献已有'],
  odeSystem:['Coordinates and ODE','坐标与方程'],
  odeRicci:['Ricci and scalar curvature','Ricci 与标量曲率'],
  odeOperator:['Curvature operator','曲率算子谱'],
  odePlanes:['Sectional curvature','截面曲率'],
  odeNorm:['Curvature norm','曲率张量范数'],
  odeBounds:['Sharp curvature bounds','精确曲率界'],
  odeBarrier:['Proof of the bounds','全局界的证明'],
  odeAttain:['Attainment and signs','端点与符号'],
  odeParameters:['Parameter domain','参数范围'],
  odeSigns:['Sign changes','曲率变号'],
  odeRicciSigns:['Signs by factor','各因子的符号'],
  odeEnvelope:['Global Ricci extrema','Ricci 全局极值'],
  odeTwo:['Two-dimensional factors','二维因子的证明'],
  odeTurns:['Individual Ricci eigenvalues','各 Ricci 特征值的单调性'],
  odeSphere:['Collapsing sphere with nonpositive factors','塌缩球面与非正因子'],
  odeCrossing:['Radial zeros with nonpositive factors','非正因子情形的径向零点'],
  odeMinimum:['Uniqueness of the radial minimum','径向极小值的唯一性'],
  odeCircle:['Collapsing circle and nonpositive factors','塌缩圆与非正因子'],
  odeCounts:['Zeros, critical points and end signs','零点、驻点与末端符号'],
  odeFast:['Vanishing link coefficients','截链系数全为零'],
  odeZoom:['Small singular orbits','小奇异轨道极限'],
  odeThree:['Counts for a small initial sphere','小初始球面的零点与极值数'],
  odeCoreCount:['The first radial minimum','首个径向极小值'],
  odeCritical:['First variation at the radial threshold','径向临界值处的一阶变分'],
  odeBoundary:['The double-zero curve','二重零点曲线'],
  odeBridge:['Intermediate scales','过渡区的展开与极大值'],
  odeEquality:['The transition at u = m/4','u = m/4 处的过渡'],
  odeOuter:['The last radial minimum','末段的径向极小值'],
  odeOuterSphere:['Sphere and circle extrema','球面与圆方向的极值'],
  odeLower:['Separation of the two maxima','两个极大值的临界曲线'],
  odeValues:['Values near the upper threshold','上临界值附近的极小值'],
  odeSwitch:['Existence of two equal minima','等深极小值的存在性'],
  odeDepth:['Exact depth comparison','极小值的精确比较'],
  odeExplicit:['One small Einstein constant','单个小 Einstein 常数'],
  odeOpen:['Independent positive Einstein factors','独立变化的正 Einstein 因子'],
  odeUnequal:['Unequal initial curvatures','不同的初始曲率'],
  odeRadialWave:['Simultaneous oscillation','径向与切向同时振荡'],
  odeBorder:['Critical amplitude','振幅临界等号'],
  odeCoefficient:['Integral coefficient','积分系数'],
  odeContact:['Higher-order terms','高阶修正'],
  odeTransfer:['Positive initial radii','正初始半径的情形'],
  odeMany:['Several distinct curvature scales','多个不同的初始曲率'],
  odeMultiBorder:['Critical amplitude for several factors','多因子的临界振幅'],
  odeMultiContact:['Cancellation of the leading harmonic','首谐波抵消'],
  odeRate:['Lower bounds for zero counts','零点数的下界'],
  odeSpiral:['Oscillating tangential eigenvalues','切向特征值的振荡'],
  odeSmall:['Small Einstein constants','小 Einstein 常数'],
  odeRadial:['Radial signs','径向曲率符号'],
  odeExpansion:['Next order at infinity','末端的下一阶'],
  odeExtrema:['Critical points and extrema','驻点与全局极值'],
  odeThreshold:['Threshold case','临界值证明'],
  odeTail:['Bounds on the end','末端界'],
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
   models.get(slug).recordedBy='Wen-Qi Li';
  }
 }
 return {keys,terms,add};
})();
for(const apply of window.KottlerRows??[])apply();
delete window.KottlerRows;
