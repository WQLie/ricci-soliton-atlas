/* Full curvature on homogeneous hypersurfaces. All non-source rows use
   atlas conventions. Orbit structure constants are geometric inputs. */
(()=>{
 const t=String.raw, eq=x=>[x,x], add=window.AtlasODE.add;
 const op=t`$\mathcal R=\begin{pmatrix}A&C\\ C^t&B\end{pmatrix}$, $A=-\nabla_N L-L^2$, $B=\mathcal R_s-\Lambda^2 L$, $C(Z,X\wedge Y)=\langle[\Lambda_Y,L]X-[\Lambda_X,L]Y,Z\rangle$`;
 const alg=t`$2\langle\Lambda_XY,Z\rangle=\langle[X,Y]_{\mathfrak m},Z\rangle-\langle[Y,Z]_{\mathfrak m},X\rangle+\langle[Z,X]_{\mathfrak m},Y\rangle$`;
 const nom=t`$\langle\mathcal R_s(X\wedge Y),Z\wedge W\rangle=\langle([\Lambda_X,\Lambda_Y]-\Lambda_{[X,Y]_{\mathfrak m}}-\operatorname{ad}_{[X,Y]_{\mathfrak h}})W,Z\rangle$`;
 const operator=(put,extra,brief)=>{
  put('odeOperator',t`${extra[0]} In unit normal distance $s$, split off $N\wedge T$ with $N=\partial_s$ and $T$ tangent to the orbit. Then ${op}. For the reductive splitting $\mathfrak h+\mathfrak m$ (isotropy first), compute with the orbit metric, ${alg}, ${nom}. Diagonalize the full symmetric matrix including $C$.`,
   t`${extra[1]} 取单位法向距离 $s$，$N=\partial_s$，轨道切空间记作 $T$。按 $N\wedge T$ 与 $\Lambda^2T$ 分块得 ${op}。取约化分解 $\mathfrak h+\mathfrak m$，前者为迷向代数。用轨道内积计算 ${alg}，${nom}。求谱时须保留混合块 $C$，对整个实对称矩阵作对角化。`,[],brief);
 };
 const planes=(put,extra,brief)=>{
  put('odePlanes',t`${extra[0]} The exact sectional extrema at fixed $s$ are the least and greatest eigenvalues of the compressions to $\{N\wedge Y,X\wedge Y\}$, optimized over orthonormal orbit vectors $X,Y$. Every plane has a unit tangent direction $Y$ and its other direction can be taken as $\cos\theta\,N+\sin\theta\,X$.`,
   t`${extra[1]} 固定 $s$，让 $X,Y$ 遍历轨道上的正交单位向量对。将曲率算子压缩至 $\{N\wedge Y,X\wedge Y\}$，取二阶矩阵小特征值的下确界和大特征值的上确界，即得截面曲率两极值。因为每个平面都有一个轨道切向单位向量 $Y$，另一方向可写为 $\cos\theta\,N+\sin\theta\,X$。`,[],brief);
 };
 const markChange=(r,key,sign)=>{if(!r.signs[key]) r.signs[key]=sign;};
 add('thompson-solv-expander thompson-isometric-orbits thompson-einstein-branch',(put,ref,slug,r)=>{
  const iso=slug==='thompson-isometric-orbits',ein=slug==='thompson-einstein-branch';
  const sec=iso?'§5, Prop. 5.1':ein?'§4, Thm. 4.1':'§3, Thm. 3.9, Cor. 3.10, Prop. 3.13';
  put('odeSource',t`Thompson, §2 and ${sec}. We use the orbit ansatz, the selected trajectory and its two limiting models. Our $f$ is the negative of Thompson’s potential. The ambient dimension here is $n$.`,
   t`Thompson，第 2 节及 ${sec}。采用文中的轨道度量、指定轨线及两端模型。这里的 $f$ 是文中势函数的相反数，$n$ 为环境维数。`,[1],eq('Thompson · '+sec));
  const start=t`$a=1/2$, $\operatorname{Ric}_0=-aI+D$, $D\ge0$, $\tau=\operatorname{tr}D>0$, $\operatorname{tr}D^2=a\tau$, $R_0=\tau-(n-1)a<0$`;
  const flow=t`$L=(c'/c)I+yD$, $y=h'$, $H=\operatorname{tr}L$, $w=H-f'$, $L'=c^{-2}(D-aI)+aI-wL$, $w'=a-\operatorname{tr}L^2$`;
  const part=iso?t`$c=1$, $y'=1-wy$, $w'=a(1-\tau y^2)$`:ein?t`$w=H$`:t`$-f'=w-H>0$`;
  put('odeSystem',t`Normalize the seed so ${start}. The shape equation in arclength is ${flow}. On this branch ${part}.`,
   t`将初始可解孤立子归一化至 ${start}。以弧长求导，形算子方程为 ${flow}。本分支满足 ${part}。`,[],eq(part));
  const rec=t`$\ell_d=c'/c+dy$, $\rho_d=-a-f'\ell_d$, $\rho_N=-a-f''$, $R=-na-f''-Hf'$, $R'=2f'\rho_N$`;
  put('odeRicci',t`For each eigenvalue $d$ of $D$, keeping its multiplicity, ${rec}. The normal direction contributes once.`,
   t`每个 $D$ 特征值 $d$ 保留原重数，法向另计一次。形算子、Ricci 和标量曲率满足 ${rec}。`,[],eq(ein?t`$\rho=-1/2$`:t`$\rho_N=-a-f'',\ \rho_d=-a-f'\ell_d$`));
  operator(put,[t`In the seed frame transported by the orbit homothety, $\mathfrak h=0$ and all seed bracket coefficients are divided by $c$. Hence $\mathcal R_s=c^{-2}\mathcal R_0$.`,t`由轨道相似映射搬运初始标架，$\mathfrak h=0$，初始李括号系数均除以 $c$，故 $\mathcal R_s=c^{-2}\mathcal R_0$。`],eq(t`$B=c^{-2}\mathcal R_0-\Lambda^2 L$`));
  const Ks=t`$K(N,e_d)=-\ell_d'-\ell_d^2$, $K(X,Y)=c^{-2}K_0(X,Y)-\det(\langle LX_i,X_j\rangle)_{i,j=1,2}$`;
  planes(put,[t`For $X_1=X,X_2=Y$ we get ${Ks}.`,t`记 $X_1=X,X_2=Y$，则 ${Ks}。`],eq(t`$K(N,e_d)=-\ell_d'-\ell_d^2$`));
  const edge=t`$c\to1$, $L\to D/\sqrt\tau$, $w\to\sqrt\tau$, $L'\to0$, $K(N,e_d)\to-d^2/\tau$, $\rho\to-a$, $R\to-na$`;
  put('odeTip',t`At the Einstein end $s\to-\infty$, ${edge}.`,t`在 $s\to-\infty$ 的 Einstein 端，${edge}。`,[],eq(t`$R\to-n/2$`));
  if(iso){
   const values=t`$R\in(-na,R_0)$, $\rho_N\in(-a,0)$, $\rho_d\in(-a,d-a)$`;
   const form=t`$q=-y'/y^2$, $q'=(a-q)/y-(a\tau-q^2)y$`;
   const proof=t`$\rho_N=-\tau(a-q)y^2$, $\rho_d=-a+d[1-(\tau-q)y^2]$, $K(N,e_d)=d(q-d)y^2$`;
   put('odeRange',t`Exact open ranges for $d>0$ are ${values}. Each increases strictly. For $d=0$, $\rho_d=-a$ and $K(N,e_d)=0$. For $0<d<a$ the radial curvature changes from negative to positive exactly once. For $d\ge a$ it is negative with range $(-d^2/\tau,0)$. A tangential plane fixed in the transported frame has limiting values $K_0-\det(D|_{\rm plane})/\tau$ and $K_0$, increasing unless the compression is singular.`,
    t`当 $d>0$ 时精确值域为 ${values}，各量均严格递增。若 $d=0$，则 $\rho_d=-a$，$K(N,e_d)=0$。当 $0<d<a$，径向截面曲率恰由负变正一次。当 $d\ge a$ 时始终为负，值域为 $(-d^2/\tau,0)$。在搬运标架中固定切向平面，其曲率从 $K_0-\det(D|_{\rm plane})/\tau$ 增至 $K_0$，压缩矩阵奇异时为常数。`,[],eq(t`$-n/2<R<R_0<0$`));
   put('odeProof',t`The outgoing unstable direction decreases $y$ below $1/\sqrt\tau$. At $y'=0$ one has $y''=-w'y<0$ there, and $y'=1$ at $y=0$. Thus $y$ decreases to zero. Set ${form}. Since $\tau\ge a$, the barrier $q=a$ gives $0<q<a$. At any stationary point $q''=-2(a\tau-q^2)y'>0$. Starting at limit zero, $q$ increases to $a$ by its equation. Finally ${proof}.`,
    t`不稳定流出方向使 $y$ 从 $1/\sqrt\tau$ 下降。其下方的正区间内若 $y'=0$ 则 $y''=-w'y<0$，而 $y=0$ 时 $y'=1$，故 $y$ 严格降至零。设 ${form}。由 $\tau\ge a$ 及屏障 $q=a$ 得 $0<q<a$。在任意驻点 $q''=-2(a\tau-q^2)y'>0$，故 $q$ 从极限零严格递增，由方程其极限为 $a$。代回得 ${proof}。`,[],eq(t`$0<q=-y'/y^2<a$`));
   put('odeEnd',t`As $s\to+\infty$, $y\sim1/(as)$, so $s^2 K(N,e_d)\to d(a-d)/a^2$. The curvature operator tends to $0\oplus\mathcal R_0$ in the transported frame.`,
    t`当 $s\to+\infty$，$y\sim1/(as)$，故 $s^2 K(N,e_d)\to d(a-d)/a^2$。在搬运标架中曲率算子趋于 $0\oplus\mathcal R_0$。`,[],eq(t`$s^2K(N,e_d)\to d(a-d)/a^2$`));
   const norm=t`$t=y^2,\ |\mathrm{Ric}|^2=-aR_0+t^2[\tau^2(a-q)^2+a\tau(\tau-q)^2]$.`;
   const min=t`$x=\sqrt\tau\,y,\ P=\Lambda^2\mathrm{diag}(x,I),\ \mathcal R_-=\lim_{s\to-\infty}\mathcal R$. $\mathcal R=P\mathcal R_-P+\mathrm{diag}(tqD,(1-x^2)\Lambda^2D/\tau)$.`;
   put('odeNorm',t`${norm} Squaring the Ricci branches and using the two traces of $D$ gives this identity. Since $t$ decreases and $q$ increases, the squared norm decreases strictly from $na^2$ to $-aR_0$, with neither endpoint attained. The global infima of sectional curvature and of the lowest operator eigenvalue are their respective minima at the Einstein limit. Indeed ${min} The second term is nonnegative. The contraction $P$ preserves simplicity and both limiting minima are negative.`,
    t`${norm} 将 Ricci 分支平方后按重数求和，并代入 $D$ 的两个迹即得。因 $t$ 递减、$q$ 递增，范数平方从 $na^2$ 严格降至 $-aR_0$，两端均不取到。截面曲率和算子最小特征值的全局下确界分别等于 Einstein 极限处的相应最小值。事实上 ${min} 第二项半正定，压缩映射 $P$ 保持二形式的简单性，且两种极限最小值均为负。`,[],eq(t`$-aR_0<|\mathrm{Ric}|^2<na^2$`));
  }else if(!ein){
   put('odeRange',t`Exactly $-na<R<0$. Both bounds are approached only at infinity. Each Ricci eigenvalue has infimum $-a$ by strict convexity of $-f$ and the Einstein limit. A uniform upper sign for each direction is not inferred.`,
    t`标量曲率精确值域 $(-na,0)$，两界仅在无穷远逼近。由 $-f$ 严格凸及 Einstein 端极限，各 Ricci 特征值的下确界均为 $-a$。各方向的上界符号须另判。`,[],eq(t`$-n/2<R<0$`));
   put('odeProof',t`Gauss gives $R=R_0/c^2-H^2+\operatorname{tr}L^2+2\rho_N$. Here $L>0$ and $R_0<0$. At a first zero of $R$ from the negative end one would have $\rho_N>0$, hence $R'=2f'\rho_N<0$, impossible. The lower bound follows from $\operatorname{Ric}>-ag$.`,
    t`由 Gauss 方程 $R=R_0/c^2-H^2+\operatorname{tr}L^2+2\rho_N$。本支 $L>0$ 且 $R_0<0$。若从负端起 $R$ 有首个零点，该点必有 $\rho_N>0$，从而 $R'=2f'\rho_N<0$，矛盾。下界来自 $\operatorname{Ric}>-ag$。`,[],['First-zero argument','首次过零判别']);
   put('odeEnd',t`Write $\kappa=\lim c/s>0$. As $s\to+\infty$, $sL\to I$ and $w\sim as$, so $L'\to0$ and $\mathcal R\to0$. For each transported tangential plane, $s^2 K(X,Y)\to K_0(X,Y)/\kappa^2-1$.`,
    t`记 $\kappa=\lim c/s>0$。当 $s\to+\infty$，$sL\to I$ 且 $w\sim as$，故 $L'\to0$，$\mathcal R\to0$。搬运标架内各切向平面满足 $s^2 K(X,Y)\to K_0(X,Y)/\kappa^2-1$。`,[],eq(t`$s^2K_{\rm tan}\to K_0/\kappa^2-1$`));
   const tails=t`$P_d=(d-a)/\kappa^2-(n-2),\ s^4 K_d\to P_d/a,\ s^2\rho_d\to P_d,\ s^4\rho_N\to\sum_d P_d/a<0,\ s^2R\to\sum_d P_d<0$.`;
   const radial=t`$K_d=K(N,e_d),\ r_d=(d-a)c^{-2}$, $K_d'+(w-\ell_d)K_d=\ell_d(\ell_d^2-\mathrm{tr}L^2-r_d)-r_d'$.`;
   put('odeNorm',t`At the conical end, counting multiplicities, ${tails} Thus $s^4|\mathrm{Ric}|^2\to\sum_d P_d^2$. If $d>a+(n-2)\kappa^2$, both that radial plane and that Ricci direction change sign. To see the limits, differentiate the shape equation to get ${radial} As $sc'/c\to1$, the right side is $(P_d+o(1))/s^3$. Comparing the integrating factor integral with that factor divided by $s^4$ gives the radial limit. Contract the Gauss block for the rest.`,
    t`在锥端，按重数计入各项有 ${tails} 故 $s^4|\mathrm{Ric}|^2\to\sum_d P_d^2$。若 $d>a+(n-2)\kappa^2$，对应径向截面曲率和 Ricci 特征值均变号。将形算子方程微分得 ${radial} 因 $sc'/c\to1$，右端为 $(P_d+o(1))/s^3$。将积分因子法所得积分与积分因子除以 $s^4$ 比较即得径向极限，其余由 Gauss 块缩并得到。`,[],eq(t`$s^4|\mathrm{Ric}|^2\to\sum_d P_d^2$`));
  }else{
   put('odeRange',t`$R=-na$ and all Ricci eigenvalues equal $-a$ everywhere. Sectional and operator extrema are bounded. Optimize over the orbit coordinate with both limiting matrices adjoined for the exact infimum and supremum for a given seed.`,
    t`处处 $R=-na$，所有 Ricci 特征值恒为 $-a$。截面曲率和曲率算子谱均有界。指定初始可解孤立子后，可在轨道参数两端加入极限矩阵再作优化，所得上下确界可能仅在极限处达到。`,[],eq(t`$R=-n/2$`));
   put('odeProof',t`Tracing the normal block gives $\sum_d(-\ell_d'-\ell_d^2)=-a$, counted with multiplicities. At the negative end this uses $\operatorname{tr}D^2=a\tau$.`,t`按重数求和，法向块的迹满足 $\sum_d(-\ell_d'-\ell_d^2)=-a$。负端由 $\operatorname{tr}D^2=a\tau$ 验证。`,[],eq(t`$\operatorname{tr} A=-a$`));
   put('odeEnd',t`At $+\infty$, $c\to\infty$, $L\to\sqrt{a/(n-1)}I$ and $L'\to0$, giving $\mathcal R\to-aI/(n-1)$. Every sectional curvature is strictly negative sufficiently far out.`,
    t`正端 $c\to\infty$，$L\to\sqrt{a/(n-1)}I$ 且 $L'\to0$，故 $\mathcal R\to-aI/(n-1)$。充分靠近正端时所有截面曲率严格为负。`,[],eq(t`$\mathcal R\to-I/[2(n-1)]$`));
  }
  markChange(r,'scalar','negative');
 });

 add('buttsworth-wood',put=>{
  put('odeSource',t`Buttsworth–Wood (18), (20), (22) and the certified shooting box (42). In particular $T<3.54$, $u''(0)>2$ and $u''(T)<-2$.`,
   t`采用 Buttsworth–Wood 式 (18)、(20)、(22) 及式 (42) 的打靶参数验证区间，特别是 $T<3.54$、$u''(0)>2$、$u''(T)<-2$。`,[1,2],eq('Buttsworth–Wood · §§2–4'));
  const sys=t`$F_i=f_i^2$, $l_i=f_i'/f_i$, $H=l_0+2l_1+4l_2$, $v=u'$, $\xi=H-v$, $l_i'=r_i-1-\xi l_i$, $\xi'=-1-S$, $S=l_0^2+2l_1^2+4l_2^2$. $r_0=F_0/(36 F_2^2)+F_0/(18 F_1^2)$, $r_1=1/(3 F_1)+F_1/(12 F_2^2)-F_0/(18 F_1^2)$, $r_2=1/(2 F_2)-F_1/(12 F_2^2)-F_0/(72 F_2^2)$`;
  put('odeSystem',t`Primes denote $t$ derivatives before scaling. ${sys}.`,t`撇号对缩放前的 $t$ 求导。${sys}。`,[],eq(t`$l_i'=r_i-1-\xi l_i$`));
  const rr=t`$\rho_N=(1-v')/2$, $\rho_i=(1-vl_i)/2$, $R=4-(v'+Hv)/2$, $R'=v(1-v')$`;
  put('odeRicci',t`In order $N,0,1,2$ the multiplicities are $1,1,2,4$. ${rr}.`,
   t`按 $N,0,1,2$ 排列，重数为 $1,1,2,4$。${rr}。`,[],eq(t`$R=4-(v'+Hv)/2$`));
  operator(put,[t`Use $s=\sqrt2\,t$, $L_i=l_i/\sqrt2$ and the doubled orbit metric with the Lie brackets of §2 of the paper.`,t`取 $s=\sqrt2\,t$，$L_i=l_i/\sqrt2$，轨道度量加倍，李括号采用原文第 2 节。`],eq(t`$A_i=-(l_i'+l_i^2)/2$`));
  planes(put,[t`For a unit vector in summand $i$, $K_i=K(N,e_i)=(1-r_i+\xi l_i-l_i^2)/2$.`,t`对第 $i$ 个分量的单位向量，$K_i=K(N,e_i)=(1-r_i+\xi l_i-l_i^2)/2$。`],eq(t`$K_i=-f_i''/(2f_i)$`));
  put('odeRange',t`$R_{\max}=4-u''(T)\simeq6.338420$ exactly on the right singular orbit. Since $v'(0)>1$, $0<R_{\min}<4-u''(0)$ and every minimum occurs at an interior root of $v'=1$. The minimizing root has not been isolated here.`,
   t`$R_{\max}=4-u''(T)\simeq6.338420$，恰在右端奇异轨道取到。因 $v'(0)>1$，故 $0<R_{\min}<4-u''(0)$，极小值只能在内点 $v'=1$ 处达到。这里尚未定位给出最小值的根。`,[],eq(t`$R_{\max}=4-u''(T)$`));
  put('odeProof',t`Differentiate the potential identity $v'+\xi v+2u=\mathrm{const}$ to get $v''+\xi v'+(1-S)v=0$. Then $z=v\exp(\frac12\int\xi\,dt)$ satisfies $z''+(3/2-S/2-\xi^2/4)z=0$. Consecutive zeros are at least $\pi\sqrt{2/3}$ apart by the Dirichlet inequality, including the ends since $z=O(\operatorname{dist}^{3/2})$ there. Two intervals already exceed $T$, so $v>0$ inside. Now $R+v^2/2-u$ is constant.`,
   t`势函数恒等式 $v'+\xi v+2u=\mathrm{const}$ 求导得 $v''+\xi v'+(1-S)v=0$。令 $z=v\exp(\frac12\int\xi\,dt)$，则 $z''+(3/2-S/2-\xi^2/4)z=0$。由 Dirichlet 不等式，相邻零点间距至少 $\pi\sqrt{2/3}$。两端 $z$ 按到端点距离的 $3/2$ 次幂消失，故同样适用。两个此类区间已长于 $T$，所以内部 $v>0$。再用 $R+v^2/2-u$ 恒定即得最大值。`,[],['Zero spacing and the potential','零点间距与势函数']);
  put('odeTip',t`At either end, $K_j=(1-r_j)/4$ for $j=1,2$, and $K_0=(1-u'')/2-2K_1-4K_2$. In order $(K_0,K_1,K_2)$ this gives approximately $(2.750,-0.795,-0.452)$ on the left and $(1.082,0.040,0.127)$ on the right. The rounded values use the box center. Each error in the endpoint expansion is quadratic in inward distance.`,
   t`两端均有 $K_j=(1-r_j)/4$（$j=1,2$），$K_0=(1-u'')/2-2K_1-4K_2$。用验证区间中心估算 $(K_0,K_1,K_2)$，左端约为 $(2.750,-0.795,-0.452)$，右端约为 $(1.082,0.040,0.127)$。各曲率与其端点值之差均为向内距离的二阶小量或更高阶。`,[],eq(t`$K_j=(1-r_j)/4,\ j=1,2$`));
 });

 add('stenzel-cotangent fhn-g2 nearly-kahler double-bundles',(put,ref,slug,r)=>{
  const st=slug==='stenzel-cotangent',g2=slug==='fhn-g2',nk=slug==='nearly-kahler',rf=st||g2;
  const ode=t`$L=\frac12g_s^{-1}\partial_sg_s$, $H=\operatorname{tr}L$, $\partial_sg_s=2g_sL$, $\nabla_N L=\operatorname{Ric}_s-HL-\lambda I$, $H'=-\lambda-\operatorname{tr}L^2$, $\operatorname{div}_s L=0$`;
  const fixed=t`$\operatorname{Ric}=\lambda I$, $R=n\lambda$, $|\operatorname{Ric}|^2=n\lambda^2$`;
  const local=(en,zh,br)=>put('odeSystem',t`For $ds^2+g_s$, the Einstein equations on the regular set are ${ode}, with $\operatorname{Ric}_s$ the orbit Ricci endomorphism. ${en}`,
   t`对 $ds^2+g_s$，正则部分的 Einstein 方程为 ${ode}，$\operatorname{Ric}_s$ 为轨道自身的 Ricci 自同态。${zh}`,[],br);
  put('odeRicci',t`With $\lambda=${rf?'0':'1/2'}$ and constant potential we have ${fixed}. Each normal sectional sum equals $\lambda$.`,t`取 $\lambda=${rf?'0':'1/2'}$ 和常势，得 ${fixed}。所有径向截面按正交基求和为 $\lambda$。`,[],eq(rf?'$R=0$':'$R=n/2$'));
  if(st){
   const src=ref('Cvetič–Gibbons–Lü–Pope · Stenzel metrics, §2.5, (2.32)–(2.33)','https://arxiv.org/pdf/hep-th/0012011#page=14');
   put('odeSource',t`Use the Stenzel quadrature in Cvetič–Gibbons–Lü–Pope, §2.5, with their $n=d-1$. We rescale to unit radius on the zero section.`,t`采用 Cvetič–Gibbons–Lü–Pope 第 2.5 节的 Stenzel 积分式，原文 $n=d-1$。这里把零截面半径归一化为 1。`,[src,1],eq('Stenzel · §2.5'));
   const def=t`$y^d=d\int_0^r(\sinh(2u)/2)^{d-1}du$, $a^2=y\coth r$, $b^2=y\tanh r$, $c^2=dy/dr$, $ds=c\,dr$`;
   local(t`On $\mathrm{SO}(d+1)/\mathrm{SO}(d-1)$ the three orbit lengths in the paper’s coframe have multiplicities $(d-1,d-1,1)$. Use ${def}.`,t`在 $\mathrm{SO}(d+1)/\mathrm{SO}(d-1)$ 上，原文余标架的三组轨道长度重数为 $(d-1,d-1,1)$。取 ${def}。`,eq(t`$a^2=y\coth r,\ b^2=y\tanh r$`));
   operator(put,[t`The image lies in $\mathfrak{su}(d)$ by restricted holonomy. Thus the Kähler form and real anti-invariant forms are in the kernel, of dimension at least $d(d-1)+1$.`,t`由限制完整群，像含于 $\mathfrak{su}(d)$。Kähler 形式及实反不变二形式都在核内，核维数至少为 $d(d-1)+1$。`],eq(t`$\dim\ker\mathcal R\ge d(d-1)+1$`));
   planes(put,[t`For $j=a,b,c$ the radial curvatures are $K_j=-j''(s)/j(s)$.`,t`对 $j=a,b,c$，径向曲率为 $K_j=-j''(s)/j(s)$。`],eq(t`$K_j=-j''/j$`));
   const exp=t`$p=2(d-1)/(3(d+2))$, $y=r+pr^3+O(r^5)$, $s=r+pr^3/2+O(r^5)$`;
   const tip=t`$(K_a,K_b,K_c)=(-d/(d+2),1,-2(d-1)/(d+2))+O(s^2)$`;
   put('odeTip',t`Expanding the integral at the zero section gives ${exp}. Hence ${tip}.`,t`在零截面展开积分得 ${exp}，故 ${tip}。`,[],eq(t`$K_b(0)=1,\ K_a(0)=-d/(d+2)$`));
   const radial=t`$d\ge2,\ u=1/\sinh(2r),\ v=\coth(2r),\ B=v-y_r/(2y)$. $B_r=2(1-(d+1)vB+dB^2)$, $c^2 K_{b,a}=B_r/2\pm(d+1)uB$, $c^2 K_c=-(d-1)B_r$.`;
   const proof=t`$B=2r/(d+2)-8(d^2+2)r^3/[3(d+4)(d+2)^2]+O(r^5)$.`;
   const tests=t`$B_{rr}=0\Rightarrow B_{rrr}/(4B_r)=-2-2d(d-1)vB+2d^2B^2<0$.`;
   const four=t`$d=2,\ y=\sinh r,\ k=1/\cosh^3r,\ \mathrm{spec}\,\mathcal R=(2k,-k,-k,0,0,0),\ |\mathrm{Rm}|^2=24k^2$.`;
   put('odeNorm',t`The radial curvature $K_a$ strictly increases from $-d/(d+2)$ to $0$, $K_b$ strictly decreases from $1$ to $0$ and $K_c$ strictly increases from $-2(d-1)/(d+2)$ to $0$. In real dimension four the full sectional range is $[-1/2,1]$. Indeed ${four} The self-dual block vanishes in the Kähler orientation. Unit simple forms project onto the anti-self-dual sphere of radius $1/\sqrt2$, already covered by the radial planes.`,
    t`$K_a$ 从 $-d/(d+2)$ 严格升至 $0$，$K_b$ 从 $1$ 严格降至 $0$，$K_c$ 从 $-2(d-1)/(d+2)$ 严格升至 $0$。实四维时全体截面曲率值域为 $[-1/2,1]$。此时 ${four} 取 Kähler 定向，自对偶块为零。单位简单二形式投影到半径为 $1/\sqrt2$ 的反自对偶球面，仅径向平面已覆盖整个球面。`,[],eq(t`$0<K_b\le1,\ -2(d-1)/(d+2)\le K_c<0$`));
   put('odeProof',t`Differentiating the quadrature gives ${radial} Near zero ${proof} The barrier $B=1/d$ and $B_{rr}>0$ at $B_r=0$ give $0<B<1/d$ and $B_r>0$. Also ${tests} Hence $B_{rr}<0$, so $uB$ decreases by concavity and $c$ increases since $(\log c)_r=(d-1)B$. Compare $2B$ with $\tanh r=v-u$. At equality the derivative of the difference is $2-d$ and for $d=2$ equality holds identically. Thus $2B\le v-u$. For $J=B_r/(2uB)$, $J(0)=1$ and $J_r=2(d+1-J^2)u+2dJ(2B-v)$, negative for $J>1$. Hence $B_r\le2uB$. Substituting this into $c^2(K_a)_r/(d+1)=2uB(v+u+(d-1)B)-(u+v-B)B_r$ gives strict positivity.`,
    t`对积分式求导得 ${radial} 在零点附近 ${proof} 由屏障 $B=1/d$ 及 $B_r=0$ 时 $B_{rr}>0$，得 $0<B<1/d$ 且 $B_r>0$。又有 ${tests} 故 $B_{rr}<0$，由凹性知 $uB$ 递减，而 $(\log c)_r=(d-1)B$ 说明 $c$ 递增。比较 $2B$ 和 $\tanh r=v-u$，在相等处两者导数之差为 $2-d$，$d=2$ 时两者恒等，故 $2B\le v-u$。设 $J=B_r/(2uB)$，则 $J(0)=1$，$J_r=2(d+1-J^2)u+2dJ(2B-v)$ 在 $J>1$ 时严格为负。故 $B_r\le2uB$。代入 $c^2(K_a)_r/(d+1)=2uB(v+u+(d-1)B)-(u+v-B)B_r$ 即知导数严格为正。`,[],eq(t`$B_r>0,\ B_{rr}<0$`));
  }else if(g2){
   put('odeSource',t`Foscolo–Haskins–Nordström, Theorem C. Only the complete AC metric at the critical parameter is used. The principal orbit is a finite quotient of $\mathrm{SU}(2)^2$.`,t`采用 Foscolo–Haskins–Nordström 定理 C 中临界参数的完备 AC 分支，主轨道为 $\mathrm{SU}(2)^2$ 的有限商。`,[1],eq('FHN · Thm. C'));
   local(t`Use a $\Gamma_{p+q}$-invariant inner product on $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$. Keep the off-diagonal terms. The torsion-free $G_2$ equations select the trajectory among Einstein solutions.`,t`在 $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$ 上取 $\Gamma_{p+q}$ 不变内积，保留非对角项。无挠 $G_2$ 方程在 Einstein 解中选定轨线。`,eq(t`$H'=-\operatorname{tr}L^2$`));
   operator(put,[t`Here $\mathfrak h=0$. Restricted holonomy places the image in $\mathfrak g_2=\Lambda^2_{14}$, so $\Lambda^2_7$ is annihilated by symmetry.`,t`此处 $\mathfrak h=0$。由限制完整群，像含于 $\mathfrak g_2=\Lambda^2_{14}$，由对称性 $\Lambda^2_7$ 在核中。`],eq(t`$\dim\ker\mathcal R\ge7$`));
   planes(put,[t`$H>0$ and $H$ decreases since $H'=-|L|^2$ and the end is conical. Thus $\operatorname{tr}A=0$.`,t`由 $H'=-|L|^2$ 和锥端渐近性知 $H>0$ 且递减。径向曲率之和为 $\operatorname{tr}A=0$。`],eq(t`$\operatorname{tr}A=0$`));
   put('odeTip',t`The $S^2\times S^3$ singular orbit has codimension two. Its tube density is $Cs(1+O(s^2))$ by circle invariance, hence $H=1/s+O(s)$ while ambient curvature stays bounded.`,
    t`奇异轨道 $S^2\times S^3$ 的余维为二。由圆周对称性，管状邻域体积密度为 $Cs(1+O(s^2))$，故 $H=1/s+O(s)$，环境曲率有界。`,[],eq(t`$H=1/s+O(s)$`));
  }
  if(rf){
   if(!st)put('odeProof',t`Tracing $A$ gives $-H'-\operatorname{tr}L^2=0$. More generally $\operatorname{tr}\mathcal R=R/2=0$, so a nonzero curvature operator has both signs. The same argument applies to sectional curvatures because their values determine the tensor.`,t`取迹得 $\operatorname{tr}A=-H'-\operatorname{tr}L^2=0$。另有 $\operatorname{tr}\mathcal R=R/2=0$，故非零曲率算子有两种符号。截面曲率能决定整个张量，同样有两种符号。`,[],eq(t`$\operatorname{tr}\mathcal R=0$`));
   put('odeRange',t`Both global sectional extrema are attained, one negative and one positive. The same holds for the extreme operator eigenvalues. Indeed nonflatness gives both signs somewhere, while all curvatures vanish uniformly at infinity. The trace of the operator is zero, so any nonflat point gives both signs.`,
    t`全局截面曲率最大值为正、最小值为负，均可取到。曲率算子两端特征值同理。非平坦性保证某处存在两种符号，而无穷远处曲率一致趋零。算子迹为零，故每个非平坦点均有两种符号。`,[],eq(t`$\min K<0<\max K$`));
   put('odeEnd',t`With the unit cone link $Y$, smooth AC convergence gives $s^2\mathcal R=0\oplus(\mathcal R_Y-I)+o(1)$ in asymptotically conical frames. In particular the radial curvatures are $o(s^{-2})$.`,t`记单位锥截面为 $Y$，由光滑 AC 收敛，在渐近锥标架中 $s^2\mathcal R=0\oplus(\mathcal R_Y-I)+o(1)$，特别地径向曲率为 $o(s^{-2})$。`,[],eq(t`$K_{\rm rad}=o(s^{-2})$`));
   return;
  }

  const br=ref('Brendle · Einstein manifolds with nonnegative isotropic curvature are locally symmetric','https://arxiv.org/abs/0812.0335');
  if(nk){
   put('odeSource',t`Only the inhomogeneous Foscolo–Haskins examples on $S^6$ and $S^3\times S^3$ are treated here. Use their orbit types and the $G_2$ cone description. We also use Brendle’s local symmetry theorem.`,t`此处仅讨论 Foscolo–Haskins 在 $S^6$ 和 $S^3\times S^3$ 上构造的非齐性例子。采用其轨道类型、$G_2$ 锥描述及 Brendle 的局部对称性定理。`,[1,br],eq('Foscolo–Haskins · Brendle'));
   local(t`Use the full invariant orbit metric on $\mathrm{SU}(2)^2/\Delta\mathrm U(1)$. The nearly Kähler equations for $h=g/10$ select the trajectory. Since $H'<0$, there is exactly one orbit of maximal volume.`,t`取 $\mathrm{SU}(2)^2/\Delta\mathrm U(1)$ 上完整的不变轨道度量，用 $h=g/10$ 的近 Kähler 方程选取轨线。因 $H'<0$，恰有一条体积最大的轨道。`,eq(t`$H'=-1/2-|L|^2$`));
   operator(put,[t`The eigenvalue $1/10$ has multiplicity at least seven, on the fundamental form and the real anti-invariant two-forms.`,t`基本二形式及实反不变二形式均对应特征值 $1/10$，故重数至少为七。`],eq(t`$\operatorname{mult}(1/10)\ge7$`));
   planes(put,[t`For each unit vector, the average over planes containing it is $1/10$. Failure of weak PIC does not by itself imply negative real sectional curvature.`,t`固定单位向量，含该向量的所有截面曲率的平均值为 $1/10$。弱 PIC 不成立本身不足以推出实截面曲率有负值。`],eq(t`$\overline K=1/10$`));
   put('odeRange',t`On each of these compact simply connected inhomogeneous examples, $\min K<1/10<\max K$. Otherwise the average would force constant curvature. Weak PIC fails by Brendle’s theorem, since local symmetry here would imply homogeneity. Hence $\min\operatorname{spec}\mathcal R<0$ somewhere.`,
    t`这两个紧致单连通非齐性例子均满足 $\min K<1/10<\max K$，否则由平均值必为常曲率。若弱 PIC 成立，由 Brendle 定理可得局部对称，进而齐性，矛盾。因此某处曲率算子有负特征值。`,[],eq(t`$\min K<1/10<\max K$`));
   put('odeProof',t`At cone radius one, $\mathcal R_{\rm cone}=0\oplus(\mathcal R_h-I)$. Holonomy in $G_2$ makes the operator vanish on contractions of the parallel three-form with vectors. Their tangential projections span the fundamental form and the six real contractions of the complex volume form’s real part. Finally $\mathcal R_g=\mathcal R_h/10$.`,
    t`在锥半径为一处，$\mathcal R_{\rm cone}=0\oplus(\mathcal R_h-I)$。完整群含于 $G_2$，故算子在平行三形式与向量缩并所得的二形式上为零。其切向投影张成基本二形式及复体积形式实部的六个独立缩并。最后 $\mathcal R_g=\mathcal R_h/10$。`,[],eq(t`$\mathcal R_{\rm cone}=0\oplus(\mathcal R_h-I)$`));
   put('odeTip',t`For a singular sphere of dimension $k=2,3$, the leading mean curvature in inward distance $x$ with inward normal is $(5-k)/x+O(1)$. The ambient curvature extends smoothly.`,
    t`对维数 $k=2,3$ 的奇异球轨道，以向内距离 $x$ 和向内法向计算，平均曲率为 $(5-k)/x+O(1)$。环境曲率光滑延拓。`,[],eq(t`$H_{\rm in}\sim(5-k)/x$`));
  }else{
   const chi=ref('H. Chi · Non-existence of cohomogeneity one Einstein metrics of two summands, §2, (2.1)–(2.4)','https://arxiv.org/pdf/2505.06631#page=3');
   put('odeSource',t`Only Chi’s two-summand sphere fibrations with a collapsing round fibre are considered, within the existence regime. The second paper supplies the ODE normalization only. Brendle’s theorem is used conditionally.`,t`只讨论 Chi 存在性范围内、圆球纤维塌缩的双分量模型。另一篇 Chi 论文仅用于核对方程归一化。Brendle 定理只按其适用条件使用。`,[1,chi,br],eq('H. Chi · (2.1)–(2.4)'));
   const fm=t`$\ell_i=f_i'/f_i$, $H=d_1\ell_1+d_2\ell_2$, $\ell_i'=r_i-H\ell_i-1/2$, $r_1=(d_1-1)/f_1^2+\alpha f_1^2/f_2^4$, $r_2=(d_2-1)/f_2^2-(2d_1/d_2)\alpha f_1^2/f_2^4$`;
   local(t`Write $\alpha$ for Chi’s structural constant, $f_1,f_2$ for fibre and base lengths. Then ${fm}.`,t`记 Chi 的结构常数为 $\alpha$，纤维与底空间长度因子为 $f_1,f_2$。则 ${fm}。`,eq(t`$\ell_i'=r_i-H\ell_i-1/2$`));
   operator(put,['The structural triple determines the orbit Ricci tensor. The full operator calculation also uses the Lie brackets.','结构三元组决定轨道 Ricci 张量，计算整个曲率算子还需要李括号。'],eq(t`$A_i=-f_i''/f_i$`));
   planes(put,[t`$K_i=K(N,e_i)=-f_i''/f_i$, $K_{\rm fibre}=(1-(f_1')^2)/f_1^2$ for vertical planes.`,t`$K_i=K(N,e_i)=-f_i''/f_i$，纤维内截面满足 $K_{\rm fibre}=(1-(f_1')^2)/f_1^2$。`],eq(t`$d_1K_1+d_2K_2=1/2$`));
   put('odeRange',t`On the compact interval $\min K_1=(1/2-d_2\max K_2)/d_1$ and conversely with min and max reversed. If $f_2$ is nonconstant, the radial $K_2$ takes both signs since $f_2'$ vanishes at both ends. Nonlocal symmetry, when verified, excludes weak PIC by Brendle’s theorem.`,t`紧区间上 $\min K_1=(1/2-d_2\max K_2)/d_1$，互换极大极小亦成立。若 $f_2$ 非常数，两端 $f_2'=0$ 保证 $K_2$ 取两种符号。若已验证并非局部对称，则由 Brendle 定理排除弱 PIC。`,[],eq(t`$\min K_1=(1/2-d_2\max K_2)/d_1$`));
   put('odeProof',t`For inward distance $x$, $f_1=x+O(x^3)$, $f_2=b+cx^2+O(x^4)$. The horizontal equation gives $2(d_1+1)c/b=(d_2-1)/b^2-1/2$. The vertical curvature follows from the trace of $A$.`,
    t`设向内距离为 $x$，则 $f_1=x+O(x^3)$，$f_2=b+cx^2+O(x^4)$。水平方程给出 $2(d_1+1)c/b=(d_2-1)/b^2-1/2$。另一组径向曲率由 $A$ 的迹确定。`,[],eq(t`$K_2(0)=-2c/b$`));
   put('odeTip',t`At either singular orbit with base length $b$, $K_2=[1/2-(d_2-1)/b^2]/(d_1+1)$ changes sign at $b^2=2(d_2-1)$. Meanwhile $K_1=(1/2-d_2K_2)/d_1$. These values have $O(x^2)$ corrections.`,t`每端设底空间长度因子为 $b$，则 $K_2=[1/2-(d_2-1)/b^2]/(d_1+1)$ 在 $b^2=2(d_2-1)$ 两侧异号，另有 $K_1=(1/2-d_2K_2)/d_1$。向内展开的修正量均为 $O(x^2)$。`,[],eq(t`$K_2>0\iff b^2>2(d_2-1)$`));
  }
 });
})();
