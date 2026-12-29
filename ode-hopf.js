/* Real connection metrics. All two-form products are in orthonormal frames.
   The signs of the off-diagonal entries correspond to the orientations specified. */
(()=>{
const t=String.raw, eq=s=>[s,s],add=window.AtlasODE.add;
const criterion=[
 t`For any smooth scalar branch $Q$ with a finite end limit, the exact infimum and supremum are the least and greatest of $Q(0),Q(\infty)$ and the values at interior zeros of $Q'$. A limit alone need not be attained. For the scalar curvature use $R'=2f'\rho_s$, for a diagonal Ricci value $\rho_i=\lambda-f'H_i$ use $\rho_i'=-f''H_i-f'H_i'$. For ordered eigenvalues also include crossings. At simple eigenvalues the characteristic polynomial and its partial distance derivative vanish together at stationary points. Apply this test along each radial ray. Global bounds also require taking infima and suprema over base points and, for sectional curvature, over two-planes. The profile still has to be determined.`,
 t`若光滑标量分支 $Q$ 有有限末端极限，则在 $Q(0),Q(\infty)$ 和内点 $Q'=0$ 处的函数值中取最小、最大，即得下确界、上确界。仅由末端极限给出的界未必达到。标量曲率用 $R'=2f'\rho_s$，对角 Ricci 值 $\rho_i=\lambda-f'H_i$ 用 $\rho_i'=-f''H_i-f'H_i'$。排序后的特征值还要计入交点。简单特征值驻点处特征多项式和它对距离的偏导同时为零。以上判据逐条径向射线使用，仍需求解剖面。求全局上下确界还须遍历底空间各点，截面曲率还须遍历各二平面。`];
add('appleton-steady-four appleton-steady-bundle appleton-steady-nut stolarski-steady wink-line-expander wink-sphere-line wink-many-fano wink-lpp',(put,ref,slug,r)=>{
 const nut=slug==='appleton-steady-nut',ap=slug.startsWith('appleton'),st=slug==='stolarski-steady',expand=['wink-line-expander','wink-sphere-line'].includes(slug);
 const name=ap?'Appleton':st?'Stolarski':'Wink';
 const litEn=nut?'The Taub–NUT-like branch has a smooth point and a bounded Hopf radius.':ap?'The noncollapsed steady branch closes over a divisor and has a paraboloidal end.':st?'The construction uses a circle connection over a positive Kähler–Einstein manifold. It distinguishes paraboloid and cigar-paraboloid asymptotics.':expand?'Wink constructs complete expanders with a collapsing circle. The conical calculation below is conditional on the specified asymptotics.':'Wink constructs complete steady metrics. The additional hypotheses of the end estimates must be checked separately.';
 const litZh=nut?'Taub–NUT 型分支在一点光滑闭合，Hopf 圆半径有界。':ap?'非塌缩稳态分支在除子处闭合，具有抛物型末端。':st?'文献使用正 Kähler–Einstein 流形上的圆联络，区分抛物型和雪茄乘抛物型渐近。':expand?'Wink 构造了圆塌缩的完备膨胀子。下列锥端计算以所列渐近条件为前提。':'Wink 构造了完备稳态度量。使用末端估计时须另行核对附加假设。';
 put('odeSource',litEn,litZh,[1],eq(name));
 const scale=expand?t`$\lambda=-1/2$`:t`$\lambda=0$`;
 const norm=nut?t`$q_1=2,\ \mu_1=2m,\ d_1=2m-2$`:t`$a'(0)=1$`;
 const base=t`$g=ds^2+a^2\eta^2+\sum_i b_i^2g_i,\ d\eta=\sum_i q_i\omega_i,\ \mathrm{Ric}_{g_i}=\mu_i g_i$. ${norm}.`;
 const sys=t`$H_0=a'/a,\ H_i=b_i'/b_i,\ t_i=q_i a/(2b_i^2),\ \xi=H_0+\sum_i d_iH_i-f'$. $r_0=\sum_i d_i t_i^2,\ r_i=\mu_i/b_i^2-2t_i^2$. $H_j'=r_j-\lambda-\xi H_j,\ \xi'=-\lambda-H_0^2-\sum_i d_iH_i^2$.`;
 put('odeSystem',t`Use a circle of period $2\pi$ with connection normalized on its generator. ${base} Here $d_i$ is the real dimension, $\omega_i(X,Y)=g_i(J_iX,Y)$. Set $q_i=0$ on an untwisted factor. With ${scale}, the orbit Ricci values and equations for $j=0,i$ are ${sys}`,
 t`取周期 $2\pi$ 的圆，联络在圆生成元上取一。${base} 这里 $d_i$ 为实维数，$\omega_i(X,Y)=g_i(J_iX,Y)$，无扭曲因子取 $q_i=0$。取 ${scale}，轨道 Ricci 值和 $j=0,i$ 的径向方程为 ${sys}`,[],eq(scale+t` $H_j'=r_j-\lambda-\xi H_j$`));
 const ric=t`$U_j=-H_j'-H_j^2$, $\rho_s=U_0+\sum_i d_iU_i=\lambda-f''$, $\rho_j=\lambda-f'H_j$. $R=\rho_s+\rho_0+\sum_i d_i\rho_i$, $|\mathrm{Ric}|^2=\rho_s^2+\rho_0^2+\sum_i d_i\rho_i^2$.`;
 put('odeRicci',ric+' The radial and vertical multiplicities are one each. Each base eigenvalue is counted with its factor dimension.',ric+' 径向、竖直重数各一，底空间各项以相应因子实维数为重数。',[],eq(t`$\rho_s=\lambda-f'',\quad\rho_j=\lambda-f'H_j$`));
 const cross=t`$D_i=t_i(H_i-H_0),\ V_i=t_i^2-H_0H_i,\ M_i=\begin{pmatrix}U_i&D_i\\D_i&V_i\end{pmatrix}$.`;
 const block=t`$p_i=\sqrt{d_i/2},\ w_i=p_it_i$. $M=\begin{pmatrix} U_0&(2p_iD_i)^T\\(2p_iD_i)&\mathrm{diag}(\mu_i/b_i^2-H_i^2-t_i^2)-2ww^T\end{pmatrix}$.`;
 const other=t`$\theta/b_i^2-H_i^2-t_i^2$`;
 put('odeOperator',t`${cross} Include the eigenvalues of $M_i$ each $d_i$ times. For $q_i=0$ this means the two diagonal values. Include one block on the radial-vertical form and the unit Kähler forms of the twisted factors only, ${block} On each twisted factor take ${other} for each intrinsic primitive $(1,1)$ eigenvalue $\theta$, and $t_i^2-H_i^2$ with multiplicity $d_i(d_i-2)/4$. On an untwisted factor use its entire intrinsic spectrum shifted to $\theta/b_i^2-H_i^2$. Between two twisted factors take $-H_iH_l\pm t_it_l$, each $d_id_l/2$ times. Otherwise take $-H_iH_l$ with multiplicity $d_id_l$.`,
 t`${cross} 加入各 $M_i$ 的两个特征值，各计 $d_i$ 次。$q_i=0$ 时即对角元。径向与竖直的楔积和所有扭曲因子的单位 Kähler 形式构成一块 ${block} 对每个扭曲因子，内蕴本原实 $(1,1)$ 特征值 $\theta$ 给出 ${other}，另有重数 $d_i(d_i-2)/4$ 的 $t_i^2-H_i^2$。无扭曲因子的全部内蕴谱变为 $\theta/b_i^2-H_i^2$。两个扭曲因子之间取 $-H_iH_l\pm t_it_l$，各计 $d_id_l/2$ 次，其余因子对取 $-H_iH_l$，重数 $d_id_l$。`,[],eq(t`$M_i=\begin{pmatrix}U_i&D_i\\D_i&V_i\end{pmatrix}$`));
 const sect=t`$K(X,Y)=\sum_i b_i^{-2}\langle\mathcal R_i(X_i\wedge Y_i),X_i\wedge Y_i\rangle-\det(H|_{\mathrm{plane}})-3(\sum_i t_i\langle J_i X_i,Y_i\rangle)^2$.`;
 put('odePlanes',t`On a horizontal orthonormal pair, project onto the factors in unit frames. With $H$ the shape form, ${sect} Radial and vertical planes with a base direction give $U_i,V_i$. For all other planes use the Rayleigh quotient of the full blocks on unit simple forms $z$, that is $z\wedge z=0$. Each $M_i$ contributes to operator negativity if either diagonal is negative or $U_iV_i<D_i^2$. A negative block eigenvalue need not come from a plane.`,
 t`对水平正交单位向量对，按单位标架投影到各因子，记形算子对应的二次型为 $H$，则 ${sect} 径向或竖直方向与底方向组成的平面分别给出 $U_i,V_i$。任意平面取完整分块矩阵在单位简单二形式 $z$ 上的 Rayleigh 商，约束为 $z\wedge z=0$。若 $M_i$ 任一对角元为负或 $U_iV_i<D_i^2$，则有负算子特征值。该特征值未必由平面实现。`,[],['Horizontal planes and the simplicity constraint','水平平面及简单二形式约束']);
 const pf=t`$\nabla_X T=t_iJ_iX,\ \langle\nabla_XY,T\rangle=-t_i\omega_i(X,Y)$`;
 const hor=t`$\bigoplus b_i^{-2}\mathcal R_i-\Lambda^2H-\Lambda^2J_t-2\Omega_t\otimes\Omega_t$`;
 put('odeProof',t`Let $N=\partial_s$, $T$ the unit vertical vector. In basic orthonormal frames ${pf}, with the Kähler form in unit components. Since $t_i'=(H_0-2H_i)t_i$, the $N\wedge X,T\wedge J_iX$ entry is $D_i$. The $N\wedge T,X\wedge J_iX$ entry is $2D_i$. Gauss and the circle connection give the horizontal block ${hor}, with $J_t=\oplus t_i J_i$ zero on untwisted factors and $\Omega_t=\langle J_t\cdot,\cdot\rangle$. Diagonalize the invariant and anti-invariant pieces. Tracing gives $2\mathrm{tr}\,\mathcal R=R$, $4\mathrm{tr}(\mathcal R^2)=|\mathrm{Rm}|^2$.`,
 t`记 $N=\partial_s$，$T$ 为单位竖直向量。用基本正交单位标架，Kähler 形式取单位标架下分量，则 ${pf}。因 $t_i'=(H_0-2H_i)t_i$，$N\wedge X,T\wedge J_iX$ 间的元为 $D_i$，$N\wedge T,X\wedge J_iX$ 间为 $2D_i$。Gauss 公式和圆联络给出水平块 ${hor}，其中 $J_t=\oplus t_i J_i$ 在无扭曲因子上取零，$\Omega_t=\langle J_t\cdot,\cdot\rangle$。再分不变与反不变部分对角化。收缩给出 $2\mathrm{tr}\,\mathcal R=R$ 及 $4\mathrm{tr}(\mathcal R^2)=|\mathrm{Rm}|^2$。`,[],['Mixed entries from the connection','由联络计算混合矩阵元']);

 if(nut){
  const tip=t`$A=a'''(0),\ B=b'''(0),\ A<B,\ F=f''(0)=A+(2m-2)B<0$. $U_0=-A+O(s^2)$, $U_1,V_1=-B+O(s^2)$, $D_1=(B-A)/3+O(s^2)$.`;
  put('odeTip',tip+t` At the point all Ricci eigenvalues are $-F$. By unitary symmetry rotate one unit vector into the radial direction. The second vector has squared Hopf component $x\in[0,1]$, giving $K=-B+(B-A)x$. Thus the tip is strictly positively curved exactly for $B<0$.`,
  tip+t` 极点的 Ricci 特征值均为 $-F$。酉对称性允许把一向量转到径向。另一单位向量的 Hopf 分量平方为 $x\in[0,1]$，得 $K=-B+(B-A)x$。故极点严格正截面曲率当且仅当 $B<0$。`,[],eq(t`$K(0)\in[-B,-A]$`));
 }else{
  const bolt=t`$B_i=b_i(0)>0,\ F=f''(0)$, $\sigma_i=(\mu_i/B_i^2-\lambda)/2$, $\kappa=\lambda-F+\sum_i d_i\sigma_i$. $a=s-\kappa s^3/6+O(s^5)$, $b_i=B_i(1+\sigma_i s^2/2+O(s^4))$. $U_0=\kappa+O(s^2)$, $U_i,V_i=-\sigma_i+O(s^2)$, $D_i=-q_i/(2B_i^2)+O(s^2)$.`;
  put('odeTip',bolt+t` Substitute odd and even series in the orbit equations. The mixed eigenvalues at the divisor are $-\sigma_i\pm |q_i|/(2B_i^2)$. The larger is positive precisely for $|q_i|>\mu_i-\lambda B_i^2$. Every normal-base coordinate plane has negative curvature. The divisor has positive scalar curvature intrinsically and supplies a positive plane.`,
  bolt+t` 将奇偶级数代入轨道方程。除子处的混合块特征值是 $-\sigma_i\pm |q_i|/(2B_i^2)$，大者为正当且仅当 $|q_i|>\mu_i-\lambda B_i^2$。法向与底方向构成的坐标平面均为负曲率，除子内蕴标量曲率正，故有正曲率平面。`,[],eq(t`$\mathrm{spec}\,M_i(0)=-\sigma_i\pm |q_i|/(2B_i^2)$`));
  r.signs.sectional=r.signs.operator='mixed';
 }
 const bound=expand?t`$n=2+\sum_i d_i,\ R(0)=-n/2-2F,\ \rho_s(0)=\rho_0(0)=-1/2-F,\ \rho_i(0)=-1/2$.`:nut?t`$0<R\le-2mF$`:t`$0<R\le -2F$`;
 put('odeRange',bound+(expand?' The normal Ricci sign changes at the parameter −1/2 and the bolt scalar sign at −n/4. ':'. The maximum occurs at the critical orbit. '+(nut?'':t`Normalizing $R(0)=1$ fixes $F=-1/2$. `))+criterion[0],bound+(expand?' 法向 Ricci 符号的参数阈值为 −1/2，奇异轨道标量曲率的阈值为 −n/4。':' 最大值在临界轨道处取得。'+(nut?'':t`归一化为 $R(0)=1$ 时，$F=-1/2$。`))+criterion[1],[],eq(bound));
 if(expand){
  const end=t`$a/s\to c_0>0,\ b_i/s\to c_i>0,\ a'\to c_0,\ b_i'\to c_i,\ \xi/s\to1/2$. $s t_i\to T_i=q_i c_0/(2c_i^2)$, $s^2D_i\to0$, $s^2V_i\to T_i^2-1$. $P_j=\lim s^2r_j-(n-2)$, $s^4U_j\to2P_j$, $s^2\rho_j\to P_j$, $s^2R\to P_0+\sum_i d_iP_i$.`;
  const ode=t`$U_j'+(\xi-H_j)U_j=H_j(H_j^2-\sum_l d_lH_l^2-r_j)-r_j'$`;
  put('odeEnd',t`Assume ${end} The first four limits and the limit of $\xi/s$ are hypotheses. Differentiation gives ${ode} with $d_0=1$ included. Its right side is $(P_j+o(1))/s^3$ by the explicit orbit Ricci formulas. Compare the integrating factor integral with that factor divided by $s^4$. A zero coefficient gives no sign.`,
  t`条件及展开为 ${end} 头四个极限及 $\xi/s$ 的极限为前提。微分得 ${ode}，求和含 $d_0=1$。由显式轨道 Ricci 公式知右端为 $(P_j+o(1))/s^3$。用积分因子乘方程后，将积分与积分因子除以 $s^4$ 比较。首项为零时不能据此定号。`,[],['Conditional conical expansion','给定可微锥端下的展开']);
 }else{
  const big=t`$a^2/s,\ b_i^2/s\to\text{positive constants}$`;
  const broad=t`$sH_j\to1/2,\ s^2U_j\to1/4,\ s\rho_j\to L/2,\ s^{3/2}D_i\to0,\ sV_i\to\lim st_i^2$.`;
  const small=t`$a\to A_*>0,\ b_i^2/s\to2\mu_i/L,\ T_i=q_i A_*L/(4\mu_i),\ P=\sum_i d_iT_i^2/L$. $sH_i\to1/2,\ s^2U_i\to1/4,\ s^2H_0\to P,\ s^3U_0\to2P,\ s^2V_i\to T_i^2,\ s^2D_i\to T_i/2$.`;
  const proof=t`$H_j''+\xi H_j'=r_j'-\xi'H_j$`;
  const wide=!nut&&(ap||st),thin=!ap||nut;
  put('odeEnd',t`Take $\xi\to L=\sqrt{R+(f')^2}>0$. `+(wide?t`If ${big} and $sr_j\to L/2$ then ${broad} `:'')+(thin?t`In the bounded circle regime assume ${small} Here the first two limits specify the regime. `:'')+t`Use the integrating factor first on $H_j'+\xi H_j=r_j$, then on ${proof}. For a power forcing $(c+o(1))s^{-p}$, division by the integrating factor and l’Hôpital give leading coefficient $c/L$. Derivatives of $r_j$ follow from $t_i'=(H_0-2H_i)t_i$.`,
  t`取 $\xi\to L=\sqrt{R+(f')^2}>0$。`+(wide?t`若 $a^2/s,b_i^2/s$ 分别趋于正常数且 $sr_j\to L/2$，则 ${broad} `:'')+(thin?t`圆半径有界分支的条件及展开为 ${small} 其中前两个极限为假设。`:'')+t`先对 $H_j'+\xi H_j=r_j$，再对 ${proof} 用积分因子。对右端 $(c+o(1))s^{-p}$，除以积分因子后用洛必达法则得同阶系数 $c/L$。$r_j$ 的导数由 $t_i'=(H_0-2H_i)t_i$ 给出。`,[],['Limits for the indicated end regimes','在所列末端条件下的极限']);
 }
});

add('page',(put,ref)=>{
 const id=ref('Hennigar, Kunduri, Sievers & Wang · Equations (2.1)–(2.6)','https://arxiv.org/pdf/2412.19879#page=2');
 put('odeSource','The Page metric, circle period and Einstein normalization are taken from the displayed coordinate formulas of Hennigar and collaborators.','Page 度量、圆周周期及 Einstein 归一化采用 Hennigar 等人的坐标公式。',[id],eq('Hennigar–Kunduri–Sievers–Wang'));
 const sys=t`$\nu^4+4\nu^3-6\nu^2+12\nu-3=0,\ 0.281<\nu<0.282,\ -1\le x\le1$. $S=6(1+\nu^2)$, $A=(3-\nu^2-\nu^2(1+\nu^2)x^2)(1-x^2)/(1-\nu^2x^2)$, $B=(1-\nu^2x^2)/(3+6\nu^2-\nu^4)$. $dx/ds=\sqrt{A/S}$, $a=\sqrt{SA}/(3+\nu^2)$, $b=\sqrt{SB}$.`;
 put('odeSystem',sys+t` Then $g=ds^2+a^2(d\psi+\cos\theta\,d\phi/2)^2+b^2g_{S^2}$ with circle period $2\pi$. The radial Einstein equation is $-a''/a-2b''/b=1/2$.`,sys+t` 此时 $g=ds^2+a^2(d\psi+\cos\theta\,d\phi/2)^2+b^2g_{S^2}$，圆周周期为 $2\pi$。径向 Einstein 方程为 $-a''/a-2b''/b=1/2$。`,[],eq(t`$dx/ds=\sqrt{A/S}$`));
 put('odeRicci','All four eigenvalues equal one half. The scalar curvature is two.','四个特征值均为二分之一，标量曲率为二。',[],eq(t`$\mathrm{Ric}=g/2,\ R=2$`));
 const spec=t`$c=(1-\nu^2)^2/(3(1+\nu^2))$, $p_\pm=c/(1\pm\nu x)^3$. $L_\pm=1/6+p_\pm$, $l_\pm=1/6-p_\pm/2$.`;
 put('odeOperator',spec+t` Each Hodge block has spectrum $L_\pm,l_\pm,l_\pm$. Its repeated eigenvalue is negative precisely for $p_\pm>1/3$.`,spec+t` 两个 Hodge 块的谱分别为 $L_\pm,l_\pm,l_\pm$。二重特征值为负当且仅当 $p_\pm>1/3$。`,[],eq(t`$L_\pm^{[1]},\, l_\pm^{[2]}$`));
 const plane=t`$P(x)=p_++p_-$, $I(x)=[1/6-P(x)/4,\ 1/6+P(x)/2]$.`;
 put('odePlanes',plane+t` A unit two-form is simple exactly when both Hodge projections have norm $1/\sqrt2$. Their directions are independent. Thus $K$ fills $I(x)$ and some plane is negative precisely for $P(x)>2/3$.`,plane+t` 单位二形式简单当且仅当两个 Hodge 投影的范数均为 $1/\sqrt2$，两者方向独立。故 $K$ 取遍 $I(x)$。存在负曲率平面当且仅当 $P(x)>2/3$。`,[],eq(t`$K(x)\in I(x)$`));
 put('odeRange',t`$P$ is even and strictly increases in $|x|$. Hence the global interval is $I(1)$, with both signs and both extrema on the two divisors. For the full individual eigenvalue ranges let $p$ run from $c/(1+\nu)^3$ to $c/(1-\nu)^3$ in the two affine formulas above.`,
 t`$P$ 为偶函数且随 $|x|$ 严格递增。故全局值域为 $I(1)$，正负兼有，最大和最小值在两个除子上都取到。将 $p$ 从 $c/(1+\nu)^3$ 到 $c/(1-\nu)^3$ 代入上面的两个仿射表达式，即得每个特征值的完整值域。`,[],eq(t`$K(M)=I(1)$`));
 const pf=t`$U=-a''/a=-A_{xx}/(2S)$, $D=a(b'/b-a'/a)/(4b^2)$.`;
 put('odeProof',pf+t` The connection gives off-diagonal entries $2D,-D,-D$ after a choice of orientation, pairing each radial two-form with its Hodge dual. Einstein symmetry gives equal diagonal entries in each pair. Substitution yields $\{U+2D,U-2D\}=\{L_+,L_-\}$. The other two diagonal values in each Hodge block agree by circle symmetry and the trace is $1/2$.`,pf+t` 选择定向后，圆联络给出各径向二形式与其 Hodge 对偶间的非对角元 $2D,-D,-D$。Einstein 条件给出每对对角元相等。代入得 $\{U+2D,U-2D\}=\{L_+,L_-\}$。由圆对称性每个 Hodge 块的另两项相同，且迹为 $1/2$。`,[],['Hodge decomposition and the Einstein trace','Hodge 分解与 Einstein 迹']);
 const tip=t`$1-|x|=(3+\nu^2)s_*^2/(2S)+O(s_*^4)$.`;
 put('odeTip',tip+' Use distance from the nearer divisor and substitute in the rational formulas above. There is no infinite end.',tip+' 以到较近除子的距离为变量，代入上述有理式即得各量展开。流形紧致。',[],eq(tip));
});

add('buttsworth-steady donovan-r4 donovan-line',(put,ref,slug,r)=>{
 const point=slug==='donovan-r4',steady=slug==='buttsworth-steady';
 put('odeSource',steady?'Buttsworth constructs the triaxial steady branch and describes its limiting dynamical variables in Theorems 7 and 8.':'Donovan gives the triaxial equations, smoothness conditions and conical ends of the non-Einstein expanders. Here only those expanders are considered.',steady?'Buttsworth 构造三轴稳态分支，定理 7 和 8 给出动力系统变量的极限。':'Donovan 给出三轴方程、光滑条件与非 Einstein 膨胀子的锥端。此处仅讨论非 Einstein 分支。',[1],eq(steady?'Buttsworth':'Donovan'));
 const sys=t`$[X_j,X_k]=2X_i,\ e_i=X_i/a_i,\ x_i=2a_i/(a_ja_k),\ H_i=a_i'/a_i$, $r_i=(x_i^2-(x_j-x_k)^2)/2,\ \xi=\sum H_i-f'$. $H_i'=r_i-\lambda-\xi H_i,\ \xi'=-\lambda-\sum H_i^2$.`;
 put('odeSystem',sys+t` Indices are cyclic. The factor two normalizes the round sphere to curvature one. Double the metric radii when converting from a frame with bracket coefficient one. `+(steady?'Use zero soliton constant.':'Use soliton constant −1/2.'),sys+t` 指标循环，括号中的二将圆球归一为曲率一。若原文标架括号系数为一，转换时半径乘二。`+(steady?'孤立子常数为零。':'孤立子常数为 −1/2。'),[],eq(t`$H_i'=r_i-\lambda-\xi H_i$`));
 const ric=t`$U_i=-H_i'-H_i^2,\ V_i=(r_j+r_k-r_i)/2-H_jH_k$. $\rho_s=\sum U_i,\ \rho_i=U_i+V_j+V_k=\lambda-f'H_i,\ R=2\sum(U_i+V_i)$.`;
 put('odeRicci',ric+' Each of the four Ricci values is counted once.',ric+' 四个 Ricci 值各计一次。',[],eq(t`$\rho_s=\lambda-f'',\quad\rho_i=\lambda-f'H_i$`));
 const op=t`$C_i=[x_i(2H_i-H_j-H_k)+(x_j-x_k)(H_k-H_j)]/2$. $M_i=\begin{pmatrix}U_i&C_i\\C_i&V_i\end{pmatrix}$.`;
 put('odeOperator',op+t` The basis pairs are $\partial_s\wedge e_i,e_j\wedge e_k$. Use both roots of $(z-U_i)(z-V_i)=C_i^2$ for each pair. Nonnegativity is equivalent to $U_i,V_i\ge0,\ U_iV_i\ge C_i^2$ for every i. The squared tensor norm is $4\sum(U_i^2+V_i^2+2C_i^2)$.`,
 op+t` 每对基为 $\partial_s\wedge e_i,e_j\wedge e_k$。每块取 $(z-U_i)(z-V_i)=C_i^2$ 的两根。算子非负等价于对每块都有 $U_i,V_i\ge0,\ U_iV_i\ge C_i^2$。张量范数平方为 $4\sum(U_i^2+V_i^2+2C_i^2)$。`,[],eq(t`$\bigoplus_{i=1}^3 M_i$`));
 const dual=t`$J=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $K_{\min}=\max_{u\in\mathbb R}\min_i\lambda_{\min}(M_i+uJ)$, $K_{\max}=\min_{u\in\mathbb R}\max_i\lambda_{\max}(M_i+uJ)$.`;
 const iff=t`$\bigcap_i[-C_i-\sqrt{U_iV_i},-C_i+\sqrt{U_iV_i}]\ne\varnothing$.`;
 put('odePlanes',dual+t` Thus $K\ge0$ precisely when $U_i,V_i\ge0$ and ${iff} Strict positivity requires positive diagonals and the analogous intersection with open intervals. Negate all blocks for the reversed sign.`,
 dual+t` 故截面曲率非负等价于 $U_i,V_i\ge0$ 且 ${iff} 严格正时要求对角元正且相应开区间交非空。反号判据将各块全部取负即可。`,[],['Exact interval via one real variable','用一个实变量计算精确区间']);
 const pr=t`$\Gamma_i=\langle\nabla_{e_i}e_j,e_k\rangle=(x_k-x_i+x_j)/2$, $C_i=-\Gamma_i'-H_i\Gamma_i$, $\sum C_i=0$.`;
 put('odeProof',pr+t` The matrices of the Hodge star are $J$. Its quadratic form vanishes exactly on simple forms, so adding $uJ$ preserves all plane values. The least eigenvalue tends to minus infinity at either end. At its maximum the star form on the lowest eigenspace has minimum at most zero and maximum at least zero, by the one-sided Rayleigh derivatives. A unit vector there therefore has zero star form and realizes the bound. Apply the same argument to the negative operator.`,
 pr+t` Hodge 星算子的各块为 $J$，其二次型恰在简单形式上为零，故加 $uJ$ 保持平面值。最小特征值在两端趋于负无穷。在最大点，由 Rayleigh 商的左右导数，星算子二次型在最小特征空间上最小值非正、最大值非负。故其中有单位向量使该型为零并实现此界。对负算子同理。`,[],['Codazzi and the Hodge star','Codazzi 方程和 Hodge 星算子']);
 const scalar=steady?t`$0<R\le -2f''(0)$`:point?t`$R(0)=-2-4f''(0)$`:t`$R(0)=-2-2f''(0)$`;
 put('odeRange',scalar+'. '+criterion[0],scalar+'。'+criterion[1],[],eq(scalar));
 if(point){
  const tip=t`$a_i=s-u_i s^3/6+O(s^5)$, $h=(\sum u_i)/3$. $U_i,V_i=u_i+O(s^2)$, $C_i=h-u_i+O(s^2)$.`;
  put('odeTip',tip+t` Thus the tip operator has $h$ three times and $2u_i-h$ once each. The sectional interval is $[\min u_i,\max u_i]$ by the Hodge decomposition.`,tip+t` 故极点算子谱为三重 $h$ 及各一重的 $2u_i-h$。由 Hodge 分解，截面值域为 $[\min u_i,\max u_i]$。`,[],eq(t`$u_i=-a_i'''(0)$`));
 }else{
  const tip=t`$a_1=ns+O(s^3)$, $a_2/b=1+u s+v s^2+O(s^3)$, $a_3/b=1-u s+w s^2+O(s^3)$. $V_1(0)=P=4/b^2+(1+16/n^2)u^2$, $U_1(0)=P-f''(0)$, $U_2(0)=V_2(0)=-2v$, $U_3(0)=V_3(0)=-2w$, $2(v+w)=P-\lambda$. $C_1(0)=2n/b^2-8u^2/n$, $C_{2,3}(0)=-C_1(0)/2\pm2(v-w)/n$.`;
  put('odeTip',tip+t` Here n is the absolute Euler number. Smoothness forces $u=0$ unless $n=4$ and $v=w$ unless $n=2$. These limits follow by substitution and the bolt Ricci values. Corrections are $O(s)$ or smaller. Since $P>0$ and $U_2+U_3=\lambda-P<0$ at the bolt, both sectional signs occur.`,
  tip+t` 这里 n 是 Euler 数的绝对值。除 $n=4$ 外 $u=0$，除 $n=2$ 外 $v=w$。将光滑展开代入并利用奇异轨道处 Ricci 值得到这些极限，误差为 $O(s)$ 或更小。奇异轨道处 $P>0$ 且 $U_2+U_3=\lambda-P<0$，故截面曲率正负兼有。`,[],eq(t`$P=V_1(0)>0,\quad U_2(0)+U_3(0)<0$`));
  r.signs.sectional=r.signs.operator='mixed';
 }
 const end=t`$a_i/s,a_i'\to c_i>0$, $d_i=2c_i/(c_j c_k)$, $T_i=(d_i^2-(d_j-d_k)^2)/2$. $s^4U_i\to2(T_i-2)$, $s^2V_i\to(T_j+T_k-T_i)/2-1$, $s^2C_i\to0$, $s^2\rho_i\to T_i-2$, $s^2R\to\sum(T_i-2)$.`;
 if(!steady)put('odeEnd',end+t` Differentiating yields $U_i'+(\xi-H_i)U_i=H_i(H_i^2-\sum H_j^2-r_i)-r_i'$. Multiply by the integrating factor. Since $\xi/s\to1/2$ and $s^3r_i'\to-2T_i$, comparison with that factor divided by $s^4$ gives the radial limit.`,
 end+t` 微分得 $U_i'+(\xi-H_i)U_i=H_i(H_i^2-\sum H_j^2-r_i)-r_i'$。乘积分因子。因 $\xi/s\to1/2$ 且 $s^3r_i'\to-2T_i$，与积分因子除以 $s^4$ 比较即得径向极限。`,[],eq(t`$s^4 U_i\to 2(T_i-2)$`));
 else put('odeEnd',t`For the trajectories of Theorem 8, $H_i\to0$ and $(x_1,x_2,x_3)$ tends up to permutation to $(l,l,0)$ with $l\ge0$ and finite $\xi$. Thus $r_i,U_i,V_i,C_i\to0$ by the equations. We give no uniform next term across the limiting regimes.`,
 t`对定理 8 的轨线，$H_i\to0$，$(x_1,x_2,x_3)$ 的极限经置换为 $(l,l,0)$，其中 $l\ge0$，且 $\xi$ 有限。代入方程得 $r_i,U_i,V_i,C_i\to0$。此处没有给出跨不同极限状态的统一下一阶。`,[],eq(t`$|\mathrm{Rm}|\to0$`));
});
})();
