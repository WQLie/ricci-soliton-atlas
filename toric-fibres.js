/* Applications and fixed component geometry. Moment map for g/2, Riemannian values for g. */
(()=>{
'use strict';
const t=String.raw;
const chtx={label:'Collins, Huang, Tong & Xu · Shrinking Kähler–Ricci solitons on toric Fano fibrations · Theorem 1.2 and (1.3)',url:'https://arxiv.org/pdf/2609.24884#page=3'};
const ez={label:'Esparza & Zhang · A Matsushima theorem, uniqueness and K-polystability · Theorems 1.1–1.2 and proof of Proposition 4.2',url:'https://arxiv.org/pdf/2610.03592#page=16'};
const lz={label:'Li & Zhang · Scalar curvature bounds and tangent cones for Kähler–Ricci shrinkers · Theorems 1.1–1.2, Proposition 4.3 and Section 5',url:'https://arxiv.org/pdf/2610.05643#page=2'};
function entry(d){
 ATLAS_DATA.push({type:'shrinking',group:'open',kahler:true,gradient:true,compact:false,recordedBy:'Wen-Qi Li',
  year:'2026',status:'preprint',symmetry:'Toric',authors:'Collins–Huang–Tong–Xu (existence theorem)',spaceTex:d.space,refs:[],...d});
 ATLAS_FACTS.push({id:d.id,end:d.id==='TFB02'?'cone':'other',ric:'mixed',mode:d.id==='TFB02'?'unstable':'unlisted',sources:[chtx,ez,lz],fields:{
  rigidity:['Uniqueness at fixed scale up to biholomorphism follows from Theorem 1.2.','定理 1.2 给出固定尺度下模双全纯变换的唯一性。',[2]],
  operator:[t`Both signs occur at a point. Real $(2,0)+(0,2)$ forms lie in the kernel, so its dimension is at least $n(n-1)$.`,t`同一点有正负特征值。核包含实 $(2,0)+(0,2)$ 部分，故核维数至少为 $n(n-1)$。`,[]],
  pic:['A negative orthogonal bisectional curvature along the fixed set violates weak PIC by testing a unitary four-frame.','不动集上有负的正交双截曲率，取酉四标架即排除弱 PIC。',[]],
  range:[t`$0<R\le C_n$ by Theorem 1.1 and the strong minimum principle for a nonflat shrinker.`,t`由定理 1.1 和非平坦收缩子的强极小值原理有 $0<R\le C_n$。`,[3]]
 },signs:{scalar:'positive',sectional:'mixed',operator:'mixed',precision:'bounds',pic:'fails',pic1:'fails',pic2:'fails'}});
}
function record(slug){
 const d=ATLAS_DATA.find(x=>x.slug===slug),r=ATLAS_FACTS.find(x=>x.id===d.id);
 d.recordedBy='Wen-Qi Li';
 const brief=AtlasBriefs[slug]??={};
 function ref(s){let i=r.sources.findIndex(x=>x.url===s.url);return i<0?r.sources.push(s):i+1}
 return function put(key,en,zh,refs=[],short,append=false){
  const old=append&&r.fields[key];
  r.fields[key]=[old?old[0]+' '+en:en,old?old[1]+' '+zh:zh,[...new Set([...(old?old[2]:[]),...refs.map(ref)])]];
  if(short)brief[key]=typeof short==='string'?[short,short]:short;
 };
}
const moments=t`$Z(h)=\int e^{-h(f-n)}\,dP,\quad \Theta=e^{-n}Z(1),\quad\langle R\rangle_f=n-Z''(1)/Z(1)$.`;
function density(put,num=''){
 put('density',t`Atlas calculation. ${moments} Here $n$ is complex dimension. Angles have period $2\pi$, and the moment image for $g/2$ gives the pushforward $(4\pi)^n dP$ of $dV_g$. Use $R+|\nabla f|^2=f$ and $-\Delta_f(f-n)=f-n$. Integration by parts gives $\langle f\rangle_f=n$ and $\langle|\nabla f|^2\rangle_f=\langle(f-n)^2\rangle_f$. ${num}`,
 t`本站推导。${moments} 此处 $n$ 是复维数。角变量周期为 $2\pi$，矩坐标对应 $g/2$，故 $dV_g$ 的推前为 $(4\pi)^n dP$。用 $R+|\nabla f|^2=f$ 和 $-\Delta_f(f-n)=f-n$ 分部积分，得 $\langle f\rangle_f=n$ 及 $\langle|\nabla f|^2\rangle_f=\langle(f-n)^2\rangle_f$。${num}`,[],num||t`$\Theta=e^{-n}Z(1)$`);
}

function scalarMean(put,ruled){
 const asym=ruled?t`$\ell=d+1,\quad A/V=1+(d+1)^2(\alpha/k-1)/T+O(T^{-2})$.`:t`$\ell=q,\quad A/V=d+O(T^{-1})$.`;
 const why=ruled?[t`Integrate first in $s$. For large $T$ the upper width is $(k/\alpha)(T-n)+d+1+(c-k\beta/\alpha)t$. Its $(d+1)$st power integrated on $[-1,1]$ gives the leading two terms of $V$ up to a common factor.`,t`先对 $s$ 积分。$T$ 足够大时，上端的宽度是 $(k/\alpha)(T-n)+d+1+(c-k\beta/\alpha)t$。将其 $d+1$ 次幂在 $[-1,1]$ 上积分，即得 $V$ 的前两项，相差一个公因子。`]:[t`For large $T$ the cut removes a fixed bounded region. Integrating first in $s$ up to the affine cap gives a polynomial of degree $q$.`,t`当 $T$ 足够大时，爆破切去一个固定有界区域。先对 $s$ 积分至仿射上限，体积为 $q$ 次多项式。`];
 const law=t`$A-A'=Q=nV-TV'$.`;
 put('scalarEnd',t`Atlas calculation. For $V(T)=\operatorname{Vol}\{f<T\}$ and $A(T)=\int_{f<T}R\,dV_g$, ${asym} ${why[0]} By the divergence theorem and coarea applied to $\Delta f=n-R$ and $|\nabla f|^2=f-R$, ${law} Since $V$ is eventually polynomial of degree $\ell$ and $0<A\le C_nV$, the exponential solution is excluded. Thus $A=\sum_{j=0}^\ell Q^{(j)}$ there. This is a sublevel average only.`,
 t`本站推导。设 $V(T)=\operatorname{Vol}\{f<T\}$，$A(T)=\int_{f<T}R\,dV_g$，则 ${asym} ${why[1]} 将散度定理与余面积公式用于 $\Delta f=n-R$ 及 $|\nabla f|^2=f-R$，得 ${law} 因 $V$ 最终为 $\ell$ 次多项式且 $0<A\le C_nV$，可排除指数齐次解，此时 $A=\sum_{j=0}^\ell Q^{(j)}$。这里仅给出子水平集平均值。`,[lz],asym);
}

function horizontal(put,en,zh,short){
 put('bisectional',t`Atlas calculation. ${en} On each positive-dimensional projective factor of scale $L$, lines have area $4\pi L$ and holomorphic sectional curvature $1/L$. For a normal summand of degree $e$ against this factor the bisectional value is $e/(2L)$ and the real mixed sectional value is $e/(4L)$. The block unitary groups and fibre rotations commute with the soliton field. By the maximal compact subgroup argument on p. 16, conjugate their joint compact image into the holomorphic isometries, or pull back the metric accordingly. The fixed components are totally geodesic with invariant Fubini–Study factors. The normal Chern curvatures follow from degree and unitary symmetry, including repeated summands. Use the normal curvature equation and rotate each normal by a circle to split a bisectional value into two equal sectional values.`,
 t`本站推导。${zh} 正维射影因子尺度为 $L$ 时，直线面积为 $4\pi L$，全纯截面曲率为 $1/L$。法丛分量在此因子上的次数为 $e$ 时，切法双截曲率为 $e/(2L)$，实混合截面曲率为 $e/(4L)$。坐标块的酉群及纤维旋转均与孤立子场交换。由文献第 16 页的极大紧子群论证，可将其紧像整体共轭至全纯等距群，等价地拉回度量。不动分支全测地，各射影因子带不变的 Fubini–Study 度量。法丛的 Chern 曲率由次数与酉对称性确定，重复分量亦然。由法曲率方程和法向圆旋转，双截曲率分为相等的两个实截面曲率。`,[ez],short);
}
const metric=[t`Use the anticanonical moment image for $g/2$. Each projective slice of dimension $j$ and moment width $L$ contributes $L^j/j!$. Permutation symmetry makes the potential constant on the slice. Take expectations with respect to normalized $e^{-f}dP$.`,
 t`取 $g/2$ 的反典范矩像。维数 $j$、矩宽度 $L$ 的射影切片贡献因子 $L^j/j!$。置换对称性使势函数在切片上恒定。下式的期望取关于 $e^{-f}dP$ 的归一化测度。`];
const proj='toric-projective-lift';
entry({id:'TFB01',slug:proj,dim:'2(d+2), d≥2',fits:'8+even',
 name:['Ruled exceptional fibre over a scalar quotient','数乘商空间上的直纹例外纤维'],
 space:t`\mathbb P_{\mathbb P^d}(\mathcal O\oplus\mathcal O(-c))\times_{\mathbb P^d}\operatorname{Tot}\mathcal O(-k)`,
 summary:[t`Take $c,k\ge1,\ c+k\le d$ and projectivize lines. Contract the negative line bundle to $\mathbb C^{d+1}/\mu_k$ after forgetting the projective coordinate. The general fibre is $\mathbb P^1$. The fibre at the vertex is the whole ruled manifold. This is an atlas application of the toric theorem.`,
 t`取 $c,k\ge1,\ c+k\le d$，采用直线射影化。忘掉射影纤维坐标后，将负线丛收缩至 $\mathbb C^{d+1}/\mu_k$。一般纤维是 $\mathbb P^1$，顶点纤维是整个直纹流形。此例由本站应用环面存在定理得到。`],
 metric:[metric[0]+t` Here $n=d+2$, $s\ge0$ is the shifted noncompact moment and $-1\le t\le1$ the ruled coordinate.`,metric[1]+t` 此处 $n=d+2$，$s\ge0$ 为平移后的非紧方向矩坐标，$-1\le t\le1$ 为直纹方向坐标。`],
 formula:t`\begin{gathered}L=d+1-k+ks+ct,\quad dP=L^d\,ds\,dt/d!\\f=n+\alpha(s-1)+\beta t,\qquad \mathbb E(s,t)=(1,0)\end{gathered}`,
 keywords:'projective bundle toric Fano fibration CHTX ruled exceptional fibre 射影丛 直纹',related:['chtx-toric','fik-higher','chtx-linear-centres']});
{
 const put=record(proj);
 scalarMean(put,true);
 put('cone',t`The unique metric cone at infinity is homeomorphic to $\mathbb C^{d+1}/\mu_k$. Its metric is not specified here.`,t`唯一的无穷远度量锥同胚于 $\mathbb C^{d+1}/\mu_k$，此处未确定其度量。`,[lz]);
 put('use',t`The map is projective with connected fibres over a normal base. On the exceptional fibre $-K_X$ restricts to $2\zeta+(d+1-k-c)H$ with $\zeta=c_1(\mathcal O(1))$ nef and relatively ample over $\mathbb P^d$. Its degree on other fibres is two. This proves relative ampleness and gives the displayed width by interpolation between the two sections.`,
 t`该射影态射至正规底空间，纤维连通。例外纤维上 $-K_X$ 限制为 $2\zeta+(d+1-k-c)H$，其中 $\zeta=c_1(\mathcal O(1))$ 数值有效且相对于 $\mathbb P^d$ 丰沛。在其余纤维上次数为二。由此有相对丰沛性，两截面间线性插值给出所列宽度。`,[chtx]);
 const spec=t`$s=0,\ t=\pm1:\quad \tfrac12\ [2d],\quad(1-\alpha)/2\ [2],\quad (1\pm\beta)/2\ [2]$.`;
 const rates=t`$\alpha=1+dk\,\mathbb E(s/L)>1,\quad\beta=dc\,\mathbb E((1-t^2)/L)/\mathbb E(1-t^2)>0$.`;
 put('ricci',t`Atlas calculation. ${spec} Integrate the derivatives of $s$ and $1-t^2$ times the weighted density to get ${rates} Each translated primitive inward moment has quadratic term $r^2/4$ for $g$. Hence a slope $w$ gives a real Ricci pair $(1-w)/2$. Both sections have mixed Ricci curvature.`,
 t`本站推导。${spec} 分别对 $s$ 和 $1-t^2$ 乘权密度后求导积分得 ${rates} 关于 $g$，沿本原内向矩坐标的二次首项为 $r^2/4$，故斜率 $w$ 对应一对实 Ricci 特征值 $(1-w)/2$。两截面上均正负兼有。`,[],spec);
 const ex=t`$(d,k,c)=(2,1,1):\ (\alpha,\beta)\simeq(1.59159578,0.73547587)$. $(3,1,2):\ (\alpha,\beta)\simeq(1.71830422,1.65011205)$.`;
 put('scalar',t`$R_\pm=n-\alpha\pm\beta$ at the two critical sections. Numerical moment solutions give ${ex} The ruled normal Ricci pair on the lower section has opposite signs in these two computations.`,
 t`两临界截面上有 $R_\pm=n-\alpha\pm\beta$。矩方程的数值解为 ${ex} 在这两组数值计算中，下截面上直纹法向的 Ricci 特征值符号相反。`,[],t`$R_\pm=n-\alpha\pm\beta$`);
 const at=t`$L_\pm=d+1-k\pm c,\quad N_\pm=\mathcal O(-k)\oplus\mathcal O(\pm c)$.`;
 put('scalar',t`At each critical component, $\nabla^2 R=2\operatorname{Ric}^\sharp\nabla^2 f$. A normal slope $w$ thus gives $w(1-w)/2$. The upper section is a strict transverse local maximum. The lower section is a saddle if $\beta<1$ and a strict transverse local maximum if $\beta>1$. At $\beta=1$ the ruled pair is degenerate.`,
 t`在每个临界分支上 $\nabla^2 R=2\operatorname{Ric}^\sharp\nabla^2 f$，故法向斜率 $w$ 给出特征值 $w(1-w)/2$。上截面是横向严格局部极大值。下截面在 $\beta<1$ 时为鞍点集，$\beta>1$ 时为横向严格局部极大值，$\beta=1$ 时直纹方向退化。`,[],null,true);
 horizontal(put,at,at,t`$B_{\mathrm{base},s}=-k/(2L_\pm)$`);
 put('sectional',t`On the two sections the base holomorphic sectional value is $1/L_\pm$ and the mixed real values with the noncompact and ruled normals are $-k/(4L_\pm)$ and $\pm c/(4L_\pm)$.`,t`两截面上的底全纯截面曲率为 $1/L_\pm$，与非紧法向及直纹法向的实混合截面曲率分别为 $-k/(4L_\pm)$ 和 $\pm c/(4L_\pm)$。`);
 const vol=t`$\operatorname{Vol}\{f<T\}\sim(4\pi)^n\,2k^d(T/\alpha)^{d+1}/(d+1)!$.`;
 put('volume',vol+' Integrate the leading power of the moment width. Ball growth has order $2(d+1)$ and the asymptotic volume ratio is zero.',vol+' 积分矩宽度的最高次项即得。测地球体积增长阶为 $2(d+1)$，渐近体积比为零。',[chtx]);
 density(put,t`$(d,k,c)=(2,1,1):\quad(\Theta,\langle R\rangle_f)\simeq(0.39613110,1.86587122)$.`);
}

const vec='toric-crossed-degrees';
entry({id:'TFB02',slug:vec,dim:'2(p+q+2), p,q≥3',fits:'16+even',
 name:['Two negative summands with interchanged degrees','两条负线丛交换双次数的直和'],
 space:t`\operatorname{Tot}_{\mathbb P^p\times\mathbb P^q}(\mathcal O(-a,-b)\oplus\mathcal O(-b,-a))`,
 summary:[t`Take $a>b\ge1,\ \min(p,q)\ge a+b$. Here $n=p+q+2$. Both summands are strictly negative on both factors and their degree vectors are independent. The toric theorem applies to the contraction of the zero section.`,
 t`取 $a>b\ge1,\ \min(p,q)\ge a+b$，记 $n=p+q+2$。两个分量在两个底因子上均严格负，且双次数向量线性无关。此例由本站对零截面收缩应用环面定理得到。`],
 metric:[metric[0]+t` Set $P=p+1-a-b,\ Q=q+1-a-b$ and use the shifted fibre moments $x,y\ge0$.`,metric[1]+t` 记 $P=p+1-a-b,\ Q=q+1-a-b$，使用平移后的纤维矩坐标 $x,y\ge0$。`],
 formula:t`\begin{gathered}U=P+ax+by,\quad V=Q+bx+ay,\quad dP_{\rm mom}=\frac{U^p V^q}{p!q!}\,dx\,dy\\f=n+\alpha(x-1)+\beta(y-1),\quad\mathbb E(x,y)=(1,1)\end{gathered}`,
 keywords:'toric CHTX Fano fibration vector bundles unequal bidegree Segre Veronese 负向量丛',related:['segre-incidence-shrinker','chtx-split-vectors','dw-product-vectors']});
{
 const put=record(vec);
 const cd={label:'Conlon & Deruelle · Uniqueness of shrinking Kähler–Ricci solitons on resolutions of Kähler cones · Theorem A',url:'https://arxiv.org/abs/2607.26054'};
 const he={label:'Fei He · Topology of gradient Ricci shrinkers via weighted L² cohomology · Theorem 1.4',url:'https://arxiv.org/pdf/2605.04476#page=4'};
 const no={label:'Naff & Ozuch · Linear stability and instability of Kähler Ricci solitons · Proposition 12 and proof',url:'https://arxiv.org/pdf/2511.15885#page=8'};
 put('infinity',t`Atlas deduction. Both summands have negative curvature for the product Fubini–Study metrics. Thus $\mathcal O_{\mathbb P(E)}(1)$ for the bundle $E$ of the entry is positive. The punctured contraction is the complement of the zero section in $\mathcal O_{\mathbb P(E)}(-1)$, whose squared norm is a Kähler cone potential with smooth compact link. Conlon–Deruelle therefore gives a smooth asymptotically conical end. This argument does not prescribe its limiting cone metric.`,
 t`本站推论。两条直和项在乘积 Fubini–Study 度量下曲率均负，故对本条向量丛 $E$，$\mathcal O_{\mathbb P(E)}(1)$ 为正线丛。去掉顶点的收缩像即 $\mathcal O_{\mathbb P(E)}(-1)$ 去掉零截面，其模平方给出截面光滑紧致的 Kähler 锥势。故由 Conlon–Deruelle 得光滑渐近锥端。此处并未指定其极限锥度量。`,[cd]);
 put('scalarEnd',t`$|\mathrm{Rm}|=O(r^{-2})$ and $R=O(r^{-2})$ for distance $r$ from a fixed point.`,t`以到定点的距离为 $r$，有 $|\mathrm{Rm}|=O(r^{-2})$，$R=O(r^{-2})$。`,[cd]);
 put('range',t`$R(X)=(0,R_{\max}]$, with $n-\alpha-\beta\le R_{\max}\le C_n$. Strict positivity and conical decay give attainment. The zero section gives the lower bound on the maximum.`,t`$R(X)=(0,R_{\max}]$，其中 $n-\alpha-\beta\le R_{\max}\le C_n$。由严格正性与锥端衰减可知最大值能取到。零截面给出最大值的下界。`,[cd,lz]);
 ATLAS_FACTS.find(r=>r.id==='TFB02').signs.precision='partial';
 put('stability',t`Atlas deduction. The weighted harmonic two-forms represent $H^2(X;\mathbb R)$ by He, since conical decay implies bounded curvature. The bundle retracts onto the base, so the two projective lines detect these classes. The weighted Hodge Laplacian preserves type because the gradient is real holomorphic. The $(2,0)+(0,2)$ part integrates to zero on both lines and hence vanishes. Thus there are two real weighted harmonic $(1,1)$ directions. Naff–Ozuch gives linear instability.`,
 t`本站推论。由锥端衰减知全曲率有界，可用 He 的定理将加权调和二形式与 $H^2(X;\mathbb R)$ 对应。总空间形变收缩到底空间，两类射影直线可检测全部上同调类。势函数梯度实全纯，故加权 Hodge 算子保型别。$(2,0)+(0,2)$ 分量在两类直线上的积分均为零，因而恒为零。故有两个实加权调和 $(1,1)$ 方向，由 Naff–Ozuch 判据得线性不稳定。`,[cd,he,no]);
 put('index',t`$\operatorname{ind}\ge1$. Choose a nonzero weighted harmonic $(1,1)$ form perpendicular to the Ricci form. The Weitzenböck formula with cutoffs gives weighted $H^1$ since both curvature and $\nabla^2 f$ are bounded. The corresponding tensor is weighted divergence free with $L_f$ eigenvalue $1$.`,
 t`$\operatorname{ind}\ge1$。取垂直于 Ricci 形式的非零加权调和 $(1,1)$ 形式。因全曲率和 $\nabla^2 f$ 有界，带截断的 Weitzenböck 公式给出加权 $H^1$ 估计。对应张量加权无散，$L_f$ 特征值为 $1$。`,[he,no],t`$\operatorname{ind}\ge1$`);
 put('use',t`The two Segre–Veronese maps embed the summands as tautological lines in separate vector spaces. Project their joint incidence space to the two vector coordinates. This is projective and contracts precisely the zero section, since either nonzero coordinate recovers the base. Take the normalization of the affine image. The pullback $-K_X=\mathcal O(P,Q)$ is relatively ample since $P,Q>0$.`,
 t`用两组 Segre–Veronese 映射把两个分量实现为不同向量空间中的重言线丛。其联合关联空间到两组向量坐标的投影是射影态射，任一非零坐标都能恢复底点，故恰收缩零截面。以仿射像的正规化为底。因 $P,Q>0$，由底流形拉回的 $-K_X=\mathcal O(P,Q)$ 相对丰沛。`,[chtx]);
 const sp=t`$\tfrac12\ [2p+2q],\quad \tfrac{1-\alpha}2\ [2],\quad \tfrac{1-\beta}2\ [2]$.`;
 const rt=t`$\alpha=1+\mathbb E[x(pa/U+qb/V)]>1,\quad\beta=1+\mathbb E[y(pb/U+qa/V)]>1$.`;
 put('ricci',t`Atlas calculation at the zero section. ${sp} Integrating the derivatives of $x$ and $y$ times the density in their own variables gives ${rt} The normal Hessian pairs are $\alpha/2,\beta/2$ by the primitive circle actions. If $p=q$ then $\alpha=\beta$ by exchange symmetry.`,
 t`本站推导。零截面上的谱为 ${sp} 分别对 $x,y$ 乘权密度求导积分得 ${rt} 由本原圆作用，法向 Hessian 两对特征值为 $\alpha/2,\beta/2$。若 $p=q$，由交换对称性有 $\alpha=\beta$。`,[],sp);
 const sc=t`$R_0=n-\alpha-\beta$. $(p,q,a,b)=(3,3,2,1):\ \alpha=\beta\simeq3.14502558,\quad R_0\simeq1.70994883$.`;
 put('scalar',t`${sc} This is a strict transverse local maximum. At a critical point $\nabla^2 R=2\mathrm{Ric}^{\sharp}\nabla^2 f$, negative on the normals.`,
 t`${sc} 此为横向严格局部极大值，因为临界点上 $\nabla^2 R=2\mathrm{Ric}^{\sharp}\nabla^2 f$ 在法方向负定。`,[],t`$R_0=n-\alpha-\beta$`);
 const bp=t`$(L_1,L_2)=(P,Q),\quad(e_{ij})=\begin{pmatrix}-a&-b\\-b&-a\end{pmatrix}$.`;
 horizontal(put,bp,bp,t`$B_{ij}=e_{ij}/(2L_i)<0$`);
 put('sectional',t`At the zero section the horizontal holomorphic values are $1/P,1/Q$, the horizontal cross values are zero and the four base–normal values are $e_{ij}/(4L_i)$.`,t`零截面上两底因子内全纯截面曲率为 $1/P,1/Q$，两因子之间为零，四种底法混合截面曲率为 $e_{ij}/(4L_i)$。`);
 const vol=t`$\operatorname{AVR}=\int_{\mathbb R_+^2}e^{-\alpha x-\beta y}(ax+by)^p(bx+ay)^q\,dx\,dy/(p!q!)$.`;
 put('volume',t`Atlas calculation. ${vol} Keep the highest degree in $dP_{\rm mom}$ and use $f\sim r^2/4$. Integrating the homogeneous density over a unit sublevel gives its Laplace integral divided by $n!$. For $(3,3,2,1)$ this gives $\operatorname{AVR}\simeq0.14929277$.`,
 t`本站推导。${vol} 取 $dP_{\rm mom}$ 最高次项，结合 $f\sim r^2/4$。齐次密度在单位次水平集上的积分等于其 Laplace 积分除以 $n!$。对 $(3,3,2,1)$ 得 $\operatorname{AVR}\simeq0.14929277$。`,[chtx]);
 density(put,t`$dP=dP_{\rm mom}$. $(p,q,a,b)=(3,3,2,1):\ (\Theta,\langle R\rangle_f)\simeq(0.16211619,0.19190825)$.`);
}

const blowups={
 'chtx-plane-point':[t`$(d,a,q,k)=(2,0,1,0)$`,t`$(\alpha,\beta)\simeq(0.78581453,1.33984551)$.`,t`$(R_A,R_B,R_C)\simeq(2.44596902,1.66015449,2.76821645)$.`,t`$(\Theta,\langle R\rangle_f)\simeq(0.44189738,1.94531561)$.`],
 'chtx-linear-centres':[t`$k=0$`,t`$(d,a,q)=(2,1,2):\ (\alpha,\beta)\simeq(0.73163082,1.50652499)$.`,t`$(d,a,q)=(2,1,2):\ (R_A,R_B,R_C)\simeq(2.45021165,1.71858083,3.26836918)$.`,t`$(d,a,q)=(2,1,2):\ (\Theta,\langle R\rangle_f)\simeq(0.36724709,2.26237034)$.`],
 'chtx-double-blowup-three':[t`$(d,a,q,k)=(2,1,1,1)$`,t`$(\alpha,\beta)\simeq(0.43849373,1.90087356)$.`,t`$(R_A,R_B,R_C)\simeq(1.53762017,1.09912644,2.56150627)$.`,t`$(\Theta,\langle R\rangle_f)\simeq(0.38710997,1.09209413)$.`],
 'chtx-double-blowup':[t`$d=m-1,\ q=1$`,'','','']
};
for(const [slug,[par,ab,vals,num]] of Object.entries(blowups)){
 const put=record(slug);
 const defs=t`$n=d+q,\ c=d-a,\ h=c+q-1,\ D=d+1-kq>h$.`;
 const domain=t`$s\ge0,\quad0\le z\le D+ks,\quad z+s\ge h$.`;
 const mass=t`$dP=\dfrac{z^{c-1}(D+ks-z)^a s^{q-1}}{(c-1)!\,a!\,(q-1)!}\,dz\,ds$. $f=n+\alpha(z-c)+\beta(s-q),\quad\mathbb E(z,s)=(c,q)$.`;
 const fixed=t`$A=(D,0),\ B=(h,0),\ C=(0,h)$.`;
 const ws=t`$A:\ (-\alpha)^{[a+1]},\,(\beta+k\alpha)^{[q]}$. $B:\ \alpha,\,(\beta-\alpha)^{[q]}$. $C:\ \beta,\,(\alpha-\beta)^{[c]}$.`;
 const claim=t`$0<\alpha<\beta,\quad\beta>1$.`;
 put('ricci',t`Atlas calculation. Take ${par} and ${defs} On the moment image for $g/2$, let $s$ sum the shifted fibre coordinates and $z$ sum the $c$ homogeneous coordinates transverse to the centre. The blowup cuts off $z+s<h$, leaving ${domain} Integrating the simplex slices yields ${mass} Expectations use normalized $e^{-f}dP$. The three critical components project to ${fixed} The normal slopes with complex multiplicities are ${ws} These are the derivatives along primitive inward edges. Each slope $w$ gives the real Ricci pair $(1-w)/2$, since the moment starts with $r^2/4$ for $g$. Tangential eigenvalues are $1/2$. Both signs occur at $A$ and $C$. ${ab}`,
 t`本站推导。取 ${par}，记 ${defs} 在 $g/2$ 的矩像上，令 $s$ 为平移后纤维坐标之和，$z$ 为横于中心的 $c$ 个齐次坐标对应的非负矩坐标之和。爆破切去 $z+s<h$，余下 ${domain} 积分单纯形切片得到 ${mass} 期望取关于 $e^{-f}dP$ 的归一化测度。三个临界分支投影至 ${fixed} 按复重数列出的法向斜率为 ${ws} 这些是沿本原内向边的导数。因矩坐标关于 $g$ 的二次首项为 $r^2/4$，各斜率 $w$ 给出一对实 Ricci 特征值 $(1-w)/2$。切向特征值为 $1/2$。在 $A,C$ 上均正负兼有。${ab}`,[chtx],['Ricci eigenvalues on three fixed components','三个不动分支的 Ricci 特征值']);
 put('scalar',t`${claim} If $\alpha\le0$, conditioning on $s$ gives $\mathbb E(z\mid s)\ge c(D+ks)/(d+1)$ by comparison with a scaled beta distribution. The lower cut makes this strict for $s<h$, contradicting $\mathbb E z=c$. If $\beta\le\alpha$, conditioning on $\ell=z+s$ gives $\mathbb E(s\mid\ell)\ge q\ell/(c+q)$, since $(D-\ell+(1+k)s)^a e^{(\alpha-\beta)s}$ increases weakly on the allowed interval. The cut is strict for $\ell>D$, again impossible. Finally, given $z$, the gamma law in $s$ of shape $q$ and rate $\beta$ is tilted by a nondecreasing factor and truncated from below, strictly for $z<h$. Thus $q>q/\beta$.`,
 t`${claim} 若 $\alpha\le0$，固定 $s$ 后与缩放的 Beta 分布比较得 $\mathbb E(z\mid s)\ge c(D+ks)/(d+1)$。当 $s<h$ 时下截使不等式严格，与 $\mathbb E z=c$ 矛盾。若 $\beta\le\alpha$，固定 $\ell=z+s$，因允许区间内 $(D-\ell+(1+k)s)^a e^{(\alpha-\beta)s}$ 非减，得 $\mathbb E(s\mid\ell)\ge q\ell/(c+q)$，且 $\ell>D$ 时严格，亦矛盾。最后固定 $z$，形状 $q$、速率 $\beta$ 的 Gamma 分布乘以非减因子并下截，当 $z<h$ 时严格，故 $q>q/\beta$。`,[],claim,true);
 const S=t`$R_B=n+(q-1)\alpha-q\beta,\quad R_A=R_B+(D-h)\alpha,\quad R_C=R_B+h(\beta-\alpha)$.`;
 put('range',t`Atlas calculation. At critical points $R=f$, so ${S} ${vals} These are fixed-component values. The least of them, $R_B$, is the global minimum of the potential.`,
 t`本站推导。在临界点上 $R=f$，故 ${S} ${vals} 以上为不动分支上的标量曲率值，其中最小者 $R_B$ 是势函数的全局最小值。`,[],vals||S,true);
 const geom=t`$A=\mathbb P^{c-1},\ L=D,\ N=\mathcal O(1)^{\oplus(a+1)}\oplus\mathcal O(-k)^{\oplus q}$. $B=\mathbb P^a\times\mathbb P^{c-1},\ L=(D-h,h),\ N=\mathcal O(1,-1)\oplus\mathcal O(-1-k,1)^{\oplus q}$. $C=\mathbb P^a\times\mathbb P^{q-1},\ L=(D+kh,h),\ N=\mathcal O(-k,-1)\oplus\mathcal O(1+k,1)^{\oplus c}$.`;
 put('range',t`At each component $\nabla^2 R=2\operatorname{Ric}^\sharp\nabla^2 f$. Its normal eigenvalues are $w(1-w)/2$ for the listed slopes $w$. Thus $A,C$ are strict transverse local maxima of $R$, since each slope there is negative or exceeds one. At $B$ there is a strict transverse local minimum if $\alpha<1$ and $\beta-\alpha<1$.`,
 t`在上述分支上 $\nabla^2 R=2\operatorname{Ric}^\sharp\nabla^2 f$，故所列斜率 $w$ 给出法向特征值 $w(1-w)/2$。在 $A,C$ 上各斜率均为负或大于一，故两者均为标量曲率的横向严格局部极大值。若 $\alpha<1$ 且 $\beta-\alpha<1$，则 $B$ 为横向严格局部极小值。`,[],null,true);
 horizontal(put,geom+' On the exceptional divisor use the tautological subline and its homomorphisms to the other normal block.',geom+' 在例外除子上用重言子线丛及从它到另一法丛块的同态丛。',t`$B_{\mathrm{tan,nor}}=e/(2L)$`);
 density(put,num);
 if(slug.startsWith('chtx-double')){
  const avr=t`$\operatorname{AVR}=k^d\beta^{-d-1}(1+k\alpha/\beta)^{-c}$.`;
  put('volume',t`Atlas calculation. ${avr} Use $f\sim r^2/4$. In the recession cone substitute $y=s-z/k$. The leading Laplace integral factors into the gamma integrals of $y^a$ and $z^{c-1}$ with rates $\beta$ and $\alpha+\beta/k$.`,
  t`本站推导。${avr} 用 $f\sim r^2/4$，在衰退锥上令 $y=s-z/k$，最高次项的 Laplace 积分分解为 $y^a$ 和 $z^{c-1}$ 的 Gamma 积分，速率分别为 $\beta$ 和 $\alpha+\beta/k$。`,[],avr,true);
 }else{
  scalarMean(put,false);
  const vol=t`$\operatorname{Vol}\{f<T\}\sim (4\pi)^n (d+1)^d(T/\beta)^q/(d!\,q!)$.`;
  put('volume',vol+' For large $s$ the compact simplex is uncut, giving the leading coefficient.',vol+' 当 $s$ 很大时紧单纯形未被截断，积分即得首项。',[],vol,true);
  const dual=t`$k=0,\ q=1:\quad(a,\alpha,\beta)\longleftrightarrow(d-a-1,\beta-\alpha,\beta)$.`;
  put('use',t`${dual} The graph of $([u:v],t)\mapsto([u:tv],t)$ gives both blowups, with centres $u=0$ and $V=0$ in the respective central fibres. Writing the target coordinates as $[U:V]$, the two descriptions are exchanged by $(z,s)\mapsto(d+1-z,s+z-c)$. This unimodular change preserves the weighted integral. For the line in $\mathbb P^2$ the exceptional surface is $\mathbb F_1$ and $-K_X=3H'-E'$.`,
  t`${dual} 映射 $([u:v],t)\mapsto([u:tv],t)$ 的图闭包给出两种爆破，中心分别是两侧中心纤维中的 $u=0$ 和 $V=0$。记目标坐标为 $[U:V]$。矩坐标变换 $(z,s)\mapsto(d+1-z,s+z-c)$ 的行列式绝对值为一，保持加权积分。在射影平面沿直线的表示中，例外曲面为 $\mathbb F_1$，$-K_X=3H'-E'$。`,[],null,true);
 }
}

{
 const put=record('chtx-split-vectors');
 const spec=t`$P=n+1-\sum d_j,\quad U=P+\sum d_j x_j,\quad dP_{\rm mom}=U^n\prod dx_j/n!$. $f=n+r+\sum\alpha_j(x_j-1)$.`;
 const speed=t`$\alpha_j=1+nd_j\mathbb E(x_j/U)>1$.`;
 put('ricci',t`Atlas calculation. ${spec} Project away the base simplex. In shifted fibre coordinates $x_j\ge0$ the normalized $e^{-f}dP_{\rm mom}$ has $\mathbb E x_j=1$. Integrate the derivative of $x_j$ times the density to get ${speed} On the zero section the tangent eigenvalue is $1/2$ with real multiplicity $2n$. Each normal contributes $(1-\alpha_j)/2$ twice, by the primitive fibre circle weight.`,
 t`本站推导。${spec} 积去底单纯形后，在平移的纤维坐标 $x_j\ge0$ 上，归一化的 $e^{-f}dP_{\rm mom}$ 满足 $\mathbb E x_j=1$。对 $x_j$ 乘密度后求导积分得 ${speed} 零截面上切向特征值为 $1/2$，实重数 $2n$。由本原纤维圆作用，每个法向贡献一对 $(1-\alpha_j)/2$。`,[chtx],t`$(1-\alpha_j)/2<0$`);
 const val=t`$R_0=n+r-\sum\alpha_j=nP\,\mathbb E(1/U)$.`;
 put('scalar',val+' This is a strict transverse local maximum because the normal Hessian of scalar curvature has pairs $\\alpha_j(1-\\alpha_j)/2$.',val+' 这是横向严格局部极大值，因为标量曲率法向 Hessian 的特征值成对为 $\\alpha_j(1-\\alpha_j)/2$。',[],val,true);
 horizontal(put,'On the zero section $L=P$ and $e_j=-d_j$.','零截面上 $L=P$ 且 $e_j=-d_j$。',t`$B_j=-d_j/(2P)$`);
}
{
 const put=record('bccd');
 const lw={label:'Li & Wang · On Kähler Ricci shrinker surfaces · Theorem 1.2',url:'https://arxiv.org/pdf/2301.09784#page=5'};
 const ccd={label:'Cifarelli, Conlon & Deruelle · On finite time Type I singularities of the Kähler–Ricci flow on compact Kähler surfaces · (2.16) and proof of Proposition 3.1, pp. 19–20',url:'https://arxiv.org/pdf/2203.04380#page=19'};
 const angle=t`$\gamma=\pi/a\simeq4.87978$`;
 const base=t`$z=|z|e^{i\theta}$`;
 const flow=t`$F=R+|\nabla f|^2,\quad \Phi_s=\exp(2s\nabla f),\quad g_s=e^{-2s}\Phi_s^*g$.`;
 const pot=t`$F_0=\lim_{s\to\infty}e^{-2s}F\circ\Phi_s=C|z|^{1/a},\quad r_0=2\sqrt{F_0}$.`;
 const target=t`$dr_0^2+r_0^2d\theta^2/(4a^2)$`;
 put('cone',t`Atlas calculation. The spatial blow-down is a flat cone of total angle ${angle} radians. This differs from the unscaled pointed limit. Write ${base} on the affine base and set ${flow} In the atlas scale $2\nabla f$ has radial weight $2a$ on the base. By Li–Zhang (4.3), (4.10), (5.1), distances for $g_s$ converge locally uniformly to the pullback of the cone distance, with ${pot} Indeed the limit descends, is rotation invariant and scales by $e^{2s}$ under $\Phi_s$. Also $F-F_0=O(1)$ by integrating the derivative $-2e^{-2s}R\circ\Phi_s$.

On unit balls of the original metric far out, $u=\log(F/F_0)$ satisfies $|u|+|\Delta u|=O(r_0^{-2})$ by $\Delta F=2-R$, $|\nabla F|^2=F-R$ and pluriharmonicity of $\log|z|$. Bounded curvature and a uniform positive injectivity radius give uniform harmonic charts (see Cifarelli–Conlon–Deruelle, p. 20 for the bounds). Interior $W^{2,p}$ estimates with $p>4$ give $|du|=O(r_0^{-2})$. Hence $|dr_0|_g=1+O(r_0^{-1})$.

On fixed annuli away from zero, $|dr_0|_{g_s}\to1$ uniformly by homogeneity. Holomorphicity gives the same norm for $r_0 d\theta/(2a)$ and makes the covectors orthogonal. Projection to ${target} is thus $(1+o(1))$-Lipschitz for curve lengths there. Nearby base points on $r_0=1$ can be joined along $J\nabla f$ with angular speed $a$ and limiting speed $1/2$ in $g_s$. Minimizers between these lifts stay in $1/2<r_0<2$ since leaving costs at least $1/2-o(1)$. Projection gives the matching lower bound on infinitesimal arc length. The link is a circle of length $\int_0^{2\pi}d\theta/(2a)$.`,
 t`本站推导。空间吹降为总锥角 ${angle} 弧度的平坦锥，须与不缩放的带基点极限区分。记仿射底坐标为 ${base}，置 ${flow} 按本站尺度，$2\nabla f$ 在底上的径向权为 $2a$。由 Li–Zhang 的 (4.3)、(4.10)、(5.1)，$g_s$ 的距离局部一致收敛至锥距离的拉回，且锥半径满足 ${pot} 这是因为极限势下降到底空间，旋转不变，且在 $\Phi_s$ 下乘以 $e^{2s}$。积分导数 $-2e^{-2s}R\circ\Phi_s$ 又得 $F-F_0=O(1)$。

在原度量下远处的单位球内，令 $u=\log(F/F_0)$。由 $\Delta F=2-R$、$|\nabla F|^2=F-R$ 及 $\log|z|$ 的多重调和性，有 $|u|+|\Delta u|=O(r_0^{-2})$。曲率有界且单射半径有统一正下界，故存在统一调和坐标，所用几何界见 Cifarelli–Conlon–Deruelle 第 20 页。由 $p>4$ 的内点 $W^{2,p}$ 估计得 $|du|=O(r_0^{-2})$，故 $|dr_0|_g=1+O(r_0^{-1})$。

由齐次性，在远离原点的固定环带上 $|dr_0|_{g_s}\to1$ 一致成立。由投影的全纯性，$r_0 d\theta/(2a)$ 与 $dr_0$ 等长正交，故投影至 ${target} 的曲线长度至多变为原来的 $1+o(1)$ 倍。在 $r_0=1$ 上沿 $J\nabla f$ 连接相邻底点，角速度为 $a$，在 $g_s$ 下速度趋于 $1/2$。连接这两个提升点的最短测地线不会离开 $1/2<r_0<2$，因为离开至少需要长度 $1/2-o(1)$。投影给出相应的无穷小弧长下界，故锥截面为周长 $\int_0^{2\pi}d\theta/(2a)$ 的圆。`,[lz,ccd,lw],angle);
 const b=t`$(-1,0),(1,-1):\ R=2-a$. $(0,-1):\ R=2-2a$.`;
 put('range',t`Atlas calculation on the three torus fixed points. ${b} The two equal values come from exchanging the two irreducible curves. At their intersection both inward slopes are $a$. The Ricci eigenvalue there is $(1-a)/2$ with multiplicity four. Since $2-2a<1<2-a$ and $R\to1$ at infinity, both global extrema are attained.`,
 t`本站推导。三个环面不动点上的值为 ${b} 交换两条不可约曲线给出两个相等值。在两曲线交点处，两条内向斜率均为 $a$，Ricci 特征值均为 $(1-a)/2$，重数四。因 $2-2a<1<2-a$ 且无穷远处 $R\to1$，故全局最大值与最小值均能取到。`,[],b,true);
 put('range',t`The scalar Hessian has pairs $w(1-w)/2$ by differentiating $\nabla R=2\operatorname{Ric}^\sharp\nabla f$ at a critical point. The outer points have slopes $-a,2a$ and are strict local maxima. The intersection has slopes $a,a$ and is a strict local minimum. This does not identify the global extremizers.`,
 t`在临界点微分 $\nabla R=2\operatorname{Ric}^\sharp\nabla f$ 可得标量曲率 Hessian 的成对特征值 $w(1-w)/2$。两个外端点的斜率均为 $-a,2a$，故为严格局部极大值点。交点处斜率为 $a,a$，故为严格局部极小值点。这里未确定全局极值点。`,[],null,true);
}
})();

