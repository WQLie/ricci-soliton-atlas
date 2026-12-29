/* Curvatures for the additional quotient, cusp and Einstein entries. */
(()=>{
const t=String.raw,eq=x=>[x,x],add=window.AtlasODE.add;
add('thompson-flat-cusp ricci-flat-cusp',(put,ref,slug)=>{
 const flat=slug==='thompson-flat-cusp';
 put('odeSource','Thompson states the abelian orbit profile in Proposition 5.1. Ramos proves the three-dimensional case.'+(flat?'':' Changing the orbit metric to a general closed Ricci-flat one is an atlas deduction.'),
 'Thompson 在命题 5.1 陈述了交换轨道的剖面，Ramos 证明了三维情形。'+(flat?'':'将轨道度量替换为任意闭 Ricci 平坦度量是本站推导。'),[1,2],eq('Thompson · Proposition 5.1 / Ramos'));
 const sys=t`$H=a'/a,\ F=f',\ \xi=dH-F,\ A=(2d)^{-1/2}$. $H'=1/2-\xi H,\ \xi'=1/2-dH^2$.`;
 put('odeSystem',sys+t` Leave the saddle $(A,dA)$ along its unstable branch with $H<A$ and $\xi>dA$. The equations only use $\mathrm{Ric}_h=0$. The solution extends to all real s, and the complete base and closed fiber give completeness.`,sys+t` 从鞍点 $(A,dA)$ 沿 $H<A,\ \xi>dA$ 的不稳定支离开。方程只用到 $\mathrm{Ric}_h=0$。解延伸至整条实轴，底完备且纤维闭，故度量完备。`,[],eq(t`$H'=1/2-\xi H,\quad \xi'=1/2-dH^2$`));
 const rc=t`$U=-H'-H^2,\ B=-H^2$. $\rho_s=dU,\ \rho_N=U+(d-1)B,\ R=2dU+d(d-1)B$.`;
 put('odeRicci',rc+' The two multiplicities are 1 and d. Both increase strictly from −1/2 to zero.',rc+' 两个特征值的重数为 1 和 d，均从负二分之一严格增至零。',[],eq(t`$-g/2<\mathrm{Ric}<0$`));
 const op=t`$U^{[d]},\quad B+\theta/a^2\ \ (\theta\in\operatorname{Spec}\mathcal R_h)$.`;
 put('odeOperator',op+' Count intrinsic multiplicities.'+(flat?' The second block has dimension d(d−1)/2.':t` Every positive and negative value occurs. At a nonflat fiber point the traceless intrinsic operator has both signs. Each nonzero branch diverges on the cusp with its own sign and tends to zero at the other end. Zero occurs exactly if some $\theta=(a')^2$.`),
 op+' 按内蕴谱重数计。'+(flat?' 第二块的重数为 d(d−1)/2。':t` 所有正数和负数均能达到。在纤维非平坦点，内蕴算子非零且无迹，故有两种符号。每个非零内蕴特征值对应的分支在尖点按各自符号发散，在另一端趋零。零值能达到当且仅当存在 $\theta=(a')^2$。`),[],eq(flat?t`$B<U<0$`:t`$U,\ B+\theta/a^2$`));
 put('odePlanes',t`The pointwise range is the interval spanned by $U$ and $B+K_h/a^2$. The projection to the fiber of a simple two-form is simple or zero. Each extreme is attained by a radial or fiber plane.`+(flat?'':t` Nonflat Ricci-flat fibers have both signs of $K_h$ at a nonflat point, giving an unbounded range of each sign at the cusp.`),
 t`逐点值域为 $U$ 与 $B+K_h/a^2$ 所张区间。简单二形式在纤维上的投影仍简单或为零，两个端点均由径向平面或纤维平面取到。`+(flat?'':t` 在非平坦点，由 Ricci 为零可知 $K_h$ 有正有负，尖点处两侧均无界。`),[],eq(flat?t`$K\in[B,U]$`:t`$K(M)=\mathbb R$`));
 const limits=t`$U,B\in(-1/(2d),0),\ \rho_s,\rho_N\in(-1/2,0),\ R\in(-(d+1)/2,0)$.`;
 put('odeRange',limits+' All these intervals are exact and both ends are limits only.',limits+' 均为精确值域，两端均不能取到。',[],eq(t`$R(M)=(-(d+1)/2,0)$`));
 const id=t`$U'+(\xi-H)U=-(d-1)H^3$, $U'=FU-(d-1)H(U-B)$.`;
 put('odeProof',t`The region $0<H<A,\ \xi>dA$ is invariant forward, with $0<\xi'<1/2$. At a zero of $H'$ one has $H''=-\xi'H<0$, so $H'<0$ persists. Thus $\xi\to\infty$, $H\to0$ and $F'<0$. Differentiate the ODE to obtain ${id} The first identity preserves $U<0$, and $U-B=-H'>0$. Since $B'>0$, at a zero of $U'$ the second identity gives $U''=F'U+(d-1)(HB'-H'(U-B))>0$. As $U'>0$ near the cusp, it remains positive.`,
 t`区域 $0<H<A,\ \xi>dA$ 正向不变且 $0<\xi'<1/2$。在 $H'=0$ 时 $H''=-\xi'H<0$，故 $H'<0$ 保持。于是 $\xi\to\infty$，$H\to0$ 且 $F'<0$。方程求导得 ${id} 第一式保持 $U<0$，又 $U-B=-H'>0$。因 $B'>0$，当 $U'=0$ 时由第二式得 $U''=F'U+(d-1)(HB'-H'(U-B))>0$。尖点附近 $U'>0$，故全程为正。`,[],['Monotonicity along the unstable branch','不稳定支的单调性']);
 const left=t`$\beta=(\sqrt{d^2A^2+4}-dA)/2,\ y=C e^{\beta s}$, $C>0$. $H=A-y+O(y^2)$, $U=-A^2+(2A+\beta)y+O(y^2)$, $B=-A^2+2Ay+O(y^2)$, $a\sim c_-e^{As}$.`;
 put('odeTip',left+' Linearize on the unstable curve at the saddle.',left+' 从鞍点处不稳定曲线的线性化得到。',[],eq(t`$a\sim c_-e^{As}$`));
 const far=t`$x=2\xi\sim s,\ x'=1-2dH^2$. $H=x^{-1}+2x^{-3}+(12-4d)x^{-5}+O(x^{-7})$, $a=cx(1+O(x^{-2}))$. $U=-2(d-1)x^{-4}+O(x^{-6})$, $B=-x^{-2}-4x^{-4}+O(x^{-6})$.`;
 put('odeEnd',far+t` In $H'+xH/2=1/2$ a residual $O(x^{-j})$ gives an error $O(x^{-j-1})$ by comparison with $\pm Cx^{-j-1}$. Substitute the successive partial sums, starting with $1/x$. Recover $H'$ from the equation and integrate $H/x'$ in x.`,
 far+t` 在 $H'+xH/2=1/2$ 中，用 $\pm Cx^{-j-1}$ 比较可知残差 $O(x^{-j})$ 对应误差 $O(x^{-j-1})$。从 $1/x$ 起逐次代入部分和。由方程恢复 $H'$，再将 $H/x'$ 对 x 积分。`,[],eq(t`$s^4U\to-2(d-1),\quad s^2B\to-1$`));
});

add('cao-wide-kahler',put=>{
 put('odeSource',t`Feldman, Ilmanen and Knopf attribute the rotational expander on complex space for every $p>0$ to Cao. Here we select $p>1$.`,t`Feldman、Ilmanen 与 Knopf 将复欧氏空间上所有 $p>0$ 的旋转膨胀子归于 Cao。这里专取 $p>1$。`,[1],eq('Cao · FIK Theorem 1.3'));
 const sys=t`$\ell=m-1,\ x=u'/2,\ Y=dx/d\log|z|^2,\ dx/ds=\sqrt Y,\ f=-x/p,\ D=1/p-1<0,\ T=x/p$. $Y'+(\ell/x+1/p)Y=m+x$. $Y/x=p+(1-p)m\int_0^1(1-z)^\ell e^{-Tz}dz$. $A=-Y''/2,\ B=-(Y/x)'/2,\ C=(x-Y)/x^2$.`;
 put('odeSystem',sys+' Here s is geodesic distance and primes on Y are x derivatives. The unit Hopf sphere has horizontal base of holomorphic curvature four.',sys+' 这里 s 为测地距离，Y 的撇号对 x 求导。单位 Hopf 球面的水平底全纯曲率为四。',[],eq(t`$Y'+(\ell/x+1/p)Y=m+x$`));
 const ric=t`$\rho_0=A+\ell B=(Y'/p-1)/2,\quad \rho_H=B+mC/2=(Y/(px)-1)/2,\quad R=2\rho_0+2\ell\rho_H$.`;
 put('odeRicci',ric+' The real multiplicities are 2 and 2ℓ.',ric+' 实重数依次为 2 与 2ℓ。',[],eq(t`$D/2\le\rho_i<0$`));
 const op=t`$0^{[m\ell]},B^{[2\ell]},(C/2)^{[\ell^2-1]},L_-,L_+$. $L_-\le L_+$ are eigenvalues of $M=\begin{pmatrix}A&\sqrt\ell B\\\sqrt\ell B&mC/2\end{pmatrix}$.`;
 put('odeOperator',op+' The real two-form decomposition is the same as for the narrow cone, including the anti-invariant kernel.',op.replace('are eigenvalues of','是下列矩阵的特征值')+' 实二形式分解与小锥角分支相同，核为反不变二形式。',[],eq(t`$\mathcal R\le0$`));
 const g=t`$M=\frac{mD}{2}\int_0^1(1-z)^{m-2}e^{-Tz}vv^T dz,\quad v=(\sqrt\ell z,1-z)^T$.`;
 put('odeProof',t`Integration by parts in the solution of the ODE gives ${g} The vectors span the plane, so $M<0$ and $M_T>0$. All matrix entries increase to zero, hence both Ricci values and every nonconstant operator eigenvalue increase strictly. Use beta integrals at the origin.`,
 t`对方程解分部积分得到 ${g} 这些向量张成平面，故 $M<0$ 且 $M_T>0$。各矩阵元均增至零，从而两个 Ricci 特征值和全部非常值算子特征值严格递增，原点值由 Beta 积分得到。`,[],['Negative matrix integral','负定矩阵积分']);
 put('odePlanes',t`A simple real unit two-form has nonzero invariant projection. Thus $K<0$. Since the full operator increases in the fixed adapted decomposition, every sectional value is at least the smallest one at the origin, $D/(m+1)$ on a complex line.`,
 t`实单位简单二形式的不变投影非零，故 $K<0$。在固定适配分解下整个算子递增，故所有截面曲率不小于原点最小值 $D/(m+1)$，该值由复直线达到。`,[],eq(t`$K(M)=[D/(m+1),0)$`));
 const ran=t`$L_-,\rho_i\in[D/2,0)$, $B,L_+,C/2\in[D/(2(m+1)),0)$, $R\in[mD,0)$.`;
 put('odeRange',ran+' Ignore zero multiplicities.',ran+' 忽略重数为零的项。',[],eq(t`$R(M)=[mD,0)$`));
 const tip=t`$x=s^2/4+O(s^4)$, $(A,2B,C)=\frac{D}{m+1}[(1,1,1)-T(3,2,1)/(m+2)+O(T^2)]$.`;
 put('odeTip',tip,tip,[],eq(t`$A(0)=2B(0)=C(0)=D/(m+1)$`));
 const end=t`$A\sim Dm\ell/T^3,\ B\sim Dm/(2T^2),\ C\sim D/T$. $L_-\sim Dm/(2T),\ L_+\sim Dm\ell/(2T^3)$. $\rho_0\sim Dm\ell/(2T^2),\ \rho_H\sim Dm/(2T),\ R\sim Dm\ell/T$.`;
 put('odeEnd',end+t` Integrate monomials against $e^{-Tz}$ and divide $\det M$ by $L_-$ to recover the smaller magnitude. Relative errors are $O(T^{-1})$.`,end+t` 将各单项式乘 $e^{-Tz}$ 积分，以 $\det M$ 除以 $L_-$ 求绝对值较小的特征值。相对余项为 $O(T^{-1})$。`,[],eq(t`$R\sim Dm\ell/T$`));
});

add('ak-diagonal-quotient ak-bundle-twist ivey-diagonal-quotient ivey-bundle-twist bohm-ricci-flat bohm-negative',(put,ref,slug,r)=>{
 const bo=slug.startsWith('bohm'),ak=slug.startsWith('ak'),twist=slug.endsWith('twist'),rf=slug==='bohm-ricci-flat';
 if(!ak)r.signs.precision='exact';
 Object.assign(r.signs,{sectional:'mixed',operator:'mixed',pic:'fails',pic1:'fails',pic2:'fails'});
 const signReason=ak?['On the conical end','在锥端']:['Near the singular orbit','在奇异轨道附近'];
 put('odeProof',t`The second factor has positive Ricci curvature intrinsically, hence a positive sectional value at the core. `+signReason[0]+t` $W_{12}<0$. An orthonormal frame with two vectors in each of the first two factors gives isotropic curvature $4W_{12}<0$, since the four-index cross term vanishes.`,
 t`第二因子的内蕴 Ricci 曲率为正，故在奇异轨道上存在截面曲率为正的平面。`+signReason[1]+t` $W_{12}<0$。在前两个因子中各取两个单位正交向量，四指标交叉项为零，迷向曲率为 $4W_{12}<0$。`,[],['Both signs occur. Weak PIC fails.','正负兼有，弱 PIC 不成立']);
 const p=bo?['Böhm constructs these noncompact Einstein metrics. The orbit factors have positive Einstein constants.','Böhm 构造这些非紧 Einstein 度量，轨道因子的 Einstein 常数为正。']:['Gomes and Marrocos give the free quotient and the scalar formula. Use the same radial profiles as on the covering space.','Gomes 与 Marrocos 给出自由商及标量曲率公式。径向剖面沿用覆盖空间上的解。'];
 put('odeSource',...p,bo?[1]:[1,2],eq(bo?'Böhm · Theorem A':'Gomes–Marrocos · Examples 1–3'));
 const extra=bo?(rf?t`$f'=0,\lambda=0$`:t`$f'=0,\lambda=-1/2$`):t`$(d_1,d_2)=(k,m),\ (a_1,a_2)=(a,b)$.`+(twist?(ak?t` $d_3=q,\ a_3=\sqrt{2(q-1)}$`:t` $d_3=1,\ a_3=1$`):'');
 const sys=t`$H_i=a_i'/a_i,\ \xi=\sum d_iH_i-f',\ H_i'=\mu_i/a_i^2-\lambda-\xi H_i,\ \xi'=-\lambda-\sum d_iH_i^2$.`;
 put('odeSystem',extra+' '+sys+t` Here $d_i,\mu_i$ are dimensions and Einstein constants before warping. Unit sphere factors have $\mu_i=d_i-1$.`,extra+' '+sys+t` 这里 $d_i,\mu_i$ 为翘曲前的维数与 Einstein 常数，单位球面取 $\mu_i=d_i-1$。`,[],eq(extra));
 const ric=t`$U_i=-H_i'-H_i^2$, $\rho_s=\sum d_iU_i,\ \rho_i=\lambda-f'H_i,\ R=\rho_s+\sum d_i\rho_i$.`;
 put('odeRicci',ric+' Each factor contributes its dimension in the trace.',ric+' 各因子特征值重数即其维数。',[],eq(bo?t`$\mathrm{Ric}=\lambda g$`:t`$\rho_i=\lambda-f'H_i$`));
 const spec=t`$U_i^{[d_i]},\quad V_{i,\theta}=\theta/a_i^2-H_i^2,\quad W_{ij}^{[d_id_j]}=-H_iH_j\ (i<j)$.`;
 put('odeOperator',spec+t` Take the internal curvature operator spectrum $\theta$ with multiplicities, omitting the line factor. A unit sphere gives $\theta=1$ on every two-form.`,spec+t` 因子内部取曲率算子谱 $\theta$ 及其重数，一维因子无内部项。单位球面的 $\theta$ 恒为一。`,[],eq(t`$U_i,\ V_{i,\theta},\ W_{ij}$`));
 put('odePlanes',t`Take the smallest and largest listed values, replacing $\theta$ by the intrinsic sectional extrema. Each endpoint is realized, since simple two-forms project to simple forms or zero in a factor. Any added product factor supplies zero mixed planes.`,t`用内蕴截面极值替换 $\theta$ 后，取上列各数的最大和最小即精确端点。简单二形式在各因子上的投影仍简单或为零，且端点均可达到。若有额外直积因子则提供零曲率混合平面。`,[],['Exact interval at a point','逐点精确区间']);
 const range=bo?(rf?t`$R=0$`:t`$R=-n/2$`):ak?(twist?t`$R\in(q/2,q/2+R_{\max}^{\rm AK}]$`:t`$R\in(0,R_{\max}^{\rm AK}]$`):t`$0<R\le1$`;
 put('odeRange',range+(bo?' on the entire manifold. Other extrema require the initial radii and intrinsic curvatures.':' by local isometry. The profile extrema are inherited from the cover. A constant factor adds its own spectrum and zero mixed curvatures.'),range+(bo?' 在整个流形上成立。其他极值依赖初始半径与底因子曲率。':' 由局部等距得到。剖面极值与覆盖一致，常半径因子再贡献自身曲率谱及零混合块。'),[],eq(range));
 const tip=t`$b_j=a_j(0)>0,\ \sigma_j=(\mu_j/b_j^2-\lambda)/(k+1)$ $(j>1)$. $\kappa=(\lambda-f''(0)+\sum_{j>1}d_j\sigma_j)/k$. $a_1=s-\kappa s^3/6+O(s^5)$, $a_j=b_j(1+\sigma_js^2/2+O(s^4))$. $U_1,V_{1,1}=\kappa+O(s^2)$, $U_j,W_{1j}=-\sigma_j+O(s^2)$.`;
 put('odeTip',tip,tip,[],eq(t`$U_j(0)=-\sigma_j$`));
 const e=bo?(rf?[t`All blocks are $O(s^{-2})$. The initial positive $H_i$ stay positive by the equations. Then $\xi'\le-\xi^2/(n-1)$ gives $H_i=O(s^{-1})$. Integrating $H_i'+\xi H_i=\mu_i/a_i^2$ on $[s/2,s]$ yields $H_i(s)\ge c_i s/a_i(s)^2$, so $a_i^{-2}=O(s^{-2})$.`,
 t`各块均为 $O(s^{-2})$。起初为正的 $H_i$ 由方程保持正。故 $\xi'\le-\xi^2/(n-1)$ 给出 $H_i=O(s^{-1})$。在 $[s/2,s]$ 上积分 $H_i'+\xi H_i=\mu_i/a_i^2$ 得 $H_i(s)\ge c_i s/a_i(s)^2$，故 $a_i^{-2}=O(s^{-2})$。`]:
 [t`All eigenvalues approach $-1/(2(n-1))$. The initial positive $H_i$ stay positive, and $\xi'\le1/2-\xi^2/(n-1)$ bounds $\xi$ on the end. Thus $H_i'+\xi H_i\ge1/2$ bounds each speed ratio away from zero eventually and every radius diverges. Now $\xi'=\sum d_i\mu_i/a_i^2+(n-1)/2-\xi^2$ gives $\xi\to\sqrt{(n-1)/2}$ and $H_i\to1/\sqrt{2(n-1)}$.`,
 t`算子各特征值均趋于 $-1/(2(n-1))$。起初为正的 $H_i$ 保持正，由 $\xi'\le1/2-\xi^2/(n-1)$ 知末端 $\xi$ 有界。故 $H_i'+\xi H_i\ge1/2$ 推出末端各 $H_i$ 有一致正下界，各半径趋于无穷。由 $\xi'=\sum d_i\mu_i/a_i^2+(n-1)/2-\xi^2$ 得 $\xi\to\sqrt{(n-1)/2}$、$H_i\to1/\sqrt{2(n-1)}$。`]):
 ak?[t`On the varying factors $a_i/s\to c_i$, $s^2V_{i,1}\to c_i^{-2}-1$, $s^2W_{12}\to-1$, $s^2U_i\to0$ by smooth cone asymptotics. A fixed sphere retains curvature $1/(2(q-1))$ throughout.`,
 t`对变化因子，由光滑锥渐近有 $a_i/s\to c_i$、$s^2V_{i,1}\to c_i^{-2}-1$、$s^2W_{12}\to-1$、$s^2U_i\to0$。若有固定球面，其曲率恒为 $1/(2(q-1))$。`]:
 [t`On the two variable factors $a_i^2\sim2\mu_i s$, $H_i\sim1/(2s)$, $U_i\sim1/(4s^2)$, $s V_{i,1}\to1/(2\mu_i)$ and $s^2W_{12}\to-1/4$. A flat line contributes only zero blocks.`,
 t`两个变化因子满足 $a_i^2\sim2\mu_i s$、$H_i\sim1/(2s)$、$U_i\sim1/(4s^2)$、$s V_{i,1}\to1/(2\mu_i)$、$s^2W_{12}\to-1/4$。若有平直线因子仅贡献零块。`];
 put('odeEnd',...e,[],bo?(rf?eq(t`$|\mathrm{Rm}|=O(s^{-2})$`):eq(t`$K\to-1/(2(n-1))$`)):['Asymptotics on the covering metric','覆盖度量的渐近']);
});

add('toral-ads',put=>{
 put('odeSource','Anderson gives the toral black hole metric and all sectional components in (2.6)–(2.8). We change the Einstein scale.','Anderson 在式 (2.6)–(2.8) 给出环面黑洞度量及截面曲率分量。下文换算 Einstein 尺度。',[1],eq('Anderson · (2.6)–(2.8)'));
 const sys=t`$dr/ds=\sqrt V$, $z=(n-1)s/(2L)$, $w=(r_0/r)^{n-1}=\operatorname{sech}^2z$.`;
 put('odeSystem',sys+' Use distance s from the core torus.',sys+' 取 s 为到中心环面的距离。',[],eq(t`$w=\operatorname{sech}^2z$`));
 const op=t`$A=-V''/2=(-1+(n-2)(n-3)w/2)/L^2$, $B=-V'/(2r)=(-1-(n-3)w/2)/L^2$, $C=-V/r^2=(-1+w)/L^2$.`;
 put('odeOperator',op+t` Primes refer to r. The radial-circle, mixed and torus blocks have multiplicities $1,\ 2(n-2),\ \binom{n-2}2$.`,op+t` 撇号对 r 求导。径向与圆周块、混合块、环面块的重数分别为 $1,\ 2(n-2),\ \binom{n-2}2$。`,[],eq(t`$B\le C\le A$`));
 const rc=t`$A+(n-2)B=2B+(n-3)C=-1/2,\quad R=-n/2$.`;
 put('odeRicci',rc,rc,[],eq(t`$\mathrm{Ric}=-g/2$`));
 put('odePlanes',t`The coordinate wedges diagonalize the operator, so $K$ fills $[B,A]$. In dimension four $K\le0$. In larger dimensions $A>0$ precisely when $(n-2)(n-3)w>2$.`,t`坐标二向量给出对角化，故 $K$ 遍历 $[B,A]$。四维时 $K\le0$，更高维时 $A>0$ 等价于 $(n-2)(n-3)w>2$。`,[],eq(t`$K(M)=[-1/4,(n-4)/4]$`));
 const range=t`$A\in(-1/L^2,(n-4)/4]$, $B\in[-1/4,-1/L^2)$, $C\in(-1/L^2,0]$.`;
 put('odeRange',range+t` Both sectional endpoints occur on the torus since $0<w\le1$.`,range+t` 由 $0<w\le1$ 知截面极值均在中心环面实现。`,[],eq(t`$\min K=-1/4,\ \max K=(n-4)/4$`));
 const tip=t`$w=1-z^2+2z^4/3+O(z^6)$`,end=t`$w=4e^{-2z}-8e^{-4z}+O(e^{-6z})$`;
 put('odeTip',tip,tip);put('odeEnd',end,end);
});
add('akbar-woolgar',put=>{
 put('odeSource',t`Akbar and Woolgar give the complete metric and the sign change in the $(s,t)$-plane. We double their metric and use $s=\sqrt2\,r$, with the sectional normalization $K_h=-1$ in (3.3).`,t`Akbar 与 Woolgar 给出完备度量与 $(s,t)$ 平面的曲率变号。此处将其度量乘二，令 $s=\sqrt2\,r$，按式 (3.3) 取截面曲率 $K_h=-1$。`,[1],eq('Akbar–Woolgar · §3.2.2'));
 const sys=t`$q'=-q(1-q),\ u=a'/a=q/\sqrt2,\ v=b'/b=(1-q)/2$. $\mathcal L_Xg/2=\operatorname{diag}(u',u^2-1/2,uv,uv)$.`;
 put('odeSystem',sys,sys,[],eq(t`$q'=-q(1-q)$`));
 const op=t`$A=-u'-u^2=q(1-q)/\sqrt2-q^2/2$, $B=-v'-v^2=-(1-q^2)/4$, $C=-uv$, $D=-b^{-2}-v^2=-(1+q^2)/4$.`;
 put('odeOperator',op+t` The blocks are $st,s\Sigma,t\Sigma,\Lambda^2\Sigma$, with respective multiplicities $1,2,2,1$.`,op+t` 四块依次为 $st,s\Sigma,t\Sigma,\Lambda^2\Sigma$，重数为 $1,2,2,1$。`,[],eq(t`$A,B,B,C,C,D$`));
 const rc=t`$\rho_s=A+2B=-1/2+2uv$, $\rho_t=A+2C=-q^2/2$, $\rho_\Sigma=B+C+D=-1/2-uv$, $R=-(3+q^2)/2$.`;
 put('odeRicci',rc,rc,[],eq(t`$R=-(3+q^2)/2$`));
 const ranges=t`$\rho_s\in(-1/2,-1/2+1/(4\sqrt2)]$, $\rho_t\in(-1/2,0)$, $\rho_\Sigma\in[-1/2-1/(8\sqrt2),-1/2)$, $R\in(-2,-3/2)$. $A\in(-1/2,(\sqrt2-1)/4]$, $B\in(-1/4,0)$, $C\in[-1/(8\sqrt2),0)$, $D\in(-1/2,-1/4)$.`;
 put('odeRange',ranges,ranges,[],eq(t`$-2<R<-3/2$`));
 put('odePlanes',t`The adapted coordinate planes realize all four eigenvalues. At each point $D$ is least and $\max(A,C)$ is greatest. Only $A$ changes sign, with $A>0$ for $s>-(\log 2)/2$. Its maximum occurs at $q=1/(2+\sqrt2)$.`,t`适配坐标平面实现全部四个算子特征值。逐点最小值是 $D$，最大值是 $\max(A,C)$。仅 $A$ 变号，当且仅当 $s>-(\log 2)/2$ 时为正，在 $q=1/(2+\sqrt2)$ 取最大值。`,[],eq(t`$K(M)=(-1/2,(\sqrt2-1)/4]$`));
 put('odeProof',t`Adding the Lie derivative above to the Ricci diagonal gives $-I/2$. A gradient potential would obey $\nabla R=2\mathrm{Ric}^\sharp\nabla f$. Since $\mathrm{Ric}<0$ and $R'>0$, it would be radial with $f'<0$. But the surface block requires $vf'=uv>0$.`,t`将上列 Lie 导数的一半与 Ricci 对角项相加即 $-I/2$。若有梯度势，必有 $\nabla R=2\mathrm{Ric}^\sharp\nabla f$。因 $\mathrm{Ric}<0$ 且 $R'>0$，势只依赖于 $s$ 且 $f'<0$。但曲面块要求 $vf'=uv>0$，矛盾。`,[],['No gradient potential exists','不存在梯度势函数']);
 const end=t`$s\to-\infty$: $q=1-e^s+O(e^{2s})$, $(A,B,C,D)\to(-1/2,0,0,-1/2)$, $R=-2+e^s+O(e^{2s})$. $s\to+\infty$: $q=e^{-s}+O(e^{-2s})$, $(A,B,C,D)\to(0,-1/4,0,-1/4)$, $R=-3/2-e^{-2s}/2+O(e^{-3s})$.`;
 put('odeEnd',end,end,[],eq(t`$R(-\infty)=-2,\quad R(+\infty)=-3/2$`));
});
})();

