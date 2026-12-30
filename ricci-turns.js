/* Individual eigenvalues. Algebra checks are in check-ricci-turns.py. */
(()=>{
'use strict';
const t=String.raw;
const models='positive-warped-expander negative-warped-expander ricci-flat-link-expander s1-r3-expander s2-r2-expander gomes-marrocos-expander angenent-knopf-expander';
AtlasODE.add(models,(put,ref,slug,r)=>{
 const group=slug==='positive-warped-expander', ex=slug==='s2-r2-expander', neg=slug==='negative-warped-expander',twist=slug==='gomes-marrocos-expander',ak=slug==='angenent-knopf-expander';
 const dim1=ex||twist,flat=['s1-r3-expander','ricci-flat-link-expander'].includes(slug);
 const scope=t`$\eta=1/2,\ u=-f''(0)>\eta,\ d=d_1,\ T_i=\mu_i/a_i^2,\ T_j(0)>-\eta\ (j>1)$`;
 const vars=t`$v=-f',\ H_i=a_i'/a_i,\ H=\sum d_iH_i,\ S=\sum d_iH_i^2,\ \xi=H+v,\ k=v'/v,\ J=S-k^2$`;
 const vals=t`$p_i=vH_i,\ q=v',\ \rho_i=p_i-\eta,\ w=\rho_s=q-\eta$`;
 const sys=t`$H_i'=T_i+\eta-\xi H_i,\ T_i'=-2H_iT_i,\ \xi'=\eta-S,\ q'=v(S+\eta)-\xi q$`;
 const turns=t`$p_i''+(\xi-2k)p_i'=2p_i(J-T_i),\qquad q''+\xi q'=2\sum d_i H_i p_i'$`;
 const J=t`$J'+2(\xi+k)J=2[\sum d_i H_i(T_i+\eta)-\eta k]$`;
 const low=t`$J'+[2(\xi+k)-2\eta/(\sqrt S+k)]J>0$`;
 const lead=flat?['Strict increase on flat factors','Ricci 平坦因子严格递增']:dim1?['One circle zero and one minimum','圆方向恰有一个零点和一个极小值']:['A positive comparison function','严格正的比较函数'];
 const inc=[t`Each surviving factor with $T_j(0)\le0$ has $\rho_j'>0$ on $s>0$. Its range is $[-1/2,0)$, without zeros or interior extrema. Indeed $p_j=u(T_j(0)+\eta)s^2/(d+1)+O(s^4)$, so the derivative equation preserves strict increase.`,
 t`凡 $T_j(0)\le0$ 的递增保留因子，$s>0$ 时均有 $\rho_j'>0$。值域为 $[-1/2,0)$，无零点及内部极值。事实上 $p_j=u(T_j(0)+\eta)s^2/(d+1)+O(s^4)$，故导数方程保持严格递增。`];
 const one=[t`For a collapsing circle, $\rho_1$ has exactly one zero, then exactly one critical point, a strict negative global minimum. It starts at $u-1/2$ and decreases initially by the core expansion with $\kappa>0$. Since $T_1=0$, the integrating factor times $p_1'$ increases strictly. The negative tail $\rho_1\sim-(n-2)/s^2$ forces the turn.`,
 t`塌缩圆方向 $\rho_1$ 恰有一个零点，之后恰有一个驻点，为严格负的全局极小值。由 $\kappa>0$ 的中心展开，它从 $u-1/2$ 出发递减。因 $T_1=0$，乘积分因子后的 $p_1'$ 严格递增。末端 $\rho_1\sim-(n-2)/s^2$ 迫使它转向。`];
 const phr=i=>[(flat||neg)?inc[i]:'',(dim1||group||neg)?one[i]:''].filter(Boolean).map(x=>x+'\n\n').join('');
 put('odeTurns',t`On the moving cover of dimension $n$ take ${scope}. ${vars}. ${vals}.`+'\n\n'+phr(0)+
 t`The key inequality is $J>0$. Differentiate ${sys} to get ${turns} and ${J}. All $H_i,v,q$ are positive for $s>0$. If $T_i\ge0$ then $T_i+\eta>\eta H_i/\sqrt S$ since at least two factors move. For a negative factor the forcing $T_i+\eta$ increases. Let $Z'+\xi Z=1$ with $Z(0)=0$. Integration gives $H_i\le (T_i+\eta)Z$ while $H_1\ge\eta Z$ by comparison, proving the same strict inequality. Thus ${low}. The integrating factor has order $s^{2d+2}$ at the core, where $J=O(s^{-2})$. This proves the claim even for $d=1$.`,
 t`在覆盖的 $n$ 维变化部分取 ${scope}。${vars}。${vals}。`+'\n\n'+phr(1)+
 t`关键是 $J>0$。微分 ${sys} 得 ${turns} 和 ${J}。在 $s>0$ 上各 $H_i,v,q$ 均正。对 $T_i\ge0$，因至少有两个变化因子，$T_i+\eta>\eta H_i/\sqrt S$。对负因子，强迫项 $T_i+\eta$ 递增。取 $Z'+\xi Z=1,\ Z(0)=0$。积分得 $H_i\le (T_i+\eta)Z$，比较得 $H_1\ge\eta Z$，因此同一严格不等式成立。于是 ${low}。中心处积分因子为 $s^{2d+2}$ 阶，且 $J=O(s^{-2})$，由此得证，包括 $d=1$。`,[],lead);
 if(flat||neg){
 const domain=t`$d\ge2,\quad -1/2<T_j(0)\le0\ (j>1),\quad u>1/2,\quad D_1=(d-1)/c_1^2-(n-2),\quad c_1=\lim a_1/s$`;
 const sy=t`$X=H_1,\ y_j=H_j/X,\ U_i=-a_i''/a_i,\ A=U_1/X^2,\ B_j=-U_j/X^2,\ z=T_1/X^2-(d-1),\ t=v/X$`;
 const f=t`$M=\sum_{j>1} d_j y_j,\ N=\sum_{j>1}d_j y_j^2,\ F=N-z-2A-A^2$`;
 const lim=t`$p_1''+[\xi+2X(1+A)]p_1'=2p_1 X^2 F$`;
 const evo=t`$\dot y_j=y_j(1+A-y_j)+B_j,\ \dot z=2A(z+d-1),\ \dot A=-F+A(A-d+1-M-t)$`;
 const bd=t`$\dot F/2=\sum_{j>1}d_j[y_j^2(1-y_j)+y_jB_j]+dA^2+A(1+A)(M+t)>0$`;
 const mid=t`$U_1'+(\xi-X)U_1=X^3(z-N)$`;
 put('odeSphere',t`Assume ${domain}. If $D_1\ge0$, $\rho_1$ decreases strictly from $u-1/2$ to zero and stays positive. If $D_1<0$, it crosses zero exactly once and then has exactly one critical point, a negative global minimum. Its maximum in either case is $u-1/2$ on the core.`+
 '\n\n'+t`Use ${sy} and ${f}. We have $0<y_j<1$ by comparison of the orbit equations. Also $B_j>0$ since $U_j'+(\xi-H_j)U_j=H_j(T_j+H_j^2-S)<0$ and $U_j(0)<0$. By $p_1'=p_1[k-X(1+A)]$ the derivative equation becomes ${lim}. With dots denoting $X^{-1}d/ds$, ${mid} gives ${evo}. At any zero of $F$ with $A>0$ this yields ${bd}. Hence while $U_1>0$, $F$ can switch only from negative to positive. The integrating factor times $p_1'$ first decreases then increases, allowing an empty part. Since $p_1'$ starts negative, it can vanish only once and then becomes positive.`+
 '\n\n'+t`If $U_1$ reaches zero then $z-N\le0$ there. The region $A\le0,\ z-N\le0$ is preserved since at $z=N$ we have $(z-N)^{\cdot}/2=A(d-1)-\sum_{j>1}d_j[y_j^2(1-y_j)+y_j B_j]<0$. At first contact $z<N$ already, otherwise ${mid} would give $U_1'=0,\ U_1''<0$, contrary to positivity on the left. Thus $z<N$ persists. Every later stationary point has $k=X(1+A)>0$, so $-1<A\le0$ and $F>0$. Only a minimum is possible. Finally $\rho_1\sim D_1/x^2$ for $D_1\ne0$. At equality $\rho_1\sim-2\mathcal A/x^4>0$ since every other $D_j<0$. The end signs complete the count.`,
 t`设 ${domain}。若 $D_1\ge0$，则 $\rho_1$ 从 $u-1/2$ 严格递减到零，始终为正。若 $D_1<0$，则恰变号一次，之后恰有一个驻点，为负的全局极小值。两种情形均在中心取最大值 $u-1/2$。`+
 '\n\n'+t`记 ${sy} 及 ${f}。比较轨道方程得 $0<y_j<1$。又因 $U_j'+(\xi-H_j)U_j=H_j(T_j+H_j^2-S)<0$ 且 $U_j(0)<0$，故 $B_j>0$。由 $p_1'=p_1[k-X(1+A)]$，导数方程化为 ${lim}。用点表示 $X^{-1}d/ds$，则由 ${mid} 得 ${evo}。在 $A>0$ 且 $F=0$ 处得 ${bd}。故 $U_1>0$ 期间，$F$ 只能由负变正，乘积分因子后的 $p_1'$ 先减后增，允许某段为空。因 $p_1'$ 起初为负，至多为零一次，此后变正。`+
 '\n\n'+t`若 $U_1$ 首次达到零，该处 $z-N\le0$。区域 $A\le0,\ z-N\le0$ 保持不变，因为 $z=N$ 时有 $(z-N)^{\cdot}/2=A(d-1)-\sum_{j>1}d_j[y_j^2(1-y_j)+y_j B_j]<0$。首次接触处已有 $z<N$，否则由 ${mid} 得 $U_1'=0,\ U_1''<0$，与左侧为正矛盾。因此此后恒有 $z<N$。任一后续驻点满足 $k=X(1+A)>0$，故 $-1<A\le0$，进而 $F>0$，只能是极小值。末端 $D_1\ne0$ 时有 $\rho_1\sim D_1/x^2$，取等号时其余 $D_j<0$，故 $\rho_1\sim-2\mathcal A/x^4>0$。结合末端符号即得结论。`,[],['Exact count on the collapsing sphere','塌缩球面方向的精确计数']);
 }
 if(flat||neg){
 const radial=t`$X=H_1,\quad \mathcal A=\sum_i d_iD_i=\lim_{s\to\infty}s^2R,\quad D_i=\mu_i/c_i^2-(n-2)$`;
 const eq=t`$\mathcal L w=w''+(\xi+2X)w'+4vXw=-2\sum_{j>1}d_j(X-H_j)p_j'<0$`;
 const sup=t`$\phi=e^{f-f(0)},\qquad \mathcal L\phi/\phi=-q-v(H-2X)<0$`;
 const cond=t`$d\ge2,\quad -1/2<T_j(0)\le0\ (j>1),\quad u>1/2$`;
 put('odeCrossing',t`For ${cond} set ${radial}. If $\mathcal A\ge0$, the radial eigenvalue $w$ is strictly decreasing and positive. If $\mathcal A<0$, it has exactly one zero, simple and decreasing. It decreases through this zero to a unique critical point, a strict negative global minimum, then increases to zero.`+
 '\n\n'+t`The trace and $R'=-2vw$ give $\sum d_i p_i'=-2vw-w'$. Substitute this into the equation for $q''$ to obtain ${eq}, using $X>H_j$ and $p_j'>0$. Now ${sup}, since $H\ge2X$. If $w$ vanishes for the first time, its derivative is strictly negative there. Otherwise $w''<0$ would contradict positivity on the left. After that zero, $w/\phi$ cannot have a negative interior minimum since its equation has negative zeroth coefficient and negative forcing. Hence $w$ cannot return to zero.`+
 '\n\n'+t`On the positive part every stationary point would have $w''<0$, impossible since $w'$ starts negative. The tail has the sign of $\mathcal A$ when nonzero. At equality it is positive since $w\sim8\sum d_i D_i^2/x^6$ and every surviving $D_j<0$. These expansions are given below. The next comparison proves uniqueness of the minimum.`,
 t`设 ${cond}，记 ${radial}。若 $\mathcal A\ge0$，径向特征值 $w$ 恒正且严格递减。若 $\mathcal A<0$，则恰有一个单零点，严格递减穿过该零点后到达唯一驻点，即严格负的全局极小值，此后严格递增趋于零。`+
 '\n\n'+t`由取迹及 $R'=-2vw$ 得 $\sum d_i p_i'=-2vw-w'$。代入 $q''$ 的方程，利用 $X>H_j$ 及 $p_j'>0$ 得 ${eq}。因 $H\ge2X$ 有 ${sup}。若 $w$ 首次为零，则此处导数严格为负，否则 $w''<0$ 与左侧为正矛盾。过此零点后，$w/\phi$ 所满足的方程零阶系数和右端都为负，故不能有负的内部极小值，从而 $w$ 不能再次为零。`+
 '\n\n'+t`正值区任一驻点都必须有 $w''<0$，而 $w'$ 起初为负，故不存在这样的驻点。$\mathcal A$ 非零时其符号就是末端符号。等号处由下栏展开知 $w\sim8\sum d_i D_i^2/x^6$，各保留因子的 $D_j<0$，故末端仍为正。下栏证明极小值的唯一性。`,[],['One radial zero exactly when the link scalar curvature is below the round value','截链标量曲率低于单位圆球的值时且仅此时，径向 Ricci 恰有一个零点']);
 const vars=t`$Y_j=H_j,\ y_j=Y_j/X,\ E_j=T_j+\eta,\ P=\xi-k,\ Z_j=p_j'/v,\ \zeta_j=k-Y_j'/Y_j$`;
 const aux=t`$P'=kP-2J,\qquad \zeta_j'=2E_j-(\xi+2k)\zeta_j+\zeta_j^2$`;
 const ee=t`$\zeta_j=2E_j(0)s/(d+3)+O(s^3),\quad P=(d-1)/s+O(s)$`;
 const diff=t`$Z_j'=2Y_j(J-T_j)-P Z_j=Y_j(2w'/v-2E_j+P\zeta_j)<2Y_jw'/v$`;
 const gg=t`$G=\sum_{j>1}d_j(1-y_j)Z_j,\quad M=\sum_{j>1}d_j(1-y_j)Y_j=H-S/X$`;
 const barrier=t`$B=w+G/2+w'/v,\qquad B'+4XB<(2X-k-S/X)w'/v$`;
 put('odeMinimum',t`Keep the assumptions above with $\mathcal A<0$. Write ${vars} for $j>1$. Then $P>0$ by $H\ge\sqrt S>k$. Also $0<y_j<1$ and $y_j'>0$. Indeed $E_j$ is nondecreasing while $T_1+\eta$ decreases strictly. Integrating the orbit equations against their common factor gives $Y_j\le E_j Z$ and $X>(T_1+\eta)Z$, with $Z'+\xi Z=1,\ Z(0)=0$. Thus $Y_j'/Y_j>X'/X$.`+
 '\n\n'+t`We claim $P\zeta_j<2E_j$. Direct differentiation gives ${aux}. At the core ${ee}. At a first contact with $2E_j/P$, one has $\zeta_j<2k$ since $Z_j=Y_j(2k-\zeta_j)>0$. Hence $\zeta_j'/\zeta_j=-3k+\zeta_j<-k$ while $(\log(2E_j/P))'=E_j'/E_j-k+2J/P>-k$, a contradiction. As $w'/v=J+\eta-kP$, this yields ${diff}.`+
 '\n\n'+t`Define ${gg}. Thus $G>0$ and $G'<2Mw'/v$. The radial equation becomes $w''+(\xi+2X)w'=-4vX(w+G/2)$. Consequently ${barrier}. The coefficient on the right is negative since $S\ge dX^2$. At the first stationary point, which exists by the negative tail tending to zero, $w''\ge0$, so $B\le0$. If equality held, $B'<0$ and differentiation of the radial equation would give $w'''=-4vXB'>0$. This contradicts $w'<0$ on the left. Thus $w''>0$. While $w'\ge0$ the integrating factor for $B$ keeps $B<0$. A first return of $w'$ to zero would require $w''\le0$, contradicting $w''=-4vXB>0$ there.`,
 t`沿用上栏假设且 $\mathcal A<0$。对 $j>1$ 记 ${vars}。由 $H\ge\sqrt S>k$ 知 $P>0$。又有 $0<y_j<1$ 且 $y_j'>0$。事实上 $E_j$ 非减而 $T_1+\eta$ 严格递减，用相同的积分因子解轨道方程得 $Y_j\le E_j Z$ 及 $X>(T_1+\eta)Z$，其中 $Z'+\xi Z=1,\ Z(0)=0$。故 $Y_j'/Y_j>X'/X$。`+
 '\n\n'+t`先证 $P\zeta_j<2E_j$。直接求导得 ${aux}。中心展开给出 ${ee}。若与 $2E_j/P$ 首次接触，由 $Z_j=Y_j(2k-\zeta_j)>0$ 得 $\zeta_j<2k$，于是 $\zeta_j'/\zeta_j=-3k+\zeta_j<-k$，但 $(\log(2E_j/P))'=E_j'/E_j-k+2J/P>-k$，矛盾。利用 $w'/v=J+\eta-kP$ 得 ${diff}。`+
 '\n\n'+t`令 ${gg}。于是 $G>0$ 且 $G'<2Mw'/v$。径向方程变为 $w''+(\xi+2X)w'=-4vX(w+G/2)$，从而 ${barrier}。因 $S\ge dX^2$，右端系数为负。末端从负侧趋于零，故存在首个驻点，此处 $w''\ge0$，于是 $B\le0$。若等号成立，则 $B'<0$，对径向方程求导得 $w'''=-4vXB'>0$，与左侧 $w'<0$ 矛盾。因此 $w''>0$。此后只要 $w'\ge0$，积分因子就保证 $B<0$。若 $w'$ 首次回到零，应有 $w''\le0$，这与该处 $w''=-4vXB>0$ 矛盾。`,[],['Uniqueness of the radial minimum','径向极小值的唯一性']);
 }
 if(neg){
 const sum=t`$L=\sum d_i(H_i/H_1)p_i'$`;
 put('odeCircle',t`Suppose $d=1$ and $-\eta<T_j(0)\le0$ on all surviving factors. The radial eigenvalue $w$ crosses from positive to negative exactly once and has exactly one critical point, a strict negative global minimum. Together with the preceding calculation this gives all zero and extremum counts on this branch.`+
 '\n\n'+t`Indeed $(\log(H_j/H_1))'=(T_j+\eta)/H_j-\eta/H_1>0$, by the same comparison with $Z$ (the singular homogeneous term gives $H_1>\eta Z$). Set ${sum}. Since each $p_j'>0$ for $j>1$, the derivative equations give $L'+(\xi-2k)L>0$. Thus $L$ can change sign only once, from minus to plus. Now $q''+\xi q'=2H_1 L$. The weighted derivative $e^{\int\xi}q'$ first decreases then increases, allowing an empty part. It is initially negative by the core expansion. All link coefficients are negative, so $w\sim 2\mathcal A/s^4<0$ tends to zero and there must be a turn.`,
 t`设 $d=1$ 且各保留因子均满足 $-\eta<T_j(0)\le0$。径向特征值 $w$ 恰从正变负一次，恰有一个驻点，是严格负的全局极小值。结合上一栏可知该分支全部零点数与极值数。`+
 '\n\n'+t`事实上，由与 $Z$ 的比较知 $(\log(H_j/H_1))'=(T_j+\eta)/H_j-\eta/H_1>0$，其中奇异齐次项给出 $H_1>\eta Z$。记 ${sum}。因 $j>1$ 时 $p_j'>0$，由导数方程得 $L'+(\xi-2k)L>0$。故 $L$ 至多从负变正一次。再由 $q''+\xi q'=2H_1L$，加权导数 $e^{\int\xi}q'$ 先减后增，允许某段为空。由中心展开知它起初为负，而所有截链系数都为负，故 $w\sim 2\mathcal A/s^4<0$ 趋于零，必恰有一次转向。`,[],['One radial zero and one minimum','径向恰一个零点和一个极小值']);
 }

 const links=t`$x=s+2\lim(\xi-s/2),\ c_i=\lim a_i/s,\ D_i=\mu_i/c_i^2-(n-2),\ \mathcal A=\sum d_iD_i,\ B_2=\sum d_iD_i^2$`;
 const leading=t`$\rho_i=D_ix^{-2}+(4D_i+2D_i^2-2\mathcal A)x^{-4}+O(x^{-6}),\quad w=2\mathcal A x^{-4}+O(x^{-6})$`;
 const critical=t`$\mathcal A=0,\ B_2>0:\quad R\sim2B_2 x^{-4},\quad w\sim8B_2x^{-6},\quad D_i=0\ \Rightarrow\ \rho_i\sim-4B_2 x^{-6}$`;
 const aux=t`$B=v^2 J-\eta(vH-q)=\eta(R-2w)+\sum d_i\rho_i^2-w^2$`;
 const ode=t`$\rho_i''+a\rho_i'+c\rho_i=2p_i B/v^2,\quad a=\xi+2(H_i-k),\quad c=2p_i(\xi-k)/v$`;
 const count=['For each fixed profile the moving eigenvalues have finitely many zeros and critical points. Count distinct positive radii, with multiplicities of the eigenspaces suppressed. ','每条固定剖面上，各变化特征值只有有限个零点和驻点。按不同正半径计数，不重复计算特征空间的重数。'];
 const allzero=ak||group;
 const endnote=allzero?[' The case $B_2=0$ is treated separately below.','下栏另证 $B_2=0$ 的情形。']:[' At least one link coefficient is nonzero here.','此处至少一个截链系数非零。'];
 put('odeCounts',count[0]+t`Put ${links}. For $B_2>0$ the first nonzero term below gives the eventual sign and the derivative has the opposite sign. Each crossing of odd order reverses the sign. Thus the parity of those crossings follows from the initial and final signs. The radial and collapsing values start at $u-1/2$, the other values at $-1/2$.`+
 '\n\n'+leading+'. '+critical+'.'+endnote[0]+'\n\n'+
 t`Indeed $H_i=x^{-1}+2D_i x^{-3}+o(x^{-3})$. The expansion continues in odd powers. From $H_i$ through order $x^{-l}$ integrate $(\log(a_i/x))'=H_i-1/x$ from infinity to expand $T_i$ through order $x^{-l-1}$ and integrate $\xi'-1/2=-S$ for $\xi$ through $x^{-l}$. Match $H_i'+\xi H_i=T_i+\eta$ one order further, through $x^{-l-2}$ in $H_i$. The residual $o(x^{-l-1})$ gives error $o(x^{-l-2})$ by the integrating factor since $\xi\sim x/2$. Iterating extra orders and substituting back justifies differentiation. For the last coefficient use ${aux}. The derivative equation after eliminating $T_i$ is ${ode}. For $\mathcal A=D_i=0$ we have $B=B_2 x^{-4}+2\eta B_2 x^{-4}+O(x^{-6})$. Matching order six gives the stated coefficient. The radial term follows from $R'=-2vw$. Analyticity on every regular interval and the nonconstant core expansions exclude accumulation at finite distance.`,
 count[1]+t`记 ${links}。若 $B_2>0$，下式中首个非零项给出末端符号，导数最终异号。奇数阶零点处变号，因此首末符号决定变号次数的奇偶性。径向和塌缩方向从 $u-1/2$ 出发，其余方向从 $-1/2$ 出发。`+
 '\n\n'+leading+'。'+critical+'。'+endnote[1]+'\n\n'+
 t`事实上 $H_i=x^{-1}+2D_i x^{-3}+o(x^{-3})$。该展开可按奇次幂继续。已知 $H_i$ 至 $x^{-l}$ 阶，从无穷远积分 $(\log(a_i/x))'=H_i-1/x$ 即得 $T_i$ 至 $x^{-l-1}$ 阶，积分 $\xi'-1/2=-S$ 得 $\xi$ 至 $x^{-l}$ 阶。代回 $H_i'+\xi H_i=T_i+\eta$ 配系数，得到 $H_i$ 的 $x^{-l-2}$ 项。因 $\xi\sim x/2$，积分因子把 $o(x^{-l-1})$ 残差降为 $o(x^{-l-2})$。多迭代几阶后代回原方程即得导数展开。计算末项时用 ${aux}，在导数方程消去 $T_i$ 得 ${ode}。若 $\mathcal A=D_i=0$，则 $B=(1+2\eta)B_2 x^{-4}+O(x^{-6})$，比较六阶项即得。径向项由 $R'=-2vw$ 给出。正则区间的解析性及中心处非常值的首项展开排除了有限距离处的聚点。`,[],['Finitely many zeros for each profile','固定剖面的零点与驻点有限']);
 if(allzero){
 const z=t`$E=e^{-\int_1^s\xi},\ V=\prod a_i^{d_i},\ P=R'+vR=v(R-2w)$`;
 const wp=t`$w'+(\xi+\eta/v)w=(\eta R+\sum d_i\rho_i^2)/v$`;
 const pp=t`$(VP)'=V[(R+n/2-1)R-2|\mathrm{Ric}|^2]$`;
 const diff=t`$y''+\xi y'+\beta y=0,\quad \beta=O(s^{-2})$`;
 const dode=t`$z''+(a-c'/c)z'+(a'+c-ac'/c)z=c(B/(v\xi-q))',\quad z=\rho_i'$`;
 put('odeFast',t`Suppose all $D_i=0$. The cone $H_i=1/x,\ T_i=(n-2)/x^2,\ \xi=x/2+(n-1)/x$ solves the system, so the preceding unique power expansions give decay faster than every power for all Ricci components and derivatives. The scalar comparison at $\mathcal A=0$ gives $R,w>0$ on this nonflat moving profile. Put ${z}. By ${wp}, $w\gtrsim E/s$. Integrating this differential inequality forward over length $1/s$ gives $w(t)\gtrsim w(s)$ there, so $R(s)\gtrsim w(s)$ by $R'=-2vw$.`+
 '\n\n'+t`For each pair $y=\log((a_i/c_i)/(a_j/c_j))$ tends to zero and solves ${diff} by the mean value formula. A solution $h$ with data $(1,0)$ far out has a positive limit. Indeed while $|h|\le2$, integrating $(h'/E)'=-\beta h/E$ gives $|h'|\le C s^{-3}$ by comparison with $s^{-3}/E$, closing the bound. Reduction of order gives $y=C h\int_s^\infty E/h^2$, hence $y'=O(E)$. Thus $\rho_i-\rho_j=O(sE)$ and each $\rho_i=O(s^2R)$ by the trace.`+
 '\n\n'+t`Now ${pp} has right side asymptotic to $(n/2-1)VR$. Since $VP\to0$, $P<0$ on the tail. In fact $-P\asymp R/s$. For the upper bound integrate to infinity using $R'/R<-v$ and polynomial volume growth. For the lower bound integrate over length $1/s$ using $|R'/R|=O(s)$. Hence $P'\sim(n/2-1)R$, $w'\sim-vR/2$, $B\sim\eta P/v<0$ and $B'\sim\eta P'/v>0$ by rapid decay. Thus the forcing for $\rho_i$ is negative and that for its derivative in ${dode} is positive. Both operators have first derivative coefficient $\sim s/2$ and bounded zeroth coefficient. Each sends $e^{-s^2/8}$ to a negative function far out. Divide the unknown by this positive function. With negative forcing the quotient cannot have a negative minimum, and any stationary zero is a strict maximum. This permits at most two tail zeros. Reverse signs for positive forcing. This proves finiteness also on the Ricci-flat cone.`,
 t`设各 $D_i=0$。锥解 $H_i=1/x,\ T_i=(n-2)/x^2,\ \xi=x/2+(n-1)/x$ 满足方程，由上一栏幂级数系数唯一，所有 Ricci 分量及导数均比任意负幂衰减更快。由 $\mathcal A=0$ 的标量比较知非平坦变化部分上 $R,w>0$。记 ${z}。由 ${wp} 得 $w\gtrsim E/s$。在向前长 $1/s$ 的区间上积分，得其上 $w(t)\gtrsim w(s)$，再由 $R'=-2vw$ 得 $R(s)\gtrsim w(s)$。`+
 '\n\n'+t`任取两块，$y=\log((a_i/c_i)/(a_j/c_j))$ 趋零，由均值公式满足 ${diff}。在充分远处取初值 $(1,0)$ 的解 $h$ 有正极限。事实上在 $|h|\le2$ 时，积分 $(h'/E)'=-\beta h/E$ 并与 $s^{-3}/E$ 比较得 $|h'|\le C s^{-3}$，故上述界持续成立。降阶得 $y=C h\int_s^\infty E/h^2$，故 $y'=O(E)$。因此 $\rho_i-\rho_j=O(sE)$，取迹得各 $\rho_i=O(s^2R)$。`+
 '\n\n'+t`此时 ${pp} 右端渐近于 $(n/2-1)VR$。因 $VP\to0$，末端 $P<0$，且 $-P\asymp R/s$。上界用 $R'/R<-v$ 和多项式体积增长积分至无穷远，下界用 $|R'/R|=O(s)$ 在长 $1/s$ 的区间积分。于是 $P'\sim(n/2-1)R$，$w'\sim-vR/2$，由快速衰减知 $B\sim\eta P/v<0$ 且 $B'\sim\eta P'/v>0$。因此 $\rho_i$ 的强迫项负，其导数方程 ${dode} 的强迫项正。两算子一阶系数均渐近于 $s/2$，零阶系数有界，在充分远处作用于 $e^{-s^2/8}$ 均为负。用该正函数除未知量，强迫项负时商不能有负极小值，且驻零点必为严格极大值，故末端至多两个零点。强迫项正时反号即可。这就包括了 Ricci 平坦锥情形。`,[],['The Ricci-flat cone','Ricci 平坦极限锥']);
 }

 if(group||ex||twist){
 const pair=t`$\mathbb R^{d+1}\times S^m,\quad b=a_2(0),\quad T_2(0)=(m-1)/b^2$`;
 const scale=t`$r=s/b,\ A_i=a_i(br)/b,\ h_i=A_i'/A_i,\ \tau_i=b^2T_i,\ V=v/b,\ \delta=b^2$`;
 const sums=t`$H=\sum d_i h_i,\ S=\sum d_i h_i^2$`;
 const eq=t`$h_i'=\tau_i+\delta\eta-(H+\delta V)h_i,\quad V''=(S+\delta\eta)V-(H+\delta V)V'$`;
 const fuchs=t`$X=(rh_1,rh_2,r^2\tau_1,r^2\tau_2,V/r,V'),\quad X_0=(1,0,d-1,0,u,u)$`;
 const spec=t`$-1,2-2d,1-d,2,0,-d-1$`;
 const lim=t`$H'=-S,\quad V'+HV=(d+1)u,\quad p_i=Vh_i,\quad q=V'$`;
 put('odeZoom',t`Use unit spheres on the moving cover ${pair}. The following limit is on fixed finite rescaled intervals only. Write ${scale}, with primes in $r$ and local notation ${sums}. Then ${eq}. At $\delta=0$ the metric is Ricci-flat by the radial and orbit equations. One has ${lim} by integration and smoothness. The original Ricci values are recovered from $p_i-\eta,q-\eta$, without multiplying these differences by $\delta$.`+
 '\n\n'+t`To check continuous dependence at the core, set ${fuchs}. Use $rX'=\mathcal F(X,r^2,\delta)$ from the two equations and $\tau_i'=-2h_i\tau_i$. The linearization in $X$ at the core has spectrum ${spec}. The coefficient $X_2$ of $r^2$ solves $(2I-\mathcal F_X)X_2=\partial_{r^2}\mathcal F$. The fourth row is free and fixed by $(X_2)_4=m-1$, leaving an invertible system. For $Y=(X-X_0)/r^2-X_2$, $rY'=MY+r^2G(r^2,Y,\delta)$ with $M=\mathcal F_X-2I$ and smooth $G$. The zero eigenvalue is simple and all others have negative real part. Thus $(r/t)^M$ is bounded for $0<t\le r$. Integrating the kernel $(r/t)^M tG$ from zero is a uniform contraction on a small ball for small $r$, giving continuity down to $\delta=0$. Ordinary dependence away from zero gives convergence on each compact interval of the limiting solution.`,
 t`在变化部分的覆盖上取单位球面，${pair}。以下极限仅用于固定的有限缩放区间。记 ${scale}，撇号改为对 $r$ 求导，本栏用 ${sums}。则 ${eq}。当 $\delta=0$ 时径向和轨道方程给出 Ricci 平坦度量。由积分及光滑初值得 ${lim}。原尺度的 Ricci 特征值为 $p_i-\eta,q-\eta$，这两个差无需再乘 $\delta$。`+
 '\n\n'+t`为验证奇异轨道处的连续依赖，取 ${fuchs}。由上述两式和 $\tau_i'=-2h_i\tau_i$ 写出 $rX'=\mathcal F(X,r^2,\delta)$。中心处对 $X$ 线性化，谱为 ${spec}。二次项系数满足 $(2I-\mathcal F_X)X_2=\partial_{r^2}\mathcal F$。第四行自由，由 $(X_2)_4=m-1$ 固定，余下方程可逆。令 $Y=(X-X_0)/r^2-X_2$，则 $rY'=MY+r^2G(r^2,Y,\delta)$，其中 $M=\mathcal F_X-2I$，$G$ 光滑。零特征值单重，其余实部为负。故 $0<t\le r$ 时 $(r/t)^M$ 一致有界。将核 $(r/t)^M tG$ 从零积分，在充分小的 $r$ 上对小球给出一致压缩映射，故连续依赖延伸到 $\delta=0$。离开零点由常规连续依赖即得极限解每个紧区间上的收敛。`,[],['Rescaling at a small singular orbit','小奇异轨道的缩放极限']);
 {
 // A circle collapses. R is the scalar curvature of the moving factor only.
 const region=t`$d=1,\quad m\ge2,\quad m/4<u<(m+2)/4,\quad 0<b=a_2(0)\ll1$`;
 const lower=t`$u_0=(m+1)/4,\qquad u_*=\frac{1}{2g_m(z_*)}$`;
 const two=t`$m=2:\quad z_*=(1+\sqrt{10})/9,\quad 3/4<u<\frac{729}{914-40\sqrt{10}}\simeq0.925704$`;
 const D=t`$D_2=(m-1)/c_2^2-m,\quad c_2=\lim_{s\to\infty}a_2(s)/s$`;
 const proofScope=twist?['On the moving cover, omit the fixed hyperbolic factor. ','在变化部分的覆盖上计算，略去固定的双曲因子。']:['',''];
 put('odeThree',proofScope[0]+t`Fix ${region}. Smallness of $b$ depends on $m,u$. No explicit cutoff is asserted. Put ${lower}, where $z_*$ minimizes the function below. In the whole indicated range the radial eigenvalue $w$ has exactly three interior critical points in the order minimum, maximum, minimum. The last minimum is negative. Its global maximum is $u-1/2$ at the core.`+
 '\n\n'+t`For $u_0<u<u_*$, $w$ has exactly three simple zeros with successive signs $+,-,+,-$. For $u\le u_0$ or $u>u_*$ it has exactly one simple zero. At $u=u_*$ the first minimum has limit zero, and we leave the zero count undecided. All cases are restricted to the interval above. In dimension four the three-zero range is ${two}. It includes $u=4/5$.`+
 '\n\n'+t`The circle has one zero followed by one negative minimum. For the sphere use ${D}. Its global minimum is $-1/2$ at the core. For $u\le u_0$ it stays negative, with one interior maximum followed by one minimum. For $u>u_0$ it crosses to a positive global maximum. It then decreases to zero if $D_2\ge0$. If $D_2<0$, it crosses back through zero and has one negative minimum before tending to zero. The condition on $D_2$ uses the end cone.`,
 proofScope[1]+t`固定满足 ${region} 的参数。$b$ 的小量条件依赖于 $m,u$，此处未给显式界。记 ${lower}，其中 $z_*$ 为下栏函数的极小点。在上述整个区间，径向特征值 $w$ 恰有三个内部驻点，依次为极小、极大、极小。最后一个极小值为负，全局最大值为中心的 $u-1/2$。`+
 '\n\n'+t`在 $u_0<u<u_*$ 时，$w$ 恰有三个单零点，符号依次为 $+,-,+,-$。若 $u\le u_0$ 或 $u>u_*$，则恰有一个单零点。$u=u_*$ 时首个极小值的极限为零，此处不判定零点数。以上各情形都限于首段区间。四维的三零点范围为 ${two}，包含 $u=4/5$。`+
 '\n\n'+t`圆方向恰有一个零点和随后的一个负极小值。球面方向记 ${D}，全局最小值为中心的 $-1/2$。当 $u\le u_0$ 时恒负，先后有一个内部极大值和一个内部极小值。当 $u>u_0$ 时先穿过零点，到达正的全局最大值。此后若 $D_2\ge0$，则严格递减趋于零。若 $D_2<0$，则再次过零，取得唯一负的内部极小值后趋于零。$D_2$ 的判别依赖于末端锥。`,[],['Three interior radial extrema for a small initial sphere','小初始球面分支的三个径向内部极值']);
 const schwarz=t`$y=A_2,\quad y'=\sqrt{1-y^{1-m}},\quad A_1=2y'/(m-1),\quad V=\frac{2u(y^{m+1}-1)}{(m+1)y^m y'}$`;
 const val=t`$z=1/y,\quad p_2=\frac{2u}{m+1}(1-z^{m+1}),\quad q=u g_m(z)$`;
 const g=t`$(m+1)g_m(z)=2+2m z^{m+1}-(m-1)\frac{z^{m-1}(1-z^{m+1})}{1-z^{m-1}}$`;
 const pol=t`$(m+1)(1-z^{m-1})^2z^{2-m}g_m'(z)=-(m-1)^2+2m(m+1)z^2-2m(m+3)z^{m+1}+(m+1)^2z^{2m}$`;
 const sample=t`$m=2,\ u=4/5:\quad w|_{y=1,2,10}=3/10,-1/15,3/625$`;
 put('odeCoreCount',t`In the Ricci-flat limit with $r=s/b$ take ${schwarz}. Use $y(0)=1,\ y'(0)=0,\ y''=(m-1)/(2y^m)$ to select the increasing solution. These functions satisfy the limiting equations, $A_1'(0)=1$ and $V'(0)=u$. Substitution in $V'+HV=2u$ gives ${val}, where ${g}. For example ${sample}.`+
 '\n\n'+t`Differentiation gives ${pol}. The polynomial has a double root at one since $g_m(1)=1,\ g_m'(1)=m$ by expansion. It is negative at zero and positive just below one. Descartes’ rule of signs allows at most three positive roots with multiplicities. Hence there is exactly one simple root $z_*\in(0,1)$ and $0<g_m(z_*)<g_m(0)=2/(m+1)$. Positivity also follows from $V''+HV'=SV$ and the initial data.`+
 '\n\n'+t`The core contraction depends smoothly on $b^2$ by differentiating the integral equation with the same contraction bound. In particular the correction to the constant term of its unknown is $O(r^2)$ uniformly. Substitution into the differential equations gives the differentiated series at zero. Thus on each fixed large rescaled interval the radial value first decreases to a nondegenerate minimum and then increases, while the spherical value increases. Near $r=0$ the quadratic coefficients of the two limiting values are $-um(m-1)/4$ and $u(m-1)/2$ respectively. Away from zero use smooth dependence and the simple root.`,
 t`取 $r=s/b$。前述 Ricci 平坦极限中令 ${schwarz}，用 $y(0)=1,\ y'(0)=0,\ y''=(m-1)/(2y^m)$ 选出递增解。这些函数满足极限方程，且 $A_1'(0)=1,\ V'(0)=u$。代入 $V'+HV=2u$ 得 ${val}，其中 ${g}。例如 ${sample}。`+
 '\n\n'+t`求导得 ${pol}。展开得 $g_m(1)=1,\ g_m'(1)=m$，故右侧多项式在 $z=1$ 处有二重根。它在零处为负、在 $z=1$ 的左邻域为正。系数变号三次，按重数计至多有三个正根，故在 $(0,1)$ 恰有一个单根 $z_*$，且 $0<g_m(z_*)<g_m(0)=2/(m+1)$。正性也由 $V''+HV'=SV$ 及初值直接得到。`+
 '\n\n'+t`对中心积分方程求参数导数，利用同一压缩界可知解光滑依赖于 $b^2$。特别地，压缩映射不动点相对于常数项的修正一致为 $O(r^2)$，代回微分方程即得中心导数展开。因此在每个固定的充分大重标度区间内，径向特征值先减至一个非退化极小值后递增，球面特征值递增。在 $r=0$ 附近两个极限值的二次项系数分别为 $-um(m-1)/4$ 与 $u(m-1)/2$，离开零点后用光滑依赖及根的单性。`,[],['The limiting radial minimum','极限剖面的径向极小值']);
 const param=t`$U=2u/(m+1),\quad \sigma=\eta/(m+1),\quad K=(U+\sigma-\eta)/m>0$`;
 const area=t`$x=a_2,\quad t=x^2,\ z=b/x,\ h=z^{m-1},\ \ell=x',\ j=xH_1,\ V=v/x,\ I=\int_0^s v,\quad \dot Z=x\partial_x Z$`;
 const sys2=t`$\ell\dot j=-(m-1)\ell j-j^2+\eta t-tVj,\qquad \ell\dot\ell=(m-1)(1-\ell^2)+\eta t-(j+tV)\ell$`;
 const sys3=t`$\ell\dot V=2u+I-tV^2-[j+(m+1)\ell]V,\qquad \ell\dot I=tV,\quad q=2u+I-tV^2-(j+m\ell)V$`;
 const orig=t`$L=\sqrt{1-h},\quad Z=(I,j,\ell,V),\quad Z_0=(0,(m-1)h/(2L),L,U(1-z^{m+1})/L)$`;
 const quot=t`$(Z-Z_0)/t\longrightarrow(U/2,\sigma,-K/2,-U(m-1)K/(2(m+3)))$`;
 const trans=t`$q=u g_m(z)-2mUK t/(m+3)+o(t),\quad p_2=U(1-z^{m+1})-U(m+1)K t/(m+3)+o(t)$`;
 const tail=t`$x_b=b^{(m-1)/(m+5)},\qquad h(x_b)=x_b^6$`;
 const coef=t`$j(x_b)=\sigma t+\nu t^2+o(t^2),\quad \nu=(\eta K/2-\sigma(\sigma+U))/(m+3)$`;
 put('odeBridge',t`Set ${param}. Use the increasing sphere radius as coordinate, with new local notation ${area}. Primes again denote $s$ derivatives. The orbit equations and $q+\xi v=2u+I$ yield ${sys2}, ${sys3}. Put ${orig}. Setting $t=0$ in the system while varying $z$ gives the comparison orbit $Z_0$.`+
 '\n\n'+t`In the joint limit $x,z\to0$ we have ${quot}. The first two dot derivatives of the quotient tend to zero. To see this, start at $x=L_0 b$ with $L_0$ large and fixed. The initial quotient is bounded by smooth dependence on $b^2$ and transversality of this section in the rescaled problem. Write $\dot Z=F(Z,t)$. The quotient $E$ solves $\dot E=(A-2\,\mathrm{Id})E+C$ with $A,C$ averages of $F_Z,F_t$ on the segment from $(Z_0,0)$ to $(Z,t)$. At $(0,0,1,U)$ and $t=0$ the Jacobian is triangular with diagonal $0,1-m,2-2m,-1-m$. The limiting shifted matrix therefore has strictly negative eigenvalues.`+
 '\n\n'+t`In a small neighborhood the matrix error times the integrated norm of the limiting semigroup is less than $1/2$. Variation of constants gives a uniform bound on $E$ there. Taking $L_0$ large, then restricting $x$ to be small, closes the neighborhood estimate by $Z=Z_0+tE$. On any fixed backward interval in $\log x$ the coefficients converge to their limits and the distance to the starting time tends to infinity. Exponential decay then gives the stated limiting equilibrium. Differentiating the equations yields the derivative limits.`+
 '\n\n'+t`Thus ${trans}, with the error orders preserved through two dots. Since $u g_m(z)=U-U(m-1)h/2+o(h)$, both second dot derivatives are strictly negative for small $x,z$. Take ${tail}. At $x_b$ both first dot derivatives are negative. The fixed rescaled interval can end at any sufficiently large $x/b=L_0$, where both first derivatives are positive. Thus each value has exactly one maximum in between. Both maxima tend to $U-\eta$ after subtracting $\eta$. At $U=\eta$ both are strictly negative by the displayed expansions.`+
 '\n\n'+t`For the end argument we need ${coef} through one dot. Apply $\partial_{\log x}+m-1$ to $j-(Z_0)_2-\sigma t$. The result is $(m+3)\nu t^2+o(t^2)+O(ht)$ by the equations. Integration gives an initial contribution $O(b^2h)$ and the last error contributes $O(ht)$. For the little-oh term one may split at any fixed large $x/b$ and use the joint limit on the remaining interval. Since $(Z_0)_2=O(h)$ this proves the refinement at $x_b$.`,
 t`记 ${param}。用递增的球面半径作坐标，局部记号为 ${area}。撇号恢复为对 $s$ 求导。轨道方程及 $q+\xi v=2u+I$ 给出 ${sys2}，${sys3}。记 ${orig}。在方程中令 $t=0$ 而让 $z$ 变化即得比较轨道 $Z_0$。`+
 '\n\n'+t`在 $x,z$ 同时趋零的极限下有 ${quot}，且差商的一、二阶点导数均趋零。为证此式，从 $x=L_0 b$ 出发，先固定充分大的 $L_0$。由重标度问题中解对 $b^2$ 的光滑依赖及截面的横截性，初始差商有界。写成 $\dot Z=F(Z,t)$。差商 $E$ 满足 $\dot E=(A-2\,\mathrm{Id})E+C$，其中 $A,C$ 是 $F_Z,F_t$ 在从 $(Z_0,0)$ 到 $(Z,t)$ 的线段上的平均值。在 $Z=(0,0,1,U),t=0$ 处，关于 $Z$ 的导数是三角矩阵，对角元为 $0,1-m,2-2m,-1-m$。减去两倍单位矩阵后，特征值严格为负。`+
 '\n\n'+t`在小邻域中，矩阵误差乘以极限半群范数的积分小于 $1/2$，故常数变易公式给出 $E$ 的一致界。先取大 $L_0$ 再限制 $x$ 充分小，由 $Z=Z_0+tE$ 保证轨道仍在该邻域。任意固定长度的对数半径后向区间上，系数一致趋于极限，且与初始截面的距离趋于无穷。由指数衰减得上述极限平衡值。对方程求导即得导数极限。`+
 '\n\n'+t`因此 ${trans}，余项在求两次点导数后仍为同阶。因 $u g_m(z)=U-U(m-1)h/2+o(h)$，当 $x,z$ 同时充分小时，两者的二阶点导数均为负。取 ${tail}。在 $x_b$ 处两者的一阶点导数均为负，而在固定充分大的 $x/b=L_0$ 处均为正。故两者在此之间各恰有一个极大值。减去 $\eta$ 后，这两个极大值都趋于 $U-\eta$。当 $U=\eta$ 时由上述展开知它们均严格为负。`+
 '\n\n'+t`末端论证还需 ${coef}，此式可求一次点导数。将 $\partial_{\log x}+m-1$ 作用于 $j-(Z_0)_2-\sigma t$，由方程得 $(m+3)\nu t^2+o(t^2)+O(ht)$。积分后初值贡献为 $O(b^2 h)$，最后一项贡献为 $O(ht)$。对小阶余项可在任意固定的大 $x/b$ 处分段，在余下区间用联合极限。再由 $(Z_0)_2=O(h)$ 即得 $x_b$ 处的精细展开。`,[],['One radial and one spherical maximum between the two scales','两尺度之间各有一个径向和球面极大值']);
 const init=t`$X=H_2>Y=H_1>0,\qquad y=Y/X,\quad y'>0,\quad p_1'>0,\quad P=\xi-k,\quad \zeta=k-Y'/Y,\quad P\zeta<2\eta$`;
 const size=t`$\zeta=2\eta x_b/(m+3)+o(x_b),\quad P\sim(m-1)/x_b$`;
 const key=t`$P'=kP-2J,\quad\zeta'=2\eta-(\xi+2k)\zeta+\zeta^2$`;
 const con=t`$Z_1=p_1'/v=Y(2k-\zeta),\quad G=(1-y)Z_1,\quad B=w+G/2+w'/v$`;
 const comp=t`$Z_1'=Y(2w'/v-2\eta+P\zeta)<2Yw'/v,\quad w''+(\xi+2X)w'=-4vX(w+G/2),\quad B'+4XB<(2X-k-S/X)w'/v$`;
 put('odeOuter',t`At $x_b$ we have ${init}. Indeed $y\sim\sigma t,\ \dot y\sim2\sigma t,\ p_1\sim U\sigma t,\ \dot p_1\sim2U\sigma t$. The refined expansion gives ${size}. For later radii $y$ increases below the increasing barrier $\eta/(T_2+\eta)$ by its first order equation. The circle derivative stays positive by its integrating factor. Also $P>0$ by $H\ge\sqrt S>k$, and ${key}. A first contact $\zeta=2\eta/P$ is impossible since $\zeta<2k$ there, giving $\zeta'/\zeta<-k<-P'/P$.`+
 '\n\n'+t`Put ${con}. Substituting $w'/v=J+\eta-kP$ and $p_1'+mp_2'=-2vw-w'$ gives ${comp}. For the inequality use $G'<2(1-y)Yw'/v$ and $(1-y)Y=H-S/X$. Here $S\ge2X^2$. At $x_b$ the moving scalar curvature tends to $2u-(m+2)/2<0$. Since $R'=-2vw$ and $R\to0$, the radial value must be negative somewhere later. It starts the interval decreasing and tends to zero, so has a first stationary point. There $w''\ge0$, so $B\le0$. Equality would give $B'<0$ and $w'''=-4vXB'>0$, contradicting $w'<0$ on the left. Thus $w''>0$ and $w<0$ there. While $w'\ge0$ the inequality keeps $B<0$, excluding a return of $w'$ to zero. This proves uniqueness of the last minimum. The signs of the three extrema now give the radial counts.`,
 t`在 $x_b$ 处有 ${init}。这是因为 $y\sim\sigma t,\ \dot y\sim2\sigma t,\ p_1\sim U\sigma t,\ \dot p_1\sim2U\sigma t$，而精细展开给出 ${size}。往后由一阶方程知 $y$ 在递增函数 $\eta/(T_2+\eta)$ 下方严格递增。圆方向的导数由积分因子论证始终为正。又由 $H\ge\sqrt S>k$ 得 $P>0$，且 ${key}。首次接触 $\zeta=2\eta/P$ 时必有 $\zeta<2k$，故 $\zeta'/\zeta<-k<-P'/P$，矛盾。`+
 '\n\n'+t`令 ${con}。代入 $w'/v=J+\eta-kP$ 及 $p_1'+mp_2'=-2vw-w'$ 得 ${comp}，其中不等式用到 $G'<2(1-y)Yw'/v$ 及 $(1-y)Y=H-S/X$。此处 $S\ge2X^2$。在 $x_b$ 处变化部分的标量曲率趋于 $2u-(m+2)/2<0$。因 $R'=-2vw$ 且 $R\to0$，故径向特征值 $w$ 往后必取负值。它在本区间起初递减且最终趋于零，故存在首个驻点。此处 $w''\ge0$，于是 $B\le0$。等号将给出 $B'<0$ 及 $w'''=-4vXB'>0$，与左侧 $w'<0$ 矛盾。故该处 $w''>0$ 且 $w<0$。只要 $w'\ge0$，比较不等式就保持 $B<0$，排除 $w'$ 再次为零。这就证明了末段极小值的唯一性。由三个极值的符号即得径向零点数。`,[],['Exactly one further radial minimum','末段恰有一个径向极小值']);
 const defs=t`$U_i=-a_i''/a_i,\ A=U_2/X^2,\ C=-U_1/X^2,\ Z=T_2/X^2-(m-1),\ F=y^2-Z-2A-A^2$`;
 const odeS=t`$p_2''+[\xi+2X(1+A)]p_2'=2p_2X^2 F,\qquad U_2'+(\xi-X)U_2=X^3(Z-y^2)$`;
 const fd=t`$\dot F/2=y^2(1-y)+yC+mA^2+A(1+A)(y+v/X)>0$`;
 const loc=t`$x_{\rm rad}^{m+1}\sim\frac{(m-1)^2(m+3)}{8mK}b^{m-1},\quad x_{\rm sph}^{m+3}\sim\frac{m+3}{2K}b^{m+1},\quad x_{\rm circ}^{m+1}\sim\frac{(m-1)^2}{4\sigma}b^{m-1}$`;
 put('odeOuterSphere',t`On $x\ge x_b$ use ${defs}, with dots denoting $X^{-1}d/ds$. The expansions give $U_2\to K>0,\ U_1\to-\sigma<0$ at $x_b$ as $b\to0$. The latter stays negative since $U_1'+(\xi-Y)U_1=Y(Y^2-S)<0$. Direct substitution gives ${odeS}. While $A>0$, at every zero of $F$ one has ${fd}. Indeed $\dot y=y(1+A-y)+C,\ \dot Z=2A(Z+m-1),\ \dot A=-F+A(A-m+1-y-v/X)$. Hence the weighted derivative of $p_2$, initially negative, can only switch once to positive.`+
 '\n\n'+t`If $A$ first reaches zero, $Z-y^2\le0$ there. At equality $(Z-y^2)^{\cdot}/2=A(m-1)-y^2(1-y)-yC<0$ for $A\le0$. Equality at first contact would give $U_2'=0,\ U_2''<0$, impossible on approach from above. Hence $A\le0,\ Z<y^2$ persist. Every later stationary point satisfies $k=X(1+A)>0$, hence $F>0$ and it must be a minimum. This proves the count using the sign at $x_b$ and the end sign given by $D_2$. At $D_2=0$ the next coefficient is $-2\mathcal A=2m>0$.`+
 '\n\n'+t`The area radii of the intermediate radial and spherical maxima and the circle minimum satisfy ${loc}. Set the dot derivatives of the overlap expansions to zero, using $p_1=U((m-1)h/2+\sigma t)+o(h+t)$. In each case the two leading terms have opposite signs and balance at the indicated scale.`,
 t`在 $x\ge x_b$ 时令 ${defs}，点表示 $X^{-1}d/ds$。由展开知 $b\to0$ 时 $x_b$ 处有 $U_2\to K>0,\ U_1\to-\sigma<0$。由 $U_1'+(\xi-Y)U_1=Y(Y^2-S)<0$ 知后者恒负。直接代入得 ${odeS}。当 $A>0$ 时，在 $F$ 的每个零点都有 ${fd}。这可由 $\dot y=y(1+A-y)+C,\ \dot Z=2A(Z+m-1),\ \dot A=-F+A(A-m+1-y-v/X)$ 得到。因此起初为负的 $p_2$ 加权导数至多从负变正一次。`+
 '\n\n'+t`若 $A$ 首次到零，则此处 $Z-y^2\le0$。在 $Z=y^2$ 且 $A\le0$ 时有 $(Z-y^2)^{\cdot}/2=A(m-1)-y^2(1-y)-yC<0$。若首次接触取等号则 $U_2'=0,\ U_2''<0$，与此前为正矛盾。故此后保持 $A\le0,\ Z<y^2$。以后的任一驻点满足 $k=X(1+A)>0$，故 $F>0$，只能是极小点。结合 $x_b$ 处符号与 $D_2$ 给出的末端符号即得计数。在 $D_2=0$ 时下一项系数为 $-2\mathcal A=2m>0$。`+
 '\n\n'+t`过渡区内径向极大点、球面极大点和圆方向极小点的球面半径依次满足 ${loc}。令过渡区展开式的点导数为零即可，其中 $p_1=U((m-1)h/2+\sigma t)+o(h+t)$。各式的两项主导项符号相反，在所列尺度上相互平衡。`,[],['Sphere and circle extrema and their locations','球面与圆方向的极值及其位置']);
 }
 }

 if(group){
 const hz=t`$d,m\ge2,\quad D=d+m\le8,\qquad u=(D+1)/(2(d+1))$`;
 const norm=t`$dt=H\,dr,\ X=(h_1-h_2)/H,\ Y=(\tau_1-\tau_2)/(d\tau_1+m\tau_2),\ a=S/H^2=(1+dm X^2)/D$`;
 const focus=t`$\dot X=(1-a)(Y-X),\quad\dot Y=-g(Y)X,\quad g(Y)=2(1+mY)(1-dY)/D$`;
 const ly=t`$\int_0^X z/(1-a(z))\,dz+\int_0^Y z/g(z)\,dz$`;
 const eig=t`$-\gamma\pm i\omega,\quad\gamma=(D-1)/(2D),\quad\omega=\sqrt{(D-1)(9-D)}/(2D)$`;
 const eq=t`$W=D/2-VH,\quad\dot W=-(1+a)W+dm X^2/2$`;
 const dev=t`$p_1-1/2=mX/2+o(l),\qquad p_2-1/2=-dX/2+o(l)$`;
 const akref=ref('S. Angenent & D. Knopf · Ricci solitons, conical singularities, and nonuniqueness · the Ricci-flat connecting orbit and its linearization','https://web.ma.utexas.edu/users/danknopf/RicciFlowNonuniquenessThroughSingularities_revised.pdf#page=27');
 put('odeSpiral',t`There is no uniform bound on the number of tangential zeros or interior extrema, even with the dimensions and $u$ fixed. Take ${hz}. For every integer $K>0$, all sufficiently small $b>0$ give at least $K$ sign changes and $K$ strict interior extrema on each of $\rho_1,\rho_2$. For instance $d=m=2$ gives $u=5/6$. This concerns the family with varying end cone.`+
 '\n\n'+t`Use the Ricci-flat limit above. The connecting orbit is familiar from the work of Angenent and Knopf. Here is a direct argument for the Ricci signs. Set ${norm}. Positivity of $h_i$ follows from their orbit equations. Since $H'=-S$ and $d\tau_1+m\tau_2=H^2-S$, we have ${focus}. These solutions continue to infinity. Indeed $H$ decreases with $(1/H)'=a\le1$, the radii increase, and $t\to\infty$. Both $X,Y$ are in $(-1/m,1/d)$. Here $1-a$ stays positive even on the closure. The function ${ly} has derivative $-X^2$ and diverges at both $Y$ boundaries. Hence the limit set lies in $X=0$ and invariance forces $Y=0$.`+
 '\n\n'+t`The linearization has eigenvalues ${eig}. The orbit cannot hit the origin by uniqueness since $X$ starts near $1/d$. In real coordinates reducing the linearization to rotation and dilation, the radius $l$ and a suitably oriented angle satisfy $(\log l)^{\cdot}=-\gamma+O(l)$ and $\dot\theta=\omega+O(l)$. By ${eq}, $W/l\to0$ since its equation has limiting damping $1+1/D-\gamma>0$ and forcing $O(l)$. Thus ${dev}. On alternating opposite rays with $X/l$ fixed away from zero both signs alternate. Choose $K+2$ such radii first, then use continuous dependence at these finitely many points. Between consecutive sign changes each component has an interior extremum, strict by analyticity.`,
 t`即使固定维数和 $u$，切向特征值的零点数与内部极值数也没有统一上界。取 ${hz}。任意给定正整数 $K$，一切充分小的 $b>0$ 都使 $\rho_1,\rho_2$ 各至少变号 $K$ 次，各至少有 $K$ 个严格内部极值。例如 $d=m=2$ 时 $u=5/6$。此处允许末端锥变化。`+
 '\n\n'+t`取上面的 Ricci 平坦极限。该连接轨道见 Angenent 与 Knopf 的工作，下面直接推导 Ricci 符号。记 ${norm}。轨道方程给出 $h_i>0$。由 $H'=-S$ 及 $d\tau_1+m\tau_2=H^2-S$ 得 ${focus}。因 $H$ 递减，$(1/H)'=a\le1$，半径递增，故解延至无穷远，且 $t\to\infty$。两变量都在 $(-1/m,1/d)$ 内，闭区间上 $1-a$ 仍为正。函数 ${ly} 沿轨道的导数为 $-X^2$，在 $Y$ 的两端发散。故极限集包含于 $X=0$，由不变性还须 $Y=0$。`+
 '\n\n'+t`线性化的特征值为 ${eig}。因 $X$ 从 $1/d$ 附近出发，由唯一性知轨道不能到达原点。在使线性化成为旋转伸缩的实坐标中，半径 $l$ 和选定方向的角度满足 $(\log l)^{\cdot}=-\gamma+O(l)$ 和 $\dot\theta=\omega+O(l)$。由 ${eq}，$W/l$ 的方程有极限阻尼 $1+1/D-\gamma>0$ 和 $O(l)$ 的强迫项，故趋零。于是 ${dev}。取两条相反射线使 $X/l$ 远离零，两分量在交替穿过它们时均交替变号。先选出 $K+2$ 个这样的半径，再仅对这些有限点用连续依赖。相邻变号之间必有内部极值，由解析性知可取严格极值。`,[akref],['Unbounded numbers of sign changes','变号次数无统一上界']);
 }
});
})();
