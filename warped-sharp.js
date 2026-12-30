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
 const q=gm?'Q':'R';
 const hyp=gm?t`$d=1,\ (H_1,H_2)=(H,J),\ (d_1,d_2)=(1,m),\ u=-F,\ \kappa=U(0),\ Q=R+1,\ r=Q(0)$.`:
  t`$u=-f''(0)>0,\ r=(d+1)u-n/2$.`;
 const bound=gm?t`$u\le1/2\ \Longrightarrow\ R(M)=[r-1,-1)$`:
  auto?t`$u\le1/2\ \Longrightarrow\ R(M)=[r,0)$`:
  t`$2(d+1)u\le j+1\ \Longrightarrow\ R(M)=[r,0)$`;
 const cond=auto?t`$j=d$`:t`$j=\min(\{d\}\cup\{d_i:i>1,\ \mu_i>0\})$`;
 const short=[t`On the growing branch${neg?', with $T_i(0)>-1/2$ for every $i>1$,':','} set ${cond}. Then ${bound}. Only the core attains this minimum. For $j=d$ the threshold is necessary as well.`,
 t`递增分支上${neg?'要求对所有 $i>1$ 有 $T_i(0)>-1/2$，并':''}取 ${cond}，则 ${bound}。此最小值仅在奇异轨道达到。当 $j=d$ 时该阈值也是必要条件。`];
 const sys=t`$w=\rho_s,\ v=-f',\ L=\sum_i d_iH_i,\ G=${q}-r-2w$. $w'+(L+v)w=\sum_i d_iH_i\rho_i,\quad G'=2\sum_i d_iH_i(w-\rho_i)$.`;
 const estimate=t`$\sum_i d_i vH_i=G+(d+1)u-1/2+w\le j/2+w$.`;
 const bolt=t`$G(0)=1-2u\ge0,\quad w(0)=u-1/2$.`;
 const zero=t`$w=-2d\kappa u s^2/(d+3)+O(s^4)$`;
 const moving=gm?['All sums use only the varying factors. Their conical limits follow from the two-factor growing branch with $d=1,\ \mu_2=m-1,\ N=m+2$. ','下列求和只计变化因子。其锥端极限由双重翘曲递增分支取 $d=1,\ \mu_2=m-1,\ N=m+2$ 得到。']:['',''];
 const proof=[t`${moving[0]}${hyp} ${sys} The identities follow by differentiating the trace and using $${q}'=-2vw$. If $w\ge0$ and $G\le0$ under the displayed threshold, ${estimate} Since at least two varying blocks contribute strictly positive summands on regular orbits, $\rho_i<w$ for $d_i\ge j$. Smaller dimensions can only occur on surviving factors with $\mu_i\le0$, where $\rho_i<0$. Thus $G'>0$. Also ${bolt} At $u=1/2$ the potential equation $v''+(L+v)v'=(1/2+\sum d_iH_i^2)v$ gives ${zero} with $\kappa>0$. Thus $${q}-r$ starts strictly positive. At a first return to zero we need $w\ge0$. On the interval where $${q}\ge r$, any $G\le0$ implies $w\ge0$ and $G'>0$, so $G$ stays strictly positive off the core, excluding that return. The negative sign and zero limit of $${q}$ give the range. For $u>1/2$ the negative second derivative of scalar curvature at zero excludes a minimum there.`,
 t`${moving[1]}${hyp} ${sys} 由迹方程求导及 $${q}'=-2vw$ 得上式。在所列阈值下若 $w\ge0$ 且 $G\le0$，则 ${estimate} 正则轨道上至少有两个变化块，各求和项严格正，故 $d_i\ge j$ 时 $\rho_i<w$。维数较小的只能是 $\mu_i\le0$ 的保留因子，此时 $\rho_i<0$。故 $G'>0$。又 ${bolt} 当 $u=1/2$，由势函数方程 $v''+(L+v)v'=(1/2+\sum d_iH_i^2)v$ 得 ${zero}，其中 $\kappa>0$。于是 $${q}-r$ 从严格正值出发。若首次回到零，此时必有 $w\ge0$。但在 $${q}\ge r$ 的区间上，$G\le0$ 就有 $w\ge0$ 且 $G'>0$，故 $G$ 离开中心后保持严格正，排除回零。结合 $${q}$ 为负并趋零即得值域。若 $u>1/2$，标量曲率在零点二阶导数为负，故不可能在那里取最小值。`];
 extend(r,'range',...short);
 extend(r,'odeRange',...short,!gm);
 extend(r,'odeThreshold',...(gm?proof.map((s,i)=>short[i]+' '+s):proof));
 if(gm) AtlasBriefs[slug].odeThreshold=eq(bound);
 const sharp=t`$\sup\mathrm{spec}\,\mathrm{Ric}^{\sharp}=\max(0,u-1/2)$`;
 if(nonpos){
  const scope=neg?['Assume $-1/2<T_i(0)\le0$ on every surviving factor. ','假设各保留因子均满足 $-1/2<T_i(0)\le0$。']:['',''];
  const claim=[t`${scope[0]}Then ${sharp}, attained exactly in normal directions at the core when $u\ge1/2$ and never attained otherwise. If $u\le1/2$, Ricci is strictly negative at every positive radius and scalar curvature increases strictly. For $u>1/2$ Ricci has both signs at the core.`,
  t`${scope[1]}有 ${sharp}，当 $u\ge1/2$ 仅在中心法向取到，否则不取到。若 $u\le1/2$，正半径处 Ricci 严格负，标量曲率严格递增。若 $u>1/2$，中心 Ricci 正负兼有。`];
  const aux=t`$X=H_1,\ Y_i=H_i\ (i>1),\ Z=\sum_{i>1}d_iY_i^2,\ F=T_1-(d-1)X^2-Z$.`;
  const id=t`$U_1'+(\xi-X)U_1=XF,\quad F'+2XF=2(d-1)XU_1+2\sum_{i>1}d_iY_i[U_i-(X-Y_i)Y_i]$.`;
  const cmp=t`$\rho_1=U_1+F-\sum_{i>1}d_iY_i(X-Y_i),\quad\rho_1'=X(w-\rho_1)-vU_1$.`;
  const text=[t`${scope[0]}Use ${aux} By $(X-Y_i)'+\xi(X-Y_i)=T_1-T_i\ge0$ we have $X>Y_i>0$. Since $U_i<0$ for $i>1$, the system ${id} preserves the region $F,U_1\le0$. Initially $F=(d-1)\kappa$ and $U_1=\kappa$. When $\kappa\le0$, both remain nonpositive by the curvature interval argument applied to the internal averages. Otherwise the first zero of $U_1$ has $F\le0$. Hence by ${cmp} any $\rho_1\ge0$ requires $U_1>0$ at a positive radius. A nonnegative interior maximum among all eigenvalues is now impossible for $\rho_1$ by its derivative, and for $w$ by its equation since each surviving $\rho_i<0$. Decay gives the sharp supremum and strictness.`,
  t`${scope[1]}记 ${aux} 由 $(X-Y_i)'+\xi(X-Y_i)=T_1-T_i\ge0$ 得 $X>Y_i>0$。因 $i>1$ 时 $U_i<0$，方程组 ${id} 保持区域 $F,U_1\le0$。初值为 $F=(d-1)\kappa$ 和 $U_1=\kappa$。若 $\kappa\le0$，对内部块平均值应用曲率区间论证，二者保持非正。否则 $U_1$ 的首个零点满足 $F\le0$。故由 ${cmp} 可知正半径处 $\rho_1\ge0$ 必有 $U_1>0$。若所有特征值的非负最大值在内部取到，由 $\rho_1$ 的导数知不能由它取到。所有保留因子 $\rho_i<0$，故由 $w$ 的方程知也不能由 $w$ 取到。结合衰减性即得精确上确界及严格性。`];
  extend(r,'ricci','Atlas calculation. '+claim[0],'本站推导。'+claim[1]);
  extend(r,'odeRicciSigns',...claim,true);
  extend(r,'odeRadial',...text);
  if(!neg)AtlasBriefs[slug].odeRicciSigns=eq(sharp);
 }


 if(nonpos){
  const scope=neg?['Keep the nonpositive assumption on the surviving factors.','仍假设保留因子的 Einstein 常数非正。']:['',''];
  const critical=t`$D_1=0\ \Longrightarrow\ F=-4\mathcal A/x^4+o(x^{-4})>0$`;
  const extra=[t`${scope[0]} If $\kappa\le0$ then $U_1<0$ for $s>0$. Indeed $F<0$ there by $Z>0$ and the nonpositive average. Otherwise $U_1$ starts at its strict global maximum $\kappa$ by the same interval argument. It changes from positive to negative exactly once for $D_1<0$ and stays positive for $D_1\ge0$. At a first zero the invariant system above forces $F,U_1<0$ thereafter. Now use the radial limit and, at a zero leading term, ${critical} from $H_i=x^{-1}+2D_i/x^3+o(x^{-3})$ since all other $D_i<0$. For $d\ge2$ and $\kappa>0$, the internal value $V_{1,1}$ crosses from positive to negative exactly once if $c_1>1$, and remains positive if $c_1\le1$. Indeed $a_1'$ starts at one, decreases while $U_1>0$, then increases if $U_1$ becomes negative. When $\kappa\le0$, $a_1'>1$ off the core.`,
  t`${scope[1]} 若 $\kappa\le0$，则 $s>0$ 时 $U_1<0$，因为 $Z>0$ 和内部均值非正给出 $F<0$。否则，同一区间论证给出 $U_1$ 的严格全局最大值为初值 $\kappa$。此时 $D_1<0$ 时恰从正变负一次，$D_1\ge0$ 时始终正。事实上在首次为零后，上述不变区域给出 $F,U_1<0$。再用径向极限。当首项消失时，由 $H_i=x^{-1}+2D_i/x^3+o(x^{-3})$ 及其余 $D_i<0$ 得 ${critical}。若 $d\ge2$ 且 $\kappa>0$，内部值 $V_{1,1}$ 在 $c_1>1$ 时由正变负恰一次，在 $c_1\le1$ 时恒正。因为 $a_1'$ 从一出发，在 $U_1>0$ 时递减，若 $U_1$ 变负则随后递增。若 $\kappa\le0$，则中心外 $a_1'>1$。`];
  extend(r,'odeExpansion',...extra);
 }
 if(!flat&&!circle){
  const input=gm?t`$T_1=0,\ T_2=(m-1)/b^2,\ d=1$`:t`$d=1,\ T_i=\mu_i/a_i^2$`;
  const limit=gm?t`$u\ge1/2+(m-1)/b_0^2$`:two?t`$u\ge1/2+b_2^{-2}$`:t`$u\ge1/2+\max_{i>1}\{0,T_i(0)\}$`;
  const ans=t`$\max\mathrm{spec}\,\mathrm{Ric}^{\sharp}=u-1/2$`;
  const drv=t`$P_0=L-v'/v,\quad \rho_i'+(P_0+v)\rho_i=vT_i-P_0/2$.`;
  const p0=gm?[t` To see $P_0>0$, take $L=H+mJ$ and $S=H^2+mJ^2$. The equation $P_0'+(\xi+L+v'/v)P_0=mT_2+m/2+L^2-S$ has positive forcing and the integrating factor vanishes at zero with order three.`,
  t` 此处 $L=H+mJ$，$S=H^2+mJ^2$。方程 $P_0'+(\xi+L+v'/v)P_0=mT_2+m/2+L^2-S$ 的右端为正，积分因子在零点按三阶消失，故 $P_0>0$。`]:['',''];
  const claim=[t`For a collapsing circle with ${input}, if ${limit}, then ${ans}, attained only on the core normals.`,
  t`对塌缩圆情形 ${input}，若 ${limit}，则 ${ans}，仅在中心法向取到。`];
  extend(r,'ricci','Atlas calculation. '+claim[0],'本站推导。'+claim[1]);
  extend(r,'odeRicciSigns',claim[0]+t` Use ${drv}${p0[0]} Since $T_i\le u-1/2$ and $P_0>0$, any tangential value at or above the bound has strictly negative derivative off the core. The radial equation for $w$ then gives the same strict bound.`,
   claim[1]+t` 用 ${drv}${p0[1]} 由于 $T_i\le u-1/2$ 且 $P_0>0$，在正半径处任一切向特征值达到或超过该界时导数严格为负。由 $w$ 的径向方程得相同严格界。`);
 }
});

