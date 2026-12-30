/* Additional global curvature comparisons. Load after warped-bounds and ode-global. */
(()=>{
'use strict';
const t=String.raw,eq=s=>[s,s], add=AtlasODE.add;
function extend(r,k,en,zh,first=false){
 const f=r.fields[k]??=['','',[]];
 for(let i=0;i<2;i++){
  const text=i?zh:en;
  f[i]=(first?text+' '+f[i]:f[i]+' '+text).trim();
 }
}
const exp='positive-warped-expander negative-warped-expander ricci-flat-link-expander s1-r3-expander s2-r2-expander gomes-marrocos-expander';
add(exp,(put,ref,slug,r)=>{
 const gm=slug==='gomes-marrocos-expander',two=slug==='s2-r2-expander',flat=slug==='ricci-flat-link-expander',circle=slug==='s1-r3-expander',neg=slug==='negative-warped-expander';
 const auto=gm||two||flat||circle,nonpos=flat||circle||neg;
 if(nonpos){
  const scope=neg?['Assume $-1/2<T_i(0)\\le0$ on every surviving factor. ','假设各保留因子均满足 $-1/2<T_i(0)\\le0$。']:['',''];
  const aux=t`$X=H_1,\ Y_i=H_i\ (i>1),\ Z=\sum_{i>1}d_iY_i^2,\ F=T_1-(d-1)X^2-Z$.`;
  const id=t`$U_1'+(\xi-X)U_1=XF,\quad F'+2XF=2(d-1)XU_1+2\sum_{i>1}d_iY_i[U_i-(X-Y_i)Y_i]$.`;
  const cmp=t`$\rho_1=U_1+F-\sum_{i>1}d_iY_i(X-Y_i),\quad\rho_1'=X(w-\rho_1)-vU_1$.`;
  const text=[t`${scope[0]}Write $w=\rho_s$. Use ${aux} By $(X-Y_i)'+\xi(X-Y_i)=T_1-T_i\ge0$ we have $X>Y_i>0$. Since $U_i<0$ for $i>1$, the system ${id} preserves the region $F,U_1\le0$. Initially $F=(d-1)\kappa$ and $U_1=\kappa$. When $\kappa\le0$, both remain nonpositive by the curvature interval argument applied to the internal averages. Otherwise the first zero of $U_1$ has $F\le0$. Hence by ${cmp} any $\rho_1\ge0$ requires $U_1>0$ at a positive radius. A nonnegative interior maximum among all eigenvalues is now impossible for $\rho_1$ by its derivative, and for $w$ by its equation since each surviving $\rho_i<0$. Decay gives the sharp supremum and strictness.`,
  t`${scope[1]}记 $w=\rho_s$，${aux} 由 $(X-Y_i)'+\xi(X-Y_i)=T_1-T_i\ge0$ 得 $X>Y_i>0$。因 $i>1$ 时 $U_i<0$，方程组 ${id} 保持区域 $F,U_1\le0$。初值为 $F=(d-1)\kappa$ 和 $U_1=\kappa$。若 $\kappa\le0$，对内部块平均值应用曲率区间论证，二者保持非正。否则 $U_1$ 的首个零点满足 $F\le0$。故由 ${cmp} 可知正半径处 $\rho_1\ge0$ 必有 $U_1>0$。若所有特征值的非负最大值在内部取到，由 $\rho_1$ 的导数知不能由它取到。所有保留因子 $\rho_i<0$，故由 $w$ 的方程知也不能由 $w$ 取到。结合衰减性即得精确上确界及严格性。`];
  extend(r,'odeRadial',...text);
 }


 if(nonpos){
  const scope=neg?['Keep the nonpositive assumption on the surviving factors.','仍假设保留因子的 Einstein 常数非正。']:['',''];
  const critical=t`$D_1=0\ \Longrightarrow\ F=-4\mathcal A/x^4+o(x^{-4})>0$`;
  const extra=[t`${scope[0]} If $\kappa\le0$ then $U_1<0$ for $s>0$. Indeed $F<0$ there by $Z>0$ and the nonpositive average. Otherwise $U_1$ starts at its strict global maximum $\kappa$ by the same interval argument. It changes from positive to negative exactly once for $D_1<0$ and stays positive for $D_1\ge0$. At a first zero the invariant system above forces $F,U_1<0$ thereafter. Now use the radial limit and, at a zero leading term, ${critical} from $H_i=x^{-1}+2D_i/x^3+o(x^{-3})$ since all other $D_i<0$. For $d\ge2$ and $\kappa>0$, the internal value $V_{1,1}$ crosses from positive to negative exactly once if $c_1>1$, and remains positive if $c_1\le1$. Indeed $a_1'$ starts at one, decreases while $U_1>0$, then increases if $U_1$ becomes negative. When $\kappa\le0$, $a_1'>1$ off the core.`,
  t`${scope[1]} 若 $\kappa\le0$，则 $s>0$ 时 $U_1<0$，因为 $Z>0$ 和内部均值非正给出 $F<0$。否则，同一区间论证给出 $U_1$ 的严格全局最大值为初值 $\kappa$。此时 $D_1<0$ 时恰从正变负一次，$D_1\ge0$ 时始终正。事实上在首次为零后，上述不变区域给出 $F,U_1<0$。再用径向极限。当首项消失时，由 $H_i=x^{-1}+2D_i/x^3+o(x^{-3})$ 及其余 $D_i<0$ 得 ${critical}。若 $d\ge2$ 且 $\kappa>0$，内部值 $V_{1,1}$ 在 $c_1>1$ 时由正变负恰一次，在 $c_1\le1$ 时恒正。因为 $a_1'$ 从一出发，在 $U_1>0$ 时递减，若 $U_1$ 变负则随后递增。若 $\kappa\le0$，则中心外 $a_1'>1$。`];
  extend(r,'odeExpansion',...extra);
 }
});

/* Sharp bounds on the cover. Notation local to these two rows.
   See check-warped-envelope.py for algebraic checks. */
add(exp+' ivey-dancer-wang ivey-diagonal-quotient ivey-bundle-twist',(put,ref,slug,r)=>{
 const steady=slug.startsWith('ivey-'),gm=slug==='gomes-marrocos-expander',neg=slug==='negative-warped-expander',twist=slug==='ivey-bundle-twist';
 const head=steady?(slug==='ivey-dancer-wang'?t`$d=d_1,\ u=C/(d+1)$`:t`$d=k,\ u=1/(k+1)$`):gm?t`$d=1,\ u=-F=-f''(0)>0,\ (H_1,H_2)=(H,J)$`:t`$d=d_1,\ u=-f''(0)>0$`;
 const hyp=steady?t`$\eta=0,\ T_j(0)>0\ (j>1)$`:t`$\eta=1/2,\ T_j(0)>-1/2\ (j>1)$`;
 const edge=steady?t`$\min\rho=0,\quad\max\rho=u,\quad\max|\mathrm{Ric}|^2=(d+1)u^2$`:t`$\min\rho=-1/2,\quad\sup\rho=\max\{0,u-1/2\}$`;
 const note=gm?['The fixed hyperbolic plane contributes $-1/2$ everywhere.','固定双曲平面处处贡献 $-1/2$。']:neg?['A factor at $T_j(0)=-1/2$ splits off locally and contributes $-1/2$ everywhere. Remove fixed factors first.','若 $T_j(0)=-1/2$，该因子局部分裂且处处贡献 $-1/2$。应用时先去掉固定因子。']:twist?['The additional flat direction has zero Ricci everywhere.','另加的平直方向处处贡献零。']:['',''];
 const scope=[t`On the moving part of the cover take ${head}, ${hyp}, $T_i=\mu_i/a_i^2$. `,t`在覆盖上的变化部分取 ${head}，${hyp}，$T_i=\mu_i/a_i^2$。`];
 const result=steady?[
 t`${edge}. Both maxima occur only at the singular orbit. On the moving part Ricci is positive off that orbit and its kernel there is tangent to it. `,
 t`${edge}。两个最大值仅在奇异轨道取到。变化部分上，奇异轨道之外 Ricci 正定，奇异轨道处的核恰为其切空间。`
 ]:[
 t`${edge} over all points and unit vectors. The minimum on moving factors occurs precisely on vectors tangent to the singular orbit. If $u<1/2$, Ricci is negative everywhere and its supremum is not attained. At $u=1/2$ Ricci is nonpositive with equality only on core normals. If $u>1/2$, both signs occur near the core and only core normals attain the maximum. `,
 t`遍取各点及单位向量，有 ${edge}。变化部分的最小值恰在奇异轨道切向取到。若 $u<1/2$，则 Ricci 处处负定，上确界不取到。若 $u=1/2$，则 Ricci 非正，仅在奇异轨道法向为零。若 $u>1/2$，则奇异轨道附近正负兼有，且仅在奇异轨道法向取到最大值。`
 ];
 const claim=scope.map((s,i)=>s+result[i]+note[i]);
 r.fields.ricci=['Atlas calculation. '+claim[0],'本站推导。'+claim[1],[]];
 AtlasBriefs[slug].ricci=eq(edge);
 if(!steady){
  const low=gm?t`$R(M)=[2u-(m+2)/2-1,-1)$`:t`$R(M)=[(d+1)u-n/2,0)$`;
  const extra=[t`On the strictly growing branch the scalar minimum occurs at the core if and only if $u\le1/2$. Then ${low}, strictly increasing with radius. Indeed $R'=-2v\rho_s$, initially negative for $u>1/2$.`,
  t`严格递增分支上，标量曲率在奇异轨道取到最小值当且仅当 $u\le1/2$，此时 ${low} 且随半径严格递增。因为 $R'=-2v\rho_s$，当 $u>1/2$ 时它在起点附近为负。`];
  extend(r,'range',...extra);extend(r,'odeRange',...extra,true);
 }
 const vars=t`$v=-f',\ B=\max(u,\eta),\ \ell=\eta/B,\quad\dot w=(v/B)w'$. $p_i=vH_i/B,\ q=v'/B,\ h=v^2/(2B),\ M=\sum d_i p_i,\ C=q+M+2h$`;
 const gaps=t`$A=1-q,\ E_i=1-p_i,\ L_i=2h(T_i+\eta)/(Bp_i),\ z_i=(C-L_i)/2,\ b_i=p_i-z_i$`;
 const der=t`$\dot h=2qh,\quad \dot C=4\ell h,\quad \dot p_i=2p_i(q-z_i),\quad\dot z_i=L_i b_i$`;
 const ds=t`$S=\sum d_i p_i E_i+2h(1-\ell),\quad\dot A=S-(M+2h)A=-2\sum d_i p_i b_i$`;
 const db=t`$\dot b_i=(4p_i-C)b_i-2b_i^2+2p_i(E_i-A)$`;
 const init=t`$\sigma_j=(T_j(0)+\eta)/(d+1),\ d\kappa=u-\eta+\sum_{j>1}d_j\sigma_j$`;
 const coeff=t`$v=us-2ud\kappa s^3/[3(d+3)]+O(s^5)$`;
 const bar=t`$J_i=2A/3-b_i,\quad \dot J_i|_{J_i=0}=2(S-3p_iE_i)/3+2A(E_i+A/3)/3$`;
 const p0=t`$P=\sum d_iH_i-v'/v,\quad P'+(\xi+\sum d_iH_i+v'/v)P=\sum d_i T_i+(\sum d_i-1)\eta+(\sum d_iH_i)^2-\sum d_iH_i^2$`;
 const veq=t`$v''+\xi v'=(\eta+\sum d_iH_i^2)v$`;
 const fin=steady?[
 t`At the core the normal value is $u$ and the tangent value is zero. Since $R=(d+1)u-v^2$, the estimate $|\mathrm{Ric}|^2\le uR$ proves the sharp norm. The radial eigenvalue approaches zero along a sequence since $v$ is bounded and increasing. Thus the union of the spectra is $[0,u]$.`,
 t`奇异轨道的法向特征值为 $u$，切向为零。由 $R=(d+1)u-v^2$ 与 $|\mathrm{Ric}|^2\le uR$ 得范数极值。因 $v$ 有界递增，径向特征值沿某个序列趋于零，所以全局 Ricci 谱的并集是 $[0,u]$。`
 ]:[
 t`The core normal and tangent values are $u-1/2$ and $-1/2$. The moving eigenvalues tend to zero on the conical end. These facts give both endpoints and the global sign criterion. For $u>1/2$ this does not count zeros of each eigenvalue along a ray.`,
 t`奇异轨道的法向和切向值分别为 $u-1/2$ 和 $-1/2$。锥端处变化部分的特征值趋于零，故得两个端点及全局符号。$u>1/2$ 时各分量沿射线的零点数需另行判断。`
 ];
 put('odeEnvelope',claim[0]+'\n\n'+t`Use local notation ${vars}. Set ${gaps}. Here $b_i$ is an auxiliary variable. The eigenvalues are $Bq-\eta,Bp_i-\eta$. By ${veq} and the orbit equations, $v,v',H_i>0$ for $s>0$. Use also $v'=\eta-\sum d_i(H_i'+H_i^2)$ from the radial equation. Differentiation gives ${der}, ${ds} and ${db}. In particular $\dot L_i=L_i(2z_i-2p_i)+4\ell h$.`+
 '\n\n'+t`Initially $p_1=q=z_1=u/B$ and $p_j=z_j=0$ for $j>1$ by smoothness. For ${init}, substituting in the equation for $v$ gives ${coeff}. When $u\ge\eta$, $\kappa>0$ so $q,p_1$ start strictly below one, using $H_1=1/s-\kappa s/3+O(s^3)$. Then $b_1\le0$ initially since $p_1$ decreases and $z_1$ follows it with nonnegative rate $L_1$. For $j>1$, $p_j=\sigma_j s^2+O(s^4)$, $b_j=2\sigma_j s^2/(d+3)+O(s^4)$ and $A=2d\kappa s^2/(d+3)+O(s^4)$. If $u<\eta$, $A$ starts positive and all $b_i$ start at zero.`+
 '\n\n'+t`Up to first contact with one, $0\le z_i\le1$ by the linear equation and $A>0$ by the integrating factor since $S>0$ in the interior. For $d_i\ge3$ use ${bar}. Thus $J_i>0$ by the initial data and strict inward derivative. For $d_i=2$ the next calculation gives $b_i<A+hE_i$. Either inequality forces $\dot p_i=2p_i(E_i+b_i-A)<0$ at a first contact $p_i=1$.`+
 '\n\n'+t`For $T_i\le0$ (including every one-dimensional factor), ${p0}. The forcing is positive by the hypotheses and the integrating factor vanishes like $s^{2d+1}$ at zero. Thus $M>q$ and $\dot p_i\le2hE_i-(M-q)p_i$, excluding contact. This also gives $b_i\le A+hE_i$ throughout. Indeed, if $hE_i\ge p_i$ use $z_i\ge0$. Otherwise $b_i-A\le hE_i/p_i-E_i\le hE_i$. We conclude $0<p_i,q<1$ for $s>0$. `+fin[0],
 claim[1]+'\n\n'+t`本栏另记 ${vars}。取 ${gaps}，此处 $b_i$ 为辅助变量。Ricci 特征值为 $Bq-\eta,Bp_i-\eta$。由 ${veq} 及轨道方程知 $s>0$ 时 $v,v',H_i>0$。还要用径向方程 $v'=\eta-\sum d_i(H_i'+H_i^2)$。求导得到 ${der}，${ds} 及 ${db}。其中 $\dot L_i=L_i(2z_i-2p_i)+4\ell h$。`+
 '\n\n'+t`由光滑展开，初始 $p_1=q=z_1=u/B$，其余 $p_j=z_j=0$。取 ${init}，代入 $v$ 的方程得 ${coeff}。若 $u\ge\eta$，则 $\kappa>0$，由 $H_1=1/s-\kappa s/3+O(s^3)$ 知 $q,p_1$ 起初严格小于一。此时 $p_1$ 递减，$z_1$ 以非负速率 $L_1$ 追随它，故起初 $b_1\le0$。对 $j>1$，$p_j=\sigma_j s^2+O(s^4)$，$b_j=2\sigma_j s^2/(d+3)+O(s^4)$，且 $A=2d\kappa s^2/(d+3)+O(s^4)$。若 $u<\eta$，则 $A$ 初值为正，各 $b_i$ 从零出发。`+
 '\n\n'+t`在任一分量首次达到一之前，线性方程给出 $0\le z_i\le1$。由内部 $S>0$ 和积分因子知 $A>0$。若 $d_i\ge3$，用 ${bar}，初值及边界上的严格正导数给出 $J_i>0$。若 $d_i=2$，下一栏证明 $b_i<A+hE_i$。两者均使 $p_i=1$ 的首次接触点满足 $\dot p_i=2p_i(E_i+b_i-A)<0$，矛盾。`+
 '\n\n'+t`对 $T_i\le0$ 的因子（含全部一维因子），有 ${p0}。右端由假设严格为正，积分因子在零点按 $s^{2d+1}$ 消失。因此 $M>q$，$\dot p_i\le2hE_i-(M-q)p_i$，排除接触。这还给出 $b_i\le A+hE_i$。若 $hE_i\ge p_i$，直接用 $z_i\ge0$。否则 $b_i-A\le hE_i/p_i-E_i\le hE_i$。故在 $s>0$ 时 $0<p_i,q<1$。`+fin[1],[],eq(edge));


 const sym=t`$p=p_i,\ E=1-p,\ b=b_i,\ K=1+2E,\ \Delta=2h(1-\ell)$`;
 const rest=t`$m=\sum_*p_j,\ t=\sum_*p_j E_j,\ w=t+\Delta,\ D=\sum_*p_j E_j(1-z_j),\ P_*=\sum_*p_j b_j$`;
 const gy=t`$F=A-b,\quad G=F+hE,\quad Y=w+2F-A+hE$`;
 const evo=t`$\dot E=2p(F-E),\quad\dot F=w+(2E-q)A-(C-4p+4A)F+2F^2$`;
 const ew=t`$\dot w=4h(q-\ell)+2q\Delta+4p(E-F)-\dot A+4D-4At$`;
 const g0=t`$\dot G|_{G=0}=Y+A^2+(h+2)AE+4h(h+1)E^2+hmE$`;
 const y0=t`$\dot Y|_{Y=0}=(1+m)(A+w+hE)-hK U+w^2-3Aw+Eh w+2hE^2+4D+2(2+A)\Delta,\quad U=A-w-hE$`;
 const bal=t`$(2h+m)A=(1+2p)w+2p(1+h)E+2P_*$`;
 const cost=t`$g=(1+m-Kh)_+,\quad \delta=E^2(1-2E)_+(1+h)$`;
 const bad=t`$0\ge gU+2(1+m)hE+(2+2m+t-3A)t$`;
 const small=t`$A>2/3,\quad m<1/2,\quad hE\le t(1-3t)/2\le1/24,\quad E\le1/22,\quad h<3/2$`;
 const base=t`$Y_0=A+mA/2+(m-3A-1/2)t+t^2$`;
 const est=t`$\dot Y\ge Y_0+E[(1+2h-A)m+(h-2+2E)t]-\delta-E(1+h)g+K\max(0,mA+ht-m+t)$`;
 const b0=t`$P_*\le\min(mA+ht,m-t)$`;
 const b1=t`$K(h-p)\ge m-g-E(1-2E)$`;
 const alt=t`$\dot Y+\delta+E(1+h)g\ge A-(2A+1/2)t+3t^2$`;
 const alt2=t`$\dot Y+\delta+E(1+h)g+gt/2\ge A-(3A/2+1/2)t+5t^2/2$`;
 const all=t`$\dot Y\ge 23A/48-\delta-E(1+h)g-gt/2$`;
 put('odeTwo',
 t`Use the preceding notation for every block of dimension two, simultaneously. In this calculation ${sym}. The star sums count all other blocks with multiplicity, so ${rest}. Set ${gy}. Both $G,Y$ start strictly positive for small $s>0$. At a surviving block with $u\ge\eta$ this uses $d\kappa\ge2\sigma_i$, so $A-2b_i$ has nonnegative quadratic coefficient and $hE$ has positive quadratic coefficient.`+
 '\n\n'+t`At first contact all other blocks still satisfy $b_j\le A+hE_j$. Directly ${evo}. Differentiating $w$ and using $\dot C$ gives ${ew}. Hence ${g0}, strictly positive if $Y\ge0$. On the other face ${y0}. The two expressions for $\dot A$ also give ${bal} there.`+
 '\n\n'+t`Suppose $\dot Y\le0$ on this second face. Necessarily $U>0$, since $A+w+w^2-3Aw>0$ for $0<A<1$ (check the endpoints in $A$). Also $Kh>1$. Otherwise replace $Kh$ by one and use $m\ge t$ and $w=t+\Delta$ to get a strictly positive bound. Indeed $mA$ covers $At$ and the $\Delta$ term covers $A\Delta$. Write ${cost}. If $g>0$, rearranging the face derivative gives ${bad}. Thus ${small}, using $m\ge t$ and $Kh>1$.`+
 '\n\n'+t`By ${b0} (use $b_j\le p_j$ for the second bound), ${bal} controls the negative term $-hKA$. With ${base} this gives ${est}. To check it, discard $4D$, substitute the balance, and replace $w$ by $t$. After retaining $Kht$ from $Khw$, the other linear coefficient in $w$ is $1+m-3A+Eh-K(1+2p)/2\ge-1-3A$, absorbed by $2(2+A)\Delta$. The remaining pure $E$ term is $K(h-p)(1+h)E$. Use ${b1}.`+
 '\n\n'+t`If $m\ge2t$, the bracket multiplying $E$ is nonnegative since $3h+2E>2$. Hence ${alt}. If $t\le m\le2t$, retain half the second argument of the maximum times $K$. It contributes at least $KAt+(m-g-2E)t/2$. Combining with the bracket leaves a nonnegative term at least $Et(3h+2E-2+A)$. Thus ${alt2}. Set $x=t/A\in[0,1]$. Divide by $A$ and check both endpoints in $A$ for fixed $x$. The lower bounds are $23/48$ and $1/2$, giving ${all}.`+
 '\n\n'+t`For $g=0$, $hE<A$ gives $\delta/A\le E(1-2E)_+(1+K)\le3/8$. For $g>0$, use the small bounds above and $g\le m$ to get $\delta/A\le3/22^2$, $E(1+h)g/A\le15/176$ and $gt/(2A)\le1/4$. Both cases contradict $\dot Y\le0$. This proves $G,Y>0$ up to and including any putative contact. The polynomial identities are checked in check-warped-envelope.py.`,
 t`沿用上一栏记号，同时处理所有二维块。本段记 ${sym}。星号求和计入除本块外的各因子及重数，取 ${rest}。令 ${gy}。小正半径上 $G,Y$ 均严格为正。对 $u\ge\eta$ 的保留块，用 $d\kappa\ge2\sigma_i$ 知 $A-2b_i$ 的二次项系数非负，且 $hE$ 的二次项系数严格正。`+
 '\n\n'+t`首次接触时其余块仍满足 $b_j\le A+hE_j$。直接有 ${evo}。对 $w$ 求导并使用 $\dot C$ 得 ${ew}。因此 ${g0}，当 $Y\ge0$ 时严格正。在另一边界上有 ${y0}。此时 $\dot A$ 的两种表达式还给出 ${bal}。`+
 '\n\n'+t`反设第二个边界上 $\dot Y\le0$。必有 $U>0$，因为 $0<A<1$ 时 $A+w+w^2-3Aw>0$（固定 $w$ 检查 $A$ 的两端）。亦有 $Kh>1$，否则把 $Kh$ 换成一并用 $m\ge t$ 及 $w=t+\Delta$，即可由 $mA$ 控制 $At$，由 $\Delta$ 项控制 $A\Delta$，得到严格正下界。记 ${cost}。若 $g>0$，重排边界导数得 ${bad}。结合 $m\ge t$ 与 $Kh>1$ 即得 ${small}。`+
 '\n\n'+t`由 ${b0}（第二界用 $b_j\le p_j$），可借助 ${bal} 控制负项 $-hKA$。取 ${base}，得到 ${est}。逐项核对时先舍去 $4D$，代入平衡式，再把 $w$ 换为 $t$。在 $Khw$ 中保留 $Kht$ 后，$w$ 的其余一次项系数为 $1+m-3A+Eh-K(1+2p)/2\ge-1-3A$，损失由 $2(2+A)\Delta$ 控制。余下的纯 $E$ 项为 $K(h-p)(1+h)E$，使用 ${b1} 即可。`+
 '\n\n'+t`若 $m\ge2t$，因 $3h+2E>2$，乘 $E$ 的方括号非负，故 ${alt}。若 $t\le m\le2t$，在最大值项取第二个量的一半乘 $K$，贡献至少 $KAt+(m-g-2E)t/2$。合并方括号项后，含 $E$ 的余项至少为 $Et(3h+2E-2+A)\ge0$，因此 ${alt2}。令 $x=t/A\in[0,1]$，除以 $A$，固定 $x$ 对 $A$ 检查两个端点。两式下界分别为 $23/48$ 与 $1/2$，故 ${all}。`+
 '\n\n'+t`若 $g=0$，由 $hE<A$ 得 $\delta/A\le E(1-2E)_+(1+K)\le3/8$。若 $g>0$，用上述小量界和 $g\le m$，得 $\delta/A\le3/22^2$，$E(1+h)g/A\le15/176$，$gt/(2A)\le1/4$。两种情形均与 $\dot Y\le0$ 矛盾。因此直到假设的首次接触点，$G,Y$ 始终严格为正。多项式恒等式由 check-warped-envelope.py 复核。`,
 [],['Two coupled inequalities for dimension two','二维分块的两个联立不等式']);
});

/* Small positive Einstein constants on the noncollapsing factors. */
add('positive-warped-expander negative-warped-expander s2-r2-expander gomes-marrocos-expander',(put,ref,slug,r)=>{
 const gm=slug==='gomes-marrocos-expander',circ=gm||slug==='s2-r2-expander';
 const cond=t`$u=-f''(0)>0,\ M=\max(1,\kappa),\ c=1/(6d+4),\quad -1/2<T_j(0)\le c^2/M\ (j>1)$`;
 const scope=gm?[t`Use only the moving factors, $d=1,\ \kappa=U(0),\ T_2=(m-1)/b^2$. The extra hyperbolic eigenvalue is $-1/2$. `,t`只计变化因子，$d=1,\ \kappa=U(0),\ T_2=(m-1)/b^2$。固定双曲因子另给特征值 $-1/2$。`]:['',''];
 const claim=[scope[0]+t`If ${cond}, every surviving block has $U_j<0$ and $\rho_j<0$ at all radii, even for $u>1/2$.`,scope[1]+t`若 ${cond}，则所有保留块在各半径上均有 $U_j<0$ 和 $\rho_j<0$，包括 $u>1/2$ 的情形。`];
 const v=t`$v=-f',\ X=H_1,\ Y_j=H_j,\ T_i=\mu_i/a_i^2,\ S=\sum d_i H_i^2,\ s_0=M^{-1/2}$`;
 const lower=t`$X\ge\sqrt M\cot(\sqrt M s)\ge\max(1/(2s),1/s-Ms)$`;
 const damp=t`$\xi'\le1/2-d/s^2+2dM,\quad \xi\le d/s+(1/2+2dM)s\le(3d+1)/s$`;
 const rad=t`$U_j'+(\xi-Y_j)U_j=Y_j(T_j+Y_j^2-S)$`;
 const rho=t`$\rho_j=U_j+T_j-(d_j-1)Y_j^2-\sum_{i\ne j}d_iY_j H_i$`;
 put('odeSmall',claim[0]+'\n\n'+v+t`. Applying the interval comparison to the internal averages gives $U_1\le M$. Up to $s_0$, comparison with the sine solution (differentiate the Wronskian) gives `+lower+'. Since $\\xi-d/s\\to0$, '+damp+t`. For $\mu_j>0$, $Y_j'+\xi Y_j\ge1/2$ gives $Y_j\ge cs$. Then `+rad+t` has strictly negative right side since $X^2>T_j$. Thus $U_j<0$ and `+rho+t` is negative by $dXY_j\ge dc/2>c^2/M$.`+
 '\n\n'+t`At $s_0$, $a_j'>b_j c/\sqrt M\ge\sqrt{\mu_j}$, hence $T_j<Y_j^2$. As $d_j\ge2$, the same radial equation keeps $U_j<0$, making $a_j'$ strictly increasing and $\rho_j<0$ thereafter. This also gives $D_j<0$. For nonpositive factors the strict signs follow directly from the two equations. `,
 claim[1]+'\n\n'+v+t`。对内部平均块用区间比较得 $U_1\le M$。在 $s_0$ 前与正弦解比较（微分 Wronskian）给出 `+lower+'。因 $\\xi-d/s\\to0$，有 '+damp+t`。对 $\mu_j>0$，由 $Y_j'+\xi Y_j\ge1/2$ 得 $Y_j\ge cs$。因 $X^2>T_j$，`+rad+t` 右端严格负。故 $U_j<0$，且由 $dXY_j\ge dc/2>c^2/M$ 知 `+rho+' 严格负。'+
 '\n\n'+t`在 $s_0$，$a_j'>b_j c/\sqrt M\ge\sqrt{\mu_j}$，故 $T_j<Y_j^2$。因 $d_j\ge2$，同一径向方程保持 $U_j<0$，使 $a_j'$ 严格递增，$\rho_j$ 始终为负。亦得 $D_j<0$。非正因子由上述两式直接定号。`,[],['Negativity on surviving factors','保留因子的负性']);
});

})();

