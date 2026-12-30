/* Bundle momentum coordinates. Real trace conventions, unit circle period 2 pi. */
(()=>{
const t=String.raw,eq=x=>[x,x];
const compact='admissible-projective-bundles chi-li-compactification dw-compact-3-31 dw-compact-3-33 dw-compact-3-34'.split(' ');
const shrink='dw-conifold dw-flag-threefold ke-quadric-lines ke-root-lines li-p2-rank-two li-equal-sums dw-product-line dw-product-vectors yang-flag-line'.split(' ');
const steady='dw-steady-bundle steady-conifold schafer-canonical schafer-vector schafer-cotangent'.split(' ');
const expand='negative-sum-expander projective-sum-expander expander-curve-line'.split(' ');
window.AtlasODE.add([...compact,...shrink,...steady,...expand,'futaki-wang-expander','maschler-ream'].join(' '),(put,ref,slug,r)=>{
 const K=compact.includes(slug),S=shrink.includes(slug),T=steady.includes(slug),E=expand.includes(slug),MR=slug==='maschler-ream',FW=slug==='futaki-wang-expander',cusp=FW||MR;
 const sch=slug.startsWith('schafer-'),yang=slug==='yang-flag-line',general=yang||sch,conifold=slug==='steady-conifold';
 const src=K?(slug==='chi-li-compactification'?'Chi Li':'Dancer–Wang'):S?(yang?'Bo Yang':slug.startsWith('li-')?'Chi Li · Dancer–Wang':'Dancer–Wang'):T?(sch?'Schäfer':'Dancer–Wang'):E?'Chi Li · Conlon–Deruelle':MR?'Maschler–Ream':'Futaki–Wang';
 const refList=[1];
 if(sch)refList.push(ref('Schäfer · Existence and uniqueness of S¹-invariant Kähler–Ricci solitons · Theorem 4.1','https://arxiv.org/pdf/2001.09858#page=14'));
 if(E||slug.startsWith('li-'))refList.push(ref('Chi Li · On rotationally symmetric Kähler–Ricci solitons · Theorem 2.1 and Section 5','https://sites.math.rutgers.edu/~cl1412/papers/soliton.pdf#page=4'));
 const scope=E?['The general existence theorem permits other cone data. The calculation below applies only to the radial ansatz with a Kähler–Einstein base and line curvature proportional to the Kähler form, as in Chi Li.','一般存在定理允许其他锥数据。下面仅讨论 Chi Li 型径向解，要求底为 Kähler–Einstein，线丛曲率正比于底的 Kähler 形式。']:
 conifold?['Only the direct-sum metric from the Dancer–Wang ansatz is treated here. The other metric in this entry has a different asymptotic geometry.','本节仅讨论 Dancer–Wang 等次直和解。本条目的另一度量具有不同的渐近几何。']:
 sch?['The momentum ODE, nonnegative Ricci curvature and bundle hypotheses are due to Schäfer. Constant eigenvalues alone do not imply a parallel splitting.','Schäfer 给出动量方程、丛的假设及非负 Ricci 结论。特征值恒定本身不保证平行分解。']:
 MR?['The metric, negative Ricci curvature and sharp four-dimensional sectional bounds appear in (57) and Proposition 5.6. We use the doubled metric of this entry.','原文式 (57) 和命题 5.6 给出度量、负 Ricci 曲率及四维精确截面曲率界。这里沿用本条目放大两倍的度量。']:
 FW?['Theorem 1.2 and the proof in Section 8 give the complete negative transverse Einstein construction. We use the branch with negative potential slope.','定理 1.2 及第八节证明给出横向负 Einstein 的完备构造。以下取势函数斜率为负的分支。']:
 [src+' give the bundle construction and the profile equation. We use the normalization of this atlas.',src+' 给出丛构造及剖面方程。以下使用本站归一化。'];
 put('odeSource',...scope,refList,eq(src));
 const ode=t`$g=dx^2/(2F)+2F\theta^2+g_x$, $d\theta=\partial_x\omega_x$, $dx/ds=\sqrt{2F}$, $f=\alpha x+\mathrm{const}$. $P=\prod_i\beta_i^{d_i}$, $h_i=\beta_i'/\beta_i$, $H=P'/P$. $F'+(H-\alpha)F=r-\lambda x$.`;
 const par=K?t`$\lambda=1/2,\ x=2(t+a),\ r=a,\ \alpha=c/2,\ X=2(a+b)$. $P\propto D(t)$, $\beta_i=2(p_i+k_i t)$, $\beta_{\rm left}=x,\ \beta_{\rm right}=X-x$.`:
 S?(yang?t`$\lambda=1/2,\ r=1,\ \alpha>0,\ \beta_j=2(1+\lambda_j)-\lambda_j x$.`:t`$\lambda=1/2,\ \alpha=\mu,\ \beta_i=2(p_i-rk_i)+k_i x$.`):
 T?(sch?t`$\lambda=0,\ r=a,\ x=\tau,\ F=\phi,\ \alpha=\mu<0,\ P=Q$.`:t`$\lambda=0,\ \alpha<0,\ \beta_i=\beta_i(0)+(p_i/r)x$.`):
 E?t`$\lambda=-1/2,\ r=k,\ \alpha<0,\ \beta=2(ka-p)+ax$.`:
 MR?t`$\lambda=-1/2,\ r=0,\ x=2\phi,\ \alpha=-1/2,\ F=A_{\rm geom},\ d=m_{\rm geom},\ \beta=x,\ p=0$.`:
 t`$\lambda=-1/2,\ r=0,\ \alpha<0,\ \beta=x+\delta,\ \delta>0,\ p=-\delta/2$.`;
 const coord=K?[t`Use the affine factors in $D$, including projective blocks of dimensions $a-1,b-1$. Read $a,b$ from the two codimensions, including those equal to one. For Chi Li take $(a,b)=(1,q)$ and $(p_i,k_i)=(\tau,-\epsilon)$.`,
 t`取 $D$ 中各仿射因子，包括维数 $a-1,b-1$ 的射影因子。$a,b$ 是两端的复余维，包含等于一的情形。Chi Li 取 $(a,b)=(1,q)$ 及 $(p_i,k_i)=(\tau,-\epsilon)$。`]:
 general?[t`Here $\beta_i$ are the affine eigenvalues of the horizontal metric pencil relative to a fixed reference metric, repeated by complex multiplicity $d_i$. Their product is the volume polynomial. The rank is $r$.`,t`此处 $\beta_i$ 为水平仿射度量族相对于固定参考度量的特征值，复重数为 $d_i$，乘积为体积多项式。丛秩为 $r$。`]:
 cusp?[t`Use the transverse Einstein metric with $d$ complex directions. Normalize the connection so that $\beta'=1$. The lower end is at infinite distance. Here $r$ is the ODE constant, not a bundle rank.`,t`使用复维为 $d$ 的横向 Einstein 度量，调整联络使 $\beta'=1$。下端测地距离无穷。此处 $r$ 为方程常数。`]:
 [t`Use rank $r$ and include a block $\beta=x$ of complex dimension $r-1$ with Einstein constant $r$.`+(E?t` Here $\mathrm{Ric}(g_B)=p g_B$, the dual line curvature is $a\omega_B$, and for a line take $k=1$.`:t` Read the remaining factors and multiplicities from the bundle, with positive twisting magnitudes.`),
 t`取丛秩 $r$，计入仿射因子 $\beta=x$，复维 $r-1$，Einstein 常数为 $r$。`+(E?t` 取 $\mathrm{Ric}(g_B)=p g_B$，对偶线丛曲率为 $a\omega_B$，线丛情形 $k=1$。`:t` 其余因子与重数由丛数据确定，扭曲次数取正值。`)];
 const split=t`$g_x=\sum_i\beta_i g_i$, $\mathrm{Ric}(g_i)=p_i g_i$, $p_i=\lambda\beta_i+\beta_i'(r-\lambda x)$, $d_i=\dim_{\mathbb C}B_i$.`;
 const init=t`$F=e^{\alpha x}P^{-1}\int_0^x(r-\lambda u)P(u)e^{-\alpha u}du$.`;
 put('odeSystem',t`In moment coordinate $x$ with distance $s$ and primes in $x$, ${ode} ${par} ${coord[0]} ${general?'':split} ${init}`+(S?t` The integral to infinity vanishes.`:''),
 t`以 $x$ 为动量坐标，$s$ 为距离，撇号对 $x$ 求导。${ode} ${par} ${coord[1]} ${general?'':split} ${init}`+(S?t` 积分上端取无穷时值为零。`:''),[],eq(t`$F'+(P'/P-\alpha)F=r-\lambda x$`));
 const ric=t`$m=1+\sum_i d_i$. $\rho_0=\lambda-\alpha F'$, $\rho_i=\lambda-\alpha Fh_i$, $R=2m\lambda-2\alpha(r-\lambda x+\alpha F)$, $R'=2\alpha\rho_0$, $|\mathrm{Ric}|^2=2\rho_0^2+2\sum d_i\rho_i^2$.`;
 put('odeRicci',ric+t` The normal complex line and the horizontal eigenspaces have real multiplicities $2$ and $2d_i$. The Hessian follows from the orbit scale derivatives.`,ric+t` 径向复直线和各水平子空间的实重数为 $2,2d_i$。Hessian 由轨道尺度的导数给出。`,[],eq(t`$\rho_0=\lambda-\alpha F',\quad\rho_i=\lambda-\alpha Fh_i$`));
 const bc=t`$A=-F''$, $B_{0i}=-(Fh_i)'$`+(general?'.':t`, $B_{ij}=-Fh_ih_j\ (0<i<j)$.`);
 if(!general){
  const spec=t`$d_0=1,\ M_{00}=A,\ M_{ii}=p_i/\beta_i-(d_i+1)Fh_i^2,\ M_{ij}=\sqrt{d_i d_j} B_{ij}\ (i<j)$.`;
  const pr=t`$B_{ij}^{[2d_id_j]}$ $(0\le i<j)$, $(\eta/\beta_i-Fh_i^2)$ $(i>0)$, $\mathrm{spec}(M)$, $0^{[m(m-1)]}$.`;
  put('odeOperator',t`${bc} On the unit Kähler forms the symmetric matrix is ${spec} The full real spectrum is ${pr} Here $\eta$ runs with multiplicity through the intrinsic operator on primitive real $(1,1)$ forms of factor $i$, a space of dimension $d_i^2-1$. The final zero block consists of anti-invariant forms. Ignore absent factors. The sum of squared eigenvalues is $|\mathrm{Rm}|^2/4$.`,
  t`${bc} 在单位 Kähler 形式上取对称矩阵 ${spec} 全部实谱为 ${pr} 其中 $\eta$ 带重数遍历第 $i$ 个因子内蕴算子在实本原 $(1,1)$ 形式上的谱，维数为 $d_i^2-1$。最后零块来自反不变形式。忽略不存在的因子。特征值平方和为 $|\mathrm{Rm}|^2/4$。`,[],eq(t`$\mathcal R|_{\mathrm{span}\{\widehat\omega_i\}}=M$`));
  const plane=t`$K_{0i}=B_{0i}/2,\ K_{ij}=B_{ij}/2,\ K(\sigma_i)=K_i(\sigma_i)/\beta_i-Fh_i^2(1+3\cos^2\psi_i)/2$.`;
  put('odePlanes',t`For mixed planes and a plane within a factor with Kähler angle $\psi_i$, ${plane} The normal complex plane has curvature $A$. For an arbitrary unit simple form, sum the eigenblock quadratic forms of the operator on its projections. In each factor Gauss subtracts $Fh_i^2/2$ and the circle connection subtracts $3Fh_i^2\cos^2\psi_i/2$. Polarizing for pairs of factors gives the mixed blocks. Arbitrary operator eigenvectors need not represent planes.`,
  t`混合平面及第 $i$ 因子内 Kähler 角为 $\psi_i$ 的平面依次有 ${plane} 径向复平面曲率为 $A$。对任意单位简单二形式，把各投影代入相应算子块的二次型再相加。因子内 Gauss 公式减去 $Fh_i^2/2$，圆联络再减去 $3Fh_i^2\cos^2\psi_i/2$，在两因子间极化得混合块。一般算子特征向量未必代表平面。`,[],eq(t`$K_{0i}=-(Fh_i)'/2,\quad K_{ij}=-Fh_i h_j/2$`));
 }else{
  const sg=t`$G=2F\theta^2+g_x,\ S=G^{-1}\partial_sG/2$. $\mathcal R_{ss}=-\nabla_s S-S^2,\ \mathcal R_{\rm tan}=\mathcal R_G-\wedge^2 S$. $\mathcal R(s\wedge Z,U\wedge V)=\langle(\nabla^G_V S)U-(\nabla^G_U S)V,Z\rangle$.`;
  put('odeOperator',sg+t` The eigenvalues are those of this symmetric block matrix on radial and tangential wedges, including a zero block of dimension at least $m(m-1)$. To obtain numerical spectra one needs the orbit curvature and the Codazzi term. A volume polynomial alone does not give them.`,sg+t` 算子谱为上述径向、切向二形式对称分块矩阵的特征值，核维数至少为 $m(m-1)$。具体谱还需轨道曲率及 Codazzi 项，单凭体积多项式不能确定。`,[],['Gauss and Codazzi blocks','Gauss 与 Codazzi 块']);
  put('odePlanes',t`${bc} The normal complex plane has curvature $A$ and the plane spanned by the radial direction and a unit vector in eigenbundle $i$ has curvature $B_{0i}/2$. Evaluate the full matrix on unit simple forms for other planes.`,t`${bc} 径向复平面曲率为 $A$，径向与第 $i$ 特征丛单位向量张成的平面曲率为 $B_{0i}/2$。其他平面须用完整矩阵作用于单位简单二形式。`,[],eq(t`$K_{0i}=-(Fh_i)'/2$`));
 }

 if(!cusp){
  const tip=t`$H_*=\lim_{x\downarrow0}(H-(r-1)/x)$, $u=(\alpha-\lambda-H_*)/(r+1)$, $F=x+ux^2+O(x^3)$, $x=s^2/2+O(s^4)$. $A=-2u+O(s^2)$, $R=2m\lambda-2r\alpha+\alpha(\lambda-\alpha)s^2+O(s^4)$.`;
  const extra=K?t` $X-x=s_+^2/2+O(s_+^4)$.`:'';
  put('odeTip',tip+t` Normal Ricci is $\lambda-\alpha$ with multiplicity $2r$. Tangential Ricci is $\lambda$. For each noncollapsing block $K_{0i}=-h_i(0)/2+O(s^2)$.`+extra+(K?t` At the upper orbit use its distance $s_+$, reverse the affine factors and replace $(r,\alpha)$ by $(b,-\alpha)$.`:''),
   tip+t` 法向 Ricci 为 $\lambda-\alpha$，重数 $2r$。切向 Ricci 为 $\lambda$。每个非塌缩块有 $K_{0i}=-h_i(0)/2+O(s^2)$。`+extra+(K?t` 上端取到该轨道的距离 $s_+$，将仿射因子反向，$(r,\alpha)$ 换成 $(b,-\alpha)$。`:''),[],eq(t`$R(0)=2m\lambda-2r\alpha$`));
 }
 const den=t`$d=m-1,\ P\propto\prod_{j=1}^d(x+t_j),\ J=\sum_j t_j,\ L=\lambda/\alpha,\ C=(mL-r)/\alpha,\ D=(dC-LJ)/\alpha$.`;
 const end=t`$F=Lx+C+D/x+O(x^{-2})$, $\rho_0=\alpha D/x^2+O(x^{-3})$, $\rho_j=\alpha(Lt_j-C)/x+O(x^{-2})$, $R=-2\alpha^2D/x+O(x^{-2})$, $A=-2D/x^3+O(x^{-4})$, $B_{0j}=(C-Lt_j)/x^2+O(x^{-3})$, $x\sim Ls^2/2$.`;
 const conc=t`$Q=\sum d_i h_i^2,\ T_3=\sum d_i h_i^3/Q,\ w_1=F'/F,\ Z=w_1-T_3$. $F'''=(\alpha-H)F''+2FQZ$, $Z'+(w_1+T_3)Z=F''/F+3(\sum d_i h_i^4/Q-T_3^2)$.`;
 const argument=[
 t`Strict concavity follows if $Q>0$. ${conc} The variance is nonnegative. On a component of $F''>0$ a positive left endpoint forces $Z\ge0$ there. If it starts at zero, convexity gives $w_1>1/x\ge T_3$. The second equation keeps $Z>0$, so the first excludes an interior right endpoint. ${K?t`Near the upper endpoint convexity would give $w_1<-1/(X-x)\le T_3$, impossible.`:t`The infinity expansion gives $F''<0$ eventually, also impossible.`} At an isolated interior zero of $F''\le0$, $Z=0$ and the variance forces $F''''>0$ unless all nonzero $h_i$ coincide. In that case the variance vanishes identically and uniqueness for the homogeneous pair forces an affine profile, impossible. If $Q=0$ the first-order ODE gives the result directly. For $\beta_i'\ne0$ the derivative of $Fh_i$ vanishes only at $\beta_i F'-\beta_i'F=0$, whose left side decreases strictly.`,
 t`当 $Q>0$ 时可证严格凹性。${conc} 方差项非负。若 $F''>0$ 的连通区间左端为内点，则该处 $Z\ge0$。若左端为零，凸性给出 $w_1>1/x\ge T_3$。第二式保持 $Z>0$，第一式遂排除内点右端。${K?t`上端附近凸性又会给出 $w_1<-1/(X-x)\le T_3$，矛盾。`:t`无穷远展开给出充分远处 $F''<0$，矛盾。`} 若 $F''\le0$ 有孤立内点零点，则此处 $Z=0$，方差项迫使 $F''''>0$，除非所有非零 $h_i$ 相等。此时方差恒零，由齐次方程组唯一性知剖面仿射，矛盾。若 $Q=0$ 则直接解一阶方程。对 $\beta_i'\ne0$，$Fh_i$ 的驻点仅由 $\beta_i F'-\beta_i'F=0$ 给出，左端严格递减。`];
 const compactValues={
 'dw-compact-3-31':t`$R(M)\approx[4.21263240,5.78736760]$.`,
 'dw-compact-3-33':t`$x_{\min}\approx0.86599196,\ R(M)\approx[2.82386919,10.15044678]$.`,
 'dw-compact-3-34':t`$x_{\min}\approx0.38527661,\ R(M)\approx[4.11216326,9.83775460]$.`
 }[slug];
 const crit=[
 t`Because $F''<0$, the normal Ricci branch is monotone. Horizontal extrema are given by the endpoints and the unique interior root of $\beta_i F'-\beta_i' F=0$ if present. A constant scale contributes $\rho_i=\lambda$.`,
 t`由 $F''<0$，法向 Ricci 单调。水平极值比较端点及 $\beta_i F'-\beta_i' F=0$ 的内点根（若存在则唯一）。常尺度因子给出 $\rho_i=\lambda$。`];
 if(K||S||T){
  const radial=t`$t_i=\beta_i(0)/\beta_i'>0,\ N_i=(x+t_i)F'-F,\ N_i'=(x+t_i)F''<0$. $B_{0i}=-N_i/(x+t_i)^2$.`;
  const finish=K?t`$N_i(X)=-(X+t_i)$`:S?t`$N_i(\infty)=Lt_i-C$`:t`$N_i(\infty)=-r/(-\alpha)$`;
  put('odeRadial',t`For a noncollapsing block with positive slope, ${radial} From $N_i(0)=t_i$ the exact minimum of $K_{0i}$ is $-1/(2t_i)$ at the lower orbit. Since ${finish}, it changes from negative to positive exactly once if the final value of $N_i$ is negative. Otherwise it stays negative. A collapsing block $\beta_i=x$ has $N_i(0)=0$ and $K_{0i}>0$ inside.`+(K?' For a negative slope reverse the endpoints.':''),
   t`对斜率为正的非塌缩块，${radial} 由 $N_i(0)=t_i$ 知 $K_{0i}$ 的最小值为下端的 $-1/(2t_i)$。因 ${finish}，当且仅当 $N_i$ 末值为负时曲率由负变正一次，否则始终为负。若 $\beta_i=x$，则 $N_i(0)=0$，内部 $K_{0i}>0$。`+(K?' 负斜率时交换两端。':''),[],(sch||K)?['Mixed curvature by slope, when present','按斜率判断现有混合截面']:eq(t`$\min K_{0i}=-1/(2t_i)\quad(t_i>0)$`));
 }
 if(S){
  const signs=t`$w=F-Lx,\quad 0<w<C,\quad w'>0,\quad \rho_0=-\alpha w'<0,\quad \rho_j=\alpha(Lt_j-w)/(x+t_j)$.`;
  const range=t`$R(M)=(0,m-2r\alpha]$.`;
  put('odeRange',range+t` Repeat the shifts $t_j=\beta_j(0)/\beta_j'$ by complex multiplicity, including $r-1$ zeros. With $L=\lambda/\alpha$ and $C=(mL-r)/\alpha$, on $x>0$ we have ${signs} Each zero shift gives negative Ricci. A positive shift gives positive Ricci throughout if $Lt_j\ge C$, and exactly one sign change otherwise. ${crit[0]}`,
  range+t` 将 $t_j=\beta_j(0)/\beta_j'$ 按复重数展开，含 $r-1$ 个零。记 $L=\lambda/\alpha$，$C=(mL-r)/\alpha$。在 $x>0$ 上有 ${signs} 零平移对应负 Ricci，正平移若 $Lt_j\ge C$ 则全程正，否则恰变号一次。${crit[1]}`,[],eq(range));
  const avg=t`$\alpha\,\mathbb E x=1+\mathbb E(xH)=r/L$, $\mathbb E H\le\alpha$, $\alpha C=L\,\mathbb E\sum t_j/(x+t_j)<L\alpha J/d$.`;
  put('odeProof',t`Average with density proportional to $Pe^{-\alpha x}$ and integrate by parts. With $d=m-1,\ J=\sum t_j$, we get ${avg} The last bound pairs increasing shifts with decreasing reciprocals. If all shifts coincide, $P(0)>0$ makes the second bound strict. Hence $D<0$ in the infinity expansion. ${argument[0]} Since $F'$ decreases to $L$, $w$ increases to $C$ and $R$ decreases strictly.`,
 t`以 $Pe^{-\alpha x}$ 为权取均值，分部积分。记 $d=m-1,\ J=\sum t_j$，得 ${avg} 最后一步将递增平移与递减倒数反向配对。若平移全相同，$P(0)>0$ 使第二个不等式严格。故无穷远展开中 $D<0$。${argument[1]} 因 $F'$ 递减趋于 $L$，$w$ 递增趋于 $C$ 且 $R$ 严格递减。`,[],['Strict concavity and a monotone cone correction','严格凹性与单调锥修正项']);
  r.fields.range=['Atlas derivation. '+range+' Here the potential slope is taken in the ODE coordinate x.','本站推导。'+range+' 势函数斜率采用下文方程的 x 坐标。',[]];r.signs.precision='exact';
  const limits=t`$1/2-\alpha\le\rho\le1/2$.`;
  put('odeBounds',limits+t` Both extremes are attained on the zero section. The union of Ricci eigenvalues fills this interval except that zero occurs only if $Lt_i<C$ for some positive shift. Indeed $F'<1$ and $F<x$ inside. The normal and zero-shift branches increase to zero. A positive shift gives strict decrease from $1/2$ to zero when $Lt_i\ge C$. Otherwise its unique minimum equals $\rho_0$ at the unique zero of $N_i$.`,
   limits+t` 两端都在零截面取到。所有 Ricci 特征值合起来遍历该区间，唯独零值当且仅当某个正平移满足 $Lt_i<C$ 时取到。事实上内部 $F'<1$ 且 $F<x$。法向及零平移分支递增趋零。正平移若 $Lt_i\ge C$，则从 $1/2$ 严格递减趋零，否则唯一最小值等于 $N_i$ 唯一零点处的 $\rho_0$。`,[],eq(limits));
  const norm=t`$0<|\mathrm{Ric}|^2\le2r(1/2-\alpha)^2+(m-r)/2$.`;
  const identity=t`$Q=\sum_i d_i h_i^2,\ F'^2+F^2Q=FF''+(r-x/2)F'+F/2$. $\dfrac{|\mathrm{Ric}|^2(x)-|\mathrm{Ric}|^2(0)}{2\alpha^2}=FF''-r(1-F')-(w+xw')/2<0$.`;
  put('odeNorm',norm+t` The maximum occurs only on the zero section for every allowed slope. Indeed, the profile equation and its derivative give ${identity} Here $w=F-Lx$ and $w,w'>0$ away from the zero section. The norm approaches zero at infinity and the normal eigenvalue stays strictly negative.`,
   norm+t` 对所有允许的势函数斜率，最大值仅在零截面达到。由剖面方程及其导数得 ${identity} 其中 $w=F-Lx$，在零截面外 $w,w'>0$。范数在无穷远趋零，法向特征值始终严格为负。`,[],eq(norm));
 }else if(K){
  const val=t`$R_- = m-2a\alpha,\ R_+=m+2b\alpha,\ R_{\max}=\max(R_-,R_+)$.`;
  const range=[t`${val} If $|c|\le1$, $R_{\min}=\min(R_-,R_+)$. Otherwise the minimum is attained at the unique interior root of $F'=1/c$. All real Ricci eigenvalues together fill $[(1-|c|)/2,(1+|c|)/2]$ since $|F'|\le1$ and $F\le\min(x,X-x)$ give $|Fh_i|\le1$. ${crit[0]} ${compactValues||''}`,
  t`${val} 若 $|c|\le1$ 则 $R_{\min}=\min(R_-,R_+)$，否则最小值在 $F'=1/c$ 的唯一内点根处取得。所有实 Ricci 特征值合并后恰取遍 $[(1-|c|)/2,(1+|c|)/2]$，因 $|F'|\le1$ 且 $F\le\min(x,X-x)$ 推出 $|Fh_i|\le1$。${crit[1]} ${compactValues||''}`];
  put('odeRange',...range,[],eq(compactValues||val));
  r.signs.precision='exact';r.fields.range=['Atlas derivation. '+range[0],'本站推导。'+range[1],[]];
  r.ric=slug==='dw-compact-3-31'?'positive':compactValues?'mixed':'other';
  const peak=t`$\max|\mathrm{Ric}|^2=m/2+2\max\{a(\alpha^2-\alpha),b(\alpha^2+\alpha)\}$.`;
  const proof=t`$B=a-x/2,\ |\mathrm{Ric}|^2/2=m/4-\alpha B+\alpha^2(BF'+FF''-F/2)\le m/4-\alpha B+\alpha^2|B|$.`;
  put('odeNorm',peak+t` Substitution of the profile equation and its derivative gives ${proof} The last expression is convex in $B\in[-b,a]$. Equality holds at both endpoints. For $\alpha\ne0$ the inequality is strict inside by $F>0$, $F''<0$ and $|F'|\le1$, so only the endpoint or endpoints attaining the larger value maximize the norm. For $\alpha=0$ the norm is constant.`,
   peak+t` 代入剖面方程及其导数得 ${proof} 最右式关于 $B\in[-b,a]$ 凸，两端不等式均取等号。若 $\alpha\ne0$，由 $F>0$、$F''<0$ 及 $|F'|\le1$，内部不等式严格，故仅在端值较大的一端达到最大值，两端同值时均达到。若 $\alpha=0$，范数恒定。`,[],eq(peak));
  const avg=t`$q_0=(a+t)(b-t),\ d\nu=q_0D(t)e^{-ct}dt,\ J=\sum_i d_i k_i/(p_i+k_i t)$. $J(b)\le c=\int J\,d\nu/\int d\nu\le J(-a)$.`;
  put('odeBounds',avg+t` Sum over the base only. Integrate $(q_0De^{-ct})'$ and use the vanishing first moment. Both bounds are strict if any twist is nonzero since $J'<0$.`+(slug==='chi-li-compactification'?t` Thus $-d\epsilon/(\tau-q\epsilon)<c<-d\epsilon/(\tau+\epsilon)$.`:''),
   avg+t` 只对底空间求和。对 $(q_0De^{-ct})'$ 积分并用一阶矩为零即得。若有非零扭曲次数，则 $J'<0$，两端均为严格不等式。`+(slug==='chi-li-compactification'?t` 因此 $-d\epsilon/(\tau-q\epsilon)<c<-d\epsilon/(\tau+\epsilon)$。`:''),[],eq(t`$J(b)\le c\le J(-a)$`));
  put('odeProof',argument[0]+t` As $R''=-2\alpha^2F''$, the scalar profile is strictly convex if $\alpha\ne0$. Its slopes at the endpoints are $\alpha(1-c)$ and $\alpha(1+c)$. Check $|c|$ against one by the sign of the defining moment at $\pm1$, whose derivative in $c$ is strictly negative. Decimal values use quadrature and root finding.`,
  argument[1]+t` 由 $R''=-2\alpha^2F''$，$\alpha\ne0$ 时标量剖面严格凸，两端斜率为 $\alpha(1-c)$ 及 $\alpha(1+c)$。定义矩积分对 $c$ 严格递减，在 $\pm1$ 处检查符号即可比较 $|c|$ 与一。小数通过积分和求根得到，仅供参考。`,[],['Strict profile concavity and scalar convexity','剖面严格凹与标量凸性']);
 }else if(T){
  const range=t`$u=-\alpha>0,\ 0<\rho_0\le u,\ 0\le\rho_i\le u,\ R=2ur-2u^2F$.`;
  put('odeRange',range+t` If $P$ has positive degree, $R(M)=(0,2ur]$. For constant $P$, $r=1$ and $F=(1-e^{-ux})/u$, with the same range. Horizontal zero slopes give zero eigenvalues. ${crit[0]}`,
  range+t` 当 $P$ 次数为正时 $R(M)=(0,2ur]$。若 $P$ 为常数则 $r=1$ 且 $F=(1-e^{-ux})/u$，值域相同。水平零斜率对应零特征值。${crit[1]}`,[],eq(t`$R(M)=(0,-2r\alpha]$`));
  const h=t`$F''=-(u+H)F'+F\sum d_i h_i^2$.`;
  put('odeProof',h+t` At a first zero of $F'$ the right side is positive if $P$ is nonconstant. Also $F'$ starts at one and decreases initially. A first return to one would have $F\le x$ and $xh_i\le1$, hence $F''\le-u<0$. This proves the bounds and strict scalar decrease. ${argument[0]}`,
  h+t` 当 $P$ 非常数时，$F'$ 若首次为零则右端为正，矛盾。$F'$ 从一出发先下降，若首次返回一，则 $F\le x$ 且 $xh_i\le1$，故 $F''\le-u<0$，矛盾。这证明了上述界和标量曲率严格递减。${argument[1]}`,[],eq(t`$0<F'\le1$`));
  const tail=t`$d=\deg P>0,\ u=-\alpha$, $F=r/u-rd/(u^2x)+O(x^{-2})$, $\rho_0\sim rd/(ux^2)$, $A\sim2rd/(u^2x^3)$, $\rho_i\sim r/x$, $B_{0i}\sim r/(ux^2)$ $(h_i>0)$, $R\sim 2rd/x$, $x\sim s\sqrt{2r/u}$.`;
  put('odeEnd',tail+' Zero-slope blocks contribute no radial curvature. Integrating the polynomial times the exponential by parts gives a rational term and an exponentially small remainder.',tail+' 零斜率块不贡献径向曲率。对多项式乘指数逐次分部积分得到有理项和指数小余项。',[],eq(t`$R\sim 2r(\deg P)/x\quad(\deg P>0)$`));
  if(!conifold)r.ric='nonnegative';
  const bounds=t`$\bigcup\operatorname{spec}\mathrm{Ric}^\sharp=[0,u],\qquad |\mathrm{Ric}|^2\in(0,2ru^2]$.`;
  put('odeBounds',bounds+t` The normal branch decreases from $u$ to zero. Zero itself occurs tangentially at the zero section. Each positive shift has a unique maximum $\rho_i=\rho_0$ at $N_i=0$. The norm satisfies $|\mathrm{Ric}|^2\le uR\le 2ru^2$ with equality at the zero section.`,
   bounds+t` 法向分支从 $u$ 严格递减趋零，零值在零截面切向取到。每个正平移分支在 $N_i=0$ 处达到唯一最大值 $\rho_i=\rho_0$。由 $|\mathrm{Ric}|^2\le uR\le 2ru^2$ 得范数上界，在零截面取等。`,[],eq(bounds));
 }
 if(S||E||cusp)put('odeEnd',den+' '+end+' Here shifts are repeated with complex multiplicity. Integration by parts gives a rational function plus a homogeneous term, zero on the shrinking branch and exponentially small on the expanding branch. Vanishing coefficients require the next order.',den+' '+end+' 平移量按复重数计。分部积分得到有理式与齐次项，收缩支的齐次项为零，膨胀支指数小。首项系数若为零须继续展开。',[],eq(t`$R=-2\alpha^2D/x+O(x^{-2})$`));

 if(E){
  const a=t`$u=-\alpha>0,\ v=2(ka-p)/a>0,\ h=\dim_{\mathbb C}D\ge1,\ m=k+h,\ L=1/(2u),\ \kappa=k-hv/[2(m-1)]$. $R_0=-m+2uk,\ \rho_0(0)=u-1/2,\ \rho_D(0)=-1/2$.`;
  const pic=r.fields.pic||['','',[]];
  r.fields.pic=[pic[0]+t` On the radial branch put $v=2(ka-p)/a>0$. At the zero section a unit complex normal and a unit complex base direction have bisectional curvature $-1/v$. Reversing the second pair of a Kähler frame gives isotropic curvature $-4/v<0$.`,
   pic[1]+t` 在径向分支上令 $v=2(ka-p)/a>0$。零截面处，单位复法向和单位复底方向的双截曲率为 $-1/v$。将 Kähler 标架中第二对向量反向定向，得到迷向曲率 $-4/v<0$。`,pic[2]];
  const flag=t`$W=F-Lx,\ C=(k-mL)/u,\ \rho_0=uW',\ \rho_D=u(W-Lv)/(x+v),\ \rho_{\rm proj}=uW/x$ $(k>1)$.`;
  put('odeRange',a+t` If $\kappa\ge mL$, then $\rho_0>0$ and $R(M)=(0,R_0]$. If $u\le1/2$, then $\rho_0<0$ off the zero section and $R(M)=[R_0,0)$. Otherwise $\rho_0$ changes from positive to negative once, at $F'=L$. There $R$ attains its global minimum. Its supremum is $\max(R_0,0)$, attained exactly if $R_0\ge0$. ${flag} On $x>0$ the base branch starts negative and crosses zero once precisely for $C>Lv$. The projective branch is negative for $u\le1/2$. For $u>1/2$ it starts positive and crosses zero once precisely for $C<0$.`,
  a+t` 若 $\kappa\ge mL$，则 $\rho_0>0$，$R(M)=(0,R_0]$。若 $u\le1/2$，则零截面外 $\rho_0<0$，$R(M)=[R_0,0)$。其余情形 $\rho_0$ 在 $F'=L$ 处由正变负且仅一次，此处标量曲率取全局最小值，上确界为 $\max(R_0,0)$，当且仅当 $R_0\ge0$ 时取到。${flag} 在 $x>0$ 上底方向起初为负，当且仅当 $C>Lv$ 时过零一次。射影方向在 $u\le1/2$ 时为负；在 $u>1/2$ 时起初为正，当且仅当 $C<0$ 时过零一次。`,[],['Three parameter regimes on the radial branch','径向分支的三个参数区间']);
  const bounds=t`$\min\rho=-1/2,\quad\sup\rho=\max(0,u-1/2)$.`;
  put('odeBounds',bounds+t` The minimum occurs on the base at the zero section. The supremum is attained there in the normal directions exactly for $u\ge1/2$. All intermediate values occur except that zero is absent if $u<1/2$ or if $\kappa\ge mL$ and $C\le Lv$. Indeed $F'>0$ since a first zero would have $F''=1/2+F\sum d_i h_i^2>0$. By the shape of $F'$ below, both $F'$ and its average $F/x$ are strictly below $\max(1,L)$ inside. Apply continuity and the end limits.`,
   bounds+t` 最小值在零截面底方向取到。上确界当且仅当 $u\ge1/2$ 时在零截面法向取到。中间值均可取到，唯独 $u<1/2$ 或同时有 $\kappa\ge mL$、$C\le Lv$ 时不取零值。事实上 $F'>0$，否则在首次零点有 $F''=1/2+F\sum d_i h_i^2>0$。由下文 $F'$ 的单调区间，内部 $F'$ 和平均值 $F/x$ 均小于 $\max(1,L)$。再用连续性和两端极限即得。`,[],eq(bounds));
  const n=t`$N_t=(x+t)F'-F,\ N_t'=(x+t)F'',\ N_t(\infty)=Lt-C$.`;
  put('odeRicciSigns',n+t` For $C\le Lv$, the base eigenvalue increases strictly to zero. Otherwise it peaks once at $N_v=0$. Indeed for $G=F/(x+v)$ at any stationary point, $(x+v)G''=1/2-uG+(k-1)vG/x^2$. Thus a first stationary point below $L$ is impossible. If $C>Lv$, strict concavity gives uniqueness. At any extremum $N_t=0$ of a horizontal branch its value equals $\rho_0$ there.`,
   n+t` 若 $C\le Lv$，底方向特征值严格递增趋零。否则在 $N_v=0$ 处取唯一最大值。令 $G=F/(x+v)$，则任一驻点满足 $(x+v)G''=1/2-uG+(k-1)vG/x^2$，故首个驻点不可能低于 $L$。当 $C>Lv$ 时严格凹性给出唯一性。水平分支在 $N_t=0$ 处的值均等于该处的 $\rho_0$。`,[],['Exact base maximum','底方向的精确最大值判定']);
  const turn=t`$e=1/2-u-h/v,\quad F''(0)=2e/(k+1)$.`;
  put('odeExtrema',turn+t` If $e\ge0$, the normal and projective branches increase from $u-1/2$ to zero. If $e<0$ they initially decrease. The normal branch then has a unique interior minimum at the sign change of $F''$ precisely for $\kappa<mL$. The projective branch ($k>1$) has one at $N_0=0$ precisely for $C<0$. In each remaining case the corresponding branch decreases to zero. This follows from $N_0(0)=0$, $N_0(\infty)=-C$ and the single possible switch of $F''$ from negative to positive. At $e=0$ the next term gives $F'''(0)=6h/((k+2)v^2)>0$.`,
   turn+t` 若 $e\ge0$，法向与射影分支从 $u-1/2$ 递增趋零。若 $e<0$，两支起初递减。此时法向分支恰在 $\kappa<mL$ 时有唯一内部最小值，位于 $F''$ 变号点。射影分支（$k>1$）恰在 $C<0$ 时有唯一内部最小值，位于 $N_0=0$。其余情形相应分支递减趋零。由 $N_0(0)=0$、$N_0(\infty)=-C$ 及 $F''$ 仅可能由负变正一次可得。若 $e=0$，下一项给出 $F'''(0)=6h/((k+2)v^2)>0$。`,[],eq(turn));
  const next=t`$D=(m-1)(mL-\kappa)/u^2$.`;
  const critE=t`$D=0,\ k>1:\ [x^{-2}]F=-(L/u)\sum_j(t_j-J/(m-1))^2<0$. $D=0,\ k=1:\ W=Lv(1-e^{-ux}(v/(x+v))^h)$.`;
  put('odeProof',t`${conc} If a component of $F''>0$ starts in the interior, $Z\ge0$ there. If it starts at zero then $w_1>1/x\ge T_3$. The variance in the second identity is nonnegative, so $Z$ stays positive and the component must extend to infinity. Thus $F'$ can only decrease then increase, allowing one phase to be absent. For the expansion below ${next} At equality substitution gives ${critE} Here brackets extract a coefficient. Therefore $D\le0$ gives eventual strict concavity and $W'>0$ everywhere. For $D>0$, $W'$ approaches zero from below, so its sign pattern follows from its initial value. At $u=1/2$, $W'(0)=0$ and $W''(0)=-2h/[(k+1)v]<0$. Compare $W(0)=0$ and $W(\infty)=C$ with the two thresholds $0,Lv$. If $D>0$, then $C<hLv/(m-1)\le Lv$. In this case, at $W=Lv$ the profile equation would give $W'=u(C-Lv)-(k-1)Lv/x<0$, ruling out first contact from below. For $D=0$, $k=1$, the explicit expression gives $W<Lv$ at every finite radius. Finally $R'=-2u\rho_0$.`,
  t`${conc} 若 $F''>0$ 的连通区间始于内点，该处 $Z\ge0$；若始于零，则 $w_1>1/x\ge T_3$。第二式的方差非负，故 $Z$ 保持正，该区间必延至无穷。于是 $F'$ 只能先减后增，允许其中一段为空。在下述展开中 ${next} 临界情形代回得 ${critE} 方括号表示取相应系数。因此 $D\le0$ 时末端严格凹，$W'$ 全程为正。若 $D>0$，则 $W'$ 从负侧趋零，结合初值即得其符号变化。当 $u=1/2$ 时，$W'(0)=0$ 且 $W''(0)=-2h/[(k+1)v]<0$。将 $W(0)=0$、$W(\infty)=C$ 与阈值 $0,Lv$ 比较。若 $D>0$，则 $C<hLv/(m-1)\le Lv$。在此情形的 $W=Lv$ 处，由剖面方程得 $W'=u(C-Lv)-(k-1)Lv/x<0$，故不可能首次从下方触及该值。若 $D=0$ 且 $k=1$，上面的显式解给出有限半径处 $W<Lv$。最后用 $R'=-2u\rho_0$。`,[],['Critical parameter and the first nonzero end term','临界参数与末端首个非零项']);
 }
 if(cusp){
  const small=MR?t`$F=x^2/[2(d+2)]+O(x^3)$, $A\to-1/(d+2)$, $B_{01}\to-1/[2(d+2)]$.`:t`$F=x^2/4+O(x^3)$, $A\to-1/2$, $B_{01}\sim-x/(2\delta)$.`;
  put('odeTip',small+t` The distance integral diverges logarithmically at zero. $R\to-m$ there, with $m=d+1$.`,small+t` 零端距离积分对数发散，$R\to-m$，其中 $m=d+1$。`,[],eq(t`$R\to-m$`));
  const val=t`$\rho_0,\rho_1\in(-1/2,0)$, $R(M)=(-m,0)$.`;
  put('odeRange',val+' Both Ricci branches increase strictly.'+(MR?t` $K(M)=(-1/(d+2),0)$ and the curvature operator is nonpositive.`:''),val+' 两条 Ricci 分支均严格递增。'+(MR?t` $K(M)=(-1/(d+2),0)$，曲率算子非正。`:''),[],eq(MR?t`$K(M)=(-1/(d+2),0)$`:val));
  const eqn=t`$u=-\alpha>0,\ y=\beta,\ G=F/y$. $yG'+(d+1+uy)G=x/2$.`;
  const gram=t`$-M=\frac{d+1}{2}\int_0^1 e^{-uxz}(1-z)^{d-1}vv^Tdz$, $v=(\sqrt d\,z,1-z)^T$.`;
  put('odeProof',eqn+t` $G'$ starts positive. At a zero of $G'$, $G''=(1/2-uG)/y>0$ by the same equation, so $G'>0$. At a zero of $F''$, $F'''=2dG'/y>0$, whence $F''>0$. Apply the two end limits.`+(MR?t` Here $y=x$. Two integrations by parts give ${gram} Thus $-M$ is positive definite and strictly decreasing, and the other nonzero blocks of $-\mathcal R$ are $G'$ and $G/x$, positive decreasing by the same integrals. At zero the limit is a complex space form of holomorphic curvature $-1/(d+2)$. The kernel contains only anti-invariant forms and no nonzero simple form. This gives the strict sectional interval.`:''),
  eqn+t` $G'$ 起初为正，若为零则由方程得 $G''=(1/2-uG)/y>0$，故 $G'>0$。若 $F''=0$ 则 $F'''=2dG'/y>0$，同理 $F''>0$。结合两端极限得到值域。`+(MR?t` 此处 $y=x$，分部积分两次得 ${gram} 因此 $-M$ 正定且严格下降，$-\mathcal R$ 其余非零块为 $G'$ 与 $G/x$，由同组积分知均正且递减。零端极限为全纯截面曲率 $-1/(d+2)$ 的复空间形式。核仅含反不变形式，故无非零简单形式，得到严格截面曲率区间。`:''),[],['Monotonicity by differentiation','微分方程的单调性判定']);
  if(MR){
   r.signs.operator='nonpositive';r.signs.sectional='negative';
   const exact=t`$L_-\in(-1/2,0),\quad L_+,B_{01},-F/x^2\in(-1/[2(d+2)],0)$.`;
   put('odeBounds',exact+t` Here $L_-\le L_+$ are the eigenvalues of $M$. All four branches increase strictly. Their lower limits follow by diagonalizing the limiting matrix at the cusp. The full operator spectrum over the manifold is $(-1/2,0]$, with zero on anti-invariant forms. Omit the primitive block when $d=1$.`,
    exact+t` 记 $M$ 的特征值为 $L_-\le L_+$。四个分支严格递增，下界由尖点端极限矩阵对角化得到。全流形的算子谱并集是 $(-1/2,0]$，零由反不变二形式取到。若 $d=1$ 则略去本原块。`,[],eq(t`$\bigcup\operatorname{spec}\mathcal R=(-1/2,0]$`));
  }else{
   r.ric='negative';
   r.signs.pic=r.signs.pic1=r.signs.pic2='fails';
   r.fields.pic=[t`In real dimension $n=2m\ge4$, the average isotropic curvature over orthonormal four-frames equals $4R/[n(n-1)]<0$. Thus even weak PIC fails.`,
    t`实维 $n=2m\ge4$ 时，正交四标架上的迷向曲率平均值为 $4R/[n(n-1)]<0$，因而不满足弱 PIC。`,[]];
   const limits=t`$\inf\operatorname{spec}\mathcal R=\min(-1/2,\inf\eta/\delta),\quad\sup\operatorname{spec}\mathcal R=\max(0,\sup\eta/\delta)$.`;
   put('odeBounds',limits+t` Here $\eta$ ranges over transverse primitive eigenvalues, omitted for $d=1$. Every nonzero outer bound is approached at the cusp only. Zero is always attained. Both eigenvalues of $M$ fill $(-1/2,0)$. The operator is nonpositive exactly when all $\eta\le0$. In this case $K(M)=(-1/2,0)$.`,
    limits+t` 这里 $\eta$ 为横向本原特征值，$d=1$ 时略去。两端非零界仅在尖点端逼近，零总可达到。$M$ 的两个特征值各自取遍 $(-1/2,0)$。曲率算子非正当且仅当所有 $\eta\le0$，此时 $K(M)=(-1/2,0)$。`,[],eq(t`$\mathcal R\le0\iff\eta\le0\ \forall\eta$`));
   const det=t`$z=1/2-uG,\ w=uy,\ t=G'/z,\ Q=1-(w+d+1)t+wt^2$. $F''=z[1-(w+d)t]$, $-M_{11}=z(1-t)$, $\det M=z^2Q$, $yt'=Q-t$.`;
   put('odeBarrier',det+t` At the cusp $Q\to1$. At a zero $yQ'=t(d+1-wt)>0$ since $F''>0$. Thus $-M$ is positive definite. It has positive entries and maps $(1,\sqrt d)$ strictly below half this vector by the two Ricci identities. Hence its eigenvalues are below $1/2$. For the primitive block, $0<G<x/(2(d+1))$ gives the lower bound on $(\eta-G)/y$. The upper bound and sharpness follow from the two ends.`,
    det+t` 尖点端 $Q\to1$。若 $Q=0$，由 $F''>0$ 得 $yQ'=t(d+1-wt)>0$，故 $-M$ 正定。它各项为正，由两条 Ricci 恒等式知 $(1,\sqrt d)$ 的像逐分量小于该向量的一半，故特征值小于 $1/2$。本原块 $(\eta-G)/y$ 的下界由 $0<G<x/(2(d+1))$ 得到。上界及最优性由两端极限得到。`,[],eq(t`$0<-M<I/2$`));
   const sec=t`$\inf K=\min(-1/2,\inf K_T/\delta)$.`;
   const mix=t`$K=-F''a^2+[K_T-G(1+3l^2)/2]b^2/y-G'(c^2/2+3abl)$.`;
   put('odeAttain',sec+t` For any unit plane write $a,b,c$ for the lengths of the normal, transverse and mixed bivector projections. Use the oriented Kähler cosine $l$ of the transverse plane relative to the normal projection. Then ${mix} Simplicity gives $2ab\le c^2$. Since $yG''+(d+2+uy)G'=z$, we have $0<G'<1/[2(d+2)]$. Thus the mixed term exceeds $-c^2/2$ when $c>0$. Use $F''<1/2$ and $2G<x/(d+1)$ for the other terms. The infimum is a cusp limit only. If $\eta\le0$, transverse sectional curvatures are nonpositive and hence at least $p$ by their Ricci trace. The full operator is strictly negative on invariant forms, giving strict sectional negativity.`,
    sec+t` 对单位平面，记法向、横向及混合二向量投影长度为 $a,b,c$，横向 Kähler 角余弦 $l$ 的符号按法向投影定向。则 ${mix} 由简单性 $2ab\le c^2$。由 $yG''+(d+2+uy)G'=z$ 得 $0<G'<1/[2(d+2)]$，故 $c>0$ 时混合项大于 $-c^2/2$。另外两项用 $F''<1/2$ 和 $2G<x/(d+1)$。下确界仅在尖点端逼近。若所有 $\eta\le0$，横向截面曲率非正，故由 Ricci 迹知其至少为 $p$。总算子在不变形式上负定，故截面曲率严格为负。`,[],eq(sec));
  }
 }
});
})();
