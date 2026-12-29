/* A closed interval invariant for the curvature blocks of growing warped products. */
(()=>{
const t=String.raw,eq=s=>[s,s];
const models='positive-warped-expander ricci-flat-link-expander negative-warped-expander s1-r3-expander s2-r2-expander angenent-knopf-expander ivey-dancer-wang bdgw-steady';
AtlasODE.add(models,(put,ref,slug,r)=>{
 const circle=slug==='s1-r3-expander',two=slug==='s2-r2-expander';
 const flat=slug==='ricci-flat-link-expander',neg=slug==='negative-warped-expander';
 const data=t`$u=-f''(0)>0,\ d=d_1,\ b_j=a_j(0),\ \sigma_j=(\mu_j/b_j^2-\lambda)/(d+1)>0\ (j>1)$, $\kappa=(\lambda+u+\sum_{j>1}d_j\sigma_j)/d$.`;
 const sharp=t`$E=\{0,\kappa\}\cup\{-\sigma_j:j>1\}\cup\bigcup_{j>1}b_j^{-2}\Theta_j$, $\quad m=\inf E,\quad M=\sup E$.`;
 const proof=t`$\bar V_i=\mu_i/[(d_i-1)a_i^2]-H_i^2$. $U_i'=(d_i-1)H_i(\bar V_i-U_i)+\sum_{j\ne i}d_j H_j(W_{ij}-U_i)-vU_i$. $V_{i,\theta}'=2H_i(U_i-V_{i,\theta})$, $W_{ij}'=H_j(U_i-W_{ij})+H_i(U_j-W_{ij})$.`;
 const special=circle?t`$\sigma_2=1/6,\ \kappa=(u-1/3)/2$.`:two?t`$\sigma_2=(b_2^{-2}+1/2)/2,\ \kappa=u+b_2^{-2}$.`:
 flat?t`$\sigma=1/[2(d+1)],\ e=n-d-1,\ \kappa=(u+(e-d-1)\sigma)/d>-\sigma$.`:'';
 const result=circle?t`$\inf K=-1/6,\ \sup K=\max\{0,(u-1/3)/2\}$`:two?t`$-\sigma_2\le K\le u+b_2^{-2}$`:t`$\inf K=\inf E,\quad\sup K=\sup E$`;
 const options=circle?['The lower endpoint is attained. For u below one third the upper endpoint is approached only at infinity. At or above one third the upper endpoint is attained on the singular orbit.','下端取到。若 u 小于三分之一，上端仅在无穷远逼近。等于或大于三分之一时上端在奇异轨道取到。']:
 two?['Both bounds are attained at the singular orbit.','上下界均在奇异轨道取到。']:
 flat?[t`If every remaining factor is flat, $m=-\sigma$ and $M=\max(0,\kappa)$. For a nonflat Ricci-flat factor retain its intrinsic extrema in $E$.`,t`若其余因子均平坦，$m=-\sigma$ 且 $M=\max(0,\kappa)$。若 Ricci 平坦因子不平坦，须在 $E$ 中保留其内蕴极值。`]:['',''];
 put('odeBounds',t`Growing branch. ${data} Let $\Theta_j$ be all intrinsic sectional values of $g_j$, empty for dimension one. Then ${sharp} These are the sharp global sectional bounds. All intermediate values occur on a connected model. Taking the intrinsic curvature operator spectra instead gives the two global spectral bounds by the same formula. The spectrum need not fill the interval. ${special} ${options[0]}`,
 t`限半径递增分支。${data} 令 $\Theta_j$ 为 $g_j$ 的全部内蕴截面曲率值，一维时为空集。则 ${sharp} 这就是全局截面曲率的精确上下界。连通情形下两界之间的所有值均能取到。将 $\Theta_j$ 改为内蕴曲率算子谱的并集，同一公式即给出全局谱的两端。谱未必填满整个区间。${special} ${options[1]}`,[],eq(result));
 put('odeBarrier',t`Write $v=-f'$. The Gauss and radial equations give ${proof} Omit the first term for $d_i=1$. The average $\bar V_i$ is the normalized trace on internal two-forms, also the average of the coordinate sectional values. Every right side is a sum of nonnegative multiples of differences toward other block values or zero. At fixed factor points one may keep just the two extreme intrinsic values. On $[\epsilon,L]$ the largest of these branches and zero cannot increase, and the smallest cannot decrease, by the one-sided derivative at a maximizing or minimizing branch. Let $\epsilon\downarrow0$. The initial values are precisely the listed bolt values, and zero is a limit on the end. This proves sharpness without assuming a sign on the intrinsic factors.`,
 t`写 $v=-f'$。由 Gauss 方程和径向方程得 ${proof} 若 $d_i=1$，省去首项。$\bar V_i$ 为内部二形式块的归一化迹，也等于正交标架中各坐标截面曲率的平均。每个右端都是指向其他分支或零的差值乘非负系数再求和。固定底因子的点，只需保留内蕴值的两个端点。在 $[\epsilon,L]$ 上考察达到极值的分支的单侧导数可知，连同零一起取最大值则不增，取最小值则不减。令 $\epsilon\downarrow0$，初值正是所列奇异轨道的值，零又是末端极限。由此得到精确界，无须假设内蕴曲率的符号。`,[],['Invariant interval for the coupled curvature equations','曲率方程组保持区间的证明']);

 const att=t`$m<0$, $M=0\iff\kappa\le0$ and $\sup\Theta_j\le0$ for every nonempty block.`;
 put('odeAttain',t`For closed factors the lower bound and any positive upper bound occur on the singular orbit. ${att} In that case zero is attained there exactly when $\kappa=0$, an intrinsic value is zero or there are at least two noncollapsing factors. Otherwise all initial blocks are strictly negative. They stay negative at finite positive radius by the scalar integrating factor for each equation. Use this test for sectional values and operator eigenvalues separately.`,
 t`闭因子情形下，下界和任何正的上界均在奇异轨道取到。总有 $m<0$。$M=0$ 当且仅当 $\kappa\le0$ 且每个非空块满足 $\sup\Theta_j\le0$。此时能在奇异轨道取到零当且仅当 $\kappa=0$、某个内蕴值为零或至少有两个非塌缩因子。否则所有初值严格为负，对每个方程取积分因子可知在有限正半径上仍严格为负。截面与算子谱要分别应用该判据。`,[],['Signs and attained endpoints for closed factors','闭因子的符号与端点取值']);
 const short=circle||two?eq(result):['Sharp bounds from the singular orbit and zero','由奇异轨道与零确定精确界'];
 for(const key of ['sectional','operator']){
  const op=key==='operator',old=r.fields[key]||['','',[]];
  const brief=op?circle||two?eq(result.replaceAll('K','\\operatorname{spec}\\mathcal R')):short:short;
  const text=[t`Atlas derivation on the growing branch. ${data} Use the intrinsic ${op?'operator spectra':'sectional values'} for $\Theta_j$. ${sharp} ${special} ${options[0]}`,t`本站推导，限递增分支。${data} 取 $\Theta_j$ 为各因子的内蕴${op?'曲率算子谱':'截面曲率值'}。${sharp} ${special} ${options[1]}`];
  r.fields[key]=[old[0]+' '+text[0],old[1]+' '+text[1],old[2]];
  AtlasBriefs[slug][key]=brief;
 }
 if(!neg&&!flat&&!circle){
  r.signs.sectional=r.signs.operator='mixed';
 }
});
})();
