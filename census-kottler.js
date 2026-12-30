/* Riemannian signature only. Kottler mass coefficient mu equals twice
   the mass in Chrusciel–Delay–Klinger. These are Einstein solitons. */
(()=>{
'use strict';
const KottlerRows=window.KottlerRows=[];
const t=String.raw,eq=x=>[x,x,[]];
const cdk={label:'P. T. Chruściel, E. Delay & P. Klinger · On non-degeneracy of Riemannian Schwarzschild–anti de Sitter metrics · Theorem A and §2',url:'https://arxiv.org/pdf/1710.07597#page=3'};
const tang={label:'F. R. Tangherlini · Schwarzschild field in n dimensions and the dimensionality of space problem (1963) · spherical model',url:'https://doi.org/10.1007/BF02784569'};
const flat='tangherlini-steady',pos='kottler-positive',neg='kottler-hyperbolic',cusp='kottler-extremal';
for(const [id,slug,name,summary] of [
 ['STK01',flat,['Euclidean Schwarzschild–Tangherlini metrics','欧氏 Schwarzschild–Tangherlini 度量'],
  [t`The round sphere gives the higher-dimensional Euclidean Schwarzschild metric. The same calculation allows any connected closed positive Einstein link $N^d$, $d\ge3$. The circle closes smoothly over $N$ and stays bounded at infinity.`,
  t`取圆球面即得到高维欧氏 Schwarzschild 度量。同一计算允许任意连通闭正 Einstein 截面 $N^d$，$d\ge3$。圆周在 $N$ 上光滑塌缩，长度在无穷远处保持有界。`]],
 ['EXK01',pos,['Schwarzschild–AdS with positive Einstein cross section','正 Einstein 截面的 Schwarzschild–AdS 度量'],
  [t`Use a connected closed positive Einstein $N^d$. For a fixed link and conformal boundary circle shorter than the critical length, two radii give distinct fillings. The round link gives the spherical Kottler family.`,
  t`取连通闭正 Einstein 流形 $N^d$。固定截面后，当边界圆周长度小于临界值时，两个不同半径给出不同填充。圆球面给出球面型 Kottler 族。`]],
 ['EXK02',neg,['Kottler metrics with hyperbolic cross section','双曲截面的 Kottler 度量'],
  [t`Take a connected closed hyperbolic $N^d$ of curvature $-1$. Negative, zero and positive mass occur. The zero mass metric has constant sectional curvature.`,
  t`取截面曲率为 $-1$ 的连通闭双曲流形 $N^d$。质量可为负、零或正。质量为零时全空间截面曲率为常数。`]],
 ['EXK03',cusp,['Extremal Kottler metrics with a cusp','带尖点的极端 Kottler 度量'],
  [t`For a connected closed hyperbolic $N^d$ take the double root. The inner end is at infinite distance and has finite volume. Every positive circle period gives a complete Einstein expander.`,
  t`取连通闭双曲流形 $N^d$ 和重数为二的根。内端距离无穷而体积有限。任意正的圆周周期均给出完备 Einstein 膨胀子。`]]
]){
 const rf=slug===flat,hyper=slug===neg||slug===cusp,ext=slug===cusp,type=rf?'steady':'expanding';
 const space=ext?t`\mathbb R\times S^1\times N^d`:t`\mathbb R^2\times N^d`;
 const params=rf?t`$k=1,\ \beta=b=0$`:t`$\beta=1/[2(d+1)]$, $b=\beta r_0^2$, `+(hyper?(ext?t`$k=-1,\ b=(d-1)/(d+1)$`:t`$k=-1,\ b>(d-1)/(d+1)$`):t`$k=1,\ b>0$`);
 const per=ext?t`$r>r_0$`:t`$r\ge r_0$, $\Delta\tau=4\pi r_0/[(d-1)k+(d+1)b]$`;
 const data=t`$r_0>0$, $\mathrm{Ric}_h=(d-1)kh$, $\mu=r_0^{d-1}(k+b)$`;
 const metric=[params+'. '+data+'. '+per+'. The potential is constant.',params+'。'+data+'。'+per+'。势函数为常数。'];
 ATLAS_DATA.push({id,slug,type,group:type,family:rf?'ricciflat':'cohom',name,space,spaceTex:space,
  authors:rf?'F. R. Tangherlini (round case)':'Kottler · Birmingham',year:rf?'1963':'1918 / 1998',recordedBy:'Wen-Qi Li',
  formula:t`g=V^{-1}dr^2+Vd\tau^2+r^2h,\qquad V=k+\beta r^2-\mu r^{1-d}`,
  summary,metric,dim:rf?'d+2, d≥3':'d+2, d≥2',fits:rf?'5+':'4+',compact:false,gradient:true,kahler:null,
  symmetry:'S¹ × Isom(N,h)',refs:[],keywords:'Einstein bolt Schwarzschild Tangherlini Kottler Birmingham horizon anti de Sitter Riemannian AdS',
  related:rf?['euclidean-schwarzschild',pos]:[pos,neg,cusp,'toral-ads'].filter(s=>s!==slug)});
 const ric=rf?'flat':'negative',sign=ext?'negative':hyper?'other':'mixed';
 const fields={range:eq(rf?'$R=0$':'$R=-(d+2)/2$'),ricci:eq(rf?t`$\mathrm{Ric}=0$`:t`$\mathrm{Ric}=-g/2$`),
 pic:rf?[t`Take the radial and circle vectors followed by two orthonormal link vectors. All four mixed sections equal $B<0$ and $R_{1234}=0$, giving isotropic curvature $4B<0$.`,t`依次取径向、圆周方向和截面内两个正交单位向量。四个混合截面均为 $B<0$，且 $R_{1234}=0$，故迷向曲率为 $4B<0$。`,[]]:
 [t`The average isotropic curvature is $4R/[(d+2)(d+1)]<0$.`,t`平均迷向曲率 $4R/[(d+2)(d+1)]<0$。`,[]]};
 ATLAS_FACTS.push({id,ric,end:'other',mode:rf?'unstable':ext?'linear':'partial',fields,sources:rf?[tang,cdk]:[cdk],
 signs:{scalar:ric,sectional:sign,operator:sign,precision:'exact',pic:'fails',pic1:'fails',pic2:'fails'}});
 const omega=t`$D=d(d-1)/2$, $w=\mu r^{-d-1}$`;
 const abc=t`$A=-V''/2=-\beta+D w$, $B=-V'/(2r)=-\beta-(d-1)w/2$, $C_\theta=(\theta-V)/r^2=-\beta+(\theta-k)/r^2+w$`;
 const ends=t`$A_0=-\beta+D(k+b)/r_0^2$, $B_0=-[(d-1)k+(d+1)b]/(2r_0^2)$`;
 const E=t`$E=\{A_0,B_0\}\cup r_0^{-2}\{K_h(\sigma)\}$`;
 const extrema=ext?t`$K\in(-1/2,0)$`:hyper?t`$K\in[\min(A_0,B_0),\max(A_0,B_0)]$`:t`$K\in[\min E,\max E]$`;
 fields.sectional=[extrema+(hyper?' The two endpoints are the radial-circle and mixed limits at the inner end.':' Here E consists of the curvatures of the three blocks at the central submanifold, as specified below.'),
 extrema+(hyper?'。两端点为内端的径向圆周块和混合块的曲率值或极限。':'。集合 E 由中心子流形处三个曲率块的取值组成，见下文。'),[]];
 fields.operator=[t`Three blocks, on the radial-circle plane, the mixed bivectors and the bivectors tangent to $N$. On a space form these give the same extrema as sectional curvature.`,t`算子分为径向圆周平面、混合二向量及 $N$ 的切二向量三块。对常曲率截面，算子的极值与截面曲率极值相同。`,[]];
 fields.volume=rf?[t`$\operatorname{Vol} B_s\sim \Delta\tau\operatorname{Vol}_h(N)s^{d+1}/(d+1)$ since $s/r\to1$ and $dV=r^d dr\,d\tau\,dV_h$. The spatial blow-down is the cone over $N$ with the circle collapsed.`,t`由 $s/r\to1$ 和 $dV=r^d dr\,d\tau\,dV_h$，有 $\operatorname{Vol} B_s\sim \Delta\tau\operatorname{Vol}_h(N)s^{d+1}/(d+1)$。空间吹降为 $N$ 上的锥，圆周塌缩。`,[]]:
 [t`The volume growth entropy is $(d+1)\sqrt\beta$ since $s=\beta^{-1/2}\log r+O(1)$ at the outer end and $dV=r^d dr\,d\tau\,dV_h$.`,t`外端 $s=\beta^{-1/2}\log r+O(1)$，体积元为 $r^d dr\,d\tau\,dV_h$，故体积增长熵为 $(d+1)\sqrt\beta$。`,[]];
 if(rf||slug===pos){
  const bound=t`$b<(d-1)(d+3)/[(d+1)(d+5)]$`;
  const trial=t`$u=r^{-d-2}$, $H=u\,\operatorname{diag}(1,1,-2/d,\ldots,-2/d)$`;
  const energy=t`$Q=\int(|\nabla H|^2-2\langle\mathring R H,H\rangle)$`;
  const test=t`$\dfrac{Q}{C}=\dfrac{1}{d+2}\left(\dfrac{1-d}{d+5}+\dfrac{(d+1)b}{d+3}\right)$`;
  const cn=t`$C=2(d+2)^2\Delta\tau\operatorname{Vol}_h(N)/(d\,r_0^{d+5})$`;
  const grad=t`$|\nabla H|^2=2(d+2)^2(d+3)Vu^2/(dr^2)$`;
  const rm=t`$\langle\mathring R H,H\rangle=-(d+1)\beta |H|^2-2(d+2)^2Bu^2/d$`;
  fields.stability=[(rf?'Linearly unstable. ':'A sufficient condition for linear instability is '+bound+'. ')+t`Atlas test in the unweighted tensor space. Take `+trial+t` in an adapted orthonormal frame. This smooth tensor is trace free and divergence free by $u'+(d+2)u/r=0$. The warped connection gives `+grad+' and '+rm+'. Integrating '+energy+' yields '+test+' with '+cn+'. Cutoffs converge in the full form norm. The trial tensor itself lies in the transverse traceless space.',
   (rf?'线性不稳定。':'线性不稳定的充分条件为 '+bound+'。')+t`本站在无权张量空间中取适配正交单位标架，令 `+trial+t`。该光滑张量无迹，且由 $u'+(d+2)u/r=0$ 知其散度为零。翘曲联络给出 `+grad+' 和 '+rm+'。对 '+energy+' 积分得到 '+test+'，其中 '+cn+'。截断在全空间二次型范数下收敛，试验张量本身属于无迹无散空间。',[]];
  fields.fullIndex=rf?eq(t`$\operatorname{ind}_{L^2}(-\Delta-2\mathring R)\ge1$`):[t`At least one negative direction for `+bound+'. No converse follows from this test.',t`当 `+bound+' 时至少有一个负方向，此检验不给出逆命题。',[]];
 }else{
  const q=t`$Q(H)=\tfrac12\|d^\nabla H\|^2+\|\delta H\|^2-\int\sum_{i<j}K_{ij}(u_i+u_j)^2$`;
  const cond=ext?'':t`$A_0\le0$`;
  fields.stability=[(ext?'Linear stability with trivial square-integrable kernel. No spectral gap is inferred at the cusp. ':'Strict linear stability if '+cond+'. ')+t`Atlas calculation. For the form of $-\Delta-2\mathring R$, integrating by parts on compactly supported tensors on an Einstein manifold gives `+q+t` in an eigenframe with eigenvalues $u_i$. The first norm sums over ordered indices. All sections are strictly negative away from the inner end under this hypothesis, so the closed form has trivial kernel.`+(ext?'':t` Outside a compact set $K\le-\beta/2$, so $\sum_{i<j}(u_i+u_j)^2\ge d|H|^2$ gives a positive essential gap by localization.`),
  (ext?'线性稳定，平方可积核为零。此处不由尖点估计断言谱隙。':'当 '+cond+' 时严格线性稳定。')+t`本站计算。对 Einstein 流形上紧支撑张量分部积分，在特征值为 $u_i$ 的标架下，$-\Delta-2\mathring R$ 的二次型为 `+q+'，第一项按有序指标求和。在此条件下内端以外所有截面曲率均严格负，故闭二次型的核为零。'+(ext?'':t`紧集外 $K\le-\beta/2$，由 $\sum_{i<j}(u_i+u_j)^2\ge d|H|^2$ 和局部化知本质谱下界严格为正。`),[]];
  fields.fullIndex=ext?eq('$0$'):['Zero for '+cond+'.',cond+' 时为零。',[]];
  fields.fullNullity=fields.fullIndex.slice();
 }
 if(!rf&&!ext)fields.nullity=[t`In dimension four, the TT gauge-fixed linearized Einstein operator has trivial $L^2$ kernel `+(hyper?'for every simple root.':'away from the critical spherical radius $b=1/3$ for the round sphere.')+' This statement uses Theorem A.',
 t`四维时，由定理 A，TT 规范下线性化 Einstein 算子的 $L^2$ 核`+(hyper?'在所有单根情形均为零。':'对于圆二球截面，在临界半径 $b=1/3$ 以外为零。'),[1]];
 KottlerRows.push(()=>AtlasODE.add(slug,(put)=>{
  put('odeSource',rf?'The round model is the Riemannian continuation of Tangherlini’s spherical solution. The calculation below uses only the Einstein condition on the link.':ext?'Section 2 gives the Kottler metric for simple roots. The double-root completion below is derived here directly.':'Section 2 gives the Riemannian Kottler metric and the period at a simple root. Our mass coefficient is twice the parameter used there.',
  rf?'圆球面模型是 Tangherlini 球对称解的黎曼形式。下列计算对截面只要求 Einstein 条件。':ext?'文献第 2 节给出单根的 Kottler 度量，以下直接验证双根完备化。':'文献第 2 节给出黎曼 Kottler 度量及单根处的光滑周期。这里的质量系数是该文参数的两倍。',[1]);
  const sys=t`$dr/ds=\sqrt V,\quad d^2r/ds^2=V'(r)/2$`;
  put('odeSystem',sys+t`. Use outward distance $s$ and primes on $V$ for derivatives in $r$. Since $r^dV'=2\beta r^{d+1}+(d-1)\mu$ is positive for $r>r_0$, there is no further root.`,sys+t`。取外向弧长 $s$，$V$ 上撇号表示对 $r$ 求导。因 $r>r_0$ 时 $r^dV'=2\beta r^{d+1}+(d-1)\mu>0$，外侧无其他根。`);
  put('odeOperator',omega+'. '+abc+t`. Multiplicities are $1,2d$ and the multiplicities of the intrinsic eigenvalues $\theta$ of $\mathcal R_h$. Use the circle scale $\sqrt V$ and link scale $r$ in the doubly warped curvature formula.`,
   omega+'。'+abc+t`。重数依次为 $1,2d$ 及 $\mathcal R_h$ 内蕴特征值 $\theta$ 的重数。双重翘曲公式中圆方向和截面的尺度分别为 $\sqrt V,r$。`);
  const trace=t`$A+dB=2B+(d-1)(k-V)/r^2=-(d+1)\beta$`;
  put('odeRicci',trace+'. These are the two block traces giving the Ricci eigenvalues.',trace+'。这两个分块迹给出所有 Ricci 特征值。');
  put('odePlanes',t`The projection of a simple bivector to $\Lambda^2TN$ remains simple or vanishes. Thus the sectional extrema at a point are the outermost of $A,B,C_\theta$, now with $\theta=K_h(\sigma)$. Each is realized by a plane in the indicated block.`,
   t`简单二向量向 $\Lambda^2TN$ 的投影仍简单或为零。因此逐点截面曲率的极值为 $A,B,C_\theta$ 中的最外端，这里 $\theta=K_h(\sigma)$。每个候选值均有相应块内的平面实现。`);
  put('odeBounds',ends+'. '+E+'. '+extrema+(ext?'. Both endpoints are excluded. The curvature operator has the same infimum and supremum.':'. Both extremes occur at the central submanifold. Replace the intrinsic sections by the intrinsic operator spectrum in E to obtain the two extreme operator eigenvalues.'),
   ends+'。'+E+'。'+extrema+(ext?'。两端都不能取到。曲率算子谱具有相同上下确界。':'。两个极值都在中心子流形达到。将 E 中内蕴截面改为内蕴算子谱即得算子谱的两端。'));
  const proof=t`$C_\theta(r)=\frac{r_0^2}{r^2} C_\theta(r_0)+\frac{2}{r^2}\int_{r_0}^r t B(t)\,dt$`;
  put('odeProof',t`$A,B$ run monotonically from $A_0,B_0$ to $-\beta$, which lies between them. The identity $(r^2 C_\theta)'=2rB$ gives `+proof+t`. The right side is a convex average. The sectional image is an interval by connectedness.`+(hyper?t` Here $C_\theta(r_0)=-1/r_0^2$ lies between $A_0,B_0$ since $D\ge1$.`:''),
   t`$A,B$ 从 $A_0,B_0$ 单调趋于二者之间的 $-\beta$。由 $(r^2 C_\theta)'=2rB$ 得 `+proof+'。右端为凸平均。连通性保证截面曲率取值为区间。'+(hyper?t` 此处 $D\ge1$，故 $C_\theta(r_0)=-1/r_0^2$ 介于 $A_0,B_0$ 之间。`:''));
  if(slug===neg)put('odeSigns',t`$B_0<0$. For $d=2$ all sections are negative. For $d>2$ the sign of the supremum is the sign of $(D-1)b-D$. At equality zero is attained on the central radial-circle plane.`,t`$B_0<0$。$d=2$ 时截面曲率全负。$d>2$ 时，上确界的符号即 $(D-1)b-D$ 的符号，等号时中心的径向圆周平面取零。`);
  if(slug===pos)put('odeThreshold',t`With boundary representative $\beta d\tau^2+h$, the circle length $\sqrt\beta\Delta\tau$ is maximal at $b=(d-1)/(d+1)$, with value $2\pi/\sqrt{d^2-1}$. Differentiating the period shows strict increase then strict decrease.`,t`取边界代表 $\beta d\tau^2+h$。周期公式求导表明圆周长 $\sqrt\beta\Delta\tau$ 先严格增后严格减，在 $b=(d-1)/(d+1)$ 取最大值 $2\pi/\sqrt{d^2-1}$。`);
  const tip=ext?t`$V=(r-r_0)^2/2+O((r-r_0)^3)$, $r-r_0\sim c e^{s/\sqrt2}$ as $s\to-\infty$`:t`$r=r_0+V'(r_0)s^2/4+O(s^4)$, $\sqrt V=V'(r_0)s/2+O(s^3)$`;
  put('odeTip',tip+(ext?'. The inner end is complete with exponentially shrinking circle.':'. The chosen period removes the conical singularity. The radial equation gives even and odd smooth extensions respectively.'),tip.replace(' as ', '，')+(ext?'。内端完备，圆周指数收缩。':'。所取周期消除锥奇点。径向方程分别给出光滑偶延拓和奇延拓。'));
  put('odeEnd',rf?t`$A=Dw$, $B=-(d-1)w/2$, $C_\theta=(\theta-1)/r^2+w$. For a round link all components are $O(r^{-d-1})$. A nonround link has a nonzero term of order $r^{-2}$ somewhere on the link.`:
   t`$A,B=-\beta+O(r^{-d-1})$ and $C_\theta=-\beta+(\theta-k)r^{-2}+\mu r^{-d-1}$. In particular all sections converge to $-\beta$.`,
   rf?t`$A=Dw$，$B=-(d-1)w/2$，$C_\theta=(\theta-1)/r^2+w$。圆球面截面时各分量均为 $O(r^{-d-1})$，非常曲率截面时存在非零的 $r^{-2}$ 阶项。`:
   t`$A,B=-\beta+O(r^{-d-1})$，$C_\theta=-\beta+(\theta-k)r^{-2}+\mu r^{-d-1}$，所有截面曲率趋于 $-\beta$。`);
 }));
}
})();
