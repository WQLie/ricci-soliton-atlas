/* Per-entry curvature data and measured limits. All source indices are local. */
(()=>{
'use strict';
const t=String.raw;
const curvKeys=['ricci','sectional','operator','scalar','range','pic','bisectional','pinching','weyl'];
const decayKeys=['scalarEnd','ricciEnd','sectionalEnd','operatorEnd','otherEnd'];
const flowKeys=['tangent','flim','limitMeasure','collapse','uniqueLimit','forward'];
const extraTerms={
 ricci:['Ricci curvature','Ricci 曲率'],sectional:['Sectional curvature','截面曲率'],operator:['Curvature operator','曲率算子'],
 scalar:['Scalar curvature','标量曲率'],range:['Scalar range','标量曲率值域'],pic:['Isotropic curvature','迷向曲率'],
 bisectional:['Bisectional curvature','双截曲率'],pinching:['Pinching','曲率夹挤'],weyl:['Weyl tensor','Weyl 张量'],
 scalarEnd:['Scalar decay','标量曲率渐近'],ricciEnd:['Ricci asymptotics','Ricci 曲率渐近'],sectionalEnd:['Sectional asymptotics','截面曲率渐近'],operatorEnd:['Operator asymptotics','曲率算子渐近'],otherEnd:['Other curvature limits','其他曲率渐近'],
 cone:['Spatial tangent cone','空间无穷远切锥'],tangent:['Tangent flow at infinity','无穷远切流'],flim:['Bamler 𝔽-limit','Bamler 𝔽 极限'],
 limitMeasure:['Limit measure','极限测度'],collapse:['Collapse and regularity','塌缩性与正则性'],uniqueLimit:['Limit uniqueness','极限唯一性'],forward:['Forward limit','正向极限']
};
const signNames={sectional:['Sectional sign','截面曲率符号'],operator:['Operator sign','曲率算子符号'],scalar:['Scalar sign','标量曲率符号'],precision:['Scalar range','标量曲率值域'],pic:['PIC','PIC'],pic1:['PIC1','PIC1'],pic2:['PIC2','PIC2']};
const signKeys=Object.keys(signNames);
const sh={unlisted:['Unclassified','未标注'],positive:['Positive','正'],nonnegative:['Nonnegative','非负'],flat:['Zero','恒为零'],mixed:['Both signs','正负兼有'],nonpositive:['Nonpositive','非正'],negative:['Negative','负'],other:['Parameter dependent','依参数而定']};
const ip={unlisted:sh.unlisted,strict:['Strict','严格成立'],weak:['Weak','弱条件成立'],fails:['Fails even weakly','弱条件不成立'],other:sh.other,na:['Not applicable','不适用']};
const scales={sectional:sh,operator:sh,scalar:sh,precision:{unlisted:sh.unlisted,exact:['Exact','精确'],bounds:['Bounds','上下界'],partial:['Partial','部分结果']},pic:ip,pic1:ip,pic2:ip};
const signValue=(r,k)=>r.signs?.[k]||'unlisted';
const ref=(label,id)=>({label,url:'https://arxiv.org/pdf/'+id});
const zhang=ref('S. Zhang · On a sharp volume estimate for gradient Ricci solitons · Theorems 0.4–0.5','0909.0716#page=2');
const liNi=ref('Li & Ni · Kähler-Ricci shrinkers and ancient solutions with nonnegative orthogonal bisectional curvature · Theorem 1.2','1903.02615#page=2');
const brendle=ref('Brendle · Einstein manifolds with nonnegative isotropic curvature are locally symmetric · Theorem 1','0812.0335#page=2');
const bam=ref('Bamler · Compactness theory of the space of super Ricci flows · sections 3, 5–6','2008.09298');
const cmz=ref('Chan, Ma & Zhang · Ancient Ricci flows with asymptotic solitons · Assumption B and Theorem 1.1','2106.06904#page=3');
function tools(r){
 const f=r.fields,sign=r.signs||={};
 const cite=src=>{let i=r.sources.findIndex(s=>s.url===src.url);return i<0?r.sources.push(src):i+1};
 function field(k,a,b,...refs){if(!f[k])f[k]=[a,b,refs.map(cite)]}
 function both(k,v){field(k,v,v)}
 function exact(str){if(!f.range){both('range',str);sign.precision='exact'}}
 function set(ric,sec,op,sc,pic){
  if(ric)r.ric=ric;
  if(sec)sign.sectional=sec;
  if(op)sign.operator=op;
  if(sc)sign.scalar=sc;
  if(pic)sign.pic=sign.pic1=sign.pic2=pic;
 }
 return {field,sign,set,both,exact,f};
}
function cigar(r){
 const {field,exact,set,both}=tools(r);
 set('positive','nonnegative','nonnegative','positive','weak');
 exact('$R(M)=(0,8]$');
 field('sectional','Each factor has positive Gauss curvature. Mixed planes are flat.','两个因子都有正 Gauss 曲率，混合平面平坦。');
 field('operator',t`Eigenvalues $2\operatorname{sech}^2s_i$ for $i=1,2$, and four zeros.`,t`特征值为 $2\operatorname{sech}^2s_i$（$i=1,2$）及四个零。`);
 field('pic','A frame with two vectors in each factor gives equality.','两个因子各取两个正交单位向量即取等号。');
 both('cone',t`$\mathbb R_+^2$`);
 field('scalarEnd',t`If $s_1\to\infty$ at fixed $s_2$, then $R\to4\operatorname{sech}^2s_2$. It tends to zero if both radii diverge.`,t`固定 $s_2$ 而令 $s_1\to\infty$，则 $R\to4\operatorname{sech}^2s_2$。两半径均趋于无穷时 $R\to0$。`);
 field('operatorEnd',t`Each block decays as $8e^{-2s_i}$ in its own variable. There is no uniform decay in the product distance.`,t`每个块沿自身变量按 $8e^{-2s_i}$ 衰减，按直积距离无一致衰减。`);
 window.cigarProductLimits?.(r);
}
function enhance(d,r){
 r.fields={...r.fields};r.sources=[...r.sources];r.signs={...r.signs};
 const {field,sign,set,both,exact,f}=tools(r),s=d.slug;
 const is=list=>list.split(' ').includes(s);
 const small=['2','3'].includes(d.dim);
 const shrink=d.type==='shrinking',steady=d.type==='steady',expand=d.type==='expanding',grad=d.gradient!==false;
 const flat=is('gaussian-shrinker gaussian-expander steady-euclidean');
 const ein=d.group==='einstein',cyl=is('round-cylinder general-cylinder twisted-cylinder');
 const ac=r.end==='cone',product=is('direct-products finite-quotients');
 if(d.status==='candidate'){
   field('range',t`Conditional on the draft construction only. Compactness and the shrinker equation would give $0<R_{\min}\le 2\le R_{\max}$.`,t`仅在工作稿构造成立的条件下，由紧致性与收缩子方程才有 $0<R_{\min}\le 2\le R_{\max}$。`);
   return;
 }
 if(is('deruelle-positive-cone pic1-cone-expander schulze-simon-expander chan-lai-lee'))r.ric='semipositive';
 if(small)set(null,null,null,null,'na');
 if(flat){
  set('flat','flat','flat','flat','weak');
  exact(t`$R(M)=\{0\}$`);
  both('operator',t`$\mathcal R|_{\Lambda^2}=0$`);
  field('pic',t`For $n\ge4$ all frames give equality.`,t`$n\ge4$ 时所有四标架都取等号。`);
  both('cone',t`$\mathbb R^n$`);
  field('otherEnd','All curvature tensors vanish at every scale.','在每个尺度上，各曲率张量都恒为零。');
  field('tangent','The static Euclidean flow extends eternally. Its backward parabolic dilations are isometric.','平坦欧氏流可延拓为永恒流。反向抛物缩放均等距。');
  field('flim','The Euclidean Gaussian metric flow pair, smooth and noncollapsed.','欧氏高斯度量流对，光滑且非塌缩。',bam);
  both('limitMeasure',t`$d\nu_{-\tau}=(4\pi\tau)^{-n/2}\exp(-|x|^2/(4\tau))\,dx$`);
  field('uniqueLimit','Unique by scaling the Euclidean heat kernel.','由欧氏热核的缩放律得唯一性。');
  return;
 }
 if(shrink){
  const hasFlat=product||s==='chtx-toric';
  sign.scalar=hasFlat?'nonnegative':'positive';
  if(ein)exact(d.dim==='4'?t`$R(M)=\{2\}$`:t`$R(M)=\{n/2\}$`);
  if(cyl)exact(s==='round-cylinder'?t`$R(M)=\{k/2\}$`:t`$R(M)=\{p/2\}$`);
  if(s==='koiso-cao')exact(t`$R(M)=[2-c,2+c]\simeq[1.47238048,2.52761952]$`);
  if(s==='fik')exact(t`$R(M)=(0,2-\sqrt{2}]$`);
  if(is('fik-p2-1 fik-p2-2 fik-higher'))exact(t`$R(M)=(0,m-2k\mu]$`);
  if(s==='wang-zhu'){
   both('range',t`$0<R_{\min}<2<R_{\max}=2-2c\simeq2.86949533$`);
   sign.precision='partial';
  }
  if(s==='bccd'){
   field('range',t`$0<\inf R\le 1\le\sup R<\infty$ by positivity and $R\to1$.`,t`由正性及 $R\to1$ 得 $0<\inf R\le 1\le\sup R<\infty$。`);
   sign.precision='bounds';
  }
  if(d.compact&&!ein&&!f.range){
   field('range',t`$0<R_{\min}\le n/2\le R_{\max}$. The average is $n/2$ by the trace equation. Both inequalities about the average are strict for a non-Einstein shrinker.`,t`$0<R_{\min}\le n/2\le R_{\max}$。迹方程给出平均值 $n/2$，非 Einstein 时平均值严格介于两极值之间。`);
   sign.precision='bounds';
  }
  if(ac&&!f.range){
   field('range',t`$R(M)=(0,R_{\max}]$. The maximum is attained since $R>0$ and $R\to0$. Its value is not evaluated here.`,t`$R(M)=(0,R_{\max}]$。由 $R>0$ 及 $R\to0$ 知最大值可达，此处未计算上端点。`);
   sign.precision='partial';
  }
  if(!f.range&&!product){
   field('range',hasFlat?t`$0\le R\le C_m$ in complex dimension $m$.`:t`$0<R\le C_m$ in complex dimension $m$.`,hasFlat?t`复维 $m$ 时有 $0\le R\le C_m$。`:t`复维 $m$ 时有 $0<R\le C_m$。`);
   sign.precision='bounds';
  }
  if(product){
   field('range',s==='direct-products'?t`The sum of the factor ranges, $\{\sum_i u_i:u_i\in R_i(M_i)\}$.`:t`$R(M/\Gamma)=R(M)$ by local isometry and surjectivity.`,s==='direct-products'?t`各因子值域的集合和 $\{\sum_i u_i:u_i\in R_i(M_i)\}$。`:t`由满的局部等距映射，$R(M/\Gamma)=R(M)$。`);
   sign.precision='partial';
  }
  if(!f.scalar)field('scalar',hasFlat?t`$R\ge0$ with equality only in the flat case.`:t`$R>0$, $\Delta_fR=R-2|\mathrm{Ric}|^2$.`,hasFlat?t`$R\ge0$，只有平坦情形可取等号。`:t`$R>0$，$\Delta_fR=R-2|\mathrm{Ric}|^2$。`,zhang);
  if(!f.ricci&&d.compact)field('ricci',t`At a maximum of $f$, $\mathrm{Ric}\ge g/2$. At a minimum, $\mathrm{Ric}\le g/2$.`,t`在 $f$ 的最大值点 $\mathrm{Ric}\ge g/2$，在最小值点 $\mathrm{Ric}\le g/2$。`);
  if(cyl){
   both('cone',s==='round-cylinder'?t`$\mathbb R^{n-k}$`:s==='twisted-cylinder'?t`$\mathbb R^q/\rho(\Gamma)$`:t`$\mathbb R^q$`);
   field('scalarEnd','Constant on the whole space.','全空间上为常数。');
   field('ricciEnd','The nonzero eigenvalues stay equal to $1/2$.','非零特征值保持为 $1/2$。');
   field('operatorEnd','No decay along the Euclidean directions. The sectional curvatures are inherited from the product.','沿欧氏方向不衰减，截面曲率由直积决定。');
   if(s==='round-cylinder'){
    set(null,'nonnegative','nonnegative',null,'other');
    sign.pic2='weak';
    field('pic',t`For $n\ge4$ weak PIC2 always holds. With one flat direction PIC is strict. With at least two, take two flat vectors first to get equality.`,t`$n\ge4$ 时总有弱 PIC2。若仅一个平坦方向，则严格 PIC 成立。若至少两个平坦方向，则取前两个向量为平坦方向即取等号。`);
    field('operator',t`Eigenvalues $1/[2(k-1)]$ on $\Lambda^2TS^k$ and $0$ on its complement, with multiplicities $\binom{k}{2}$ and $\binom n2-\binom k2$.`,t`球面块 $\Lambda^2TS^k$ 上特征值为 $1/[2(k-1)]$，其正交补上为零，重数为 $\binom{k}{2}$ 与 $\binom n2-\binom k2$。`);
   }else field('operator','The compact factor operator extends by zero on mixed and flat two-forms.','紧因子的曲率算子在混合及平直二形式上作零延拓。');
  }
  if(is('sphere spherical-space-form')){
   set('positive','positive','positive','positive','strict');
   field('operator',t`$\mathcal R=\frac{1}{2(n-1)}I$ with multiplicity $\binom n2$.`,t`$\mathcal R=\frac{1}{2(n-1)}I$，重数为 $\binom n2$。`);
   field('pic',t`For $n\ge4$ the expression is $2/(n-1)$ on every four-frame.`,t`$n\ge4$ 时所有四标架上的迷向曲率表达式均为 $2/(n-1)$。`);
   both('weyl','$W=0$');
  }
  if(s==='sphere-product'){
   set(null,'nonnegative','nonnegative',null,'weak');
   field('operator',t`Factor $i$ gives eigenvalue $1/[2(p_i-1)]$ with multiplicity $\binom{p_i}{2}$. The kernel consists of mixed two-forms.`,t`各因子贡献特征值 $1/[2(p_i-1)]$，重数 $\binom{p_i}{2}$，核为混合二形式。`);
   field('pic','An orthonormal pair in each of two distinct factors gives equality.','在两个不同因子各取一对正交单位向量可得零。');
  }
  if(is('complex-projective quaternionic-projective cayley-plane')){
   set(null,'positive','nonnegative',null,'weak');
   field('operator',s==='complex-projective'?t`The Kähler line, primitive real $(1,1)$-forms and real $(2,0)+(0,2)$-forms have eigenvalues $1/2$, $1/[2(m+1)]$ and $0$ respectively.`:'On a compact symmetric space the operator is the square of the bracket map in the sense of a Gram matrix. It vanishes on the kernel of the bracket.',s==='complex-projective'?t`Kähler 形式所在直线、本原实 $(1,1)$ 形式、实 $(2,0)+(0,2)$ 形式对应特征值依次为 $1/2$、$1/[2(m+1)]$、$0$。`:'紧型对称空间的曲率算子是李括号映射的 Gram 算子，在李括号的核上为零。');
   both('pinching',t`$K_{\min}/K_{\max}=1/4$`);
  }
  if(/^del-pezzo-/.test(s)||is('page clw')){
   set(null,null,'mixed',null,'fails');
   field('pic','A compact Einstein manifold with weak PIC would be locally symmetric. The intersection form excludes all simply connected positive symmetric four-manifolds here.','紧 Einstein 流形若有弱 PIC 则局部对称。此处的交叉形式排除了所有单连通正 Einstein 对称四维模型。',brendle);
   field('operator','A negative isotropic value forces a negative eigenvalue. The positive trace gives a positive one.','负迷向曲率值迫使出现负特征值，正迹又保证正特征值存在。');
  }
  const broad=is('wang-zhu-toric-fano spherical-fano admissible-projective-bundles chi-li-compactification homogeneous-toric-bundles nakagawa-ksm semisimple-toric-fibrations');
  if(d.kahler&&!ein&&!hasFlat&&(d.compact||r.ric==='mixed')){
   if(broad&&f.sectional)f.sectional=['For the non-Einstein members only. '+f.sectional[0],'以下只论非 Einstein 成员。'+f.sectional[1],f.sectional[2]];
   set(null,broad?'other':'mixed',broad?'other':'mixed',null,broad?'other':'fails');
   field('pic',t`Weak PIC implies nonnegative orthogonal bisectional curvature by testing $(X,JX,Y,JY)$. Li–Ni forces a product of compact Hermitian symmetric spaces and a flat factor on the cover. This excludes `+(d.compact?'the non-Einstein compact members.':'the listed mixed Ricci case.'),t`以 $(X,JX,Y,JY)$ 检验可知弱 PIC 推出正交双截曲率非负。由 Li–Ni，万有覆盖只能是紧 Hermitian 对称空间与平坦因子的直积，故排除`+(d.compact?'这里的紧非 Einstein 成员。':'这里 Ricci 正负兼有的情形。'),liNi);
   field('operator',(broad?'On a non-Einstein member, ':'')+'Sectional values of both signs force operator eigenvalues of both signs. Real anti-invariant two-forms are in the kernel.',(broad?'对非 Einstein 成员，':'')+'正负截面曲率分别给出正、负的 Rayleigh 商。实反不变二形式属于核。');
   field('bisectional',(broad?'For non-Einstein members, ':'')+'Some orthogonal pair of complex lines has negative bisectional curvature.',(broad?'对非 Einstein 成员，':'')+'存在双截曲率为负的正交复直线对。',liNi);
  }
  if(r.ric==='mixed'&&!sign.sectional)set(null,'mixed','mixed',null,null);
  if(sign.sectional==='mixed'&&!sign.pic)sign.pic2='fails';
  if(s==='bccd'){
   both('scalarEnd',t`$R\to 1$`);
   field('ricciEnd',t`The smooth cylinder limit has eigenvalues $1/2,1/2,0,0$.`,t`光滑圆柱极限的特征值为 $1/2,1/2,0,0$。`);
   field('operatorEnd',t`The limiting spectrum is $1/2$ once and $0$ five times.`,t`极限谱为 $1/2$（一重）与零（五重）。`);
   both('cone',t`$\mathbb R^2$`);
  }
  if(s==='fik'){
   both('scalarEnd',t`$r^2R=2-\sqrt2$`);
   both('ricciEnd',t`$r^4\lambda_-=-b/2,\quad r^2\lambda_+\to b/\sqrt2$`);
  }
  field('tangent','The canonical shrinking flow returns to this shrinker after parabolic rescaling, modulo its soliton diffeomorphisms.','标准收缩流作抛物缩放后，经孤立子微分同胚拉回，仍为本收缩子。');
  const bounded=d.compact||ac||cyl||s==='bccd';
  field('flim',(bounded?'':'Under bounded curvature on compact time intervals, ')+'the backward limit on negative times is the same smooth shrinking flow with its normalized soliton measures. See the rescaling argument in Conventions.',(bounded?'':'若各紧时间区间上曲率有界，')+'负时间上的反向极限为原光滑收缩流，配归一化孤立子测度。缩放论证见约定。',bam);
  field('limitMeasure',t`At $t=-1$, $d\nu=e^{-f}dV_g/\int_M e^{-f}dV_g$.`,t`在 $t=-1$ 时，$d\nu=e^{-f}dV_g/\int_M e^{-f}dV_g$。`);
  if(bounded)field('uniqueLimit','Unique up to measured flow isometry.','在带测度流等距意义下唯一。');
 }
 if(steady){
  const newer=/^ST2\d\d$/.test(d.id);
  if(newer&&f.range)sign.precision='exact';
  if(r.ric==='flat'){
   sign.scalar='flat';
   exact(t`$R(M)=\{0\}$`);
   both('ricci',t`$\mathrm{Ric}\equiv0$`);
   if(d.compact){
    field('operator','Zero for flat metrics. Otherwise a nonzero self-adjoint operator of trace zero has eigenvalues of both signs somewhere.','平坦时为零。否则在非平坦点，非零自伴算子迹为零，必有正负两种特征值。');
    field('pic',t`In dimension $n\ge4$ a compact Ricci-flat manifold with weak PIC is locally symmetric by Brendle, hence flat.`,t`在 $n\ge4$ 时，紧 Ricci 平坦流形若有弱 PIC，由 Brendle 定理得局部对称，因而平坦。`,brendle);
    set(null,'other','other','flat','other');
   }
   if(f.range)sign.precision='exact';
  }else if(grad&&!newer){
   sign.scalar='positive';
   field('scalar',t`$R+|\nabla f|^2=C$, $\Delta_f R=-2|\mathrm{Ric}|^2$. Nonnegativity and the strong minimum principle give positivity in the non-Ricci-flat case.`,t`$R+|\nabla f|^2=C$，$\Delta_fR=-2|\mathrm{Ric}|^2$。非负性与强极小值原理给出非 Ricci 平坦情形下的严格正性。`,zhang);
   if(is('hamilton-cigar steady-cigar-line'))exact('$R(M)=(0,4]$');
   else if(s==='cao-steady')exact('$R(M)=(0,4m]$');
   else if(is('bryant steady-bryant-product lai-sector lai-noncollapsed chan-lai-lee kahler-flying-wing cao-steady-canonical appleton-steady-four appleton-steady-bundle stolarski-steady wink-hp wink-twistor wink-cayley'))exact('$R(M)=(0,1]$');
   else if(s==='appleton-steady-nut')exact("$R(M)=(0,-2m f''(0)]$");
   else if(is('ivey-dancer-wang bdgw-steady dw-steady-bundle buttsworth-steady chi-quaternion chi-octonion chi-steady-line lavoyer-peachey')){
     field('range',t`$R(M)=(0,C]$, where $C=R+|\nabla f|^2$ equals $R$ on the critical orbit. Rescale to $C=1$ for $(0,1]$.`,t`$R(M)=(0,C]$，其中 $C=R+|\nabla f|^2$ 等于临界轨道上的 $R$。若缩放到 $C=1$ 则值域为 $(0,1]$。`);
     sign.precision='exact';
   }else{
     field('range',t`$\inf R=0$, $0<R\le C=R+|\nabla f|^2$. Equality at the upper bound holds precisely at critical points of $f$.`,t`$\inf R=0$，$0<R\le C=R+|\nabla f|^2$。恰在 $f$ 的临界点达到该上界。`);
     sign.precision='bounds';
   }
  }
  if(s==='hamilton-cigar'){
   set(null,'positive','positive',null,'na');
   both('operator',t`$\mathcal R=2\operatorname{sech}^2s\,I$`);
   both('scalarEnd',t`$R\sim16e^{-2s}$`);
   both('ricciEnd',t`$\lambda_1=\lambda_2\sim8e^{-2s}$`);
   both('sectionalEnd',t`$K\sim8e^{-2s}$`);
   both('operatorEnd',t`$\|\mathcal R\|_{\rm op}\sim8e^{-2s}$`);
  }
  if(is('bryant lai-sector lai-noncollapsed lavoyer-peachey')){
   set('positive','positive','positive','positive',small?'na':'strict');
   field('operator','Positive on all real two-forms.','在全体非零实二形式上正定。');
   field('sectional','Positive by restriction to decomposable unit two-forms.','将正定曲率算子限制到可分解单位二形式即得正性。');
  }
  if(s==='bryant'){
   both('scalarEnd',t`$R\sim(n-1)/(2s)$`);
   both('ricciEnd',t`$\lambda_{\rm rad}\sim(n-1)/(4s^2),\quad \lambda_{\rm tan}\sim1/(2s)$`);
   both('sectionalEnd',t`$K_{\rm rad}\sim1/(4s^2),\quad K_{\rm tan}\sim 1/(2(n-2)s)$`);
   both('operatorEnd',t`$\|\mathcal R\|_{\rm op}\sim1/(2(n-2)s)$`);
   both('pinching',t`$K_{\min}/K_{\max}\sim(n-2)/(2s)\to0$`);
   both('weyl','$W=0$');
  }
  if(s==='chan-lai-lee'){
   set(null,'nonnegative','nonnegative','positive','weak');
   field('operator',t`$\mathcal R\ge0$. Strict positivity is not imposed for the entire family.`,t`$\mathcal R\ge0$。全族未要求严格正定。`);
  }
  if(s==='lai-sector')field('scalarEnd',t`$R(\Gamma(s))\to\sin^2(\alpha/2)$ on the edge, while $\inf R=0$.`,t`翼缘上 $R(\Gamma(s))\to\sin^2(\alpha/2)$，但 $\inf R=0$。`);
  if(s==='lai-noncollapsed')field('operatorEnd',t`In dimension four $\|\mathcal R\|_{\rm op}\le R/2\to0$ by positivity and the trace identity.`,t`四维时由正定性与迹公式，$\|\mathcal R\|_{\rm op}\le R/2\to0$。`);
  if(s==='cao-steady'){
   sign.sectional='positive';
   both('scalarEnd',t`$R\sim4(m-1)/t$`);
   both('ricciEnd',t`$\lambda_{\rm rad}\sim 2(m-1)/(mt^2),\quad\lambda_{\rm hor}\sim2/t$`);
   field('sectionalEnd',t`$0<K\le R/2=O(t^{-1})$.`,t`$0<K\le R/2=O(t^{-1})$。`);
   field('operatorEnd',t`Polarizing the sectional bound gives $\|\mathcal R\|_{\rm op}=O(t^{-1})$.`,t`将截面曲率估计极化得 $\|\mathcal R\|_{\rm op}=O(t^{-1})$。`);
  }
  if(s==='kahler-flying-wing'){
   set(null,'positive','nonnegative',null,'weak');
   field('operator',t`On the interior branch the real $(1,1)$ block is positive, with the complementary block zero by Kähler symmetry.`,t`在参数区间内部，实 $(1,1)$ 块正定，正交补因 Kähler 对称性为零。`);
  }
  if(is('steady-cigar-line steady-bryant-product')){
   set(null,'nonnegative','nonnegative',null,'weak');
   field('sectional','The curved factor has positive curvature. Mixed planes are flat.','弯曲因子有正截面曲率，混合平面平坦。');
   field('operator','Add a zero block on mixed and Euclidean two-forms to the operator on the curved factor.','在弯曲因子的曲率算子外，混合二形式与欧氏二形式块为零。');
   field('otherEnd','All tensors are independent of the Euclidean variable. They decay only as the radius in the nonflat factor diverges.','曲率张量均与欧氏变量无关。只有非平坦因子内的径向距离趋于无穷时才衰减。');
  }
  if(is('ivey-dancer-wang bdgw-steady')){
   set(null,'mixed','mixed',null,null);
   sign.pic2='fails';
   field('operator',t`A plane between the collapsing and a growing factor has $K=-a'b_i'/(ab_i)<0$ where both grow. The trace $R/2$ is positive.`,t`在塌缩因子及另一个因子都增长处，二者的混合平面有 $K=-a'b_i'/(ab_i)<0$。算子迹 $R/2$ 为正。`);
  }
 }
 if(expand){
  const dim2=is('narrow-cone-surface wide-cone-surface cusp-cone-surface lifted-cusp-expander measure-disc-expander measure-spiral-cylinder measure-spiral-plane');
  if(dim2){
   both('operator',t`$\mathcal R=K I=\frac12 R I$`);
   both('ricci',t`$\mathrm{Ric}=K g$`);
   both('sectional',t`$K=R/2$`);
   if(r.ric==='positive'||r.ric==='negative')set(null,r.ric,r.ric,r.ric,'na');
  }
  if(is('narrow-cone-surface wide-cone-surface')){
   exact(r.ric==='positive'?'$R(M)=(0,1/c-1]$':'$R(M)=[1/c-1,0)$');
   both('scalarEnd',t`$\log |R|=-s^2/4+o(s^2)$`);
   both('otherEnd',t`$|K|=\|\mathcal R\|_{\rm op}=\|\mathrm{Ric}\|_{\rm op}=|R|/2$`);
  }
  if(is('cusp-cone-surface lifted-cusp-expander')){
   exact('$R(M)=(-1,0)$');
   field('scalarEnd','From $-1$ at the cusp to $0$ at the conical end in the base model.','底空间的尖点端趋于 $-1$，锥端趋于 $0$。');
   field('otherEnd','All curvature eigenvalues equal $R/2$. On the cover one can also escape at fixed radial variable.','所有曲率特征值均为 $R/2$。取覆盖后也可固定径向坐标走向无穷。');
  }
  if(s==='ramos-cusp'){
   set('negative','negative','negative','negative','na');
   exact('$R(M)=(-3/2,0)$');
   both('operator',t`$\operatorname{diag}(K_{\rm rad},K_{\rm rad},K_{\rm tan})$`);
   both('scalarEnd',t`$R\to-3/2,\quad R\to0$`);
   field('sectionalEnd',t`$K\to-1/4$ at the cusp and $K\to0$ at the other end.`,t`尖点端 $K\to-1/4$，另一端 $K\to0$。`);
   both('ricciEnd',t`$\mathrm{Ric}^{\sharp}\to-I/2,\quad\mathrm{Ric}^{\sharp}\to0$`);
  }
  if(is('negative-einstein real-hyperbolic-expander negative-einstein-gaussian')){
   const h=s==='real-hyperbolic-expander';
   exact(s==='negative-einstein-gaussian'?t`$R(M)=\{-p/2\}$`:t`$R(M)=\{-n/2\}$`);
   set(null,h?'negative':null,h?'negative':null,'negative','fails');
   if(h){
    both('operator',t`$\mathcal R=-I/[2(n-1)]$`);
    both('ricci',t`$\mathrm{Ric}=-g/2$`);
    both('weyl','$W=0$');
    field('operatorEnd','All sectional curvatures are constant at every point.','各点的全部截面曲率相同。');
   }
   field('scalarEnd','Constant on noncompact members.','非紧成员上恒定。');
   field('ricciEnd','The Ricci spectrum does not change with distance.','Ricci 谱不随距离变化。');
  }
  if(is('bryant-expander bryant-wide-expander')){
   const v=s==='bryant-expander'?'positive':'negative';
   set(v,v,v,v,v==='positive'?'strict':'fails');
   field('operator',t`Put $U=K_{\rm rad}$, $V=K_{\rm tan}$, $h=a'/a$. Then $V'=2h(U-V)$ and $U'=f'U-(n-2)h(U-V)$. The two operator eigenvalues stay negative for $c>1$ by the argument in Conventions.`,t`令 $U=K_{\rm rad}$，$V=K_{\rm tan}$，$h=a'/a$，则 $V'=2h(U-V)$，$U'=f'U-(n-2)h(U-V)$。由约定中的论证，$c>1$ 时两个算子特征值恒负。`);
   field('ricci',t`Radial eigenvalue $(n-1)U$ and tangential eigenvalue $U+(n-2)V$.`,t`径向特征值 $(n-1)U$，切向特征值 $U+(n-2)V$。`);
   field('range',v==='positive'?t`$(0,R(0)]$, where $R(0)=-n(n-1)a'''(0)$.`:t`$[R(0),0)$, where $R(0)=-n(n-1)a'''(0)$.`,v==='positive'?t`$(0,R(0)]$，其中 $R(0)=-n(n-1)a'''(0)$。`:t`$[R(0),0)$，其中 $R(0)=-n(n-1)a'''(0)$。`);
   sign.precision='exact';
   both('weyl','$W=0$');
   both('cone',t`$C(S^{n-1},c^2g_{\rm rd})$`);
   both('scalarEnd',t`$s^2R\to(n-1)(n-2)(c^{-2}-1)$`);
   both('ricciEnd',t`$s^2\lambda_{\rm rad}\to0,\quad s^2\lambda_{\rm tan}\to(n-2)(c^{-2}-1)$`);
   both('sectionalEnd',t`$s^2K_{\rm rad}\to0,\quad s^2K_{\rm tan}\to c^{-2}-1$`);
   both('operatorEnd',t`$s^2\|\mathcal R\|_{\rm op}\to|c^{-2}-1|$`);
  }
  if(s==='deruelle-positive-cone'){
   set(null,'nonnegative','nonnegative','nonnegative','weak');
   field('operator',t`$\mathcal R\ge0$. The round unit link gives the flat case.`,t`$\mathcal R\ge0$，单位圆球截面对应平坦情形。`);
  }
  if(s==='cao-kahler-expander'){
   sign.scalar='positive';
   field('bisectional','Positive holomorphic bisectional curvature.','全纯双截曲率为正。');
  }
  if(s==='fik-expander'){
   set(null,'mixed','mixed',null,'fails');
   field('pic','A horizontal complex direction has negative Ricci curvature but positive tangential bisectional terms on the totally geodesic projective zero section. Its bisectional curvature with the normal line must be negative.','零截面全测地，水平复方向与各切向的双截曲率为正，但该方向 Ricci 曲率为负，故与法向复直线的双截曲率为负。');
  }
  if(s==='pic1-cone-expander')sign.pic1='weak';
  if(s==='schulze-simon-expander')sign.pic1=sign.pic2='weak';
  if(is('pic1-cone-expander schulze-simon-expander')&&f.cone) {
   f.forward=f.cone;delete f.cone;
   field('cone','The metric cone of the initial data, possibly singular away from the vertex.','初始数据所给的度量锥，顶点之外也可有奇点。');
  }
  const constant={'heisenberg-expander':'-m/(2m+4)','sol-three-expander':'-1/2','nil-four-expander':'-1/3','diagonal-solv-expander':'-1/2','hitchin-expander':'-1','higgs-four-expander':'-1'}[s];
  if(constant)exact(t`$R(M)=\{${constant}\}$`);
  if(constant||s==='higgs-heisenberg-expander')sign.scalar='negative';
  if(is('heisenberg-expander sol-three-expander nil-four-expander diagonal-solv-expander'))set(null,'mixed','mixed','negative',null);
  if(s==='heisenberg-expander'){
   field('sectional',t`$K(X_i,Y_i)=-3/[4(m+2)]$ and $K(X_i,Z)=1/[4(m+2)]$ by the two-step bracket formula.`,t`由二步幂零李括号公式，$K(X_i,Y_i)=-3/[4(m+2)]$，$K(X_i,Z)=1/[4(m+2)]$。`);
   field('operator',t`For $m=1$ the eigenvalues are $-1/4,1/12,1/12$.`,t`$m=1$ 时特征值为 $-1/4,1/12,1/12$。`);
  }
  if(s==='nil-four-expander')both('sectional',t`$K_{12}=-1/4,\quad K_{13}=-1/6,\quad K_{14}=1/12$`);
  if(s==='sol-three-expander')both('operator',t`$\operatorname{diag}(-1/4,-1/4,1/4)$`);
  if(s==='diagonal-solv-expander')field('operator',t`Diagonal on $T\wedge e_i$ and $e_i\wedge e_j$ with the sectional eigenvalues given above.`,t`以 $T\wedge e_i$ 及 $e_i\wedge e_j$ 为基时对角化，特征值即上述截面曲率。`);
  if(d.family==='homogeneous'&&!f.infinity){
   field('otherEnd','Curvature spectra are constant under the transitive isometry group. No nonzero invariant norm decays.','传递等距作用使各曲率谱恒定，非零不变范数不衰减。');
  }
  if(f.range&&!sign.precision)sign.precision=is('pic1-cone-expander schulze-simon-expander thompson-solv-expander')?'partial':'exact';
  if(s==='higgs-heisenberg-expander'){
   field('range','A singleton consisting of a negative constant. Its numerical value is not recorded.','值域为负常数组成的单点集。此处未给出该常数的数值。');
   sign.precision='partial';
  }
  if(!f.range&&!grad){
   field('range',t`On the complete associated flow for $t>0$, apply $R(t)\ge -n/[2(t-\epsilon)]$ at $t=1$ and let $\epsilon\downarrow0$. Thus $R\ge -n/2$.`,t`在 $t>0$ 的完备伴随流上取 $t=1$，将 $R(t)\ge -n/[2(t-\epsilon)]$ 中的 $\epsilon$ 送至零即得 $R\ge -n/2$。`,ref('S. Zhang · On a sharp volume estimate for gradient Ricci solitons · Corollary 2.2','0909.0716#page=8'));
   sign.precision='bounds';
  }
  if(!f.range&&grad){
   sign.precision='bounds';
   field('range',t`$R\ge -n/2$. Equality anywhere forces $\mathrm{Ric}=-g/2$. This is a universal lower bound.`,t`通用下界为 $R\ge -n/2$。任一点取等号即迫使 $\mathrm{Ric}=-g/2$。`,zhang);
  }
  if(!f.scalar&&grad)both('scalar',t`$R=-n/2-\Delta f,\qquad\Delta_f R=-R-2|\mathrm{Ric}|^2$`);
 }
 if(ac&&!is('pic1-cone-expander schulze-simon-expander opposite-cones-product')){
  if(is('narrow-cone-surface wide-cone-surface')){
   field('cone',t`Flat cone of angle $2\pi c$.`,t`锥角为 $2\pi c$ 的平坦锥。`);
  }else{
   field('cone',t`Write the asymptotic metric as $ds^2+s^2h$ on $C(Y)$. The following link formulas apply along $C^2$-convergent annuli in the rescaled end.`,t`将渐近度量记为 $C(Y)$ 上的 $ds^2+s^2h$。下面的截面公式沿缩放后 $C^2$ 收敛的环域成立。`);
   both('scalarEnd',t`$s^2R\to R_h-(n-1)(n-2)$`);
   both('ricciEnd',t`$s^2\mathrm{Ric}^{\sharp}\to 0\oplus(\mathrm{Ric}_h^{\sharp}-(n-2)I)$`);
   both('sectionalEnd',t`$s^2K_{\rm rad}\to0,\quad s^2K_{\rm tan}(\sigma)\to K_h(\sigma)-1$`);
   both('operatorEnd',t`$s^2\mathcal R\to 0\oplus(\mathcal R_h-I)$`);
  }
 }
 if(steady&&d.family==='ricciflat'){
  const low=is('gh-alf euclidean-schwarzschild');
  const heat=ref('Ambrosio, Honda & Tewodrose · Short-time behavior of the heat kernel and Weyl’s law · Theorem 3.3','1701.03906#page=10');
  if(low)field('tangent',t`The static flow on $\mathbb R^3$. See the heat-kernel argument in Conventions.`,t`$\mathbb R^3$ 上的静止流。热核论证见约定。`,heat,bam);
  field('flim',low?'Atlas deduction. The circle collapses and normalized volume converges locally to a constant multiple of Euclidean volume in dimension three. Heat-kernel convergence gives the static Gaussian flow pair.':'Atlas deduction. Smooth conical asymptotics give pointed measured convergence to the cone above. Convergence of the heat kernels identifies the static metric flow pair based at the cone vertex.',low?'图谱推导。圆纤维塌缩，归一化体积局部收敛到三维欧氏体积的常数倍。热核收敛给出静态高斯流对。':'图谱推导。光滑渐近锥结构给出到上述锥的带点测度收敛，由热核收敛得到以锥顶为基点的静态度量流对。',heat,bam);
  if(low)both('limitMeasure',t`$d\nu_{-\tau}=(4\pi\tau)^{-3/2}e^{-|x|^2/(4\tau)}dx$`);
  else both('limitMeasure',t`$d\nu_{-\tau}=\mathrm{AVR}^{-1}(4\pi\tau)^{-n/2}e^{-r^2/(4\tau)}dV_C$`);
  field('uniqueLimit','Unique by convergence of the entire rescaling family.','全体缩放序列收敛，极限唯一。');
  field('collapse',low?'Collapsed from four to three dimensions.':'Noncollapsed. Smooth away from the cone vertex.',low?'由四维塌缩到三维。':'非塌缩，锥顶之外光滑。');
 }
 if(is('hamilton-cigar cigar-screw cigar-calabi-yau steady-cigar-line schafer-k3 schafer-acyl schafer-elliptic schafer-torus-cube')){
   field('collapse','Collapsed. The limiting Gaussian factor has lower dimension.','塌缩，极限高斯因子的维数降低。');
   field('uniqueLimit','For the stated normalization the coupling bound works along every sequence.','在上述归一化下，耦合估计对每个缩放序列成立。');
 }
 if(s==='bryant'||s==='steady-bryant-product'||s==='appleton-steady-four'||s==='steady-ivey-explicit'){
   field('collapse','Noncollapsed, with smooth compact cross-section and Euclidean factor.','非塌缩，极限有光滑紧截面与欧氏因子。');
   field('uniqueLimit','Unique up to measured flow isometry.','在带测度流的等距意义下唯一。');
 }
 if(is('lai-sector kahler-flying-wing cao-steady cao-steady-canonical conlon-deruelle-steady biquard-macbeth-steady')){
   field('collapse',t`The pointed Nash entropy is unbounded below at backward infinity. This alone does not identify a limit.`,t`反向无穷远处的带点 Nash 熵无下界。单凭此性质不能识别极限。`);
 }
 if(steady&&s.startsWith('schafer-')&&r.end==='cylinder'&&f.tangent){
  f.tangent=[t`For the original cylindrical scale $R+|\nabla f|^2=4$. `+f.tangent[0],t`此处回到原圆柱尺度 $R+|\nabla f|^2=4$。`+f.tangent[1],f.tangent[2]];
 }
 if(!f.scalar&&steady&&grad)both('scalar',t`$R+|\nabla f|^2=C,\qquad\Delta_f R=-2|\mathrm{Ric}|^2$`);
 if(!f.scalar&&expand&&!grad)both('scalar',t`$R=-n/2-\operatorname{div}X$`);
 if(d.dim==='3'){
   sign.pic='na';
   sign.pic1=r.ric==='positive'?'strict':r.ric==='nonnegative'||r.ric==='flat'?'weak':['mixed','negative','nonpositive'].includes(r.ric)?'fails':'unlisted';
   sign.pic2=sign.sectional==='positive'?'strict':['nonnegative','flat'].includes(sign.sectional)?'weak':['mixed','negative'].includes(sign.sectional)?'fails':'unlisted';
 }
 if(d.dim==='2'){
   sign.pic2=sign.sectional==='positive'?'strict':sign.sectional==='negative'?'fails':'unlisted';
 }
 if(!small){
  if(sign.scalar==='negative'){
   set(null,null,null,null,'fails');
   field('pic',t`For $n\ge4$, averaging over orthonormal frames gives $4R/[n(n-1)]<0$.`,t`当 $n\ge4$ 时，在正交四标架上取平均得 $4R/[n(n-1)]<0$。`);
  }
  if(sign.pic==='fails')sign.pic1=sign.pic2='fails';
  if(sign.operator==='nonnegative'){sign.pic||='weak';sign.pic1||='weak';sign.pic2||='weak'}
  if(sign.sectional==='mixed'||sign.sectional==='negative')sign.pic2='fails';
  if(d.kahler&&!f.pic&&d.dim!=='2')field('pic',t`For complex dimension at least two, a unitary four-frame gives an isotropic zero, excluding strict PIC.`,t`复维至少为二时，酉四标架给出零迷向曲率，排除严格 PIC。`);
 }
 if(r.ric==='semipositive')both('ricci',t`$\mathrm{Ric}\ge0$`);
 if(d.kahler)field('operator',t`In complex dimension $m\ge2$ the real $(2,0)+(0,2)$ subspace is in the kernel, so $\dim\ker\mathcal R\ge m(m-1)$.`,t`复维 $m\ge2$ 时，实 $(2,0)+(0,2)$ 子空间在核内，故 $\dim\ker\mathcal R\ge m(m-1)$。`);
 if(!f.operator&&sign.operator==='mixed')field('operator','The Rayleigh quotient has both signs.','Rayleigh 商有正负两种取值。');
 if(r.ric==='positive'&&!f.ricci)both('ricci',t`$\mathrm{Ric}>0$`);
}
function notes(tr,math,textMath){
 const p=(a,b)=>`<p>${textMath(tr(a,b))}</p>`;
 const eq=a=>`<div class="eq">${math(a,true)}</div>`;
 return `<h2 id="field-curvature">${tr('Curvature conditions','曲率条件')}</h2>`+
 p(t`The curvature operator acts on real two-forms, with $\langle\mathcal R(e_i\wedge e_j),e_i\wedge e_j\rangle=K_{ij}$ and $\operatorname{tr}\mathcal R=R/2$. Both signs means that both occur on the model, possibly at different points. Labels apply only in dimensions where the condition is defined. A missing label means that no classification is recorded.`,t`曲率算子作用于实二形式，约定 $\langle\mathcal R(e_i\wedge e_j),e_i\wedge e_j\rangle=K_{ij}$，$\operatorname{tr}\mathcal R=R/2$。正负兼有指在同一模型上两种符号均出现，可发生在不同点。标签只用于相应条件有定义的维数。缺少标签表示本站未收录判断。`)+
 p(t`A scalar range is the image $R(M)$ at the stated scale. Open ends are not attained. Bounds and partially known endpoints have separate labels. For a smooth conical end, the formulas are in rescaled orthonormal frames. The first block is radial and the second is tangent to the link $(Y,h)$.`,t`标量曲率值域是所给尺度下的像集 $R(M)$。开端点表示不可达。估计与部分已知的端点另行标注。光滑渐近锥的公式均在缩放正交标架下给出，第一块为径向，第二块为锥截面 $(Y,h)$ 的切向。`)+
 `<h3>${tr('Isotropic curvature','迷向曲率')}</h3>`+
 p(t`For $n\ge4$, test every orthonormal four-frame against the expression below.`,t`当 $n\ge4$ 时，对每个正交单位四标架检验下列表达式。`)+
 eq(t`I(a,b)=K_{13}+a^2 K_{14}+b^2 K_{23}+a^2 b^2 K_{24}-2abR_{1234}.`)+
 p(t`PIC uses $a=b=1$. PIC1 uses $0\le a\le1$ with $b=1$. PIC2 uses $a,b\in[0,1]$. Strict means $I>0$ and weak means $I\ge0$. Weak PIC2 implies nonnegative sectional curvature. A weak label alone need not settle strictness. For dimension three use the equivalent Ricci sign for PIC1. In dimensions two and three, PIC2 uses the sectional sign. Choose “Weak or strict” to include both labels.`,t`PIC 取 $a=b=1$，PIC1 取 $0\le a\le1$ 且 $b=1$，PIC2 取 $a,b\in[0,1]$。严格条件要求 $I>0$，弱条件要求 $I\ge0$。弱 PIC2 蕴含非负截面曲率。只标弱条件时，严格性可能尚未判定。三维 PIC1 按等价的 Ricci 符号判定。二、三维 PIC2 按截面曲率符号判定。可合并筛选满足弱条件和严格条件的条目。`)+
 `<p><a href="https://arxiv.org/pdf/0812.0335">Brendle (2008)</a> · <a href="https://arxiv.org/pdf/1711.05167">Brendle (2017)</a> · <a href="https://arxiv.org/pdf/1903.02615#page=2">Li–Ni, Thm. 1.2</a></p>`+
 `<h3>${tr('Scalar range for a steady gradient soliton','梯度稳态孤立子的标量曲率值域')}</h3>`+
 p(t`Atlas derivation. For a connected complete non-Ricci-flat steady gradient soliton $R>0$ by the ancient scalar estimate and the strong minimum principle. Also $R+|\nabla f|^2=C$. In fact $\inf R=0$. On minimizing rays outside the unit ball, $\partial_s\Delta_f s=-|\nabla^2s|^2\le0$ gives a uniform upper bound for $\Delta_f s$ in the barrier sense. Minimize $R+\epsilon s$ with the usual cut-locus barriers, smoothing $s$ on a fixed ball. Then $\Delta_f R\ge-C_0\epsilon$ there, but $\Delta_f R=-2|\mathrm{Ric}|^2\le-2R^2/n$. Thus at a critical orbit of $f$ one gets the full range $(0,C]$ by connectedness. This does not assert uniform decay.`,
 t`图谱推导。完备连通非 Ricci 平坦梯度稳态孤立子由古老解标量曲率估计和强极小值原理得 $R>0$，且 $R+|\nabla f|^2=C$。事实上 $\inf R=0$。在单位球外沿极小测地线，$\partial_s\Delta_f s=-|\nabla^2s|^2\le0$ 给出障碍意义下 $\Delta_f s$ 的一致上界。将距离 $s$ 在固定球内光滑化，对 $R+\epsilon s$ 取极小并在割迹处用距离上支撑。该点有 $\Delta_f R\ge-C_0\epsilon$，又有 $\Delta_f R=-2|\mathrm{Ric}|^2\le-2R^2/n$，故下确界为零。若 $f$ 有临界点，则由连通性值域恰为 $(0,C]$。这没有给出一致衰减。`)+
 `<p><a href="https://arxiv.org/pdf/0909.0716#page=2">S. Zhang, Thms. 0.4–0.5</a></p>`+
 `<h3>${tr('Rotational expanders','旋转对称膨胀子')}</h3>`+
 p(t`Atlas derivation. For $g=ds^2+a^2g_{\rm rd}$ put $U=-a''/a$, $V=(1-(a')^2)/a^2$, $h=a'/a$. From $R'=2(n-1)Uf'$ one gets $U'=f'U-(n-2)h(U-V)$ and $V'=2h(U-V)$. At a first zero of $a'$ the tangential soliton equation would give $U=-1/2-(n-2)V<0$, impossible. Thus $h>0$. Both signs are preserved from the common tip value. Zero initial curvature gives the flat solution, since the upper derivative of $\max(|U|,|V|)$ is at most $|f'|\max(|U|,|V|)$. As $a'(0)=1$ and $a'(\infty)=c$, the sign is that of $1-c$. At any zero of $f'$, including the tip, the strict bound $R>-n/2$ and the trace equation imply $f''<0$. Hence $f'<0$ away from the tip and $R$ varies monotonically to zero.`,
 t`图谱推导。设 $g=ds^2+a^2g_{\rm rd}$，令 $U=-a''/a$、$V=(1-(a')^2)/a^2$、$h=a'/a$。由 $R'=2(n-1)Uf'$ 得 $U'=f'U-(n-2)h(U-V)$，$V'=2h(U-V)$。若 $a'$ 首次为零，切向方程给出 $U=-1/2-(n-2)V<0$，矛盾。因此 $h>0$。二者从尖点的共同初值起保持同号。若初值为零，由 $\max(|U|,|V|)$ 的上导数至多为 $|f'|\max(|U|,|V|)$ 可知平坦。因 $a'(0)=1$、$a'(\infty)=c$，符号与 $1-c$ 相同。非平坦锥型分支上，在 $f'$ 的任一零点（包括尖点），由 $R>-n/2$ 与迹方程有 $f''<0$，故尖点外 $f'<0$ 且 $R$ 单调趋零。`)+
 `<h2 id="field-limits">${tr('Limits at infinity','无穷远极限')}</h2>`+
 p(t`A spatial tangent cone uses a fixed time slice and distances divided by $r_i\to\infty$. To take a backward tangent flow at infinity of an ancient flow based at $(p,t_0)$, send $T_i\to\infty$ in the following metric flow pairs on compact time intervals in $t<0$.`,
 t`空间无穷远切锥固定一个时间切片，把距离除以 $r_i\to\infty$。古老流在 $(p,t_0)$ 的无穷远切流则取 $T_i\to\infty$，在 $t<0$ 的紧时间区间上考察下列度量流对。`)+
 eq(t`g_i(t)=T_i^{-1}g(t_0+T_i t),\qquad \nu^i_t=\nu_{p,t_0;\,t_0+T_i t}.`)+
 p(t`Bamler’s $\mathbb F$ convergence compares slice measures and the conjugate heat kernels between times in a common correspondence. A pointed spatial limit alone gives no such conclusion. For instance the Bryant soliton has a ray as its spatial cone and a shrinking round cylinder as its backward tangent flow. For expanders the initial cone at $t\downarrow0$ belongs to the forward problem. A particular rescaled sequence, uniqueness across sequences and collapse are separate questions.`,
 t`Bamler 的 $\mathbb F$ 收敛在共同对应空间内比较切片测度及不同时刻之间的共轭热核。仅有带点空间极限无法得出这一结论。例如 Bryant 孤立子的空间切锥是射线，无穷远切流是圆收缩柱面。膨胀子在 $t\downarrow0$ 的初始锥属于正向问题。特定序列的极限、不同序列间的唯一性及塌缩性应分别判断。`)+
 p(t`For a smooth shrinker with bounded curvature on compact time intervals, compare the conjugate kernel from a fixed point at time $-1$ with the normalized soliton measures. Their initial $W_1$ distance is finite and cannot increase backwards. Scaling distances by $T^{-1/2}$ makes the difference vanish. The identity correspondence compares both heat kernels on the same flow. Self-similarity identifies the rescaled soliton pairs, and the time shift $1/T$ disappears on negative compact intervals. This gives the measured limit in the shrinker entries.`,
 t`光滑收缩流在各紧时间区间上曲率有界时，将 $-1$ 时刻某点出发的共轭热核与归一化孤立子测度比较。起始 $W_1$ 距离有限，向过去不增。距离乘 $T^{-1/2}$ 后差异趋零。同一条流上可用恒等对应比较各点的转移热核。自相似性将缩放后的孤立子流对等距识别，时间平移 $1/T$ 在负时间紧区间上消失。这给出收缩子各条目所用的带测度极限。`)+
 p(t`When Assumption B of Chan–Ma–Zhang holds, smooth convergence about reduced-distance centers identifies the corresponding $\mathbb F$-limit on the indicated intervals. For a noncollapsed $\mathbb F$-limit metric soliton, the regular part is a shrinking soliton. The scalar lower bound in their study of these limits requires the non-Ricci-flat case. These results do not classify collapsed limits.`,t`满足 Chan–Ma–Zhang 的假设 B 时，约化距离中心附近的光滑收敛能识别相应时间区间的 $\mathbb F$ 极限。非塌缩 $\mathbb F$ 极限度量孤立子的正则部分满足收缩子方程。他们给出的标量曲率正下界要求非 Ricci 平坦。这些结论不涵盖塌缩极限的分类。`)+
 `<h3>${tr('Static Ricci-flat limits','静止 Ricci 平坦流的极限')}</h3>`+
 p(t`Atlas deduction for the listed conical and circle-fibred Ricci-flat ends. Scale volume by a constant to give the unit ball mass one. Smooth conical asymptotics give pointed measured convergence to the cone. For the two ends with circle fibres of asymptotically constant length over Euclidean three-space, integration over the fibres instead gives the three-dimensional Euclidean measure up to normalization. The compact core has vanishing normalized mass.`,t`图谱推导，适用于所列圆锥端及圆纤维端的 Ricci 平坦度量。将体积归一化使单位球质量为一。光滑渐近锥给出到相应锥的带点测度收敛。对三维欧氏底上圆纤维渐近等长的两个模型，沿纤维积分得三维欧氏测度的常数倍。紧核心归一化后的质量趋零。`)+
 p(t`In a common pointed measured realization, heat kernels converge for convergent starting points and positive times by Ambrosio–Honda–Tewodrose. Gaussian tails give uniform integrability of distances. Thus the kernel measures converge in $W_1$ locally uniformly in the starting point and time lag on compact intervals, including zero by the $O(\sqrt t)$ moment bound. Couple the basepoint heat measures optimally on each slice. Restrict to large balls and close pairs, using the same tail bound and Markov’s inequality on the complement. The mean $W_1$ cost for the transition kernels then tends to zero uniformly, giving Bamler’s criterion. Constant rescaling of the reference volume does not change the heat probabilities.`,t`在共同的带点测度收敛实现中，Ambrosio–Honda–Tewodrose 的定理给出收敛起点与正时间下的热核收敛。高斯尾估计保证距离一致可积，从而热核测度按 $W_1$ 局部一致收敛。时间差趋零时用 $O(\sqrt t)$ 的矩估计。每个切片上最优耦合基点热核测度。先限制在大球中的近点对，补集用同一尾估计及 Markov 不等式控制，即得转移热核的平均 $W_1$ 代价一致趋零，满足 Bamler 判据。参考体积的常数缩放不改变热核概率。`)+
 `<p><a href="https://arxiv.org/pdf/1701.03906#page=10">Ambrosio–Honda–Tewodrose, Thm. 3.3</a></p>`+
 `<p><a href="${bam.url}">Bamler, sections 5–7</a> · <a href="${cmz.url}">Chan–Ma–Zhang, Thm. 1.1</a> · <a href="https://arxiv.org/pdf/2401.03387">On noncollapsed 𝔽-limit metric solitons</a></p>`;
}
const byId=new Map(window.ATLAS_FACTS.map(r=>[r.id,r]));
for(const d of window.ATLAS_DATA)enhance(d,byId.get(d.id));
window.Curvature={curvKeys,decayKeys,flowKeys,signKeys,signNames,signValue,scales,extraTerms,notes,cigar};
})();
