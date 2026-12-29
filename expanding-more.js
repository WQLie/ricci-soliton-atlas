/* Supplementary complete expanders. All numerical data in the atlas scale.
   Index numbers in properties refer to this entry's own sources. */
(()=>{
'use strict';
const q=(en,zh,...refs)=>[en,zh,refs.length?refs:[1]];
const ref=(label,s)=>({label,url:'https://arxiv.org/pdf/'+s});
const add=(i,slug,family,name,space,dim,fits,symmetry,authors,year,summary,metric,formula,sources,fields,opts={})=>{
 const id='EX'+i;
 const {ric='unlisted',mode='unlisted',end='other',signs={},...rest}=opts;
 window.ATLAS_DATA.push({id,slug,type:'expanding',group:'expanding',family,name,space,spaceTex:space,dim,fits,symmetry,authors,year,summary,metric,formula,compact:false,kahler:null,refs:[],keywords:'',...rest});
 window.ATLAS_FACTS.push({id,ric,mode,end,signs,fields,sources});
};
const ss=ref('Schulze & Simon · Expanding solitons with non-negative curvature operator coming out of cones · Theorem 1.2','1008.1408');
const clp=ref('Chan, Lee & Peachey · Expanding Ricci solitons coming out of weakly PIC1 metric cones · Theorems 1.3 and 6.1','2404.12755');
const roughRic=q('Ricci curvature is nonnegative. Flat factors are allowed.','Ricci 曲率非负，允许存在平坦因子。');
const roughRange=q('$R\\ge0$. On each connected nonflat expander $R>0$ by the strong minimum principle.','有 $R\\ge0$。由强极小值原理，连通非平坦膨胀子上 $R>0$。');
add(201,'schulze-simon-expander','cone',['Schulze–Simon blow-down expanders','Schulze–Simon 吹降膨胀子'],'\\widetilde X^n','n≥3','3+','—','Schulze & Simon','2010',
 ['Start with a complete open manifold with bounded nonnegative curvature operator and positive asymptotic volume ratio. Subsequential parabolic blow-downs of its immortal flow yield smooth gradient expanders.','从曲率算子非负有界、渐近体积比为正的完备开流形出发。对其永生 Ricci 流作抛物吹降，子列极限给出光滑梯度膨胀子。'],
 ['The limit is smooth for positive times. The initial cone may have a nonsmooth link.','极限在正时间光滑，初始锥的截面允许不光滑。'],
 'g_i(t)=c_i g(t/c_i),\\qquad c_i\\downarrow0',[ss],{
 operator:q('The curvature operator is nonnegative at each positive time.','各正时刻的曲率算子非负。'),
 sectional:q('$K\\ge0$.','$K\\ge0$。'),pic:q('Weak PIC2, hence weak PIC1 and weak PIC in dimensions at least four.','满足弱 PIC2，故在至少四维时也满足弱 PIC1 和弱 PIC。'),
 ricci:roughRic,range:roughRange,
 cone:q('The forward limit flow approaches the original metric asymptotic cone in pointed Gromov–Hausdorff distance as $t\\downarrow0$.','当 $t\\downarrow0$，正向极限流按带基点 Gromov–Hausdorff 意义回到初始流形的度量渐近锥。'),
 volume:q('The normalized asymptotic volume ratio is the same for the input, cone and expander.','初始流形、渐近锥和膨胀子的归一化渐近体积比相同。')
 },{end:'cone',signs:{operator:'nonnegative',sectional:'nonnegative',pic:'weak',scalar:'nonnegative'},keywords:'rough cone nonsmooth blowdown PIC2'});
add(202,'pic1-cone-expander','cone',['Expanders from weakly PIC1 asymptotic cones','弱 PIC1 流形渐近锥上的膨胀子'],'M_\\infty^n','n≥3','3+','—','Chan, Lee & Peachey','2024',
 ['Each tangent cone at infinity of a complete open weakly PIC1 manifold of positive asymptotic volume ratio admits a gradient expanding smoothing. The singular set of the cone need not be isolated.','完备、渐近体积比为正的弱 PIC1 开流形的每个无穷远切锥都可用梯度膨胀子光滑化。锥的奇点不必孤立。'],
 ['At time one take $f=-u(\\cdot,1)$. The potential $u$ tends locally to a quarter of the squared cone distance from the vertex.','在时刻一取 $f=-u(\\cdot,1)$。函数 $u$ 局部趋于到锥顶的距离平方的四分之一。'],
 '2\\nabla^2 u=2t\\,\\mathrm{Ric}+g(t),\\qquad |\\mathrm{Rm}|\\le\\alpha/t',[clp],{
 pic:q('Weak PIC1 is preserved. The construction does not require weak PIC2.','保持弱 PIC1。该构造不要求弱 PIC2。'),
 ricci:roughRic,range:roughRange,
 cone:q('As $t\\downarrow0$, the distance functions of the smoothing converge uniformly to the prescribed cone distance. This is a forward flow from the cone.','当 $t\\downarrow0$，光滑化度量的距离函数一致收敛到给定的锥距离。这是从锥出发的正向流。'),
 infinity:q('The estimate $|\\mathrm{Rm}|\\le\\alpha/t$ is in time. It gives no spatial quadratic decay estimate along singular directions of the cone.','估计 $|\\mathrm{Rm}|\\le\\alpha/t$ 描述时间行为，不能据此断言沿锥的奇异方向有空间二次衰减。')
 },{end:'cone',signs:{pic:'weak',scalar:'nonnegative'},keywords:'rough metric cone weak PIC1 CLP smoothing positive AVR'});
const mr=ref('Maschler & Ream · Cohomogeneity one Kähler-Ricci solitons under a Heisenberg group action · Theorem A, (57), §§5.4–5.6','2010.09218');
const th=ref('Thompson · Inhomogeneous deformations of Einstein solvmanifolds · Theorems A–B, §§3–5','2305.05923');
add(203,'maschler-ream','kahler',['Maschler–Ream Heisenberg orbits','Maschler–Ream 的 Heisenberg 轨道'],'(0,\\infty)\\times H_{2m+1}','2m+2, m≥1','4+even','Heisenberg','Maschler & Ream','2020',
 ['A negatively Ricci-curved Kähler expander. On dividing the Heisenberg factor by a cocompact lattice one obtains a two-ended manifold. This is a special case of the Thompson family.','Ricci 曲率负定的 Kähler 膨胀子。对 Heisenberg 因子取余紧格子商得到双端流形。这也是 Thompson 族的特例。'],
 ['In (57) put $A=F_m(\\phi)/\\phi^{m-1}$. Double the metric there and retain $f=-\\phi$. Here $\\zeta$ is the central one-form and $g_H$ the horizontal Euclidean form.','在式 (57) 中令 $A=F_m(\\phi)/\\phi^{m-1}$。将原度量乘二，保留 $f=-\\phi$。其中 $\\zeta$ 为中心方向的一形式，$g_H$ 为水平欧氏度量。'],
 'g=2(\\phi g_H+A\\zeta^2+A^{-1}d\\phi^2),\\qquad \\phi>0',[mr,th],{
 ricci:q('$-g/2<\\mathrm{Ric}<0$.','$-g/2<\\mathrm{Ric}<0$。'),
 scalar:q('$R=\\phi-m-1-A/2$.','$R=\\phi-m-1-A/2$。'),
 range:q('Exactly $(-m-1,0)$ by the two limits and the strict Ricci bounds.','由两端极限和严格 Ricci 界，值域恰为 $(-m-1,0)$。'),
 scalarEnd:q('$R\\to -m-1$ as $\\phi\\downarrow0$, and $R\\sim-m(m+1)/\\phi$ as $\\phi\\to\\infty$ by expansion of (57).','当 $\\phi\\downarrow0$ 时 $R\\to-m-1$。由式 (57) 展开，$\\phi\\to\\infty$ 时 $R\\sim-m(m+1)/\\phi$。'),
 ricciEnd:q('The Ricci eigenvalues tend to $-1/2$ at zero and to $0$ at infinity.','Ricci 特征值在零端趋于 $-1/2$，在无穷端趋于 $0$。'),
 sectional:q('For $m=1$, Proposition 5.6 gives $-1/3<K<0$ after scaling.','当 $m=1$，命题 5.6 经缩放给出 $-1/3<K<0$。'),
 infinity:q('On the lattice quotient the large-$\\phi$ end is conical. At the other end the model has constant holomorphic sectional curvature $-1/(m+2)$. Section 5.5 compares metrics to order zero.','格子商的大 $\\phi$ 端渐近锥，另一端模型的全纯截面曲率恒为 $-1/(m+2)$。第 5.5 节给出零阶度量比较。',1,2)
 },{ric:'negative',kahler:true,signs:{pic:'fails',scalar:'negative'},keywords:'noncompact Heisenberg nilmanifold cuspidal MR'});
const thMetric=['Start with a unimodular solvsoliton $(S,g_0)$ of negative scalar curvature with symmetric soliton derivation $D$. The potential in the atlas has the opposite sign to the one in the paper.','取标量曲率负的幺模可解孤立子 $(S,g_0)$，记其对称孤立子导子为 $D$。图谱势函数与论文的势函数相差一个负号。'];
const thFormula='g=ds^2+c(s)^2(\\exp(h(s)D))^*g_0';
const thSection=q('For a unit orbit direction with $D$-eigenvalue $d$, set $a=c\\exp(dh)$. Then $K(\\partial_s,e_d)=-a^{\\prime\\prime}/a$.','对 $D$ 特征值为 $d$ 的单位轨道方向，记 $a=c\\exp(dh)$，则 $K(\\partial_s,e_d)=-a^{\\prime\\prime}/a$。');
add(204,'thompson-solv-expander','cohom',['Thompson expanders with varying orbits','Thompson 可变轨道膨胀子'],'\\mathbb R\\times S','n≥4','4+','S','Adam Thompson','2023',
 ['The interior non-Einstein branch has homothetic orbits of varying scalar curvature. A cocompact lattice in $S$, when available, gives a two-ended gradient quotient.','内部非 Einstein 分支的轨道彼此相似而标量曲率变化。如果 $S$ 有余紧格子，取商得到双端梯度膨胀子。'],
 thMetric,thFormula,[th],{
 sectional:thSection,ricci:q('Theorem B gives $\\mathrm{Ric}>-g/2$ via strict convexity of the paper’s potential.','由定理 B 中文献势函数的严格凸性，$\\mathrm{Ric}>-g/2$。'),
 range:q('$R>-n/2$, with sharp infimum $-n/2$ at the Einstein end.','$R>-n/2$，下确界 $-n/2$ 来自 Einstein 端。'),
 scalarEnd:q('Along the orbit coordinate $R\\to-n/2$ as $s\\to-\\infty$ and $R\\to0$ as $s\\to+\\infty$.','沿轨道参数，$s\\to-\\infty$ 时 $R\\to-n/2$，$s\\to+\\infty$ 时 $R\\to0$。'),
 infinity:q('The lattice quotient interpolates between a quotient of the Einstein extension and a cone with compact solvmanifold link.','格子商的一端趋于 Einstein 扩张的商，另一端渐近以紧可解流形为截面的锥。')
 },{signs:{pic:'fails'},keywords:'unimodular solvsoliton cohomogeneity one lattice cone Thompson'});
add(205,'thompson-isometric-orbits','cohom',['Thompson expander with isometric orbits','Thompson 等距轨道膨胀子'],'\\mathbb R\\times S','n≥4','4+','S','Adam Thompson','2023',
 ['One trajectory has mutually isometric orbits on the cover. It has constant orbit scalar curvature even though the ambient metric is inhomogeneous.','有一条轨线在覆盖空间上给出互相等距的轨道。轨道的标量曲率为常数，环境度量却非齐性。'],
 thMetric,'g=ds^2+(\\exp(h(s)D))^*g_0,\\qquad c\\equiv1',[th],{
 sectional:thSection,
 scalar:q('With $L=h^\\prime D$, the Gauss equation gives $R=R_0-2\\operatorname{tr}L^\\prime-\\operatorname{tr}(L^2)-(\\operatorname{tr}L)^2$, where $R_0$ is the orbit scalar curvature.','记 $L=h^\\prime D$。由 Gauss 方程，$R=R_0-2\\operatorname{tr}L^\\prime-\\operatorname{tr}(L^2)-(\\operatorname{tr}L)^2$，其中 $R_0$ 为轨道标量曲率。'),
 scalarEnd:q('At the expanding end $h^\\prime,h^{\\prime\\prime}\\to0$, so $R\\to R_0<0$ by (9) and Proposition 5.1.','膨胀端有 $h^\\prime,h^{\\prime\\prime}\\to0$，由式 (9) 和命题 5.1，$R\\to R_0<0$。'),
 infinity:q('The lattice quotient has an Einstein model at one end. At the other, the metric along a $D$-eigenvector of eigenvalue $d$ has leading power $s^{4d}$ for $\\lambda=-1/2$.','格子商的一端渐近 Einstein 模型。另一端在 $\\lambda=-1/2$ 归一化下，沿 $D$ 的特征值 $d$ 方向的度量分量主幂次为 $s^{4d}$。')
 },{signs:{pic:'fails'},keywords:'unimodular solvsoliton constant orbit Thompson'});
const cds=ref('Conlon, Deruelle & Sun · Classification results for expanding and shrinking gradient Kähler-Ricci solitons · Corollary C','1904.00147');
const lt=ref('Lavoyer & Thompson · Linear Stability of Steady and Expanding Kähler-Ricci Solitons · preprint','2609.21472');
const surf={end:'cone',kahler:true,mode:'strict',keywords:'minimal good resolution algebraic surface Kähler cone'};
const acFields={
 operatorEnd:q('All curvature operator eigenvalues are $O(r^{-2})$. The tensor bounds are $|\\nabla^j\\mathrm{Rm}|=O(r^{-2-j})$.','曲率算子的特征值均为 $O(r^{-2})$，张量满足 $|\\nabla^j\\mathrm{Rm}|=O(r^{-2-j})$。'),
 scalarEnd:q('For link $Y$, $r^2R\\to R_Y-6$ along each ray.','设截面为 $Y$，沿各射线有 $r^2R\\to R_Y-6$。'),
 sectionalEnd:q('After multiplying by $r^2$, radial sectional curvatures tend to zero and link-plane curvatures tend to $K_Y-1$.','乘以 $r^2$ 后，径向截面曲率趋于零，截面内的切平面曲率趋于 $K_Y-1$。'),
 ricciEnd:q('In scaled orthonormal frames, $r^2\\mathrm{Ric}$ tends to $0\\oplus(\\mathrm{Ric}_Y-2g_Y)$.','在对应正交归一标架中，$r^2\\mathrm{Ric}$ 趋于 $0\\oplus(\\mathrm{Ric}_Y-2g_Y)$。'),
 stability:q('The Lavoyer–Thompson preprint proves strict linear stability for this asymptotically conical gradient Kähler class.','Lavoyer–Thompson 预印本证明了这类渐近锥型梯度 Kähler 膨胀子的严格线性稳定性。',2)
};
add(206,'hirzebruch-jung-expander','kahler',['Hirzebruch–Jung resolutions','Hirzebruch–Jung 解消上的膨胀子'],'\\widetilde{\\mathbb C^2/\\tfrac1p(1,q)}','4','4','Reeb torus','Conlon, Deruelle & Sun','2024',
 ['Use coprime $p>q>0$ and a negative continued fraction with at least two entries, all at least three. The exceptional locus is a chain of spheres. The one-component case also occurs in the line bundle construction.','取互素的 $p>q>0$，负连分数至少有两项且均不小于三。例外集为球面链。单分支情形也见于线丛构造。'],
 ['For example, $8/3=[3,3]^{-}$ gives two intersecting curves of self-intersection $-3$.','例如 $8/3=[3,3]^{-}$ 给出两条相交的自交数为 $-3$ 的曲线。'],
 'p/q=[b_1,\\ldots,b_k]^{-},\\qquad E_i^2=-b_i',[cds,lt],{...acFields,
 cone:q('The prescribed Kähler cone is a cyclic quotient. Its metric need not be the flat quotient metric.','给定的 Kähler 锥为循环商，度量不必为平坦商度量。'),
 volume:q('Adjunction and $[\\omega]=-4\\pi c_1(M)$ give $\\operatorname{Area}(E_i)=4\\pi(b_i-2)$.','由伴随公式和 $[\\omega]=-4\\pi c_1(M)$，$\\operatorname{Area}(E_i)=4\\pi(b_i-2)$。')
 },surf);
add(207,'quotient-curve-expander','kahler',['Quotients of cones over curves','曲线上锥的有限商解消'],'M\\longrightarrow C(L)/G','4','4','Reeb torus','Conlon, Deruelle & Sun','2024',
 ['Contract the zero section of a negative line bundle over a compact curve of positive genus. A finite group of curve automorphisms lifts to the bundle and acts freely off the vertex.','收缩正亏格紧曲面上负线丛的零截面。曲面的有限自同构群提升到线丛并在锥顶外自由作用。'],
 ['Use the minimal good resolution of the quotient cone with no rational curves of self-intersection $-1$ or $-2$. Ramification on the base can introduce extra exceptional chains.','取商锥的极小良解消，要求没有自交数 $-1$ 或 $-2$ 的有理曲线。底曲面上的分歧可产生额外例外曲线链。'],
 'C(L)=L/\\{\\text{zero section}\\},\\qquad g(C)>0',[cds,lt],{...acFields,
 cone:q('The prescribed metric cone is the finite quotient from Corollary C(III).','给定度量锥是推论 C(III) 中的有限商。'),
 volume:q('A smooth compact complex curve $E$ in the resolution has area $4\\pi(2g(E)-2-E^2)$ by adjunction.','由伴随公式，解消内光滑紧复曲线 $E$ 的面积为 $4\\pi(2g(E)-2-E^2)$。')
 },surf);
const g1=ref('Ganguly · Steinness and Complete Expanding Kähler–Ricci Solitons · Theorem 1.2, Proposition 4.14 · preprint','2611.25227');
const g2=ref('Ganguly · Nontrivial Expanding Kähler–Ricci Solitons and Automorphism Groups of Stein Domains · Corollary 1.4 and Theorem 1.9 · preprint','2611.31020');
const gOpts={gradient:false,status:'preprint',kahler:true,keywords:'Stein domain holomorphic vector field positive closed current Kähler'};
const gFields={
 scalar:q('Tracing the real equation gives $R=-m+2\\operatorname{div}_gY$ in complex dimension $m$.','复维为 $m$ 时，实方程取迹得 $R=-m+2\\operatorname{div}_gY$。'),
 ricci:q('The solution is non-Einstein. The construction uses a complete real holomorphic field and does not assume a gradient presentation.','解为非 Einstein 度量。构造使用完备实全纯向量场，未假设梯度表示。')
};
const gEq='\\mathrm{Ric}(\\omega)+\\omega/2=\\mathcal L_Y\\omega,\\qquad X=-2Y';
add(208,'stein-current-expander','kahler',['Expanders from homogeneous currents','由齐次流构造的 Stein 域膨胀子'],'\\Omega\\Subset Z','2m, m≥1','2+even','—','Soumya Ganguly','2026',
 ['Let the closure of a relatively compact Stein domain have a neighborhood holomorphically immersed in Euclidean space. A complete real holomorphic flow with a nonzero positive closed homogeneous $(1,1)$-current produces a complete nontrivial expander.','设相对紧 Stein 域的闭包有可全纯浸入欧氏空间的邻域。完备实全纯流若具有非零正闭齐次 $(1,1)$ 流，就可构造完备非平凡膨胀子。'],
 ['Normalize the paper’s expansion constant to $1/2$. The real soliton field in the atlas is $X=-2Y$, where $Y$ generates $\\Phi_t$.','将原文膨胀常数取为 $1/2$。若 $Y$ 生成 $\\Phi_t$，图谱的实孤立子场为 $X=-2Y$。'],
 '\\Phi_t^*T=e^{t/2}T,\\qquad '+gEq,[g1],gFields,gOpts);
add(209,'stein-surface-expander','kahler',['Bounded pseudoconvex surfaces','有界拟凸复曲面上的膨胀子'],'\\Omega\\subset\\mathbb C^2','4','4','—','Soumya Ganguly','2026',
 ['For a bounded pseudoconvex domain in complex dimension two the criterion is noncompactness of the identity component of its automorphism group.','复二维有界拟凸域的存在判据为自同构群的单位分支非紧。'],
 ['For example take $\\mathbb D\\times A$ with $A$ a planar annulus, and the real flow $z\\mapsto (z+\\tanh t)/(1+z\\tanh t)$ on the disc. Both time orientations give expanders.','例如取 $\\mathbb D\\times A$，其中 $A$ 是平面圆环。在圆盘上取实流 $z\\mapsto(z+\\tanh t)/(1+z\\tanh t)$，两个时间方向都给出膨胀子。'],
 gEq,[g2,g1],gFields,gOpts);
add(210,'convex-domain-expander','kahler',['Convex and homogeneous domains','凸域与齐性域上的膨胀子'],'\\Omega\\subset\\mathbb C^m','2m, m≥3','6+even','—','Soumya Ganguly','2026',
 ['On a bounded convex or bounded homogeneous domain, use any proper real holomorphic flow. Theorem 1.9 applies to both signs of its generator. This entry covers higher dimensions.','在有界凸域或有界齐性域上取任意恰当的实全纯流。定理 1.9 适用于生成元的两个符号。本条目列出高维情形。'],
 ['Examples include the ball, written as a Siegel domain $\\operatorname{Im}w>|z|^2$, with dilations $(z,w)\\mapsto(e^tz,e^{2t}w)$. Homogeneity of the domain does not impose homogeneity of the metric.','例子包括写成 Siegel 域 $\\operatorname{Im}w>|z|^2$ 的球，取伸缩 $(z,w)\\mapsto(e^tz,e^{2t}w)$。域的齐性不要求度量齐性。'],
 gEq,[g2,g1],gFields,gOpts);
const sol=ref('Lauret · Ricci soliton solvmanifolds · Proposition 4.3 and Theorem 4.8','1002.0384');
const stab=ref('Jablonski, Petersen & Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7','1409.3251');
const graph=ref('Lauret & Will · Einstein solvmanifolds, existence and non-existence questions · Definition 5.2, Theorem 5.3','math/0602502');
const free=ref('Nikolayevsky · Einstein solvmanifolds with free nilradical · Main theorem','math/0610020');
const nil7=ref('Fernández Culma · Classification of Nilsoliton metrics in dimension seven · Examples 3.2–3.4','1311.4214');
const alg=['Use $\\mathrm{Ric}^{\\sharp}=-I/2+D$ with $D$ a symmetric derivation. The real soliton field generates the automorphisms with differential $\\exp(-tD)$.','取 $\\mathrm{Ric}^{\\sharp}=-I/2+D$，其中 $D$ 是对称导子。实孤立子场生成微分为 $\\exp(-tD)$ 的自同构。'];
const constCurv={
 infinity:q('Transitive isometries identify the curvature tensors at any two points. Their nonzero norms do not decay.','传递等距作用将任意两点的曲率张量对应起来，非零的范数不衰减。')
};
const nilFields={...constCurv,
 sectional:q('Ricci eigenvalues of both signs force sectional curvatures of both signs.','Ricci 特征值有正有负，故截面曲率也有正有负。'),
 operator:q('The curvature operator is indefinite by the sectional signs.','由截面曲率符号可知曲率算子不定。'),
 pic:q('Negative scalar curvature excludes weak PIC in dimension at least four.','在至少四维时，负标量曲率排除弱 PIC。')
};
const nilOpts={gradient:false,ric:'mixed',signs:{operator:'mixed',sectional:'mixed',scalar:'negative',pic:'fails'},keywords:'Lie algebra nilpotent nilsoliton homogeneous'};
const step2={...nilOpts,mode:'strict'};
const stable=q('The two-step nilsoliton is strictly linearly stable for curvature-normalized Ricci flow.','该二步幂零孤立子在曲率归一化 Ricci 流下严格线性稳定。',2);
add(211,'graph-nilsoliton','homogeneous',['Positive graph nilsolitons','正图幂零孤立子'],'N_G','v+e≥5','5+','N(G)','Lauret & Will','2006',
 ['Use a finite simple graph on $v$ vertices with $e$ edges. Require strictly positive weights in the system below. $L(G)$ denotes the line graph. The single-edge case is Heisenberg.','取有 $v$ 个顶点、$e$ 条边的有限简单图。要求下述方程的权重均严格为正。$L(G)$ 为线图。单边情形给出 Heisenberg 群。'],
 ['For each edge $a=ij$ take $[E_i,E_j]=\\sqrt{w_a}Z_a$ in an orthonormal basis, with distinct central basis vectors for distinct edges.','每条边 $a=ij$ 对应正交归一基中的 $[E_i,E_j]=\\sqrt{w_a}Z_a$，不同边使用不同的中心基向量。'],
 '(3I+\\operatorname{Adj}(L(G)))w=\\mathbf 1',[graph,stab,sol],{...nilFields,
 ricci:q('At vertex $i$ the eigenvalue is $-\\frac12\\sum_{a\\ni i}w_a$. On $Z_a$ it is $w_a/2$.','顶点 $i$ 对应特征值 $-\\frac12\\sum_{a\\ni i}w_a$，$Z_a$ 上为 $w_a/2$。'),
 range:q('The sole value is $R=-\\sum_a w_a/2$.','唯一取值是 $R=-\\sum_a w_a/2$。'),
 sectional:q('For edge $a=ij$, $K(E_i,E_j)=-3w_a/4$ and $K(E_i,Z_a)=w_a/4$.','对边 $a=ij$ 有 $K(E_i,E_j)=-3w_a/4$ 和 $K(E_i,Z_a)=w_a/4$。'),stability:stable
 },step2);
const jpw=ref('Jablonski, Petersen & Williams · Linear stability of algebraic Ricci solitons · §§3–7','1309.6017');
add(212,'quaternionic-heisenberg-expander','homogeneous',['Quaternionic Heisenberg nilsolitons','四元数 Heisenberg 幂零孤立子'],'\\mathbb H^m\\oplus\\operatorname{Im}\\mathbb H','4m+3, m≥1','7+3mod4','Quaternionic Heisenberg','Kaplan, Lauret','—',
 ['The centre has dimension three. For central $Z$, use quaternionic multiplication scaled by $\\sqrt{2/(4m+12)}$ as the skew map $J_Z$.','中心维数为三。对中心向量 $Z$，将四元数乘法乘以 $\\sqrt{2/(4m+12)}$ 得斜对称映射 $J_Z$。'],alg,
 '\\langle[U,V],Z\\rangle=\\langle J_Z U,V\\rangle,\\qquad J_Z^2=-\\frac{|Z|^2}{2m+6}I',[jpw,stab],{...nilFields,
 ricci:q('The eigenvalues are $-3/(4m+12)$ on the horizontal subspace and $2m/(4m+12)$ on the centre.','水平空间与中心上的特征值分别为 $-3/(4m+12)$ 和 $2m/(4m+12)$。'),
 range:q('$R=-6m/(4m+12)$ everywhere.','$R$ 恒为 $-6m/(4m+12)$。'),
 sectional:q('For orthonormal horizontal $U,V$ and central unit $Z$, $K(U,V)=-3|[U,V]|^2/4$ and $K(U,Z)=1/(8m+24)$.','对水平正交单位向量 $U,V$ 和单位中心向量 $Z$，$K(U,V)=-3|[U,V]|^2/4$，$K(U,Z)=1/(8m+24)$。'),stability:stable
 },step2);
add(213,'free-two-step','homogeneous',['Free two-step nilsolitons','自由二步幂零孤立子'],'\\mathbb R^m\\oplus\\Lambda^2\\mathbb R^m','m(m+1)/2, m≥3','6+','N ⋊ O(m)','Lauret & Will, Nikolayevsky','2006',
 ['The complete graph on $m$ vertices gives this free algebra. All independent brackets have the same length.','完全图对应这个自由李代数。各独立括号的长度相同。'],alg,
 '[e_i,e_j]=(2m-1)^{-1/2}Z_{ij},\\qquad i<j',[jpw,stab,graph,free],{...nilFields,
 ricci:q('The horizontal and central eigenvalues are $-(m-1)/(4m-2)$ and $1/(4m-2)$ respectively.','水平和中心特征值分别为 $-(m-1)/(4m-2)$ 和 $1/(4m-2)$。'),
 range:q('The scalar curvature is constant at $-m(m-1)/(8m-4)$.','标量曲率恒为 $-m(m-1)/(8m-4)$。'),
 sectional:q('Horizontal planes have $K=-3/(8m-4)$. Each plane spanned by $e_i,Z_{ij}$ has $K=1/(8m-4)$.','水平面上 $K=-3/(8m-4)$。由 $e_i,Z_{ij}$ 张成的平面上 $K=1/(8m-4)$。'),stability:stable
 },step2);
add(214,'free-high-step','homogeneous',['Free nilsolitons of higher step','高步自由幂零孤立子'],'N_{m,p}','5,8,14,30,55','5,8,14,30,55','N','Yuri Nikolayevsky','2006',
 ['For step $p\\ge3$, exactly six free algebras on $m\\ge2$ generators occur. The pairs are $(2,3),(2,4),(2,5),(3,3),(4,3),(5,3)$. Two have dimension 14.','当步数 $p\\ge3$，生成元数 $m\\ge2$ 时，恰有六个自由李代数满足条件。参数对为 $(2,3),(2,4),(2,5),(3,3),(4,3),(5,3)$，其中两个为十四维。'],
 ['Let $P$ act by $k$ on degree $k$. The nilradical metric of the Einstein extension is the nilsoliton. Set $a=\\operatorname{tr}P/(2\\operatorname{tr}P^2)$.','令 $P$ 在 $k$ 次齐次项上的作用为乘 $k$。Einstein 扩张的幂零根度量即幂零孤立子。取 $a=\\operatorname{tr}P/(2\\operatorname{tr}P^2)$。'],
 '\\mathrm{Ric}^\\sharp=-I/2+aP,\\qquad D=aP',[free,sol,stab],{...nilFields,
 ricci:q('Degree $k$ has eigenvalue $ak-1/2$. The first is negative and the last is positive.','第 $k$ 次的特征值为 $ak-1/2$。最低次为负，最高次为正。'),
 range:q('For total dimension $n$, $R=-n/2+(\\operatorname{tr}P)^2/(2\\operatorname{tr}P^2)$ everywhere.','总维数为 $n$ 时，标量曲率恒为 $-n/2+(\\operatorname{tr}P)^2/(2\\operatorname{tr}P^2)$。'),
 stability:q('The five-dimensional member is strictly linearly stable by Theorem 1.7(1).','由定理 1.7(1)，五维成员严格线性稳定。',3)
 },nilOpts);
add(215,'nil-seven-qrs','homogeneous',['Seven-dimensional family 1357QRS1','七维 1357QRS1 族'],'N_t^7','7','7','N','Edison A. Fernández Culma','2013',
 ['The parameter $t\\in\\mathbb R\\setminus\\{0,1\\}$ describes brackets in Example 3.2. Their nice basis satisfies the positive-weight criterion.','例 3.2 的括号参数为 $t\\in\\mathbb R\\setminus\\{0,1\\}$。其 nice basis 满足正权重判据。'],
 ['The brackets $12,13,14,15,23,24,26,34$ have outputs $e_3,e_5,e_6,e_7,-e_6,e_5,te_7,(1-t)e_7$ in a presentation basis. The nilsoliton metric requires a basis change.','在给定表示基中，括号 $12,13,14,15,23,24,26,34$ 的结果依次为 $e_3,e_5,e_6,e_7,-e_6,e_5,te_7,(1-t)e_7$。取幂零孤立子度量时需换基。'],
 'D=\\tfrac2{11}\\operatorname{diag}(1,1,2,2,3,3,4)',[nil7,sol],{...nilFields,
 ricci:q('The normalized spectrum is $(-7,-7,-3,-3,1,1,5)/22$ from the common weight vector.','由共同的权向量得到归一化谱 $(-7,-7,-3,-3,1,1,5)/22$。'),
 range:q('$R=-13/22$ identically.','$R=-13/22$ 恒成立。')
 },nilOpts);
add(216,'lauret-nil-seven','homogeneous',['Lauret’s seven-dimensional nilsoliton curve','Lauret 七维幂零孤立子曲线'],'N_t^7','7','7','N','Jorge Lauret','—',
 ['The nilradicals in Example 7.3 have a simple grading and parameter $0<t<1$. Their rank-one Einstein extensions are eight-dimensional.','例 7.3 中的幂零根有单重分次，参数为 $0<t<1$。其秩一 Einstein 扩张为八维。'],
 ['Multiply the nilsoliton metric in Example 7.3 by five, keeping the scaling of the generating field consistent with the soliton constant.','将例 7.3 中的幂零孤立子度量乘五，生成场随孤立子常数作相应缩放。'],
 'D=\\tfrac1{10}\\operatorname{diag}(1,2,3,4,5,6,7)',[jpw,stab],{...nilFields,
 ricci:q('For every parameter the eigenvalues are $(-4,-3,-2,-1,0,1,2)/10$.','每个参数下的特征值均为 $(-4,-3,-2,-1,0,1,2)/10$。'),
 range:q('The sole scalar value is $-7/10$.','标量曲率的唯一取值为 $-7/10$。'),
 stability:q('Strict linear stability is reported in Example 7.3 and Theorem 1.7. The calculation in Example 7.3 uses numerical eigenvalues.','例 7.3 和定理 1.7 给出严格线性稳定性。例 7.3 的计算使用了数值特征值。',1,2)
 },step2);
const hom={gradient:false,keywords:'algebraic Lie group solvsoliton extension',signs:{scalar:'negative',pic:'fails'}};
add(217,'lauret-solv-extension','homogeneous',['Abelian extensions of nilsolitons','幂零孤立子的交换扩张'],'N\\rtimes A','n≥4','4+','N ⋊ A','Jorge Lauret','2010',
 ['Let $N$ be a nonabelian nilsoliton with $\\mathrm{Ric}_N^\\sharp=-I/2+D_0$. Choose a positive-dimensional abelian space of symmetric derivations $\\mathfrak a$.','取非交换幂零孤立子 $N$，满足 $\\mathrm{Ric}_N^\\sharp=-I/2+D_0$。再取正维的对称导子交换子代数 $\\mathfrak a$。'],
 ['Use the orthogonal sum. Define $H\\in\\mathfrak a$ by $\\langle H,A\\rangle=\\operatorname{tr}A$. The soliton derivation vanishes on $\\mathfrak a$.','取正交直和。用 $\\langle H,A\\rangle=\\operatorname{tr}A$ 定义 $H\\in\\mathfrak a$。孤立子导子在 $\\mathfrak a$ 上为零。'],
 '\\langle A,B\\rangle=2\\operatorname{tr}(AB),\\qquad D|_{\\mathfrak n}=D_0-H',[sol],{...constCurv,
 ricci:q('The eigenvalue on $\\mathfrak a$ is $-1/2$. On $\\mathfrak n$ the Ricci operator is $\\mathrm{Ric}_N^\\sharp-H$.','在 $\\mathfrak a$ 上特征值为 $-1/2$，在 $\\mathfrak n$ 上 Ricci 算子为 $\\mathrm{Ric}_N^\\sharp-H$。'),
 range:q('$R=R_N-\\dim\\mathfrak a/2-|H|^2<0$ everywhere.','处处有 $R=R_N-\\dim\\mathfrak a/2-|H|^2<0$。'),
 rigidity:q('The extension is Einstein exactly when $D_0\\in\\mathfrak a$.','扩张为 Einstein 度量当且仅当 $D_0\\in\\mathfrak a$。')
 },{...hom,ric:'other'});
add(218,'diagonal-negative-expander','homogeneous',['Negatively curved diagonal solvsolitons','负截面曲率的对角可解孤立子'],'\\mathbb R^m\\rtimes\\mathbb R','m+1≥3','3+','Solvable','Jorge Lauret','2010',
 ['Take $a_i>0$, not all equal, with $\\sum a_i^2=1/2$. This branch is non-unimodular. The equal case is hyperbolic space.','取不全相同的 $a_i>0$，满足 $\\sum a_i^2=1/2$。此分支非幺模。全相同时为双曲空间。'],
 ['In the orthonormal basis take $[T,e_i]=a_i e_i$ and put $S=\\sum a_i$.','在正交归一基中取 $[T,e_i]=a_i e_i$，并令 $S=\\sum a_i$。'],
 'g=ds^2+\\sum_i e^{-2a_i s}dx_i^2,\\qquad D e_i=(1/2-Sa_i)e_i',[sol,jpw],{...constCurv,
 ricci:q('Eigenvalues are $-1/2$ on $T$ and $-Sa_i$ on $e_i$.','在 $T$ 和 $e_i$ 上的特征值分别为 $-1/2$ 与 $-Sa_i$。'),
 operator:q('The basis bivectors $T\\wedge e_i,e_i\\wedge e_j$ diagonalize the operator with eigenvalues $-a_i^2,-a_i a_j$.','基二向量 $T\\wedge e_i,e_i\\wedge e_j$ 将曲率算子对角化，对应特征值为 $-a_i^2,-a_i a_j$。',1,2),
 sectional:q('$-\\max_i a_i^2\\le K\\le-\\min_i a_i^2$, with both endpoints attained.','$-\\max_i a_i^2\\le K\\le-\\min_i a_i^2$，两端均可达到。',1,2),
 range:q('$R=-1/2-S^2$ everywhere.','$R$ 恒为 $-1/2-S^2$。')
 },{...hom,ric:'negative',signs:{operator:'negative',sectional:'negative',scalar:'negative'}});
add(219,'heisenberg-solv-four','homogeneous',['Four-dimensional Heisenberg extensions','Heisenberg 群的四维可解扩张'],'H_3\\rtimes\\mathbb R','4','4','Solvable','Will, Lauret','—',
 ['Extend the three-dimensional Heisenberg nilsoliton by a unit vector $T$ acting by $A=\\operatorname{diag}(a,b,a+b)$ with $a\\ne b$.','将三维 Heisenberg 幂零孤立子沿单位向量 $T$ 扩张，作用为 $A=\\operatorname{diag}(a,b,a+b)$，其中 $a\\ne b$。'],
 ['Set $S=2(a+b)$ and impose the trace normalization of Proposition 4.3.','令 $S=2(a+b)$，采用命题 4.3 中的迹归一化。'],
 '[e_1,e_2]=e_3/\\sqrt3,\\quad [T,v]=Av,\\quad a^2+b^2+(a+b)^2=1/2',[sol,stab,jpw],{...constCurv,
 ricci:q('The Ricci eigenvalues are $-1/2,-1/6-Sa,-1/6-Sb,1/6-S(a+b)$.','Ricci 特征值为 $-1/2,-1/6-Sa,-1/6-Sb,1/6-S(a+b)$。'),
 range:q('The scalar curvature is constant at $-2/3-S^2$.','标量曲率恒为 $-2/3-S^2$。'),
 stability:q('All members are strictly linearly stable in the curvature-normalized flow, Theorem 1.7(3).','由定理 1.7(3)，全族在曲率归一化流下严格线性稳定。',2,3)
 },{...hom,ric:'other',mode:'strict'});
const mn=ref('Murphy & Nagy · 3-symmetric spaces, Ricci solitons, and homogeneous structures · Theorems 1.2, 1.3 and 12.7','2501.07864');
const repFields={...constCurv,
 ricci:q('If $d=\\dim(G/K)$, eigenvalues are $-1/2$ on $\\mathfrak p$ and $0$ on $V$, so $|\\mathrm{Ric}|^2=d/4$.','设 $d=\\dim(G/K)$，则 $\\mathfrak p$ 上的特征值为 $-1/2$，$V$ 上为 $0$，故 $|\\mathrm{Ric}|^2=d/4$。'),
 range:q('$R=-\\dim(G/K)/2$ everywhere.','$R$ 恒为 $-\\dim(G/K)/2$。')
};
const repOpts={...hom,ric:'nonpositive',status:'preprint',keywords:'representation orthogonal symmetric Lie algebra homogeneous type III almost Kähler'};
add(220,'murphy-nagy-representations','homogeneous',['Expanders from faithful representations','忠实表示构造的齐性膨胀子'],'(V\\rtimes_\\pi G)/K','d+v≥4','4+','V ⋊ G','Murphy & Nagy','2025',
 ['Take a simple real Lie algebra of noncompact type, its Cartan splitting $\\mathfrak k+\\mathfrak p$, and a faithful representation on $V$. Here $G$ is simply connected and $K$ is the connected subgroup of $\\mathfrak k$.','取非紧型实单李代数及其 Cartan 分解 $\\mathfrak k+\\mathfrak p$，再取其在 $V$ 上的忠实表示。这里 $G$ 单连通，$K$ 是对应于 $\\mathfrak k$ 的连通子群。'],
 ['Choose the background metric making $\\mathfrak k$ skew and $\\mathfrak p$ symmetric. Write the representation trace form as $\\mu B$ for Killing form $B$.','选取使 $\\mathfrak k$ 斜对称、$\\mathfrak p$ 对称的背景度量。设表示迹形式为 $\\mu B$，其中 $B$ 为 Killing 形式。'],
 'g=h_V+(1+2\\mu)B|_{\\mathfrak p},\\qquad D=\\tfrac12 I_V\\oplus0',[mn],repFields,repOpts);
add(221,'three-symmetric-expander','homogeneous',['Almost Kähler three-symmetric spaces of type III','III 型殆 Kähler 三对称空间'],'(V\\rtimes_\\pi G)/K','2m≥4','4+even','V ⋊ G','Murphy & Nagy','2025',
 ['Restrict to admissible representations for irreducible type III spaces in Table 1. The compatible invariant almost Kähler metric gives the distinguished expander.','取表 1 中不可约 III 型空间对应的容许表示。相容不变殆 Kähler 度量给出相应膨胀子。'],
 ['This subclass of the representation construction has a distinguished almost complex structure $J$. The almost Kähler condition requires the fundamental two-form to be closed.','该表示构造的子类有指定的殆复结构 $J$。殆 Kähler 条件要求基本二形式闭合。'],
 'd\\omega_J=0,\\qquad D|_V=I_V/2,\\qquad D|_{\\mathfrak p}=0',[mn],{...repFields,
 rigidity:q('Within the invariant family of Theorem 1.2 the almost Kähler choice is unique up to normalization.','在定理 1.2 的不变度量族中，经过归一化，殆 Kähler 度量唯一。')
 },repOpts);
add(222,'damek-ricci-expander','homogeneous',['Damek–Ricci spaces with three-dimensional centre','三维中心的 Damek–Ricci 空间'],'N_{4m,3}\\rtimes\\mathbb R','4m+4, m≥1','8+4','Solvable','Damek & Ricci','—',
 ['Use an H-type algebra with horizontal dimension $4m$ and centre dimension three. The one-dimensional Einstein extension includes quaternionic hyperbolic space.','取水平维数 $4m$、中心维数三的 H 型李代数。一维 Einstein 扩张包括四元数双曲空间。'],
 ['For the unit extension vector $T$, the eigenvalues of $\\operatorname{ad}_T$ are $a$ on horizontal vectors and $2a$ on the centre. Use the H-type bracket with $J_Z^2=-4a^2|Z|^2I$.','沿扩张单位向量 $T$，$\\operatorname{ad}_T$ 在水平空间及中心上的特征值为 $a,2a$。H 型括号满足 $J_Z^2=-4a^2|Z|^2I$。'],
 'a^2=1/(8m+24),\\qquad \\mathrm{Ric}=-g/2,\\qquad f=0',[jpw,stab],{...constCurv,
 range:q('Exactly $\\{-2m-2\\}$.','恰为 $\\{-2m-2\\}$。'),
 ricci:q('All Ricci eigenvalues equal $-1/2$ and $|\\mathrm{Ric}|^2=m+1$.','全部 Ricci 特征值为 $-1/2$，且 $|\\mathrm{Ric}|^2=m+1$。'),
 sectional:q('For horizontal unit $U$ and central unit $Z$, $K(T,U)=-a^2$ and $K(T,Z)=-4a^2$.','对水平单位向量 $U$ 和中心单位向量 $Z$，有 $K(T,U)=-a^2$ 和 $K(T,Z)=-4a^2$。'),
 stability:q('Strict linear stability holds for the normalized flow by Theorem 1.7(5b).','由定理 1.7(5b)，在归一化流下严格线性稳定。',2)
 },{mode:'strict',ric:'negative',signs:{scalar:'negative',pic:'fails'},keywords:'H-type harmonic solvmanifold rank one Einstein'});
add(223,'thompson-einstein-branch','cohom',['Thompson’s inhomogeneous Einstein branch','Thompson 非齐性 Einstein 分支'],'\\mathbb R\\times S','n≥4','4+','S','Adam Thompson','2023',
 ['Exactly one member of the one-parameter family of deformations of the Einstein extension is itself Einstein. It is inhomogeneous and complete.','Einstein 扩张的单参数变形族中恰有一个成员仍为 Einstein 度量。该度量非齐性且完备。'],
 thMetric,thFormula+',\\qquad f=0',[th],{
 ricci:q('$\\mathrm{Ric}=-g/2$, hence $|\\mathrm{Ric}|^2=n/4$.','$\\mathrm{Ric}=-g/2$，故 $|\\mathrm{Ric}|^2=n/4$。'),
 range:q('$R=-n/2$ identically.','$R$ 恒为 $-n/2$。'),
 sectional:thSection,
 infinity:q('On a cocompact lattice quotient the two end models are an Einstein solvmanifold quotient and a space of constant negative curvature.','取余紧格子商后，两端的模型分别为 Einstein 可解流形的商和常负曲率空间。'),
 sectionalEnd:q('The constant-curvature end has limiting $K=-1/[2(n-1)]$.','常曲率端的极限截面曲率为 $-1/[2(n-1)]$。')
 },{ric:'negative',signs:{scalar:'negative',pic:'fails'},keywords:'inhomogeneous Einstein solvmanifold lattice cusp'});
const bm=ref('Bernstein & Mettler · Two-dimensional gradient Ricci solitons revisited · Theorem 1','1303.6854');
const prod=ref('Firester & Tsiamis · Cohomogeneity two Ricci solitons with sub-Euclidean volume · product calculation, Proposition 3.4','2408.13982');
add(224,'opposite-cones-product','classic',['Product of two cone expanders with opposite signs','异号二维锥膨胀子的乘积'],'\\mathbb R^2\\times\\mathbb R^2','4','4','SO(2) × SO(2)','Product construction','—',
 ['Choose smooth expanding surfaces with respective cone angles $2\\pi c$ and $2\\pi d$, $0<c<1<d$. The two summands of the scalar curvature have opposite signs.','取锥角为 $2\\pi c$ 和 $2\\pi d$ 的光滑二维膨胀子，$0<c<1<d$。两因子对标量曲率的贡献异号。'],
 ['Both factors are at the same soliton scale. Write $u=R_c$, $v=R_d$ and normalize the two potentials to vanish at the tips.','两因子的孤立子尺度相同。记 $u=R_c$，$v=R_d$，两个势函数分别在顶点归零。'],
 'g=g_c\\oplus g_d,\\quad f=f_c+f_d,\\quad R=(1/c-1)e^{f_c}+(1/d-1)e^{f_d}',[bm,prod],{
 ricci:q('Eigenvalues $u/2,v/2$ each occur twice.','特征值 $u/2,v/2$ 各出现两次。',1,2),
 operator:q('Eigenvalues are $u/2,v/2$ and four zeros from mixed planes.','特征值为 $u/2,v/2$ 及来自混合平面的四个零。',1,2),
 sectional:q('At each point the full range is $[v/2,u/2]$, with equality on the two factors.','每一点的全部取值恰为 $[v/2,u/2]$，两因子分别实现端点。',1,2),
 range:q('Exactly $(1/d-1,1/c-1)$, since each summand tends to zero only at infinity.','两个分量都只在无穷远趋于零，故值域恰为 $(1/d-1,1/c-1)$。',1,2),
 pic:q('Weak PIC fails since the scalar curvature is negative at some points.','部分点的标量曲率为负，故不满足弱 PIC。',1,2),
 scalarEnd:q('If both radii diverge then $R\\to0$. Holding one point fixed leaves the scalar curvature of that factor as the limit.','两径向距离同时发散时 $R\\to0$。固定其中一点时，极限为该因子在该点的标量曲率。',1,2),
 cone:q('The metric blow-down is a product of two flat cones. It has two singular axes.','度量吹降为两个平坦锥的乘积，有两条奇异轴。',1,2),
 volume:q('The normalized asymptotic volume ratio is $cd$ by integration on the product cone.','在乘积锥上积分得到归一化渐近体积比 $cd$。',1,2)
 },{kahler:true,end:'cone',avr:'cd',ric:'mixed',signs:{sectional:'mixed',operator:'mixed',pic:'fails',scalar:'mixed'},keywords:'cone angle product scalar curvature sign change'});
})();
