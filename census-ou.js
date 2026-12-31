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
const joined=(...a)=>a.join('\n\n');
const putPair=(put,id,lead,lines,refs=[2])=>put(id,lead,...[0,1].map(i=>joined(...lines.map(z=>Array.isArray(z)?z[i]:z))),refs);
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
 id:'SHOU7',slug:'ou-circle-shrinker',group:'real',originalDim:'7',dim:t`7+2k,\quad k\ge0`,fits:'7+odd',
 name:['Ou’s family I · Circle bundle shrinkers','Ou’s family I · 圆丛上的收缩子'],
 spaceTex:t`P_j\to\mathbb{CP}^2\times\mathbb{CP}^1`,symmetry:t`$U(1)\times U(2)\times U(2)$`,kahler:false,
 keywords:'Ou Ou\'s family I seven 7d 七维 circle bundle S2 S5 S² × S⁵ pinching Lyapunov Schmidt bifurcation cohomogeneity one 圆丛 分岔 标量曲率间隙 余齐性一',
 summary:[t`In dimension seven, for each sufficiently large integer $j$, the principal circle bundle with Chern class $(1,j)$ carries two nonisometric, non-Einstein gradient shrinkers. For even $j$ they live on the same smooth manifold $S^2\times S^5$, with scalar curvature converging uniformly to $7/2$.`,
 t`在七维原例中，对每个充分大的正整数 $j$，第一陈类为 $(1,j)$ 的主圆丛上都有两支互不等距的非 Einstein 梯度收缩子。沿偶数子列，底层光滑流形固定为 $S^2\times S^5$，标量曲率一致趋于 $7/2$。`],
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
putPair(put,'extensionBranches',["More branches on the same circle bundle","同一圆丛上的更多分支"],[
 [t`Let $D$ be a compact positive Kähler–Einstein manifold of complex dimension $r\ge1$, with $c_1(D)=IY$. Take the circle bundle of class $aX+jY$ over $\mathbb{CP}^l\times D$, $l\ge2$, where $X$ is the hyperplane class. Fix these data and positive integers $a,I$. For each sufficiently large integer $j$ the same bundle supports at least $2\lfloor l/2\rfloor$ pairwise nonisometric non-Einstein gradient shrinkers.`,
 t`设 $D$ 为复维数 $r\ge1$ 的紧致正 Kähler–Einstein 流形，$c_1(D)=IY$。取 $\mathbb{CP}^l\times D$ 上第一陈类为 $aX+jY$ 的主圆丛，$l\ge2$，$X$ 为超平面类。固定上述数据及正整数 $a,I$。对每个充分大的正整数 $j$，同一圆丛上至少有 $2\lfloor l/2\rfloor$ 支两两不等距的非 Einstein 梯度收缩子。`],
 t`$\begin{gathered}d=2r+1,\quad n=2l+d,\quad \alpha=1/(l-1)\\ \lambda=\sqrt{2r}\,I/(r+1),\quad p=\left(\frac{\lambda a}{j(l+1)}\right)^2\end{gathered}$`,
 [t`For each integer $1\le b<(l+1)/2$ use block sizes $b,l+1-b$. Write $z'$ for the first block. For soliton constant $1/2$ we obtain`,
 t`对每个整数 $1\le b<(l+1)/2$，取两块维数为 $b,l+1-b$。以 $z'$ 表示第一块。在孤立子常数为 $1/2$ 的归一化下有`],
 t`$\begin{gathered}x=(l+1)|z'|^2/|z|^2-b\\ A=\frac{(l+3)(l-1)}{4(l+1-2b)},\quad Z_\pm=\pm A\sqrt{1+\alpha d}\\F_\pm=n/2+p Z_\pm x+O_{C^2}(p^2)\\ R_\pm=n/2+p Z_\pm x+O(p^2)\end{gathered}$`,
 [t`Since $-b\le x\le l+1-b$, the ratios $(\max R-n/2)/(n/2-\min R)$ tend to $(l+1-b)/b$ and its reciprocal. All these limits are distinct. For example $l=4$, $D=\mathbb{CP}^1$, $a=1$ gives at least four branches in dimension eleven. The equal split is excluded below.`,
 t`由 $-b\le x\le l+1-b$，比值 $(\max R-n/2)/(n/2-\min R)$ 分别趋向 $(l+1-b)/b$ 及其倒数。各分块和符号所给的极限互异。比如 $l=4$，$D=\mathbb{CP}^1$，$a=1$ 时同一十一维圆丛上至少有四支。下文不含等分情形。`]
],[2]);
putPair(put,'extensionGauge',["Reduction and removal of both gauges","约化方程与两个规范项的消去"],[
 [t`The proof includes the $l=2$ case above. Keep $\mathrm{Ric}_H=H$ and $\mathrm{Ric}_C=(1+1/r)C$. The classes of $\omega,\sigma$ divided by $2\pi$ are $(l+1)X,rIY/(r+1)$. Use a connection of period $2\pi$ and put`,
 t`以下证明同时适用于上面的 $l=2$ 情形。保持 $\mathrm{Ric}_H=H$ 和 $\mathrm{Ric}_C=(1+1/r)C$。归一化后 $\omega,\sigma$ 除以 $2\pi$ 的类为 $(l+1)X,rIY/(r+1)$。取周期 $2\pi$ 的联络，并令`],
 t`$\begin{gathered}d\eta=\frac{a\omega}{l+1}+\frac{j(r+1)}{rI}\sigma\\ \Theta=\lambda\eta/j+\sqrt p\,\zeta,\quad \beta=\omega+d\zeta\\ d\Theta=\sqrt{2/r}\,\sigma+\sqrt p\,\beta\\ s=(2ru+v)/d,\quad\phi=f-d\,s\\ h=e^{\alpha\phi}k,\quad G=h+e^{2u}C+e^{2v}\Theta^2\end{gathered}$`,
 [t`In the displayed equations for $U,V,T,L,J$ replace $\phi$ by $\alpha\phi$ in exponentials. In $T$ replace $d\phi^2/2$ and $\Delta_k\phi/2$ by $\alpha d\phi^2/2$ and $\alpha\Delta_k\phi/2$. Indeed $\mathrm{Ric}_h+\nabla_h^2\phi=\mathrm{Ric}_k-\alpha(d\phi^2+(\Delta_k\phi)k)/2$ and the drift on basic functions is $e^{-\alpha\phi}\Delta_k$. The mixed equation uses fibre weight $e^{2ru+v-f}$ and an extra $e^{2v}$. The $D$ term vanishes since $\sigma$ is parallel. Changing the Hodge star on two-forms contributes $e^{(l-2)\alpha\phi}$, giving $\delta_k(e^{2v-\alpha\phi}\beta)=0$.`,
 t`在上列 $U,V,T,L,J$ 的指数中，把 $\phi$ 换成 $\alpha\phi$。在 $T$ 中把 $d\phi^2/2$ 和 $\Delta_k\phi/2$ 分别换成 $\alpha d\phi^2/2$ 和 $\alpha\Delta_k\phi/2$。这是因为 $\mathrm{Ric}_h+\nabla_h^2\phi=\mathrm{Ric}_k-\alpha(d\phi^2+(\Delta_k\phi)k)/2$，第一因子上的漂移算子为 $e^{-\alpha\phi}\Delta_k$。混合方程中纤维权重为 $e^{2ru+v-f}$，另有因子 $e^{2v}$。因 $\sigma$ 平行，$D$ 方向自动满足。共形变换给二形式的 Hodge 星带来因子 $e^{(l-2)\alpha\phi}$，故方程为 $\delta_k(e^{2v-\alpha\phi}\beta)=0$。`],
 [t`Use negative divergence $\delta$ and its adjoint. The gauge equations are`,
 t`以 $\delta$ 表示负散度，$\delta^*$ 为其伴随。加入规范项得到`],
 t`$\begin{gathered}S=T-\tfrac12(\operatorname{tr}_k T)k\\ S+\delta_k^*\delta_H(k-H)=0\\ \delta_k(e^{2v-\alpha\phi}\beta)+d\delta_H\zeta=0\end{gathered}$`,
 [t`Only the reduced equations are extended to real $p$ near zero. They contain no square roots. Recover a metric only after both implicit function arguments, at the discrete positive parameters. Applying $\delta_k$ to the last equation makes $\delta_H\zeta$ harmonic, hence constant and zero by integration with $H$. Thus $E=\mathrm{Ric}_G+\nabla_G^2 f-G$ has only block $T$ when $U=V=0$.`,
 t`仅把约化方程延拓到零附近的实参数 $p$。其中没有平方根。两次隐函数论证完成后，再对离散的正参数还原度量。对末式施以 $\delta_k$，得 $\delta_H\zeta$ 调和，故为常数。按 $H$ 积分知其为零。此时若 $U=V=0$，则 $E=\mathrm{Ric}_G+\nabla_G^2 f-G$ 只剩 $T$ 块。`],
 t`$\begin{aligned}\operatorname{div}_{G,f}E-\tfrac12d\operatorname{tr}_G E&=\tfrac12d(\Delta_{G,f}f+2f)\\&=0\quad(L=0)\end{aligned}$`,
 [t`The horizontal divergence is $\operatorname{div}_hT-T(\nabla_h\phi,\cdot)$. Multiplying by $e^{\alpha\phi}$ gives $\operatorname{div}_k T-\alpha(\operatorname{tr}_kT)d\phi/2$. The trace derivative has precisely the same correction, so $\delta_k S=0$. Pairing the gauged equation with $S$ gives $S=0$. Trace reversal is invertible since $2l>2$. Hence $E=0$. Taking its trace together with $L=0$ yields the asserted normalization for $g=2G$, $F=n/2+f$.`,
 t`水平散度为 $\operatorname{div}_hT-T(\nabla_h\phi,\cdot)$。乘 $e^{\alpha\phi}$ 后得到 $\operatorname{div}_k T-\alpha(\operatorname{tr}_kT)d\phi/2$。迹的微分有相同修正，故 $\delta_k S=0$。将规范方程与 $S$ 配对得 $S=0$。因 $2l>2$，取迹可恢复 $T=0$，故 $E=0$。再由迹方程及 $L=0$ 得 $g=2G$、$F=n/2+f$ 所需的归一化。`]
],[2]);
putPair(put,'extensionLinear',["Invertibility of the gauged Einstein operator","带规范的 Einstein 算子为何可逆"],[
 [t`Put $N=2l$. At $(p,f,u,v,k,\zeta)=(0,0,0,0,H,0)$ the metric block is`,
 t`令 $N=2l$。在 $(p,f,u,v,k,\zeta)=(0,0,0,0,H,0)$ 处，度量块为`],
 t`$\begin{gathered}\mathcal B(k)=\mathrm{Ric}_k-\tfrac12(R_k-N+2)k\\ \mathcal A=D\mathcal B_H+\delta_H^*\delta_H\end{gathered}$`,
 [t`It is self-adjoint since $D\mathcal B_H$ is the negative Hessian of $\int(R-N+2)\,dV$ at its critical point. For a unit covector split off its line. The symbol sends`,
 t`临界点处 $D\mathcal B_H$ 来自泛函 $\int(R-N+2)\,dV$ 的负二阶变分，故算子自伴。沿单位余向量分块，主符号为`],
 t`$\begin{pmatrix}a&\eta^t\\\eta&Q\end{pmatrix}\mapsto\begin{pmatrix}a&\eta^t/2\\\eta/2&(Q-\operatorname{tr}(Q)I)/2\end{pmatrix}$`,
 [t`Its pure trace eigenvalue on the last block is $(2-N)/2$. We use ellipticity without a positivity assumption. If $\mathcal A h_0=0$, linearized Bianchi gives $\delta_H\delta_H^*\delta_H h_0=0$. Pair first with $\delta_H h_0$, then pair $\delta_H^*\delta_H h_0=0$ with $h_0$. Thus $\delta_H h_0=0$. Taking the trace gives $(-\Delta_H-1)\operatorname{tr}h_0=0$. Hopf pullback gives function eigenvalues $q(q+2l)/(2l+2)$ for even $q\ge0$, excluding one.`,
 t`末块纯迹方向特征值为 $(2-N)/2$。这里只使用椭圆性，不假定主符号正定。若 $\mathcal A h_0=0$，线性化 Bianchi 恒等式给出 $\delta_H\delta_H^*\delta_H h_0=0$。先与 $\delta_H h_0$ 配对，再将 $\delta_H^*\delta_H h_0=0$ 与 $h_0$ 配对，得 $\delta_H h_0=0$。取迹得 $(-\Delta_H-1)\operatorname{tr}h_0=0$。由 Hopf 提升，函数谱为 $q(q+2l)/(2l+2)$，其中 $q\ge0$ 为偶数，故不含一。`],
 [t`Write $B=h_0$, now transverse and traceless, and denote the complex structure by $J_H$. The Einstein variation and the Fubini–Study curvature tensor give`,
 t`现令 $B=h_0$，它无散且无迹。以 $J_H$ 表示复结构。Einstein 变分和 Fubini–Study 曲率公式给出`],
 t`$\begin{gathered}\nabla^*\nabla B=2\mathring R B\\(2l+2)\mathring R B=-B+3B(J_H\cdot,J_H\cdot)\end{gathered}$`,
 [t`Commuting derivatives gives $\sum_i[\nabla_i,\nabla_j]B_{ik}=B_{jk}-(\mathring R B)_{jk}$. Hence $\int\nabla_i B_{jk}\nabla_j B_{ik}=\int(\langle\mathring R B,B\rangle-|B|^2)$. Expand the squared norm of the sum of the three cyclic derivatives, using the equation for the three diagonal terms.`,
 t`交换协变导数得 $\sum_i[\nabla_i,\nabla_j]B_{ik}=B_{jk}-(\mathring R B)_{jk}$。因此 $\int\nabla_i B_{jk}\nabla_j B_{ik}=\int(\langle\mathring R B,B\rangle-|B|^2)$。展开三个循环导数之和的模方，三个对角项用方程代入，得到`],
 t`$\begin{aligned}0&\le12\int\langle\mathring R B,B\rangle-6\int|B|^2\\&\le(12/(l+1)-6)\int|B|^2\end{aligned}$`,
 [t`Thus $B=0$ for $l\ge2$. Elliptic Fredholm theory and Schauder estimates give a bounded inverse. Equivariance preserves invariant sections. The one-form block $\delta_H d+d\delta_H$ is invertible since the first Betti number vanishes.`,
 t`因 $l\ge2$，故 $B=0$。由椭圆 Fredholm 理论和 Schauder 估计得到有界逆。等变性保证逆保持不变截面。第一 Betti 数为零，故单形式块 $\delta_H d+d\delta_H$ 也可逆。`]
],[2]);
putPair(put,'extensionProof',["Projection and the first implicit function theorem","正交投影与第一次隐函数定理"],[
 [t`Use $K=U(b)\times U(l+1-b)$ invariant $C^{k_0,\gamma}$ spaces, $k_0\ge4$, $0<\gamma<1$, with target two orders lower. Set $W=(2rU+V)/d$. Linearize $(L,W,V-U)$ followed by the two gauge equations in $(f,s,w,k,\zeta)$. The derivative is lower triangular. The first three blocks are`,
 t`取 $K=U(b)\times U(l+1-b)$ 不变的 $C^{k_0,\gamma}$ 空间，$k_0\ge4$，$0<\gamma<1$，目标空间低两阶。令 $W=(2rU+V)/d$。将 $(L,W,V-U)$ 及两个带规范方程依次对 $(f,s,w,k,\zeta)$ 线性化，得到下三角算子。前三个对角块为`],
 t`$\Delta_H+2,\quad-\Delta_H-2,\quad-\Delta_H+2+2/r$`,
 [t`Only the first two have kernels. Degree-two Hopf harmonics are traceless Hermitian quadratics. Block symmetry leaves just the line spanned by $x$. Define $P(y)=\int xy/\int x^2$ using $H$. Averaging any eigenfunction of eigenvalue two over $K$ shows that invariant functions with $P=0$ are orthogonal to the full kernel. The beta law of $|z'|^2/|z|^2$ has parameters $b,l+1-b$. Hence`,
 t`仅前两个块有核。二次 Hopf 不变球谐函数对应无迹 Hermitian 型，分块对称性只留下 $x$ 张成的直线。在固定 $H$ 测度下定义 $P(y)=\int xy/\int x^2$。将任意特征值二的特征函数按 $K$ 平均，可知 $P=0$ 的不变函数正交于整个核。因 $|z'|^2/|z|^2$ 服从参数为 $b,l+1-b$ 的 Beta 分布，故`],
 t`$\mu=P(x^2)=2(l+1-2b)/(l+3)>0$`,
 [t`Prescribe $P(f)=p(A+dB)$ and $P(s)=pB$. Project $L,W$ off $x$. On the two complements and the remaining full invariant spaces the derivative is invertible. All nonlinear expressions are smooth near the background. The implicit function theorem gives projected solutions smoothly in $(p,A,B)$. Ellipticity persists locally and the omitted terms are scalar multiples of the smooth function $x$, so elliptic regularity gives smoothness in space.`,
 t`指定 $P(f)=p(A+dB)$、$P(s)=pB$，将 $L,W$ 投到 $x$ 的正交补。前两项取正交补，其余用完整不变空间，此时导数可逆。非线性映射在背景附近光滑，隐函数定理给出光滑依赖于 $(p,A,B)$ 的投影解。椭圆性在邻域内保持，投掉的项只是光滑函数 $x$ 的常数倍，故由椭圆正则性得到空间光滑性。`]
],[2]);
putPair(put,'extensionJets',["Metric and connection variations","度量与联络的一阶修正"],[
 [t`Subscripts denote Taylor coefficients in $p$. Differentiating at fixed $(A,B)$ gives`,
 t`下标表示关于 $p$ 的 Taylor 系数。固定 $(A,B)$ 求导得到`],
 t`$\begin{gathered}f_1=(A+dB)x,\quad s_1=l/(4d)+Bx\\w_1=-lr/(4(r+1)),\quad\phi_1=-l/4+Ax\\k_1=\kappa H,\quad\kappa=\alpha l/4-1/2\end{gathered}$`,
 [t`The metric forcing in $T$ is $-\alpha(\Delta_H+2)\phi_1H/2-H/2=\kappa H$. Constant scaling has zero Ricci variation as a covariant tensor, so $k_1$ cancels that forcing. Only for $l=2$ is $k_1=0$. In particular $(\Delta_k)'x=2\kappa x$.`,
 t`在 $T$ 中度量以外的强迫项为 $-\alpha(\Delta_H+2)\phi_1H/2-H/2=\kappa H$。常数缩放不改变协变 Ricci 张量，故 $k_1$ 恰好抵消该项。只有 $l=2$ 时 $k_1=0$。特别地，$(\Delta_k)'x=2\kappa x$。`],
 [t`Set $M=2B-\alpha A$. Constant metric scaling preserves coclosedness of $\omega$. Since $\iota_{\nabla_H x}\omega$ is Killing with Hodge eigenvalue two, the linearized connection equation gives`,
 t`令 $M=2B-\alpha A$。度量的常数缩放保持 $\omega$ 余闭。因 $\iota_{\nabla_H x}\omega$ 为 Hodge 特征值二的 Killing 单形式，线性化联络方程给出`],
 t`$\begin{gathered}\zeta_1=M\iota_{\nabla_H x}\omega/2\\\langle\omega,d\zeta_1\rangle=M\Delta_H x/2=-Mx\\J_1=l(2v_1-\alpha\phi_1-2\kappa)-2Mx\\P(J_1)=(l-2)M\end{gathered}$`,
 [t`Thus for $l=2$, $J_1=(3-r)/(r+1)$ is constant. Dropping the connection variation would change the projected equation even in this case.`,
 t`所以 $l=2$ 时 $J_1=(3-r)/(r+1)$ 为常数。即使在此情形，漏掉联络修正也会改变投影方程。`]
],[2]);
putPair(put,'extensionCheck',["Two simple roots for each unequal split","每个不等分块对应两个单根"],[
 [t`For every nearby $(A,B)$ the two residuals $P(L),P(W)$ vanish to first order, including their constant terms. Taylor’s integral remainder therefore extends their quotient by $p^2$ smoothly across zero. Omitting terms in the image of $\Delta_H+2$ and constant functions, the second coefficients are`,
 t`对邻域内任意 $(A,B)$，两个残差 $P(L),P(W)$ 的常数项和一次项都消失。由 Taylor 积分余项，除以 $p^2$ 后可光滑延拓到零。略去 $\Delta_H+2$ 的像及常数函数，二阶系数为`],
 t`$\begin{aligned}L_2&\equiv2\kappa f_1+2\alpha\phi_1f_1\\W_2&\equiv-2\kappa Bx+2s_1^2\\&\quad-2\alpha\phi_1s_1+J_1/(2d)\end{aligned}$`,
 [t`Indeed the remaining quadratic warping term is $-2(d+1)w_1^2/d^2$, a constant. With $t=l-1$ the projections at zero are`,
 t`剩余的翘曲二次项为常数 $-2(d+1)w_1^2/d^2$。令 $t=l-1$，在零处投影得到`],
 t`$\begin{aligned}\mathcal F_1&=(A+dB)(-1+2\alpha\mu A)\\\mathcal F_2&=B+(2tB-A)/d\\&\quad+2\mu B^2-2\alpha\mu AB\end{aligned}$`,
 [t`For $A+dB\ne0$ both equations vanish exactly at`,
 t`对 $A+dB\ne0$，两式同时为零的解恰为`],
 t`$\begin{gathered}A=(2\alpha\mu)^{-1},\quad B_\pm=\frac{A}{d}(-1\pm\sqrt{1+d/t})\\ \det D_{A,B}\mathcal F=2(t+d)/d\end{gathered}$`,
 [t`The second implicit function theorem gives $A(p),B(p)$ at each root. For $l=2$ the second residual becomes $((d+2)B-A)/d+4(B^2-AB)/5$. For $r=1$ as well, $B=5/12,-5/4$ and the determinant is $8/3$. For an equal split $\mu=0$ this argument gives no nontrivial root.`,
 t`第二次隐函数定理在每个根附近给出 $A(p),B(p)$。当 $l=2$，第二个残差化为 $((d+2)B-A)/d+4(B^2-AB)/5$。再取 $r=1$ 得 $B=5/12,-5/4$，行列式为 $8/3$。等分时 $\mu=0$，此论证得不到非平凡根。`],
 [t`Since $u_1=l/[4(r+1)]+B_\pm x$, the mixed-plane argument still applies. At the two endpoint submanifolds the normal complex lines have $\nabla_H^2x=+1,-1$ respectively. Ricci is positive for small $p$ since the submersion formulas give $|\nabla^2_G f|=O(p)$ on the local circle covers, but weak PIC fails. For instability replace the horizontal tensor $P$ in the index argument by the one on $\mathbb{CP}^l$ and $4/7$ by $2l/n$. The local product limit is Einstein by $U=V=T=0$ at zero.`,
 t`由于 $u_1=l/[4(r+1)]+B_\pm x$，混合截面论证仍然适用。两个端点子流形的法复线方向上 $\nabla_H^2x$ 分别为 $+1,-1$。对充分小的 $p$，由局部展开圆周坐标后的下沉公式知 $|\nabla^2_G f|=O(p)$，从而 Ricci 正定，但弱 PIC 不成立。指标论证中改用 $\mathbb{CP}^l$ 的水平张量，并将 $4/7$ 换为 $2l/n$。局部乘积极限在零处满足 $U=V=T=0$，故为 Einstein。`]
],[2]);
putPair(put,'extensionFactors',["Independent twists on several Kähler–Einstein factors","多个 Kähler–Einstein 因子上的独立扭转"],[
 [t`Take positive compact Kähler–Einstein factors $D_i$ of real dimension $d_i$ with $c_1(D_i)=I_i Y_i$. For arbitrary positive integers $e_i$ take bundle class $aX+j\sum e_i Y_i$. Set $d=1+\sum d_i$. Choose $\lambda>0$, $0<g_i\le1$ by`,
 t`取实维数为 $d_i$ 的紧致正 Kähler–Einstein 因子 $D_i$，满足 $c_1(D_i)=I_iY_i$。对任意正整数 $e_i$，取圆丛的类为 $aX+j\sum e_iY_i$。令 $d=1+\sum d_i$，用下式确定 $\lambda>0$ 和 $0<g_i\le1$。`],
 t`$\lambda e_i/I_i=\frac{\sqrt{2g_i}}{1+g_i},\qquad \sum d_i g_i=2$`,
 [t`Each right side increases up to $g_i=1$. When the first $g_i$ reaches one the sum is at least two, so the parameters exist uniquely. Normalize $\mathrm{Ric}_{C_i}=(1+g_i)C_i$. Then $\Theta=\lambda\eta/j+\sqrt p\,\zeta$ has curvature $\sum\sqrt{2g_i}\sigma_i+\sqrt p\,\beta$ with the corresponding connection and unchanged formula for $p$. Replace $2r\,du^2$ by $\sum d_i\,du_i^2$, use separate warps $e^{2u_i}C_i$ and set $s=(\sum d_i u_i+v)/d$.`,
 t`第一式右侧在 $g_i\le1$ 时严格递增。首个 $g_i$ 到达一时总和已至少为二，故参数存在且唯一。归一化 $\mathrm{Ric}_{C_i}=(1+g_i)C_i$。取相应联络，沿用 $p$ 的公式，则 $\Theta=\lambda\eta/j+\sqrt p\,\zeta$ 的曲率为 $\sum\sqrt{2g_i}\sigma_i+\sqrt p\,\beta$。用 $\sum d_i\,du_i^2$ 替换 $2r\,du^2$，令各因子独立翘曲为 $e^{2u_i}C_i$，取 $s=(\sum d_i u_i+v)/d$。`],
 t`$\begin{aligned}U_i={}&-\Delta_k u_i+e^{\alpha\phi}\big((1+g_i)e^{-2u_i}\\&-g_i e^{2v-4u_i}-1\big)\\V={}&-\Delta_k v+pJ/2\\&+e^{\alpha\phi}\big(\tfrac12\sum d_i g_i e^{2v-4u_i}-1\big)\end{aligned}$`,
 [t`For $z=(u_i,v)$ the linear block is $-\Delta_H-2+2\mathcal L$ with`,
 t`对 $z=(u_i,v)$，线性块为 $-\Delta_H-2+2\mathcal L$，其中`],
 t`$\mathcal Lz=\big((g_i(u_i-v))_i,\ \sum d_i g_i(v-u_i)\big)$`,
 [t`In weights $(d_i,1)$ the quadratic form is $\sum d_i g_i(u_i-v)^2$. The kernel is the common scale. On its orthogonal complement the nonconstant modes are invertible by the spectral gap two. For constants $\mathcal Lz=z$ implies $(g_i-1)u_i=g_i v$ and $v=\sum d_i g_i u_i$. If all $g_i<1$, the signs force $z=0$. An endpoint $g_i=1$ requires a single two-dimensional factor and again $z=0$.`,
 t`在权重 $(d_i,1)$ 下二次型为 $\sum d_i g_i(u_i-v)^2$，核为共同缩放方向。其正交补上的非常数模由第一正特征值二保证可逆。常数模若 $\mathcal Lz=z$，则 $(g_i-1)u_i=g_i v$ 且 $v=\sum d_i g_i u_i$。当所有 $g_i<1$，符号相反迫使 $z=0$。若有 $g_i=1$，只能有一个二维因子，此时仍有 $z=0$。`],
 [t`For $W=(\sum d_i U_i+V)/d$ write the potential inside $e^{\alpha\phi}$ as $Q(z)-1$. For mean-zero $w$, $Q(0)=1$, $Q(s\mathbf1+w)=e^{-2s}Q(w)$ and $DQ(0)w=0$. The first variation in the complement is constant since forcing there is constant. Thus $s_1$ is unchanged, the quadratic part contributes only $2s_1^2$ modulo constants, and $P(J_1)=(l-2)M$ still holds. This gives the same roots and determinant.`,
 t`对 $W=(\sum d_i U_i+V)/d$，令 $e^{\alpha\phi}$ 内的势项为 $Q(z)-1$。则 $Q(0)=1$，$Q(s\mathbf1+w)=e^{-2s}Q(w)$，对加权均值为零的 $w$ 有 $DQ(0)w=0$。此补空间的一阶强迫为常数，解也为常数。故 $s_1$ 不变，二次项除常数外仅余 $2s_1^2$，且仍有 $P(J_1)=(l-2)M$。投影根与行列式不变。`],
 [t`For two projective lines with $a=1$ and twists $(1,q)$, Gysin gives $H^2=\mathbb Z^2$ and $H^4=\mathbb Z Y_1Y_2$. As $X=-j(Y_1+qY_2)$ the first Pontryagin class is $2(l+1)qj^2 Y_1Y_2$. Distinct primes $q$ give distinct square classes even if $j$ varies.`,
 t`取两个射影直线，$a=1$，扭转数为 $(1,q)$。Gysin 列给出 $H^2=\mathbb Z^2$ 和 $H^4=\mathbb Z Y_1Y_2$。由 $X=-j(Y_1+qY_2)$，第一 Pontryagin 类为 $2(l+1)qj^2Y_1Y_2$。不同素数 $q$ 对应不同平方类，即使 $j$ 变化也能区分底层流形。`]
],[2]);
put('extensionTopology',['Infinitely many simply connected manifolds in each dimension','每个相应维数有无穷多个单连通流形'],
 t`Here the base is $\mathbb{CP}^2\times\mathbb{CP}^r$. Take $\gcd(a,j)=1$. The homotopy sequence gives simple connectivity. For $r=1$ the Gysin map from degree two to four has columns $(a,j),(0,a)$ in the basis $X^2,XY$. Its cokernel is $\mathbb Z/a^2\mathbb Z$. Vary $a$ and then take a sufficiently large coprime $j$.`+'\n\n'+t`For $r\ge2$ set $a=1$. In degree four the relations are $X^2+jXY=XY+jY^2=0$. Hence $H^4=\mathbb Z Y^2$ and $X^2=j^2Y^2$. The circle direction is trivial, so the tangent bundle has $p_1=(3j^2+r+1)Y^2$. Its divisibility distinguishes the manifolds as $j$ varies.`,
 t`此处底空间为 $\mathbb{CP}^2\times\mathbb{CP}^r$。取 $\gcd(a,j)=1$。同伦正合列给出单连通性。若 $r=1$，Gysin 列中从二次到四次的乘法映射在基 $X^2,XY$ 下的两列为 $(a,j),(0,a)$，该映射的余核为 $\mathbb Z/a^2\mathbb Z$。改变 $a$，再分别取充分大且互素的 $j$ 即可。`+'\n\n'+t`若 $r\ge2$，固定 $a=1$。四次上同调的关系是 $X^2+jXY=XY+jY^2=0$，故 $H^4=\mathbb Z Y^2$ 且 $X^2=j^2Y^2$。圆周切向平凡，因此切丛满足 $p_1=(3j^2+r+1)Y^2$。当 $j$ 变化时，第一 Pontryagin 类的整除度区分这些流形。`,[2]);
}
{
const root=t`$0.439225289908<c<0.439225289909$`;
const P=t`$\begin{gathered}-1\le t\le1,\quad x_i,z_i\ge-1\\\sum x_i\le1+3t,\quad\sum z_i\le1-3t\\s=x_1+z_1\ge-1\end{gathered}$`;
const I=t`$\begin{gathered}s=u+v-2,\quad W=(A-u)^3(B-v)^3\\ I_4(c)=\int_{-1}^1\int_{D_t}s e^{-cs} W\,du\,dv\,dt=0\end{gathered}$`;
const mdef=t`$u=1+x_1,\ v=1+z_1,\ A=5+3t,\ B=5-3t$`;
const domain=t`$D_t=[0,A]\times[0,B]\cap\{u+v\ge1\}$`;
const put=add({
 id:'SHOU18',slug:'ou-toric-shrinker',group:'closed',originalDim:'18',dim:t`16+2k,\quad k\ge0`,fits:'16+even',
 name:['Ou’s family II · Toric shrinkers with negative Ricci directions','Ou’s family II · 具有负 Ricci 方向的环面收缩子'],
 spaceTex:t`X_{P}\quad(\dim_{\mathbb C} X_P=9)`,symmetry:t`$T^9$`,kahler:true,
 keywords:'Ou Ou\'s family II 16d 18d 十六维 十八维 Wang Zhu toric negative Ricci strict cylindrical scalar bound moment polytope Fano 截角 负方向 圆柱下界',
 summary:[t`On the original eighteen-dimensional compact Kähler shrinker $R>17/2$ everywhere, yet at a torus fixed point the Ricci tensor has a negative eigenvalue of real multiplicity two. The minimum of $R$ occurs on a different face, where Ricci is positive.`,
 t`原始的十八维紧致 Kähler 收缩子处处满足 $R>17/2$，但在环面不动点存在实重数为二的负 Ricci 特征值。标量曲率在另一个面上取最小值，那里 Ricci 正定。`],
 metric:[t`The original example uses a smooth anticanonical polytope in $(t,x,z)$ with $x,z\in\mathbb R^4$.`+'\n\n'+P+'\n\n'+t`Its 82 vertices satisfy the Delzant condition. The Wang–Zhu metric $g_0$ has soliton constant one. Set $g=2g_0$ and retain the moment map $\mu$ of $g_0$. The coefficient below is the unique root of the weighted barycenter equation. The normalization is $R+|\nabla F|^2=F$.`,
 t`原例的反典范矩多面体取坐标 $(t,x,z)$，其中 $x,z\in\mathbb R^4$。`+'\n\n'+P+'\n\n'+t`全部 82 个顶点均满足 Delzant 条件。Wang–Zhu 度量 $g_0$ 的孤立子常数为一。取 $g=2g_0$，保留 $g_0$ 的矩映射 $\mu$。下式中的系数为加权重心方程的唯一根，归一化取 $R+|\nabla F|^2=F$。`],
 formula:t`\begin{gathered}F=9+cs\circ\mu\\0.439225289908<c<0.439225289909\end{gathered}`
},['A strict cylindrical scalar bound with negative Ricci directions','严格圆柱标量曲率下界与 Ricci 负方向'],'mixed','exact',[wz,hm,ln,{label:"A. Paffenholz · Smooth reflexive polytopes, dimension seven",url:"https://polymake.org/polytopes/paffenholz/www/fano.html"},{label:"Atlas · Census input and archive verification",url:"https://github.com/WQLie/ricci-soliton-atlas/blob/main/ou7-data.py"},{label:"Atlas · Fixed-point exclusion in complex dimension seven",url:"https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-ou7.cjs"}]);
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
putPair(put,'extensionLow',["A 16-dimensional example and all dimensions divisible by four from 16","十六维例子及其在 4m 维的推广"],[
 [t`For $m\ge4$ set $L=2m$ and $n=2L$. Use Ou’s single primitive cut, now on two coordinates of the same simplex. Take $x\in\mathbb R^m$, $z\in\mathbb R^{m-1}$ and let`,
 t`对 $m\ge4$，取 $L=2m$、$n=2L$。沿用欧剑宇的一次原始截角，这次在同一单形中选取两个坐标。取 $x\in\mathbb R^m$、$z\in\mathbb R^{m-1}$，令`],
 t`$\begin{gathered}-1\le t\le1,\qquad x_i,z_j\ge-1\\ \sum x_i\le1+(m-1)t\\ \sum z_j\le1-(m-1)t\\ s=x_1+x_2\ge-1\end{gathered}$`,
 [t`For the Wang–Zhu metric scaled to soliton constant $1/2$ the two coefficients below solve the weighted barycenter equations. The scalar interval and the Ricci value at the indicated fixed point are`,
 t`将 Wang–Zhu 度量缩放到孤立子常数 $1/2$。以下两个系数由加权重心方程确定。全局标量曲率区间与指定不动点的 Ricci 值为`],
 t`$\begin{gathered}F=L+c t+b s,\quad b+|c|<1/2\\ \min R=L-b-|c|\\\max R=L+c+2(m-1)b\\ \lambda_{\min}(\mathrm{Ric}^\sharp_p)=\frac{1-c-(m-1)b}{2}<0\end{gathered}$`,
 [t`For $m=4$ one has $|c+0.002378510371|<10^{-10}$ and $|b-0.445262582404|<10^{-10}$. Thus $\min R>7.5523$ and $\lambda_{\min}(\mathrm{Ric}^\sharp_p)<-0.1667$. For every $m$, $R>(n-1)/2$. This construction uses no sphere product. The dimension comparison below concerns torus fixed points only.`,
 t`当 $m=4$，有 $|c+0.002378510371|<10^{-10}$、$|b-0.445262582404|<10^{-10}$。因此 $\min R>7.5523$，且 $\lambda_{\min}(\mathrm{Ric}^\sharp_p)<-0.1667$。对所有 $m$ 均有 $R>(n-1)/2$。构造未用圆球直积。下文的维数比较仅针对环面不动点。`],
 [t`The direct substitution $m=3$ with twist three in the original two equal blocks would make the first total one at $t=-1$. A vertex with $U_1=1,V_0=7$ would then lie on the cut as well as all seven old facets through it. This violates simplicity. Moving the cut and retaining a first total of at least two avoids this obstruction.`,
 t`若在原有等大双块中直接取 $m=3$、扭转数三，$t=-1$ 时第一块总长为一。顶点 $U_1=1,V_0=7$ 同时落在截角面及原有七个相邻刻面上，违反单纯性。移动截角并保持第一块总长至少为二可避开这个障碍。`]
],[2,3]);
putPair(put,'extensionVertices',["The cut, edge weights and scalar endpoints","截角、原始边权重及标量曲率端点"],[
 [t`Let $H=m+(m-1)t$, $U_i=1+x_i$ and $V_j=1+z_j$. Include one slack coordinate per block. Their totals are $H+1\ge2$ and $L-H\ge1$. At every vertex $t=\pm1$ by counting active constraints. The second block has one positive coordinate. Off the cut the first block has just one, indexed by 1 or 2. On the cut it has one of these two of size one and exactly one other positive coordinate. The new normal replaces one old normal by the sum of two, preserving unimodularity. All supports are one and the origin is interior. There are $4m^2$ vertices, hence 64 when $m=4$.`,
 t`令 $H=m+(m-1)t$，$U_i=1+x_i$，$V_j=1+z_j$。每块另加一个松弛坐标，总长为 $H+1\ge2$ 和 $L-H\ge1$。计数活动约束知顶点必有 $t=\pm1$，第二块恰有一个正坐标。截角面外第一块只有一个正坐标，下标为一或二。截角面上这两者中有一个等于一，此外还有且仅有一个正坐标。新法向将原有两个法向之一替换为二者之和，保持幺模性。所有支撑数均为一，原点在内部。顶点共 $4m^2$ 个，$m=4$ 时为 64 个。`],
 [t`At $p$ take $t=-1$, $U_1=2$, $V_0=L-1$. In the primitive coordinates $1+t,U_0,U_2,\ldots,U_m,V_1,\ldots,V_{m-1}$ the slopes of $ct+bs$ are`,
 t`在 $p$ 处取 $t=-1$、$U_1=2$、$V_0=L-1$。以 $1+t,U_0,U_2,\ldots,U_m,V_1,\ldots,V_{m-1}$ 为原始坐标，$ct+bs$ 的斜率为`],
 t`$\big(c+(m-1)b,(-b)^{[m-1]},0^{[m]}\big)$`,
 [t`Each slope $a$ gives the real double eigenvalue $(1-a)/2$. The first one is negative. No estimate of the global Ricci minimum is needed. The allowed range $-1\le s\le(m-1)(1+t)$ gives the extrema of $F$. The preceding Bochner argument with $b+|c|$ in place of the scalar deficit gives the exact minimum of $R$, and $R\le F$ gives the maximum with equality at a maximizer of $F$.`,
 t`每个斜率 $a$ 给出实重数二的特征值 $(1-a)/2$。首个特征值为负。这里无需判定 Ricci 的全局最小值。由 $-1\le s\le(m-1)(1+t)$ 读出 $F$ 的极值。将上面的 Bochner 论证中标量曲率的亏量换为 $b+|c|$，即得 $R$ 的精确最小值。由 $R\le F$ 及其在 $F$ 最大点取等号得到最大值。`],
 [t`Set $h=s+1$. Integrate over $-1\le t\le1$, $0\le h\le H$. Up to the factor $1/((m-2)!(m-1)!)$ the measure is`,
 t`令 $h=s+1$，积分域为 $-1\le t\le1$、$0\le h\le H$。略去常数因子 $1/((m-2)!(m-1)!)$ 后测度为`],
 t`$D\,dt\,dh=(1+h)(H-h)^{m-2}(L-H)^{m-1}\,dt\,dh$`,
 [t`Given $t,s$ the coordinate means in the two selected positions, the remaining first block and the second block are $s/2$, $((m-1)t-s)/(m-1)$ and $-(m-1)t/m$. Thus it suffices to minimize the strictly convex $\Phi(c,b)=\int e^{-ct-bs}D\,dt\,dh$.`,
 t`给定 $t,s$，两个选中坐标、第一块其余坐标、第二块坐标的条件均值分别为 $s/2$、$((m-1)t-s)/(m-1)$ 和 $-(m-1)t/m$。故只需求严格凸函数 $\Phi(c,b)=\int e^{-ct-bs}D\,dt\,dh$ 的极小点。`]
],[2,3]);
putPair(put,'extensionFinite',["Rational enclosures in dimensions 16, 20, 24 and 28","十六、二十、二十四和二十八维的有理数核验"],[
 [t`Normalize $\Phi$ by its unweighted mass. In the order $m=4,5,6,7$, the root is in the open ball of radius $10^{-10}$ around the indicated pair $(c,b)$.`,
 t`将 $\Phi$ 除以未加权总质量。按 $m=4,5,6,7$ 的顺序，根位于下列各对 $(c,b)$ 为中心、半径 $10^{-10}$ 的开球内。`],
 t`$10^{-12}\begin{pmatrix}-2378510371&445262582404\\-487215730&438043792031\\-78532720&433872819254\\-10338264&431017286633\end{pmatrix}$`,
 [t`To compute the moments of $t^i s^j$, expand $(h-1)^j(1+h)$ and integrate each $h^q(H-h)^{m-2}$ as $H^{q+m-1}\mathrm B(q+1,m-1)$. The remaining polynomial in $t$ integrates exactly on $[-1,1]$. For $u=-ct-bs$ at the centers one has $|u|<6$, $u<1/2$. Replacing $e^u$ by its polynomial through degree 48 costs at most $2\cdot6^{49}12^2/49!$ per normalized derivative of order one or two.`,
 t`为计算 $t^i s^j$ 的矩，先展开 $(h-1)^j(1+h)$，将每项 $h^q(H-h)^{m-2}$ 积分为 $H^{q+m-1}\mathrm B(q+1,m-1)$。剩余的 $t$ 多项式在 $[-1,1]$ 上精确积分。中心处 $u=-ct-bs$ 满足 $|u|<6$、$u<1/2$。将 $e^u$ 截断至 48 次，归一化的一阶、二阶导数每项误差至多为 $2\cdot6^{49}12^2/49!$。`],
 [t`Exact rational bounds give $\|\nabla\Phi\|<10^{-12}$ and $\nabla^2\Phi>I/16$ at each center. Throughout its ball the Hessian is at least $e^{-13\cdot10^{-10}}$ times the center Hessian. The outward derivative on the boundary is positive, giving an interior minimizer. The entire ball satisfies $b+|c|<1/2$ and $c+(m-1)b>1$.`,
 t`有理数运算给出各中心处 $\|\nabla\Phi\|<10^{-12}$、$\nabla^2\Phi>I/16$。球内 Hessian 至少为中心 Hessian 的 $e^{-13\cdot10^{-10}}$ 倍。边界外法向导数严格为正，故极小点在球内。整个球都满足 $b+|c|<1/2$ 及 $c+(m-1)b>1$。`]
],[2]);
putPair(put,'extensionUniform',["Uniform proof for all m ≥ 8","对全部 m ≥ 8 的统一证明"],[
 [t`Use $dH$ instead of $dt$. Extend $1\le H\le L-1$ to $0\le H\le L$, still requiring $h\le H$. Divide both integrals by $D_L=\mathrm B(m-1,m)L^{L-1}/(L-1)$. At $c=0$ the extended integral equals $\mathbb E[(1+h)e^{-b(h-1)}]$ for $d\mathbb P_L=(L-1)(1-h/L)^{L-2}dh/L$ on $[0,L]$. Indeed conditional on $h$, $(H-h)/(L-h)$ has law $\mathrm{Beta}(m-1,m)$. In particular`,
 t`将 $dt$ 换为 $dH$，把 $1\le H\le L-1$ 扩大为 $0\le H\le L$，保留 $h\le H$。两个积分同除以 $D_L=\mathrm B(m-1,m)L^{L-1}/(L-1)$。当 $c=0$，扩大后的积分等于$[0,L]$ 上概率密度 $(L-1)(1-h/L)^{L-2}/L$ 下的 $\mathbb E[(1+h)e^{-b(h-1)}]$。事实上给定 $h$ 时，$(H-h)/(L-h)$ 服从 $\mathrm{Beta}(m-1,m)$ 分布。因此`],
 t`$\begin{gathered}\mathbb E[t\mid h]=\kappa s,\quad \kappa=\frac{m}{(m-1)(L-1)}\\ \operatorname{Var}(t\mid h)=\frac{m(L-h)^2}{(m-1)(L-1)^2 L}\end{gathered}$`,
 [t`Both derivatives vanish at $(0,b_*)$ when $\mathbb E[(h^2-1)e^{-b_*h}]=0$. The Taylor bounds in the equal-block check below at $3/8$ and $9/20$ give positive and negative signs respectively. After clearing $L(L+1)\cdots(L+14)$ and writing $L=16+y$, the lower polynomial and the negative upper polynomial each have 16 positive coefficients. Hence $3/8<b_*<9/20$.`,
 t`当 $\mathbb E[(h^2-1)e^{-b_*h}]=0$ 时，两个偏导数在 $(0,b_*)$ 同时为零。下文等大分块的 Taylor 界在 $3/8$ 和 $9/20$ 处分别给出正号和负号。乘 $L(L+1)\cdots(L+14)$ 并置 $L=16+y$，下界多项式及上界的相反数均有 16 个正系数。因此 $3/8<b_*<9/20$。`],
 [t`On the radius $1/50$ ball about this center, the extended Hessian exceeds $I/(4L)$. Restrict to $0\le h\le1$, where the density exceeds $1/3$, the exponential exceeds $9/10$ and the conditional variance is at least $1/L$. In direction $(u,v)$ integrate the conditional square $u^2\operatorname{Var}(t\mid h)+(v+\kappa u)^2s^2$. Use`,
 t`在此中心的半径 $1/50$ 球内，扩大积分的 Hessian 大于 $I/(4L)$。限制到 $0\le h\le1$，此处概率密度大于 $1/3$，指数权重大于 $9/10$，条件方差至少为 $1/L$。在方向 $(u,v)$ 上对条件二阶矩 $u^2\operatorname{Var}(t\mid h)+(v+\kappa u)^2s^2$ 积分，并使用`],
 t`$\begin{gathered}(v+\kappa u)^2\ge v^2/2-\kappa^2u^2,\quad\kappa\le2/L\\ \int_0^1(1+h)dh=3/2,\quad \int_0^1(1+h)s^2dh=5/12\end{gathered}$`,
 [t`The omitted gradient is bounded by integrating $2(h+3)(1+h)e^{-h/3}$ against the two power factors. This function is at most 16 on $[0,1]$ and integrates to 198 on $[0,\infty)$. For $H\le1$ integrate $(H-h)^{m-2}$ first. For $H\ge L-1$ bound it by $L^{m-2}$. The gradient error is at most`,
 t`删去的梯度项由 $2(h+3)(1+h)e^{-h/3}$ 乘两个幂因子的积分控制。该函数在 $[0,1]$ 上至多为 16，在 $[0,\infty)$ 上积分为 198。对 $H\le1$ 先积 $(H-h)^{m-2}$，对 $H\ge L-1$ 将其放大为 $L^{m-2}$。梯度误差至多为`],
 t`$\begin{aligned}E_m&=\frac{16 L^{m-1}}{m(m-1)D_L}+\frac{198 L^{m-2}}{mD_L}\\ L E_m&=(115m-99)\binom{2m}{m}L^{-m}<1/400\end{aligned}$`,
 [t`The bound holds at eight and the ratio of successive expressions is below $8/(2m+2)$. Thus the true outward derivative is positive since the extended one is at least $1/(200L)$. The ball gives both strict inequalities. The minimizer is within $4L E_m$ of the extended root. Dominated convergence as for equal blocks yields $c\to0$, $b\to\sqrt2-1$. Hence the displayed negative eigenvalue divided by $n$ tends to $-(\sqrt2-1)/8$.`,
 t`末式在八处成立，且相邻两项之比小于 $8/(2m+2)$。扩大积分的外法向导数至少为 $1/(200L)$，故原积分在球面上的外法向导数也严格为正。整个球满足所需的两个严格不等式。极小点距扩大积分的根至多 $4L E_m$。与等大分块情形一样，用控制收敛得 $c\to0$、$b\to\sqrt2-1$。所以给出的负特征值除以 $n$ 后趋于 $-(\sqrt2-1)/8$。`]
],[2]);
putPair(put,'extensionCensus',["The least real dimension for the toric fixed-point test","环面不动点判据的最低实维数"],[
 [t`Assume the completeness of the smooth toric Fano census in complex dimension seven. Among compact smooth toric Kähler–Ricci shrinkers with the strict scalar bound, dimension 16 is the first with a negative Ricci direction at a torus fixed point. This computation does not test other points or non-toric metrics.`,
 t`以复七维光滑环面 Fano 分类表的完备性为前提。在满足严格标量曲率下界的紧致光滑环面 Kähler–Ricci 收缩子中，环面不动点处出现负 Ricci 方向的最低实维数为十六。此计算不涉及其他点或非环面度量。`],
 t`$\begin{gathered}P=\{y:a_i\cdot y\ge-1\}\\ F=7+\beta\cdot y\\ M(z)=\frac{\int_P y e^{-z\cdot y}\,dy}{\int_P e^{-z\cdot y}\,dy}\end{gathered}$`,
 [t`Since $F\ge R>13/2$, polarity gives $2\beta\in\mathrm{conv}\{a_i\}$. Negativity requires $\beta\cdot e>1$ for an outgoing primitive edge $e$. Stack the normals as rows of $A$. If $Au=\mathbf e_i-\mathbf e_j$, the map $y\mapsto y-((a_i-a_j)\cdot y)u$ exchanges the two slacks. Uniqueness of the zero of $M$ allows averaging normals within these classes. Some class average must pair with $e$ to more than two.`,
 t`由 $F\ge R>13/2$ 和极性对偶有 $2\beta\in\mathrm{conv}\{a_i\}$。若有负方向，则存在从顶点出发的本原边向量 $e$ 使 $\beta\cdot e>1$。以各法向量为行构成矩阵 $A$。若 $Au=\mathbf e_i-\mathbf e_j$，变换 $y\mapsto y-((a_i-a_j)\cdot y)u$ 交换两刻面的松弛量。由 $M$ 零点的唯一性，可将同类法向量替换为其均值。至少一类的均值与 $e$ 的配对必须大于二。`],
 [t`Convexity of the log integral gives $(z-\beta)\cdot M(z)\le0$. Hence for every $z$ and $w\ge0$ one needs`,
 t`由配分函数对数的凸性得 $(z-\beta)\cdot M(z)\le0$，故对每个 $z$ 和 $w\ge0$ 必须有`],
 t`$z\cdot M(z)+w\le\tfrac12\max_i a_i\cdot(M(z)+we).$`,
 [t`Of 72,256 polytopes, 3,074 survive the edge test. The reverse strict inequality with $w=0$ excludes 3,073. For no. 021185 the code checks all six remaining oriented edges with $w>0$. Numerical search supplies dyadic test points only. Integer arithmetic verifies the signs by simplex integration and the following remainder bound for $x=\max_P z\cdot y-z\cdot y$.`,
 t`在 72,256 个多面体中，边方向筛选后剩 3,074 个。取 $w=0$ 验证反向严格不等式，排除其中 3,073 个。对编号 021185，逐一取 $w>0$ 检验剩下的六条有向边。数值搜索仅用于寻找分母为二的幂的检验点。符号由单形积分和整数运算验证，其中 $x=\max_P z\cdot y-z\cdot y$，余项满足`],
 t`$0\le e^x-\sum_{k<N}x^k/k!\le e^x\,(\max_P x)^N/N!.$`,
 [t`A smaller example of complex dimension $d<7$ would give one in dimension seven by taking the product with $\mathbb{CP}^{7-d}$ of Ricci constant $1/2$. This adds $7-d$ to both sides of the scalar bound and preserves the negative direction at a product fixed point.`,
 t`若在复维数 $d<7$ 已有这样的例子，与 Ricci 常数为 $1/2$ 的 $\mathbb{CP}^{7-d}$ 作直积即可升至复七维。标量曲率不等式两侧同增 $7-d$，乘积不动点处保留原负方向。`]
],[6,7,8]);
const p=t`$\begin{gathered}N=2m+1,\quad n=4m+2\\A=m+1+(m-1)t\\B=m+1-(m-1)t\end{gathered}$`;
const key=t`$\begin{gathered}\tfrac13<c_m<\tfrac12,\quad R(M)=[N-c_m,N+2mc_m]\\\lambda_{\min}(\mathrm{Ric}^{\sharp}_{p_m})=\tfrac{1-(m-1)c_m}{2}\end{gathered}$`;
put('extensionFamily',['Equal blocks in dimensions 18, 22, 26, …','等大分块构造，维数为 18、22、26、…'],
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
 t`For $i>1$ the conditional means are $((m-1)t-x_1)/m$ and $(-(m-1)t-z_1)/m$. Interchanging the blocks and reversing $t$ reduces the barycenter equation to $I_m(c)=0$ with exponents $m-1$ in place of 3. The integral is strictly decreasing. For its sign use $dA$ in place of $dt$ and multiply by $e^{-c}$. First extend $2\le A\le2m$ to $0\le A\le N+1$ with $B=N+1-A$. Write`+'\n\n'+E+
 '\n\n'+t`For fixed $h$, integrate $u$ from zero to $1+h$, then $A-u$ from zero to $N-h$. This contributes $(1+h)\mathrm B(m,m)(N-h)^{2m-1}$ and gives exactly $D\,\mathbb E_N[(h^2-1)e^{-ch}]$ with ${factor}. Only the integral is extended. The actual polytope stays unchanged.`+
 '\n\n'+t`For $c\in[1/3,1/2]$ one has $|(h-1)e^{-ch}|\le1$. Each omitted end is bounded by integrating the full rectangle weight $A^m B^m/m^2$ over $0\le A\le2$ or its reflection. For $m\ge6$, the total error divided by $D$ is at most`+'\n\n'+error+
 '\n\n'+t`Here $\binom{2m}m/4^m$ decreases and is below $1/4$ at $m=6$. The next check separates the two signs by more than the error. The scalar range then follows from the same Bochner argument with $9$ replaced by $N$.`,
 t`下标大于一时，条件均值分别为 $((m-1)t-x_1)/m$ 及 $(-(m-1)t-z_1)/m$。交换两块并将 $t$ 反号可将重心条件化为 $I_m(c)=0$，即将原积分中两个指数三换成 $m-1$。该积分严格递减。判定符号时用 $dA$ 换去 $dt$，再乘 $e^{-c}$。先将 $2\le A\le2m$ 扩大至 $0\le A\le N+1$，其中 $B=N+1-A$。写成`+'\n\n'+E+
 '\n\n'+t`固定 $h$，先对 $0\le u\le1+h$ 积分，再对 $0\le A-u\le N-h$ 积分。所得权重为 $(1+h)\mathrm B(m,m)(N-h)^{2m-1}$，故精确得到 $D\,\mathbb E_N[(h^2-1)e^{-ch}]$，其中 ${factor}。这里仅扩大积分域，构造使用的多面体不变。`+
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
