/* Pointwise and global results for real connection metrics. */
(()=>{
const t=String.raw,eq=x=>[x,x],add=AtlasODE.add;
const circle='steady-bolt-one appleton-steady-four appleton-steady-bundle stolarski-steady wink-many-fano wink-lpp';
const steady=circle+' appleton-steady-nut buttsworth-steady';
add(steady,(put,ref,slug,r)=>{
 const triax=slug==='buttsworth-steady',nut=slug==='appleton-steady-nut';
 const C=nut?'2mu':'2u';
 const range=t`$u=-f''(0)>0,\ v=-f',\ p=v',\ H=\sum d_jH_j,\ S=\sum d_jH_j^2$. $R=${C}-v^2,\quad R(M)=(0,${C}]$.`;
 if(!nut){
  r.fields.range=[t`Atlas calculation. $R(M)=(0,2u]$ with $u=-f''(0)>0$. At scale $2u=1$ this reads $(0,1]$.`,t`本站推导。$u=-f''(0)>0$ 时 $R(M)=(0,2u]$，取尺度 $2u=1$ 时即为 $(0,1]$。`,[]];r.signs.precision='exact';
 }
 const proof=t`$p'+\xi p=S v,\quad \xi=H+v,\quad p+\xi v=${C}$.`;
 put('odeRange',(triax?'Here and in the sign test the symbols $u,v,w$ are independent of the series coefficients. ':'')+range+' '+proof+t` The first equation follows by differentiating the last and using $\xi'=-S$. The integrating factor gives $v,p>0$ off the core. Completeness forces $\xi>0$, since at $\xi\le0$ one has $\xi'\le-(\xi-v)^2/(n-1)$, forcing finite time blow-up. Thus $\int_1^\infty S<\infty$. If $v$ were unbounded, $H=\xi-v$ would tend to $-\infty$, contradicting $H^2\le(n-1)S$. Since $\xi,v$ have limits, $H\to0$ by $H^2\le(n-1)S$, and $p$ has limit zero. Hence $R$ decreases strictly to zero. Use unit multiplicity on the circle or on each triaxial direction.`,
 (triax?'此处及符号判定中的 $u,v,w$ 与展开系数的记号独立。':'')+range+' '+proof+t` 对末式求导，使用 $\xi'=-S$ 得首式。积分因子推出正则部分 $v,p>0$。完备性迫使 $\xi>0$，否则 $\xi'\le-(\xi-v)^2/(n-1)$ 会造成有限时间爆破。故 $S$ 在末端可积。若 $v$ 无界，则 $H=\xi-v\to-\infty$，与 $H^2\le(n-1)S$ 矛盾。因 $\xi,v$ 有极限且 $H^2\le(n-1)S$，有 $H\to0$，进而 $p$ 有极限且只能为零。故 $R$ 严格递减至零。圆方向或各三轴方向重数取一。`,[],eq(t`$R(M)=(0,${C}]$`));
 if(triax){
  const sign=t`$w=H_2(0)=-H_3(0)$, $\rho_{2,3}=\pm uw s+O(s^2)$, $\rho_1(0)=\rho_s(0)=u$.`;
  put('odeRicciSigns',sign+t` With the triaxial parameter $w\ne0$ both Ricci signs occur at each sufficiently small positive radius. The least eigenvalue has a negative minimum at a finite regular orbit since all eigenvalues decay. The radial eigenvalue stays strictly positive by the equation for $p$. At $w=0$ the symmetry restores the circle-bundle system.`,
  sign+t` 若三轴参数 $w\ne0$，在每个充分小的正半径处 Ricci 正负兼有。由各特征值衰减，最小特征值在有限的正则轨道达到负的最小值。由 $p$ 的方程知径向特征值保持严格正。$w=0$ 时恢复圆丛对称性。`,[1],eq(t`$w\ne0\ \Longrightarrow\ \min\rho<0<\max\rho$`));
  r.fields.ricci=[t`Both signs near the core when $H_2(0)\ne0$.`,t`当 $H_2(0)\ne0$ 时，奇异轨道附近正负兼有。`,[]];
  r.ric='other';return;
 }
 r.ric=nut?'positive':'nonnegative';
 if(nut){
  const s=t`$d=2m-2,\ z_0=vH_0,\ z_1=vH_1,\ x=a/b$. $r_0-r_1=(d+2)(x^2-1)/b^2$.`;
  put('odeRicciSigns',s+t` Since $A<B$, initially $x<1$ and $H_0-H_1<0$. The difference equation keeps both inequalities strict. Both orbit Ricci values $r_j$ are positive, hence $H_j>0$. Together with $p>0$ this proves positive Ricci curvature. Every Ricci branch has infimum zero, since their positive sum tends to zero.`,
  s+t` 因 $A<B$，起初 $x<1$ 且 $H_0-H_1<0$。差方程保持两个严格不等式。轨道 Ricci 两值 $r_j$ 均为正，故 $H_j>0$。结合 $p>0$ 得 Ricci 正定。各正特征值之和趋零，故每支下确界为零。`,[],eq(t`$0<z_0<z_1\quad(s>0)$`));
  const b=t`$N=2m-1,\ Z=z_0+d z_1,\ \delta=u-p,\ L=v^2,\ T=r_0+d r_1$. $v^2T=(2mu-p)^2-z_0^2-dz_1^2-2mu L$.`;
  const test=t`$v^2r_0\le[(Nu+\delta)^2-(Nu+\delta-L)^2/N-(N+1)uL]/N\le(N-1)(u+\delta/N)^2<((N-1)u+2\delta)u$.`;
  put('odeBounds',b+t` Use $R=T+2p+S-H^2$. If $z_0\ge u$ off the tip then $Z=Nu+\delta-L>Nu$ so $0<L<\delta<u$. Since $r_0<T/N$ and $z_0^2+dz_1^2\ge Z^2/N$, ${test} The middle bound sets $L=0$ in a decreasing expression. Hence $vz_0'=v^2r_0-(2mu-2p)z_0<0$ wherever $z_0\ge u$. The Hopf eigenvalue attains its maximum only at the tip.`,
  b+t` 由 $R=T+2p+S-H^2$ 得上式。若在正半径处 $z_0\ge u$，则 $Z=Nu+\delta-L>Nu$，故 $0<L<\delta<u$。由 $r_0<T/N$ 和 $z_0^2+dz_1^2\ge Z^2/N$ 得 ${test} 中间一步将关于 $L$ 的递减式在零处取值。故凡 $z_0\ge u$ 处均有 $vz_0'=v^2r_0-(2mu-2p)z_0<0$。因此 Hopf 特征值仅在极点达到最大。`,[],eq(t`$z_0(M)=(0,u]$`));
  r.fields.ricci=[t`Positive definite. The Hopf eigenvalue ranges over $(0,-f''(0)]$.`,t`正定。Hopf 特征值的值域为 $(0,-f''(0)]$。`,[]];return;
 }
 const ratio=t`$d_i\ge2,\ \mu_i>0$. $(d_i+2)t_i^2\le\mu_i/b_i^2,\quad r_i\ge d_i t_i^2,\quad T=r_0+\sum_i d_i r_i\ge3r_0$.`;
 const step=t`$y_i=b_i^2H_i,\quad y_i'+(\xi-2H_i)y_i=b_i^2r_i\le\mu_i$.`;
 put('odeRicciSigns',ratio+t` To see this, ${step} Since $\xi$ tends to a positive limit and $H_i$ is square integrable on the end, Cauchy–Schwarz bounds the solution kernel for $s\ge x\ge1$ by $Ce^{-c(s-x)}$. Thus $y_i$ is bounded above and $b_i^2=O(1+s)$. If the first inequality fails, the ratio $a/b_i$ crosses its threshold from below. Its logarithmic derivative $D=H_0-H_i$ satisfies $D'+\xi D=r_0-r_i\ge(d_i+2)t_i^2-\mu_i/b_i^2$. Beyond the threshold $D$ stays positive. After fixing any strict excess the right side is at least $c/(1+s)$, hence so is $D$ up to a constant by integration over the last unit interval. The ratio diverges, so eventually $r_i\le-\mu_i/b_i^2$. The same integration gives $H_i\le-c/(1+s)$ after an exponentially small transient. Then $b_i\to0$ and $r_i\to-\infty$, contradicting square integrability of $H_i$ by its linear equation. Thus $r_i>0$, while $r_0\ge0$. All $H_j>0$ and all Ricci eigenvalues are positive off the core.`,
 ratio+t` 先用 ${step} 因 $\xi$ 趋于正数，且 $H_i$ 在末端平方可积，Cauchy–Schwarz 给出 $s\ge x\ge1$ 时解核上界 $Ce^{-c(s-x)}$。于是 $y_i$ 有上界，$b_i^2=O(1+s)$。若首个不等式失效，半径比 $a/b_i$ 从下方越过阈值，其对数导数 $D=H_0-H_i$ 满足 $D'+\xi D=r_0-r_i\ge(d_i+2)t_i^2-\mu_i/b_i^2$。越界后 $D$ 保持正，固定任一严格超量后，右端至少为 $c/(1+s)$。在最后一个单位区间上积分得 $D$ 有同阶下界。故比值趋于无穷，最终 $r_i\le-\mu_i/b_i^2$。同理略去指数衰减的初值项后 $H_i\le-c/(1+s)$，则 $b_i\to0$，$r_i\to-\infty$，由线性方程与 $H_i$ 平方可积矛盾。故 $r_i>0$ 且 $r_0\ge0$，从而所有 $H_j>0$，正则部分 Ricci 正定。`,[],eq(t`$\mathrm{Ric}>0\quad(s>0)$`));
 const end=t`$\bigcup_x\mathrm{spec}(\mathrm{Ric}^{\sharp}_x)=[0,u],\quad |\mathrm{Ric}|^2(M)=(0,2u^2]$.`;
 const vars=t`$z_j=vH_j,\ D=\sum_{i>0}d_i z_i,\ B=D+v^2,\ p+z_0+B=2u$.`;
 const formula=t`$vp'=\sum_j d_j z_j(z_j-p)-pv^2$, $vz_0'=v^2r_0+2(p-u)z_0$, $v^2T=2z_0 D+B^2-\sum_{i>0}d_i z_i^2+2(z_0-u)v^2$.`;
 put('odeBounds',end+t` Both spectral extrema and the norm maximum occur only on the zero section. The normal and circle eigenvalues fill $(0,u]$, the horizontal ones start at zero. With ${vars} the equations and $R=T+2p+S-H^2$ give ${formula} If $p\ge u$, each $z_j<u$ so $p'<0$. Each $z_i<u$ for $i>0$ since $d_i\ge2$. If $z_0\ge u$ then $0<B<u$ gives $v^2r_0\le(2z_0 B+B^2)/3<z_0B$, hence $z_0'<0$. Both normal values start at $u$, so neither can reach it again. Now $|\mathrm{Ric}|^2\le uR$ and $R\to0$ give the exact ranges.`,
 end+t` 两个谱端点及范数最大值仅在零截面达到。径向和圆方向特征值各遍历 $(0,u]$，水平方向从零出发。记 ${vars} 由方程和 $R=T+2p+S-H^2$ 得 ${formula} 当 $p\ge u$ 时所有 $z_j<u$，故 $p'<0$。因 $d_i\ge2$，各 $z_i<u$（$i>0$）。若 $z_0\ge u$，则 $0<B<u$ 给出 $v^2r_0\le(2z_0 B+B^2)/3<z_0B$，故 $z_0'<0$。两个法向值都从 $u$ 出发，因而不能再取该值。最后由 $|\mathrm{Ric}|^2\le uR$ 及 $R\to0$ 得精确值域。`,[],eq(end));
 r.fields.ricci=[t`Positive definite off the zero section. The kernel there is precisely its tangent space. ${end} Here $u=-f''(0)$.`,t`零截面外正定，零截面处的核恰为其切空间。${end} 这里 $u=-f''(0)$。`,[]];
});

const ac='chi-expander-line donovan-r4 donovan-line wink-line-expander wink-sphere-line chi-hp-expander chi-quaternion-expander chi-spin9-expander wink-cayley-expander wink-twistor-expander gomes-marrocos-expander';
const warped='angenent-knopf-expander s1-r3-expander s2-r2-expander positive-warped-expander ricci-flat-link-expander negative-warped-expander';
window.AtlasRadialSet=new Set((ac+' '+warped).split(' '));
add(ac,(put,ref,slug,r)=>{
 const gm=slug==='gomes-marrocos-expander',wk=/^wink-(line|sphere)/.test(slug),su=slug.startsWith('donovan');
 const point=['donovan-r4','chi-spin9-expander','chi-quaternion-expander'].includes(slug);
 const k=point?'N':slug.includes('twistor')?'3':slug.includes('cayley')?'8':slug==='chi-hp-expander'?'4':'2';
 const size=gm?'m+2':su?'4':'n';
 const input=t`$N=${size},\ h=${k},\ Q=R${gm?'+1':''},\ r=Q(0)=-h f''(0)-N/2$.`;
 const cone=gm?t`$\mathcal A=m[(m-1)/c_b^2-(m+1)],\ c_b=\lim b/s$.`:
 wk?t`$\mathcal A=\sum_i d_i(\mu_i/c_i^2-T_i^2)-(N-1)(N-2)$.`:
 su?t`$\mathcal A=T_1+T_2+T_3-6$.`:t`$\mathcal A=\sum_i d_iD_i$.`;
 const name=gm?['Work on the moving factor, before subtracting the hyperbolic contribution.','先计算变化因子，最后减去双曲因子的贡献。']:['',''];
 const sup=gm?t`$\sup R=\max(r,0)-1$`:t`$\sup R=\max(r,0)$`;
 const sharp=gm?t`$\mathcal A\ge0\ \Longrightarrow\ R(M)=(-1,r-1]$`:t`$\mathcal A\ge0\ \Longrightarrow\ R(M)=(0,r]$`;
 const flat=point?['The flat Gaussian case has $R=0$ throughout and is excluded.','平坦高斯解恒有 $R=0$，下文将它排除。']:['',''];
 const minus=gm?t`$r>1$`:t`$r>0$`;
 const zero=gm?t`$r=1$`:t`$r=0$`;
 const base=gm?t`$Q(M)=(0,r]$`:t`$R(M)=(0,r]$`;
 const info=gm?['Subtract one from both endpoints for the total space.','总空间值域两端再各减一。']:['',''];
 put('odeRange',t`Assume a conical end and $f''(0)<0$. ${name[0]} ${input} ${cone} ${flat[0]} Here $h$ is the codimension of the singular orbit. Then ${sup}, attained only at the core if $r\ge0$ and never attained otherwise. If $\mathcal A\ge0$ then ${base}, with strict decrease. If $\mathcal A<0$, $Q$ has a negative minimum $m_*$ at finite distance. Its range is $[m_*,r]$ for $r\ge0$ and $[m_*,0)$ otherwise. ${info[0]} The proof and two-sided evaluation of $m_*$ are linked above.`,
 t`限 $f''(0)<0$ 的下列锥端分支。${name[1]} ${input} ${cone} ${flat[1]} 这里 $h$ 为奇异轨道余维。则 ${sup}，$r\ge0$ 时仅在奇异轨道达到，否则不取到。若 $\mathcal A\ge0$，则 ${base} 且严格递减。若 $\mathcal A<0$，则 $Q$ 在有限距离达到负的最小值 $m_*$。此时 $r\ge0$ 时值域为 $[m_*,r]$，$r<0$ 时为 $[m_*,0)$。${info[1]} 证明和 $m_*$ 的双侧计算见本节上方链接。`,[],eq(sup));
 const condition=gm?['','']:[t`For $\mathcal A\ge0$ the scalar curvature is strictly positive. For $\mathcal A<0$, `,t`$\mathcal A\ge0$ 时标量曲率恒正。若 $\mathcal A<0$，则`];
 const det=gm?[t`For either link sign, `,t`无论锥截面如何，`]:condition;
 const sign=[det[0]+t`there is exactly one zero from positive to negative if ${minus}. At ${zero} only the core has zero scalar curvature and the rest is negative. Below this threshold it is strictly negative.`,
 det[1]+t`当 ${minus} 时恰有一个由正转负的零点。当 ${zero} 时仅奇异轨道为零，其他处为负。低于该阈值则恒负。`];
 put('odeSigns',...sign,[],eq(gm?t`$R>0\ \text{somewhere}\iff r>1$`:t`$R>0\ \text{everywhere}\iff\mathcal A\ge0$`));
 r.fields.range=[t`Atlas calculation on the conical branch. ${input} ${sup}. ${sharp}. ${flat[0]}`,t`本站推导，限锥端分支。${input} ${sup}。${sharp}。${flat[1]}`,[]];
 r.signs.scalar='other';r.signs.precision='partial';
 if(wk||gm){
  const src=wk?[ref('Wink · Lemmas 2.12–2.14 and Proposition 2.15','https://arxiv.org/pdf/1710.11108#page=17')]:[];
  const param=wk?t`$q_i^2a^2<2\mu_i b_i^2$`:t`$f''(0)<0$`;
  const lo=gm?t`$\rho_{\mathbb H}=-1/2$`:t`$\rho_s(0)=\rho_0(0)=-1/2-f''(0)$`;
  const init=gm?['The hyperbolic factor realizes the minimum everywhere.','双曲因子在每一点都给出最小值。']:['Equality occurs only along the surviving tangent space at the core.','等号仅在奇异轨道的保留切向上成立。'];
  const eqn=t`$v=-f',\ S=\sum d_jH_j^2,\ v''+\xi v'=(S+1/2)v$.`;
  put('odeRicciSigns',t`On the branch with $f''(0)<0$${wk?' and '+param+' along the profile':''}, $\min\mathrm{spec}\,\mathrm{Ric}=-1/2$. ${init[0]} ${lo}. At the core the normal plane has positive Ricci precisely for $-f''(0)>1/2$. Indeed ${eqn} The integrating factor gives $v,v'>0$. The moving orbit Ricci values are nonnegative, hence $H_j>0$. All moving eigenvalues are strictly above $-1/2$ at positive radius.`,
  t`在 $f''(0)<0$${wk?' 且全程满足 '+param:''} 的分支上，$\min\mathrm{spec}\,\mathrm{Ric}=-1/2$。${init[1]} ${lo}。奇异轨道法向 Ricci 为正恰当 $-f''(0)>1/2$。事实上 ${eqn} 由积分因子得 $v,v'>0$。变化轨道各 Ricci 值非负，故 $H_j>0$。正半径处所有变化因子上的特征值均严格大于 $-1/2$。`,src,eq(t`$\min\mathrm{spec}\,\mathrm{Ric}=-1/2$`));
  r.ric='other';
  if(wk){
   const s=t`$0\le r_j\le C,\ H_j'\le C+1/2-H_j^2$.`;
   put('odeParameters',s+t` Under the ratio bounds in Ricci signs the cone limits follow. Bounded $v$ would bound $\xi$ on the end and force $v'$ eventually bounded below by a positive constant. Thus $v\to\infty$ and the linear equations give $H_j\to0$, then $\xi/s\to1/2$. The forcing is at least $1/2$, so $\liminf sH_j\ge1$. All radii diverge and the ratio bounds give $r_j\to0$, whence $sH_j\to1$. Thus $\xi=s/2+O(1)$ and $r_j=O(s^{-3/2})$. Applying the integrating factor to $H_j-1/s$ yields $O(s^{-2})$. Integration proves positive finite slopes.`,
   s+t` 在上述半径比约束下，锥端极限可推出。若 $v$ 有界，则末端 $\xi$ 有界，使 $v'$ 最终有正下界。故 $v\to\infty$，线性方程给出 $H_j\to0$，从而 $\xi/s\to1/2$。强迫项至少为 $1/2$，故 $\liminf sH_j\ge1$。所有半径发散，由比值界 $r_j\to0$，故 $sH_j\to1$。于是 $\xi=s/2+O(1)$ 且 $r_j=O(s^{-3/2})$。对 $H_j-1/s$ 用积分因子得 $O(s^{-2})$，积分即得有限正斜率。`,src,eq(param));
  }
 }
});

window.AtlasRadialNotes=(tr,math,textMath)=>{
 const p=(en,zh)=>'<p>'+textMath(tr(en,zh))+'</p>';
 const f=s=>'<div class="eq">'+math(s,true)+'</div>';
 return `<h2 id="field-radial">${tr('Scalar extrema on expanding conical ends','锥型膨胀子的标量曲率极值')}</h2>`+
 p(t`Atlas derivation. Take the nonflat moving factor in the listed models with a smooth core, $N>2$, $\lambda=-1/2$ and $f''(0)<0$. Write $Q$ for its scalar curvature. Let $h$ denote the core codimension, $H_i=a_i'/a_i$ the principal curvatures with multiplicities $d_i$ and $r_i(a)$ the orbit Ricci eigenvalues. Use the stated conical hypotheses $a_i/s,a_i'\to c_i>0$, $r_i(a)=s^{-2}r_i(a/s)$ and $\xi/s\to1/2$. Then $\mathcal A=\lim s^2Q$ is the link scalar curvature minus $(N-1)(N-2)$. Put $v=-f'$, $H=\sum d_iH_i$, $S=\sum d_iH_i^2$, $J=\prod a_i^{d_i}$ and $\xi=H+v$.`,
 t`本站推导。取所列模型中具有光滑中心、$N>2$、$\lambda=-1/2$、$f''(0)<0$ 的非平坦变化因子。以 $Q$ 表示它的标量曲率，$h$ 表示中心轨道余维，$H_i=a_i'/a_i$ 表示重数 $d_i$ 的主曲率，$r_i(a)$ 表示轨道 Ricci 特征值。使用条目中的锥端条件 $a_i/s,a_i'\to c_i>0$、$r_i(a)=s^{-2}r_i(a/s)$ 及 $\xi/s\to1/2$。则 $\mathcal A=\lim s^2Q$ 为截链标量曲率减去 $(N-1)(N-2)$。令 $v=-f'$、$H=\sum d_iH_i$、$S=\sum d_iH_i^2$、$J=\prod a_i^{d_i}$ 且 $\xi=H+v$。`)+
 f(t`v''+\xi v'=(S+1/2)v,\qquad Q'=-2v(v'-1/2),\qquad Q''+\xi Q'=-Q-2|\mathrm{Ric}|^2.`)+
 p(t`The first equation gives $v,v'>0$ off the core. The last gives $Q>-N/2$ by the minimum principle, using $Q\to0$ and $|\mathrm{Ric}|^2\ge Q^2/N$. Equality would imply constant scalar curvature by the strong minimum principle for $Q+N/2$. On a positive initial segment, integration with weight $Je^{-f}$ gives $Q'<0$ through the first zero. If $Q(0)=0$, divide by the local positive solution $w$ of $w''+\xi w'+w=0$, $w(0)=1,w'(0)=0$. It exists by integrating twice with the same weight, a contraction on a short interval since the weight is comparable to $s^{h-1}$. Then $(Je^{-f}w^2(Q/w)')'=-2Je^{-f}w|\mathrm{Ric}|^2$. Thus $Q$ starts negative unless Ricci vanishes locally, in which case $v=s/2$ and all $H_i=1/s$. Smoothness forces a flat vertex, and ODE uniqueness at a positive radius extends the flat solution.`,
 t`首式给出正则部分 $v,v'>0$。利用 $Q\to0$ 和 $|\mathrm{Ric}|^2\ge Q^2/N$，末式的极小值原理给出 $Q>-N/2$，取等将由 $Q+N/2$ 的强极小值原理推出标量曲率恒定。若从正值出发，用权 $Je^{-f}$ 积分得 $Q'<0$ 直至首个零点且包括该点。若 $Q(0)=0$，取 $w''+\xi w'+w=0$ 的局部正解，$w(0)=1,w'(0)=0$。同一权与 $s^{h-1}$ 同阶，积分两次在短区间上给出压缩映射。此时 $(Je^{-f}w^2(Q/w)')'=-2Je^{-f}w|\mathrm{Ric}|^2$。故 $Q$ 向负侧出发。若 Ricci 在邻域消失，则 $v=s/2$ 且所有 $H_i=1/s$，光滑性迫使顶点平坦，正半径处的 ODE 唯一性给出已排除的平坦解。`)+
 f(t`P=Q'+vQ,\quad (JP)'=J[(Q+N/2-1)Q-2|\mathrm{Ric}|^2]\le\tfrac{N-2}{N}JQ(Q+N/2).`)+
 p(t`Consequently a negative interval cannot return to zero. At a zero initial value $JP$ starts at zero. To handle $\mathcal A=0$, suppose the end is negative. Put $q=-Q$, $Y=Jq$, $W=-JP>0$. The Gauss equation gives $P=vB$ with $B=\sum d_ir_i+S-H^2$. Since $s^2B\to\mathcal A$, $W=o(s^{N-2})$. Write $k=(N-2)/s-M/s^2$ and $Z=W+kY$.`,
 t`于是负值段不可能回到零，初值为零时 $JP$ 亦由零出发。处理 $\mathcal A=0$ 时，假设末端为负，记 $q=-Q$、$Y=Jq$、$W=-JP>0$。Gauss 方程给出 $P=vB$，其中 $B=\sum d_ir_i+S-H^2$。因 $s^2B\to\mathcal A$，得 $W=o(s^{N-2})$。记 $k=(N-2)/s-M/s^2$、$Z=W+kY$。`)+
 f(t`Z'-kZ\ge [N/2-1-q+k'-k(v-H)-k^2]Y.`)+
 p(t`Here $S=O(s^{-2})$, so $\xi'=1/2-S$ gives $v=s/2+O(1)$. For a sufficiently large fixed $M$ the bracket is eventually positive. Thus $Z\ge C s^{N-2}$, contradicting $Z=o(s^{N-2})$. This settles the zero link coefficient as well. In the negative-end case continuity and the zero limit give attainment of the negative minimum.`,
 t`因 $S=O(s^{-2})$，由 $\xi'=1/2-S$ 得 $v=s/2+O(1)$。固定充分大的 $M$，则括号在末端为正。故 $Z\ge C s^{N-2}$，与 $Z=o(s^{N-2})$ 矛盾。零锥端系数也由此解决。末端为负时，连续性及零极限保证负的最小值达到。`)+
 `<h3>${tr('Two-sided bounds without locating critical points','无需搜索驻点的双侧界')}</h3>`+
 p(t`At a regular radius $L$ use $y_i=sH_i-1$, $z_i=a_i/s$, $\eta=\xi-s/2$ and $D=|\eta(L)|+4(N-1)/L$. Bound $|r_i(z)|$ by $K$ throughout $z_i(L)/2\le z_i\le 2z_i(L)$ using the orbit formulas. Choose $C>L\max_i|y_i(L)|$ satisfying`,
 t`在正则半径 $L$ 取 $y_i=sH_i-1$、$z_i=a_i/s$、$\eta=\xi-s/2$、$D=|\eta(L)|+4(N-1)/L$。在盒子 $z_i(L)/2\le z_i\le2z_i(L)$ 上按轨道公式取 $|r_i(z)|$ 的共同上界 $K$。选 $C>L\max_i|y_i(L)|$ 满足`)+
 f(t`C/L<\log 2,\qquad C(1/2-D/L-2/L^2)>D+(1+K)/L.`)+
 f(t`y_i'=-(s/2+\eta-1/s)y_i-\eta+(1+r_i(z))/s,\qquad (\log z_i)'=y_i/s.`)+
 p(t`Until a first exit from $|y_i|< C/s$ we have $|\eta|\le D$ by integrating $\eta'=-S$, and $z$ stays in the box by integration. Both moving boundaries point strictly inward by the first inequality pair, excluding exit. The test succeeds for sufficiently large $L$ since $y_i=o(1)$ and $z_i$ have positive limits. Now $Q'+vQ=vB$ gives the tail bound below. On any mesh $0=s_0<\cdots<s_j=L$ put $b=\min_i Q(s_i)$, $\delta=\max_i(v(s_{i+1})^2-v(s_i)^2)$.`,
 t`在首次退出 $|y_i|< C/s$ 之前，积分 $\eta'=-S$ 得 $|\eta|\le D$，积分对数导数知 $z$ 保持在盒内。上述两个不等式保证方程在两条移动边界都严格指向内部，故无法退出。因 $y_i=o(1)$ 且 $z_i$ 有正极限，充分大的 $L$ 可通过此检验。再由 $Q'+vQ=vB$ 得下列末端界。在任意网格 $0=s_0<\cdots<s_j=L$ 上记 $b=\min_iQ(s_i)$、$\delta=\max_i(v(s_{i+1})^2-v(s_i)^2)$。`)+
 f(t`\sup_{s\ge L}|Q(s)|\le E=\max\{|Q(L)|,(N-1)[K+4(N-2)]/L^2\}.`)+
 f(t`\min\{b-\delta,-E\}\le\inf_M Q\le\min\{b,0\}.`)+
 p(t`Indeed $(Q+v^2)'=v>0$. The enclosure width is at most $\max(\delta,E)$, arbitrarily small by extending the interval then refining the mesh. These bounds use exact profile values. Numerical ODE error needs a separate enclosure. For a constant product shift translate both endpoints.`,
 t`这是因为 $(Q+v^2)'=v>0$。夹逼宽度至多为 $\max(\delta,E)$，先延长区间再细分网格即可任意缩小。这里使用精确剖面值，数值积分误差需另行控制。若有直积常数平移，两端同时平移。`);
};
})();


