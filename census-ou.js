/* Two original constructions supplied as manuscripts. Generalizations are nested
   under their sources. No private attachments or correspondence are included. */
(()=>{
'use strict';
const t=String.raw;
const check={label:'Atlas · Symbolic branch equations, integral bounds and vertex checks',url:'https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-ou.py'};
const ow={label:'J. Ou & G. Wu · Scalar curvature bounds and rigidity of Ricci shrinkers · Corollary 1.1 (background)',url:'https://arxiv.org/pdf/2611.07381#page=2'};
const wz={label:'X.-J. Wang & X. Zhu · Kähler–Ricci solitons on toric manifolds with positive first Chern class · Theorem 1.1',url:'https://maths-people.anu.edu.au/~wang/publications/2-AdvMath2004.pdf'};
const hm={label:'S. Hall & T. Murphy · On the linear stability of Kähler–Ricci solitons · twisted harmonic forms',url:'https://arxiv.org/pdf/1008.1023#page=9'};
const ln={label:'X. Li & L. Ni · Kähler–Ricci shrinkers and ancient solutions with nonnegative orthogonal bisectional curvature · Theorem 1.2 and Proposition 4.1',url:'https://arxiv.org/pdf/1903.02615#page=8'};
function add(entry,title,ric,precision,refs){
 const manuscript={title,name:'Jianyu Ou',discoverer:['Jianyu Ou','欧剑宇'],affiliation:['Xiamen University','厦门大学'],profile:'https://math.xmu.edu.cn/info/1082/41380.htm'};
 const d={...entry,manuscript,type:'shrinking',authors:manuscript.name,recordedBy:'Wen-Qi Li',extensionBy:'Wen-Qi Li',
  status:'unpublished',year:'',compact:true,gradient:true,space:entry.spaceTex,refs:[],family:entry.group,
  keywords:entry.keywords+' 欧剑宇 厦门大学 Xiamen University Li Wen-Qi'};
 const fields={},briefs={},signs={scalar:'positive',sectional:'mixed',operator:'mixed',pic:'fails',pic1:'fails',pic2:'fails',precision};
 ATLAS_DATA.push(d);
 ATLAS_FACTS.push({id:d.id,fields,briefs,sources:[ow,check,...refs],ric,end:'compact',mode:'unstable',signs});
 return (key,lead,en,zh,src=[])=>{
   fields[key]=[en,zh,src];briefs[key]=Array.isArray(lead)?lead:[lead,lead];
 };
}
{
const x=t`$q=|z_0|^2/|z|^2,\quad x=3q-1\in[-1,2]$`;
const metric=t`$g=2G,\quad G=e^\phi k+e^{2u}C+e^{2v}\Theta^2$`;
const connection=t`$\begin{gathered}\Theta=\sqrt2\,\eta/j+\sqrt p\,\zeta\\d\eta=\omega/3+j\sigma,\quad p=2/(9j^2)\end{gathered}$`;
const put=add({
 id:'SHOU7',slug:'ou-circle-shrinker',group:'real',originalDim:'7',dim:t`7+2\ell,\quad \ell\ge0`,fits:'7+odd',
 name:['Two shrinking branches on seven-dimensional circle bundles','七维圆丛上的两支梯度收缩子'],
 spaceTex:t`P_j\to\mathbb{CP}^2\times\mathbb{CP}^1`,symmetry:t`$U(1)\times U(2)\times U(2)$`,kahler:false,
 keywords:'circle bundle S2 S5 S² × S⁵ pinching Lyapunov Schmidt bifurcation cohomogeneity one 圆丛 分岔 标量曲率间隙 余齐性一',
 summary:[t`For each sufficiently large integer $j$, the principal circle bundle with Chern class $(1,j)$ carries two nonisometric, non-Einstein gradient shrinkers. For even $j$ they live on the same smooth manifold $S^2\times S^5$, with scalar curvature converging uniformly to $7/2$.`,
 t`对每个充分大的正整数 $j$，第一陈类为 $(1,j)$ 的主圆丛上都有两支互不等距的非 Einstein 梯度收缩子。沿偶数子列，底层光滑流形固定为 $S^2\times S^5$，标量曲率一致趋于 $7/2$。`],
 metric:[t`Use Fubini–Study metrics $H,C$ with $\mathrm{Ric}_H=H$, $\mathrm{Ric}_C=2C$ and forms $\omega,\sigma$. On the first factor set ${x}. The manuscript uses the following metric and connection.`+'\n\n'+metric+'\n\n'+connection+'\n\n'+t`Here $k=H+O(p^2)$, $\zeta=O(p)$, $\phi=f-2u-v$ and $F=7/2+f$ is normalized by $R+|\nabla F|^2=F$. The small parameter belongs to equations on $\mathbb{CP}^2$. The bundle uses its discrete values. Smoothness and compactness imply completeness.`,
 t`两因子的 Fubini–Study 度量 $H,C$ 满足 $\mathrm{Ric}_H=H$、$\mathrm{Ric}_C=2C$，相应的形式记为 $\omega,\sigma$。在第一因子上取 ${x}。原稿采用以下度量与联络。`+'\n\n'+metric+'\n\n'+connection+'\n\n'+t`这里 $k=H+O(p^2)$、$\zeta=O(p)$、$\phi=f-2u-v$，且 $F=7/2+f$ 满足 $R+|\nabla F|^2=F$。小参数用于固定在 $\mathbb{CP}^2$ 上的方程，圆丛只取其离散值。光滑紧致性保证完备性。`],
 formula:t`f^\pm=\pm\tfrac52 p x+O_{C^2}(p^2)`
},['Gradient Ricci shrinkers on seven-dimensional circle bundles','七维圆丛上的梯度收缩 Ricci 孤立子'],'positive','partial',[]);
const R=t`$R_\pm=\tfrac72\pm a_jx+O(j^{-4}),\qquad a_j=5/(9j^2)$`;
put('scalar',R,t`The manuscript obtains ${R} from $R=7/2+f-|\nabla f|^2$. The error is uniform. In particular $R>3$ for large $j$.`,
 t`原稿由 $R=7/2+f-|\nabla f|^2$ 得到 ${R}，余项一致。特别地，充分大的 $j$ 满足 $R>3$。`);
const ends=t`$\begin{aligned}\min R_+&=\tfrac72-a_j+O(j^{-4})\\\max R_+&=\tfrac72+2a_j+O(j^{-4})\\\min R_-&=\tfrac72-2a_j+O(j^{-4})\\\max R_-&=\tfrac72+a_j+O(j^{-4})\end{aligned}$`;
put('range',t`$\operatorname{osc}R_\pm=5/(3j^2)+O(j^{-4})$`,
 ends+'\n\n'+t`The distinct minima separate the branches. The atlas also locates the extrema. The remainder in $R$ is $O(p^2)$ in $C^2$ on the fixed first factor. Along $q=\cos^2\theta$ its derivative vanishes at both ends by invariance. Dividing by $\sin(2\theta)$ therefore gives a uniform $O(p^2)$ derivative in $q$. Thus $R_+$ increases strictly from $q=0$ to $1$ and $R_-$ decreases. At either end $df=0$, so $R=F$.`,
 ends+'\n\n'+t`最小值不同，故两支不等距。本站进一步确定极值位置。固定第一因子上 $R$ 的余项在 $C^2$ 中为 $O(p^2)$。沿 $q=\cos^2\theta$，由不变性知余项对 $\theta$ 的导数在两端消失，故除以 $\sin(2\theta)$ 后，对 $q$ 的导数仍一致为 $O(p^2)$。因此 $q$ 从零到一时，$R_+$ 严格递增，$R_-$ 严格递减。两端均有 $df=0$，故 $R=F$。`);
const eigen=t`$\begin{gathered}\rho_i^\pm=\tfrac12\mp\tfrac{5p}{4}\lambda_i+O(p^{3/2})\\(\lambda_i)=((1-2q)^{[2]},(-q)^{[2]},0^{[3]})\end{gathered}$`;
put('ricci',t`$\mathrm{Ric}^{\sharp}=\tfrac12 I+O(j^{-2})$`,
 t`Atlas calculation. In an adapted orthonormal frame the eigenvalues, as a multiset with real multiplicities in brackets, satisfy`+'\n\n'+eigen+'\n\n'+t`On the Hopf sphere the Hessian of $3q-1$ restricted to horizontal vectors and scaled by $1/6$ has the two indicated double eigenvalues. The horizontal Hessian of $f$ uses $e^\phi k=H+O(p)$. A mixed circle component includes $df$ and $\sqrt p\,(\omega+d\zeta)$, and the vertical block is $O(p^2)$ since it pairs $df$ with $du,dv$. This gives a uniform estimate even as the circle collapses.`,
 t`本站计算。按重集列出特征值，方括号为实重数。`+'\n\n'+eigen+'\n\n'+t`在 Hopf 球面上将 $3q-1$ 的 Hessian 限制到水平空间，再乘以 $1/6$，得到上述两个二重特征值。$f$ 的水平 Hessian 用 $e^\phi k=H+O(p)$ 计算。圆周混合分量含有 $df$ 与 $\sqrt p\,(\omega+d\zeta)$，竖直块只涉及 $df$ 和 $du,dv$ 的配对，故为 $O(p^2)$。此估计在圆周塌缩时仍一致。`);
const sect=t`$K_g(X,Y)=-\tfrac12(\nabla^2_h u+du\otimes du)(X,X),\qquad h=e^\phi k$`;
put('sectional',['Mixed planes have both signs','混合平面有正负两种符号'],
 t`Atlas calculation. Take $G$-unit horizontal lifts from the first and second factors respectively. The connection curvature has no mixed block, so the warped product formula gives ${sect}. The manuscript gives $u=p(1/4+b_\pm x)+O_{C^2}(p^2)$ with $b_+=5/12$, $b_-=-5/4$. At $q=0$ choose the complex normal direction, and at $q=1$ any first-factor direction. The leading values are $-pb_\pm/2$ and $pb_\pm/2$, respectively. Testing these planes also gives both signs for the curvature operator.`,
 t`本站计算。分别取两个因子的水平提升 $X,Y$，按 $G$ 归一。联络曲率无混合块，由翘曲积公式得 ${sect}。原稿给出 $u=p(1/4+b_\pm x)+O_{C^2}(p^2)$，其中 $b_+=5/12$、$b_-=-5/4$。在 $q=0$ 取复法方向，在 $q=1$ 取第一因子任意方向。两处主项依次为 $-pb_\pm/2$ 与 $pb_\pm/2$。这也说明曲率算子有正负两种特征值。`);
put('pic',['Weak PIC fails on both branches','两支均不满足弱 PIC'],
 t`At the end with negative mixed curvature take two orthonormal vectors in the indicated complex line and two in the second factor, now for $g$. All four mixed sectional terms are negative. Reverse one vector if necessary to make the cross term nonpositive. This also excludes weak PIC1 and PIC2.`,
 t`在混合截面曲率为负的一端，从上述复线和第二因子中各取两个关于 $g$ 的正交单位向量。四个混合截面曲率均为负。必要时将一个向量反向，使交叉项非正。弱 PIC1 和 PIC2 也随之排除。`);
const vol=t`$\operatorname{Vol}(P_j,g)=1152\pi^4 j^{-1}(1-p/2+O(p^2))$`;
put('volume',vol,
 t`The manuscript gives the leading term. Fibre integration contributes $32\pi/j$ times the two base volumes $18\pi^2,2\pi$. For the next term integrate $e^{2\phi+2u+v}dV_k$ on the first factor. The averages of $\phi/p,(2u+v)/p$ tend to $-1/2,1/2$ with error $O(p)$, while $k-H=O(p^2)$.`,
 t`原稿给出首项。沿纤维积分得到 $32\pi/j$ 与两底空间体积 $18\pi^2,2\pi$ 的乘积。本站再对第一因子积分 $e^{2\phi+2u+v}dV_k$。$\phi/p,(2u+v)/p$ 的平均值分别为 $-1/2,1/2$ 加 $O(p)$，且 $k-H=O(p^2)$。`);
const theta=t`$\Theta_{\!g}=e^{-7/2}(4\pi)^{-7/2}\operatorname{Vol}(P_j,g)(1+O(p^2))$`;
put('density',t`$\nu=-\log j+O(1)$`,t`${theta}. The linear term of $f$ has mean zero in the limiting base measure. Hence $\nu=\log\Theta_{\!g}\to-\infty$. The pinching sequence collapses.`,
 t`${theta}。$f$ 的一次项在极限底空间测度下平均为零，故 $\nu=\log\Theta_{\!g}\to-\infty$。标量曲率趋于常数的同时体积塌缩。`);
put('functionSpectrum',t`$-\Delta_F f=f$`,t`In the normalization above $f$ itself is a nonzero centered eigenfunction. The two projection kernels in the construction belong to the limiting equations. They do not compute the soliton nullity.`,
 t`在上述归一化下，$f$ 本身为均值为零的非零特征函数。构造中出现的两个投影核属于极限方程，不能据此确定孤立子的零度。`);
put('index',t`$\operatorname{ind}_\nu\ge1$`,
 t`Atlas test for sufficiently large $j$. Let $P$ be the horizontal part of $g$ for the projection to $\mathbb{CP}^2$, extended by zero. Its fibre volume density is proportional to $e^{2u+v}$. Thus $\mathrm{div}_F P=d(2u+v)-df=-d\phi$, and $T=e^\phi P$ has weighted divergence zero. Subtract its weighted projection onto Ricci, also divergence free, to obtain $T_0$.`+'\n\n'+t`In local fibre coordinates with the circle unwrapped, $g$ converges smoothly to a product of two Einstein factors with constant $1/2$. Indeed $d\Theta=\sqrt2\,\sigma+O(\sqrt p)$, and a local primitive can be chosen smoothly after a gauge change. Hence $T_0$ tends to $P-(4/7)g$ with its first derivative. For this parallel limit $2\mathrm{Rm}(T_0)=T_0$. The integrand $2\langle\mathrm{Rm}(T_0),T_0\rangle-|\nabla T_0|^2$ is uniformly positive for small $p$. The projection coefficient converges by uniform convergence of the scalar contractions, regardless of total volume. This proves a lower bound on the reduced index.`,
 t`本站在充分大的 $j$ 下构造检验张量。令 $P$ 为 $g$ 对投影到 $\mathbb{CP}^2$ 的水平部分，在竖直方向补零。纤维体积密度正比于 $e^{2u+v}$，故 $\mathrm{div}_F P=d(2u+v)-df=-d\phi$，从而 $T=e^\phi P$ 的加权散度为零。减去在 Ricci 方向上的加权正交投影得到 $T_0$，它仍满足加权散度条件。`+'\n\n'+t`局部展开圆周坐标后，度量光滑趋向两个 Einstein 常数均为 $1/2$ 的因子的乘积。事实上 $d\Theta=\sqrt2\,\sigma+O(\sqrt p)$，改换规范后可在局部光滑选取原函数。故 $T_0$ 连同一阶导数趋向 $P-(4/7)g$。此极限平行且满足 $2\mathrm{Rm}(T_0)=T_0$。当 $p$ 足够小时，$2\langle\mathrm{Rm}(T_0),T_0\rangle-|\nabla T_0|^2$ 一致为正。投影系数的收敛只需各标量缩并一致收敛，不要求体积有正下界。由此得到约化指标下界。`);
put('use',['Scalar pinching on a fixed manifold','固定流形上的标量曲率夹挤'],
 t`Ou’s manuscript, Sections 11–12. Over $S^2$ this is the unit sphere bundle of three copies of a complex line bundle of degree $j$ up to sign. Its clutching loop represents $3j$ modulo two in $\pi_1 SO(6)$. Thus $P_{2l}$ is diffeomorphic to $S^2\times S^5$. Even on this fixed manifold, no positive dimension-only pinching radius about $7/2$ forces an Einstein metric. The argument permits volume collapse. The strict cylindrical bound still implies compactness by Ou–Wu.`,
 t`欧剑宇原稿第 11–12 节。将圆丛视为 $S^2$ 上三个次数为 $j$ 的复线丛的直和的单位球丛，次数只差定向符号。黏合环路在 $\pi_1 SO(6)$ 中对应 $3j$ 模二，故 $P_{2l}$ 微分同胚于 $S^2\times S^5$。即使固定这一流形，围绕 $7/2$ 的标量曲率夹挤也没有仅依赖维数的正间隙能迫使度量为 Einstein。论证允许体积塌缩。严格圆柱下界仍由 Ou–Wu 定理保证紧致性。`,[1]);
const scale=t`$\begin{gathered}d=2r+1,\quad n=4+d\\p=2ra^2/(9j^2),\quad Z_\pm=\pm5\sqrt{d+1}/4\end{gathered}$`;
const ext=t`$\begin{gathered}F_\pm=\tfrac n2+pZ_\pm x+O_{C^2}(p^2)\\R_\pm=\tfrac n2+pZ_\pm x+O(p^2)\end{gathered}$`;
put('extensionFamily',['Two branches in every odd dimension from seven','从七维起的每个奇数维度均有两支解'],
 t`Fix positive integers $r,a$ and take the principal circle bundle of class $(a,j)$ over $\mathbb{CP}^2\times\mathbb{CP}^r$ for sufficiently large positive integers $j$. The case $(r,a)=(1,1)$ is Ou’s original example. Set`+'\n\n'+scale+'\n\n'+ext+'\n\n'+t`The minima differ by $p|Z_+|+O(p^2)$ and the scalar oscillation is $3p|Z_+|+O(p^2)$. The bounds are for fixed $r,a$. There is no asserted threshold uniform in dimension. These are compact gradient shrinkers constructed directly on the circle bundles.`,
 t`固定正整数 $r,a$，取 $\mathbb{CP}^2\times\mathbb{CP}^r$ 上第一陈类为 $(a,j)$ 的主圆丛，$j$ 为充分大的正整数。$(r,a)=(1,1)$ 即欧剑宇的原例。记`+'\n\n'+scale+'\n\n'+ext+'\n\n'+t`两支最小值相差 $p|Z_+|+O(p^2)$，标量曲率振幅均为 $3p|Z_+|+O(p^2)$。这里固定了 $r,a$，未给出对维数一致的门槛。所得紧致梯度收缩子直接构造在上述圆丛上。`,[2]);
const setup=t`$\begin{gathered}\mathrm{Ric}_C=(1+1/r)C,\quad [\sigma/(2\pi)]=rY\\d\eta=a\omega/3+(j/r)\sigma\\\Theta=\sqrt{2r}\,\eta/j+\sqrt p\,\zeta\\d\Theta=\sqrt{2/r}\,\sigma+\sqrt p\,\beta\\\beta=\omega+d\zeta\end{gathered}$`;
const defs=t`$\begin{gathered}s=(2ru+v)/d,\quad w=v-u,\quad\phi=f-ds\\h=e^\phi k,\quad J=e^{2v-\phi}|\beta|_k^2\end{gathered}$`;
const system=[
 t`$\begin{aligned}U={}&-\Delta_k u+e^\phi(1+1/r)e^{-2u}\\&-e^\phi(r^{-1}e^{2v-4u}+1)\end{aligned}$`,
 t`$\begin{gathered}V=-\Delta_k v+e^\phi(e^{2v-4u}-1)+pJ/2\\L=\Delta_k f+2e^\phi f\end{gathered}$`,
 t`$\begin{aligned}T={}&\mathrm{Ric}_k-\tfrac12 d\phi^2-2r\,du^2-dv^2\\&-(\tfrac12\Delta_k\phi+e^\phi)k\\&-\tfrac p2 e^{2v-\phi}\beta\circ_k\beta\end{aligned}$`,
 t`$\delta_k(e^{2v-\phi}\beta)=0,\quad U=V=L=0,\quad T=0$`].join('\n\n');
put('extensionModel',['Reduced equations on a fixed projective plane','固定射影平面上的约化方程'],
 t`Use the same metric ansatz with the following changes. Here $Y$ denotes the second hyperplane class.`+'\n\n'+setup+'\n\n'+defs+'\n\n'+t`The circle submersion formulas give the system below. Squares of one-forms denote tensor products. The vertical Ricci term uses $|\sigma|_C^2=r$ while the second horizontal block uses $\sigma\circ_C\sigma=C$. The drifted volume on the first factor is proportional to $e^{-\phi}dV_h$.`+'\n\n'+system,
 t`保留原度量形式，第二因子的超平面类记为 $Y$，作如下替换。`+'\n\n'+setup+'\n\n'+defs+'\n\n'+t`由圆丛下沉公式得到下列方程，单形式的平方表示张量积。竖直 Ricci 项使用 $|\sigma|_C^2=r$，第二因子的水平块使用 $\sigma\circ_C\sigma=C$。第一因子上的加权体积正比于 $e^{-\phi}dV_h$。`+'\n\n'+system);
const gauge=t`$\begin{gathered}S=T-\tfrac12(\operatorname{tr}_k T)k\\S+\delta_k^*\delta_H(k-H)=0\\\delta_k(e^{2v-\phi}\beta)+d\delta_H\zeta=0\end{gathered}$`;
const first=t`$\begin{gathered}f_1=(A+dB)x,\quad s_1=1/(2d)+Bx\\w_1=-r/(2r+2),\quad \phi_1=-1/2+Ax\end{gathered}$`;
put('extensionProof',['Gauge and invertibility','规范与可逆性'],
 t`Follow Sections 4–7 of the original seven-dimensional argument. Gauge the last two tensor and connection equations by`+'\n\n'+gauge+'\n\n'+t`At a solution the codifferential first gives $d\delta_H\zeta=0$. The soliton error then has only the first horizontal block $T$. Weighted Bianchi and $L=0$ give $\mathrm{div}_h T-T(\nabla_h\phi,\cdot)=\tfrac12 d\operatorname{tr}_h T$. In dimension four this says $\delta_k S=0$. Pair the gauged equation with $S$ in $L^2(k)$ to get $T=0$. This step is applied at the allowed bundle parameters.`+
 '\n\n'+t`On $U(1)\times U(2)$ invariants let $W=(2rU+V)/d$. At the product, in variables $(f,s,w,k,\zeta)$, the linearization of $(L,W,V-U)$ and the two gauged equations is triangular. The scalar diagonal blocks are $\Delta_H+2,-\Delta_H-2,-\Delta_H+2+2/r$. The first two have invariant kernel $\mathbb R x$. The one-form block is the invertible Hodge Laplacian. The metric block is the unchanged gauged Einstein tensor on $\mathbb{CP}^2$. It is elliptic and self-adjoint. Bianchi and the trace equation force any kernel element to be transverse traceless. Its anti-Hermitian part is killed by $\nabla^*\nabla+4/3$, and its Hermitian part corresponds to a harmonic anti-self-dual form, hence vanishes.`+
 '\n\n'+t`On invariant Hölder spaces $C^{l,\alpha}\to C^{l-2,\alpha}$ with $l\ge4$, prescribe the $x$ components of $(f,s)$ as $p(A+dB,B)x$. Project the first two equations off $x$. The implicit function theorem yields a smooth solution of the projected system. Its first coefficients are`+'\n\n'+first+'\n\n'+t`The first metric variation vanishes because $(\Delta_H+2)\phi_1=-1$ and $\omega\circ_H\omega=H$. Ellipticity persists near the product and gives smoothness by bootstrapping.`,
 t`沿用七维原稿第 4–7 节。对张量方程与联络方程加入规范项。`+'\n\n'+gauge+'\n\n'+t`对联络方程取余微分得 $d\delta_H\zeta=0$。此时孤立子误差仅剩第一水平块 $T$。由加权 Bianchi 恒等式和 $L=0$ 得 $\mathrm{div}_h T-T(\nabla_h\phi,\cdot)=\tfrac12 d\operatorname{tr}_h T$。因第一因子实维数为四，这等价于 $\delta_k S=0$。在 $L^2(k)$ 中与 $S$ 配对即得 $T=0$。此步只在允许的圆丛参数上使用。`+
 '\n\n'+t`在 $U(1)\times U(2)$ 不变空间内令 $W=(2rU+V)/d$。在局部乘积处，$(L,W,V-U)$ 和两个规范方程关于 $(f,s,w,k,\zeta)$ 的线性化为三角形。标量对角块为 $\Delta_H+2,-\Delta_H-2,-\Delta_H+2+2/r$，前两者的不变核均为 $\mathbb R x$。单形式块为可逆的 Hodge Laplacian。度量块仍是 $\mathbb{CP}^2$ 上规范固定的 Einstein 张量线性化，椭圆且自伴。由 Bianchi 恒等式和迹方程知核元无散且无迹。其反 Hermitian 部分落在 $\nabla^*\nabla+4/3$ 的核中，Hermitian 部分对应调和反自对偶形式，二者都为零。`+
 '\n\n'+t`在 $C^{l,\alpha}\to C^{l-2,\alpha}$ 的不变 Hölder 空间内取 $l\ge4$，指定 $(f,s)$ 的 $x$ 分量为 $p(A+dB,B)x$，把前两个方程投影到 $x$ 的正交补。由隐函数定理得到投影方程的光滑解。一阶系数如下。`+'\n\n'+first+'\n\n'+t`因 $(\Delta_H+2)\phi_1=-1$ 且 $\omega\circ_H\omega=H$，故度量 $k$ 的一阶变分消失。乘积附近椭圆性保持，由正则性迭代得到光滑解。`);
const projection=t`$\begin{gathered}\mathcal F_1=(A+dB)(-1+4A/5)\\\mathcal F_2=((d+2)B-A)/d+4(B^2-AB)/5\end{gathered}$`;
const roots=t`$\begin{gathered}A=5/4,\quad B_\pm=5(-1\pm\sqrt{d+1})/(4d)\\\det D\mathcal F=2(d+1)/d\end{gathered}$`;
put('extensionCheck',['Two simple roots of the reduced system','降维方程的两个单根'],
 t`The connection variation is $\zeta_1=(2B-A)\iota_{\nabla_H x}\omega/2$, using the Killing one-form with Hodge eigenvalue two. Thus $\langle\omega,d\zeta_1\rangle_H=-(2B-A)x$ and $J_1=(3-r)/(r+1)$ is constant. The two residual projections vanish through first order and divide smoothly by $p^2$. At zero, projection of $x^2$ onto $x$ gives $2x/5$. In $W$ the quadratic warping term is $2s_1^2$ plus a constant multiple of $w_1^2$, with no $s_1w_1$ term. Include $-2\phi_1s_1$ and the constant $J_1/(2d)$. The projected pair becomes`+'\n\n'+projection+'\n\n'+t`For $A+dB\ne0$ this gives`+'\n\n'+roots+'\n\n'+t`Apply the implicit function theorem again. For $r=1$ one recovers $B=5/12,-5/4$ and determinant $8/3$. In all dimensions $u_1=1/(2r+2)+B_\pm x$. The mixed-plane and instability arguments above still apply with $4/7$ replaced by $4/n$. In particular both branches have positive Ricci curvature for sufficiently small $p$.`,
 t`由 Hodge 特征值为二的 Killing 单形式得 $\zeta_1=(2B-A)\iota_{\nabla_H x}\omega/2$。于是 $\langle\omega,d\zeta_1\rangle_H=-(2B-A)x$，$J_1=(3-r)/(r+1)$ 为常数。两个投影残差的零阶与一阶均消失，故除以 $p^2$ 后光滑延拓到零。$x^2$ 在 $x$ 上的投影为 $2x/5$。在 $W$ 中，翘曲二次项为 $2s_1^2$ 加 $w_1^2$ 的常数倍，交叉项抵消。计入 $-2\phi_1s_1$ 和常数 $J_1/(2d)$ 后，得到以下投影方程。`+'\n\n'+projection+'\n\n'+t`在 $A+dB\ne0$ 时，两根满足`+'\n\n'+roots+'\n\n'+t`再次用隐函数定理。$r=1$ 时恢复 $B=5/12,-5/4$ 和行列式 $8/3$。各维数均有 $u_1=1/(2r+2)+B_\pm x$。上面的混合截面计算和不稳定性论证仍适用，只需将 $4/7$ 改为 $4/n$。对充分小的 $p$，两支 Ricci 曲率均正定。`,[2]);
put('extensionTopology',['Infinitely many simply connected manifolds in each dimension','每个相应维数有无穷多个单连通流形'],
 t`Take $\gcd(a,j)=1$. The homotopy sequence gives simple connectivity. For $r=1$ the Gysin map from degree two to four has columns $(a,j),(0,a)$ in the basis $X^2,XY$. Its cokernel is $\mathbb Z/a^2\mathbb Z$. Vary $a$ and then take a sufficiently large coprime $j$.`+'\n\n'+t`For $r\ge2$ set $a=1$. In degree four the relations are $X^2+jXY=XY+jY^2=0$. Hence $H^4=\mathbb Z Y^2$ and $X^2=j^2Y^2$. The circle direction is trivial, so the tangent bundle has $p_1=(3j^2+r+1)Y^2$. Its divisibility distinguishes the manifolds as $j$ varies.`,
 t`取 $\gcd(a,j)=1$。同伦正合列给出单连通性。若 $r=1$，Gysin 列中从二次到四次的乘法映射在基 $X^2,XY$ 下的两列为 $(a,j),(0,a)$，该映射的余核为 $\mathbb Z/a^2\mathbb Z$。改变 $a$，再分别取充分大且互素的 $j$ 即可。`+'\n\n'+t`若 $r\ge2$，固定 $a=1$。四次上同调的关系是 $X^2+jXY=XY+jY^2=0$，故 $H^4=\mathbb Z Y^2$ 且 $X^2=j^2Y^2$。圆周切向平凡，因此切丛满足 $p_1=(3j^2+r+1)Y^2$。当 $j$ 变化时，第一 Pontryagin 类的整除度区分这些流形。`,[2]);
}
{
const root=t`$0.439225289908<c<0.439225289909$`;
const P=t`$\begin{gathered}-1\le t\le1,\quad x_i,z_i\ge-1\\\sum x_i\le1+3t,\quad\sum z_i\le1-3t\\s=x_1+z_1\ge-1\end{gathered}$`;
const I=t`$\begin{gathered}s=u+v-2,\quad W=(A-u)^3(B-v)^3\\ I_4(c)=\int_{-1}^1\int_{D_t}s e^{-cs} W\,du\,dv\,dt=0\end{gathered}$`;
const mdef=t`$u=1+x_1,\ v=1+z_1,\ A=5+3t,\ B=5-3t$`;
const domain=t`$D_t=[0,A]\times[0,B]\cap\{u+v\ge1\}$`;
const put=add({
 id:'SHOU18',slug:'ou-toric-shrinker',group:'closed',originalDim:'18',dim:t`18+4\ell,\quad \ell\ge0`,fits:'18+2mod4',
 name:['An eighteen-dimensional toric shrinker with negative Ricci directions','具有负 Ricci 方向的十八维环面收缩子'],
 spaceTex:t`X_{P}\quad(\dim_{\mathbb C} X_P=9)`,symmetry:t`$T^9$`,kahler:true,
 keywords:'Wang Zhu toric negative Ricci strict cylindrical scalar bound moment polytope Fano 截角 负方向 圆柱下界',
 summary:[t`On this compact Kähler shrinker $R>17/2$ everywhere, yet at a torus fixed point the Ricci tensor has a negative eigenvalue of real multiplicity two. The minimum of $R$ occurs on a different face, where Ricci is positive.`,
 t`这个紧致 Kähler 收缩子处处满足 $R>17/2$，但在环面不动点存在实重数为二的负 Ricci 特征值。标量曲率在另一个面上取最小值，那里 Ricci 正定。`],
 metric:[t`The original example uses a smooth anticanonical polytope in $(t,x,z)$ with $x,z\in\mathbb R^4$.`+'\n\n'+P+'\n\n'+t`Its 82 vertices satisfy the Delzant condition. The Wang–Zhu metric $g_0$ has soliton constant one. Set $g=2g_0$ and retain the moment map $\mu$ of $g_0$. The coefficient below is the unique root of the weighted barycenter equation. The normalization is $R+|\nabla F|^2=F$.`,
 t`原例的反典范矩多面体取坐标 $(t,x,z)$，其中 $x,z\in\mathbb R^4$。`+'\n\n'+P+'\n\n'+t`全部 82 个顶点均满足 Delzant 条件。Wang–Zhu 度量 $g_0$ 的孤立子常数为一。取 $g=2g_0$，保留 $g_0$ 的矩映射 $\mu$。下式中的系数为加权重心方程的唯一根，归一化取 $R+|\nabla F|^2=F$。`],
 formula:t`\begin{gathered}F=9+cs\circ\mu\\0.439225289908<c<0.439225289909\end{gathered}`
},['A strict cylindrical scalar bound with negative Ricci directions','严格圆柱标量曲率下界与 Ricci 负方向'],'mixed','exact',[wz,hm,ln]);
const sp=t`$\begin{gathered}2\operatorname{Spec}_p(\mathrm{Ric}^{\sharp})=\\\big((1-3c)^{[2]},(1-c)^{[2]},1^{[6]},(1+c)^{[8]}\big)\end{gathered}$`;
put('ricci',t`$\lambda_{\min}(\mathrm{Ric}^{\sharp}_p)=(1-3c)/2<0$`,
 t`In Section 4 of the manuscript take the vertex $t=-1$, $x_1=1$, with all other coordinates $-1$. The primitive outgoing slopes of $s$ are $3,-1,-1,-1,-1,1,0,0,0$. A slope $b$ gives the eigenvalue $(1-cb)/2$ on a complex line. The factor of two comes from rescaling the metric once. In real multiplicities,`+'\n\n'+sp+'\n\n'+t`Here $R(p)=9$. The negative value is the least eigenvalue at $p$. No global minimum of the Ricci tensor is asserted.`,
 t`按原稿第 4 节，取 $t=-1$、$x_1=1$、其余坐标均为 $-1$ 的顶点。原始出边上 $s$ 的斜率为 $3,-1,-1,-1,-1,1,0,0,0$。每个斜率 $b$ 在一条复线上给出特征值 $(1-cb)/2$，因子二来自唯一一次度量缩放。按实重数列出如下。`+'\n\n'+sp+'\n\n'+t`此处 $R(p)=9$。上述负值为 $p$ 点的最小特征值，未断言它是全流形上 Ricci 特征值的下界。`,[2]);
put('sectional',['Both signs at the selected fixed point','所选不动点处截面曲率有正有负'],
 t`A negative Ricci direction forces a negative sectional curvature through it. Positive scalar curvature forces a positive section at the same point. The curvature operator therefore has both signs there as well.`,
 t`负 Ricci 方向必包含在某个负曲率截面内。同一点的标量曲率为正，故必有正曲率截面。曲率算子在该点也有正负两种特征值。`);
put('pic',['Weak PIC and nonnegative orthogonal bisectional curvature both fail','不满足弱 PIC，正交双截曲率也不恒非负'],
 t`The two smallest Ricci eigenvalues at $p$ sum to $1-3c<0$. Apply Li–Ni, Proposition 4.1. Weak PIC1 and PIC2 fail as well. Theorem 1.2 of the same paper rules out nonnegative orthogonal bisectional curvature.`,
 t`在 $p$ 点，最小的两个 Ricci 特征值之和为 $1-3c<0$。由 Li–Ni 命题 4.1 排除弱 PIC，故也不满足弱 PIC1 和 PIC2。同文定理 1.2 还排除非负正交双截曲率。`,[5]);
put('scalar',['Weighted barycenter and normalization','加权重心与归一化'],
 t`Write ${mdef} and ${domain}. Integrating out the other coordinates gives`+'\n\n'+I+'\n\n'+t`Interchanging the blocks and reversing $t$ fixes the density. The other barycenter equations follow from this symmetry and the uniform conditional means of the remaining simplex coordinates. Differentiation of the integral gives a strictly negative derivative. Rational moment bounds give ${root}.`,
 t`写 ${mdef}，令 ${domain}。积分消去其余坐标得到`+'\n\n'+I+'\n\n'+t`交换两组坐标并令 $t$ 反号保持密度。结合剩余单形坐标的条件均值，便得到其余重心方程。上式左端的导数严格为负。有理数矩估计给出 ${root}。`,[2,3]);
const range=t`$R(M)=[9-c,\,9+8c]$`;
put('range',range,
 t`The lower bound is from the manuscript. Set $H=F-\min F$, $G=|\nabla F|^2$, and maximize $G/(H+\varepsilon)$ with value $Q$. At this maximum $\nabla F,J\nabla F$ are eigenvectors of $\nabla^2 F$ with eigenvalue $Q/2$. Thus the weighted Bochner formula gives $0\ge\Delta_F(G-Q(H+\varepsilon))\ge Q^2-Q(c+\varepsilon)$. Hence $G\le cH$, so $R\ge9-c+(1-c)H$. Equality at the minimum holds precisely on $s=-1$.`+'\n\n'+t`The upper endpoint follows from $R\le F$ and $dF=0$ at $s=8$. It is attained exactly on that face. Connectedness gives the whole interval. At the minimum the Hessian is nonnegative with trace $c$, so $\mathrm{Ric}\ge(1/2-c)g$.`,
 t`下界来自原稿。令 $H=F-\min F$、$G=|\nabla F|^2$，取 $G/(H+\varepsilon)$ 的最大值 $Q$。在最大点，$\nabla F,J\nabla F$ 是 $\nabla^2F$ 对应于 $Q/2$ 的两个特征向量。加权 Bochner 公式给出 $0\ge\Delta_F(G-Q(H+\varepsilon))\ge Q^2-Q(c+\varepsilon)$，从而 $G\le cH$ 且 $R\ge9-c+(1-c)H$。最小值恰在 $s=-1$ 上取到。`+'\n\n'+t`本站由 $R\le F$ 和 $s=8$ 上 $dF=0$ 得到上端点，取等集恰为该面的原像。连通性给出整个区间。极小点处 Hessian 半正定且迹为 $c$，故 $\mathrm{Ric}\ge(1/2-c)g$。`);
put('volume',t`$\operatorname{Vol}(M,g)=(4\pi)^9\frac{248903406}{9!}$`,
 t`The Liouville measure of $g_0$ pushes forward to $(2\pi)^9\,dy$. Scaling by two multiplies volume by $2^9$. The exact zeroth moment gives $9!\operatorname{Vol}(P)=248903406$.`,
 t`$g_0$ 的 Liouville 测度推前为 $(2\pi)^9\,dy$。度量乘二使体积乘 $2^9$。零阶矩精确给出 $9!\operatorname{Vol}(P)=248903406$。`,[2]);
const z=t`$\begin{gathered}Z(c)=\int_P e^{-cs}\,dy,\quad\Theta=e^{-9}Z(c)\\\langle R\rangle_F=9-c^2 Z''(c)/Z(c)\end{gathered}$`;
put('density',t`$0.078167361<\Theta<0.078167362$`,
 t`Atlas calculation.`+'\n\n'+z+'\n\n'+t`Integrate $-\Delta_F(F-9)=F-9$ against $F-9$ to obtain the last identity. Bounding $e^{-c(s+1)}$ by Taylor polynomials of degrees 39 and 40 gives $8.865178084<\langle R\rangle_F<8.865178085$.`,
 t`本站计算。`+'\n\n'+z+'\n\n'+t`将 $-\Delta_F(F-9)=F-9$ 与 $F-9$ 作加权内积得到最后一式。用 39、40 阶 Taylor 多项式夹住 $e^{-c(s+1)}$ 得 $8.865178084<\langle R\rangle_F<8.865178085$。`,[2]);
put('functionSpectrum',t`$\dim\ker(-\Delta_F-1)\ge9$`,
 t`The nine independent moment coordinates obey $\Delta_F y_i=-y_i$ in the chosen metric. The affine normalization is fixed by the anticanonical polytope. At a vertex the sum of outgoing primitive directions is the negative of that vertex, which removes the additive constant in each drift equation.`,
 t`九个线性无关的矩坐标均满足 $\Delta_F y_i=-y_i$。反典范多面体固定仿射平移。每个顶点的原始出边方向之和为该顶点的相反数，从而消去了漂移方程中的加法常数。`);
put('index',t`$\operatorname{ind}_\nu\ge3$`,
 t`The 13 facets in complex dimension nine give $h^{1,1}=13-9=4$. Hall–Murphy’s weighted harmonic forms yield a four-dimensional positive space before removing the Ricci direction. At least three directions remain on the reduced slice.`,
 t`复维数九时，13 个刻面给出 $h^{1,1}=13-9=4$。由 Hall–Murphy 的加权调和形式构造，去掉 Ricci 方向之前有四维正子空间。约化后至少剩三个正方向。`,[4]);
put('use',['A scalar bound does not imply nonnegative Ricci curvature','严格圆柱标量曲率下界不能推出 Ricci 非负'],
 t`Ou–Wu prove compactness under the strict cylindrical bound. Here $R>17/2$ everywhere, and the chosen fixed point has a negative Ricci direction. Wang–Zhu supply the existence theorem. The choice of polytope and the curvature counterexample are credited to Jianyu Ou.`+'\n\n'+t`Ou also observes in Section 4.3 that a product with a round $S^k$ of Ricci constant $1/2$ preserves the negative direction for every $k\ge2$. Adding $k/2$ to the potential normalizes it. Both the scalar curvature and its cylindrical threshold increase by $k/2$. This gives examples in every real dimension at least 20. The toric extensions below change the polytope itself.`,
 t`Ou–Wu 证明严格圆柱下界蕴含紧致性。本例处处满足 $R>17/2$，而所选不动点存在负 Ricci 方向。Wang–Zhu 给出存在性定理，具体多面体的选取与曲率反例归于欧剑宇。`+'\n\n'+t`欧剑宇在原稿第 4.3 节还指出，取 Ricci 常数为 $1/2$ 的圆球 $S^k$ 作直积，$k\ge2$，可保留原有负方向。将势函数加上 $k/2$ 即得归一化势函数。标量曲率与圆柱临界值同时增加 $k/2$，故每个实维数 $n\ge20$ 都有这样的反例。下文的环面推广则直接改变矩多面体。`,[1,3]);
const p=t`$\begin{gathered}N=2m+1,\quad n=4m+2\\A=m+1+(m-1)t\\B=m+1-(m-1)t\end{gathered}$`;
const key=t`$\begin{gathered}\tfrac13<c_m<\tfrac12,\quad R(M)=[N-c_m,N+2mc_m]\\\lambda_{\min}(\mathrm{Ric}^{\sharp}_{p_m})=\tfrac{1-(m-1)c_m}{2}\end{gathered}$`;
put('extensionFamily',['Negative Ricci eigenvalues unbounded below across dimensions','随维数增加，负 Ricci 特征值无统一下界'],
 t`For each integer $m\ge4$ take two blocks of $m$ coordinates and use`+'\n\n'+p+'\n\n'+t`The original example is $m=4$. For $m\ge5$ this gives further compact toric Kähler shrinkers in dimensions $22,26,30,\ldots$. With $s=x_1+z_1$ one has $F=N+c_ms$ and`+'\n\n'+key+'\n\n'+t`Thus $R>(n-1)/2$ everywhere while the displayed eigenvalue tends to $-\infty$. In fact $c_m\to\sqrt2-1$. For $m=5$, $0.435303596928<c_5<0.435303596929$ and $\lambda_{\min}(\mathrm{Ric}^{\sharp}_{p_5})<-0.37$.`,
 t`对每个整数 $m\ge4$，取两个各含 $m$ 个坐标的分块，令`+'\n\n'+p+'\n\n'+t`$m=4$ 即原例。$m\ge5$ 时得到实维数为 $22,26,30,\ldots$ 的紧致环面 Kähler 收缩子。记 $s=x_1+z_1$，则 $F=N+c_ms$，且`+'\n\n'+key+'\n\n'+t`因而处处有 $R>(n-1)/2$，但所列特征值趋于 $-\infty$。事实上 $c_m\to\sqrt2-1$。当 $m=5$ 时，$0.435303596928<c_5<0.435303596929$，且 $\lambda_{\min}(\mathrm{Ric}^{\sharp}_{p_5})<-0.37$。`,[2,3]);
const slopes=t`$\big(m-1,(-1)^{[m]},1,0^{[m-1]}\big)$`;
put('extensionModel',['A single cut and a primitive edge of slope m − 1','一次截角与斜率为 m − 1 的原始边'],
 t`In the original inequalities replace 4 by $m$ as the block size and 3 by $m-1$ as the twist. Write $U_i=1+x_i,V_i=1+z_i$ and complete each block by slack coordinates $U_0,V_0$ so that their sums are $A,B$. The only cut is $U_1+V_1\ge1$. Both sums are at least two. Away from the cut a vertex has one positive coordinate per block, including at least one distinguished coordinate. On the cut each block needs a positive nondistinguished coordinate and precisely one distinguished coordinate is positive. Counting active constraints forces $t=\pm1$ in either case.`+
 '\n\n'+t`The original simplex blocks are unimodular, and each new normal replaces one of two normals by their sum. Thus there are $4m^2+4m+2$ smooth vertices. At $p_m$ take $t=-1$, $U_1=A=2$, $V_0=B=2m$. The slopes are ${slopes}, so the first complex direction gives the claimed negative eigenvalue. There are $2m+5$ facets and $h^{1,1}=4$ as before.`,
 t`将原不等式的每组坐标数改为 $m$，扭转系数由三改为 $m-1$。令 $U_i=1+x_i,V_i=1+z_i$，补上松弛坐标 $U_0,V_0$，使两组和分别为 $A,B$。只作一次截角 $U_1+V_1\ge1$。两组和至少为二。截角面外的顶点每组各有一个正坐标，至少一个下标为一。截角面上的顶点每组都需一个下标不为一的正坐标，另外 $U_1,V_1$ 恰有一个为正。在两种情形下，活动约束数均迫使 $t=\pm1$。`+
 '\n\n'+t`原单形块均为幺模矩阵，新法向只把两个法向之一替换为二者之和。故有 $4m^2+4m+2$ 个光滑顶点。取 $p_m$ 为 $t=-1$、$U_1=A=2$、$V_0=B=2m$ 的顶点。斜率为 ${slopes}，首条复线给出上述负特征值。刻面共有 $2m+5$ 个，仍有 $h^{1,1}=4$。`,[2,3,4]);
const E=t`$\begin{gathered}h=u+v-1,\quad 0\le h\le N\\d\mathbb P_N=\frac{N-1}{N}(1-h/N)^{N-2}\,dh\end{gathered}$`;
const factor=t`$D=N^{2m}/(m^2\binom{2m}{m})$`;
const error=t`$\frac4{m+1}\binom{2m}{m}\left(\frac{2(N+1)}{N^2}\right)^m\le\frac17\left(\frac{112}{169}\right)^6<\frac1{80}$`;
put('extensionProof',['Reducing all dimensions to a one-variable integral','用同一个一维积分处理所有维数'],
 t`The same symmetry reduces the barycenter equation to $I_m(c)=0$ with exponents $m-1$ in place of 3. The integral is strictly decreasing. For its sign use $dA$ in place of $dt$ and multiply by $e^{-c}$. First extend $2\le A\le2m$ to $0\le A\le N+1$ with $B=N+1-A$. Write`+'\n\n'+E+
 '\n\n'+t`For fixed $h$, integrate $u$ from zero to $1+h$, then $A-u$ from zero to $N-h$. The beta integral gives exactly $D\,\mathbb E_N[(h^2-1)e^{-ch}]$ with ${factor}. Only the integral is extended. The actual polytope stays unchanged.`+
 '\n\n'+t`For $c\in[1/3,1/2]$ one has $|(h-1)e^{-ch}|\le1$. Each omitted end is bounded by integrating the full rectangle weight $A^m B^m/m^2$ over $0\le A\le2$ or its reflection. For $m\ge6$, the total error divided by $D$ is at most`+'\n\n'+error+
 '\n\n'+t`Here $\binom{2m}m/4^m$ decreases and is below $1/4$ at $m=6$. The next check separates the two signs by more than the error. The scalar range then follows from the same Bochner argument with $9$ replaced by $N$.`,
 t`利用相同的对称性可将重心条件化为 $I_m(c)=0$，即将原积分中两个指数三换成 $m-1$。该积分严格递减。判定符号时用 $dA$ 换去 $dt$，再乘 $e^{-c}$。先将 $2\le A\le2m$ 扩大至 $0\le A\le N+1$，其中 $B=N+1-A$。写成`+'\n\n'+E+
 '\n\n'+t`固定 $h$，先对 $0\le u\le1+h$ 积分，再对 $0\le A-u\le N-h$ 积分。由 Beta 积分精确得到 $D\,\mathbb E_N[(h^2-1)e^{-ch}]$，其中 ${factor}。这里仅扩大积分域，构造使用的多面体不变。`+
 '\n\n'+t`当 $c\in[1/3,1/2]$ 时有 $|(h-1)e^{-ch}|\le1$。两个多出的端部各由完整矩形的权重 $A^m B^m/m^2$ 在 $0\le A\le2$ 或其对称区间上的积分控制。当 $m\ge6$ 时，总误差除以 $D$ 至多为`+'\n\n'+error+
 '\n\n'+t`这里利用了 $\binom{2m}m/4^m$ 单调递减且在 $m=6$ 时小于 $1/4$。下项核查给出的符号余量超过此误差。把九换成 $N$，再用同一 Bochner 论证即得标量曲率值域。`,[2]);
const T=t`$\begin{gathered}T_{a,l}(c)=\sum_{i=0}^{l}\frac{(-c)^i}{i!}\mathbb E_N h^{i+a}\\\mathbb E_N h^j=\frac{j!N^j}{N(N+1)\cdots(N+j-1)}\end{gathered}$`;
const cert=t`$\begin{gathered}T_{2,7}(1/3)-T_{0,8}(1/3)>1/32\\T_{2,12}(1/2)-T_{0,11}(1/2)<-1/32\end{gathered}$`;
put('extensionCheck',['Exact signs for every integer m ≥ 4','所有整数 m ≥ 4 的严格符号'],
 t`For $m=4,5$ integrate the rectangle minus the unit triangle by rational moments. For $m\ge6$ set`+'\n\n'+T+'\n\n'+t`Odd Taylor polynomials of $e^{-x}$ give lower bounds for $x\ge0$ and even ones give upper bounds. Applied separately to the two terms they give a lower estimate at $1/3$ and an upper estimate at $1/2$. The exact checks are`+'\n\n'+cert+
 '\n\n'+t`Subtract the smaller side from the larger, multiply by $N(N+1)\cdots(N+14)$ and put $N=13+y$. Both polynomials have 16 strictly positive coefficients, checked over the rationals. Together with the preceding error this proves both signs. Finally the normalized density tends to $e^{-h}$ and is dominated by $e^{-h/2}$ for $N\ge13$. Along any convergent subsequence of roots the omitted tails vanish, so $2/(1+c)^3-1/(1+c)=0$. Its unique positive solution gives the stated limit.`,
 t`对 $m=4,5$，用有理数矩计算矩形减去单位三角形的积分。对 $m\ge6$，令`+'\n\n'+T+'\n\n'+t`当 $x\ge0$ 时，$e^{-x}$ 的奇阶 Taylor 多项式给出下界，偶阶给出上界。分别处理两项，在 $1/3$ 处取下估计，在 $1/2$ 处取上估计。精确核查为`+'\n\n'+cert+
 '\n\n'+t`各用较大一侧减去较小一侧，乘以 $N(N+1)\cdots(N+14)$ 后代入 $N=13+y$。用有理数运算核对，两个多项式均有 16 个严格正系数。结合前项误差即得两个符号。最后，归一化密度趋于 $e^{-h}$，当 $N\ge13$ 时由 $e^{-h/2}$ 控制。沿任意收敛的根子列，两端误差趋于零，故极限满足 $2/(1+c)^3-1/(1+c)=0$。唯一正解即为所述极限。`,[2]);
}
})();
