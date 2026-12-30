/* Toric steady solitons on C^2.  The atlas potential is f = -F in Zhang's conventions.
   Use v2 for the theorem numbers. The asymptotic curvature and spectrum arguments
   below are deductions from the moment estimates, not attributed to the preprint. */
(()=>{
'use strict';
const t=String.raw;
const src=(name,page)=>({label:'W. Zhang · Complete Kähler Steady Solitons on Complex Surfaces with Nonnegative Bisectional Curvature · '+name+' (preprint, v2)',url:'https://arxiv.org/pdf/2612.24669v2#page='+page});
const construction=src('Definitions 6.1–6.2 and Theorem 6.3',53);
const asymptotics=src('Proposition 6.9 and its proof, pp. 60–64',60);
const stability={label:'L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · Theorem A (preprint)',url:'https://arxiv.org/pdf/2609.21472#page=1'};
const classification=src('Theorem 1.1(iii), Figure 1 and Lemma 5.13',3);
const positive=src('Proposition 2.5 and Lemmas 2.6, 6.14',7);
const space=t`\mathbb C^2`;
const matrix=t`$P=\begin{pmatrix}A&B\\B&D\end{pmatrix}>0,\ Q=P^{-1},\ e=(1,1)^t,\ 4e^tQe=1$.`;
const angles=t`$x\in[0,\infty)^2,\ \theta_i\in\mathbb R/2\pi\mathbb Z$.`;
const equation=t`$\log\det G+2e^t\nabla U=\lambda^t x+\log\det Q$.`;
const metric=t`$G=D^2U,\ H=G^{-1},\ \lambda=2Qe,\ f=-\lambda^t x$.`;
const weights=t`$\lambda_1=2(D-B)/\det P,\quad \lambda_2=2(A-B)/\det P,\quad \lambda_1+\lambda_2=1/2$.`;
const cone=t`$\cos\beta=-B/\sqrt{AD}$.`;
const R=t`$R=1-\lambda^t H\lambda,\quad 0<R\le1$.`;
const vol=t`$\operatorname{Vol}B_r(0)=2\pi^2\beta\sqrt{\det P}\,r^2+O(r)$.`;
const ends=t`$x_i\ge x_j=t,\ T=P_{jj},\ q=Q_{ii},\ h=Q_{ij}/q,\ u=x_i+ht,\ C=T(1-e^{-2t/T})$.`;
const gC=t`$g_c=C^{-1}dt^2+C(d\theta_j-h\,d\theta_i)^2$.`;
const metricEnd=t`$g=q\,du^2+q^{-1}d\theta_i^2+g_c+O(e^{-a x_i})$.`;
const K=t`$k=-C''/2=2e^{-2t/T}/T$.`;
const scalar=t`$R=4e^{-2t/T}/T+O(e^{-a x_i})$.`;
const cluster=t`$[0,4/\min(A,D)]$.`;
const fs=t`$\sigma(-\Delta_f)=\sigma_{\mathrm{ess}}(-\Delta_f)=[1/4,\infty)$.`;
const conjugate=t`$-\Delta_f=-\Delta+\nabla_{\nabla f}$`;
const V=t`$V=(1+R)/4$.`;
const tensor=t`$\sigma_{\mathrm{ess}}(-\Delta_f-2\mathring R)=[\delta,\infty),\quad\delta=1/4-1/\min(A,D)$.`;
const vector=t`$\psi=e^{-x_1/A}+e^{-x_2/D}$.`;
const trial=t`$\chi((u-L^2)/L)\eta(t/L)e^{i\xi u}e^{-t/T}g_c$.`;
const common={
 scalar:[t`${R} Use Zhang’s $F=-f$ and the Gram matrix $H$ of the rotation fields.`,
  t`${R} 这里使用张文的 $F=-f$ 和旋转场的 Gram 矩阵 $H$。`,[1]],
 range:[t`$R(M)=(0,1]$. Atlas calculation. On an interior ray $H\to P$ and $\lambda^tP\lambda=1$, so the infimum is zero. The maximum occurs exactly where the soliton field vanishes. This is the origin if both weights are nonzero, and the entire coordinate axis of the zero weight otherwise.`,
  t`$R(M)=(0,1]$。本站推导。沿内部射线 $H\to P$ 且 $\lambda^tP\lambda=1$，故下确界为零。最大值恰在孤立子向量场为零处取得。两权均非零时只有原点，一权为零时为相应的整条坐标轴。`,[1]],
 cone:[t`The full spatial blow-down is the Euclidean sector of angle $\beta$, ${cone} In moment coordinates it is the quadrant with metric $Q$. The torus orbits have uniformly bounded diameter.`,
  t`空间吹降收敛到开角为 $\beta$ 的欧氏扇形，${cone} 在矩坐标中即带度量 $Q$ 的第一象限。环面轨道的直径一致有界。`,[1,2]],
 volume:[t`${vol} Atlas calculation. The distance from the origin is $|x|_Q+O(1)$ uniformly by the proof of Proposition 6.9. Integrate $dx\,d\theta$ over the moment sector between the corresponding inner and outer radii, using $y=Q^{1/2}x$ and $dx=\sqrt{\det P}\,dy$.`,
  t`${vol} 本站推导。由命题 6.9 的证明，至原点的距离一致等于 $|x|_Q+O(1)$。用相应内外半径的扇形夹住球的矩像，对 $dx\,d\theta$ 积分，其中 $y=Q^{1/2}x$，$dx=\sqrt{\det P}\,dy$。`,[2]],
 infinity:[t`Each half of the moment quadrant has a local product expansion. Atlas calculation. For $\{i,j\}=\{1,2\}$ set ${ends} Then ${gC} ${metricEnd} Indeed Proposition 6.9 gives $G=Q+\operatorname{diag}(\Phi''_{P_{\ell\ell}}(x_\ell))+O(e^{-a(x_1+x_2)})$ to every fixed derivative order, with $\Phi''_T(t)=1/C-1/T$. Drop the exponentially small $i$ entry and complete the square. The angle differential is single-valued even for nonintegral $h$. Near $t=0$, in polar radius $\sqrt{2t}$, the same estimate holds in smooth coordinates. The moment error is smooth and matrix inversion inserts $H$ on both sides of that error, so each singular angular differential appears multiplied by $t$. This yields the expansion through two derivatives for some $a>0$.`,
  t`矩象限的两半分别有局部直积展开。本站推导。对 $\{i,j\}=\{1,2\}$ 取 ${ends} 则 ${gC} ${metricEnd} 命题 6.9 给出 $G=Q+\operatorname{diag}(\Phi''_{P_{\ell\ell}}(x_\ell))+O(e^{-a(x_1+x_2)})$，对任意固定阶导数亦成立，其中 $\Phi''_T(t)=1/C-1/T$。略去指数小的第 $i$ 项后配方即得。即使 $h$ 非整数，角微分的组合仍单值。在 $t=0$ 附近用极径 $\sqrt{2t}$ 对应的光滑坐标，矩方向误差光滑，求逆时误差两侧各乘逆矩阵，使奇异的角微分各带一个因子 $t$。因此上述展开及其前两阶导数估计对某个 $a>0$ 成立。`,[2]],
 scalarEnd:[t`The cluster set of $R$ at infinity is ${cluster} Atlas calculation. In the end notation above the cigar factor has Gauss curvature ${K} Hence ${scalar} Fixing $t$ gives every positive value in the indicated interval as a limit. Letting both moments diverge gives zero.`,
  t`标量曲率在无穷远的聚值集是 ${cluster} 本站推导。沿用末端展开记号，雪茄因子的 Gauss 曲率为 ${K} 故 ${scalar} 固定 $t$ 得上述区间内每个正值为极限，两矩坐标同时趋于无穷得零。`,[2]],
 ricciEnd:[t`Atlas calculation. Up to $O(e^{-a x_i})$ the real Ricci eigenvalues are $(0,0,k,k)$, by the same product expansion. Here ${K}`,
  t`本站推导。由同一直积展开，实 Ricci 特征值为 $(0,0,k,k)$，误差为 $O(e^{-a x_i})$，其中 ${K}`,[2]],
 operatorEnd:[t`Atlas calculation. Up to $O(e^{-a x_i})$ the curvature operator has eigenvalues $(0,0,0,0,0,k)$ and $|\mathrm{Rm}|^2=4k^2$ from the single curved factor. The sectional extrema are $0,k$ to the same accuracy.`,
  t`本站推导。由唯一弯曲的因子得曲率算子特征值为 $(0,0,0,0,0,k)$ 且 $|\mathrm{Rm}|^2=4k^2$，误差为 $O(e^{-a x_i})$。截面曲率的两端值分别为 $0,k$，误差同阶。`,[2]],
 functionSpectrum:[t`${fs} Atlas calculation. Act on $L^2(e^{-f}dV_g)$ by ${conjugate}. Multiplication by $e^{-f/2}$ conjugates this operator to $-\Delta+V$ with ${V} Since $R>0$, the threshold cannot be an eigenvalue. For any $\xi\in\mathbb R^2$, localize $e^{i\xi^t x}$ with a nonzero smooth cutoff supported on a moment ball of radius $L$ about $L^2 e$, dilated from a fixed unit ball. Here $H\to P$ with derivatives and $R\to0$ uniformly. On invariant functions $\Delta=\operatorname{div}_x(H\nabla_x)$, so after normalization the residual at $1/4+\xi^tP\xi$ tends to zero. The supports escape compact sets.`,
  t`${fs} 本站推导。在 $L^2(e^{-f}dV_g)$ 上取 ${conjugate}。乘以 $e^{-f/2}$ 后共轭为 $-\Delta+V$，其中 ${V} 因 $R>0$，谱底不是特征值。对任意 $\xi\in\mathbb R^2$，取单位球内非零光滑紧支函数，平移伸缩到以 $L^2 e$ 为心、半径 $L$ 的矩坐标球，用其截断 $e^{i\xi^t x}$。其上 $H$ 连同导数一致趋于 $P$，$R$ 一致趋零。不变函数上 $\Delta=\operatorname{div}_x(H\nabla_x)$，故归一化后在 $1/4+\xi^tP\xi$ 的残差趋零，支集逃离任意紧集。`,[2]],
 tensorSpectrum:[t`${tensor} Atlas calculation on weighted symmetric two-tensors. Use $e^{-f/2}$ to conjugate as in the function spectrum. This gives the rough Laplacian with sign $-\Delta$ plus $V-2\mathring R$, where $\mathring R(g)=\mathrm{Ric}$. Put $W=V-2\lambda_{\max}(\mathring R)$ and ${vector} By Kato’s inequality and the scalar ground state identity the quadratic form dominates the integral of $[(-\Delta+W)\psi/\psi]|h_0|^2$ for every compactly supported tensor $h_0$. At infinity this quotient has lower limit at least $\delta$. Indeed if both moments diverge, $W\to1/4$ and $\Delta e^{-x_j/T}/e^{-x_j/T}\to1/T$ for each $j$. If $t=x_j$ stays bounded, the other exponential is negligible and the product expansion gives $W=1/4-3e^{-2t/T}/T+o(1)$, since $\lambda_{\max}(\mathring R)=k+o(1)$. On the model $\Delta e^{-t/T}/e^{-t/T}=(1-3e^{-2t/T})/T$. This proves the exterior lower bound for the essential spectrum. For the reverse inclusion take $T=\min(A,D)$ and use ${trial} Here $\chi,\eta$ are smooth compactly supported cutoffs equal to one near zero. On the local product $g_c$ is parallel and $\mathring R(g_c)=k g_c$. Thus the uncut expression solves the model equation at $\delta+\xi^2/q$. The normalized cutoff errors are $O(1/L)$ in $u$ and exponentially small in $t$ on the support of $\eta'$. The metric errors are exponentially small there and throughout the support since $x_i=L^2+O(L)$. The tensors descend under the angle periods and are smooth at $t=0$. This gives a Weyl sequence for every real $\xi$.`,
  t`${tensor} 本站推导。加权对称二阶张量算子经与函数谱相同的 $e^{-f/2}$ 共轭得到粗 Laplace 算子 $-\Delta$ 加 $V-2\mathring R$，约定 $\mathring R(g)=\mathrm{Ric}$。取 $W=V-2\lambda_{\max}(\mathring R)$ 及 ${vector} 由 Kato 不等式和标量基态恒等式，任一紧支张量 $h_0$ 的二次型下界为 $[(-\Delta+W)\psi/\psi]|h_0|^2$ 的积分。该商在无穷远的下极限至少为 $\delta$。事实上，两矩坐标均发散时 $W\to1/4$，且各项 $\Delta e^{-x_j/T}/e^{-x_j/T}\to1/T$。若 $t=x_j$ 有界，另一指数项可略，由直积展开有 $\lambda_{\max}(\mathring R)=k+o(1)$，故 $W=1/4-3e^{-2t/T}/T+o(1)$。模型上 $\Delta e^{-t/T}/e^{-t/T}=(1-3e^{-2t/T})/T$，即得本质谱的外域下界。反向取 $T=\min(A,D)$，使用 ${trial} 其中 $\chi,\eta$ 是零附近为一的光滑紧支截断函数。局部直积中 $g_c$ 平行且 $\mathring R(g_c)=k g_c$，故未截断的表达式在 $\delta+\xi^2/q$ 处满足模型特征方程。归一化后 $u$ 方向截断误差为 $O(1/L)$，$t$ 方向在 $\eta'$ 的支集上指数小。整个支集上 $x_i=L^2+O(L)$，故度量误差亦指数小。该张量在角周期下单值且在 $t=0$ 光滑。于是每个实数 $\xi$ 都给出 Weyl 列。`,[2,3]],
 stability:[t`Linear stability on compactly supported symmetric two-tensors with measure $e^{-f}dV_g$ follows from Lavoyer–Thompson, Theorem A. The preprint uses the opposite sign for the potential.`,
  t`由 Lavoyer–Thompson 定理 A，在测度 $e^{-f}dV_g$ 下对紧支对称二阶张量线性稳定。该文势函数与本站符号相反。`,[3]],
 fullIndex:[t`Zero for the negative directions of $-\Delta_f-2\mathring R$ on all compactly supported symmetric two-tensors, by the stated stability theorem.`,
  t`由上述稳定性定理，$-\Delta_f-2\mathring R$ 在所有紧支对称二阶张量上的负方向指标为零。`,[3]],
 gap:[t`The tensor essential threshold vanishes exactly when one tip weight vanishes. Atlas calculation. $P\lambda=2e$ and $\lambda^tP\lambda=1$ give $P_{jj}\ge4$ by Cauchy–Schwarz. Equality holds exactly when $\lambda$ is parallel to the $j$th coordinate vector. Then stability is non-strict. A positive essential threshold alone leaves possible discrete spectrum below it.`,
  t`张量本质谱底为零当且仅当原点有零权。本站推导。由 $P\lambda=2e$ 及 $\lambda^tP\lambda=1$ 用 Cauchy–Schwarz 不等式得 $P_{jj}\ge4$，等号恰在 $\lambda$ 平行于第 $j$ 个坐标向量时成立，此时线性稳定但无正谱隙。本质谱底为正时，仍须另查其下的离散谱。`,[2,3]]
};
for(const acute of [true,false]){
 const id=acute?'STZ01':'STZ02',slug=acute?'zhang-acute-sector':'zhang-obtuse-sector';
 const branch=acute?t`$B<0,\ A\ne D$`:t`$B>0$`;
 const data={id,slug,type:'steady',group:'steady',family:'kahler',dim:'4',fits:'4',compact:false,kahler:true,gradient:true,space,spaceTex:space,symmetry:'T²',authors:'Wenjia Zhang',status:'preprint',year:'2026',recordedBy:'Wen-Qi Li',refs:[],
  name:acute?['Zhang · acute sectors with unequal weights','Zhang · 不等权锐角扇形稳态孤立子']:['Zhang · obtuse sectors','Zhang · 钝角扇形稳态孤立子'],
  summary:acute?[t`Every pair of aperture $0<\beta<\pi/2$ and tip Ricci ratio $\rho>1$ occurs. The equal-weight edge belongs to the Kähler flying wings, the ray edge to the Apostolov–Cifarelli family and the right angle to cigar products.`,
    t`任意开角 $0<\beta<\pi/2$ 和原点 Ricci 特征值比 $\rho>1$ 均可实现。等权边对应 Kähler 飞翼，射线边对应 Apostolov–Cifarelli 族，直角边对应两雪茄之积。`]:
    [t`A complete toric family with $\pi/2<\beta<\pi$ and holomorphic bisectional curvature of both signs. The origin can have two positive weights, a zero weight or weights of opposite signs.`,
    t`开角 $\pi/2<\beta<\pi$ 的完备环面不变族，全纯双截曲率正负兼有。原点可有两个正权、一个零权或两个异号权。`],
  metric:[t`Take ${matrix} Here ${branch}. In moment and angle coordinates ${angles} Set ${metric} The end-normalized symplectic potential in Zhang’s Theorem 6.3 solves ${equation}`,
    t`取 ${matrix} 此处要求 ${branch}。矩坐标和角坐标为 ${angles} 令 ${metric} 张文在末端归一化的辛势满足 ${equation}`],
  formula:t`g=dx^tG\,dx+d\theta^t H\,d\theta,\quad f=-\lambda^tx,\quad \cos\beta=-B/\sqrt{AD}`,
  keywords:'toric steady Kähler sector aperture moment quadrant Zhang bisectional tip weights',
  related:acute?['zhang-obtuse-sector','kahler-flying-wing','ac-steady-cao','cigar-product']:['zhang-acute-sector','ac-steady-nut','cigar-product']
 };
 const signs={scalar:'positive',precision:'exact',sectional:acute?'positive':'mixed',operator:acute?'nonnegative':'mixed',pic:acute?'weak':'fails',pic1:acute?'weak':'fails',pic2:acute?'weak':'fails'};
 const fields=acute?{
  ricci:[t`Positive definite. At the origin the real spectrum is $(\lambda_1,\lambda_1,\lambda_2,\lambda_2)$ with ${weights} Up to interchanging coordinates, $(\lambda_1,\lambda_2)=(1,\rho)/(2+2\rho)$.`,
    t`正定。原点处实谱为 $(\lambda_1,\lambda_1,\lambda_2,\lambda_2)$，其中 ${weights} 交换坐标后可取 $(\lambda_1,\lambda_2)=(1,\rho)/(2+2\rho)$。`,[1,4]],
  sectional:['Every real two-plane has positive sectional curvature by Theorem 6.3.','定理 6.3 给出所有实二平面的截面曲率严格正。',[1]],
  operator:[t`Positive on real $(1,1)$-forms by Proposition 2.5 and Lemma 2.6. Strict sectional positivity excludes splitting. The real kernel is the two-dimensional complementary Kähler block.`,
    t`由命题 2.5 和引理 2.6，实 $(1,1)$ 块正定，因为严格正截面曲率排除分裂。实核为二维的正交补块。`,[5]],
  bisectional:['Positive holomorphic bisectional curvature follows by writing it as a sum of real sectional curvature terms, with the holomorphic sectional case included.','全纯双截曲率可写成实截面曲率项之和，故严格正，也包含两复直线重合的情形。',[1]],
  pic:['The nonnegative curvature operator implies weak PIC2. A unitary frame gives equality for PIC by the Kähler identities.','非负曲率算子推出弱 PIC2。由 Kähler 恒等式，酉标架给出 PIC 的等号。',[5]],
  uniqueness:[t`The normalized pair $(\beta,\rho)$ determines the metric up to biholomorphic isometry among complete gradient steady Kähler surfaces with nonnegative holomorphic bisectional curvature and positive Ricci curvature. See Theorem 1.1(iii).`,
    t`在全纯双截曲率非负且 Ricci 正定的完备梯度稳态 Kähler 曲面中，归一化后 $(\beta,\rho)$ 唯一决定双全纯等距类，见定理 1.1(iii)。`,[4]]
 }:{
  ricci:[t`At the origin the real spectrum is $(\lambda_1,\lambda_1,\lambda_2,\lambda_2)$ with ${weights} Atlas calculation. Comparing $B$ with $\min(A,D)$ gives positive definite, rank two or indefinite Ricci at the origin according as $B$ is smaller, equal or larger. These are pointwise tests.`,
    t`原点处实谱为 $(\lambda_1,\lambda_1,\lambda_2,\lambda_2)$，其中 ${weights} 本站推导。当 $B$ 小于、等于或大于 $\min(A,D)$ 时，原点 Ricci 分别为正定、秩二或不定。此判别限于原点。`,[1]],
  bisectional:['On each coordinate axis the bisectional curvature of the tangent and normal complex lines is negative somewhere. Some pair of lines at the origin has positive bisectional curvature.','每条坐标轴上均有一点，切向与法向两复直线的全纯双截曲率为负。原点存在双截曲率为正的一对复直线。',[1]],
  sectional:['Atlas calculation. A negative orthogonal bisectional value is the sum of two real sectional values, so at least one is negative. Positive scalar curvature gives a positive plane at the same point.','本站推导。负的正交双截曲率是两个实截面曲率之和，故至少一个截面为负。由标量曲率正知同一点还有正截面。',[1]],
  operator:['Atlas calculation. The curvature operator is indefinite wherever sectional curvature takes both signs. Its kernel contains the real two-dimensional complement of the real $(1,1)$-forms.','本站推导。在截面曲率正负兼有的点，曲率算子不定。其核包含实 $(1,1)$ 形式的二维实正交补。',[1]],
  pic:['Negative orthogonal bisectional curvature violates weak PIC on a Kähler surface, hence also weak PIC1 and PIC2.','在 Kähler 曲面上，负的正交双截曲率排除弱 PIC，因而也排除弱 PIC1 和 PIC2。',[1,5]],
  uniqueness:[t`For fixed $P$, uniqueness in Theorem 6.3 concerns solutions of the moment equation with the specified facet behavior and end normalization of Definition 6.2. No classification by $(\beta,\rho)$ is asserted here.`,
    t`固定 $P$ 时，定理 6.3 的唯一性限于有指定侧面展开并满足定义 6.2 末端归一化的矩方程解。这里未按 $(\beta,\rho)$ 分类。`,[1]]
 };
 ATLAS_DATA.push(data);
 ATLAS_FACTS.push({id,ric:acute?'positive':'other',end:'other',mode:'linear',sources:acute?[construction,asymptotics,stability,classification,positive]:[construction,asymptotics,stability,src('Sign computation following Definition 6.12',65),positive],signs,
  fields:{...JSON.parse(JSON.stringify(common)),...fields}});
}

// The rank-one Kähler quotient uses only rank-two lattices and nontrivial holonomy.
const quotient=t`$(w,z)\sim(\chi(a)w,z+a),\ a\in\Lambda,\quad \Lambda\subset\mathbb C,\ \operatorname{rank}_{\mathbb Z}\Lambda=2$.`;
const geo=t`$w=\sinh(s/2)e^{i\theta},\quad s\ge0,\quad b=2\tanh(s/2)$.`;
const flat=t`$(\mathbb R_\theta\times\mathbb C)/(\Gamma_\chi)$`;
const locus=t`$E=\mathbb C/\Lambda,\ A=\operatorname{Area}(E)$.`;
const spect=t`$L=-\Delta_f-2\mathring R,\qquad \sigma(L)=[1/4,\infty)\cup\{|\xi|^2:\xi\in\Lambda^*\}$.`;
const dual=t`$\Lambda^*=\{\xi:\langle\xi,a\rangle\in2\pi\mathbb Z\ \forall a\in\Lambda\}$.`;
const transport=t`$F=-f,\quad\Delta_f F=1,\quad\Delta_f e^{-F/2}\le-e^{-F/2}/4$.`;
const qspace=t`(\mathbb C_{\rm cig}\times\mathbb C)/\Lambda`;
ATLAS_DATA.push({id:'STZ03',slug:'zhang-cigar-holonomy',type:'steady',group:'steady',family:'cohom',dim:'4',fits:'4',compact:false,kahler:true,gradient:true,space:qspace,spaceTex:qspace,symmetry:'T³',
 authors:'R. Hamilton (cigar) · A. Deruelle & W. Zhang (classification)',year:'2011 / 2026',recordedBy:'Wen-Qi Li',refs:[],
 name:['Cigar bundles over elliptic curves','椭圆曲线上的雪茄丛'],
 summary:[t`${quotient} The character $\chi:\Lambda\to S^1$ is nontrivial. The core is an elliptic curve. Trivial holonomy gives the direct product. A finite cover splits as a product exactly when $\chi$ has finite image.`,
  t`${quotient} 取非平凡特征 $\chi:\Lambda\to S^1$，中心为椭圆曲线。平凡特征给直积。存在分裂为直积的有限覆盖当且仅当 $\chi$ 的像有限。`],
 metric:[t`The action is free and properly discontinuous by translation in the flat coordinate. The character records the normal holonomy up to inversion. Passing to a finite cover restricts it to a finite-index sublattice. In Zhang’s rank-one classification a real linear term on the flat factor must vanish on $\Lambda$, hence everywhere. The normalization $R+|\nabla f|^2=1$ fixes the cigar scale at four.`,
  t`平坦坐标上的平移保证作用自由且正常不连续。法丛的平行移动由该特征或其逆给出。有限覆盖对应把特征限制在有限指数子格上。在 Zhang 的秩一分类中，平坦方向的实线性项须在 $\Lambda$ 上为零，因而恒零。归一化 $R+|\nabla f|^2=1$ 确定雪茄尺度为四。`],
 formula:t`g=\frac{4|dw|^2}{1+|w|^2}+|dz|^2,\qquad f=-\log(1+|w|^2)`,
 keywords:'flat line bundle elliptic curve holonomy lattice cigar quotient cohomogeneity one',related:['cigar-screw','steady-cigar-line','hamilton-cigar','cigar-calabi-yau']});
ATLAS_FACTS.push({id:'STZ03',ric:'nonnegative',end:'cylinder',mode:'linear',
 signs:{scalar:'positive',precision:'exact',sectional:'nonnegative',operator:'nonnegative',pic:'weak',pic1:'weak',pic2:'weak'},
 sources:[src('Theorem 1.1(ii) and Section 5.3',3),src('Appendix A.1',68),{label:'A. Deruelle · Steady gradient soliton with curvature in L¹ · Theorem 1.1',url:'https://arxiv.org/pdf/1101.0460#page=1'},stability,{label:'R. Bamler · Compactness theory of the space of super Ricci flows · Definitions 5.4–5.8 and 6.2',url:'https://arxiv.org/pdf/2008.09298'}],
 fields:{
 scalar:[t`$R=\operatorname{sech}^2(s/2)$ with $s$ the distance to the elliptic curve.`,t`$R=\operatorname{sech}^2(s/2)$，其中 $s$ 为到椭圆曲线的距离。`,[]],
 range:[t`$R(M)=(0,1]$. The maximum locus is the full elliptic curve.`,t`$R(M)=(0,1]$。最大值集为整条椭圆曲线。`,[]],
 ricci:[t`$(R/2,R/2,0,0)$. The flat factor gives the parallel kernel.`,t`$(R/2,R/2,0,0)$。平坦因子给出平行的核分布。`,[]],
 sectional:[t`$K_p\in[0,R(p)/2]$. Multiply the cigar curvature by the squared area of the projection of a unit plane onto that factor.`,t`$K_p\in[0,R(p)/2]$。将单位平面投影到雪茄因子，所得面积平方乘雪茄曲率即为截面曲率。`,[]],
 operator:[t`$R/2$ once and zero five times. Only the cigar area form contributes.`,t`$R/2$ 一重，零五重。只有雪茄面积形式有贡献。`,[]],
 pic:['Weak PIC2 follows from operator nonnegativity. Taking the two factor frames in succession gives equality for PIC.','曲率算子非负推出弱 PIC2。顺次取两个因子的标架即得 PIC 等号。',[]],
 odeSource:['Theorem 1.1(ii) and Appendix A.1 of Zhang give the quotients of complex Ricci rank one and the scale. Deruelle treats the nonnegatively curved class with integrable scalar curvature.','Zhang 的定理 1.1(ii) 和附录 A.1 给出 Ricci 复秩为一的商及尺度。Deruelle 处理非负截面曲率且标量曲率可积的情形。',[1,2,3]],
 odeSystem:[t`${geo} Thus $g=ds^2+b^2d\theta^2+|dz|^2$, $b'=1-b^2/4,\ b(0)=0,\ f'=-b/2$.`,
  t`${geo} 此时 $g=ds^2+b^2d\theta^2+|dz|^2$，$b'=1-b^2/4,\ b(0)=0,\ f'=-b/2$。`,[]],
 odeNorm:[t`$-b''/b=b'/2=R/2$, so $|\mathrm{Ric}|^2=R^2/2,\ |\mathrm{Rm}|^2=R^2$. All nonzero curvature eigenvalues decrease strictly for $s>0$ since $R'=-bR/2$.`,
  t`$-b''/b=b'/2=R/2$，故 $|\mathrm{Ric}|^2=R^2/2,\ |\mathrm{Rm}|^2=R^2$。因 $R'=-bR/2$，所有非零曲率特征值在 $s>0$ 上严格递减。`,[]],
 odeTip:[t`$b=s-s^3/12+O(s^5)$ and $R=1-s^2/4+s^4/24+O(s^6)$.`,t`$b=s-s^3/12+O(s^5)$，$R=1-s^2/4+s^4/24+O(s^6)$。`,[]],
 odeEnd:[t`$R=4e^{-s}-8e^{-2s}+12e^{-3s}+O(e^{-4s})$.`,t`$R=4e^{-s}-8e^{-2s}+12e^{-3s}+O(e^{-4s})$。`,[]],
 volume:[t`Atlas calculation. Set ${locus} The tube $\{s<r\}$ has volume $8\pi A\log\cosh(r/2)$. Integrating with density $2\pi A b\,ds$ gives $\int R\,dV=4\pi A$ and $\int|\mathrm{Rm}|^2dV=2\pi A$.`,
  t`本站推导。记 ${locus} 管状邻域 $\{s<r\}$ 的体积为 $8\pi A\log\cosh(r/2)$。用密度 $2\pi A b\,ds$ 积分得 $\int R\,dV=4\pi A$ 及 $\int|\mathrm{Rm}|^2dV=2\pi A$。`,[]],
 infinity:[t`The limiting cross-section is a flat three-torus ${flat}, with metric $4d\theta^2+|dz|^2$. The lattice $\Gamma_\chi$ is generated by $(2\pi,0)$ and $(\arg\chi(a),a)$ for $a\in\Lambda$.`,
  t`极限截面是平坦三维环面 ${flat}，度量为 $4d\theta^2+|dz|^2$。格 $\Gamma_\chi$ 由 $(2\pi,0)$ 及 $(\arg\chi(a),a)$（$a\in\Lambda$）生成。`,[]],
 cone:[t`The spatial blow-down is a ray. Each level has diameter at most $2\pi+\operatorname{diam}E$ by choosing nearest lifts on the flat torus.`,
  t`空间吹降为射线。在平坦环面上取最近提升，每个水平集的直径至多为 $2\pi+\operatorname{diam}E$。`,[]],
 tangent:[t`Atlas calculation with a pole on $E$. The collapsed backward tangent is a static line with Gaussian measures of variance $2|t|$.`,t`本站推导，基点取在 $E$ 上。塌缩反向切流为静态直线，配方差 $2|t|$ 的高斯测度。`,[5]],
 flim:[t`The lifted conjugate diffusion in the steady frame has generator $\Delta_f$. Here ${transport} At backward time $\tau=T|t|$ project to $(F-\tau)/\sqrt T$. Slice distortion is $O(T^{-1/2})$ by the level diameter bound and $|s-F|\le2\log 2$. Use the same Brownian motion for the projected martingale and the line. The squared increment error in expectation is at most $(2/T)\int_0^\infty e^{-v/4}\,dv$ from any starting point, since $(1-|\nabla F|)^2\le e^{-F/2}$. As in the Hamilton cigar calculation, this controls the averaged transport error for every rescaling sequence.`,
  t`稳态坐标中，提升的共轭扩散生成元为 $\Delta_f$。此时 ${transport} 反向时间 $\tau=T|t|$ 时投影到 $(F-\tau)/\sqrt T$。由水平集直径界及 $|s-F|\le2\log 2$ 得切片距离畸变为 $O(T^{-1/2})$。投影鞅与直线扩散使用同一布朗运动，因 $(1-|\nabla F|)^2\le e^{-F/2}$，从任一点出发的增量误差平方期望至多为 $(2/T)\int_0^\infty e^{-v/4}\,dv$。同雪茄条目的计算，这给出每个缩放序列的平均运输误差控制。`,[5]],
 functionSpectrum:[t`${fs} Atlas calculation for $-\Delta_f=-\Delta+\nabla_{\nabla f}$. Conjugation by $e^{-f/2}$ gives $-\Delta+(1+R)/4$. Positivity of $R$ excludes an eigenfunction at the threshold. Radial plane waves cut off on intervals of length $L$ about $s=L^2$ give Weyl sequences since $b'/b,R\to0$.`,
  t`${fs} 本站推导。乘以 $e^{-f/2}$ 共轭得 $-\Delta+(1+R)/4$。$R>0$ 排除谱底特征函数。在以 $s=L^2$ 为中心、长度 $L$ 的区间截断径向平面波，由 $b'/b,R\to0$ 得 Weyl 列。`,[]],
 tensorSpectrum:[t`${spect} Atlas calculation in $L^2(e^{-f}dV_g)$, with ${dual} In the same conjugation the cigar trace block has potential $1/4-3R/4$. All complementary blocks have potential at least $1/4$ since $\mathring R$ is nonpositive there. Radial waves give $[1/4,\infty)$ in the essential spectrum. Cigar trace Fourier modes $e^{im\theta+i\langle\xi,z\rangle}$ require $\chi(a)^m e^{i\langle\xi,a\rangle}=1$ for every $a\in\Lambda$. The radial operator $H=-\partial_s^2-(b'/b)\partial_s+1/4-3R/4$ has ground state $\psi=\operatorname{sech}(s/2)$. Hence $m\ne0$ costs at least $m^2/b^2\ge1/4$ in the quadratic form. For $m=0$, $\xi\in\Lambda^*$ and the radial operator is shifted by $|\xi|^2$. Before the shift, zero is the only spectral value below $1/4$, as proved below.`,
  t`${spect} 本站推导。取 $L^2(e^{-f}dV_g)$，记 ${dual} 同一共轭后，雪茄因子的迹块势为 $1/4-3R/4$。其余块上 $\mathring R$ 非正，故势至少为 $1/4$。径向平面波给出本质谱中的 $[1/4,\infty)$。迹块 Fourier 模式 $e^{im\theta+i\langle\xi,z\rangle}$ 要求对各 $a\in\Lambda$ 有 $\chi(a)^m e^{i\langle\xi,a\rangle}=1$。径向算子 $H=-\partial_s^2-(b'/b)\partial_s+1/4-3R/4$ 有基态 $\psi=\operatorname{sech}(s/2)$，故 $m\ne0$ 时角向项贡献至少 $m^2/b^2\ge1/4$。当 $m=0$ 时 $\xi\in\Lambda^*$，径向算子平移 $|\xi|^2$。平移前低于阈值的特征值仅有基态，证明见下。`,[]],
 gap:[t`The first positive tensor spectral value is $\min(1/4,\min_{0\ne\xi\in\Lambda^*}|\xi|^2)$. Atlas calculation. The potentials at infinity tend to $1/4$, so lower spectrum is discrete by exterior comparison. Divide a radial eigenfunction of $H$ by $\psi$ and call the result $y$. The ground state transform has form $-\partial_s^2-p\partial_s$ with $p=(\log(b\psi^2))'=(2-\cosh s)/\sinh s$. For a positive eigenvalue, $v=\sqrt b\,\psi y'$ is nonzero and square-integrable by the energy identity. Differentiating the radial equation gives $-v''+(p^2/4-p'/2)v=\lambda v$ with potential $1/4+3/(4\sinh^2s)$. Since $v=O(s^{3/2})$ at the core, integration with cutoffs at zero and infinity gives $\lambda\ge1/4$.`,
  t`张量正谱下端为 $\min(1/4,\min_{0\ne\xi\in\Lambda^*}|\xi|^2)$。本站推导。各块势在无穷远趋于 $1/4$，外域比较给出其下谱离散。把 $H$ 的径向特征函数除以 $\psi$ 记为 $y$，基态变换后的算子为 $-\partial_s^2-p\partial_s$，其中 $p=(\log(b\psi^2))'=(2-\cosh s)/\sinh s$。若特征值为正，则 $v=\sqrt b\,\psi y'$ 非零，由能量等式知其平方可积。对径向方程求导得 $-v''+(p^2/4-p'/2)v=\lambda v$，势为 $1/4+3/(4\sinh^2s)$。因中心附近 $v=O(s^{3/2})$，在零和无穷远截断积分得 $\lambda\ge1/4$。`,[]],
 stability:['Linearly stable by Lavoyer–Thompson, Theorem A. The unreduced weighted tensor operator has a zero mode.','Lavoyer–Thompson 定理 A 给出线性稳定性。未约化的加权张量算子有零模。',[4]],
 fullIndex:['Zero negative directions on all compactly supported symmetric two-tensors.','在全部紧支对称二阶张量上负方向指标为零。',[4]],
 fullNullity:[t`One in weighted $L^2$. Only $m=0,\ \xi=0$ and the radial ground state contribute. Undoing the conjugation gives $R\,g_{\rm cig}=2\mathrm{Ric}$, where $g_{\rm cig}$ is the curved metric block. This is the unreduced kernel.`,
  t`加权 $L^2$ 中为一。仅 $m=0,\ \xi=0$ 的径向基态有贡献。撤销共轭得到 $R\,g_{\rm cig}=2\mathrm{Ric}$，其中 $g_{\rm cig}$ 是弯曲因子的度量块。此处取未约化的核。`,[]]
 }});

})();