(()=>{
const t=String.raw,add=AtlasODE.add,eq=s=>[s,s];
add('steady-bolt-one',(put,ref,slug,r)=>{
 const result=t`$K(M)=[-2,4+u],\quad \min\mathrm{spec}\,\mathcal R=-3,\quad\max\mathrm{spec}\,\mathcal R=(8+u+\sqrt{u^2+16})/2$.`;
 const norm=t`$|\mathrm{Rm}|^2(M)=(0,4[(4+u)^2+44]]$.`;
 const notation=t`$X=H_0,\ Y=H_1,\ B=b^{-2},\ t=aB,\ v=-f',\ p=v',\ \xi=X+2Y+v$. $A=U_0=vX-2V,\ U=U_1,\ V=t^2-XY,\ W=4B-3t^2-Y^2,\ D=t|X-Y|$.`;
 const tip=t`$(A,W,U,V,D)(0)=(4+u,4,-2,-2,1)$.`;
 put('odeExtrema',result+' '+norm+t` The four spectral and sectional endpoints and the norm maximum occur only at the zero section. Use the normalization above and `+notation+' '+tip,
 result+' '+norm+t` 四个谱与截面端点及范数最大值均仅在零截面取到。按上面的归一化，记 `+notation+' '+tip,[],eq(t`$K(M)=[-2,4+u],\quad\min\mathrm{spec}\,\mathcal R=-3$`));
 const q=t`$Y>t,\ t^2<B/2,\ a(X+Y)<1$.`;
 const e=t`$(XY)'=2t^2Y+(4B-2t^2)X-2\xi XY$.`;
 const diff=t`$2(U-V)=p-vX,\quad(p-vX)'+(\xi+X)(p-vX)=2v(Y^2-t^2)>0$.`;
 const der=t`$U'+(\xi-Y)U=Y(4B-6t^2-X^2-Y^2)+4t^2X$.`;
 put('odeBarrier',t`Use the three inequalities from Section 5.1, ${q} Thus $D<B<1$. We have $XY<2$ since ${e} Its right side is negative whenever $XY\ge2$, and $XY$ starts at two. Likewise $Y^2<2$ by $Y'=4B-2t^2-\xi Y$. Hence $-2<V<1/2$ and $-1<A<4+u$ by the Ricci bound. Also ${diff} The integrating factor gives $U>V$. Differentiation gives ${der} At $U=2$ with $X\ge Y$ the right side is below $2(X+Y)$ using $4t^2<2$. For $X<Y$ it is below $4BY$ while $2(\xi-Y)=2(2+4B-2t^2)/Y>4BY$. So $U<2$. At a first zero of $W$ one would have $Y^2>5t^2$ and $W'=2[vY^2+X(Y^2-3t^2)+2Yt^2]>0$. Consequently $0<W<4$.`,
 t`由文献第 5.1 节有 ${q} 故 $D<B<1$。又 ${e} 只要 $XY\ge2$ 右端就为负，而 $XY$ 初值为二，故内部 $XY<2$。同理由 $Y'=4B-2t^2-\xi Y$ 得 $Y^2<2$。故 $-2<V<1/2$，再由 Ricci 界有 $-1<A<4+u$。又 ${diff} 积分因子给出 $U>V$。微分得 ${der} 在 $U=2$ 时，若 $X\ge Y$，用 $4t^2<2$ 知右端小于 $2(X+Y)$。若 $X<Y$，则右端小于 $4BY$ 而 $2(\xi-Y)=2(2+4B-2t^2)/Y>4BY$。故 $U<2$。若 $W$ 首次为零，则 $Y^2>5t^2$，此时 $W'=2[vY^2+X(Y^2-3t^2)+2Yt^2]>0$，矛盾。因此 $0<W<4$。`,[1],eq(t`$-2<V<U<2,\ 0<W<4,\ D<1$`));
 const ext=t`$3D\le\sqrt{(A+2)(W+2)}+\sqrt{(U+2)(V+2)}$.`;
 put('odeAttain',t`Use the two normal and horizontal area components $x,y$ and the two pairs $(z_i,w_i)$ of mixed components of a simple unit form, paired by the Hodge star. Simplicity gives $|xy|\le\sum |z_iw_i|$. By Bianchi the cross term has absolute value $6D|xy|$. Pairing the shifted squares therefore proves the sectional lower bound if ${ext} When $X\ge Y$, $-V\ge D$, so $(A+2)(W+2)\ge(2+2D)5B/2>9D^2$. When $X<Y$, $V+2>D$ since $Y>t$ and $Y^2<2$. For $V<0$ the first root is at least two and the second exceeds $D$. For $V\ge0$ they are at least $\sqrt{2}$ and two. For the upper bound replace every shifted value $c+2$ by $4+u-c$. The second root alone exceeds three because $U=V+(p-vX)/2<1/2+u/2$. At the core the normal and mixed planes give equality at the two ends. Continuity supplies every intermediate value.`,
 t`取单位简单二形式在法向和水平面积元上的系数 $x,y$，混合系数按 Hodge 星配为两对 $(z_i,w_i)$。简单性给出 $|xy|\le\sum|z_iw_i|$。由 Bianchi 恒等式交叉项的绝对值为 $6D|xy|$。平移后的平方项两两配对，故为证截面下界只需 ${ext} 当 $X\ge Y$ 时有 $-V\ge D$，故 $(A+2)(W+2)\ge(2+2D)5B/2>9D^2$。当 $X<Y$ 时，由 $Y>t$ 和 $Y^2<2$ 得 $V+2>D$。若 $V<0$，第一根式至少为二，第二根式大于 $D$。若 $V\ge0$，两者分别至少为 $\sqrt{2}$ 和二。为证上界，把各项 $c+2$ 换为 $4+u-c$。因 $U=V+(p-vX)/2<1/2+u/2$，仅第二个根式就大于三。零截面处法平面及混合平面分别取到两端，连续性给出全部中间值。`,[],eq(ext));
 const sq=t`$|\mathrm{Rm}|^2/4=A^2+W^2+2U^2+2V^2+12D^2$.`;
 put('odeNorm',sq+t` Each square has its maximum at the core. The norm tends to zero by the end expansion. The large block has diagonal $(A,W)$ with off-diagonal of magnitude $2D$. Its top eigenvalue is largest at the core by the Rayleigh quotient, while its shift by $3I$ is positive definite since $(A+3)(W+3)>6>4D^2$. Both mixed blocks have spectra strictly between $-3$ and $3$ off the core. Diagonalize at the core for both sharp endpoints.`,
 sq+t` 每个平方项在零截面取最大。由末端展开，范数趋零。大块对角为 $(A,W)$，非对角元绝对值为 $2D$。由 Rayleigh 商，最大特征值在零截面取到，而 $(A+3)(W+3)>6>4D^2$ 保证加上 $3I$ 后大块正定。两个混合块在零截面外的谱严格介于 $-3$ 与 $3$ 之间。将零截面处矩阵对角化即得精确两端。`,[],eq(norm));
 r.fields.sectional=[t`Atlas calculation. $K(M)=[-2,4+u]$ for all $u=-f''(0)>0$. Both extremes occur only on the bolt.`,t`本站推导。对任意 $u=-f''(0)>0$，$K(M)=[-2,4+u]$，两个端点仅在零截面达到。`,[]];
 r.fields.operator=['Atlas calculation. '+result,'本站推导。'+result,[]];
});
})();

