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
 const result=circle?t`$\inf K=-1/6,\ \sup K=\max\{0,(u-1/3)/2\}$`:two?t`$K\in[-\sigma_2,u+b_2^{-2}]$`:t`$\inf K=m,\quad\sup K=M$`;
 const options=circle?[t`The upper bound occurs exactly when $-f''(0)\ge1/3$.`,t`上界能达到当且仅当 $-f''(0)\ge1/3$。`]:
 two?['Both endpoints occur.','两端均取到。']:
 flat?[t`If the remaining factors are flat, $m=-\sigma,\ M=\max(0,\kappa)$. A nonflat Ricci-flat factor contributes its own values.`,t`若其余因子都平坦，则 $m=-\sigma,\ M=\max(0,\kappa)$。非平坦 Ricci 平坦因子仍须计入其内蕴值。`]:['',''];
 put('odeBounds',t`On the strictly growing branch, ${data} Let $\Theta_j$ denote all sectional values of $g_j$, empty in dimension one. Then ${sharp} These are the sharp global sectional bounds. A connected model realizes every intermediate value. Using the intrinsic operator spectra for $\Theta_j$ instead gives the sharp spectral bounds. The spectrum need not fill the interval. ${special} ${options[0]}`,
 t`限半径严格递增分支。${data} 令 $\Theta_j$ 为 $g_j$ 的全部内蕴截面曲率值，一维时为空集。则 ${sharp} 这就是全局截面曲率的精确上下界。连通情形下两界之间的所有值均能取到。将 $\Theta_j$ 改为内蕴曲率算子谱的并集，同一公式即给出全局谱的两端。谱未必填满整个区间。${special} ${options[1]}`,[],eq(result));
 put('odeBarrier',t`Write $v=-f'$. The Gauss and radial equations give ${proof} For $d_i=1$ omit $\bar V_i$ and its term. Otherwise $\bar V_i$ averages the internal eigenvalues or the coordinate sectional values. At fixed factor points keep only the two intrinsic extremes. Since $v,H_i>0$, on $[\epsilon,L]$ the largest branch including zero cannot increase and the smallest cannot decrease. Let $\epsilon\downarrow0$. The initial blocks together with the end limit zero give $E$.`,
 t`写 $v=-f'$。由 Gauss 方程和径向方程得 ${proof} 若 $d_i=1$，省去 $\bar V_i$ 及相应项。否则 $\bar V_i$ 为内部块特征值的平均，也等于正交标架中各坐标截面曲率的平均。固定底因子的点，只需保留内蕴值的两个端点。因 $v,H_i>0$，在 $[\epsilon,L]$ 上取各分支与零的最大值则不增，取最小值则不减。令 $\epsilon\downarrow0$，初始分块连同末端极限零给出 $E$。`,[],['Invariant interval for the curvature equations','曲率方程组保持区间的证明']);
 put('odeAttain',t`Every sectional value and every operator eigenvalue lies strictly between its bounds for $s>0$. At an interior endpoint the branch derivative vanishes. For $V$ or $W$ this forces a radial block $U_i$ at the same endpoint. But $-vU_i$ points strictly inward at any nonzero endpoint. At an upper bound of zero the term with $W_{ij}<0$ forces $U_i'<0$ since there are at least two factors. For closed factors $m<0$ and any $M>0$ are attained at the singular orbit. If $M=0$, zero occurs precisely when $\kappa=0$, an intrinsic value is zero or there are at least two noncollapsing factors.`,
 t`在 $s>0$ 处，截面曲率与算子特征值均严格位于各自两界之间。若在内点取到端值，分支导数必为零。对 $V$ 或 $W$，这将迫使某个径向块 $U_i$ 取同一端值。若端值非零，$-vU_i$ 严格指向区间内部。若上界为零，因至少有两个因子，$W_{ij}<0$ 的项迫使 $U_i'<0$。闭因子时，负下界 $m$ 与任意正上界 $M$ 均在奇异轨道达到。若 $M=0$，则取到零当且仅当 $\kappa=0$、某个内蕴值为零或至少有两个非塌缩因子。`,[],['Endpoints occur only at the singular orbit','仅奇异轨道可能达到端点']);
 const diss=t`$Q=|\mathrm{Rm}|^2/4,\ A=\sum_i d_i U_i^2,\ B=\sum_i H_i\sum_\theta (U_i-V_{i,\theta})^2$. $G=\sum_{i<j} d_i d_j\left[H_j(U_i-W_{ij})^2+H_i(U_j-W_{ij})^2\right]$. $Q'/2=-vA-2B-G<0\ (s>0)$.`;
 const norm=t`$|\mathrm{Rm}|^2(0)=2d(d+1)\kappa^2+4(d+1)\sum_{j>1}d_j\sigma_j^2+\sum_{j>1}b_j^{-4}|\mathrm{Rm}(g_j)|_{g_j}^2$.`;
 const normBrief=circle?t`$\max|\mathrm{Rm}|^2=3(u-1/3)^2+1/3$`:
  two?t`$\max|\mathrm{Rm}|^2=4\kappa^2+16\sigma_2^2+4/b_2^4$`:t`$\partial_s|\mathrm{Rm}|^2<0\ (s>0)$`;
 put('odeNorm',t`At fixed factor points the squared norm decreases strictly from ${norm} For closed factors take each intrinsic maximum independently to get the global maximum. The infimum is zero and is never attained. To verify monotonicity count each internal eigenvalue with multiplicity. ${diss} Multiply the block equations by the respective eigenvalues and multiplicities, pairing the radial and internal terms and the radial and mixed terms. Equality would require all $U_i=W_{ij}=0$, impossible since $H_i,H_j>0$. The end limits give $Q\to0$.`,
 t`固定各因子上的点，曲率张量范数平方沿径向严格下降，初值为 ${norm} 若各因子闭，分别取末项中各内蕴范数平方的最大值就得到全局最大值。下确界为零，不取到。为验证单调性，内部特征值按重数求和。${diss} 各分块方程乘相应特征值及重数，径向项分别与内部项、混合项配方即得。若等号成立，所有 $U_i$ 和 $W_{ij}$ 均须为零，与 $H_i,H_j>0$ 矛盾。由末端极限知 $Q\to0$。`,[],eq(normBrief));
 for(const key of ['sectional','operator']){
  const op=key==='operator',old=r.fields[key]||['','',[]];
  const formula=circle?t`$m=-1/6,\ M=\max\{0,(-f''(0)-1/3)/2\}$`:
   two?t`$m=-(b(0)^{-2}+1/2)/2,\ M=b(0)^{-2}-f''(0)$`:
   t`$m=\min(0,\inf Q|_{s=0}),\ M=\max(0,\sup Q|_{s=0})$`;
  const subject=op?['the curvature operator eigenvalues','曲率算子特征值']:['sectional curvature','截面曲率'];
  const text=[t`Atlas calculation on the growing branch. For ${subject[0]} $Q$ the sharp bounds are ${formula}. Only the singular orbit can attain them. ${circle?options[0]:''}`,
   t`本站推导。递增分支上，${subject[1]} $Q$ 的精确上下界为 ${formula}。仅奇异轨道可能取到端值。${circle?options[1]:''}`];
  r.fields[key]=[(old[0]+' '+text[0]).trim(),(old[1]+' '+text[1]).trim(),old[2]];
  AtlasBriefs[slug][key]=circle||two?eq(formula):['Sharp bounds from the singular orbit and zero','由奇异轨道与零确定精确界'];
 }
 if(!neg&&!flat&&!circle)r.signs.sectional=r.signs.operator='mixed';
});
})();
