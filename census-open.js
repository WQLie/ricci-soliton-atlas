(() => {
  const r=String.raw;
  const paper=(label,id,page)=>({label,url:id.startsWith('https://')?id:'https://arxiv.org/'+(page?'pdf/':'abs/')+id+(page?'#page='+page:'')});
  const FIK=paper('Feldman–Ilmanen–Knopf · Rotationally symmetric solitons · Thm. 1.5','https://doi.org/10.4310/jdg/1090511686');
  const DW=paper('Dancer–Wang · On Ricci solitons of cohomogeneity one · §3, Thm. 3.36','0802.0759',22);
  const YANG=paper('Bo Yang · A characterization of Koiso’s typed solitons · Thm. 1.1(1)','0802.0300',1);
  const FW=paper('Futaki–Wang · Sasaki–Einstein metrics and Kähler–Ricci solitons · Thm. 1.1','0910.3723',2);
  const LI=paper('Chi Li · On rotationally symmetric Kähler–Ricci solitons · Thm. 2.1, §§3–5','https://sites.math.rutgers.edu/~cl1412/papers/soliton.pdf#page=4');
  const CHTX=paper('Collins–Huang–Tong–Xu · Shrinking Kähler–Ricci solitons on toric Fano fibrations · Thm. 1.2, Lem. 2.7','2609.24884');
  const CCD=paper('Cifarelli–Conlon–Deruelle · Shrinkers on resolutions of Kähler cones · Thms. B, C','2612.15696',4);
  const WZ=paper('Feng Wang–Xiaohua Zhu · Singular and complete shrinking solitons · Thms. 1.1, 8.9, Prop. 9.3','2611.21051',46);
  const CD=paper('Conlon–Deruelle · Uniqueness of shrinking Kähler–Ricci solitons on resolutions of Kähler cones','2607.26054');
  const EZ=paper('Esparza–Zhang · Uniqueness and K-polystability · Thms. 1.2–1.3','2610.03592',2);
  const LZ=paper('Yu Li–Junsheng Zhang · Scalar curvature bounds and tangent cones · Thms. 1.1–1.2','2610.05643',2);
  const XZ=paper('Tongxin Xu–Zhenlei Zhang · Shrinkers with nonnegative Ricci curvature · Thm. 1.2','2610.28238');
  const HE=paper('Fei He · Topology of gradient Ricci shrinkers via weighted L² cohomology · Thm. 1.4','2605.04476',4);
  const NO=paper('Naff–Ozuch · Linear stability and instability of Kähler Ricci solitons · Prop. 12 and proof','2511.15885',8);
  const YU=paper('Yudowitz · Semi-continuity of the Morse index for Ricci shrinkers · Thm. 3.3, Eq. (3.4)','https://doi.org/10.1007/s12220-025-01999-1');
  const FLOW=paper('Fong–Tran · Singularity models of finite-time Kähler–Ricci flows · Thm. C1','2609.03332');
  const mixed=[
    'The Ricci tensor is indefinite somewhere. A nonnegative Ricci tensor would force a Gaussian factor times a compact shrinker, incompatible with this nonflat example of Euclidean volume growth.',
    'Ricci 张量在某处不定。若 Ricci 非负，分裂定理将给出高斯因子与紧致收缩子的乘积，这与本例非平坦且具有欧氏阶体积增长矛盾。'];
  const both=[
    'At a point with Ricci eigenvalues of both signs, there are real two-planes of positive and of negative sectional curvature.',
    '在 Ricci 特征值有正有负的点，存在截面曲率为正和为负的实二维平面。'];
  const rigidity=[
    'At fixed scale the Kähler shrinker on this complex manifold is unique up to biholomorphism. This does not decide the infinitesimal deformation problem for general Riemannian metrics.',
    '固定尺度与复结构后，Kähler 收缩子在双全纯变换意义下唯一。一般黎曼度量的无穷小变形问题仍须另行分析。'];
  function add(d){
    d.compact=false;
    d.kahler=true;
    if(!d.fields.rigidity)d.fields.rigidity=[...rigidity,[d.sources.push(EZ)]];
    window.CENSUS.push(d);
  }
  // The index estimates below are deductions for the reduced weighted operator.
  // He identifies the full degree-two kernel with de Rham cohomology.
  // All bases used here have H_2 generated over R by compact complex curves.
  function ac(d,b){
    d.end='cone';
    d.ric='mixed';
    const f=d.fields;
    if(!f.ricci)f.ricci=[...mixed,[1,d.sources.push(XZ)]];
    if(!f.sectional)f.sectional=[...both,f.ricci[2]];
    if(!f.infinity)f.infinity=[
      r`The metric approaches a smooth cone off its vertex, with $|\mathrm{Rm}|=O(\rho^{-2})$ for distance $\rho$ from a fixed point.`,
      r`在锥顶以外渐近于光滑度量锥。以到固定点的距离 $\rho$ 计，全曲率满足 $|\mathrm{Rm}|=O(\rho^{-2})$。`,[1]];
    if(!f.scalar)f.scalar=[
      r`The conical decay gives $R=O(\rho^{-2})$ and $\inf R=0$.`,
      r`由渐近锥端的曲率衰减得 $R=O(\rho^{-2})$，且 $\inf R=0$。`,f.infinity[2]];
    if(!f.volume)f.volume=[
      r`In real dimension $2m$, the asymptotic volume ratio is $\operatorname{Vol}(Y)/\operatorname{Vol}(S^{2m-1})>0$, where $Y$ is the link with its limiting metric.`,
      r`实维数为 $2m$ 时，渐近体积比为 $\operatorname{Vol}(Y)/\operatorname{Vol}(S^{2m-1})>0$，其中 $Y$ 带有极限锥的截面度量。`,f.infinity[2]];
    const yu=d.sources.push(YU);
    f.spectrum=[
      r`Bounded curvature gives discrete weighted spectrum with finite multiplicities. In the convention $L_f=\Delta_f+2\mathrm{Rm}$ the eigenvalues tend to $-\infty$.`,
      r`曲率有界，故加权谱离散，各特征值的重数有限。按 $L_f=\Delta_f+2\mathrm{Rm}$ 的约定，特征值趋于 $-\infty$。`,[yu]];
    f.nullity=[
      r`$\operatorname{nullity}<\infty$ by discreteness. This bound alone does not imply vanishing.`,
      r`由谱离散性可知 $\operatorname{nullity}<\infty$，无法仅凭此界断言核为零。`,[yu]];
    if(b){
      const he=d.sources.push(HE),no=d.sources.push(NO);
      const unstable=b==='2'||b==='s';
      if(unstable)d.mode='unstable';
      const rel=b==='s'?'b_2(X)\\ge s\\ge2':b==='B'?'b_2(X)=b_2(B)':'b_2(X)='+b;
      f.stability=[
        r`Here $`+rel+r`$. By weighted Hodge theory the weighted harmonic two-forms represent $H^2(X;\mathbb R)$. The weighted Laplacian preserves type since $\nabla f$ is real holomorphic. Only the $(1,1)$ part pairs with the compact complex curves spanning $H_2(X;\mathbb R)$.`,
        r`这里 $`+rel+r`$。由加权 Hodge 定理，加权调和二形式代表 $H^2(X;\mathbb R)$。因 $\nabla f$ 实全纯，加权 Laplace 算子保持型别，而生成 $H_2(X;\mathbb R)$ 的紧复曲线只能检测 $(1,1)$ 分量。`,[1,he,no]];
      const lower=b==='s'?r`\ge b_2(X)-1\ge s-1`:b==='2'?r`\ge1`:r`\ge b_2(B)-1`;
      f.index=b==='1'?[
        r`The sole weighted harmonic $(1,1)$ direction is the Ricci form. Removing scale leaves no direction from this test. The full index is finite but this argument does not compute it.`,
        r`加权调和 $(1,1)$ 形式只有 Ricci 形式这一个方向，剔除尺度后此判据不再提供方向。总指标有限，此论证未确定其值。`,[he,no,yu]]:[
        r`The weighted criterion gives $\operatorname{ind}`+lower+r`$. Each weighted harmonic $(1,1)$ form perpendicular to the Ricci form gives a divergence-free $L_f$ mode of eigenvalue $1$. Bounded curvature gives the required weighted $H^1$ estimate by the Weitzenböck formula with cutoffs.`,
        r`由上述判据推出 $\operatorname{ind}`+lower+r`$。每个与 Ricci 形式正交的加权调和 $(1,1)$ 形式给出一个加权无散的 $L_f$ 特征张量，特征值为 $1$。曲率有界时，对 Weitzenböck 公式使用截断函数即得所需的加权 $H^1$ 估计。`,[he,no]];
    }
    add(d);
  }

  // The radial coordinate on the punctured cover is t = log |z|².
  function fik(k){
    const fixed=!!k, one=k===1;
    const sample=one?['0.78373419','1.43253163','0.25965915','0.56086262']:['0.53930844','0.84276622','0.39844498','0.45634593'];
    const num=(x,i)=>fixed?r` $\displaystyle `+x+r`\simeq `+sample[i]+'$.':'';
    const sources=[FIK,DW];
    const fields={
      scalar:[
        r`The radial ODE gives $R=m-2m\mu+\mu\phi-2\mu^2F$. It decreases from $R_{\max}=m-2k\mu$ on the zero section to zero at infinity.`+num('R_{\\max}',1),
        r`由径向方程得 $R=m-2m\mu+\mu\phi-2\mu^2F$。标量曲率从零截面上的最大值 $m-2k\mu$ 单调递减至无穷远处的零。`+num('R_{\\max}',1),[1]],
      ricci:[
        r`The complex radial and horizontal eigenvalues are $\tfrac12-\mu F'$ and $\tfrac12-\mu F/\phi$, of real multiplicities $2$ and $2m-2$. For $p=1/(2\mu)$ the finite expansion $F=p\phi-(1-p)\sum_{j=1}^m\frac{m!\,\phi^{1-j}}{(m-j)!\mu^j}$ gives $F'>p>F/\phi$.`,
        r`复径向与水平方向的特征值依次为 $\tfrac12-\mu F'$ 和 $\tfrac12-\mu F/\phi$，实重数为 $2$ 与 $2m-2$。置 $p=1/(2\mu)$，由有限展开 $F=p\phi-(1-p)\sum_{j=1}^m\frac{m!\,\phi^{1-j}}{(m-j)!\mu^j}$ 得 $F'>p>F/\phi$。`,[1]],
      sectional:[
        'The Ricci tensor is indefinite at every point, so both signs of sectional curvature occur at every point.',
        '每点的 Ricci 张量都不定，因而每点都存在截面曲率为正和为负的平面。',[1]],
      infinity:[
        r`The link is $S^{2m-1}/\mathbb Z_k$. Relative to the round Hopf metric, the limiting vertical and horizontal metric coefficients are $p^2$ and $p$ respectively.`,
        r`渐近锥截面为 $S^{2m-1}/\mathbb Z_k$。相对单位圆球的 Hopf 度量，沿圆纤维与水平方向的度量系数分别为 $p^2$ 和 $p$。`,[1]],
      volume:[
        r`The link volume gives $\operatorname{AVR}=p^m/k$. In the radial variable the volume of $\{\phi\le x\}$ is $(2\pi)^m(x^m-b^m)/(k\,m!)$.`+num('\\operatorname{AVR}',2),
        r`锥截面体积给出 $\operatorname{AVR}=p^m/k$。径向子水平集 $\{\phi\le x\}$ 的体积为 $(2\pi)^m(x^m-b^m)/(k\,m!)$。`+num('\\operatorname{AVR}',2),[1]],
      entropy:[
        r`With $R+|\nabla f_0|^2=f_0$ one gets $f_0=\mu\phi+m-2m\mu$. Integrating the radial measure gives $e^\nu=\frac{e^{2k\mu-m}}{k(2\mu)^m}\sum_{j=0}^{m-1}(\mu b)^j/j!$.`+num('e^\\nu',3),
        r`取 $R+|\nabla f_0|^2=f_0$，则 $f_0=\mu\phi+m-2m\mu$。对径向体积元积分得 $e^\nu=\frac{e^{2k\mu-m}}{k(2\mu)^m}\sum_{j=0}^{m-1}(\mu b)^j/j!$。`+num('e^\\nu',3),[1]]
    };
    if(fixed)sources.push(CCD);
    if(!fixed||one)fields.use=[
      r`For $k=1$, the model occurs at the exceptional divisor under $U(m)$-invariant Kähler–Ricci flow on the one-point blowup of $\mathbb P^m$ when the limiting total volume is positive.`,
      r`当 $k=1$ 时，在 $\mathbb P^m$ 一点爆破上考虑 $U(m)$ 不变的 Kähler–Ricci 流。若奇异时刻总体积极限为正，例外除子上的爆破极限即此模型。`,[sources.push(paper('Guo–Song · On the Feldman–Ilmanen–Knopf conjecture · Thm. 1.2','1505.04869',3))]];
    else fields.use=[
      r`This is the second line bundle over $\mathbb P^2$ in the classification of asymptotically conical Kähler shrinkers of complex dimension three. Its link is $\mathbb{RP}^5$.`,
      r`这是复三维渐近锥形 Kähler 收缩子分类中 $\mathbb P^2$ 上的第二种线丛。其锥截面为 $\mathbb{RP}^5$。`,[1,3]];
    ac({
      slug:fixed?'fik-p2-'+k:'fik-higher',
      name:fixed?(one?['FIK · blowup of the origin in ℂ³','FIK · 三维复空间原点爆破']:['FIK · degree −2 over ℙ²','FIK · 射影平面上的负二次线丛']):['Feldman–Ilmanen–Knopf · higher dimensions','Feldman–Ilmanen–Knopf · 高维族'],
      space:fixed?(one?r`\operatorname{Bl}_0\mathbb C^3=\operatorname{Tot}\mathcal O_{\mathbb P^2}(-1)`:r`\operatorname{Tot}\mathcal O_{\mathbb P^2}(-2)`):r`\operatorname{Tot}\mathcal O_{\mathbb P^{m-1}}(-k)`,
      dim:fixed?'6':'2m, m ≥ 4',fits:fixed?'6':'8+even',symmetry:fixed?(one?'U(3)':'U(3)/ℤ₂'):'U(m)/ℤₖ',
      authors:'Feldman–Ilmanen–Knopf',year:'2003',keywords:'FIK blowdown Calabi line bundle lens space 缩闭 例外除子',
      summary:fixed?[
        r`Here $m=3$ and $k=`+k+r`$. The zero section is totally geodesic. Its projective lines have area $4\pi(m-k)$.`,
        r`本例 $m=3$，$k=`+k+r`$。零截面全测地，其中射影直线面积为 $4\pi(m-k)$。`]:[
        r`Each integer $1\le k<m$ gives a smooth complete shrinker. The case $k=1$ blows down to $\mathbb C^m$ and the other cases to cyclic quotients. The lower-dimensional cases have separate entries.`,
        r`每个整数 $1\le k<m$ 给出完备光滑的收缩子。$k=1$ 时吹降到 $\mathbb C^m$，其余情形吹降到循环群商。低维情形另列。`],
      metric:[
        r`On the punctured cover take $t=\log|z|^2$, $\omega=i\partial\bar\partial u(t)$, $\phi=u'(t)$ and $F(\phi)=d\phi/dt$. Put $b=2(m-k)$ and $f=\mu\phi+\mathrm{const}$. The unique $\mu>1/2$ solves $\int_b^\infty(m-x/2)x^{m-1}e^{-\mu x}dx=0$.`+num('\\mu',0),
        r`在去原点的覆盖上取 $t=\log|z|^2$，$\omega=i\partial\bar\partial u(t)$，$\phi=u'(t)$，$F(\phi)=d\phi/dt$。令 $b=2(m-k)$，$f=\mu\phi+\mathrm{const}$。由 $\int_b^\infty(m-x/2)x^{m-1}e^{-\mu x}dx=0$ 唯一确定 $\mu>1/2$。`+num('\\mu',0)],
      formula:r`F'+\left(\frac{m-1}{\phi}-\mu\right)F=m-\frac{\phi}{2},\qquad F(b)=0,\quad F'(b)=k`,
      fields,sources
    },'1');
  }
  fik(1);
  fik(2);
  fik(0);

  // In bundle coordinates t=log|v|² the primitive fibre circle has period 2π.
  // The polynomial P omits the constant factor from the volume of the base.
  function bundle(d,b,P,sample){
    const fields=d.fields||{};
    d.fields=fields;
    d.metric=[
      r`Use $t=\log\|v\|^2$, $\omega=\omega_Z+i\partial\bar\partial u(t)$, $x=u'(t)$ and $F=dx/dt$, with $\omega_Z$ pulled back from the zero section. For fibre rank $r$ and $f=\mu x+\mathrm{const}$ the complete solution has $\int_0^\infty(r-x/2)P(x)e^{-\mu x}dx=0$.`,
      r`取 $t=\log\|v\|^2$，$\omega=\omega_Z+i\partial\bar\partial u(t)$，$x=u'(t)$，$F=dx/dt$，其中 $\omega_Z$ 由零截面拉回。设纤维秩为 $r$，势函数为 $f=\mu x+\mathrm{const}$。完备性要求 $\int_0^\infty(r-x/2)P(x)e^{-\mu x}dx=0$。`];
    d.formula=r`\begin{gathered}P(x)=`+P+r`\\ F'+(P'/P-\mu)F=r-x/2,\quad F(0)=0,\quad F'(0)=1\end{gathered}`;
    const nums=sample?r` $\mu\simeq `+sample[0]+r`,\quad R_Z\simeq `+sample[1]+'$.':'';
    fields.scalar=[
      r`In complex dimension $m$, $R=m-2r\mu+\mu x-2\mu^2 F$. On the zero section $R_Z=m-2r\mu$.`+nums,
      r`记复维数为 $m$，则 $R=m-2r\mu+\mu x-2\mu^2 F$。零截面上 $R_Z=m-2r\mu$。`+nums,[1]];
    fields.ricci=[
      r`At the zero section the tangential eigenvalue is $1/2$ and the normal eigenvalue is $1/2-\mu<0$. In the moment equation the increasing factor $P(x)/x^{r-1}$ forces $\mu>1/2$.`,
      r`零截面上切向特征值为 $1/2$，法向特征值为 $1/2-\mu<0$。矩条件中的因子 $P(x)/x^{r-1}$ 严格递增，故 $\mu>1/2$。`,[1]];
    if(sample){
      fields.volume=[
        r`With $p=1/(2\mu)$ the cone link gives $\operatorname{AVR}=`+sample[2]+r`\simeq `+sample[3]+'$.',
        r`置 $p=1/(2\mu)$，由锥截面体积得 $\operatorname{AVR}=`+sample[2]+r`\simeq `+sample[3]+'$。',[1]];
      fields.entropy=[
        r`Integrating $(4\pi)^{-m}e^{-f_0}$ with $f_0=\mu x+m-2r\mu$ and the radial measure proportional to $P(x)\,dx$ gives $e^\nu\simeq `+sample[4]+'$.',
        r`取 $f_0=\mu x+m-2r\mu$，径向体积元正比于 $P(x)\,dx$。对 $(4\pi)^{-m}e^{-f_0}$ 积分得 $e^\nu\simeq `+sample[4]+'$。',[1]];
    }
    if(!fields.use)fields.use=[
      r`For the compactified bundle flows of Fong–Tran, a zero-section contraction at positive limiting total volume yields the shrinker on the contracting factors. Uncontracted base directions contribute a flat complex factor.`,
      r`在 Fong–Tran 研究的丛紧化上的流中，若总体积极限为正且零截面发生收缩，爆破模型由收缩因子上的此类收缩子与未收缩底方向给出的平坦复空间相乘得到。`,[d.sources.push(FLOW)]];
    ac(d,b);
  }
  bundle({
    slug:'dw-conifold',name:['Dancer–Wang · the quadric cone resolution','Dancer–Wang · 二次锥的解消'],
    space:r`\operatorname{Tot}\mathcal O_{\mathbb P^1\times\mathbb P^1}(-1,-1)`,
    dim:'6',fits:'6',symmetry:'SU(2) × SU(2) × U(1)',authors:'Dancer–Wang',year:'2008 / 2011',keywords:'conifold node quadric Segre Yang 双直纹 常二重点',
    summary:[
      r`The Segre embedding identifies this space with the blowup of the ordinary double point $z_1z_2=z_3z_4$ at its vertex. Each ruling of the exceptional quadric has area $4\pi$.`,
      r`通过 Segre 嵌入，可将此空间看作普通二重点 $z_1z_2=z_3z_4$ 在锥顶的爆破。例外二次曲面上两族直线的面积均为 $4\pi$。`],
    fields:{use:[
      'Among asymptotically conical Kähler shrinkers in complex dimension three, this is the case with a smooth exceptional quadric. The two rulings detect the two independent degree-two classes.',
      '在复三维渐近锥形 Kähler 收缩子分类中，这是例外除子为光滑二次曲面的情形。两族直线分别检测两个独立的二阶上同调类。',[1,2]]},
    sources:[DW,CCD,YANG]
  },'2',r`(2+x)^2`,['0.92273305','1.15453391','2p^3','0.31820851','0.45620167']);

  bundle({
    slug:'dw-flag-threefold',name:['Dancer–Wang · the full flag in ℂ³','Dancer–Wang · 三维复空间的全旗流形'],
    space:r`\operatorname{Tot}K_B^{1/2},\qquad B=\mathrm{Fl}(1,2;3)`,
    dim:'8',fits:'8',symmetry:'SU(3) × U(1)',authors:'Dancer–Wang',year:'2008 / 2011',keywords:'SU(3)/T² incidence flag Fano index 2 旗流形 典范丛平方根',
    summary:[
      r`The incidence divisor $B\subset\mathbb P^2\times(\mathbb P^2)^*$ has bidegree $(1,1)$. Adjunction gives $K_B=\mathcal O_B(-2,-2)$, so the line bundle is $\mathcal O_B(-1,-1)$.`,
      r`关联簇 $B\subset\mathbb P^2\times(\mathbb P^2)^*$ 是双次数 $(1,1)$ 的除子。由伴随公式 $K_B=\mathcal O_B(-2,-2)$，故所用线丛为 $\mathcal O_B(-1,-1)$。`],
    fields:{use:[
      r`The two projections give independent fibre curves of area $4\pi$. Writing $H=H_1+H_2$ for the sum of the two hyperplane classes gives $\int_B H^3=6$, the factor entering the volume calculation.`,
      r`两个投影的纤维给出两条独立的曲线，面积均为 $4\pi$。令 $H=H_1+H_2$ 为两个超平面类之和，体积计算中用到的交数为 $\int_B H^3=6$。`,[1,2]]},
    sources:[DW,FW,YANG]
  },'2',r`(2+x)^3`,['1.14471424','1.71057151','6p^4','0.21839512','0.31227482']);

  bundle({
    slug:'ke-quadric-lines',name:['Negative lines over smooth quadrics','光滑二次超曲面上的负线丛'],
    space:r`\operatorname{Tot}\mathcal O_{Q^n}(-d),\quad Q^n\subset\mathbb P^{n+1}`,
    dim:'2n + 2, n ≥ 3',fits:'8+even',symmetry:'SO(n+2) × U(1)',authors:'Dancer–Wang · Futaki–Wang',year:'2008 / 2009',keywords:'quadrics Calabi Fano index 二次型 超曲面',
    summary:[
      r`A smooth quadric of complex dimension $n\ge3$ has Fano index $n$. The complete shrinking range is $1\le d<n$. In particular $Q^3$ gives two degrees, $1$ and $2$.`,
      r`复维数 $n\ge3$ 的光滑二次超曲面的 Fano 指数为 $n$，完备收缩子的次数范围为 $1\le d<n$。特别地，$Q^3$ 上有 $1$ 和 $2$ 两种次数。`],
    fields:{volume:[
      r`Since $\int_{Q^n}H^n=2$, integration of the radial measure gives $\operatorname{AVR}=2d^n/(2\mu)^{n+1}$. For $Q^3$ this is approximately $0.16746526$ for $d=1$ and $0.26974166$ for $d=2$.`,
      r`由 $\int_{Q^n}H^n=2$，对径向体积元积分得 $\operatorname{AVR}=2d^n/(2\mu)^{n+1}$。在 $Q^3$ 上，$d=1,2$ 时分别约为 $0.16746526$ 与 $0.26974166$。`,[1]]},
    sources:[DW,FW]
  },'1',r`(2(n-d)+dx)^n`);

  bundle({
    slug:'ke-root-lines',name:['Canonical roots over a Kähler–Einstein base','Kähler–Einstein 底上的典范丛根'],
    space:r`\operatorname{Tot}(L^d\to B),\quad L^{i_B}=K_B`,
    dim:'2n + 2, n ≥ 3',fits:'8+even',symmetry:'U(1)',authors:'Dancer–Wang · Futaki–Wang · Chi Li',year:'2008–2011',keywords:'regular Sasaki Einstein smooth extension Calabi 根线丛 正则',
    summary:[
      r`Take a compact positive Kähler–Einstein $n$-fold of index $i_B$ and $1\le d<i_B$. Examples over projective spaces, quadrics and the three-dimensional full flag are also listed individually. The low-dimensional bases are covered separately.`,
      r`取 Fano 指数为 $i_B$ 的紧致正 Kähler–Einstein 复 $n$ 维底，要求 $1\le d<i_B$。射影空间、二次超曲面与复三维全旗流形的特例另有专条。低维底已分别列出。`],
    fields:{use:[
      'The regular Sasaki–Einstein case in Futaki–Wang gives smooth extension across the zero section. Their construction on the punctured bundle alone does not ensure a complete shrinking metric on the total space.',
      'Futaki–Wang 在正则 Sasaki–Einstein 情形证明收缩解可光滑延拓过零截面。仅在去掉零截面的线丛上构造解并不能保证总空间上的完备性。',[2]]},
    sources:[DW,FW,LI]
  },'B',r`(2(i_B-d)+dx)^n`);

  bundle({
    slug:'li-p2-rank-two',name:['Two tautological summands over ℙ²','射影平面上两份负一次线丛的直和'],
    space:r`\operatorname{Tot}\big(\mathcal O_{\mathbb P^2}(-1)^{\oplus 2}\big)`,
    dim:'8',fits:'8',symmetry:'U(3) × U(2)',authors:'Dancer–Wang · Chi Li',year:'2008 / 2010',keywords:'rank two vector bundles determinantal Segre 矩阵 行列式',
    summary:[
      r`This is a rank-two bundle with zero section of complex codimension two. A point consists of a line in $\mathbb C^3$ and two vectors on it. Forgetting the line resolves the cone of $3\times2$ matrices of rank at most one.`,
      r`这里零截面的复余维为二。丛中一点由 $\mathbb C^3$ 内一条直线及其上的两个向量组成。忘掉直线即得秩至多为一的 $3\times2$ 矩阵锥的解消。`],
    sources:[DW,LI]
  },'1',r`x(2+x)^2`,['0.80644393','0.77422427','3p^4','0.44330697','0.51278327']);

  bundle({
    slug:'li-equal-sums',name:['Equal summands over a Kähler–Einstein base','Kähler–Einstein 底上的等次直和'],
    space:r`\operatorname{Tot}\big((L^d)^{\oplus r}\to B\big),\quad L^{i_B}=K_B`,
    dim:'2(n + r), n ≥ 3, r ≥ 2',fits:'10+even',symmetry:'U(r)',authors:'Dancer–Wang · Chi Li',year:'2008 / 2010',keywords:'Chi Li vector bundle Calabi equal summands 等次向量丛',
    summary:[
      r`For a positive Kähler–Einstein $n$-fold of index $i_B$, take $r\ge2$, $d\ge1$, $rd<i_B$. The base $\mathbb P^3$ gives $(r,d)=(2,1),(3,1)$. The minimal case over $\mathbb P^2$ is listed separately.`,
      r`在 Fano 指数为 $i_B$ 的正 Kähler–Einstein 复 $n$ 维底上，取 $r\ge2$、$d\ge1$、$rd<i_B$。例如 $\mathbb P^3$ 给出 $(r,d)=(2,1),(3,1)$。最低维的 $\mathbb P^2$ 情形另列。`],
    fields:{volume:[
      r`Put $A=c_1(L^*)$. The radial volume integral gives $\operatorname{AVR}=\binom{n+r-1}{n}d^n\!\int_B A^n/(2\mu)^{n+r}$.`,
      r`令 $A=c_1(L^*)$。由径向体积积分得到 $\operatorname{AVR}=\binom{n+r-1}{n}d^n\!\int_B A^n/(2\mu)^{n+r}$。`,[1,2]]},
    sources:[DW,LI]
  },'B',r`x^{r-1}(2(i_B-rd)+dx)^n`);

  for(const line of [true,false]){
    bundle({
      slug:line?'dw-product-line':'dw-product-vectors',
      name:line?['Dancer–Wang · lines over products','Dancer–Wang · 乘积底上的线丛']:['Dancer–Wang · higher rank over products','Dancer–Wang · 乘积底上的高秩丛'],
      space:line?r`\operatorname{Tot}\big(L\to\prod_{i=1}^s B_i\big)`:r`\operatorname{Tot}\big(L^{\oplus r}\to\prod_{i=1}^s B_i\big)`,
      dim:line?'2m, m ≥ 4':'2m, m ≥ 6',fits:line?'8+even':'12+even',symmetry:line?'U(1)':'U(r)',authors:'Dancer–Wang',year:'2008 / 2011',keywords:'Dancer Wang product base cohomogeneity one Calabi 正 KE 底 乘积',
      summary:[
        r`Take $s\ge2$ positive Kähler–Einstein factors of dimensions $n_i$ with $c_1(B_i)=p_i a_i$ primitive up to the index. Set $c_1(L)=-\sum k_i a_i$, $0<rk_i<p_i$ and $m=r+\sum n_i$. `+(line?r`Here $r=1$, for instance $\mathcal O(-1,-2)$ over $\mathbb P^1\times\mathbb P^2$. The threefold case is listed separately.`:r`Here $r\ge2$, for instance two copies of $\mathcal O(-1,-1)$ over $\mathbb P^2\times\mathbb P^2$.`),
        r`取 $s\ge2$ 个复维数为 $n_i$ 的正 Kähler–Einstein 因子，写 $c_1(B_i)=p_i a_i$，其中 $a_i$ 本原。令 $c_1(L)=-\sum k_i a_i$，$0<rk_i<p_i$，$m=r+\sum n_i$。`+(line?r`此处 $r=1$，例如 $\mathbb P^1\times\mathbb P^2$ 上的 $\mathcal O(-1,-2)$。复三维情形另列。`:r`此处 $r\ge2$，例如 $\mathbb P^2\times\mathbb P^2$ 上两份 $\mathcal O(-1,-1)$ 的直和。`)],
      fields:{volume:[
        r`Let $A_i=\int_{B_i}a_i^{n_i}$. The radial integral gives $\operatorname{AVR}=\frac{(m-1)!}{(r-1)!(2\mu)^m}\prod_i\frac{k_i^{n_i}A_i}{n_i!}$.`,
        r`记 $A_i=\int_{B_i}a_i^{n_i}$。径向积分给出 $\operatorname{AVR}=\frac{(m-1)!}{(r-1)!(2\mu)^m}\prod_i\frac{k_i^{n_i}A_i}{n_i!}$。`,[1]]},
      sources:line?[DW,YANG]:[DW]
    },'s',r`x^{r-1}\prod_i\big(2(p_i-rk_i)+k_i x\big)^{n_i}`);
  }

  ac({
    slug:'yang-flag-line',name:['Bo Yang · constant curvature eigenvalues','Bo Yang · 曲率特征值恒定的线丛'],
    space:r`\operatorname{Tot}(L\to B)`,
    dim:'2m, m ≥ 3',fits:'6+even',symmetry:'U(1)',authors:'Bo Yang',year:'2008',keywords:'Yang Bo flag Koiso Hermitian curvature 旗流形 曲率谱',
    summary:[
      r`Normalize the compact Kähler–Einstein base by $\operatorname{Ric}(\omega_B)=\omega_B$. The curvature form of $L$ must have constant eigenvalues $\lambda_j$ in $(-1,0)$ relative to $\omega_B$. This includes the lines above and allows unequal eigenvalues.`,
      r`紧致 Kähler–Einstein 底归一化为 $\operatorname{Ric}(\omega_B)=\omega_B$。要求 $L$ 的曲率形式相对 $\omega_B$ 的特征值 $\lambda_j$ 均为常数且属于 $(-1,0)$。该判据包括前述线丛，也允许特征值不同。`],
    metric:[
      r`For an example take $B=\mathrm{Fl}(1,2;4)$ with the two Plücker classes $H_1,H_2$. Then $c_1(B)=2H_1+3H_2$. For $L=\mathcal O_B(-1,-2)$ both $L^*$ and $K_B^{-1}\otimes L$ are positive. Invariant metrics make the spectrum constant.`,
      r`例如取 $B=\mathrm{Fl}(1,2;4)$，用 $H_1,H_2$ 表示两个 Plücker 类。由 $c_1(B)=2H_1+3H_2$，取 $L=\mathcal O_B(-1,-2)$ 后 $L^*$ 和 $K_B^{-1}\otimes L$ 都为正。不变度量使曲率谱恒定。`],
    formula:r`-1<\lambda_j<0,\qquad \frac{[\omega|_B]}{4\pi}=c_1(B)+c_1(L)`,
    fields:{
      infinity:[
        'Negativity contracts the zero section to the vertex of the cone defined by the dual polarization. The complete shrinker is asymptotically conical, with quadratic curvature decay.',
        '由负性可将零截面收缩到对偶极化所定义的锥顶。完备收缩子渐近锥形，曲率二次衰减。',[1,2]],
      use:[
        r`The flag application has real dimension $12$ and $b_2=2$. The two primitive curve classes both have area $4\pi$. The index estimate below gives at least one unstable direction on this example.`,
        r`此旗流形上的具体例子实维为 $12$，$b_2=2$，两类本原曲线的面积均为 $4\pi$。下述指标估计给出至少一个不稳定方向。`,[1,2]]},
    sources:[YANG,CD]
  },'B');

  const CIF=paper('Cifarelli · Explicit complete metrics on direct sum bundles · Thm. A(ii), Lem. 4.10','2410.23645',38);
  ac({
    slug:'cifarelli-unequal',name:['Cifarelli · unequal line summands','Cifarelli · 不等次线丛的直和'],
    space:r`\operatorname{Tot}(L^{d_1}\oplus L^{d_2}\to B),\quad L^{i_B}=K_B`,
    dim:'2n + 4, n ≥ 3',fits:'10+even',symmetry:'T²',authors:'Charles Cifarelli',year:'2024',keywords:'unequal powers Hamiltonian 2-form 二次型 哈密顿二形式 非等次 向量丛',
    summary:[
      r`Over a positive Kähler–Einstein $n$-fold take $d_1>d_2>0$ and $d_1+d_2<i_B$. Each summand occurs once. For example, over $\mathbb P^3$ the only unequal pair is $(2,1)$.`,
      r`取正 Kähler–Einstein 复 $n$ 维底，要求 $d_1>d_2>0$ 且 $d_1+d_2<i_B$。两个直和项的重数各为一。例如在 $\mathbb P^3$ 上，唯一的不等次组合是 $(2,1)$。`],
    metric:[
      r`The Hamiltonian two-form ansatz separates variables on two intervals. In the paper’s coordinates $0<\alpha_1<\alpha_2$, $q(t)=-i_B+q_1 t-t^2$. The displayed relations are part of the smoothness and completeness conditions of Lemma 4.10.`,
      r`利用 Hamilton 二形式，在两个区间上分离变量。按原文坐标取 $0<\alpha_1<\alpha_2$，$q(t)=-i_B+q_1 t-t^2$。下式为引理 4.10 的光滑性与完备性条件的一部分。`],
    formula:r`\alpha_1\alpha_2=i_B-d_1-d_2,\qquad \int_{\alpha_1}^{\alpha_2} t^n q(t)e^{at}\,dt=0`,
    fields:{use:[
      r`On the zero section $[\omega]/(4\pi)=(i_B-d_1-d_2)c_1(L^*)$. The example over $\mathbb P^3$ has line area $4\pi$. The arbitrary-rank conjecture in the same paper is stronger than this theorem.`,
      r`在零截面上 $[\omega]/(4\pi)=(i_B-d_1-d_2)c_1(L^*)$。在 $\mathbb P^3$ 的例子中，射影直线面积为 $4\pi$。同文关于任意秩的猜想比此定理更强。`,[1,2]]},
    sources:[CIF,paper('Cifarelli · Theorem A and Conjecture 1.8','2410.23645',3)]
  },'B');

  ac({
    slug:'ccd-cubic',name:['Cifarelli–Conlon–Deruelle · the A₂ threefold','Cifarelli–Conlon–Deruelle · A₂ 三维奇点的解消'],
    space:r`\operatorname{Bl}_0\{z_1^2+z_2^2+z_3^2+w^3=0\}\subset\operatorname{Bl}_0\mathbb C^4`,
    dim:'6',fits:'6',symmetry:'SO(3) × U(1)',authors:'Cifarelli–Conlon–Deruelle',year:'2026',status:'preprint',keywords:'CCD A2 non-toric singular quadric Ding 非环面 二次锥',
    summary:[
      r`The ordinary blowup is smooth even though its exceptional divisor $E$ is a singular quadric cone. In the $w$-chart, $z_i=w u_i$ reduces the strict transform to $w=-\sum u_i^2$.`,
      r`普通爆破得到光滑流形，但例外除子 $E$ 是奇异二次锥。在 $w$ 坐标片内，令 $z_i=w u_i$，严格变换的方程即 $w=-\sum u_i^2$。`],
    metric:[
      r`Existence follows from properness of the modified Ding functional. The circle acts with weights $(3,3,3,2)$ and $\mathrm{SO}(3)$ rotates the first three coordinates. The weights specify the action, without fixing the soliton speed.`,
      r`存在性来自修正 Ding 泛函的适当性。圆作用的权为 $(3,3,3,2)$，$\mathrm{SO}(3)$ 旋转前三个坐标。权只刻画作用，未指定孤立子向量场的速度。`],
    formula:r`e^{i\theta}\cdot(z,w)=(e^{3i\theta}z,e^{2i\theta}w),\quad -K_X=-E`,
    fields:{
      volume:[
        'Euclidean volume growth. By adjunction the discrepancy is one. Each ruling line of the exceptional cone therefore has area $4\\pi$ in the atlas normalization.',
        '体积呈欧氏阶增长。由伴随公式得差异系数为一，故按本站归一化，例外锥上的每条母线面积为 $4\\pi$。',[1]],
      use:[
        'This is the non-toric member in the six-case classification of asymptotically conical Kähler shrinkers of complex dimension three, counting the Gaussian. The classification assumes a smooth link.',
        '在复三维渐近锥形 Kähler 收缩子的六例分类中，这是非环面的例子。该分类计入高斯收缩子，并要求锥截面光滑。',[1]]},
    sources:[CCD]
  },'1');

  const toricMetric=[
    r`Use the anticanonical moment polyhedron $P$ with primitive inward normals and support constants $1$. The weighted barycenter selects the vector $\xi$ positive on all nonzero recession directions. The displayed coordinates use this algebraic normalization.`,
    r`取本原内法向量、支撑常数为 $1$ 的反典范矩多面体 $P$。加权重心条件确定向量 $\xi$，它在所有非零衰退方向上为正。下式使用这一代数归一化。`];
  const toricMoment=r`\int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`;
  const toricAuthors='Collins–Huang–Tong–Xu';
  const toricCommon={authors:toricAuthors,year:'2026',status:'preprint',metric:toricMetric,formula:toricMoment};
  function toricAC(d,b){
    d.fields.infinity=[
      'The contraction is an isomorphism away from the cone vertex. The smooth-link resolution theorem gives a smooth conical end and quadratic curvature decay.',
      '收缩映射在锥顶以外为同构。由光滑截面 Kähler 锥的解消定理，度量具有光滑渐近锥端，曲率二次衰减。',[1,2]];
    ac({...toricCommon,...d},b);
  }
  toricAC({
    slug:'chtx-double-blowup-three',name:['Two blowups of ℂ³ · a line in the exceptional plane','三维复空间二次爆破 · 例外平面内的直线'],
    space:r`\operatorname{Bl}_{\ell}(\operatorname{Bl}_0\mathbb C^3),\quad\ell\subset\mathbb P^2`,
    dim:'6',fits:'6',symmetry:'T³',keywords:'CHTX iterated toric blowup two exceptional divisors 双重爆破 直线',
    summary:[
      r`First blow up the origin. Then blow up a projective line in the exceptional plane. The new exceptional divisor is the Hirzebruch surface $\mathbb F_2$, since the normal bundle of the line splits as $\mathcal O(1)\oplus\mathcal O(-1)$.`,
      r`先爆破原点，再沿例外平面中的一条射影直线爆破。直线的法丛分裂为 $\mathcal O(1)\oplus\mathcal O(-1)$，故新例外除子是 Hirzebruch 曲面 $\mathbb F_2$。`],
    formula:r`-K_X=-2\pi^*E_0-E_1,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,
    fields:{use:[
      r`Write $\pi$ for the second blowup, $E_0$ for the first exceptional plane and $E_1$ for the new divisor. A line in the strict transform of $E_0$ and a fibre of $E_1$ span $H_2$ and both have area $4\pi$.`,
      r`记第二次爆破为 $\pi$，首次例外平面为 $E_0$，新例外除子为 $E_1$。$E_0$ 严格变换中的直线及 $E_1$ 的一条纤维生成 $H_2$，面积均为 $4\pi$。`,[1,3]]},
    sources:[CHTX,CD,CCD]
  },'2');

  toricAC({
    slug:'chtx-double-blowup',name:['Toric blowups inside a negative line bundle','负线丛零截面内的环面等变爆破'],
    space:r`\operatorname{Bl}_{\mathbb P^a}\operatorname{Tot}\mathcal O_{\mathbb P^{m-1}}(-k)`,
    dim:'2m, m ≥ 4',fits:'8+even',symmetry:'Tᵐ',keywords:'CHTX iterated toric blowup higher degree cyclic quotient 线性子空间 二次爆破',
    summary:[
      r`A family obtained from the toric theorem. Blow up a coordinate $\mathbb P^a$ in the zero section with $1\le k\le a\le m-2$. The map to $\mathbb C^m/\mathbb Z_k$ contracts the two exceptional components. For $k=1$ this is a two-stage blowup of affine space.`,
      r`这是环面存在定理的推论。沿零截面中的坐标子空间 $\mathbb P^a$ 爆破，取 $1\le k\le a\le m-2$。到 $\mathbb C^m/\mathbb Z_k$ 的映射收缩两个例外分支。$k=1$ 即仿射空间的二次爆破。`],
    formula:r`-K_X=(m-k)H-(m-a-1)E,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,
    fields:{use:[
      r`Here $H$ is the pullback hyperplane class and $E$ the new divisor. On the transformed zero section $H-E$ is nef. On $E$ it is relatively ample and nef since the normal bundle is $\mathcal O(1)^{\oplus(m-a-1)}\oplus\mathcal O(-k)$. The remaining coefficient of $H$ is $a+1-k>0$, proving relative ampleness.`,
      r`$H$ 为拉回的超平面类，$E$ 为新例外除子。$H-E$ 在零截面的严格变换上数值有效。因法丛为 $\mathcal O(1)^{\oplus(m-a-1)}\oplus\mathcal O(-k)$，它在 $E$ 上也数值有效且相对丰沛。余下的 $H$ 系数为 $a+1-k>0$，故反典范类相对丰沛。`,[1]]},
    sources:[CHTX,CD]
  },'2');

  toricAC({
    slug:'chtx-split-vectors',name:['Toric split bundles · unequal degrees in rank ≥ 3','环面分裂丛 · 秩至少为三的不等次直和'],
    space:r`\operatorname{Tot}\left(\bigoplus_{j=1}^r\mathcal O_{\mathbb P^n}(-d_j)\right)`,
    dim:'2(n + r), n ≥ 4, r ≥ 3',fits:'14+even',symmetry:'Tⁿ⁺ʳ',keywords:'CHTX Cifarelli split vector bundles high rank 向量丛 不等次 高秩',
    summary:[
      r`Require $d_j\ge1$, $\sum d_j\le n$ and at least two distinct degrees. The first example is $\mathcal O(-2)\oplus\mathcal O(-1)^{\oplus2}$ on $\mathbb P^4$. This application of the toric theorem does not require a Hamiltonian two-form.`,
      r`取 $d_j\ge1$，$\sum d_j\le n$，且至少有两种不同次数。最低维例子为 $\mathbb P^4$ 上的 $\mathcal O(-2)\oplus\mathcal O(-1)^{\oplus2}$。此处直接应用环面存在定理，无需假设存在 Hamilton 二形式。`],
    formula:r`-K_X=\left(n+1-\sum_{j=1}^r d_j\right)H,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,
    fields:{use:[
      r`The dual bundle is ample, so the zero section contracts to the vertex of the affine cone over the projectivized bundle. The canonical bundle formula gives positive degree $n+1-\sum d_j$ on the contracted lines, verifying relative ampleness.`,
      r`因对偶丛丰沛，零截面可收缩到射影化丛所定义的仿射锥顶。由典范丛公式，反典范类在被收缩的直线上次数为 $n+1-\sum d_j>0$，从而验证相对丰沛性。`,[1,2]]},
    sources:[CHTX,CD]
  },'1');

  // A fibration with positive-dimensional generic fibre usually collapses under blow-down.
  // The tangent cone statement below only uses pointed Gromov–Hausdorff convergence.
  function fibration(d,exceptional){
    const f=d.fields;
    const lz=d.sources.push(LZ);
    f.scalar=[
      r`The dimension-only estimate gives $0\le R\le C_m$ in complex dimension $m$. A bound on the full curvature tensor does not follow from this estimate alone.`,
      r`设复维数为 $m$，则 $0\le R\le C_m$，其中常数仅依赖于维数。仅由此估计无法推出全曲率有界。`,[lz]];
    if(!f.infinity)f.infinity=[
      r`The pointed rescalings $(X,\rho^{-2}g,p)$ have a unique metric cone limit as $\rho\to\infty$. Its underlying topological space is the affine base $Y$. This does not identify its metric as Euclidean.`,
      r`当 $\rho\to\infty$ 时，带基点的重标度 $(X,\rho^{-2}g,p)$ 有唯一度量锥极限。其拓扑空间为仿射底 $Y$，此结论未断言极限度量为欧氏度量。`,[lz]];
    if(exceptional){
      d.end='other';
      d.ric='mixed';
      f.ricci=[
        'The central fibre has intersecting components. In a product of a compact complex manifold and a complex Euclidean space, maximal compact irreducible subvarieties are disjoint slices. The splitting theorem therefore rules out nonnegative Ricci curvature.',
        '中心纤维有相交的不可约分支，而紧复流形与复欧氏空间的乘积中，极大紧不可约子簇是彼此不交的切片。由分裂定理可排除 Ricci 非负。',[1,d.sources.push(XZ)]];
      f.sectional=[...both,f.ricci[2]];
      f.index=[
        r`Conditional estimate only. The blowup has $b_2=2$, detected by a curve on the base and an exceptional line. If the full curvature is bounded, weighted Hodge theory and the $(1,1)$ criterion give $\operatorname{ind}\ge1$.`,
        r`条件估计。爆破后 $b_2=2$，可由底上的曲线和例外直线检测。若全曲率有界，加权 Hodge 定理与 $(1,1)$ 形式判据给出 $\operatorname{ind}\ge1$。`,[1,d.sources.push(HE),d.sources.push(NO)]];
    }
    add(d);
  }
  const growth=[
    r`For $q=\dim_{\mathbb C}Y$, $\operatorname{Vol}B(p,\rho)\asymp\rho^{2q}$. Thus $\operatorname{AVR}=0$ when the generic fibre has positive dimension.`,
    r`令 $q=\dim_{\mathbb C}Y$，则 $\operatorname{Vol}B(p,\rho)\asymp\rho^{2q}$。一般纤维维数为正时，$\operatorname{AVR}=0$。`,[1]];
  fibration({
    ...toricCommon,slug:'chtx-toric',name:['Collins–Huang–Tong–Xu · toric Fano fibrations','Collins–Huang–Tong–Xu · 环面 Fano 纤维化'],
    space:r`\pi:X^m\longrightarrow Y^q,\qquad 0<q\le m`,
    dim:'2m, m ≥ 2',fits:'4+even',symmetry:'Tᵐ',keywords:'CHTX toric Fano fibration noncompact Reeb Monge Ampere 环面 Fano 纤维化',
    summary:[
      r`This is an existence theorem covering many entries, including FIK and BCCD. Take a smooth toric $X$ and an equivariant surjective projective morphism to normal affine toric $Y$, with $\pi_*\mathcal O_X=\mathcal O_Y$ and $-K_X$ relatively ample.`,
      r`这是覆盖 FIK、BCCD 等多条记录的存在性定理。令光滑环面簇 $X$ 到正规仿射环面簇 $Y$ 的等变射影态射为满射，且 $\pi_*\mathcal O_X=\mathcal O_Y$，反典范类 $-K_X$ 相对丰沛。`],
    metric:[
      r`Choose the Reeb vector minimizing $\int_P e^{-\langle\xi,y\rangle}dy$ on the anticanonical moment polyhedron $P$. The strictly convex minimization problem is equivalent to the first equation. The second is the equation for the symplectic potential in the paper’s conventions.`,
      r`在反典范矩多面体 $P$ 上取使 $\int_P e^{-\langle\xi,y\rangle}dy$ 最小的 Reeb 向量。这个严格凸的极小化问题等价于第一式。第二式为原文归一化下辛势满足的方程。`],
    formula:r`\begin{gathered}\int_P y\,e^{-\langle\xi,y\rangle}\,dy=0\\ \det D^2u=\exp(\langle y,\nabla u\rangle-u-\langle\xi,y\rangle)\end{gathered}`,
    fields:{volume:growth,use:[
      'Wang–Zhu also construct the parabolic toric case by exhaustion with singular solitons. Their parabolic condition requires a one-dimensional recession cone. These two constructions can overlap.',
      'Wang–Zhu 还用奇异孤立子穷竭法构造了抛物型环面情形。此处抛物型要求衰退锥为一条射线。两个存在性定理的适用范围有重叠。',[1,2]]},
    sources:[CHTX,WZ]
  },false);

  function blow(slug,name,space,dim,fits,summary,formula,use){
    fibration({
      ...toricCommon,slug,name,space,dim,fits,summary,formula,symmetry:dim==='6'?'T³':'T^(d+q)',
      keywords:'BCCD toric CHTX blowup point linear centre Fano fibration 环面 中心纤维 爆破',
      fields:{volume:dim==='6'?[
        r`The affine base is $\mathbb C$, so the volume grows quadratically despite the real dimension being six. The asymptotic volume ratio is zero.`,
        r`仿射底为 $\mathbb C$，故虽实维为六，体积仅呈二次增长。渐近体积比为零。`,[1]]:growth,use:[...use,[1]]},
      sources:[CHTX]
    },true);
  }
  blow('chtx-plane-point',['Blowup of ℙ² × ℂ at one point','射影平面与复直线乘积的一点爆破'],
    r`\operatorname{Bl}_{(p,0)}(\mathbb P^2\times\mathbb C)`,'6','6',[
      r`A threefold application of the toric theorem. The central fibre consists of $\mathrm{Bl}_p\mathbb P^2$ and a new $\mathbb P^2$ meeting along a line. Other fibres are copies of $\mathbb P^2$.`,
      r`这是环面存在定理的复三维应用。中心纤维由 $\mathrm{Bl}_p\mathbb P^2$ 和新出现的 $\mathbb P^2$ 沿直线相交而成。其余纤维均为 $\mathbb P^2$。`],
    r`-K_X=3H-2E,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,[
      r`Here $H$ is the pullback hyperplane class and $E$ is exceptional. The anticanonical degrees on a transformed line through $p$ and on an exceptional line are $1,2$, proving relative ampleness. Their areas are $4\pi,8\pi$.`,
      r`$H$ 是超平面类的拉回，$E$ 是例外除子。反典范类在过 $p$ 的直线的严格变换及例外直线上次数为 $1,2$，从而相对丰沛。两条曲线的面积为 $4\pi,8\pi$。`]);
  blow('chtx-plane-line',['Blowup of ℙ² × ℂ along a line','射影平面与复直线乘积沿直线的爆破'],
    r`\operatorname{Bl}_{\mathbb P^1\times\{0\}}(\mathbb P^2\times\mathbb C)`,'6','6',[
      r`Here the centre is a line in the central fibre. The two components after blowup are $\mathbb P^2$ and $\mathbb F_1$. The exceptional ruled surface is the projectivization of $\mathcal O(1)\oplus\mathcal O$.`,
      r`爆破中心为中心纤维内的一条直线。爆破后的两个分支为 $\mathbb P^2$ 与 $\mathbb F_1$。例外直纹面是 $\mathcal O(1)\oplus\mathcal O$ 的射影化。`],
    r`-K_X=3H-E,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,[
      r`The restriction of $3H-E$ to the transformed plane is $2H$. On the exceptional divisor $H-E$ is nef and relatively ample over the line. Thus $3H-E$ is ample on both components, as required by the toric theorem.`,
      r`$3H-E$ 限制到严格变换的平面上为 $2H$。在例外除子上，$H-E$ 数值有效，且相对于底直线丰沛。故 $3H-E$ 在两个分支上均丰沛，符合环面定理的要求。`]);
  blow('chtx-linear-centres',['Linear centres in a projective-space fibration','射影空间纤维化沿线性子空间的爆破'],
    r`\operatorname{Bl}_{\mathbb P^a\times\{0\}}(\mathbb P^d\times\mathbb C^q)`,'2(d + q), d + q ≥ 4','8+even',[
      r`Choose a coordinate plane $0\le a<d$, $1\le q\le a+1$. The affine base is $Y=\mathbb C^q$. This generalizes the BCCD surface and the two threefolds listed separately. For example $(d,a,q)=(2,1,2)$ gives quartic volume growth in real dimension eight.`,
      r`取坐标子空间 $0\le a<d$，要求 $1\le q\le a+1$，仿射底为 $Y=\mathbb C^q$。这是 BCCD 曲面和另列两个三维例子的高维推广。例如 $(d,a,q)=(2,1,2)$ 给出实八维、体积四次增长的例子。`],
    r`-K_X=(d+1)H-(d-a+q-1)E,\qquad \int_P y\,e^{-\langle\xi,y\rangle}\,dy=0`,[
      r`The exceptional normal data are $\mathcal O(1)^{\oplus(d-a)}\oplus\mathcal O^{\oplus q}$. On both central components $H-E$ is nef and positive on contracted lines. In $-K_X$ the residual coefficient of $H$ is $a+2-q>0$. This proves relative ampleness.`,
      r`中心的法丛为 $\mathcal O(1)^{\oplus(d-a)}\oplus\mathcal O^{\oplus q}$。在两个中心分支上，$H-E$ 数值有效且在爆破收缩的直线上为正。反典范类中余下的 $H$ 系数为 $a+2-q>0$，故反典范类相对丰沛。`]);

  fibration({
    slug:'wz-quadric',name:['Wang–Zhu · blowup along a quadric surface','Wang–Zhu · 沿二次曲面的爆破'],
    space:r`\operatorname{Bl}_{Q^2\times\{0\}}(Q^3\times\mathbb C)`,
    dim:'8',fits:'8',symmetry:'SU(2) × SU(2) × U(1)',authors:'Feng Wang–Xiaohua Zhu',year:'2026',status:'preprint',keywords:'parabolic G-manifold SL(2) G compactification quadric 非环面 抛物型 二次曲面',
    summary:[
      r`Inside the smooth quadric threefold $Q^3=\{[A:\tau]:\det A=\tau^2\}$ the section $\tau=0$ is $Q^2\simeq\mathbb P^1\times\mathbb P^1$. The blowup has open orbit $\mathrm{SL}(2,\mathbb C)\times\mathbb C^*$ and $-K_X=3H-E$.`,
      r`光滑三维二次超曲面 $Q^3=\{[A:\tau]:\det A=\tau^2\}$ 上，$\tau=0$ 给出 $Q^2\simeq\mathbb P^1\times\mathbb P^1$。爆破后开轨道为 $\mathrm{SL}(2,\mathbb C)\times\mathbb C^*$，反典范类为 $3H-E$。`],
    metric:[
      r`In the paper’s moment coordinates the transverse radius is $h(t)=3+\min(t,0)$. The central vector $(0,-a)$ is determined by the weighted first moment below. The root density on the positive chamber is proportional to $y^2$.`,
      r`在原文的矩坐标中，横向半径为 $h(t)=3+\min(t,0)$。中心向量 $(0,-a)$ 由下式的加权一阶矩确定。正 Weyl 室上的根密度正比于 $y^2$。`],
    formula:r`P_\infty=\{t\ge-1,\ |y|\le h(t)\},\qquad \int_{-1}^{\infty}t\,h(t)^3e^{-at}\,dt=0`,
    fields:{
      volume:[
        r`Integrating $y^2$ gives a constant multiple of $h(t)^3\,dt$, constant on $t\ge0$. The potential is affine in $t$, so its sublevel volumes grow linearly. Since $f\sim\rho^2/4$ in the atlas scale, ball volume grows quadratically and $\operatorname{AVR}=0$.`,
        r`对 $y^2$ 积分所得体积元正比于 $h(t)^3\,dt$，在 $t\ge0$ 上密度恒定。势函数关于 $t$ 为仿射函数，故势函数子水平集体积线性增长。本站尺度下 $f\sim\rho^2/4$，因此球体积二次增长，$\operatorname{AVR}=0$。`,[1]],
      use:[
        r`The general construction in Theorem 8.9 assumes the compactification and divisor hypotheses of Theorem 8.3, a single recession ray and the weighted barycenter condition $b_\infty\in2\rho+\Xi$. Proposition 9.3 verifies these conditions for this example.`,
        r`一般构造定理 8.9 要求满足定理 8.3 的紧化与除子条件，衰退锥为一条射线，且加权重心满足 $b_\infty\in2\rho+\Xi$。命题 9.3 对本例验证了这些条件。`,[1]]},
    sources:[WZ]
  },true);
})();