(()=>{
const t=String.raw,add=AtlasODE.add,eq=s=>[s,s];
const rt=ref=>ref('E. Ribeiro Jr & H. Tran · Steady conformally Kähler Ricci solitons · Theorem 1.1, Sections 5–6 (preprint)','https://arxiv.org/pdf/2610.40994#page=25');
const dw=ref=>ref('Y. Deng & G. Wang · Classification of cohomogeneity one steady gradient Ricci solitons · Theorems 1.1 and 1.3 (preprint)','https://arxiv.org/pdf/2611.08206#page=4');
add('appleton-steady-four stolarski-steady',(put,ref,slug,r)=>{
 const gen=slug==='stolarski-steady',cite=[rt(ref),dw(ref)];
 const scope=gen?[t`Specialize to a round base of curvature four and absolute Euler number $k\ge2$.`,t`限底为曲率四的圆二球且 Euler 数绝对值 $k\ge2$ 的子族。`]:[t`Use the noncollapsed endpoint $k\ge3$ here.`,t`本条取 $k\ge3$ 的非塌缩端点。`];
 const n=t`$b(0)=1,\ a'(0)=1,\ q_1=2k,\ u=-f''(0)>0,\ \kappa=4+u$.`;
 const dom=t`$k\ge3:\ u\ge u_k=-\mu_k>0$.`;
 put('odeParameters',scope[0]+' '+n+t` In the classification the degree-two family is Kähler for every $u>0$. For higher degree the complete parameters satisfy ${dom} Equality gives the unique noncollapsed member and strict inequality gives collapsed ends. The paper's vertical radius is $ka$.`,
 scope[1]+' '+n+t` 分类中，二次族对每个 $u>0$ 都是 Kähler 解。更高次数的完备范围为 ${dom} 等号给出唯一非塌缩解，严格不等号给出塌缩端。原文的竖直半径是 $ka$。`,cite,eq(dom));
 const op=t`$\max\mathrm{spec}\,\mathcal R=\tfrac12(8+u+\sqrt{u^2+16k^2})$.`;
 const norm=t`$|\mathrm{Rm}|^2(M)=(0,4[\kappa^2+32+12k^2]]$.`;
 const tip=t`$\{(\kappa+4\pm\sqrt{u^2+16k^2})/2,\,(-2\pm k)^{[2]}\}$.`;
 put('odeNorm',scope[0]+' '+op+' '+norm+t` Both maxima occur only on the zero section, with spectrum ${tip} The smaller eigenvalue of the large block is positive there since $\kappa>k^2$. The coordinate planes have sharp extremes $-2,\kappa$.`,
 scope[1]+' '+op+' '+norm+t` 两个最大值仅在零截面取到，该处的谱为 ${tip} 因 $\kappa>k^2$，大块的较小特征值在该处为正。坐标平面精确两端为 $-2,\kappa$。`,[],eq(op));
 const s=t`$X=H_0,\ Y=H_1,\ B=b^{-2},\ t=kaB,\ v=-f',\ p=v',\ \xi=X+2Y+v$. $V=t^2-XY,\ U=-b''/b,\ A=-a''/a=p-2U=vX-2V,\ W=4B-3t^2-Y^2,\ D=t(X-Y)$.`;
 const z=t`$Z=b^2(Y-t),\ E=4-ka(\xi+X),\ Z'=(-v-X+2t)Z+E,\ E'=2t(Y+t)Z$.`;
 const a=t`$2(U-V)=p-vX,\quad(p-vX)'+(\xi+X)(p-vX)=2v(Y^2-t^2)$.`;
 const l=t`$U'+(\xi-Y)U=Y(4B-6t^2-X^2-Y^2)+4t^2X$.`;
 const j=t`$D'+(4Y+v)D=4t(t^2-B)\le0$.`;
 put('odeBarrier',s+t` The ratio estimate gives $t^2\le B$. Equation (5.6) reads ${z} For $k>2$, $Z$ starts negative and $E(0)=4-2k<0$, so both stay negative. In degree two both vanish. Thus $Y\le t$ and $0\le W<4$ off the core. The equation $(XY)'=2t^2Y+(4B-2t^2)X-2\xi XY$ is strictly negative for $XY\ge2$, the initial value being two. Hence $-2<V<1$. Since ${a} we have $U\le V$. Moreover ${l} At $U=-2$ we get $U'=X(2-XY+4t^2)+2v+Y(4-4t^2+XY+vY)>0$ after substituting $U=(\xi-Y)Y-4B+2t^2$. At the singular endpoint use the same lower bound whenever $U\le-2$. Thus $-2<U\le V$, $-2<A<\kappa$. Finally ${j} Hence $D< D(0)=k$ and $D\ge-tY>-1$. Comparing the two blocks with their core values bounds their largest eigenvalues. Indeed the smaller blocks are bounded above by $1+k$ and the large block has diagonal $A,W$ and coupling $2D$ up to sign. Now $|\mathrm{Rm}|^2/4=A^2+W^2+2U^2+2V^2+12D^2$. Each square is strictly smaller than at zero, and the end limits give decay.`,
 s+t` 比值界给出 $t^2\le B$。原文式 (5.6) 为 ${z} 当 $k>2$，$Z$ 从负值出发，且 $E(0)=4-2k<0$，故二者保持负。二次情形两者恒零。故 $Y\le t$，内部 $0\le W<4$。乘积初值为二，而 $XY\ge2$ 时 $(XY)'=2t^2Y+(4B-2t^2)X-2\xi XY<0$，故 $-2<V<1$。由 ${a} 得 $U\le V$。又 ${l} 在 $U=-2$ 处代入 $U=(\xi-Y)Y-4B+2t^2$ 得 $U'=X(2-XY+4t^2)+2v+Y(4-4t^2+XY+vY)>0$。对奇异端点，凡 $U\le-2$ 同一右端仍是导数下界。于是 $-2<U\le V$，$-2<A<\kappa$。最后 ${j} 从而 $D<D(0)=k$，且 $D\ge-tY>-1$。小块的最大特征值不超过 $1+k$，大块对角为 $A,W$，耦合项绝对值为 $2|D|$，与零截面比较即得谱上界。又 $|\mathrm{Rm}|^2/4=A^2+W^2+2U^2+2V^2+12D^2$，其中各平方项均严格小于初值，末端展开给出衰减。`,cite,eq(j));
 const res=t`$\min\mathrm{spec}\,\mathcal R=-2-k,\qquad K(M)=[-2,4+u]$.`;
 const result=t`$b(0)=1,\ K_{\mathrm{base}}=4,\ u=-f''(0)$, `+res;
 const u0=t`$k\ge3\quad\Longrightarrow\quad u>\tfrac32 k^2-6$.`;
 put('odeExtrema',scope[0]+' '+result+t` Together with the upper operator endpoint in the norm calculation, all four extrema are attained only at the zero section. No restriction beyond completeness is needed. For higher degrees a necessary bound on the shooting parameter is ${u0} The exact threshold is still implicit.`,
 scope[1]+' '+result+t` 结合范数栏的算子上端点，四个极值均仅在零截面取得。对参数只要求解完备。高次数时初始参数满足必要条件 ${u0} 这里只给出完备性阈值的下界。`,[],eq(res));
 const init=t`$Q=ka/b,\ x=Q^2,\ \epsilon=1/k^2,\ j=bQ'/k,\ w=Y/(kt),\ L=(2Y+v)/(kt),\ Z_0=2j+xL$.`;
 const ode=t`$j_x=-L/2-2\epsilon(1-x)/j,\quad L_x=[w(L-w)-\epsilon]/j,\quad 2xjw_x=\epsilon(4-2x)-Z_0w$.`;
 const i0=t`$(j,w,L)(0)=(1,2\epsilon,(4+u)\epsilon)$.`;
 const ctrl=t`$c=1/2+2\epsilon,\quad M=c+(1-4\epsilon)(1-x)^{-2\epsilon}$.`;
 const av=t`$\alpha=2\epsilon+\tfrac12[c+(1-4\epsilon)/(1-2\epsilon)]\le\alpha(1/9)=79/84<19/20$.`;
 const zbar=t`$(Z_0)_x\ge-4\epsilon-\epsilon x/j,\quad Z_0\ge 2-\epsilon x[4+(\log 20-19/20)/(19/20)^2]>2-x$.`;

 put('odeThreshold',t`Take $k\ge3$. Using $X,Y,t,v$ from the barrier argument, set ${init} We have $0<Q<1$ at regular points. Equality in the ratio bound would force $Q\equiv1$ by uniqueness for $Q''+(3Y+v)Q'=-4Q(1-Q^2)/b^2$. While $j>0$, use $x'=2kQj/b$ and $2Y'+v'=A-2Y^2$ to obtain ${ode} The core values are ${i0} Suppose $u\le3k^2/2-6$. Start with $j>1-x$ and $Z_0>2-x$, valid near zero since $j_x(0)\ge-3/4-\epsilon$ and $(Z_0)_x(0)=-4\epsilon$. The last equation forces $w\le2\epsilon$ by the sign at and above this level. Set ${ctrl} At $L=M$ the numerator of $L_x$ is bounded above by $2\epsilon(M-c)$ since $M>4\epsilon$. Hence $L\le M$ by linear comparison, including equal initial values. Thus $j_x\ge -M/2-2\epsilon$. Integrating and bounding the average of the increasing $M$ by its average on $(0,1)$ yields $j\ge1-\alpha x$ with ${av} Also $L\ge2w$ and ${zbar} Here we used the same average bound on $x/(1-19x/20)$. Both inequalities persist up to $x=1$. In particular $Q'>k/(20b)$, impossible on a complete end since $b'=bY\le Q<1$.`,

 t`取 $k\ge3$，沿用全局界证明中 $X,Y,t,v$ 的记号，令 ${init} 正则处 $0<Q<1$。若比值上界取等，由 $Q''+(3Y+v)Q'=-4Q(1-Q^2)/b^2$ 的唯一性将有 $Q\equiv1$。在 $j>0$ 处利用 $x'=2kQj/b$ 及 $2Y'+v'=A-2Y^2$ 得 ${ode} 初值为 ${i0} 设 $u\le3k^2/2-6$。从 $j>1-x$ 和 $Z_0>2-x$ 出发，因 $j_x(0)\ge-3/4-\epsilon$ 且 $(Z_0)_x(0)=-4\epsilon$，两式起初成立。末式在 $w\ge2\epsilon$ 时右端为负，故该区间内 $w\le2\epsilon$。取 ${ctrl} 在 $L=M$ 时因 $M>4\epsilon$，$L_x$ 的分子不超过 $2\epsilon(M-c)$。线性比较给出 $L\le M$，也包含等初值情形。故 $j_x\ge-M/2-2\epsilon$。积分并用递增函数 $M$ 在 $(0,1)$ 的平均值控制初段平均值得 $j\ge1-\alpha x$，其中 ${av} 又 $L\ge2w$，故 ${zbar} 此处对 $x/(1-19x/20)$ 使用同一平均值估计。于是两个严格不等式一直保持至 $x=1$。特别地 $Q'>k/(20b)$，因 $b'=bY\le Q<1$，这与完备性矛盾。`,[],eq(u0));

 const march=t`$w(L-w)>\epsilon,\quad L\ge L(0)>3/2-2\epsilon\ge23/18$.`;
 const touch=t`$2xjw_x/\epsilon=4-3x-(xw+2j)/(L-w)\ge16/7-2x>0$.`;
 const q0=t`$j\le1-(3/4+\epsilon)x+\epsilon x^2\le J=1-3x/4$.`;
 const bound=t`$\frac{(A+2)(W+2)}{D^2}\ge(6-4x)\left(\frac{L}{j}+\frac{2\epsilon(1-x)}{j^2}\right)>\frac{(6-4x)(3J/2-\epsilon x/2)}{J^2}\ge9$.`;
 put('odeSigns',t`For $k\ge3$ on the initial interval $D>0$ we have ${march} Indeed the first inequality holds at zero. Until first contact $L$ increases and $j\le1-23x/36$. At contact $w\le L/2$ gives $w<1/9$, $L-w>7/6$. Hence ${touch} Since $L_x=0$ there this excludes contact. Using $j\le1$ in the first equation now gives ${q0} As $A+2\ge B(k^2Lj+2-2x)$, $W+2\ge B(6-4x)$ and $D=kBj$, ${bound} The final inequality reduces to $3J/4\ge\epsilon(3-2x)$, linear in $x$.`,

 t`当 $k\ge3$ 时，在 $D>0$ 的初段有 ${march} 事实上首式在零处成立。首次触界前 $L$ 递增且 $j\le1-23x/36$。触界时由 $w\le L/2$ 得 $w<1/9$，$L-w>7/6$。故 ${touch} 又此时 $L_x=0$，故无法触界。将 $j\le1$ 代入首个方程得 ${q0} 因 $A+2\ge B(k^2Lj+2-2x)$、$W+2\ge B(6-4x)$ 且 $D=kBj$，故 ${bound} 末步化为关于 $x$ 线性的 $3J/4\ge\epsilon(3-2x)$。`,[],eq(t`$(A+2)(W+2)>9D^2\quad(D>0,\ k\ge3)$`));
 const f=t`$3|D|\le\sqrt{(\kappa-U)(\kappa-V)}$.`;
 const g=t`$3|D|\le\sqrt{(A+2)(W+2)}+\sqrt{(U+2)(V+2)}$.`;
 const second=gen?[t` In degree two $U=V=-D$ and $-1<D\le2$. These imply both tests since $A,W\ge2D$ for $D\ge0$. The large block is then nonnegative, and for $D<0$ its least eigenvalue is greater than $-4$.`,t` 二次情形 $U=V=-D$，且 $-1<D\le2$。当 $D\ge0$ 时还有 $A,W\ge2D$，从而两式均成立，此时大块非负。当 $D<0$ 时大块最小特征值大于 $-4$。`]:['',''];

 put('odeAttain',t`For a unit simple form let $x_1,x_2$ be the normal and horizontal area coefficients. In the mixed pairs $(z_i,w_i)$ simplicity gives $|x_1x_2|\le\sum_i|z_iw_i|$, and by Bianchi the total cross term has magnitude $6|Dx_1x_2|$. Pair the shifted diagonal squares by AM–GM. For the upper and lower bounds it suffices respectively that ${f} ${g} In degree $k\ge3$ the first follows from $\kappa-1>3k$ and the second for $D>0$ from the preceding estimate, including the core by continuity and the strict parameter bound. If $D$ reaches zero it stays nonpositive by its equation. Then $|D|<1$, and $A=p-2U$, $W\ge0$, $-2<U\le V<1$ bound the second test's right side below by $2\sqrt{1-U}+2+U\ge3$. The large block has least eigenvalue greater than $-2$ for $D>0$ by the same determinant bound, and greater than $-4$ otherwise.${second[0]} The mixed blocks have least eigenvalue $-2-k$ at the core alone. The normal and mixed planes realize the sectional endpoints there. Connectedness gives the full interval.`,

 t`取单位简单二形式的法向、水平面积系数 $x_1,x_2$，混合系数按互补方向配为 $(z_i,w_i)$。简单性给出 $|x_1x_2|\le\sum_i|z_iw_i|$，由 Bianchi 恒等式全部交叉项绝对值为 $6|Dx_1x_2|$。将平移后的对角平方项配对用算术几何平均不等式，截面上下界分别只需 ${f} ${g} 当 $k\ge3$，首式由 $\kappa-1>3k$ 推出。对 $D>0$，次式由前一估计推出，在零截面由连续性和严格参数界可得。若 $D$ 达到零，由其方程知此后保持非正。这时 $|D|<1$，由 $A=p-2U$、$W\ge0$、$-2<U\le V<1$ 知次式右端至少为 $2\sqrt{1-U}+2+U\ge3$。大块在 $D>0$ 时由同一行列式估计知最小特征值大于 $-2$，其余情形大于 $-4$。${second[1]} 混合块仅在零截面达到最小特征值 $-2-k$。法平面与混合平面在该处分别达到截面上、下端点，连通性给出整个区间。`,[],eq(res));
 r.fields.sectional=['Atlas calculation. '+scope[0]+' '+result,'本站推导。'+scope[1]+' '+result,[]];
 r.fields.operator=['Atlas calculation. '+scope[0]+' '+result+' '+op,'本站推导。'+scope[1]+' '+result+' '+op,[]];

});
add('bdgw-steady',(put,ref,slug,r)=>{
 const s=t`$S^2\times\mathbb R^2,\ K_{g_2}=4,\ a_2(0)=1,\ u=-f''(0)>0$.`;
 const q=t`$K(M)=[-2,4+u],\quad \min\mathrm{spec}\,\mathcal R=-2,\quad\max\mathrm{spec}\,\mathcal R=4+u,\quad\max|\mathrm{Rm}|^2=4[(4+u)^2+32]$.`;
 put('odeParameters',s+t` This is the untwisted bolt of the four-dimensional classification. All $u>0$ are complete and collapsed. Substitution into the bounds and norm formula gives ${q}`,
 s+t` 即四维分类中的无扭曲零截面分支。每个 $u>0$ 均完备且塌缩。代入全局界及范数公式得 ${q}`,[rt(ref)],eq(t`$S^2\times\mathbb R^2:\ K(M)=[-2,4+u]$`));
});
add('appleton-steady-bundle',(put,ref)=>{
 const s=t`$\mathrm{Ric}_{g_B}=2(m+1)g_B,\ b(0)=1,\ k>p,\ F=f''(0)$.`;
 put('odeParameters',s+t` With complex base dimension $m$ and Fano index $p$, Theorem 1.3 gives a unique $F_*<0$. Only $F=F_*$ is complete and noncollapsed. For $F<F_*$ the solution is complete and collapsed. For $F>F_*$ it is incomplete. The vertical radius of the paper is $(m+1)ka/p$.`,s+t` 取底复维 $m$ 和 Fano 指数 $p$。定理 1.3 给出唯一的 $F_*<0$，恰在 $F=F_*$ 时完备且非塌缩。$F<F_*$ 时完备且塌缩，$F>F_*$ 时不完备。原文竖直半径为 $(m+1)ka/p$。`,[dw(ref)],eq('$F=F_*$'));
});
add('buttsworth-steady',(put,ref,slug,r)=>{
 r.fields.rigidity=[t`Deng and Wang, Theorem 1.1, implies collapse of the genuinely triaxial examples. A noncollapsed nonflat example in this setting would acquire local $U(2)$ symmetry on a finite cover.`,t`由 Deng–Wang 定理 1.1，真正三轴的例子必塌缩。在该设定下非塌缩的非平坦解经有限覆盖将具有局部 $U(2)$ 对称。`,[dw(ref)]];
});
})();

