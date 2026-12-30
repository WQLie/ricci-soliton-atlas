/* A toric specialization with a positive-dimensional exceptional stratum away from the vertex. */
(()=>{
'use strict';
const t=String.raw;
const id='TSG01', space=t`\operatorname{Tot}_{\mathbb P^p\times\mathbb P^q}\!\left(\mathcal O(-1,0)\oplus\mathcal O(-1,-1)\right)`;
const sources=[
 {label:'Collins, Huang, Tong & Xu · Shrinking Kähler–Ricci solitons on toric Fano fibrations · Theorem 1.2, Lemma 2.7, equation (1.3)',url:'https://arxiv.org/pdf/2609.24884#page=3'},
 {label:'Yu Li & Junsheng Zhang · Scalar curvature bounds and tangent cones for Kähler–Ricci shrinkers · Theorems 1.1–1.2',url:'https://arxiv.org/pdf/2610.05643#page=2'},
 {label:'Esparza & Zhang · A Matsushima theorem, uniqueness and K-polystability · Theorem 1.2 and proof of Proposition 4.2',url:'https://arxiv.org/pdf/2610.03592#page=16'}
];
ATLAS_DATA.push({
 id,slug:'segre-incidence-shrinker',type:'shrinking',group:'open',compact:false,kahler:true,gradient:true,
 authors:'Collins–Huang–Tong–Xu (existence theorem)',status:'preprint',recordedBy:'Wen-Qi Li',year:'2026',
 name:['Segre cone · a two-stage incidence resolution','Segre 锥的两步关联消解'],
 dim:'2(p+q+2), p≥2, q≥1',fits:'10+even',spaceTex:space,space,refs:[],symmetry:'Toric',
 keywords:'Segre cone determinantal rank one CHTX toric Fano fibration projective products 分裂向量丛 秩一矩阵锥 环面',
 summary:[t`Let $B=\mathbb P^p\times\mathbb P^q$ and $m=p+q+2$. The two line summands have different degrees on the second factor. The map to the affine cone of rank at most one matrices contracts entire copies of $\mathbb P^q$ even over some smooth points. This entry applies the toric existence theorem to this bundle.`,
 t`令 $B=\mathbb P^p\times\mathbb P^q$，$m=p+q+2$。两个线丛在第二因子上的次数不同。到秩至多为一的仿射矩阵锥的映射在部分光滑点上也收缩整条 $\mathbb P^q$。此条目由本站将环面存在定理应用于该丛得到。`],
 metric:[t`Let $x,y\ge0$ be the two fibre moment coordinates shifted to vanish on their respective zero divisors. Use anticanonical coordinates before doubling the metric to soliton constant $1/2$. The following weighted moments determine the two speeds $a,b>0$.`,
 t`用反典范矩坐标，沿两个纤维方向平移至各自的零因子上取零，记作 $x,y\ge0$。随后将度量加倍使孤立子常数为 $1/2$。下列加权矩确定两个正速度 $a,b$。`],
 formula:t`\begin{gathered}P(x,y)=\frac{(p-1+x+y)^p(q+y)^q}{p!\,q!}\\ \int_{\mathbb R_+^2}(x-1,y-1)P(x,y)e^{-ax-by}\,dx\,dy=0\end{gathered}`,
 related:['chtx-toric','chtx-split-vectors','dw-product-vectors']
});
const trace=t`$R_B=m-a-b$`;
const eigen=t`$\tfrac12\ [2p+2q],\quad \tfrac{1-a}{2}\ [2],\quad \tfrac{1-b}{2}\ [2]$.`;
const rates=t`$a=1+p\,\mathbb E[x/(p-1+x+y)]$, $b=1+p\,\mathbb E[y/(p-1+x+y)]+q\,\mathbb E[y/(q+y)]$.`;
const num=t`$(p,q)=(2,1):\quad (a,b)\simeq (1.60833160,2.04653910),\quad R_B\simeq 1.34512930$.`;
const weights=t`$f=R_B+ax+by=R+|\nabla f|^2$`;
const vol=t`$P_\infty=(x+y)^p y^q/(p!\,q!)$, $I(Q)=\int_{\mathbb R_+^2}Qe^{-ax-by}\,dx\,dy$.`;
ATLAS_FACTS.push({id,ric:'mixed',end:'other',mode:'unlisted',sources,
 signs:{sectional:'mixed',operator:'mixed',scalar:'positive',precision:'bounds',pic:'fails',pic1:'fails',pic2:'fails'},
 fields:{
 use:[t`Atlas construction. Over $([u],[v])$ take $z\in\mathbb Cu$ and $W\in\mathbb C(u\otimes v)$. Forget the two lines to obtain $Y=\{[z\mid W]\in\mathbb C^{(p+1)\times(q+2)}:\operatorname{rank}[z\mid W]\le1\}$. The incidence conditions are closed in $B\times Y$, giving a projective toric map. If $W\ne0$ both lines are determined. At $W=0$ the fibre is $\mathbb P^q$ if $z\ne0$ and $B$ otherwise. The Segre cone is normal since its coordinate ring is the invariant ring for opposite scalar weights on the two vector factors. Hence the birational map has $\pi_*\mathcal O_X=\mathcal O_Y$. The relative anticanonical class $(p-1)H_1+qH_2$ comes from an ample class on $B$, so the toric theorem applies.`,
 t`本站构造。在 $([u],[v])$ 上取 $z\in\mathbb Cu$、$W\in\mathbb C(u\otimes v)$。忘掉两条直线得到 $Y=\{[z\mid W]\in\mathbb C^{(p+1)\times(q+2)}:\operatorname{rank}[z\mid W]\le1\}$。关联条件在 $B\times Y$ 中闭，因而得到环面等变射影映射。$W\ne0$ 时两条直线唯一确定。$W=0$ 时若 $z\ne0$，纤维为 $\mathbb P^q$，否则为 $B$。Segre 锥的坐标环是两个向量因子取相反标量权重的不变环，故正规。于是该双有理映射满足 $\pi_*\mathcal O_X=\mathcal O_Y$。反典范类 $(p-1)H_1+qH_2$ 来自 $B$ 的充足类，故相对充足，可用环面存在定理。`,[1]],
 ricci:[t`Atlas calculation. The Ricci spectrum on $B$, with real multiplicities in brackets, is `+eigen+t` The two normal rotations have weights $a,b$ at soliton constant one. After doubling the metric their Hessian eigenvalues are $a/2,b/2$. The potential is constant and critical on $B$. For expectation under the displayed normalized weight, integration by parts against $x$ and $y$ gives `+rates+t` Thus $a,b>1$ and $a+b<m$. In fact $b>a$, since for $b\le a$ swapping $x,y$ would give $\mathbb E[y]>\mathbb E[x]$ by the strictly increasing factor $(q+y)^q$.`,
 t`本站推导。零截面 $B$ 上的 Ricci 谱及其实重数为 `+eigen+t` 孤立子常数为一时法向旋转权重为 $a,b$，度量加倍后势函数的法向 Hessian 特征值为 $a/2,b/2$。零截面是势函数的临界子流形。以所示权重归一后取期望，分别对 $x,y$ 分部积分得 `+rates+t` 故 $a,b>1$ 且 $a+b<m$。实际上 $b>a$，否则交换 $x,y$，由 $(q+y)^q$ 严格递增将有 $\mathbb E[y]>\mathbb E[x]$。`,[]],
 scalar:[t`Atlas calculation. On the zero section `+trace+t`. The identity $\nabla R=2\operatorname{Ric}^\sharp\nabla f$ gives the two normal Hessian eigenvalues $a(1-a)/2$ and $b(1-b)/2$ for $R$, so this is a strict transverse local maximum. `+num,
 t`本站推导。零截面上 `+trace+t`。由 $\nabla R=2\operatorname{Ric}^\sharp\nabla f$，$R$ 的两个法向 Hessian 特征值为 $a(1-a)/2$ 和 $b(1-b)/2$，故横向严格局部极大。`+num,[]],
 range:[t`$(0,R_B]\subset R(X)\subset(0,C_m]$. The dimensional upper bound is due to Li and Zhang. Nonnegativity and the strong minimum principle give strict positivity. The sublevel average below tends to zero.`,
 t`$(0,R_B]\subset R(X)\subset(0,C_m]$。维数上界来自 Li 与 Zhang。由非负性和强极小值原理知严格正，下述子水平集平均值趋于零。`,[2]],
 rigidity:[t`The Kähler shrinker is unique up to biholomorphism at fixed scale. The natural $U(p+1)\times U(q+1)$ action and the fibre rotations commute with the soliton field. By the maximal compact subgroup argument on p. 16, we can pull the metric back by an automorphism commuting with the field so that these actions are isometric.`,
 t`固定尺度后，Kähler 收缩子模双全纯变换唯一。自然的 $U(p+1)\times U(q+1)$ 作用与纤维旋转均和孤立子场交换。由文献第 16 页的极大紧子群论证，可用与该场交换的自同构拉回度量，使这些作用成为等距作用。`,[3]],
 sectional:[t`Atlas calculation. The zero section is totally geodesic as a fixed component of the fibre torus. Unitary invariance gives a product of Fubini–Study metrics. In the two factors, $h=p-1,q$ respectively, a projective line has area $4\pi h$ and Gauss curvature $1/h$. A plane spanned by one vector in each base factor has zero curvature.`,
 t`本站推导。零截面是纤维环面不动集的分支，因而全测地。由酉不变性，诱导度量为 Fubini–Study 度量的乘积。对两个因子分别取 $h=p-1,q$，相应射影直线的面积为 $4\pi h$，Gauss 曲率为 $1/h$。从两底因子各取一个向量张成的平面曲率为零。`,[3]],
 bisectional:[t`Atlas calculation. Take unit vectors $U$ tangent to either base factor and $N$ in a normal summand of degree $e$ on that factor. The fibre rotations preserve the normal splitting and equate $K(U,N)$ and $K(U,JN)$. By the normal curvature equation their sum $D$ integrates over a projective line to $2\pi e$. Unitary symmetry makes $D$ constant, hence $D=e/(2h)$ and $K(U,N)=e/(4h)$. The degree rows for the two normal lines are $(-1,0)$ and $(-1,-1)$.`,
 t`本站推导。取任一底因子的单位切向量 $U$，及在该因子上次数为 $e$ 的法丛分量中的单位向量 $N$。纤维旋转保持法丛分裂，且使 $K(U,N)=K(U,JN)$。由法曲率方程，两者之和 $D$ 在射影直线上的积分为 $2\pi e$。酉对称性使 $D$ 恒定，故 $D=e/(2h)$、$K(U,N)=e/(4h)$。两条法线丛的双次数依次为 $(-1,0)$ 和 $(-1,-1)$。`,[3]],
 pic:[t`For the second normal line the frame $(U,JU,N,-JN)$ has isotropic curvature $4D=-2/h$ everywhere on $B$. Even weak PIC fails.`,t`取第二条法线丛，标架 $(U,JU,N,-JN)$ 的迷向曲率在 $B$ 上处处为 $4D=-2/h$，故弱 PIC 也不成立。`,[]],
 operator:[t`On $B$ the operator has both signs. Its kernel everywhere has dimension at least $m(m-1)$ from real forms of type $(2,0)+(0,2)$.`,t`算子在 $B$ 上正负兼有。由实 $(2,0)+(0,2)$ 型二形式知各点核维数至少为 $m(m-1)$。`,[]],
 entropy:[t`Atlas calculation. Set `+vol+t` In anticanonical coordinates the two base simplices at fixed $x,y$ have side parameters $p-1+x+y$ and $q+y$, obtained by adding $x-1,y-1$ times the dual bundle degrees to the base anticanonical degrees. Their product volume is $P$, and their shifted coordinate means average to zero by the two displayed moments. Thus the full toric barycentre equation holds. With `+weights+t` the normalized weighted volume is $e^\nu=e^{-R_B}I(P)$, approximately $0.34831540$ for $(2,1)$. The action coordinates double with the metric, giving $dV/(4\pi)^m=P\,dx\,dy$ after integration over the remaining directions.`,
 t`本站推导。记 `+vol+t` 固定 $x,y$，反典范矩坐标中两个底单形的尺度为 $p-1+x+y$ 与 $q+y$，由底的反典范次数加上 $x-1,y-1$ 分别乘对应对偶线丛次数得到。体积之积为 $P$，两条矩条件也使各底坐标按反典范平移后的加权均值为零，故完整的环面重心方程成立。取 `+weights+t`，归一加权体积为 $e^\nu=e^{-R_B}I(P)$，当 $(p,q)=(2,1)$ 时约为 $0.34831540$。度量加倍时作用坐标亦加倍，对其余方向积分后 $dV/(4\pi)^m=P\,dx\,dy$。`,[1]],
 volume:[t`Atlas calculation. $\operatorname{AVR}=I(P_\infty)$, approximately $0.25392447$ for $(2,1)$. Here $P_\infty$ is the top homogeneous part of $P$, and $I$ is defined in the entropy calculation. For `+weights+t` the normalized volume $V(t)$ of $\{f<t\}$ is the integral of $P$ over $ax+by<t-R_B$ in the first quadrant. Homogeneity gives leading term $I(P_\infty)t^m/m!$. Bounded $R$ gives $2\sqrt f=d(o,\cdot)+O(1)$ by integrating $|\nabla f|/\sqrt f=\sqrt{1-R/f}$ along gradient curves outside a compact set. Thus $t\sim r^2/4$ gives the ball volume ratio.`,
 t`本站推导。$\operatorname{AVR}=I(P_\infty)$，当 $(p,q)=(2,1)$ 时约为 $0.25392447$。其中 $P_\infty$ 是 $P$ 的最高次齐次项，$I$ 在熵计算中定义。取 `+weights+t`，则 $\{f<t\}$ 的归一体积 $V(t)$ 为 $P$ 在第一象限 $ax+by<t-R_B$ 上的积分。齐次性给出首项 $I(P_\infty)t^m/m!$。由 $R$ 有界，在紧集外沿梯度线积分 $|\nabla f|/\sqrt f=\sqrt{1-R/f}$ 得 $2\sqrt f=d(o,\cdot)+O(1)$。以 $t\sim r^2/4$ 即得球体积比。`,[2]],
 scalarEnd:[t`Atlas calculation. For $t>R_B$ let $A(t)$ be the integral of $R$ over $\{f<t\}$ with the same normalization as $V(t)$. Integrating $\Delta f=m-R$ and applying coarea gives $A-A'=mV-tV'$. The right side is a polynomial of degree at most $m-1$. Since $0\le A\le C_mV$, the exponential homogeneous term vanishes. Hence $A/V=O(t^{-1})$ and $\inf_X R=0$. This controls the mean only.`,
 t`本站推导。对 $t>R_B$ 令 $A(t)$ 为 $\{f<t\}$ 上 $R$ 的积分，归一化同 $V(t)$。积分 $\Delta f=m-R$ 并用余面积公式得 $A-A'=mV-tV'$。右端为次数至多 $m-1$ 的多项式。因 $0\le A\le C_mV$，指数齐次解的系数为零。故 $A/V=O(t^{-1})$ 且 $\inf_XR=0$。这里控制的是平均值。`,[2]],
 infinity:[t`The spatial tangent cone at infinity is unique, with underlying topological space $Y$. Smooth convergence away from the vertex is not asserted. The contraction has positive-dimensional fibres away from the vertex.`,t`空间无穷远切锥唯一，其底层拓扑空间为 $Y$。收缩映射在顶点外也有正维纤维，这里未断言在顶点外光滑收敛。`,[2]]
}});
})();
