/* Two-dimensional gradient models, their flat cigar extensions, and the
   three-dimensional torus cusp. Only odeSource quotes literature results.
   Coordinates s are geodesic. The profile b=a/c is generally not s. */
(()=>{
'use strict';
const t=String.raw;
const pair=x=>[x,x];
const add=window.AtlasODE.add.bind(window.AtlasODE);

add('narrow-cone-surface wide-cone-surface cusp-cone-surface lifted-cusp-expander',(put,ref,slug)=>{
 const narrow=slug==='narrow-cone-surface',wide=slug==='wide-cone-surface';
 const cusp=!narrow&&!wide,cover=slug==='lifted-cusp-expander';
 const bm=ref('Bernstein & Mettler · Two-dimensional gradient Ricci solitons revisited · Theorem 1(3)(a–c), pp. 10–11','https://arxiv.org/pdf/1303.6854#page=2');
 const pt=ref('Peachey & Topping · All two-dimensional expanding Ricci solitons · Theorem 5.1','https://arxiv.org/pdf/2307.05306#page=18');
 if(narrow){
  const ghms=ref('Gutperle, Headrick, Minwalla & Schomerus · Spacetime energy decreases under world-sheet RG flow · Appendix A, (A.2)–(A.4)','https://arxiv.org/pdf/hep-th/0211063#page=20');
  put('odeSource',t`Bernstein and Mettler describe the complete positively curved family $g_6$. The Lambert $W$ profile already appears in Gutperle et al., (A.4). Set their $\zeta=c$, $\alpha'=2$, flow parameter $1$ and radial coordinate $r=b$.`,
   t`Bernstein 与 Mettler 描述了完备正曲率族 $g_6$。Gutperle 等人已在式 (A.4) 给出 Lambert $W$ 表达式。取其 $\zeta=c$、$\alpha'=2$、流参数为 $1$、径向坐标 $r=b$。`,
   [bm,pt,ghms],['Positive curvature and the Lambert profile','正曲率与 Lambert 函数表达式']);
 }else if(wide){
  put('odeSource',t`Bernstein and Mettler identify $g_7$ as the negatively curved complete plane with a conical end of angle $2\pi c>2\pi$.`,
   t`Bernstein 与 Mettler 的 $g_7$ 是完备负曲率平面，锥端角度为 $2\pi c>2\pi$。`,[bm,pt],['Negative curvature and the wide cone','负曲率与大锥角']);
 }else{
  put('odeSource',t`Bernstein and Mettler give the negatively curved cusp and cone model $g_8$. Their cusp limit $K=-1$ becomes $-1/2$ after doubling the metric. Peachey and Topping distinguish this cylinder from its universal cover.`,
   t`Bernstein 与 Mettler 给出负曲率的尖点与锥端模型 $g_8$。将其度量乘以 $2$ 后，尖点端曲率极限由 $-1$ 变为 $-1/2$。Peachey 与 Topping 在分类中区分了这个柱面及其万有覆盖。`,
   [bm,pt],['Cusp model and its lift','尖点模型与提升']);
 }
 const constant=cusp?t`$C=-e^{-1}$`:t`$C=(p-1)e^{p-1}$`;
 const start=cusp?t`At the cusp $s\to-\infty$, $b,b'\to0$.`:t`At the pole $b(0)=0$ and $b'(0)=p=1/c$.`;
 const initial=cusp?t`尖点端 $s\to-\infty$ 时 $b,b'\to0$。`:t`极点处 $b(0)=0$ 且 $b'(0)=p=1/c$。`;
 put('odeSystem',t`Use $g=ds^2+a^2 d\theta^2$ in geodesic coordinate $s$. Set $b=a/c$ for $c>0$, with $a'(+\infty)=c$. Equality of the two Hessian eigenvalues makes $f'/a$ constant. The end and $\lambda=-1/2$ give $f'=-b/2$. Thus $R=2K=b'-1$ and $R'=-bR/2$. `+start,
  t`以 $s$ 为测地坐标，写 $g=ds^2+a^2 d\theta^2$。取 $b=a/c$，其中 $c>0$ 且 $a'(+\infty)=c$。Hessian 的两个特征值相等，故 $f'/a$ 为常数。由锥端条件和 $\lambda=-1/2$ 得 $f'=-b/2$，从而 $R=2K=b'-1$ 且 $R'=-bR/2$。`+initial,
  [],pair(t`$b'=1+R,\quad R'=-bR/2$`));
 put('odeRicci',t`Both Ricci eigenvalues are $R/2$. The curvature operator on $\Lambda^2$ has the single eigenvalue $K=R/2$. Hence $|\mathrm{Ric}|^2=R^2/2$ and $|\mathrm{Rm}|^2=R^2$.`,
  t`Ricci 的两个特征值都为 $R/2$，$\Lambda^2$ 上曲率算子唯一的特征值为 $K=R/2$。因此 $|\mathrm{Ric}|^2=R^2/2$ 且 $|\mathrm{Rm}|^2=R^2$。`,
  [],pair(t`$\mathrm{Ric}^{\sharp}=(R/2)I_2,\quad\mathcal R=(R/2)I_1$`));
 const rr=narrow?'(0,p-1]':wide?'[p-1,0)':'(-1,0)';
 const kr=narrow?'(0,(p-1)/2]':wide?'[(p-1)/2,0)':'(-1/2,0)';
 const intervals='$R\\in '+rr+'$, $K\\in '+kr+'$';
 put('odeRange',intervals+'. '+(cusp?'Both endpoints are limits only.':'Only the pole attains the nonzero endpoint.')+' Each Ricci and curvature operator eigenvalue has exactly the same range as $K$.',
  intervals+'。'+(cusp?'两个端点均仅为极限。':'非零端点仅在极点取到。')+'各 Ricci 特征值和曲率算子特征值的值域均与截面曲率相同。',
  [],[narrow?'Positive, strictly decreasing':'Negative, strictly increasing',narrow?'正且严格递减':'负且严格递增']);
 put('odeProof',t`The system conserves $R\exp(R+b^2/4)$, so `+constant+t` and $R=W_0(Ce^{-b^2/4})$, where $W_0$ inverts $w e^w$ for $w\ge-1$. The branch is fixed by $b'\to1$ at the cone. It cannot switch for $b>0$ because the argument stays above $-1/e$. Thus $b'>0$ there, and $R'=-bR/2$ fixes monotonicity. The conical limit is zero.`,
  t`系统的守恒量为 $R\exp(R+b^2/4)$，故 `+constant+t` 且 $R=W_0(Ce^{-b^2/4})$。这里 $W_0$ 为 $w\ge-1$ 上 $w e^w$ 的反函数。锥端 $b'\to1$ 选定此分支。对 $b>0$，自变量严格大于 $-1/e$，所以分支不能切换。于是 $b'>0$，而 $R'=-bR/2$ 决定单调性。锥端曲率趋于零。`,
  [],pair(t`$R=W_0(Ce^{-b^2/4})$`));
 if(cusp){
  put('odeTip',t`At the cusp let $u=1+R=b'>0$. Then $b^2/4=-u-\log(1-u)$. Taking the positive square root gives an analytic function of $u$ with nonzero derivative at zero. Inversion gives $u=b/\sqrt2-b^2/6+b^3/(72\sqrt2)+O(b^4)$. Integrating $ds/db=1/u=\sqrt2/b+O(1)$ yields $b\sim B e^{s/\sqrt2}$ with $B>0$ depending on the origin of $s$.`,
   t`尖点端令 $u=1+R=b'>0$，则 $b^2/4=-u-\log(1-u)$。取正平方根得到关于 $u$ 的解析函数，在零点处导数非零。反演得 $u=b/\sqrt2-b^2/6+b^3/(72\sqrt2)+O(b^4)$。积分 $ds/db=1/u=\sqrt2/b+O(1)$ 得 $b\sim B e^{s/\sqrt2}$，其中 $B>0$ 依赖于 $s$ 的原点。`,
   [],pair(t`$R+1\sim (B/\sqrt2)e^{s/\sqrt2}\quad(s\to-\infty)$`));
 }else{
  put('odeTip',t`The analytic equation $b''=b(1-b')/2$ has an odd solution at the pole. Substitution gives $b=ps-p(p-1)s^3/12+O(s^5)$. Matching the next coefficient and using $R=b'-1$ gives $R=(p-1)(1-ps^2/4+p(4p-1)s^4/96)+O(s^6)$.`,
   t`解析方程 $b''=b(1-b')/2$ 的极点解为奇函数。代入得 $b=ps-p(p-1)s^3/12+O(s^5)$。再比较下一阶系数，利用 $R=b'-1$ 得 $R=(p-1)(1-ps^2/4+p(4p-1)s^4/96)+O(s^6)$。`,
   [],pair(t`$R(0)=p-1,\quad R''(0)=-p(p-1)/2$`));
 }
 const note=cover?t` On the cover, one can also escape at fixed $s$ without changing curvature.`:'';
 const noteZh=cover?t`在覆盖空间中还可固定 $s$ 走向无穷，曲率保持不变。`:'';
 put('odeEnd',t`At the cone write $z=Ce^{-b^2/4}$. Analytic inversion gives $R=z-z^2+3z^3/2+O(z^4)$. Since $ds/db=1+O(e^{-b^2/4})$, integration yields $b=s+\delta+O(e^{-b^2/4}/b)$ for a finite shift $\delta$. Thus $R\sim C e^{-(s+\delta)^2/4}$. All curvature eigenvalues have half of each scalar coefficient.`+note,
  t`锥端取 $z=Ce^{-b^2/4}$。解析反演给出 $R=z-z^2+3z^3/2+O(z^4)$。由 $ds/db=1+O(e^{-b^2/4})$ 积分得 $b=s+\delta+O(e^{-b^2/4}/b)$，其中 $\delta$ 是有限常数。故 $R\sim C e^{-(s+\delta)^2/4}$。各曲率特征值的展开系数均为标量曲率的一半。`+noteZh,
  [],pair(t`$R\sim C e^{-(s+\delta)^2/4}\quad(s\to+\infty)$`));
});

add('hamilton-cigar steady-cigar-line cigar-screw',(put,ref,slug)=>{
 const surface=slug==='hamilton-cigar',screw=slug==='cigar-screw';
 const der=ref('A. Deruelle · Steady gradient Ricci soliton with curvature in L¹ · Theorem 1.1, Corollary 1.2 and remarks','https://arxiv.org/pdf/1101.0460#page=2');
 const bm=ref('Bernstein & Mettler · Two-dimensional gradient Ricci solitons revisited · Theorem 1(1a)','https://arxiv.org/pdf/1303.6854#page=2');
 put('odeSource','Bernstein and Mettler list Hamilton’s complete steady cigar. Deruelle records its geodesic profile, positive curvature and exponential decay.'+(screw?' Corollary 1.2 gives the screw quotient under its integrability hypothesis.':''),
  'Bernstein 与 Mettler 列出 Hamilton 的完备稳态雪茄。Deruelle 给出测地坐标下的轮廓、正曲率和指数衰减。'+(screw?'推论 1.2 在其可积性假设下给出螺旋商。':''),[bm,der],
  screw?['Hamilton’s cigar and the screw quotient','Hamilton 雪茄与螺旋商']:['Hamilton’s cigar','Hamilton 雪茄']);
 put('odeSystem',t`Use $ds^2+a^2d\theta^2$ on the cigar and $\lambda=0$. The two soliton equations give $f'/a=\mathrm{const}$ and $a''=f'a'$. With $a(0)=0$, $a'(0)=1$ and limiting circle radius one, the first integral is $a'=1-a^2$. Thus $a=\tanh s$ and $f'=-2a$.`+(screw?' Both functions descend through every screw motion.':''),
  t`在雪茄上取度量 $ds^2+a^2d\theta^2$，令 $\lambda=0$。两条孤立子方程给出 $f'/a=\mathrm{const}$ 和 $a''=f'a'$。由 $a(0)=0$、$a'(0)=1$ 和极限圆半径为一，得第一积分 $a'=1-a^2$。故 $a=\tanh s$ 且 $f'=-2a$。`+(screw?'任意螺旋运动都保持这两个径向函数。':''),
  [],pair(t`$a'=1-a^2,\quad f'=-2a$`));
 const dim=surface?'$q=0$':screw?'$q=1$':'$q\\ge1$';
 put('odeRicci',t`Let $n=2+q$ with `+dim+t`. The cigar plane has curvature $k=-a''/a=2\operatorname{sech}^2s$. The Ricci endomorphism has eigenvalue $k$ twice and vanishes on the $q$ flat directions. Thus $R=2k$, $|\mathrm{Ric}|^2=2k^2$ and $|\mathrm{Rm}|^2=4k^2$.`,
  t`令 $n=2+q$，此处 `+dim+t`。雪茄平面的曲率为 $k=-a''/a=2\operatorname{sech}^2s$。Ricci 自同态在雪茄方向有二重特征值 $k$，在 $q$ 个平直方向为零。因此 $R=2k$、$|\mathrm{Ric}|^2=2k^2$、$|\mathrm{Rm}|^2=4k^2$。`,
  [],pair(t`$k=2\operatorname{sech}^2s,\quad R=2k$`));
 put('odeOperator',t`The curvature operator is $k$ times the orthogonal projection onto the cigar area line in $\Lambda^2$. Its rank is one and the kernel has dimension $\binom{n}{2}-1$.`,
  t`曲率算子为 $\Lambda^2$ 中雪茄面积方向上的正交投影乘以 $k$，秩为一，核的维数为 $\binom{n}{2}-1$。`,
  [],surface?pair(t`$\mathcal R=kI_1$`):['Rank one, nonnegative','秩一，非负']);
 if(!surface){
  put('odePlanes',t`Let $P$ be projection onto the cigar tangent space. For orthonormal $u,v$, $K(u,v)=k|Pu\wedge Pv|^2$. Tilting one cigar vector towards a flat unit vector realizes every value in $[0,k]$.`+(screw?' Local isometry gives the same formula on the quotient.':t` For $q\ge2$ this gives weak PIC2 by nonnegativity of the curvature operator. An orthonormal frame of two cigar and two flat vectors, in that order, has zero isotropic curvature.`),
   t`记 $P$ 为向雪茄切空间的正交投影。对单位正交向量 $u,v$，有 $K(u,v)=k|Pu\wedge Pv|^2$。将雪茄平面的一条单位向量向平直方向旋转，便能取遍 $[0,k]$。`+(screw?'由局部等距，相同公式在商空间上成立。':t`当 $q\ge2$ 时，曲率算子非负推出弱 PIC2。依次取两个雪茄方向和两个平直方向作正交标架，各向同性曲率为零。`),
   [],pair(t`$0\le K\le k$`));
 }
 const ranges=surface?t`$K\in(0,2],\quad R\in(0,4]$`:t`$K\in[0,2],\quad R\in(0,4]$`;
 put('odeRange',t`Since $k'=-2k\tanh s$, the nonzero eigenvalue decreases from $2$ to $0$, which it never reaches. Scalar curvature attains its maximum precisely at $s=0$.`,
  t`由 $k'=-2k\tanh s$，非零特征值从 $2$ 严格递减至 $0$，但不取到 $0$。标量曲率恰在 $s=0$ 取最大值。`,[],pair(ranges));
 put('odeTip',t`Substitute $a=s-s^3/3+O(s^5)$ into $k=2(1-a^2)$ to obtain $k=2-2s^2+4s^4/3+O(s^6)$.`,
  t`将 $a=s-s^3/3+O(s^5)$ 代入 $k=2(1-a^2)$，得 $k=2-2s^2+4s^4/3+O(s^6)$。`,[],pair(t`$k=2-2s^2+O(s^4)$`));
 put('odeEnd',t`Set $z=e^{-2s}$. Expanding $k=8z/(1+z)^2$ gives $k=8z-16z^2+24z^3+O(z^4)$.`+(surface?'':screw?' Fixed positive radii give compact tori on the quotient. Every escaping sequence has radius tending to infinity.':t` This expansion is radial. Escape along $\mathbb R^q$ at fixed $s$ leaves $k$ unchanged.`),
  t`令 $z=e^{-2s}$。展开 $k=8z/(1+z)^2$ 得 $k=8z-16z^2+24z^3+O(z^4)$。`+(surface?'':screw?'螺旋商上固定正半径的截面为紧环面，任何逃离所有紧集的序列都满足半径趋于无穷。':t`这是沿雪茄径向的展开。固定 $s$ 沿 $\mathbb R^q$ 趋于无穷时 $k$ 保持不变。`),
  [],pair(t`$k\sim8e^{-2s},\quad R\sim16e^{-2s}$`));
});

add('ramos-cusp',(put,ref)=>{
 const r=ref('D. Ramos · An asymptotically cusped three dimensional expanding gradient Ricci soliton · Theorem 1.1, Section 2, (4) and Lemmas 1, 3–5','https://arxiv.org/pdf/1211.4513#page=4');
 put('odeSource',t`Ramos constructs the torus branch with $H=a'/a$, $F=f'$, $0<H<1/2$, $H'<0$ and $F'<0$. It leaves $(H,F)=(1/2,0)$ at the cusp. On the wide end $H\sim1/s$ and $F\sim-s/2$. Lemma 5 proves $-1/4<K<0$ with limits $-1/4$ and $0$, respectively.`,
  t`Ramos 构造了环面分支。令 $H=a'/a$、$F=f'$，则 $0<H<1/2$、$H'<0$、$F'<0$。该轨线从尖点端的 $(H,F)=(1/2,0)$ 出发，宽端满足 $H\sim1/s$ 和 $F\sim-s/2$。引理 5 证明了 $-1/4<K<0$，两端极限分别为 $-1/4$ 和 $0$。`,
  [r],['Torus branch and sharp sectional bounds','环面分支与精确截面曲率界']);
 put('odeSystem',t`Use $g=ds^2+a^2g_{T^2}$ with flat torus metric and $\lambda=-1/2$. The orbit and radial equations give $H'=HF-2H^2+1/2$ and $F'=2HF-2H^2+1/2$. Set $x=4H-2F$. Then $H'=(1-xH)/2$ and $x'=1-4H^2>0$.`,
  t`取 $g=ds^2+a^2g_{T^2}$，其中环面度量平直，$\lambda=-1/2$。由轨道及径向方程得 $H'=HF-2H^2+1/2$ 和 $F'=2HF-2H^2+1/2$。令 $x=4H-2F$，则 $H'=(1-xH)/2$ 且 $x'=1-4H^2>0$。`,
  [],pair(t`$2H'=1-xH,\quad x'=1-4H^2$`));
 put('odeRicci',t`Write $A=-H'-H^2$ and $B=-H^2$. The radial eigenvalue is $2A$ and the torus eigenvalue is $A+B$ with multiplicity two. Hence $R=4A+2B$ and $|\mathrm{Ric}|^2=4A^2+2(A+B)^2$.`,
  t`记 $A=-H'-H^2$、$B=-H^2$。径向特征值为 $2A$，环面方向为二重特征值 $A+B$。故 $R=4A+2B$，$|\mathrm{Ric}|^2=4A^2+2(A+B)^2$。`,
  [],pair(t`$2A,\quad A+B,\quad A+B$`));
 put('odeOperator',t`The warped product curvature operator is diagonal on the two radial bivectors and the torus area bivector, with entries $A,A,B$. In particular $|\mathrm{Rm}|^2=4(2A^2+B^2)$.`,
  t`在两个径向二向量与环面面积二向量构成的基下，翘曲积的曲率算子为对角阵，对角元为 $A,A,B$。因此 $|\mathrm{Rm}|^2=4(2A^2+B^2)$。`,
  [],pair(t`$B<A<0$`));
 put('odePlanes',t`For a plane with unit normal $\nu$, $K=A+(B-A)\langle\nu,\partial_s\rangle^2$. Varying the normal gives exactly $[B,A]$ since $A-B=-H'>0$.`,
  t`法向为单位向量 $\nu$ 的平面满足 $K=A+(B-A)\langle\nu,\partial_s\rangle^2$。由 $A-B=-H'>0$，转动法向恰好取遍 $[B,A]$。`,
  [],pair(t`$B\le K\le A$`));
 put('odeRange',t`Each of $A,B$ fills $(-1/4,0)$. Each Ricci eigenvalue fills $(-1/2,0)$ and $R$ fills $(-3/2,0)$. These intervals follow from Ramos’s strict bounds, the two limits and continuity. Each eigenvalue increases strictly with $s$.`,
  t`$A,B$ 各自取遍 $(-1/4,0)$，每个 Ricci 特征值取遍 $(-1/2,0)$，$R$ 取遍 $(-3/2,0)$。这些开区间由 Ramos 的严格界、两端极限和连续性得到。每个特征值都随 $s$ 严格递增。`,
  [],pair(t`$K\in(-1/4,0),\quad R\in(-3/2,0)$`));
 put('odeProof',t`We have $B'=2H(A-B)>0$. From $R'=4AF$ one gets $A'=AF-H(A-B)$. At any zero of $A'$ this yields $A''=AF'-H'(A-B)+HB'>0$. Thus $A'$ cannot pass from positive to nonpositive. Since $A$ lies strictly above its left limit, the mean value theorem gives a point with $A'>0$ to the left of any chosen point.`,
  t`先有 $B'=2H(A-B)>0$。由 $R'=4AF$ 得 $A'=AF-H(A-B)$。在 $A'=0$ 处，$A''=AF'-H'(A-B)+HB'>0$，所以 $A'$ 不可能从正变为非正。又因 $A$ 严格大于左端极限，对任意给定点，中值定理保证其左侧存在 $A'>0$ 的点。`,
  [],pair(t`$A'>0,\quad B'>0,\quad R'>0$`));
 put('odeTip',t`At the cusp $s\to-\infty$ the positive eigenvalue of the linearization is $\mu=(\sqrt5-1)/2$. On the unstable curve $w=1/2-H$ satisfies $w'=\mu w+O(w^2)$. Integrating $ds/dw=1/(\mu w)+O(1)$ gives $w=y+O(y^2)$ with $y=C e^{\mu s}$ and $C>0$. Hence $A=-1/4+(1+\mu)y+O(y^2)$, $B=-1/4+y+O(y^2)$ and $R=-3/2+(6+4\mu)y+O(y^2)$.`,
  t`尖点端 $s\to-\infty$ 时，线性化的正特征值为 $\mu=(\sqrt5-1)/2$。在不稳定曲线上，$w=1/2-H$ 满足 $w'=\mu w+O(w^2)$。积分 $ds/dw=1/(\mu w)+O(1)$ 得 $w=y+O(y^2)$，其中 $y=C e^{\mu s}$ 且 $C>0$。于是 $A=-1/4+(1+\mu)y+O(y^2)$、$B=-1/4+y+O(y^2)$、$R=-3/2+(6+4\mu)y+O(y^2)$。`,
  [],pair(t`$A-B\sim\mu C e^{\mu s}\quad(s\to-\infty)$`));
 put('odeEnd',t`On the wide end $x\sim s$. Define $LE=E'+xE/2$. If $LE=O(x^{-m})$, comparison with $\pm Cx^{-m-1}$ gives $E=O(x^{-m-1})$ since $x'\to1$. First $L(H-1/x)=x'/x^2$ yields $H=1/x+O(x^{-3})$, so $x'=1-4x^{-2}+O(x^{-4})$. For $P=x^{-1}+2x^{-3}+4x^{-5}$ substitution gives $LP=1/2+O(x^{-6})$, hence $H=P+O(x^{-7})$. Use $2H'=1-xH$ to obtain $A=-2x^{-4}+O(x^{-6})$, $B=-x^{-2}-4x^{-4}+O(x^{-6})$ and $R=-2x^{-2}-16x^{-4}+O(x^{-6})$.`,
  t`宽端 $x\sim s$。定义 $LE=E'+xE/2$。若 $LE=O(x^{-m})$，因 $x'\to1$，与 $\pm Cx^{-m-1}$ 比较得 $E=O(x^{-m-1})$。先由 $L(H-1/x)=x'/x^2$ 得 $H=1/x+O(x^{-3})$，故 $x'=1-4x^{-2}+O(x^{-4})$。取 $P=x^{-1}+2x^{-3}+4x^{-5}$，代入得 $LP=1/2+O(x^{-6})$，于是 $H=P+O(x^{-7})$。再用 $2H'=1-xH$ 得 $A=-2x^{-4}+O(x^{-6})$、$B=-x^{-2}-4x^{-4}+O(x^{-6})$ 和 $R=-2x^{-2}-16x^{-4}+O(x^{-6})$。`,
  [],pair(t`$A\sim-2s^{-4},\quad B\sim-s^{-2}$`));
});
})();