(()=>{
const t=String.raw,eq=x=>[x,x];
AtlasODE.add('wink-hp wink-twistor wink-twistor-low wink-cayley chi-steady-line chi-acp-line',(put,ref,slug,r)=>{
 const line=slug.endsWith('line'),spin=slug==='wink-cayley',tw=slug.startsWith('wink-twistor');
 const vals=spin?'7,8,6,28,14':tw?'2,4m,4,4m+8,4':'3,4m,2,4m+8,6';
 const all=t`$C=R(0),\ d=${line?1:spin?7:tw?2:3},\ u=C/(d+1)$. $\bigcup_x\mathrm{spec}(\mathrm{Ric}_x^\sharp)=[0,u],\quad |\mathrm{Ric}|^2(M)=(0,(d+1)u^2]$.`;
 const end=[t`Both spectral endpoints and the maximum of the squared norm occur only at the core. For $C=1$ that maximum is $1/(d+1)$.`,t`两个谱端点和范数平方最大值都仅在奇异轨道取到。当 $C=1$ 时该最大值为 $1/(d+1)$。`];
 put('odeBounds',all+' '+end[0],all+' '+end[1],[],eq(all));
 const j=line?'a':'b';
 const common=t`$p=-f',\ v=p',\ q=pH_${j},\ T=\sum d_i r_i$. $v+dq+\sum_{i\ne ${j}}d_i\rho_i+p^2=C$, $p q'=p^2r_${j}-(C-2v)q$, $p^2T=(C-v)^2-\sum d_i\rho_i^2-Cp^2$.`;
 const close=[t`Every surviving block has multiplicity at least $d+1$, so its eigenvalue is strictly below $u$ by the trace. The radial estimate gives $v<u$. As $q(0)=u$, strict negativity of $q'$ whenever $q\ge u$ gives $q<u$ as well. All positive eigenvalues tend to zero since $R\to0$. The normal and surviving eigenvalues together cover the full interval. Finally $|\mathrm{Ric}|^2\le uR$ with equality at the core.`,
 t`保留块重数至少为 $d+1$，由迹其特征值严格小于 $u$。径向估计给出 $v<u$。由于 $q(0)=u$，只要在 $q\ge u$ 时有 $q'<0$，即可推出内部 $q<u$。因 $R\to0$，所有正特征值都趋零，法向与保留方向合并后覆盖整个区间。最后 $|\mathrm{Ric}|^2\le uR$，在奇异轨道取等。`];
 if(line){
  const b=t`$r_b\ge2a^2/b^4,\ r_c\ge2a^2/c^4,\ T\ge3r_a$. $B=C-v-q$.`;
  const f=t`$0<B<u,\ p^2 r_a\le(2qB+B^2)/3<qB,\ C-2v=2(q-u)+2B$.`;
  put('odeBarrier',common+t` By $a\le b\le c$ we have ${b} If $q\ge u$, then ${f} Hence $q'<0$. ${close[0]}`,common+t` 由 $a\le b\le c$ 得 ${b} 若 $q\ge u$，则 ${f} 故 $q'<0$。${close[1]}`,[],eq(t`$0<\rho_a<u\quad(s>0)$`));return;
 }
 const model=t`$(d,k,e,\mu,h)=(${vals}),\ X=H_b,\ Y=H_c,\ z=b^2/c^2\le1$. $b^2r_b=e+kz^2,\ c^2r_c=\mu-hz$.`;
 const comp=t`$(d-1)(b')^2<e+k,\quad(k-1)(c')^2<\mu-h\min(z,1/2)$.`;
 const factor=t`$G=\mu-hz-(k-1)(c')^2,\quad G'/2=-hz(X-Y)+(k-1)(c')^2(dX+p)\quad(G=0)$.`;
 const last=t`$(k-1)(c')^2<2(k-1)(e+k)/[k^2(d-1)]\le\mu-h$.`;
 put('odeBarrier',model+t` Two comparison bounds suffice. ${comp} The first follows from $bb''=e+kz^2-(d-1)(b')^2-(kY+p)bb'$ and the initial data. Likewise $cc''=\mu-hz-(k-1)(c')^2-(dX+p)cc'$. This excludes contact with the constant barrier for $z\ge1/2$. On the other side, ${factor} The derivative is strictly positive since $d\mu\ge h(k+d-1)/2$. Both one-sided tests work at the join. Whenever $X>kY$ we thus have $r_c>(k-1)Y^2$. Indeed for $z\le1/2$ use the second bound directly, while for $z>1/2$ the first gives ${last}`,
 model+t` 先证两个比较式 ${comp} 首式由 $bb''=e+kz^2-(d-1)(b')^2-(kY+p)bb'$ 及初值推出。同样 $cc''=\mu-hz-(k-1)(c')^2-(dX+p)cc'$，故 $z\ge1/2$ 时不能触及常数界。另一侧记 ${factor} 由 $d\mu\ge h(k+d-1)/2$ 知导数严格正。在拼接点两侧判据均适用。因此当 $X>kY$ 时有 $r_c>(k-1)Y^2$。事实上 $z\le1/2$ 时直接用第二式，$z>1/2$ 时第一式给出 ${last}`,[],eq(comp));
 const f=t`$dpq'=dq[C-(d+1)q]+p^2\{k[(k-1)Y^2-r_c]+2kpY+p^2-C\}$.`;
 put('odeAttain',common+t` Expanding the last two identities gives ${f} If $q\ge u$, then $kpY+p^2<u$, hence $X>kY$ and $2kpY+p^2<C$. The comparison just proved implies $q'<0$. ${close[0]}`,
 common+t` 将后两式展开得 ${f} 若 $q\ge u$，则 $kpY+p^2<u$，故 $X>kY$ 且 $2kpY+p^2<C$。由刚证的比较式得 $q'<0$。${close[1]}`,[],eq(t`$0<\rho_b<u\quad(s>0)$`));
});
})();
