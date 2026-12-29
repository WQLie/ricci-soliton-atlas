/* Exact and implicit tests for the multiple warped product equations. */
(()=>{
const t=String.raw,eq=x=>[x,x];
const expand='positive-warped-expander ricci-flat-link-expander negative-warped-expander s1-r3-expander s2-r2-expander angenent-knopf-expander';
const ak='angenent-knopf ak-einstein-fiber',steady='ivey-dancer-wang bdgw-steady';
const roots=t`$v=-f',\ H=\sum d_iH_i,\ S=\sum d_iH_i^2,\ T_i=\mu_i/a_i^2,\ \xi=H+v$. $U_i'=H_i(T_i+H_i^2-S)-(\xi-H_i)U_i$, $V_{i,\theta}'=2H_i(U_i-V_{i,\theta})$, $W_{ij}'=H_jU_i+H_iU_j-(H_i+H_j)W_{ij}$. $\rho_s'=\sum d_i U_i'$, $\rho_i'=(\rho_s-\lambda)H_i-v(U_i+H_i^2)$, $R'=-2v\rho_s$.`;
const criterion=t`$J=\prod a_i^{d_i},\ u=-f''(0)>0,\ r=R(0)=(d+1)u-n/2$. $D_i=\mu_i/c_i^2-(n-2)$, $\mathcal A=\sum d_i D_i=\lim s^2 R$.`;
const signs=t`$R'=-2v\rho_s,\ v=-f'>0$. $P=R'+vR$, $(JP)'=J[(R+n/2-1)R-2|\mathrm{Ric}|^2]\le J\frac{n-2}{n}R(R+n/2)$.`;
const estimates=t`$H=\sum d_i H_i,\ S=\sum d_i H_i^2,\ T_i=\mu_i/a_i^2$. $v''+\xi v'=(1/2+S)v$. $P_0=H-v'/v$, $P_0'+(\xi+H+v'/v)P_0=\sum d_i T_i+(n-2)/2+H^2-S$. $\rho_i'+(\xi-v'/v)\rho_i=vT_i-P_0/2$.`;
window.AtlasODE.add(expand+' '+ak+' '+steady,(put,ref,slug,r)=>{
 const sh=ak.split(' ').includes(slug),st=steady.split(' ').includes(slug);
 const akex=slug==='angenent-knopf-expander',neg=slug==='negative-warped-expander';
 const tiny=slug==='s1-r3-expander'||slug==='s2-r2-expander';
 const src=r.fields.odeSource,all=[...src[2]];
 const analytic=ref('B. Kotschwar · A local version of Bando’s theorem · Corollary 1.3','https://arxiv.org/pdf/1111.0355#page=2');
 const maxmin=t`$0,\ Q(0),\ \{Q(s):s>0,\ Q'(s)=0\}$.`;
 put('odeExtrema',t`${roots} For each decaying branch $Q$ take the outer bounds of ${maxmin} Zero at infinity alone is not attained. Use intrinsic spectral extrema for $\theta$ for the operator and sectional extrema for planes. Take outer extrema across blocks. For fixed intrinsic values or closed factors each nonzero extremum is attained. If both signs occur a compact interval contains both extrema. Nonconstant analytic profiles have finitely many stationary radii there, including the even extension at the bolt.`,
 t`${roots} 对衰减到零的每条分支 $Q$，在下列集合中取上下确界 ${maxmin} 若零仅为无穷远极限则该端点不取到。算子取各底因子的谱两端，截面则取内蕴截面极值，再跨块取最外端。固定内蕴值或底因子闭时，非零极值必在有限半径取得。若正负兼有，极值点落在某个紧区间内。剖面在奇异轨道处偶延拓后仍解析，故非常值分支在该区间只有有限个驻点。`,[analytic],['Critical equations for every curvature block','各曲率分支的全局极值方程']);

 const ic=st||neg?[t`On the growing branch take two normal vectors at the bolt, then two tangent vectors in a surviving factor $j$ of dimension at least two. Their isotropic curvature is $-4\sigma_j<0$.`,t`递增分支上，在奇异轨道取两个法向，再取同一个维数至少二的保留因子 $j$ 内两个切向，迷向曲率为 $-4\sigma_j<0$。`]:[t`On a growing conical end take two vectors from each of two factors. Their isotropic curvature is $4W_{ij}<0$ far out. If only one factor has dimension at least two, use two of its vectors against a circle and the radial vector, giving $2(W_{ij}+U_i)<0$. For circles only use three circles and the radial vector. Codazzi terms vanish.`,t`在递增分支的锥端取两个不同因子各两个正交向量，充分远处迷向曲率为 $4W_{ij}<0$。若仅一个因子维数至少二，取其中两向量与圆周、径向配对，得 $2(W_{ij}+U_i)<0$。若只有圆周则取三个圆周和径向。Codazzi 混合项为零。`];
 r.fields.pic=['Atlas derivation. '+ic[0],'本站推导。'+ic[1],[]];
 if(neg){
  const x=r.fields.infinity;
  r.fields.infinity=[x[0]+' For strictly growing radii the atlas calculation below also gives linear asymptotics with negative Einstein factors.',x[1]+' 本站在参数范围栏另证，严格递增支含负 Einstein 因子时也有线性渐近。',x[2]];
 }
 r.signs.pic=r.signs.pic1=r.signs.pic2='fails';
 if(sh){
  const maxima=t`$r=R(0)=n/2-(d+1)f''(0)$, $R_{\max}=\max(\{r\}\cup\{R(s):s>0,\ f'\rho_s=0\})$.`;
  const lower=ref('Chow, Lu & Yang · A lower bound for the scalar curvature of noncompact nonflat Ricci shrinkers · Theorem 1','https://arxiv.org/pdf/1102.0548');
  put('odeSigns',t`${maxima} Chow–Lu–Yang give the lower bound implying $\mathcal A=\sum d_i D_i=\lim s^2R>0$. Since $\rho_s\sim-2\mathcal A/s^4$, $f'\sim s/2$, the tail is strictly decreasing. Only finitely many candidates remain. The range is $(0,R_{\max}]$. The bolt test $R''(0)=2f''(0)(1/2-f''(0))$ is local. A number requires a specific shooting solution.`,
  t`${maxima} 由 Chow–Lu–Yang 的下界知 $\mathcal A=\sum d_i D_i=\lim s^2R>0$。因 $\rho_s\sim-2\mathcal A/s^4$ 且 $f'\sim s/2$，末端严格递减，候选值仅有限个。值域为 $(0,R_{\max}]$。奇异轨道上 $R''(0)=2f''(0)(1/2-f''(0))$，此符号仅作局部判断。具体数值需要给定打靶分支。`,[lower,analytic],['Finite scalar extremum test','标量极值候选仅有限个']);
  return;
 }
 if(st){
  const s=t`$u=-f''(0)=C/(d+1),\ R''(0)=-2u^2$. $v''+\xi v'=S v$.`;
  put('odeSigns',s+t` Hence $v,v'>0$ off the bolt, $\rho_s=v'>0$, $\rho_i=vH_i>0$. The kernel at the bolt is its tangent space. Scalar curvature decreases strictly from $C$. Each spectator has $U_j(0)=-\sigma_j<0$ but $s^2U_j\to1/4$, hence an interior positive maximum. For $\theta\le0$ the internal block is strictly negative off the bolt. For positive intrinsic $\theta$ on a noncollapsing factor its global maximum is $\theta/b_j^2$ at the bolt since $a_j$ increases. This holds for intrinsic sectionals too.`,
  s+t` 故奇异轨道外 $v,v'>0$，$\rho_s=v'>0$，$\rho_i=vH_i>0$。奇异轨道处的核正是其切空间。标量曲率从 $C$ 严格递减。非塌缩因子有 $U_j(0)=-\sigma_j<0$，但 $s^2U_j\to1/4$，故有正的内部极大值。若 $\theta\le0$，内部块在奇异轨道外严格负。若非塌缩因子的内蕴特征值为正，由半径递增可知全局最大值为 $\theta/b_j^2$，在奇异轨道取到。内蕴截面同理。`,[],['Strictly positive Ricci tensor on the regular set','正则部分 Ricci 正定']);
  return;
 }

 all.push(ref('Bamler & Chen · Theorem 2.3 and Lemma 3.19','https://arxiv.org/pdf/2305.03154#page=26'));
 if(!akex)all.push(ref('Nienhaus & Wink · Theorem A and Proposition 4.7','https://arxiv.org/pdf/2307.16683#page=9'));
 if(neg)all.push(ref('Nienhaus & Wink · Section 1 and Remark 1.1','https://arxiv.org/pdf/2307.16683#page=4'));
 const split=neg?[t` Nienhaus and Wink take $\mu_j/b_j^2>-1/2$ for the surviving factors. At equality the corresponding factor splits off with constant radius.`,t`Nienhaus 与 Wink 对保留因子取 $\mu_j/b_j^2>-1/2$，等号时该因子以常半径分裂。`]:['',''];
 r.fields.odeSource=[src[0]+' Bamler and Chen prove nonnegativity from the cone under their asymptotic hypotheses and note the dimension extension. The calculation below checks the threshold directly.'+split[0],src[1]+'Bamler 与 Chen 在其渐近假设下从锥的非负标量曲率推出解的非负性，并说明论证适用于二以上各维。下文独立核验临界情形。'+split[1],[...new Set(all)]];
 const extra=akex?t` $\mathcal A=0$.`:tiny?t` $\mathcal A=2/B^2-6$ $(B=\lim b/s)$.`:slug==='ricci-flat-link-expander'?t` $\mathcal A=d(d-1)/c_1^2-(n-1)(n-2)$.`:'';
 const scalar=[t`${criterion}${extra} On the growing branch, if $\mathcal A\ge0$ then $R$ decreases strictly from $r$ to zero. If $\mathcal A<0$ and $r>0$ there is exactly one sign change, from positive to negative. If $r\le0$, necessarily $\mathcal A<0$, and $R<0$ for $s>0$. Equality $r=0$ gives a zero only at the bolt.`,
 t`${criterion}${extra} 对所有半径递增的分支，若 $\mathcal A\ge0$ 则 $R$ 自 $r$ 严格递减趋零。若 $\mathcal A<0$ 且 $r>0$，恰好一次从正变负。若 $r\le0$ 则必有 $\mathcal A<0$，且 $s>0$ 时 $R<0$。等号 $r=0$ 仅在奇异轨道为零。`];
 const compactRange=t`$m_*=\min(\{r\}\cup\{R(s):s>0,\ \rho_s(s)=0\})$.`;
 const short=akex?t`$R(M)=(0,r]$`:tiny?t`$B\le1/\sqrt3\ \Longleftrightarrow\ R>0$`:t`$\mathcal A\ge0\ \Longleftrightarrow\ R>0$`;
 put('odeSigns',...scalar,[],eq(short));

 const range=[t`For $\mathcal A\ge0$ the range is $(0,r]$. For $\mathcal A<0$ put ${compactRange} The range is $[m_*,r]$ if $r\ge0$, and $[m_*,0)$ otherwise. The list is finite since $\rho_s\sim 2\mathcal A/s^4<0$ on the tail and the profiles extend analytically across the bolt. At the bolt $R''(0)=-2u(u-1/2)$. Thus $1/2<u<n/(2(d+1))$ forces a negative minimum away from the bolt.`,
 t`若 $\mathcal A\ge0$ 则值域为 $(0,r]$。若 $\mathcal A<0$，置 ${compactRange} 当 $r\ge0$ 时值域为 $[m_*,r]$，否则为 $[m_*,0)$。因末端 $\rho_s\sim2\mathcal A/s^4<0$，剖面在奇异轨道可解析延拓，候选表有限。由 $R''(0)=-2u(u-1/2)$，特别地 $1/2<u<n/(2(d+1))$ 时负的最小值必在内部取得。`];
 r.fields.odeRange=[...range,[]]; AtlasBriefs[slug].odeRange=eq(akex?t`$0<R\le (d+1)u-n/2$`:t`$\sup R=\max(0,r)$`);
 const summary=t`$d=d_1,\ r=-(d+1)f''(0)-n/2=R(0)$`;
 const signTest=akex?t`$\mathcal A=0$`:tiny?t`$\mathcal A=2/B^2-6,\ B=\lim b(s)/s$`:t`$\mathcal A=\lim s^2R$`;
 const concise=akex?[t`$R(M)=(0,r]$ with strict radial decrease.`,t`$R(M)=(0,r]$，沿径向严格递减。`]:
  [t`If $\mathcal A\ge0$, $R(M)=(0,r]$. Otherwise the minimum $m_*<0$ is attained and $R(M)=[m_*,r]$ for $r\ge0$, $[m_*,0)$ for $r<0$.`,
   t`若 $\mathcal A\ge0$，则 $R(M)=(0,r]$。否则最小值 $m_*<0$ 可达，$r\ge0$ 时值域为 $[m_*,r]$，$r<0$ 时为 $[m_*,0)$。`];
 r.fields.range=[t`Atlas calculation on the growing branch. ${summary}, ${signTest}. ${concise[0]}`,t`本站推导，限递增分支。${summary}，${signTest}。${concise[1]}`,[]];
 AtlasBriefs[slug].range=eq(akex?t`$R(M)=(0,-(d+1)f''(0)-n/2]$`:short);
 r.signs.precision=akex?'exact':'partial'; r.signs.scalar=akex?'positive':'other';
 if(akex){r.signs.sectional=r.signs.operator='mixed';r.ric='mixed'}
 else{r.signs.sectional=r.signs.operator='other';r.ric='other'}

 put('odeParameters',t`All tests use $u>0$ and $T_j(0)>-1/2$ for $j>1$. The latter condition is $b_j^2>-2\mu_j$ for a negative factor. An equality factor contributes the constant $-d_j/2$ to scalar curvature and is excluded from the conical tests. Below the threshold the radius decreases until breakdown. Indeed $\xi'\le1/2$ and $w=-a_j'>0$ satisfies $w'\ge(c-w^2)/a_j-C(1+s)w$ for some $c,C>0$. For small $\delta>0$ this derivative is uniformly positive below $\delta/(1+s)$, so eventually $w\ge\delta/(1+s)$, impossible for an everywhere positive radius. On the growing branch, $H_i>0$ by integrating $H_i'+\xi H_i=T_i+1/2$. The equation for $v$ gives $v,v'>0$. If $v$ stayed bounded then $H_i,\xi$ would be bounded off the bolt by damping, and $v''+\xi v'\ge v/2$ would force linear growth. Thus $v\to\infty$, $H_i\to0$, $\xi'\to1/2$. The forcing for $H_i$ is bounded above and away from zero, so $H_i$ is comparable to $1/s$. Hence all radii diverge, $\xi=s/2+O(1)$ and $sH_i\to1$. Then $T_i=O(s^{-3/2})$ and the same integrating factor applied to $H_i-1/s$ gives $O(s^{-2})$. Integration gives positive finite slopes.`,
 t`判据使用 $u>0$ 和 $T_j(0)>-1/2$（$j>1$）。负因子即要求 $b_j^2>-2\mu_j$。等号因子给标量曲率增加常数 $-d_j/2$，不适用下列锥端判据。低于阈值则半径持续减小。事实上 $\xi'\le1/2$，$w=-a_j'>0$ 满足 $w'\ge(c-w^2)/a_j-C(1+s)w$，其中 $c,C>0$。取充分小的 $\delta>0$，在 $\delta/(1+s)$ 以下导数有一致正下界，故最终 $w\ge\delta/(1+s)$，与全程正半径矛盾。递增分支由 $H_i'+\xi H_i=T_i+1/2$ 得 $H_i>0$，由 $v$ 的方程得 $v,v'>0$。若 $v$ 有界，则离开奇异轨道后由阻尼知 $H_i,\xi$ 有界，$v''+\xi v'\ge v/2$ 又迫使至少线性增长。故 $v\to\infty$，$H_i\to0$，$\xi'\to1/2$。因强迫项有正的上下界，$H_i$ 与 $1/s$ 同阶，故所有半径发散，$\xi=s/2+O(1)$，$sH_i\to1$。继而 $T_i=O(s^{-3/2})$，对 $H_i-1/s$ 用同一积分因子得 $O(s^{-2})$，积分给出有限正斜率。`,[],eq(t`$u>0,\quad\mu_j/b_j^2>-1/2\ (j>1)$`));

 put('odeRicciSigns',t`${estimates} The right hand side for $P_0$ is positive by $T_j>-1/2$ for $j>1$ and $H^2\ge S$. Its integrating factor vanishes like $s^{2d+1}$, killing the initial pole. Thus $P_0>0$. In a noncollapsing factor with $\mu_i\le0$ the Ricci eigenvalue is negative for $s>0$. For a collapsing circle $\rho_1(0)=u-1/2$ and the strictly decreasing weighted eigenvalue is eventually negative. Thus when $u>1/2$ it crosses zero exactly once. Every noncollapsing factor has minimum Ricci eigenvalue $-1/2$ at the bolt and at least one sign change if $D_i>0$. All mixed planes are negative off the bolt. For $\theta>0$ in a noncollapsing factor the exact maximum of $V_{i,\theta}$ is $\theta/b_i^2$. For $\theta\le0$ this block is strictly negative off the bolt.`,
 t`${estimates} 由 $j>1$ 时 $T_j>-1/2$ 及 $H^2\ge S$ 知 $P_0$ 方程右端为正，积分因子在零点按 $s^{2d+1}$ 消失，故 $P_0>0$。非塌缩因子若 $\mu_i\le0$ 则其切向 Ricci 特征值在 $s>0$ 时为负。若塌缩因子是圆，则 $\rho_1(0)=u-1/2$，加权特征值严格下降且末端为负，故 $u>1/2$ 时仅变号一次。每个非塌缩因子的 Ricci 最小值为奇异轨道处的 $-1/2$，若 $D_i>0$ 则至少变号一次。主轨道上因子间混合截面均负。非塌缩因子若 $\theta>0$，则 $V_{i,\theta}$ 的全局最大值为 $\theta/b_i^2$，若 $\theta\le0$ 则奇异轨道外严格负。`,[],['Ricci signs and exact extrema in the individual factors','各因子的 Ricci 符号与精确端点']);

 const more=t`$U_i'+(\xi-H_i)U_i=H_i(T_i+H_i^2-S)$, $U_i=-1/2-T_i+(\xi-H_i)H_i$.`;
 const cone=t`$x=s+2\xi_0,\ \xi_0=\lim(\xi-s/2)$, $a_i/c_i=x-D_i/x+o(x^{-1})$, $a_i'/c_i=1+D_i/x^2+o(x^{-2})$. $R=\mathcal A/x^2+[2\sum d_iD_i^2+(8-2n)\mathcal A]/x^4+o(x^{-4})$.`;
 put('odeRadial',t`${more} For $\mu_i\le0$ the forcing is strictly negative. A noncollapsing such factor starts at $-\sigma_i<0$, so $-1/2<U_i<0$ with supremum zero at infinity. For a collapsing circle the integrating factor starts positive and finite, and $s^4 U_1\to-2(n-2)$. Thus if $\kappa\le0$, $U_1<0$ for $s>0$. If $\kappa>0$, it crosses zero exactly once and its maximum is $\kappa$. In particular, for a collapsing circle with nonpositive intrinsic sectional curvature on all other factors, the global supremum of sectional curvature is $\max(0,\kappa)$. The same holds for the curvature operator assuming nonpositive intrinsic operators.`,
 t`${more} 若 $\mu_i\le0$，右端严格为负。这样的非塌缩因子从 $-\sigma_i<0$ 出发，故 $-1/2<U_i<0$，上确界零仅在无穷远逼近。若首因子是塌缩圆，积分因子起始为有限正值，且 $s^4U_1\to-2(n-2)$。故 $\kappa\le0$ 时在 $s>0$ 有 $U_1<0$，$\kappa>0$ 时恰好变号一次且最大值为 $\kappa$。特别地，若塌缩圆以外各因子内蕴截面曲率非正，则全局截面曲率上确界为 $\max(0,\kappa)$。若内蕴曲率算子非正，则算子也有同一上确界。`,[],['Radial signs and a sharp circle criterion','径向符号与塌缩圆的精确判据']);
 put('odeExpansion',t`${cone} Integrate $a_i''=-a_iU_i$ twice using $s^4U_i\to 2D_i$. The constant offset in each normalized radius equals $2\xi_0$ by the $1/s$ coefficient of $H_i'+\xi H_i=T_i+1/2$. Substitute in $R=2\rho_s+\sum d_i T_i+S-H^2$. If every $D_i$ vanishes the sign still needs the argument below.`,
 t`${cone} 由 $s^4U_i\to2D_i$ 对 $a_i''=-a_iU_i$ 积分两次。比较 $H_i'+\xi H_i=T_i+1/2$ 的 $1/s$ 项知各归一化半径的常数平移均为 $2\xi_0$。再代入 $R=2\rho_s+\sum d_i T_i+S-H^2$。若所有 $D_i$ 都为零，仍需下栏论证符号。`,[],eq(t`$\mathcal A=0\ \Rightarrow\ s^4R\to 2\sum d_iD_i^2$`));
 const limit=t`$q=-R,\ Y=Jq,\ W=J(q'+vq),\ k=(n-2)/s-M/s^2,\ Z=W+kY$. $Z'-kZ\ge(n/2-1-q+k'-k(v-H)-k^2)Y$.`;
 put('odeThreshold',t`${signs} This follows from $\Delta_f R=-R-2|\mathrm{Ric}|^2$ and the trace equation. While $R$ stays positive from the bolt, the integrating factor $Je^{-f}$ gives $R'<0$. At a first zero the derivative is strictly negative. For $r=0$ use $R''(0)<0$. Since $R>-n/2$ by $v',vH_i>0$, the inequality for $JP$ now prevents any return to zero from below. To check $\mathcal A=0$, suppose the tail were negative. Then $W>0$ and ${limit} Since $v=s/2+O(1), H=O(1/s)$ and $q=o(s^{-2})$, a large fixed $M$ makes the bracket positive on the tail. Thus $Z\ge c s^{n-2}$ by integration. But $q'=2v\rho_s=o(s^{-3})$ by the radial limit, and $J=O(s^{n-1})$, so $Z=o(s^{n-2})$, a contradiction.`,
 t`${signs} 由 $\Delta_fR=-R-2|\mathrm{Ric}|^2$ 和迹方程得此式。若从奇异轨道起为正，取积分因子 $Je^{-f}$ 知正值段上 $R'<0$，首个零点处导数也严格负。若 $r=0$ 则用 $R''(0)<0$。由 $v',vH_i>0$ 知 $R>-n/2$，故 $JP$ 的不等式阻止从负值回到零。核查临界情形 $\mathcal A=0$，若末端为负，令 ${limit} 此时 $W>0$。由 $v=s/2+O(1),H=O(1/s)$ 及 $q=o(s^{-2})$，取充分大的固定 $M$ 可使括号在末端为正，积分得 $Z\ge c s^{n-2}$。但由径向极限知 $q'=2v\rho_s=o(s^{-3})$，结合 $J=O(s^{n-1})$ 得 $Z=o(s^{n-2})$，矛盾。`,[],['Why there is at most one sign change, including the zero cone coefficient','至多一次变号的证明，含锥端系数为零的情形']);
 const bounds=t`$H_i(s_0)\le h_i,\ B=\sum d_i h_i^2<1/2,\ \xi_0=\xi(s_0)>\max h_i,\quad \xi_0h_i\ge1/2+\max(0,T_i(s_0))$. $|U_i|\le\max\{|U_i(s_0)|,h_i(|T_i(s_0)|+B)/(\xi_0-h_i)\}$, $|W_{ij}|\le h_ih_j$, $|V_{i,\theta}|\le|\theta|/a_i(s_0)^2+h_i^2$.`;
 put('odeTail',t`Choose a radius and positive constants satisfying the first four conditions. Then for all later radii the following bounds hold. ${bounds} Indeed $\xi'>0$ and the upper faces $H_i=h_i$ point inward by the orbit equations. Apply the scalar comparison principle to the first equation under Critical points. Such boxes exist arbitrarily far out with $h_i=O(1/s_0)$. Comparing these bounds with two opposite signed interior values excludes the tail from both extrema. A numerical trajectory alone does not certify the inequalities.`,
 t`在某个半径选正数满足前四个条件，则此后全程有如下界。${bounds} 因 $\xi'>0$，且轨道方程在各上边界 $H_i=h_i$ 指向内侧，故界保持。再对驻点栏中 $U_i$ 的方程应用标量比较原理。充分远处可选 $h_i=O(1/s_0)$。若正负两个内部值的绝对值都大于尾界，便可把整段末端排除在极值搜索之外。仅凭数值轨道不能严格认证这些不等式。`,[],['Explicit bounds beyond a chosen radius','截断半径以外的显式误差界']);
});
})();