add('ivey-dancer-wang ivey-diagonal-quotient ivey-bundle-twist',(put,ref,slug,r)=>{
 const cover=slug==='ivey-dancer-wang',twist=slug==='ivey-bundle-twist';
 const vals=cover?t`$d=d_1,\ u=C/(d+1)$`:t`$d=k,\ u=1/(k+1),\ \mu_2=m-1$`;
 const cap=t`$\tau_e=\min\{(d+1)/(d+1-e),(d-1)/(d-e)\}$`;
 const sharper=t`$\bigcup_x\mathrm{spec}\,\mathrm{Ric}_x^\sharp=[0,u],\qquad \max|\mathrm{Ric}|^2=(d+1)u^2$.`;
 const zero=twist?['The added flat direction contributes zero everywhere.','另加的平直方向处处贡献零。']:['',''];
 const sc=cover?[t`For ${vals}, a sufficient condition on each smaller surviving factor $e=d_i<d$ is $\mu_i/b_i^2\le u\tau_e$, where ${cap}. If none is smaller this is automatic.`,t`取 ${vals}，较小的保留因子 $e=d_i<d$ 各自满足 $\mu_i/b_i^2\le u\tau_e$ 即可，其中 ${cap}。若无较小因子则自动满足。`]:
 [t`Use the moving factors on the cover with ${vals}. Assume $m\ge k$, or for $m<k$ assume $b_2^2\ge(m-1)(k+1)/\tau_m$, where ${cap}.`,
 t`在覆盖上取变化因子 ${vals}。设 $m\ge k$，或 $m<k$ 且 $b_2^2\ge(m-1)(k+1)/\tau_m$，其中 ${cap}。`];
 const cond=[sc[0]+t` Then ${sharper} The two upper bounds occur only at the core. ${zero[0]}`,sc[1]+t` 则 ${sharper} 两项上界仅在中心达到。${zero[1]}`];
 const e=t`$v=-f',\ p=v',\ q_i=vH_i,\ T_i=\mu_i/a_i^2,\ C=(d+1)u=p+\sum d_iq_i+v^2$. $v q_i'=v^2T_i-(C-2p)q_i$.`;
 const f=t`$T_i(s)<u\tau_e\le u(C-2p)/(C-p-eu)$.`;
 const g=t`$vp'=\sum d_iq_i(q_i-p)-pv^2$.`;
 const aux=t`$e=d_i,\ j\ne i,\ B_i=d_j[T_j-(d_j-1)H_j^2]$. $B_i'+2d_jH_j B_i=2d_j(d_j-1)H_j^2(\xi-d_jH_j)\ge0$.`;
 const aux2=t`$e v q_i'=e q_i[C-(e+1)q_i]+v^2(C-2p-2e q_i-v^2-B_i)$.`;
 const base=cover?['Use the block bound proved under Signs by factor.','使用各因子符号栏证明的分块界。']:[
 t`On the two moving factors $v,p,H_i>0$ off the core by $v''+\xi v'=(\sum d_iH_i^2)v$ and the orbit equations. Set ${aux} Since $B_i(0)\ge0$ by the core data, $B_i\ge0$. Substituting the trace and Gauss equations gives ${aux2} At $q_i\ge C/(e+1)$ the right side is negative, proving the block bound from its initial value.`,
 t`对两个变化因子，由 $v''+\xi v'=(\sum d_i H_i^2)v$ 与轨道方程的积分因子得中心外 $v,p,H_i>0$。记 ${aux} 由初值 $B_i(0)\ge0$ 得 $B_i\ge0$。代入迹与 Gauss 方程有 ${aux2} 当 $q_i\ge C/(e+1)$ 时右端为负，从初值推出分块界。`];
 const proof=[t`${e} ${base[0]} For $e=d_i\ge d$ we have $q_i<C/(e+1)\le u$ off the bolt. Until a smaller factor reaches $u$, ${g} excludes $p\ge u$ at positive radius. At the proposed first contact $q_i=u$ with $e<d$, $v^2\le C-p-eu$. The fractional linear function of $p$ takes its minimum on $[0,u]$ at an endpoint, giving ${f} Hence $q_i'<0$, excluding first contact. All moving eigenvalues tend to zero since $R\to0$. Surviving values start at zero, and the radial branch starts at $u$. Use $|\mathrm{Ric}|^2\le uR$ and strict scalar decrease.`,
 t`${e} ${base[1]} 若 $e=d_i\ge d$，则中心外 $q_i<C/(e+1)\le u$。在较小因子首次达到 $u$ 前，${g} 排除正半径处 $p\ge u$。若 $e<d$ 的分量首次达到 $q_i=u$，则 $v^2\le C-p-eu$。关于 $p$ 的分式线性函数在 $[0,u]$ 上的最小值在端点取到，故 ${f} 于是 $q_i'<0$，与首次接触矛盾。由 $R\to0$ 知所有变化特征值都趋零。保留方向初值为零，径向初值为 $u$。最后用 $|\mathrm{Ric}|^2\le uR$ 和标量曲率严格递减。`];
 extend(r,'ricci','Atlas calculation. '+cond[0],'本站推导。'+cond[1]);
 put(cover?'odeParameters':'odeRicciSigns',cond[0]+' '+proof[0],cond[1]+' '+proof[1],[],cover?eq(cap):['A sufficient radius condition for the sharp maximum','给出精确上界的半径充分条件']);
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
