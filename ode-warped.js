/* Multiple warping does not require homogeneous Einstein factors.
   Each use of an orbit expansion specifies the assumed end. */
(()=>{
const t=String.raw,eq=v=>[v,v];
window.AtlasODE.add('positive-warped-expander ricci-flat-link-expander negative-warped-expander s1-r3-expander s2-r2-expander angenent-knopf angenent-knopf-expander ak-einstein-fiber ivey-dancer-wang bdgw-steady',(put,ref,slug,r)=>{
 const circle=slug==='bdgw-steady',steady=circle||slug==='ivey-dancer-wang',neg=slug==='negative-warped-expander';
 const fiber=slug==='ak-einstein-fiber',ak=fiber||slug.startsWith('angenent'),shrink=fiber||slug==='angenent-knopf';
 const src=steady?(circle?'Buzano–Dancer–Gallaugher–Wang':'Dancer–Wang'):(ak?'Angenent–Knopf':'Nienhaus–Wink');
 const base=steady?['Steady solutions with nonnegative Ricci curvature. The positive Einstein factors have asymptotically linear squared radii.'+(circle?' The circle radius has a positive finite limit.':''),
 '稳态解具有非负 Ricci 曲率，正 Einstein 因子的半径平方渐近线性。'+(circle?'圆周因子半径趋于有限正常数。':'')]:
 ak?[fiber?'The cited construction supplies the spherical shrinking profiles. Replacing the noncollapsing sphere by an Einstein factor with the same Ricci constant is an ODE deduction here.':'The spherical profiles and conical filling come from the cited construction.',
 fiber?'文献给出双球面收缩剖面。用相同 Ricci 常数的 Einstein 流形替换不塌缩球面是本站由方程推出的结论。':'双球面径向方程和锥的光滑填充见所引文献。']:
 [neg?'Theorem A(a) allows negative Einstein constants. We do not assume the conical conclusion of part (b) for this case.':'The cited expanding construction and its asymptotically conical regime give the radial profiles.',
 neg?'定理 A(a) 允许负 Einstein 常数。此处不套用 (b) 的渐近锥结论。':'径向剖面及渐近锥构造见所引膨胀子文献。'];
 put('odeSource',...base,[1],eq(src));
 const dim={
 's1-r3-expander':t`$a_1=b,\ a_2=a,\ (d_1,d_2)=(2,1)$`,
 's2-r2-expander':t`$a_1=a,\ a_2=b,\ (d_1,d_2)=(1,2)$`,
 'angenent-knopf-expander':t`$(d_1,d_2)=(p,q)$`,
 'angenent-knopf':t`$(d_1,d_2)=(q,p)$`,
 'ak-einstein-fiber':t`$(d_1,d_2)=(q,p)$`
 }[slug]||t`$d=d_1$`;
 const scale=steady?t`$\lambda=0$`:shrink?t`$\lambda=1/2$`:t`$\lambda=-1/2$`;
 const sys=t`$n=1+\sum_i d_i$, $\mathrm{Ric}_{g_i}=\mu_i g_i$, $H_i=a_i'/a_i$, $\xi=\sum_i d_iH_i-f'$. $H_i'=\mu_i/a_i^2-\lambda-\xi H_i$, $\xi'=-\lambda-\sum_i d_iH_i^2$.`;
 put('odeSystem',t`Index the collapsing unit sphere first, $d=d_1,\ \mu_1=d-1$. ${dim}, ${scale}. For $g=ds^2+\sum a_i^2g_i$ set ${sys} Primes are distance derivatives.`,
 t`把塌缩的单位球面记为第一因子，$d=d_1,\ \mu_1=d-1$。${dim}，${scale}。取 $g=ds^2+\sum a_i^2g_i$，则 ${sys} 撇号对距离求导。`,[],eq(dim+', '+scale));
 const ric=t`$U_i=-H_i'-H_i^2$, $\rho_s=\sum d_i U_i=\lambda-f''$, $\rho_i=\lambda-f'H_i$, $R=\rho_s+\sum d_i\rho_i$, $|\mathrm{Ric}|^2=\rho_s^2+\sum d_i\rho_i^2$.`;
 put('odeRicci',ric+' The radial multiplicity is one. Each factor contributes its own dimension.',ric+' 径向重数为一，各因子的重数为其维数。',[],eq(t`$\rho_s=\lambda-f'',\quad\rho_i=\lambda-f'H_i$`));
 const spec=t`$U_i^{[d_i]}$, $V_{i,\theta}=\theta/a_i^2-H_i^2$, $W_{ij}^{[d_id_j]}=-H_iH_j\ (i<j)$.`;
 put('odeOperator',spec+t` The three blocks are radial, within a factor and between factors. Use every eigenvalue $\theta$ of the intrinsic curvature operator of $g_i$, with its multiplicity. Omit the internal block for a circle. Four times the sum of all squares gives $|\mathrm{Rm}|^2$.`,
 spec+t` 依次为径向、因子内部、不同因子之间的块。$\theta$ 遍历 $g_i$ 的内蕴曲率算子谱，保留重数。圆周无内部块。全部特征值平方和的四倍为 $|\mathrm{Rm}|^2$。`,[],eq(t`$U_i,\ \theta/a_i^2-H_i^2,\ -H_iH_j$`));
 const list=t`$\{U_i,\ W_{ij},\ K_i^{\min}/a_i^2-H_i^2,\ K_i^{\max}/a_i^2-H_i^2\}$.`;
 put('odePlanes','Take the smallest and largest numbers in '+list+' The intrinsic sectional extrema are taken at the factor point. Omit nonexistent planes. The interval between the two values is exact. A mixed plane has negative curvature wherever both radii increase.',
 '取下列各数的最小值与最大值 '+list+' 底因子取该点的内蕴截面曲率极值，不存在的平面略去。两端之间即精确区间。两个半径均递增时相应混合曲率为负。',[],['Sharp pointwise range from the factor planes','由因子内平面及混合平面得到逐点精确界']);
 const range=steady?[t`$R\in(0,C]$, $C=R+(f')^2$. For every pair of factors $W_{ij}<0$ on principal orbits since $(e^{\int\xi}H_i)'=e^{\int\xi}\mu_i/a_i^2$ and the initially positive speeds remain positive. The collapsing circle satisfies the homogeneous equation.`,
 t`$R\in(0,C]$，$C=R+(f')^2$。由 $(e^{\int\xi}H_i)'=e^{\int\xi}\mu_i/a_i^2$，起初为正的速度保持正，故主轨道上 $W_{ij}<0$。若有塌缩圆周则其方程齐次。`]:
 [t`Optimize the displayed bounds in $s$ and over the factors. There is no single numerical interval specified here for the family. In particular, fixing $\mu_i$ only fixes the Ricci contraction, and does not determine the internal spectrum in general. `,
 t`全局界要再对 $s$ 和底因子取极值。这里未给出全族统一的数值区间。固定 $\mu_i$ 只确定 Ricci 收缩，一般不能据此恢复因子内部的算子谱。`];
 put('odeRange',...range,[],steady?eq(t`$0<R\le C,\quad W_{ij}<0\ (s>0)$`):['Dependent on the profile and factors','依赖剖面与底因子']);
 const tr=t`$\rho_i=U_i+\mu_i/a_i^2-(d_i-1)H_i^2+\sum_{j\ne i}d_j W_{ij}$.`;
 put('odeProof',t`The shape operator is scalar on each factor. The radial equation gives $U_i$, the Gauss equation gives $V,W$, and the Codazzi cross terms vanish. Tracing gives ${tr} Orthogonal projection of a simple two-form into a factor stays simple or zero. The sectional value is thus a convex combination of the stated values. Extremal planes exist in the individual blocks and the Grassmannian is connected.`,
 t`各因子上的形算子是标量，径向方程给出 $U_i$，Gauss 方程给出 $V,W$，Codazzi 交叉项消失。取迹得 ${tr} 简单二形式投影到单个因子后仍简单或为零，故截面曲率是上述各值的凸组合。各块都有平面实现端点，再用 Grassmann 流形的连通性。`,[],['Gauss equation and a trace check','Gauss 方程与收缩核查']);
 const tip=t`$j>1,\ b_j=a_j(0)>0,\ \sigma_j=(\mu_j/b_j^2-\lambda)/(d+1)$, $\kappa=(\lambda-f''(0)+\sum_{j>1}d_j\sigma_j)/d$. $a_1=s-\kappa s^3/6+O(s^5)$, $a_j=b_j(1+\sigma_js^2/2+O(s^4))$. $U_1,V_{1,1}=\kappa+O(s^2)$, $U_j,W_{1j}=-\sigma_j+O(s^2)$, $V_{j,\theta}=\theta/b_j^2+O(s^2)$, $W_{ij}=-\sigma_i\sigma_js^2+O(s^4)$ $(1<i<j)$.`;
 put('odeTip',tip+t` Insert the smooth odd and even expansions into the orbit and radial equations. The radial Ricci eigenvalue at the bolt is $\lambda-f''(0)$, the noncollapsing tangential values are $\lambda$.`,
 tip+t` 将光滑奇偶展开代入轨道和径向方程。奇异轨道处径向 Ricci 特征值为 $\lambda-f''(0)$，非塌缩因子切向为 $\lambda$。`,[],eq(t`$W_{1j}(0)=-\sigma_j$`));

 if(steady){
  const end=t`$L=\sqrt C,\ \mu_i>0,\ a_i^2\sim2\mu_i s/L$. $H_i\sim1/(2s)$, $U_i\sim1/(4s^2)$, $V_{i,\theta}=L\theta/(2\mu_i s)+o(s^{-1})$, $\rho_i\sim L/(2s)$. $W_{ij}\sim-1/(4s^2)$ $(\mu_i,\mu_j>0)$. $D=\sum_{\mu_i>0}d_i,\ \rho_s\sim D/(4s^2),\ R\sim DL/(2s)$.`;
  const proof=t`$H_i'+\xi H_i=\mu_i/a_i^2$, $\xi\to L>0$. $H_i''+\xi H_i'=-\xi'H_i-2\mu_i H_i/a_i^2$.`;
  const cir=circle?t` $H_1=e^{-Ls+o(s)},\ U_1\sim LH_1,\ W_{1j}\sim-H_1/(2s)$.`:'';
  put('odeEnd',end+cir+t` Use ${proof} A forcing asymptotic to a nonzero constant times a power of s gives that same power divided by L by the integrating factor and l’Hôpital’s rule. Apply this first to $H_i$ and then to $H_i'$ to get $H_i'\sim-1/(2s^2)$. If $\theta=0$ then $V_{i,0}\sim-1/(4s^2)$.`,
  end+cir+t` 由 ${proof} 若右端渐近于非零常数乘 s 的幂，由积分因子和洛必达法则，解渐近于该项除以 L。依次作用于 $H_i$ 和 $H_i'$，得到 $H_i'\sim-1/(2s^2)$。若 $\theta=0$ 则 $V_{i,0}\sim-1/(4s^2)$。`,[],eq(t`$R\sim D\sqrt C/(2s)$`));
 }else{
  const end=t`$a_i/s\to c_i>0,\ a_i'\to c_i,\ \xi/s\to-\lambda$. $D_i=\mu_i/c_i^2-(n-2)$. $s^4U_i\to-D_i/\lambda$, $s^2W_{ij}\to-1$, $s^2V_{i,\theta}\to\theta/c_i^2-1$. $s^4\rho_s\to-\sum d_iD_i/\lambda$, $s^2\rho_i\to D_i$, $s^2R\to\sum d_iD_i$.`;
  const proof=t`$U_i'+(\xi-H_i)U_i=H_i(\mu_i/a_i^2+H_i^2-\sum_jd_jH_j^2)$.`;
  const cond=neg?['Conditional only. The stated existence theorem does not give these end hypotheses. ','以下仅为条件结论，此处存在定理不保证这些末端假设。']:['',''];
  put('odeEnd',cond[0]+t`Assume a differentiably conical end with ${end} Differentiating the orbit equation gives ${proof} The right side is $(D_i+o(1))/s^3$. With integrating factor $P=\exp\int(\xi-H_i)ds$, compare the integral with $P/s^4$ using the ratio of their derivatives. Integrate from a fixed radius for expanders and from infinity for shrinkers, where $PU_i\to0$ by the ODE. A zero limit gives no sign for the next term.`,
  cond[1]+t`在满足如下条件的可微锥端有 ${end} 对轨道方程求导得 ${proof} 右端为 $(D_i+o(1))/s^3$。取积分因子 $P=\exp\int(\xi-H_i)ds$，将积分与 $P/s^4$ 比较，用导数之比求极限。膨胀子从固定半径积分，收缩子从无穷远反向积分，此时由方程有 $PU_i\to0$。若极限为零，不由此判断下一阶符号。`,[],neg?['Conditional on a differentiably conical end','条件结论，要求可微渐近锥端']:eq(t`$s^4U_i\to-D_i/\lambda,\quad s^2W_{ij}\to-1$`));
 }
});
})();
