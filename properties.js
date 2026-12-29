// Formulae with no external number follow directly from the recorded metric.
window.ATLAS_FACTS.push(
{
 id:'SH01',ric:'flat',end:'flat',mode:'linear',
 fields:{
  scalar:['$R=0$ everywhere.','恒有 $R=0$。',[]],
  ricci:['$\\operatorname{Ric}=0$ and $\\nabla^2 f=g/2$.','$\\operatorname{Ric}=0$，且 $\\nabla^2 f=g/2$。',[]],
  sectional:['$\\mathrm{Rm}=0$. All sectional curvatures vanish for $n\\ge2$.','$\\mathrm{Rm}=0$。当 $n\\ge2$ 时所有截面曲率为零。',[]],
  infinity:['Every metric blow-down at the origin is Euclidean.','以原点为基点的任意尺度吹降仍为欧氏空间。',[]],
  volume:['$V(r)=\\omega_n r^n$, so $\\mathrm{AVR}=1$.','$V(r)=\\omega_n r^n$，故 $\\mathrm{AVR}=1$。',[]],
  spectrum:[String.raw`The function eigenvalues of $-\Delta_f$ are $j/2$, $j=0,1,\ldots$, with multiplicity $\binom{n+j-1}{j}$. The first positive eigenspace consists of linear functions.`,String.raw`函数算子 $-\Delta_f$ 的特征值为 $j/2$，$j=0,1,\ldots$，重数为 $\binom{n+j-1}{j}$。首个正特征空间由线性函数组成。`,[1]],
  stability:[String.raw`$L_f$ acts on each tensor component as the Ornstein–Uhlenbeck operator. On the Gaussian form domain $\langle L_f h,h\rangle_f=-\|\nabla h\|_f^2\le0$, with equality precisely for parallel tensors.`,String.raw`$L_f$ 对张量各分量的作用为 Ornstein–Uhlenbeck 算子。在高斯加权二次型定义域中，$\langle L_f h,h\rangle_f=-\|\nabla h\|_f^2\le0$，等号恰对应平行张量。`,[]],
  rigidity:[String.raw`For a complete gradient shrinker in dimension $n\ge2$, $\Theta>1-\varepsilon_n$ forces the Gaussian model up to scale. The gap depends only on dimension.`,String.raw`对 $n\ge2$ 维完备梯度收缩子，若 $\Theta>1-\varepsilon_n$，则在相差尺度的意义下必为高斯模型。这里的间隙仅依赖维数。`,[2]],
  use:[String.raw`On a complete gradient shrinker the multiplicity of the function eigenvalue $1/2$ detects the dimension of the Euclidean factor. Multiplicity $n$ characterizes this model.`,String.raw`对完备梯度收缩子，函数特征值 $1/2$ 的重数给出欧氏分裂因子的维数。重数达到 $n$ 时即为高斯模型。`,[3]]
 },
 sources:[
 {label:'Leal, Vieira & Zhou · Spectrum of the drift Laplacian on Ricci expanders · Lemma 4.2 and Theorem 4.3',url:'https://arxiv.org/pdf/2410.07372#page=11'},
 {label:'Yokota · Addendum to Perelman’s reduced volume and a gap theorem for the Ricci flow · Theorem 2',url:'https://intlpress.com/api/bgcloud-front/resource/pdf/volume/1805784828584878082-1805784828584878082-03afe427ec7d17da8152088e148c8018.pdf#page=2'},
 {label:'Cheng & Zhou · Eigenvalues of the drifted Laplacian on complete metric measure spaces · Theorem 2',url:'https://arxiv.org/pdf/1305.4116#page=3'}
 ]
},
{
 id:'SH02',ric:'nonnegative',end:'cylinder',mode:'partial',
 fields:{
  scalar:['$R=k/2$ is constant. The curvature does not decay on the Euclidean end.','$R=k/2$ 为常数。沿欧氏方向趋于无穷远时曲率不衰减。',[]],
  ricci:[String.raw`The eigenvalues are $1/2$ on the sphere and $0$ in the $n-k$ flat directions. Thus $|\operatorname{Ric}|^2=k/4$.`,String.raw`球面方向的特征值为 $1/2$，其余 $n-k$ 个平坦方向为 $0$，从而 $|\operatorname{Ric}|^2=k/4$。`,[]],
  sectional:[String.raw`$0\le K\le 1/[2(k-1)]$. A mixed plane realizes the minimum and a spherical plane the maximum. The curvature operator is nonnegative.`,String.raw`$0\le K\le 1/[2(k-1)]$。混合截面取最小值，球面截面取最大值。曲率算子非负。`,[]],
  infinity:[String.raw`An exact product at every point. In the pointed metric blow-down the spherical factor collapses and the limit is $\mathbb R^{n-k}$.`,String.raw`处处为精确乘积。作带基点的度量吹降时球面因子塌缩，极限为 $\mathbb R^{n-k}$。`,[]],
  volume:[String.raw`$V(r)\sim\mathrm{Vol}(S^k_{\sqrt{2(k-1)}})\,\omega_{n-k}r^{n-k}$. Hence $\mathrm{AVR}=0$ even though the metric is a smooth product.`,String.raw`$V(r)\sim\mathrm{Vol}(S^k_{\sqrt{2(k-1)}})\,\omega_{n-k}r^{n-k}$，故 $\mathrm{AVR}=0$。`,[]],
  spectrum:[String.raw`$-\Delta_f$ on functions has eigenvalues $\ell(\ell+k-1)/(2(k-1))+j/2$, $\ell,j\ge0$ integers. The $1/2$ eigenspace has dimension $n-k$.`,String.raw`函数算子 $-\Delta_f$ 的特征值为 $\ell(\ell+k-1)/(2(k-1))+j/2$，其中 $\ell,j$ 为非负整数。$1/2$ 特征空间的维数为 $n-k$。`,[1]],
  stability:[String.raw`Write $g_S$ for the spherical part. For a degree-$j$ Hermite polynomial $H_j(z)$, $L_f(H_j g_S)=(1-j/2)H_jg_S$. In particular $(z_1^2-2)g_S$ is a neutral mode. This describes one tensor sector.`,String.raw`记球面部分为 $g_S$。对 $j$ 阶 Hermite 多项式 $H_j(z)$，有 $L_f(H_jg_S)=(1-j/2)H_jg_S$。特别地，$(z_1^2-2)g_S$ 为零模。此处只讨论这一类张量。`,[2]],
  rigidity:[String.raw`Strong rigidity holds despite the Jacobi fields. Smooth closeness of both metric and normalized potential on a sufficiently large potential sublevel set determines the entire shrinker up to diffeomorphism.`,String.raw`尽管存在 Jacobi 场，圆柱仍具有强刚性。若度量与归一化势函数在足够大的势函数次水平集上都充分光滑接近，则整个收缩子在微分同胚意义下与圆柱相同。`,[3]],
  use:[String.raw`For a Type I singularity of a closed Ricci flow, if one tangent flow is this cylinder, all tangent flows at that point are cylindrical with the same sphere dimension.`,String.raw`闭流形 Ricci 流的 I 型奇点若有一条切流是此圆柱，则该点的所有切流都是球面维数相同的圆柱。`,[4]]
 },
 sources:[
 {label:'Leal, Vieira & Zhou · Spectrum of the drift Laplacian on Ricci expanders · Theorem 4.3',url:'https://arxiv.org/pdf/2410.07372#page=11'},
 {label:'Colding & Minicozzi · Singularities of Ricci flow and diffeomorphisms · Hermite modes and the linearization, §§3–5',url:'https://arxiv.org/pdf/2109.06240#page=22'},
 {label:'Colding & Minicozzi · Strong rigidity · Theorems 0.2 and 9.2',url:'https://arxiv.org/pdf/2109.06240#page=69'},
 {label:'Colding & Minicozzi · Uniqueness of cylindrical tangent flows · Theorem 9.46',url:'https://arxiv.org/pdf/2109.06240#page=78'}
 ]
});
;
/* Four Kähler surfaces. Moment polygons refer to g/2. All geometric
   quantities on the right refer to Ric + Hess f = g/2. Citations are 1-based. */
