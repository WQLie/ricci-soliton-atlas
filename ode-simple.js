/* Polar ODEs, product reductions and their local quotients.
   Bracketed superscripts denote multiplicities. */
(()=>{
const t=String.raw,eq=x=>[x,x],add=window.AtlasODE.add;
function rows(put){
 return (field,short,en,zh,refs=[])=>put('ode'+field,en,zh||en,refs,typeof short==='string'?eq(short):short);
}
add('bohm',(put,ref,slug,r)=>{
 const row=rows(put);
 const br=ref('S. Brendle · Einstein manifolds with nonnegative isotropic curvature are locally symmetric · Theorem 1','https://arxiv.org/pdf/0812.0335#page=1');
 row('Source','Böhm · Brendle','Böhm’s compact inhomogeneous metrics have two round factors along the principal orbits. Brendle proves local symmetry for compact Einstein metrics with nonnegative isotropic curvature.','Böhm 的紧致非齐性度量在主轨道上有两个圆球面因子。Brendle 证明紧致 Einstein 度量若有非负迷向曲率则局部对称。',[1,br]);
 const sys=t`$n=p+q+1,\ \lambda=1/2,\ H=a'/a,\ J=b'/b,\ T=pH+qJ$. $H'=(p-1)/a^2-\lambda-TH,\ J'=(q-1)/b^2-\lambda-TJ,\ T'=-\lambda-pH^2-qJ^2$.`;
 row('System',t`$T=pH+qJ,\ T'<0$`,sys,sys);
 const eig=t`$U=-a''/a,\ V=-b''/b,\ A=a^{-2}-H^2,\ B=b^{-2}-J^2,\ W=-HJ$.`;
 row('Operator',t`$U,V,A,B,W$`,eig+t` In the coordinate two-form blocks these are all eigenvalues, of respective multiplicities $p,q,\binom p2,\binom q2,pq$. Thus $|\mathrm{Rm}|^2=4\left(pU^2+qV^2+\binom p2 A^2+\binom q2 B^2+pqW^2\right)$.`,
 eig+t` 在适配二形式分块中，这就是全部特征值，重数分别为 $p,q,\binom p2,\binom q2,pq$。故 $|\mathrm{Rm}|^2=4\left(pU^2+qV^2+\binom p2 A^2+\binom q2 B^2+pqW^2\right)$。`);
 row('Ricci',t`$R=n/2$`,t`$pU+qV=U+(p-1)A+qW=V+(q-1)B+pW=1/2$. $R=n/2,\ |\mathrm{Ric}|^2=n/4$.`);
 row('Planes',['Both signs occur','正负并存'],t`At any radius the exact sectional interval is the convex hull of the five values. All are realized by adapted planes. If all were nonnegative globally, the curvature operator and hence isotropic curvature would be nonnegative. Brendle’s theorem would make this simply connected compact metric symmetric, contradicting inhomogeneity. Some sectional and isotropic curvature is negative. Positive sectional values follow from the Ricci trace.`,
 t`逐点截面曲率区间是上述五个数的凸包，五者均由适配平面实现。若处处非负，则曲率算子及迷向曲率也非负。由 Brendle 定理，该单连通紧致度量必为对称度量，与非齐性矛盾。因此存在负截面及负迷向曲率。正截面曲率由 Ricci 迹保证。`);
 Object.assign(r.signs,{sectional:'mixed',operator:'mixed',pic:'fails',pic1:'fails',pic2:'fails'});
 const tip=t`$\sigma=((q-1)/b_0^2-\lambda)/(p+1),\ \kappa=(\lambda+q\sigma)/p$. $a=s-\kappa s^3/6+O(s^5),\ b=b_0(1+\sigma s^2/2+O(s^4))$. $(U,V,A,B,W)(0)=(\kappa,-\sigma,\kappa,b_0^{-2},-\sigma)$.`;
 row('Tip',t`$W(0)<0\iff b_0^2<2(q-1)$`,t`At the collapse of $S^p$ write $b_0=b(0)$. ${tip} At the other endpoint use inward distance, exchanging the two factors on the sphere topology and retaining the labels on the product topology.`,
 t`在 $S^p$ 塌缩端取 $b_0=b(0)$。${tip} 另一端改用向内距离。球面拓扑时交换两个因子，乘积拓扑时保持原标号。`);
 const rates=t`$A'=2H(U-A),\ B'=2J(V-B),\ W'=J(U+H^2)+H(V+J^2)$. $U'=-(p-1)A'-qW',\ V'=-(q-1)B'-pW'$.`;
 row('Range',['Closed interval for each profile','每条剖面对应闭区间'],rates+' For each branch compare its values at the two ends and all interior roots of its derivative. The smallest and largest values over the five branches are the sharp global sectional endpoints. They depend on the chosen shooting solution.',rates+' 各分支比较两端及全部内点驻值。五个分支中的最小、最大值就是全局截面曲率区间的两端，取决于选定的打靶解。');
 row('Proof',t`$pU+qV=\lambda$`,'The Gauss formula gives the sphere and cross terms. Radial Jacobi fields give the other two blocks. At a collapse the radial Einstein equation fixes the cubic coefficient after the surviving tangential equation determines the quadratic coefficient.','Gauss 公式给出球面内和交叉项，径向 Jacobi 场给出另两块。在塌缩端，先由保留方向的 Einstein 方程确定二次项，再由径向方程确定三次项。');
});
add('gaussian-shrinker gaussian-expander steady-euclidean sphere spherical-space-form real-hyperbolic-expander',(put,ref,s)=>{
 const models=['Classical space forms and Euclidean solitons','经典空间形式与欧氏孤立子'];
 put('odeSource','We use the standard constant-curvature model. The reference gives context for the model or its soliton structure.','采用标准常曲率模型。所引文献提供模型或相应孤立子结构的背景。',[1],models);
 const row=rows(put),pos=s==='sphere'||s==='spherical-space-form',neg=s==='real-hyperbolic-expander',flat=!pos&&!neg;
 const k=pos?'1/[2(n-1)]':neg?'-1/[2(n-1)]':'0';
 const a=pos?t`L\sin(s/L)`:neg?t`L\sinh(s/L)`:'s';
 const dr=s==='steady-euclidean'?t`$f(su)=b+s\langle v,u\rangle,\ |u|=1,\ \nabla^2 f=0$`:flat?t`$f=${s==='gaussian-expander'?'-':''}s^2/4$`:t`$f'=0$`;
 const sys=t`$K=${k},\ a=${a}${flat?'':',\\ L=\\sqrt{2(n-1)}'}$. $a''+Ka=0,\ a(0)=0,\ a'(0)=1$. ${dr}.`;
 row('System',t`$a=${a}$`,'In geodesic polar coordinates on the universal cover, '+sys,'在万有覆盖的测地极坐标中，'+sys);
 row('Ricci',t`$R=n(n-1)K$`,t`$\mathrm{Ric}=(n-1)Kg,\ R=n(n-1)K,\ |\mathrm{Ric}|^2=n(n-1)^2 K^2$.`);
 row('Operator',t`$\mathcal R=KI$`,t`$\mathcal R=K I_{\binom n2},\ |\mathrm{Rm}|^2=2n(n-1)K^2$.`);
 row('Planes',t`$K=${k}$`,t`Radial and tangential values, when defined, are $-a''/a=(1-(a')^2)/a^2=K$.`,t`径向及球面切向截面存在时均满足 $-a''/a=(1-(a')^2)/a^2=K$。`);
 row('Range',t`$R\equiv ${flat?'0':neg?'-n/2':'n/2'}$`,'All curvature values are constant.'+(flat?' In dimension one there are no two-planes or curvature-operator eigenvalues.':''),'曲率各值均为常数。'+(flat?'一维时没有二平面，曲率算子谱为空。':''));
 row('Tip',t`$a=s+O(s^3)$`,t`$a=s-Ks^3/6+K^2s^5/120+O(s^7)$.`);
 if(!pos)row('End',['Constant curvature','常曲率'],neg?t`$a=(L/2)e^{s/L}(1-e^{-2s/L})$ on the cover. The quotient need not have a polar end.`:t`$a=s,\ |\mathrm{Rm}|\equiv0$`,neg?t`在覆盖上 $a=(L/2)e^{s/L}(1-e^{-2s/L})$。商空间的末端未必有全局极坐标。`:t`$a=s,\ |\mathrm{Rm}|\equiv0$`);
 row('Proof',t`$(a')^2+Ka^2=1$`,'The first integral and the Jacobi equation give the same constant on both plane types. The curvature tensor descends through local isometries.','第一积分与 Jacobi 方程在两类平面上给出同一常数。曲率张量通过局部等距映射下降。');
});

add('round-cylinder general-cylinder twisted-cylinder negative-einstein-gaussian',(put,ref,s)=>{
 const n=ref('Petersen & Wylie · Rigidity of gradient Ricci solitons · Definition 1','https://arxiv.org/pdf/0710.3174');
 put('odeSource','Use the rigid product or its flat bundle quotient in the sense of Petersen and Wylie.','采用 Petersen 与 Wylie 意义下的刚性乘积或其平坦丛商。',[n],eq('Petersen–Wylie'));
 const row=rows(put),round=s==='round-cylinder',neg=s==='negative-einstein-gaussian';
 const sys=t`$\lambda=${neg?'-':''}1/2,\ n=p+q,\ \mathrm{Ric}_N=\lambda g_N$. $g=g_N+ds^2+s^2g_{S^{q-1}},\ f'=\lambda s,\ f''=\lambda$.`;
 row('System',t`$f'=\lambda s$`,'On the cover '+sys+(round?t` Here $p=k,\ q=n-k$.`:'')+t` For $q=1$ omit the sphere and use a signed coordinate.`,'在覆盖上 '+sys+(round?t` 此处 $p=k,\ q=n-k$。`:'')+t` 当 $q=1$ 时略去球面，改用有向坐标。`);
 row('Ricci',t`$R=p\lambda$`,t`$\mathrm{spec}(\mathrm{Ric}^{\sharp})=\{\lambda^{[p]},0^{[q]}\},\ R=p\lambda,\ |\mathrm{Ric}|^2=p/4$.`);
 const op=t`$\mathcal R=\mathcal R_N\oplus0_{pq+\binom q2},\ |\mathrm{Rm}|^2=|\mathrm{Rm}_N|^2$.`+(round?t` $\mathcal R_N=C I_{\binom p2},\ C=1/[2(p-1)]$.`:'');
 row('Operator',round?t`$C=1/[2(p-1)]$`:t`$\mathcal R_N\oplus0$`,op);
 const planes=t`$K(u,v)=|u_N\wedge v_N|^2K_N(u_N,v_N)$`;
 row('Planes',t`$K_{\rm mixed}=0$`,t`For an orthonormal pair ${planes}, interpreted as zero if the projections are dependent.`,t`正交单位向量对满足 ${planes}，若投影线性相关则取零。`);
 const interval=round?t`$[0,C]$`:t`$[\min(0,\inf K_N),\max(0,\sup K_N)]$`;
 row('Range',interval,t`The closure of the sectional range is ${interval}. An endpoint different from zero is attained exactly when attained on the Einstein factor.`,t`截面曲率值域的闭包为 ${interval}。非零端点能否达到取决于 Einstein 因子能否取到该值。`);
 row('Tip',t`$s=0$`,'The zero section is totally geodesic. The potential has vanishing derivative there.','零截面全测地，势函数在此处微分为零。');
 row('End',t`$\partial_s R=0$`,'All curvature blocks are independent of the Euclidean radius. Along sequences escaping within a noncompact Einstein factor the curvature of that factor must be retained.','曲率各块均与欧氏半径无关。若沿非紧 Einstein 因子逃向无穷远，则需保留该因子自身的曲率变化。');
 row('Proof',t`$\nabla^2 f=\lambda g_{\rm Euc}$`,'The connection splits on the cover. Rotating one vector of an extremal plane toward a Euclidean direction interpolates to zero. The local formulas survive a free isometric quotient.','覆盖上的联络分裂。把极值平面的一个单位向量转向欧氏方向即可连续取至零。自由等距商保留这些局部公式。');
});
add('sphere-product direct-products cigar-calabi-yau opposite-cones-product',(put,ref,s)=>{
 put('odeSource','Start with the factor metrics or product model in the references. The independent factor equations below also apply when there is no cohomogeneity-one action.','使用文献中的因子度量或乘积模型。下列独立的因子方程也适用于没有余齐性一作用的情形。',s==='opposite-cones-product'?[1,2]:[1],['Factor metrics and products','因子度量和乘积']);
 const row=rows(put),cig=s==='cigar-calabi-yau',sph=s==='sphere-product',opp=s==='opposite-cones-product';
 const profile=cig?t`$a=\tanh s,\ a'=1-a^2,\ f'=-2a,\ C=-a''/a=2\operatorname{sech}^2s$.`:
 sph?t`$C_i=1/[2(p_i-1)],\ a_i=\sin(\sqrt{C_i}s_i)/\sqrt{C_i},\ a_i''=-C_i a_i$.`:
 opp?t`$j\in\{c,d\},\ a_j(0)=0,\ a_j'(0)=1,\ f_j'=-a_j/(2j),\ u_j=2K_j=(1/j-1)e^{f_j},\ a_j''=-u_j a_j/2$.`:
 t`$g=\bigoplus_i g_i,\ f=\sum_i f_i,\ \mathrm{Ric}_i+\nabla_i^2 f_i=g_i/2$.`;
 row('System',cig?t`$a=\tanh s$`:opp?t`$a_j''=-u_j a_j/2$`:sph?t`$a_i''=-C_i a_i$`:t`$f=\sum f_i$`,profile+(cig?'':' Factor radii, when present, are independent.'),profile+(cig?'':' 若有多个因子半径，则它们是独立变量。'));
 const ric=cig?t`$\mathrm{spec}(\mathrm{Ric}^{\sharp})=\{C^{[2]},0^{[2m]}\},\ R=2C,\ |\mathrm{Ric}|^2=2C^2$.`:
 sph?t`$\mathrm{Ric}=g/2,\ R=n/2,\ |\mathrm{Ric}|^2=n/4$.`:
 opp?t`$\mathrm{spec}(\mathrm{Ric}^{\sharp})=\{(u_c/2)^{[2]},(u_d/2)^{[2]}\},\ R=u_c+u_d,\ |\mathrm{Ric}|^2=(u_c^2+u_d^2)/2$.`:
 t`$\mathrm{Ric}=\bigoplus\mathrm{Ric}_i,\ R=\sum R_i,\ |\mathrm{Ric}|^2=\sum|\mathrm{Ric}_i|^2$.`;
 row('Ricci',cig?t`$R=4\operatorname{sech}^2s$`:sph?t`$R=n/2$`:opp?t`$R=u_c+u_d$`:t`$R=\sum R_i$`,ric);
 const op=cig?t`$\mathcal R=(C)\oplus\mathcal R_D\oplus 0_{4m},\ |\mathrm{Rm}|^2=4C^2+|\mathrm{Rm}_D|^2$.`:
 sph?t`$\mathcal R=\bigoplus_i C_i I_{\binom{p_i}2}\oplus 0_{\sum_{i<j}p_i p_j},\ |\mathrm{Rm}|^2=\sum_i2p_i(p_i-1)C_i^2$.`:
 opp?t`$\mathcal R=\mathrm{diag}(u_c/2,u_d/2,0,0,0,0),\ |\mathrm{Rm}|^2=u_c^2+u_d^2$.`:
 t`$\mathcal R=\bigoplus_i\mathcal R_i\oplus0_{\sum_{i<j}n_i n_j},\ |\mathrm{Rm}|^2=\sum_i|\mathrm{Rm}_i|^2$.`;
 row('Operator',t`$\mathcal R_{\rm mixed}=0$`,op);
 const planes=t`$K(u,v)=\sum_i |u_i\wedge v_i|^2 K_i(u_i,v_i)$`;
 row('Planes',t`$K_{\rm mixed}=0$`,t`For an orthonormal pair, ${planes}. Omit dependent projected pairs. Thus include zero and all factor values when taking the minimum and maximum.`,t`对正交单位向量对有 ${planes}。投影线性相关的项省略。取极值时需一起比较零和全部因子截面值。`);
 const range=cig?t`$R\in(0,4],\ K\in[\min K_D,\max(2,\max K_D)]$.`:
 sph?t`$K\in[0,\max_i C_i]$.`:
 opp?t`$R\in(1/d-1,1/c-1),\ K\in[(1/d-1)/2,(1/c-1)/2]$.`:
 t`$\inf R=\sum_i\inf R_i,\ \sup R=\sum_i\sup R_i$.`;
 row('Range',range,range+(cig?' The nonflat Ricci-flat factor has sectional values of both signs.':opp?' The scalar endpoints require one tip and the other radius infinite. Both sectional endpoints are attained.':''),range+(cig?' 非平坦 Ricci 平坦因子的截面曲率正负并存。':opp?' 标量曲率两端均要求一个因子在尖点、另一个半径趋于无穷。截面曲率两端均可达到。':''));
 if(cig){
 row('Tip',t`$R(0)=4$`,t`$R=4-4s^2+\frac83s^4+O(s^6)$.`);
 row('End',t`$R\sim16e^{-2s}$`,t`$R=16e^{-2s}-32e^{-4s}+O(e^{-6s})$. $|\mathrm{Rm}|^2-|\mathrm{Rm}_D|^2=256e^{-4s}+O(e^{-6s})$.`);
 }
 if(opp)row('End',t`$\log |u_j|\sim-s_j^2/4$`,t`Since $a_j/s_j\to j$, integrating $f_j'$ gives the quadratic logarithmic rate. If only one radius diverges, the other curvature need not vanish.`,t`由 $a_j/s_j\to j$，积分 $f_j'$ 即得对数二次主项。仅一个半径趋于无穷时，另一个因子曲率未必趋零。`);
 row('Proof',t`$\sum_i|u_i\wedge v_i|^2\le1$`,'The product connection has no cross curvature. Each projected bivector remains simple. The unused squared norm is the weight of the zero block.','乘积联络的交叉曲率为零。每个投影二向量仍是简单二向量，剩余平方范数正是零块的权重。');
});

add('complex-projective quaternionic-projective cayley-plane',(put,ref,s)=>{
 put('odeSource','Start with the canonical metric on the compact rank-one symmetric space. The citation identifies the underlying Einstein model.','采用紧致秩一对称空间的标准度量。引用文献用于指明相应的 Einstein 模型。',[s==='complex-projective'?4:1],['Compact rank-one symmetric spaces','紧致秩一对称空间']);
 const row=rows(put),cp=s==='complex-projective',hp=s==='quaternionic-projective';
 const h=cp?1:hp?3:7;
 const sys=t`$h=${h},\ C=1/[2(n-1+3h)]$. $a''+4Ca=0,\ b''+Cb=0,\ a(0)=b(0)=0,\ a'(0)=b'(0)=1$.`;
 row('System',t`$h=${h},\ C=1/[2(n-1+3h)]$`,sys+t` The Jacobi fields along each unit geodesic split into Hopf directions of dimension $h$ and horizontal directions of dimension $n-1-h$.`,sys+t` 沿单位测地线的法向 Jacobi 场分为 $h$ 维 Hopf 方向及 $n-1-h$ 维水平方向。`);
 row('Ricci',t`$R=n/2$`,t`$\rho=4hC+(n-1-h)C=1/2,\ R=n/2,\ |\mathrm{Ric}|^2=n/4$.`);
 const op=cp?t`$(1/2)^{[1]},(2C)^{[m^2-1]},0^{[m(m-1)]}$`:hp?t`$(4mC)^{[3]},(4C)^{[m(2m+1)]},0^{[\binom{4m}2-3-m(2m+1)]}$`:t`$(1/9)^{[36]},0^{[84]}$`;
 row('Operator',op,'The spectrum with multiplicity is '+op+'.','特征值及重数为 '+op+'。');
 row('Planes',t`$K=C(1+3t)$`,t`For an orthonormal pair $X,Y$ let $t$ be the squared length of the projection of $Y$ to the $4C$ Jacobi eigenspace for $X$. Then $K=C(1+3t)$.`,t`对正交单位向量对 $X,Y$，令 $t$ 为 $Y$ 投影至 $X$ 对应的 $4C$ Jacobi 特征空间的长度平方，则 $K=C(1+3t)$。`);
 row('Range',t`$K\in[C,4C]$`,t`Every $t\in[0,1]$ occurs at each point, giving $[C,4C]$ exactly.`,t`在每一点都能实现任意 $t\in[0,1]$，故值域恰为 $[C,4C]$。`);
 row('Tip',t`$s_*=\pi/(2\sqrt C)$`,t`$a=\sin(2\sqrt C s)/(2\sqrt C),\ b=\sin(\sqrt C s)/\sqrt C$. At the cut locus $s_*=\pi/(2\sqrt C)$ only $a$ vanishes.`,t`$a=\sin(2\sqrt C s)/(2\sqrt C),\ b=\sin(\sqrt C s)/\sqrt C$。在割迹 $s_*=\pi/(2\sqrt C)$ 处只有 $a$ 消失。`);
 const alg=cp?t`$\mathfrak u(m)=\mathbb R\omega\oplus\mathfrak{su}(m)$`:hp?t`$\mathfrak{sp}(1)\oplus\mathfrak{sp}(m)$`:t`$\mathfrak{spin}(9)$`;
 row('Proof',t`$\mathrm{tr}\,\mathcal R=n/4$`,t`For this symmetric space the image of the curvature operator is ${alg}. Each simple summand carries a single eigenvalue. `+(cp?'The Kähler form has eigenvalue $1/2$. ':hp?t`For each quaternionic Kähler form the rank-one term contributes $2C|\omega_I|^2=4mC$ and the identity plus the three quaternionic conjugations sum to zero there. `:'')+t`The trace $n/4$ determines the remaining eigenvalue.`,
 t`该对称空间的曲率算子像为 ${alg}，每个单理想上仅有一个特征值。`+(cp?'Kähler 形式的特征值为 $1/2$。':hp?t`对每个四元数结构的基本二形式，秩一项给出 $2C|\omega_I|^2=4mC$，恒等映射与三个四元数共轭作用之和在此为零。`:'')+t`再由迹 $n/4$ 确定余下特征值。`);
});
add('gomes-marrocos-expander',(put,ref,s,r)=>{
 const row=rows(put);
 row('Source','Gomes–Marrocos · Example 4','The twisted quotient is locally a product of a two-factor warped expander and a hyperbolic plane. The expanding factor has curvature tending to zero.','扭曲商局部为双重翘曲膨胀子与双曲平面的乘积。翘曲因子的曲率趋于零。',[1]);
 const sys=t`$g=ds^2+a^2d\theta^2+b^2g_{S^m(1)}+g_{\mathbb H^2(-1/2)}$. $H=a'/a,\ J=b'/b,\ \xi=H+mJ-f'$. $H'=1/2-\xi H,\ J'=(m-1)/b^2+1/2-\xi J,\ \xi'=1/2-H^2-mJ^2$.`;
 row('System',t`$\xi=H+mJ-f'$`,sys);
 const ric=t`$\rho_s=-1/2-f'',\ \rho_a=-1/2-f'H,\ \rho_b=-1/2-f'J,\ \rho_{\mathbb H}=-1/2$. $R=\rho_s+\rho_a+m\rho_b-1$.`;
 row('Ricci',t`$\rho_{\mathbb H}=-1/2$`,ric);
 const op=t`$U=-a''/a,\ V=-b''/b,\ B=b^{-2}-J^2,\ W=-HJ$. $U^{[1]},V^{[m]},B^{[\binom m2]},W^{[m]},(-1/2)^{[1]},0^{[2(m+2)]}$.`;
 row('Operator',t`$U,V,B,W,-1/2,0$`,op);
 row('Planes',t`$\min K\le-1/2$`,'Each listed eigenvalue has a simple eigenvector. The pointwise sectional interval is exactly their convex hull.','各特征值均有简单二向量作为特征向量，逐点截面曲率值域就是这些数的凸包。');
 const tip=t`$b_0=b(0),\ F=f''(0),\ \sigma=((m-1)/b_0^2+1/2)/2$. $V(0)=W(0)=-\sigma,\ U(0)=-1/2-F+m\sigma,\ B(0)=b_0^{-2}$.`;
 row('Tip',t`$V(0)=W(0)<0$`,tip);
 row('Range',['Both signs occur','正负并存'],t`At the zero section $B>0$ and $V<0$. For scalar extrema compare $R(0)=-(m+4)/2-2F$, the limit $-1$ and all interior values at $\rho_s=0$.`,t`零截面有 $B>0$ 和 $V<0$。标量曲率全局界需比较 $R(0)=-(m+4)/2-2F$、极限 $-1$ 及全部 $\rho_s=0$ 处的内点值。`);
 row('End',t`$R\to-1$`,t`$R\to-1,\ |\mathrm{Ric}|^2\to1/2,\ |\mathrm{Rm}|^2\to1$.`);
 row('Proof',t`$R'=2f'\rho_s$`,'The hyperbolic plane contributes a single curvature eigenvalue and a constant scalar shift. The strictly decreasing potential reduces the interior scalar critical point test to radial Ricci zeros.','双曲平面增加一个曲率特征值并使标量曲率平移一个常数。由势函数的严格递减与凹性，内点标量曲率驻点只需检查径向 Ricci 零点。');
 Object.assign(r.signs,{sectional:'mixed',operator:'mixed'});
});
})();

