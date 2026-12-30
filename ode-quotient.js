/* Sharp bounds by radial comparison in the atlas normalization. */
(()=>{
const t=String.raw,eq=x=>[x,x],add=AtlasODE.add;

add('bohm-negative bohm-ricci-flat ivey-diagonal-quotient ivey-bundle-twist gomes-marrocos-expander',(put,ref,slug,r)=>{
 const bo=slug.startsWith('bohm'),gm=slug==='gomes-marrocos-expander',negative=slug==='bohm-negative';
 const variables=gm?t`$k=1,\ d_2=m,\ b_2=b_0,\ \sigma_2=\sigma,\ \kappa=U(0),\ (U_1,U_2,V_{2,1},W_{12})=(U,V,B,W)$.`:t`$k=d_1,\ b_j=a_j(0),\ \sigma_j=(\mu_j/b_j^2-\lambda)/(k+1),\ \kappa=U_1(0)$ $(j>1)$.`;
 const E=bo?t`$E=\{\kappa\}\cup\bigcup_{j>1}(\{-\sigma_j\}\cup b_j^{-2}\Theta_j)$, $\quad K(M)=[\min E,\max E]$.`:
 gm?t`$K(M)=[-\max\{1/2,\sigma\},\kappa],\quad\kappa=-1/2-F+m\sigma>b_0^{-2}$.`:
 t`$K(M)=[-\sigma_2,\max\{\kappa,b_2^{-2}\}],\quad\kappa=(1/(k+1)+m\sigma_2)/k$.`;
 const terms=bo?[t`Take $\Theta_j$ to be the intrinsic sectional values of $g_j$. For the two extreme operator eigenvalues replace these sets by the intrinsic spectra. Both bounds occur only at the singular orbit.`,t`$\Theta_j$ 取因子 $g_j$ 的内蕴截面值集。求算子谱两端时将它换成内蕴算子谱。两端仅在奇异轨道达到。`]:
 gm?[t`The operator has the same sharp bounds. Only the zero section realizes the maximum. The minimum occurs at every point on hyperbolic planes if $b_0^2\ge 2(m-1)$, and only at the core otherwise. At equality the core also realizes the minimum on mixed planes in the moving factor.`,t`算子谱也有相同的精确两端。最大值仅在零截面取到。当 $b_0^2\ge 2(m-1)$ 时每点的双曲平面都取到最小值，否则仅零截面能取到。等号情形下，零截面处变化因子内的混合平面也取到此值。`]:
 [t`At $R(0)=1$ both bounds occur only at the core and are also the global spectral extremes. The maximum equals $\kappa$ precisely when $b_2^2\ge k(k+1)-m(m-1)$.`,t`取 $R(0)=1$。两端仅在奇异轨道取到，也是算子谱的精确两端。最大值等于 $\kappa$ 当且仅当 $b_2^2\ge k(k+1)-m(m-1)$。`];
 put('odeBounds',variables+' '+E+' '+terms[0],variables+' '+E+' '+terms[1],[],bo?['Both endpoints on the singular orbit','两端均在奇异轨道达到']:eq(E));
 const hyp=gm?t`$(H_1,H_2)=(H,J),\ (d_1,d_2)=(1,m),\ \lambda=-1/2,\ v=-f',\ v'(0)=-F>0$`:
  bo?t`$v=-f'=0,\ d_1=k$`:t`$(d_1,d_2)=(k,m),\ \lambda=0,\ v=-f',\ v'(0)=1/(k+1)$`;
 const growth=bo?['All orbit Einstein constants are positive.','各轨道因子的 Einstein 常数均为正。']:
  [t`The identity $v''+\xi v'=(\sum d_iH_i^2-\lambda)v$ gives $v,v'>0$ for $s>0$ by an integrating factor.`,t`由 $v''+\xi v'=(\sum d_iH_i^2-\lambda)v$ 及积分因子，在 $s>0$ 时有 $v,v'>0$。`];
 const sys=t`$\bar V_i=\mu_i/[(d_i-1)a_i^2]-H_i^2\ (d_i>1)$. $U_i'=(d_i-1)H_i(\bar V_i-U_i)+\sum_{j\ne i}d_jH_j(W_{ij}-U_i)-vU_i$. $V_{i,\theta}'=2H_i(U_i-V_{i,\theta})$, $W_{ij}'=H_j(U_i-W_{ij})+H_i(U_j-W_{ij})$.`;
 const strict=bo?[
 t`If an endpoint occurred at $s>0$, the vanishing derivative of its branch would force a radial block at that endpoint. The radial equation then forces every adjacent mixed block, hence every radial block and internal average, to equal it. This is impossible. For a common value $-c=W_{12}<0$, positive intrinsic Ricci gives $H_1^2,H_2^2>c$, contradicting $H_1H_2=c$.`,
 t`若在 $s>0$ 取到端值，该分支导数为零，迫使某径向块同取端值。径向方程继而迫使所有相邻混合块，以及全部径向块与内部平均值均相等。若共同值为 $-c=W_{12}<0$，由内蕴 Ricci 正性有 $H_1^2,H_2^2>c$，与 $H_1H_2=c$ 矛盾。`]:
 [t`At an interior extremum equal to a bound, a zero derivative for $W$ or $V$ forces $U$ at the same bound. But $-vU_i$ points strictly inward since both bounds are nonzero.`,
 t`若内点取到某界，$W$ 或 $V$ 分支导数为零将迫使径向块取到同一界。两界都非零，故 $-vU_i$ 严格指向区间内部，矛盾。`];
 const fixed=gm?['The fixed hyperbolic plane adds the values $-1/2$ and zero, including product cross planes.','固定双曲平面及直积混合平面再加入 $-1/2$ 与零。']:
  slug==='ivey-bundle-twist'?['The fixed line adds only zero.','固定直线只增加零值。']:['',''];
 put('odeBarrier',t`Use just the varying radii, ${hyp}. ${growth[0]} The orbit equations preserve $H_i>0$. Differentiating the curvature blocks gives ${sys} Omit the internal term for a circle. The mean $\bar V_i$ lies between the internal extrema for both planes and eigenvalues. At fixed factor points keep those extrema, all radial and mixed blocks and zero. On $[\epsilon,L]$ their maximum cannot increase and their minimum cannot decrease by the derivative at any active branch. Send $\epsilon$ to zero. At the singular orbit the normal block equals $\kappa$, normal–tangent blocks equal $-\sigma_j$, and the surviving blocks are the scaled intrinsic ones. Zero lies between the two extremes. ${strict[0]} ${fixed[0]}`,
 t`仅取半径变化的因子，${hyp}。${growth[1]}轨道方程保持 $H_i>0$。微分曲率分块得 ${sys} 圆因子略去内部项。无论取截面还是算子特征值，平均值 $\bar V_i$ 都在内部块的两端之间。固定因子上的点，保留内部块的两个端值、各径向块、混合块与零。在 $[\epsilon,L]$ 上考察极值分支的导数知，最大值不增，最小值不减。令 $\epsilon$ 趋零。奇异轨道处法向块为 $\kappa$，法向与切向混合块为 $-\sigma_j$，保留块给出缩放后的内蕴值。零已在两端之间。${strict[1]}${fixed[1]}`,[],['Comparison along each normal geodesic','沿各法测地线的比较']);
 const diss=t`$P=\sum_i d_i U_i^2,\ B_*=\sum_i H_i\sum_\theta(U_i-V_{i,\theta})^2$. $G=\sum_{i<j}d_i d_j[H_j(U_i-W_{ij})^2+H_i(U_j-W_{ij})^2]$. $(|\mathrm{Rm}|^2)'/8=-vP-2B_*-G<0$.`;
 const norm=bo?t`$N=2k(k+1)\kappa^2+4(k+1)\sum_{j>1}d_j\sigma_j^2+\sum_{j>1}b_j^{-4}|\mathrm{Rm}(g_j)|_{g_j}^2$.`:
 gm?t`$N=1+4\kappa^2+8m\sigma^2+2m(m-1)b_0^{-4}$.`:
 t`$N=2k(k+1)\kappa^2+4(k+1)m\sigma_2^2+2m(m-1)b_2^{-4}$.`;
 const range=negative?t`$|\mathrm{Rm}|^2(M)=(n/[2(n-1)],N]$`:gm?t`$|\mathrm{Rm}|^2(M)=(1,N]$`:t`$|\mathrm{Rm}|^2(M)=(0,N]$`;
 const low=negative?['All operator eigenvalues tend to $-1/[2(n-1)]$, giving the lower limit.','算子全部特征值趋于 $-1/[2(n-1)]$，由此得下确界。']:
 gm?['The hyperbolic plane contributes the constant $1$ while the other curvature decays.','双曲平面恒贡献 $1$，其余曲率趋于零。']:['All curvature components tend to zero.','全部曲率分量趋于零。'];
 put('odeNorm',t`${range}, ${norm} The maximum is obtained only at the singular orbit by counting the normal, mixed and tangential two-forms there. ${low[0]} For strict decrease, count the internal eigenvalues with multiplicity and sum only over varying factors. ${diss} Multiply each block equation by its eigenvalue and multiplicity. Pairing the two terms of each radial–internal and radial–mixed interaction gives the displayed squares. Equality would force every radial block and internal average to coincide with all mixed blocks, excluded by the preceding argument in the Einstein cases. For a nonconstant potential it also forces all radial values to vanish, contradicting the negative mixed values.`,
 t`${range}，${norm} 最大值仅在奇异轨道达到，由法向、混合与切向二形式的重数算出。${low[1]}为证严格递减，内部特征值按重数求和，仅对变半径因子计数。${diss} 各块方程分别乘对应特征值及重数，径向与内部项、径向与混合项逐对配方即得。若取等号，全部径向块及内部平均值须与所有混合块一致，在 Einstein 情形已由上栏排除。势函数非常值时还须各径向块为零，与混合块为负矛盾。`,[],eq(range));
 const bounds=bo?t`$m_*=\min Q|_{s=0},\ M_*=\max Q|_{s=0}$`:
 gm?t`$m_*=-\max(1/2,\sigma),\ M_*=-1/2-f''(0)+m\sigma,\ \sigma=((m-1)/b(0)^2+1/2)/2$`:
 t`$m_*=-\sigma_2,\ M_*=\max\{b(0)^{-2},(1/(k+1)+m\sigma_2)/k\},\ \sigma_2=(m-1)/[(k+1)b(0)^2]$`;
 for(const key of ['sectional','operator']){
  const op=key==='operator',old=r.fields[key]||['','',[]];
  const value=op?['curvature operator eigenvalues','曲率算子特征值']:['sectional values','截面曲率'];
  const brief=gm?['Upper endpoint at the core, lower endpoint may persist','上界在零截面，下界可处处取到']:['Both endpoints only at the singular orbit','仅奇异轨道取到两端'];
  r.fields[key]=[(old[0]+t` Atlas calculation. The global infimum and supremum of the ${value[0]} $Q$ are ${bounds}. ${brief[0]}.`).trim(),
   (old[1]+t` 本站推导。${value[1]} $Q$ 的全局下界、上界分别为 ${bounds}。${brief[1]}。`).trim(),old[2]];
  AtlasBriefs[slug][key]=brief;
 }
});
})();