(() => {
  const raw = String.raw;
  const classification = {label:'Y. Li & B. Wang · On Kähler Ricci shrinker surfaces · Thms. 1.1–1.2, Table 1, (2.2)',url:'https://arxiv.org/pdf/2301.09784#page=2'};
  const obc = {label:'X. Li & L. Ni · Kähler-Ricci shrinkers and ancient solutions with nonnegative orthogonal bisectional curvature · Thm. 1.2',url:'https://arxiv.org/pdf/1903.02615#page=2'};
  const hoc = {label:'Hall & Murphy · On the linear stability of Kähler-Ricci solitons · Thm. 1.1, Cor. 1.2 and proof',url:'https://arxiv.org/pdf/1008.1023#page=9'};
  const hall = {label:'Hall · Computing Perelman’s ν-functional · §3, Cor. 3.2',url:'https://arxiv.org/pdf/0902.2805#page=7'};
  const ccd = {label:'Cifarelli, Conlon & Deruelle · On finite time Type I singularities of the Kähler-Ricci flow on compact Kähler surfaces · Thms. A–B, Lemma 2.27, (2.16), Prop. 3.1',url:'https://arxiv.org/pdf/2203.04380'};
  const sectional = [
    'Sectional curvature takes both signs. Nonnegative sectional curvature would imply nonnegative orthogonal bisectional curvature, hence a symmetric universal cover by Li–Ni. Positive scalar curvature supplies a positive plane.',
    '截面曲率有正有负。若截面曲率非负，则正交双截曲率非负，按 Li–Ni 定理其万有覆盖应为对称空间。正标量曲率则保证存在正曲率平面。',
    [4,2]
  ];
  const unique = [
    'For this fixed complex surface the normalized Kähler shrinker is unique up to holomorphic automorphisms.',
    '固定此复曲面后，归一化的 Kähler 收缩子在全纯自同构意义下唯一。',[2]
  ];
  const toricSources = [hall,classification,hoc,obc];
  window.ATLAS_FACTS.push(...[
    {
      id:'SH03',ric:'positive',end:'compact',mode:'unstable',
      fields:{
        scalar:[
          raw`The exact range is $[2-c,2+c]$, with $c\approx0.52761952$. The scalar curvature is strictly monotone between the two singular orbits and its volume average is $2$.`,
          raw`精确值域为 $[2-c,2+c]$，其中 $c\approx0.52761952$。标量曲率在两个奇异轨道之间严格单调，体积平均值为 $2$。`,[1,5]],
        ricci:[
          raw`$\operatorname{Ric}>0$ everywhere. The identity $\nabla R=2\operatorname{Ric}(\nabla f,\cdot)$ then gives strict increase of $R$ along regular ascending gradient lines of $f$.`,
          raw`处处有 $\operatorname{Ric}>0$。由 $\nabla R=2\operatorname{Ric}(\nabla f,\cdot)$ 可知，沿 $f$ 的非静止正向梯度线，$R$ 严格递增。`,[5]],
        sectional,
        volume:[
          raw`$\operatorname{Vol}_g M=64\pi^2$, from $(4\pi)^2$ times the area $4$ of the anticanonical trapezoid.`,
          raw`$\operatorname{Vol}_g M=64\pi^2$，由反典范梯形的面积 $4$ 乘以 $(4\pi)^2$ 得到。`,[1]],
        entropy:[
          raw`Hall’s polygon integral gives $e^\nu\approx0.51786756$ and $\nu\approx-0.65803575$.`,
          raw`由 Hall 的多边形积分公式算得 $e^\nu\approx0.51786756$，$\nu\approx-0.65803575$。`,[1]],
        stability:[
          raw`Linearly unstable for Perelman’s $\nu$. Since $h^{1,1}=2$, an $f$-harmonic real $(1,1)$-form orthogonal to the Ricci form gives a positive second variation.`,
          raw`对 Perelman 的 $\nu$ 泛函线性不稳定。由 $h^{1,1}=2$，可取与 Ricci 形式正交的非零 $f$-调和实 $(1,1)$ 形式，得到二阶变分为正的方向。`,[3]],
        rigidity:unique,
        use:[
          raw`The $U(2)$ action reduces the invariant Yamabe equation to an ODE. Torres Orozco proves uniqueness of the invariant positive solution up to scale.`,
          raw`$U(2)$ 作用将不变 Yamabe 方程化为常微分方程。Torres Orozco 证明其不变正解在相差常数倍的意义下唯一。`,[5]]
      },
      sources:[...toricSources,{label:'Torres Orozco · Invariant solutions of the Yamabe equation on the Koiso–Cao soliton · Thm. 1, Props. 3.1–3.2, (3.5)',url:'https://arxiv.org/pdf/1610.03891#page=11'}]
    },
    {
      id:'SH04',ric:'unlisted',end:'compact',mode:'unstable',
      fields:{
        scalar:[
          raw`$R>0$, with unweighted mean $2$. Since $R+|\nabla f|^2=2+f$ for the stated potential, the maximum is $2-2c\approx2.86949533$ at $(-1,-1)$.`,
          raw`$R>0$，普通体积平均值为 $2$。按所列势函数有 $R+|\nabla f|^2=2+f$，故最大值为 $2-2c\approx2.86949533$，在 $(-1,-1)$ 处取得。`,[1,2]],
        ricci:[
          raw`Positive at the five torus fixed points. Put $A=(1-c)/2$, $B=(1+c)/2$. At $(-1,-1)$ the pair is $(A,A)$, at $(\pm1,\mp1)$ it is $(A,B)$, and at $(0,1),(1,0)$ it is $(B,1/2)$. Each entry counts twice over the reals. The atlas calculation uses $(1-c(u_1+u_2))/2$ for each primitive outgoing edge $u$. The moment $\int_{-2}^1 s(2-|s|)e^{-ts}\,ds$ decreases from $4-e-4e^{-2}>0$ at $t=-1$ to $-2/3$ at $t=0$, so its zero satisfies $-1<c<0$. These tests leave the global sign undecided.`,
          raw`五个环面不动点处均正定。令 $A=(1-c)/2$、$B=(1+c)/2$。在 $(-1,-1)$ 处为 $(A,A)$，在 $(\pm1,\mp1)$ 处为 $(A,B)$，在 $(0,1),(1,0)$ 处为 $(B,1/2)$，各项实重数均为二。本站按每条出边的本原方向 $u$ 计算 $(1-c(u_1+u_2))/2$。一阶矩 $\int_{-2}^1s(2-|s|)e^{-ts}\,ds$ 从 $t=-1$ 时的 $4-e-4e^{-2}>0$ 严格递减至 $t=0$ 时的 $-2/3$，故零点 $-1<c<0$。不动点数据尚不能判定全局符号。`,[1,2]],
        sectional,
        volume:[
          raw`$\operatorname{Vol}_g M=56\pi^2$, from $(4\pi)^2$ times the area $7/2$ of the anticanonical pentagon.`,
          raw`$\operatorname{Vol}_g M=56\pi^2$，由反典范五边形的面积 $7/2$ 乘以 $(4\pi)^2$ 得到。`,[1]],
        entropy:[
          raw`Hall’s polygon integral gives $e^\nu\approx0.45485352$ and $\nu\approx-0.78777984$.`,
          raw`由 Hall 的多边形积分公式算得 $e^\nu\approx0.45485352$，$\nu\approx-0.78777984$。`,[1]],
        stability:[
          raw`Linearly unstable for Perelman’s $\nu$. The Hall–Murphy construction gives at least $h^{1,1}-1=2$ independent positive directions by taking weighted harmonic forms orthogonal to the Ricci form.`,
          raw`对 Perelman 的 $\nu$ 泛函线性不稳定。Hall–Murphy 构造中取与 Ricci 形式正交的加权调和形式，至少给出 $h^{1,1}-1=2$ 个独立正方向。`,[3]],
        rigidity:unique,
        use:[
          'Hall and Murphy approximate the metric by minimizing a residual on the pentagon. The computed density above uses the polygon alone and does not require such a metric approximation.',
          'Hall 与 Murphy 在五边形上最小化方程残差来近似度量。上面的密度计算仅用到多边形，无需近似度量。',[1,5]]
      },
      sources:[...toricSources,{label:'Hall & Murphy · Approximating Ricci solitons and quasi-Einstein metrics on toric surfaces',url:'https://arxiv.org/abs/1511.03854'}]
    },
    {
      id:'SH05',ric:'mixed',end:'cone',mode:'strict',
      fields:{
        scalar:[
          raw`$R=(2-\sqrt{2})/r^2$ attains its maximum $2-\sqrt{2}$ on the exceptional sphere. The infimum is zero, approached only at infinity.`,
          raw`$R=(2-\sqrt{2})/r^2$ 在例外球面上取得最大值 $2-\sqrt{2}$。下确界为零，仅在无穷远处趋近。`,[1]],
        ricci:[
          raw`Put $b=\sqrt2-1$. The two eigenvalues $-b/(2r^4)$ and $b/(2r^4)+b/(\sqrt2\,r^2)$ each have real multiplicity two.`,
          raw`记 $b=\sqrt2-1$。Ricci 张量的两个特征值为 $-b/(2r^4)$ 和 $b/(2r^4)+b/(\sqrt2\,r^2)$，实重数均为二。`,[1]],
        sectional:[
          'At every point some planes have negative sectional curvature and others positive, since the Ricci tensor is indefinite.',
          '每一点的 Ricci 张量均不定，故该点既有截面曲率为负的平面，也有截面曲率为正的平面。',[1]],
        infinity:[
          raw`The asymptotic cone has a Berger $S^3$ link with metric $\tfrac12\eta_1^2+\tfrac1{\sqrt2}(\eta_2^2+\eta_3^2)$, obtained by taking $F\to1/\sqrt2$ and cone radius $\rho=2^{5/4}r$. The full curvature is $O(\rho^{-2})$.`,
          raw`令 $F\to1/\sqrt2$ 并取锥径 $\rho=2^{5/4}r$，得渐近锥的截面为 Berger $S^3$，度量为 $\tfrac12\eta_1^2+\tfrac1{\sqrt2}(\eta_2^2+\eta_3^2)$。全曲率为 $O(\rho^{-2})$。`,[1,2]],
        volume:[
          raw`Euclidean volume growth. The link has half the volume of the unit round $S^3$, so $\operatorname{AVR}=1/2$.`,
          raw`体积呈欧氏阶增长。锥截面体积为单位圆 $S^3$ 的一半，故 $\operatorname{AVR}=1/2$。`,[1]],
        entropy:[
          raw`The potential normalized by $R+|\nabla f_0|^2=f_0$ is $f_0=f+2-2\sqrt2$. Integrating $(4\pi)^{-2}e^{-f_0}$ gives $e^\nu=e^{\sqrt2-2}/[2(\sqrt2-1)]\approx0.67195760$.`,
          raw`满足 $R+|\nabla f_0|^2=f_0$ 的势函数为 $f_0=f+2-2\sqrt2$。对 $(4\pi)^{-2}e^{-f_0}$ 积分得 $e^\nu=e^{\sqrt2-2}/[2(\sqrt2-1)]\approx0.67195760$。`,[1,2]],
        stability:[
          raw`Strictly linearly stable. The Naff–Ozuch preprint proves $\delta^2\nu(h,h)<0$ for every nonzero smooth $h\in H^1_f$ orthogonal in $L^2_f$ to Ricci and infinitesimal diffeomorphisms. No symmetry restriction is imposed on $h$.`,
          raw`严格线性稳定。Naff 与 Ozuch 的预印本证明，对在 $L^2_f$ 中与 Ricci 张量及无穷小微分同胚方向正交的任意非零光滑 $h\in H^1_f$，均有 $\delta^2\nu(h,h)<0$。对 $h$ 无对称性要求。`,[1]],
        spectrum:[
          raw`Before quotienting, the nonnegative eigenvalues of $L_f$ are $1$, $1-1/\sqrt2$ and $0$, of multiplicities $1,4,4$. The first is the Ricci direction and the other eight modes are Lie derivatives.`,
          raw`取商前 $L_f$ 的非负特征值为 $1$、$1-1/\sqrt2$ 和 $0$，重数分别为 $1,4,4$。首项对应 Ricci 方向，其余八个模态均为 Lie 导数。`,[1]],
        rigidity:unique,
        use:[
          raw`At a Type I singular point of a finite-time Type I Kähler–Ricci flow on a compact complex surface, every sequence of parabolic rescalings has a subsequence converging to FIK if and only if the limiting total volume is positive.`,
          raw`对紧复曲面上有限时间 I 型奇异的 Kähler–Ricci 流，在 I 型奇点处，每列抛物缩放都能抽出收敛到 FIK 的子列，当且仅当总容积的极限为正。`,[3]]
      },
      sources:[
        {label:'Naff & Ozuch · Linear stability of the blowdown Ricci shrinker in 4D · Thm. 1, Remark 2, §2, Cor. 94 (preprint)',url:'https://arxiv.org/pdf/2509.05470#page=7'},
        classification,ccd]
    },
    {
      id:'SH06',ric:'mixed',end:'cylinder',mode:'unstable',
      fields:{
        scalar:[
          raw`$R>0$ is bounded and tends to $1$ at infinity with $\lambda=1/2$. The full curvature tensor is bounded.`,
          raw`在 $\lambda=1/2$ 的归一化下，$R$ 为正且有界，在无穷远处趋于 $1$。全曲率张量有界。`,[2,3]],
        ricci:[
          raw`At the fixed point $(-1,0)$, the two primitive edge directions give weights $2a,-a$ for the stated potential in the $g/2$ coordinates. Thus the Ricci eigenvalues for $g$ are $(1-2a)/2<0$ and $(1+a)/2>0$, each twice.`,
          raw`在不动点 $(-1,0)$，按 $g/2$ 的矩坐标，两条原始边方向给出势函数的权 $2a,-a$。故对 $g$ 而言，Ricci 特征值为 $(1-2a)/2<0$ 与 $(1+a)/2>0$，重数各二。`,[3]],
        sectional:[
          'At that fixed point the opposite signs of the Ricci eigenvalues force sectional curvature of both signs.',
          '在该不动点处，Ricci 特征值异号，故截面曲率也有正有负。',[3]],
        infinity:[
          raw`A smooth pointed limit along a sequence escaping to infinity is the product $\mathbb{CP}^1\times\mathbb C$ with the sphere of radius $\sqrt2$. This is a pointed limit without metric rescaling.`,
          raw`沿趋向无穷远的一列基点，可得光滑带基点极限 $\mathbb{CP}^1\times\mathbb C$，其中球面半径为 $\sqrt2$。这里仅移动基点，不缩放度量。`,[2,3]],
        volume:[
          raw`Quadratic growth, $\operatorname{AVR}=0$. The area in the moment polygon with $x+2y\le t$ equals $t+3/2$ for $t\ge0$, while $f\sim d(p,\cdot)^2/4$.`,
          raw`体积呈二次增长，$\operatorname{AVR}=0$。当 $t\ge0$ 时，矩多边形中 $x+2y\le t$ 的部分面积为 $t+3/2$，且 $f\sim d(p,\cdot)^2/4$。`,[2,3]],
        entropy:[
          raw`Using $2e^a(1-a)=2-a$ with $a>0$, the moment integral gives $e^\nu=e^{-2}\int_P e^{-a(x+2y)}dx\,dy=e^{a-2}(e^a-1)/a^2\approx0.56173663$.`,
          raw`由 $2e^a(1-a)=2-a$ 的正根 $a$，矩积分给出 $e^\nu=e^{-2}\int_P e^{-a(x+2y)}dx\,dy=e^{a-2}(e^a-1)/a^2\approx0.56173663$。`,[2,3]],
        stability:[
          raw`The Naff–Ozuch preprint proves linear instability. A weighted harmonic $(1,1)$-form yields a tensor $h\in H^2_f$ with $\operatorname{div}_f h=0$, $h\perp_f\operatorname{Ric}$ and $\langle L_f h,h\rangle_f>0$.`,
          raw`Naff 与 Ozuch 的预印本证明了线性不稳定性。由加权调和 $(1,1)$ 形式可得张量 $h\in H^2_f$，满足 $\operatorname{div}_f h=0$、$h\perp_f\operatorname{Ric}$ 且 $\langle L_f h,h\rangle_f>0$。`,[4]],
        rigidity:unique,
        use:[
          raw`Bamler et al. obtain this blow-up limit near the exceptional divisor of a toric Kähler–Ricci flow on $\operatorname{Bl}_p(\mathbb{CP}^1\times\mathbb{CP}^1)$. Two $(-1)$-curves contract and total volume tends to zero.`,
          raw`Bamler 等人在 $\operatorname{Bl}_p(\mathbb{CP}^1\times\mathbb{CP}^1)$ 的环面不变 Kähler–Ricci 流中，于例外因子附近得到这一爆破极限。两条 $(-1)$ 曲线收缩，总容积趋于零。`,[1]]
      },
      sources:[
        {label:'Bamler, Cifarelli, Conlon & Deruelle · A new complete two-dimensional shrinking gradient Kähler-Ricci soliton · Thm. A, §2',url:'https://arxiv.org/pdf/2206.10785#page=2'},
        classification,ccd,
        {label:'Naff & Ozuch · Linear stability and instability of Kähler Ricci solitons · Thm. 1, Prop. 12 (preprint)',url:'https://arxiv.org/pdf/2511.15885#page=2'}]
    }
  ]);
})();
;
window.ATLAS_FACTS.push(...[
  {
    id: 'ST01', ric: 'positive', end: 'cylinder', mode: 'linear',
    fields: {
      scalar: [
        String.raw`$R(s)=4\operatorname{sech}^2s$ has maximum $4$ at the tip. Here $R+|\nabla f|^2=4$.`,
        String.raw`$R(s)=4\operatorname{sech}^2s$，在顶点达到最大值 $4$。此时 $R+|\nabla f|^2=4$。`,[1]
      ],
      ricci: [
        String.raw`$\operatorname{Ric}=2\operatorname{sech}^2s\,g>0$. Its eigenvalues tend to zero exponentially.`,
        String.raw`$\operatorname{Ric}=2\operatorname{sech}^2s\,g>0$，特征值指数衰减至零。`,[1]
      ],
      sectional: [
        String.raw`$K=2\operatorname{sech}^2s$. Integrating over the disk about the tip gives $\int_{B_s}K\,dA=2\pi\tanh^2s$, hence total curvature $2\pi$.`,
        String.raw`$K=2\operatorname{sech}^2s$。在以顶点为中心的圆盘上积分得 $\int_{B_s}K\,dA=2\pi\tanh^2s$，故总曲率为 $2\pi$。`,[1]
      ],
      infinity: [
        String.raw`Without rescaling, the end tends to the flat cylinder of radius $1$. The geodesic circle length $2\pi\tanh s$ tends to $2\pi$.`,
        String.raw`不作缩放时，末端趋于半径为 $1$ 的平坦圆柱。测地圆周长 $2\pi\tanh s$ 趋于 $2\pi$。`,[1]
      ],
      volume: [
        String.raw`$\operatorname{Area}(B_s)=2\pi\log\cosh s$ for disks centered at the tip. Growth is linear, so $\mathrm{AVR}=0$.`,
        String.raw`以顶点为中心时，$\operatorname{Area}(B_s)=2\pi\log\cosh s$。面积线性增长，故 $\mathrm{AVR}=0$。`,[1]
      ],
      stability: [
        String.raw`Linear stability holds for compactly supported symmetric tensors by Lavoyer–Thompson (preprint). Ma–Witt give subsequential convergence to a cigar after pullback for complete $g_0=e^u g_E$ on $\mathbb R^2$ with bounded positive curvature, bounded $|\nabla u|_{g_0}$ and finite circumference at infinity.`,
        String.raw`Lavoyer–Thompson 的预印本给出紧支撑对称张量下的线性稳定性。Ma–Witt 证明，若 $\mathbb R^2$ 上的完备初值 $g_0=e^u g_E$ 曲率为正且有界，$|\nabla u|_{g_0}$ 有界，且无穷远周长有限，则流经拉回后有子列收敛到雪茄孤立子。`,[2,3]
      ],
      spectrum: [
        String.raw`Direct calculation gives $\Delta_f R=-R^2$, so $L_f(Rg)=0$. Since $\int R^2 e^{-f}dA<\infty$, this is a genuine weighted zero mode and rules out a strict gap on all symmetric tensors.`,
        String.raw`直接计算得 $\Delta_f R=-R^2$，故 $L_f(Rg)=0$。又有 $\int R^2 e^{-f}dA<\infty$，因此该加权零模排除了全体对称张量上的严格谱隙。`,[1,2]
      ],
      rigidity: [
        String.raw`Daskalopoulos–Šešum classify complete eternal plane flows $g(t)=u(t)g_E$ with finite width and bounded scalar curvature on each time slice. They are cigars up to scale and coordinates.`,
        String.raw`Daskalopoulos–Šešum 证明，平面上的完备永恒流 $g(t)=u(t)g_E$ 若每个时刻宽度有限、标量曲率有界，则在尺度和坐标变换意义下是雪茄解。`,[4]
      ],
      use: [
        String.raw`A test for collapse. Center a ball of radius $r$ at distance $2r$ from the tip. Its curvature is $O(e^{-2r})$, yet its area is at most $4\pi r$, so the area ratio tends to zero even under a curvature bound of $r^{-2}$.`,
        String.raw`可用来检验塌缩。取距顶点 $2r$ 的点为球心，则半径 $r$ 的球上曲率为 $O(e^{-2r})$，面积却至多为 $4\pi r$。故即使满足曲率上界 $r^{-2}$，面积比仍趋于零。`,[1]
      ]
    },
    sources: [
      {label:'H.-D. Cao · Recent progress on Ricci solitons · Example 1.4 (metric)',url:'https://arxiv.org/pdf/0908.2006#page=4'},
      {label:'L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · Def. 1.1, Thm. A (preprint)',url:'https://arxiv.org/abs/2609.21472'},
      {label:'L. Ma & I. Witt · Stability of cigar soliton · Def. 1, Thm. 2',url:'https://arxiv.org/pdf/1112.6073#page=3'},
      {label:'P. Daskalopoulos & N. Šešum · Eternal solutions to the Ricci flow on the plane · Thm. 1.1',url:'https://arxiv.org/pdf/math/0603525#page=2'}
    ]
  },
  {
    id: 'ST02', ric: 'positive', end: 'other', mode: 'dynamic',
    fields: {
      scalar: [
        String.raw`$R(0)=1$ is the maximum and $R+|\nabla f|^2=1$. At infinity, $R(s)\sim (n-1)/(2s)$.`,
        String.raw`$R(0)=1$ 为最大值，且 $R+|\nabla f|^2=1$。在无穷远处，$R(s)\sim (n-1)/(2s)$。`,[1,2]
      ],
      ricci: [
        String.raw`Positive, with $\operatorname{Ric}(0)=g(0)/n$. The radial eigenvalue is asymptotic to $(n-1)/(4s^2)$ and each spherical eigenvalue to $1/(2s)$.`,
        String.raw`Ricci 曲率为正，顶点处有 $\operatorname{Ric}(0)=g(0)/n$。径向特征值渐近于 $(n-1)/(4s^2)$，球面方向的特征值渐近于 $1/(2s)$。`,[1,3]
      ],
      sectional: [
        String.raw`All planes have positive curvature. The two curvature operator eigenvalues are $K_{\rm rad}=-a''/a\sim 1/(4s^2)$ and $K_{\rm tan}=(1-(a')^2)/a^2\sim 1/(2(n-2)s)$.`,
        String.raw`所有截面曲率均为正。曲率算子的两类特征值为 $K_{\rm rad}=-a''/a\sim 1/(4s^2)$ 和 $K_{\rm tan}=(1-(a')^2)/a^2\sim 1/(2(n-2)s)$。`,[1,3]
      ],
      infinity: [
        String.raw`$a(s)^2\sim 2(n-2)s$. At points escaping to infinity, rescaling by $s^{-1}$ gives the round cylinder $S^{n-1}(\sqrt{2(n-2)})\times\mathbb R$ in the pointed limit.`,
        String.raw`$a(s)^2\sim 2(n-2)s$。取趋于无穷远的基点并将度量乘以 $s^{-1}$，有基点极限为圆柱 $S^{n-1}(\sqrt{2(n-2)})\times\mathbb R$。`,[1]
      ],
      volume: [
        String.raw`$\operatorname{Vol}(B_s)\asymp s^{(n+1)/2}$ and $\mathrm{AVR}=0$. The orbit radius grows like $\sqrt{s}$ in all $n-1$ spherical directions.`,
        String.raw`$\operatorname{Vol}(B_s)\asymp s^{(n+1)/2}$ 且 $\mathrm{AVR}=0$。球面轨道的 $n-1$ 个方向均按 $\sqrt{s}$ 的阶增长。`,[1,3]
      ],
      stability: [
        String.raw`Deruelle proves dynamical stability for smooth metric perturbations $h$ with finite $L^2(e^{-f}dV)$ norm and sufficiently small $L^\infty$ norm, with threshold depending on the weighted norm. In DeTurck gauge convergence is exponential in every $C^k$.`,
        String.raw`Deruelle 证明了动力学稳定性。要求光滑度量扰动 $h$ 的 $L^2(e^{-f}dV)$ 范数有限且 $L^\infty$ 范数充分小，阈值依赖该加权范数。在 DeTurck 规范下，各阶 $C^k$ 范数均指数收敛。`,[2]
      ],
      spectrum: [
        String.raw`$\inf\sigma(-L_f)>0$ on weighted square-integrable symmetric tensors. Deruelle’s potential is $-f$ in the atlas convention.`,
        String.raw`在加权平方可积对称张量空间上，$\inf\sigma(-L_f)>0$。Deruelle 文中的势函数对应本图谱的 $-f$。`,[2]
      ],
      rigidity: [
        String.raw`In dimension three, Brendle proves uniqueness up to scaling among complete nonflat $\kappa$-noncollapsed steady gradient solitons. For $n\ge4$, Chan–Lai report uniqueness up to scaling under round cylindrical asymptotics (preprint).`,
        String.raw`Brendle 证明，三维非平坦、完备且 $\kappa$ 非塌缩的梯度稳态孤立子在尺度意义下唯一。对 $n\ge4$，Chan–Lai 的预印本在渐近圆柱为标准圆柱的条件下给出尺度意义下的唯一性。`,[4,5]
      ],
      use: [
        String.raw`The degenerate neckpinches of Angenent–Isenberg–Knopf exhibit two models in one flow. The Type II scale at the pole gives Bryant, while the parabolic scale at the smallest neck gives the shrinking cylinder.`,
        String.raw`Angenent–Isenberg–Knopf 构造的退化颈缩在同一条流上呈现两种模型。极点处按 II 型尺度放大得到 Bryant 孤立子，最细颈部按抛物尺度放大得到收缩圆柱。`,[6]
      ]
    },
    sources: [
      {label:'S. Brendle, P. Daskalopoulos, K. Naff & N. Šešum · Uniqueness of compact ancient solutions · Prop. 4.1, Appendix A',url:'https://arxiv.org/pdf/2102.07180#page=49'},
      {label:'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons · Thms. 1.2–1.3, Cor. 1.7, Prop. 6.5, Lemma A.2',url:'https://arxiv.org/pdf/1404.2390'},
      {label:'H.-D. Cao · Recent progress on Ricci solitons · Example 1.5',url:'https://arxiv.org/pdf/0908.2006#page=4'},
      {label:'S. Brendle · Rotational symmetry of self-similar solutions to the Ricci flow · Thm. 1.1',url:'https://arxiv.org/pdf/1202.1264#page=1'},
      {label:'P.-Y. Chan & Y. Lai · Uniqueness of the Bryant soliton via the positive mass theorem · abstract (preprint)',url:'https://arxiv.org/abs/2611.31081'},
      {label:'S. Angenent, J. Isenberg & D. Knopf · Degenerate neckpinches in Ricci flow · Main Theorem',url:'https://arxiv.org/pdf/1208.4312#page=4'}
    ]
  },
  {
    id: 'ST03', ric: 'positive', end: 'other', mode: 'linear',
    fields: {
      scalar: [
        String.raw`Tracing the Ricci form in the stated scale gives $R=4(m-\varphi')$, with $\varphi'=d\varphi/dt$. Thus $R(0)=4m$ at the origin and $R\sim 4(m-1)/t$ as $t\to\infty$.`,
        String.raw`在本条目的尺度下，对 Ricci 形式取迹得 $R=4(m-\varphi')$，其中 $\varphi'=d\varphi/dt$。原点处 $R(0)=4m$，当 $t\to\infty$ 时 $R\sim 4(m-1)/t$。`,[1,2]
      ],
      ricci: [
        String.raw`The Ricci form $i\partial\bar\partial\varphi$ gives eigenvalues $2\varphi''/\varphi'$ on the radial complex line and $2\varphi'/\varphi$ on its orthogonal complement. Both are positive.`,
        String.raw`由 Ricci 形式 $i\partial\bar\partial\varphi$ 得径向复直线上的特征值 $2\varphi''/\varphi'$ 与正交补上的特征值 $2\varphi'/\varphi$，二者均为正。`,[1,2]
      ],
      sectional: [
        String.raw`Sectional curvature is positive on every real two-plane, including those not invariant under the complex structure.`,
        String.raw`每个实二维平面的截面曲率均为正，包括不在复结构下保持不变的平面。`,[1]
      ],
      infinity: [
        String.raw`As $t\to\infty$, $\varphi(t)=mt-(m-1)\log t+O(1)$ and $\varphi'\to m$. Hopf circles tend to length $2\pi\sqrt m$, while the base diameter grows like $\sqrt{s}$ in geodesic radius $s$.`,
        String.raw`当 $t\to\infty$ 时，$\varphi(t)=mt-(m-1)\log t+O(1)$，且 $\varphi'\to m$。Hopf 纤维周长趋于 $2\pi\sqrt m$，底空间直径与测地半径 $s$ 的平方根同阶。`,[2,3]
      ],
      volume: [
        String.raw`Integrating the radial volume form gives $\operatorname{Vol}(B_{s(t)})=\pi^m\varphi(t)^m/m!$ for balls about the origin. Growth is of order $s^m$ in real dimension $2m$, so $\mathrm{AVR}=0$.`,
        String.raw`对径向体积元积分得原点球的体积 $\operatorname{Vol}(B_{s(t)})=\pi^m\varphi(t)^m/m!$。实维数为 $2m$，体积增长阶为 $s^m$，故 $\mathrm{AVR}=0$。`,[1,2]
      ],
      stability: [
        String.raw`Lavoyer–Thompson (preprint) prove linear stability for all compactly supported symmetric tensor variations. Separately, Chau–Schnürer obtain convergence back to the soliton in moving coordinates for smooth, compactly supported perturbations of the Kähler potential inducing an equivalent complete Kähler metric.`,
        String.raw`Lavoyer–Thompson 的预印本给出对所有紧支撑对称张量扰动的线性稳定性。另据 Chau–Schnürer，若光滑紧支撑的 Kähler 势扰动诱导等价的完备 Kähler 度量，则在移动坐标下收敛回该孤立子。`,[4,5]
      ],
      spectrum: [
        String.raw`In atlas signs, $\langle -L_f h,h\rangle_{L^2(e^{-f}dV)}\ge 0$ on compactly supported symmetric tensors. Theorem A alone gives no strict lower bound.`,
        String.raw`按本图谱的符号，在紧支撑对称张量上有 $\langle -L_f h,h\rangle_{L^2(e^{-f}dV)}\ge 0$。单凭定理 A 不能推出严格谱隙。`,[4]
      ],
      rigidity: [
        String.raw`Cao’s uniqueness up to scaling and complex dilation is within the rotationally symmetric class on $\mathbb C^m$. The symmetry hypothesis matters.`,
        String.raw`Cao 的唯一性定理限定在 $\mathbb C^m$ 上旋转对称的这类解中，允许度量缩放及复坐标伸缩。`,[1]
      ],
      use: [
        String.raw`The same radial ODE on a Calabi–Yau cone supplies the model at infinity for Conlon–Deruelle’s steady solitons on equivariant crepant resolutions.`,
        String.raw`Conlon–Deruelle 在 Calabi–Yau 锥的等变解消上构造稳态孤立子，要求解消保持典范类。他们用同一径向常微分方程给出无穷远模型。`,[2]
      ]
    },
    sources: [
      {label:'H.-D. Cao · Existence of gradient Kähler–Ricci solitons · Thm. 1, Remark 2, §2',url:'https://arxiv.org/pdf/1203.4794#page=2'},
      {label:'R. J. Conlon & A. Deruelle · Steady gradient Kähler–Ricci solitons on crepant resolutions · Thm. A, §2.2.3, Prop. 3.1',url:'https://perso.imj-prg.fr/alix-deruelle/wp-content/uploads/deruelle-pub/steadies/master2.pdf#page=13'},
      {label:'H.-D. Cao · Recent progress on Ricci solitons · Example 1.6(a)',url:'https://arxiv.org/pdf/0908.2006#page=4'},
      {label:'L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · Def. 1.1, Thm. A (preprint)',url:'https://arxiv.org/abs/2609.21472'},
      {label:'A. Chau & O. C. Schnürer · Stability of gradient Kähler–Ricci solitons · Thm. 1.2, Cor. 1.3',url:'https://www.math.uni-konstanz.de/~schnuere/mpi2/ocs012.pdf#page=3'}
    ]
  }
]);
;
// All signs follow Ric + Hess f = -g/2 and Delta_f = Delta - nabla_{grad f}.
// Deruelle and Lavoyer--Thompson use the opposite potential.
// References use the numbering of the linked versions.
window.ATLAS_FACTS.push(...[
  {
    id:'EX01', ric:'flat', end:'flat', mode:'strict',
    fields:{
      scalar:[String.raw`$R\equiv0$.`,String.raw`$R\equiv0$。`,[1]],
      ricci:[String.raw`$\operatorname{Ric}=0$ and $\nabla^2 f=-g/2$.`,String.raw`$\operatorname{Ric}=0$，$\nabla^2 f=-g/2$。`,[1]],
      sectional:[String.raw`Every tangent two-plane is flat. In dimension one there are no two-planes.`,String.raw`任意切二平面的截面曲率为零。一维情形没有切二平面。`,[1]],
      infinity:[String.raw`The metric is exactly Euclidean at all scales. For $n\ge2$ the link of its cone is the unit round sphere.`,String.raw`各尺度下都是欧氏度量。当 $n\ge2$ 时，锥的截面是单位圆球面。`,[1]],
      volume:[String.raw`$\operatorname{Vol} B(0,s)=\omega_n s^n$, so $\mathrm{AVR}=1$. The weighted measure $e^{|x|^2/4}\,dx$ has infinite mass.`,String.raw`$\operatorname{Vol} B(0,s)=\omega_n s^n$，故 $\mathrm{AVR}=1$。加权测度 $e^{|x|^2/4}\,dx$ 的总质量无穷。`,[1]],
      spectrum:[String.raw`On $L^2(e^{-f}dV)$ the eigenvalues of $-\Delta_f$ are $(n+j)/2$, $j=0,1,\ldots$. Eigenfunctions are $e^f$ times Hermite polynomials in rescaled coordinates.`,String.raw`在 $L^2(e^{-f}dV)$ 中，$-\Delta_f$ 的特征值为 $(n+j)/2$，$j=0,1,\ldots$。特征函数由 $e^f$ 乘以缩放坐标下的 Hermite 多项式得到。`,[2]],
      stability:[String.raw`Strict linear stability. On symmetric two-tensors $-L_f$ acts componentwise by $-\Delta_f$, with sharp lower bound $n/2$ attained by $e^f H$ for any nonzero constant symmetric tensor $H$.`,String.raw`严格线性稳定。对称二阶张量上的 $-L_f$ 逐分量等于 $-\Delta_f$，最优下界为 $n/2$，由 $e^f H$ 取到，其中 $H$ 是任意非零常对称张量。`,[2,3]],
      rigidity:[String.raw`For $n\ge3$ this is the unique gradient expander with nonnegative curvature operator asymptotic to the Euclidean cone in Deruelle’s sense.`,String.raw`当 $n\ge3$ 时，在曲率算子非负且按 Deruelle 的定义渐近于欧氏锥的梯度膨胀子中，该例唯一。`,[4]],
      use:[String.raw`A test case for weighted linearization. Reversing the sign of the Gaussian potential changes the bottom of the drift spectrum from $0$ for the shrinker to $n/2$ for the expander.`,String.raw`可用来核对加权线性化的符号。高斯势函数变号后，漂移算子 $-\Delta_f$ 的谱底由收缩情形的 $0$ 变为膨胀情形的 $n/2$。`,[2]]
    },
    sources:[
      {label:'H.-D. Cao · Recent Progress on Ricci Solitons · Example 1.11',url:'https://arxiv.org/pdf/0908.2006#page=5'},
      {label:'Leal, Vieira & Zhou · Spectrum of the drift Laplacian on Ricci expanders · §4, Thms. 4.3–4.4',url:'https://arxiv.org/pdf/2410.07372#page=11'},
      {label:'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons · Def. 1.1, Thm. 1.8',url:'https://arxiv.org/pdf/1404.2390#page=2'},
      {label:'A. Deruelle · Smoothing out positively curved metric cones by Ricci expanders · Thm. 1.3',url:'https://arxiv.org/pdf/1502.07921#page=2'}
    ]
  },
  {
    id:'EX02', ric:'positive', end:'cone', mode:'dynamic',
    fields:{
      scalar:[String.raw`$R>0$. At distance $s$ from the tip, $s^2R\to(n-1)(n-2)(c^{-2}-1)$ by the curvature of the limiting cone.`,String.raw`$R>0$。设 $s$ 为到顶点的距离，由极限锥的曲率可得 $s^2R\to(n-1)(n-2)(c^{-2}-1)$。`,[1]],
      ricci:[String.raw`Positive definite. The radial eigenvalue is $(n-1)K_{\rm rad}$ and the tangential eigenvalue is $K_{\rm rad}+(n-2)K_{\rm tan}$ with multiplicity $n-1$.`,String.raw`Ricci 张量正定。径向特征值为 $(n-1)K_{\rm rad}$，切向特征值为 $K_{\rm rad}+(n-2)K_{\rm tan}$，切向重数为 $n-1$。`,[1]],
      sectional:[String.raw`$K_{\rm rad}=-a''/a>0$ and $K_{\rm tan}=(1-(a')^2)/a^2>0$ for $s>0$. These diagonalize the curvature operator, which is positive also at the tip.`,String.raw`当 $s>0$ 时，$K_{\rm rad}=-a''/a>0$、$K_{\rm tan}=(1-(a')^2)/a^2>0$。这两类截面曲率给出曲率算子的全部特征值，顶点处曲率算子也正定。`,[1,2]],
      infinity:[String.raw`The cone metric is $dr^2+c^2r^2g_{S^{n-1}(1)}$ with $0<c<1$. The radial sectional curvature is $O(s^{-4})$, while $s^2K_{\rm tan}\to c^{-2}-1$.`,String.raw`渐近锥度量为 $dr^2+c^2r^2g_{S^{n-1}(1)}$，其中 $0<c<1$。径向截面曲率为 $O(s^{-4})$，而 $s^2K_{\rm tan}\to c^{-2}-1$。`,[1]],
      volume:[String.raw`$\mathrm{AVR}=c^{n-1}$ by the area ratio of the round links. Thus the volume growth has order $s^n$.`,String.raw`由圆球截面面积之比得 $\mathrm{AVR}=c^{n-1}$，体积增长阶为 $s^n$。`,[1]],
      spectrum:[String.raw`The bottom of $-L_f$ on weighted symmetric two-tensors is strictly positive. The scalar drift operator $-\Delta_f$ has discrete spectrum.`,String.raw`加权对称二阶张量上的 $-L_f$ 谱底严格为正。标量漂移算子 $-\Delta_f$ 的谱离散。`,[3,4]],
      stability:[String.raw`For smooth metric perturbations $h$ with finite $I=\|h\|_{L^2(e^{-f}dV)}$ and sufficiently small $\|h\|_\infty$ depending on $I$ and the background, the modified Ricci–DeTurck flow converges exponentially in every $C^j$. The corresponding normalized Ricci flow converges modulo diffeomorphisms.`,String.raw`对光滑度量扰动 $h$，若 $I=\|h\|_{L^2(e^{-f}dV)}$ 有限，且 $\|h\|_\infty$ 相对 $I$ 和背景度量充分小，则修正的 Ricci–DeTurck 流在各阶 $C^j$ 范数下指数收敛。相应的归一化 Ricci 流在模去微分同胚后收敛。`,[3]],
      rigidity:[String.raw`For the prescribed round cone, uniqueness holds among gradient expanders with nonnegative curvature operator and Deruelle’s asymptotics. Chodosh also proves rotational symmetry assuming positive sectional curvature and his Definition 1.1.`,String.raw`给定该圆锥，在曲率算子非负且满足 Deruelle 渐近条件的梯度膨胀子中有唯一性。Chodosh 在截面曲率为正并满足其定义 1.1 的条件下证明了旋转对称性。`,[1,2]],
      use:[String.raw`The model also admits weak stability for small $L^\infty$ perturbations alone. Deruelle–Lamm obtain global Ricci–DeTurck control in this larger class without requiring weighted square integrability.`,String.raw`该模型对仅在 $L^\infty$ 中充分小的扰动也有弱稳定性。Deruelle–Lamm 在这一更大的扰动类中给出了 Ricci–DeTurck 流的全时控制，无需加权平方可积性。`,[5]]
    },
    sources:[
      {label:'O. Chodosh · Expanding Ricci Solitons Asymptotic to Cones · Def. 1.1, Thm. 1.2, App. A, Props. A.5–A.6',url:'https://arxiv.org/pdf/1303.2983'},
      {label:'A. Deruelle · Smoothing out positively curved metric cones by Ricci expanders · Thm. 1.3 and following discussion',url:'https://arxiv.org/pdf/1502.07921#page=2'},
      {label:'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons · Def. 1.1, Thms. 1.2, 1.3, 1.8',url:'https://arxiv.org/pdf/1404.2390#page=2'},
      {label:'Leal, Vieira & Zhou · Spectrum of the drift Laplacian on Ricci expanders · Cor. 3.5 and its application',url:'https://arxiv.org/pdf/2410.07372#page=9'},
      {label:'Deruelle & Lamm · Weak stability of Ricci expanders with positive curvature operator · Thm. 1.1',url:'https://arxiv.org/pdf/1601.00325#page=2'}
    ]
  },
  {
    id:'EX03', ric:'other', end:'cone', mode:'strict',
    fields:{
      scalar:[String.raw`On the zero section $Z$, tracing the Ricci eigenvalues gives $R|_Z=k/p-m$. At distance $s$ from $Z$, $|\mathrm{Rm}|=O(s^{-2})$.`,String.raw`对零截面 $Z$ 上的 Ricci 特征值取迹得 $R|_Z=k/p-m$。记到 $Z$ 的距离为 $s$，则在无穷远处 $|\mathrm{Rm}|=O(s^{-2})$。`,[1,2]],
      ricci:[String.raw`On $Z$ the tangential eigenvalue is $-1/2$ and the normal eigenvalue is $(k/p-1)/2$ with real multiplicities $2m-2$ and $2$. Indeed, substituting $F(k-m)=0$, $F'(k-m)=k$ and $\mu=-1/p$ into the FIK ansatz gives these values after rescaling the metric by $4$.`,String.raw`在 $Z$ 上，切向特征值为 $-1/2$，法向特征值为 $(k/p-1)/2$，实重数分别为 $2m-2$ 和 $2$。将 $F(k-m)=0$、$F'(k-m)=k$ 及 $\mu=-1/p$ 代入 FIK 的度量公式，并把原文度量乘以 $4$，即得此式。`,[1]],
      sectional:[String.raw`Both signs occur along $Z$. This fixed set of the fiber circle is totally geodesic with induced metric $4(k-m)g_{\rm FS}$, so its tangent planes have positive curvature, whereas the negative tangential Ricci eigenvalue forces a mixed plane of negative curvature.`,String.raw`在 $Z$ 上可见正负两种截面曲率。纤维圆周作用的不动点集 $Z$ 全测地，诱导度量为 $4(k-m)g_{\rm FS}$，故其切平面截面曲率为正，而切向 Ricci 特征值为负迫使某个切向与法向张成的平面具有负截面曲率。`,[1]],
      infinity:[String.raw`The cone has link $S^{2m-1}/\mathbb Z_k$ with the metric determined by $p$. Each complex line has cone angle $2\pi p/k$ and $|\nabla^j(g-g_C)|_{g_C}=O(r^{-2-j})$ in the asymptotic chart.`,String.raw`锥截面为 $S^{2m-1}/\mathbb Z_k$，其度量由 $p$ 决定。每条复直线的锥角为 $2\pi p/k$，渐近坐标下有 $|\nabla^j(g-g_C)|_{g_C}=O(r^{-2-j})$。`,[2]],
      volume:[String.raw`The cone density gives $\mathrm{AVR}=p^m/k$. It can exceed one, consistent with the negative tangential Ricci curvature on $Z$.`,String.raw`由锥的体积密度得 $\mathrm{AVR}=p^m/k$。此值可以大于一，这与零截面上切向 Ricci 曲率为负相容。`,[1,2]],
      spectrum:[String.raw`The Lavoyer–Thompson preprint gives $\inf\sigma(-L_f)\ge\min\{1,\tfrac12\inf_M(R+m)\}>0$ on weighted symmetric two-tensors. Bounded curvature and $R\to0$ verify their condition (E)(ii).`,String.raw`由 Lavoyer–Thompson 的预印本，加权对称二阶张量上有 $\inf\sigma(-L_f)\ge\min\{1,\tfrac12\inf_M(R+m)\}>0$。曲率有界且 $R\to0$，满足该文条件 (E)(ii)。`,[2,3]],
      stability:[String.raw`Strict linear stability holds for general symmetric two-tensors. Since $f$ is proper, the same preprint gives convergence after normalization and pullback for continuous metric perturbations of finite $L^2(e^{-f}dV)$ norm and sufficiently small $L^\infty$ norm depending on that norm and the background.`,String.raw`对一般对称二阶张量有严格线性稳定性。由于 $f$ 是固有映射，同一预印本还给出动力学结论：对加权 $L^2(e^{-f}dV)$ 范数有限且 $L^\infty$ 范数相对于该范数和背景度量充分小的连续度量扰动，流经归一化和微分同胚拉回后收敛。`,[1,3]],
      rigidity:[String.raw`For fixed $k>m$ and $p>0$, the FIK construction is unique up to isometry within the complete $U(m)$-invariant gradient Kähler expander ansatz on this bundle.`,String.raw`固定 $k>m$ 和 $p>0$，在此线丛上完备且 $U(m)$ 不变的梯度 Kähler 膨胀子构造中，FIK 解在等距意义下唯一。`,[2]],
      use:[String.raw`As time tends down to zero, the flow converges smoothly off $Z$ and in pointed Gromov–Hausdorff sense to the completed cone. At $p=1$ this smooths the flat quotient $\mathbb C^m/\mathbb Z_k$, which also has a stationary orbifold evolution.`,String.raw`当时间趋于零时，流在 $Z$ 外光滑收敛，整体在带基点 Gromov–Hausdorff 意义下趋于完备化的锥。当 $p=1$ 时，该流光滑化平坦商 $\mathbb C^m/\mathbb Z_k$，而此商也有静止的轨形演化。`,[2]]
    },
    sources:[
      {label:'Feldman, Ilmanen & Knopf · Rotationally Symmetric Shrinking and Expanding Gradient Kähler-Ricci Solitons · Eqs. (7), (8), (19), (23), (25), Lemma 4.3 and §5',url:'https://doi.org/10.4310/jdg/1090511686'},
      {label:'Feldman, Ilmanen & Knopf · Cone density after Eq. (6), Thm. 1.4 and §5, pp. 174–175, 193–195',url:'https://projecteuclid.org/journals/journal-of-differential-geometry/volume-65/issue-2/Rotationally-Symmetric-Shrinking-and-Expanding-Gradient-K%C3%A4hler-Ricci-Solitons/10.4310/jdg/1090511686.pdf#page=6'},
      {label:'Lavoyer & Thompson · Linear Stability of Steady and Expanding Kähler-Ricci Solitons · preprint, Def. 1.1, Thm. B and Cor. C',url:'https://arxiv.org/pdf/2609.21472#page=3'}
    ]
  }
]);