/* The radial scalar argument uses no product decomposition of an orbit. */
(()=>{
const t=String.raw,eq=s=>[s,s];
const cases='wink-line-expander wink-sphere-line wink-twistor-expander wink-cayley-expander chi-hp-expander chi-quaternion-expander chi-spin9-expander';
AtlasODE.add(cases,(put,ref,slug,r)=>{
 const circle=/^wink-(line|sphere)/.test(slug),tw=slug.includes('twistor'),spin=/spin9|cayley/.test(slug),point=/spin9|quaternion/.test(slug);
 const d=circle?1:tw?2:spin?(point?15:7):(point?'n-1':3),j=spin?7:tw?2:1;
 const hyp=circle?t`$q_i^2a^2<2\mu_i b_i^2\ (s>0)$`:tw||spin?t`$\ell_b\le\ell_c$`:t`$\ell_a\le\ell_b\le\ell_c$`;
 const pref=circle?['Along the branch satisfying ','在全程满足下式的分支上取 ']:['For conical profiles assume the following order of the limiting slopes. ','以下限锥端斜率满足 '];
 const input=t`$u=-f''(0)>0,\ d=${d},\ j=${j},\ r=(d+1)u-n/2$.`;
 const threshold=j===d?t`$u\le1/2$`:point?t`$u\le ${(j+1)/2}/n$`:t`$u\le1/4$`;
 const range=t`$R(M)=[r,0)$`;
 const conclusion=[pref[0]+hyp+'. '+input+t` For ${threshold}, ${range}, with the minimum attained only on the singular orbit. If $u>1/2$, the scalar minimum cannot occur there.`,
 pref[1]+hyp+'。'+input+t` 当 ${threshold} 时，${range}，下界仅在奇异轨道取到。当 $u>1/2$ 时，标量曲率的最小值不可能在该处取到。`];

 for(let i=0;i<2;i++)r.fields.range[i]+=' '+conclusion[i];
 const shape=spin?t`$z=b^2/c^2,\ r_b-r_c=(z-1)(22z-6)/(zc^2)$.`:
  tw?t`$z=b^2/c^2,\ r_b-r_c=(z-1)((4m+4)z-4)/(zc^2)$.`:
  t`$y=a^2/b^2,\ z=b^2/c^2,\ r_a-r_b=4(a^2-b^2)(1/b^4+m/c^4)$. $r_b-r_c=(z-1)((4m+4+2y)z-4+2y)/(zc^2)$.`;
 const ratio=t`$(\log(a_i/a_j))''+\xi(\log(a_i/a_j))'=r_i-r_j$.`;
 const deriv=circle?['The ratio bound in the Ricci test gives $H_i>0$ on the regular set.','由 Ricci 符号栏的比值界得正则部分 $H_i>0$。']:[
 t`${shape} For each indicated ratio, ${ratio} At the core each ratio tends to zero or one. The slope assumption and the signs of the displayed differences exclude an interior maximum of a ratio above one. Hence $r_i>0$ and $H_i>0$ by the orbit equations.`,
 t`${shape} 对所示半径比有 ${ratio} 各比值在中心趋于零或一，结合斜率条件和上述差值的符号，排除大于一的内部最大值。故 $r_i>0$，由轨道方程得 $H_i>0$。`];
 const zero=j===d?[t` For $u=1/2$ the potential equation gives $w=-2uK_0s^2/(d+3)+O(s^4)$ with $K_0$ the sum of initial radial curvatures in collapsing directions counted with multiplicity. The core trace gives $K_0=\sum_{i\ \mathrm{surviving}}d_i\sigma_i>0$.`,
 t` 若 $u=1/2$，势函数方程给出 $w=-2uK_0s^2/(d+3)+O(s^4)$，其中 $K_0$ 为塌缩方向的初始径向截面曲率按重数求和。由中心取迹知 $K_0=\sum_{i\ \mathrm{surviving}}d_i\sigma_i>0$。`]:['',''];
 const core=t`$w=\rho_s,\ v=-f',\ G=R-r-2w$. $w'+\xi w=\sum d_iH_i\rho_i,\quad G'=2\sum d_iH_i(w-\rho_i)$.`;
 const trace=t`$\sum d_i vH_i=G+(d+1)u-1/2+w\le j/2+w$.`;
 put('odeThreshold',conclusion[0]+' '+deriv[0]+t` Use ${core} These follow from the potential equation and $R'=-2vw$. Under the stated upper bound on $u$, $G(0)=1-2u\ge0$, $w(0)=u-1/2\le0$.${zero[0]} Thus $R-r$ starts positive. While $R\ge r$, at any $G\le0$ we have $w\ge0$ and ${trace} There are at least two terms, all positive, and $d_i\ge j$, so $\rho_i<w$ and $G'>0$. Consequently $G$ stays positive away from zero up to a first return of $R$ to $r$. At such a return $w\ge0$, contradicting $G>0$. The scalar sign test gives $R<0$ and $R\to0$. For $u>1/2$ use $R''(0)<0$.`,
 conclusion[1]+deriv[1]+t` 记 ${core} 由势函数方程和 $R'=-2vw$ 得这两个等式。在上述 $u$ 的上界下，$G(0)=1-2u\ge0$，$w(0)=u-1/2\le0$。${zero[1]} 因此 $R-r$ 从正值出发。在 $R\ge r$ 的区间内，凡 $G\le0$ 处均有 $w\ge0$ 且 ${trace} 至少有两项，各项为正且 $d_i\ge j$，故 $\rho_i<w$，从而 $G'>0$。因此在 $R$ 首次回到 $r$ 之前及该点，中心以外 $G$ 始终为正。但回到 $r$ 时 $w\ge0$，与 $G>0$ 矛盾。标量符号判据给出 $R<0$ 且 $R\to0$。若 $u>1/2$ 则使用 $R''(0)<0$。`,[],eq(hyp+t` $,\ $`+threshold+t` $\Rightarrow$ `+range));
 if(circle){
  const max=t`$B=\sum_i d_i\mu_i/(2B_i^2),\quad u\ge 1/2+B\ \Longrightarrow\ \max\mathrm{spec}\,\mathrm{Ric}^\sharp=u-1/2$.`;
  const ident=t`$L=\sum d_iH_i,\ S=\sum d_iH_i^2,\ P=L-v'/v$. $P'+(\xi+L+v'/v)P=\sum d_i r_i+(n-2)/2+L^2-S$, $\rho_i'+(P+v)\rho_i=vr_i-P/2$.`;
  put('odeBounds',t`Assume ${hyp}. With $u=-f''(0)$ and summing over base factors only in $B$, ${max} Equality is attained only on the core normals. Indeed $0\le r_i\le B$ for every orbit direction since $d_i\ge2$ on the base and all radii increase. Including the circle, let $v=-f'$. ${ident} The first equation, with positive forcing and integrating factor of order $s^3$ at zero, gives $P>0$. Thus each tangential value has negative derivative whenever it reaches the bound on a regular orbit. The radial equation in the threshold proof gives the same strict bound there.`,
  t`假设 ${hyp}。取 $u=-f''(0)$，$B$ 中仅对底因子求和，则 ${max} 仅在中心法向取等。因底因子有 $d_i\ge2$ 且所有半径递增，各轨道方向均满足 $0\le r_i\le B$。下列求和含圆方向，令 $v=-f'$。${ident} 首式强迫项正，积分因子在零点按三阶消失，故 $P>0$。因此任一切向特征值在正则轨道达到该界时导数均为负。由临界值证明的径向方程，该处径向值也严格低于此界。`,[],eq(max));
 }
});
})();
