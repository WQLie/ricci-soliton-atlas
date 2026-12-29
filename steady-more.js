// Further complete steady models. An entry can specialize a broader construction elsewhere.
(()=>{
'use strict';
const t=String.raw, ax=(id,label,p)=>({label,url:'https://arxiv.org/'+(p?'pdf/':'abs/')+id+(p?'#page='+p:'')});
const papers={
 acyl:ax('2103.12629','J. Schäfer · Asymptotically cylindrical steady Kähler–Ricci solitons · Theorems 1.2, 4.6 and Examples 4.11–4.13',3),
 mom:{label:'J. Schäfer · Existence and uniqueness of S¹-invariant Kähler–Ricci solitons · Theorems 1.1–1.3, 4.1, Lemmas 4.3–4.4 and §5',url:'https://doi.org/10.5802/afst.1726'},
 wink:ax('1710.11108','M. Wink · Complete Ricci solitons via estimates on the soliton potential · Theorems A–C, Propositions 1.3, 2.18 and 2.21',2),
 chi:ax('2411.00581','H. Chi · Non-shrinking Ricci solitons of cohomogeneity one from the quaternionic Hopf fibration · Theorems 1.3–1.4 and Remark 1.6',2),
 line:ax('2412.16907','H. Chi · Infinitely many non-collapsed steady Ricci solitons on complex line bundles · Theorem 1.1 and Remark 1.2',2),
 bdw:ax('1407.2551','A. Betancourt de la Parra, A. S. Dancer & M. Y. Wang · A Hamiltonian approach to the cohomogeneity one Ricci soliton equations · pp. 16–17',16),
 screw:ax('1101.0460','A. Deruelle · Steady gradient Ricci soliton with curvature in L¹ · Corollary 1.2',2),
 cyl:ax('2103.12629','J. Schäfer · Asymptotically cylindrical steady Kähler–Ricci solitons · Example 3.2 and the product construction',13),
 lt:ax('2609.21472','L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · preprint'),
 gh:ax('hep-th/0207196','G. Etesi & T. Hausel · On Yang–Mills instantons over multi-centered gravitational instantons · §2, equations (1)–(2)',3),
 cy:ax('1205.6347','R. J. Conlon & H.-J. Hein · Asymptotically conical Calabi–Yau manifolds, I · Examples 4.4, 4.5 and §§5.4–5.6'),
 g2:ax('1805.02612','L. Foscolo, M. Haskins & J. Nordström · Infinitely many new families of complete cohomogeneity one G₂-manifolds · Theorems C and D, §2'),
 es:ax('2107.02540','H. K. Kunduri & J. Lucietti · Existence and uniqueness of asymptotically flat toric gravitational instantons · equation (1)',1),
 tak:ax('1206.5873','R. Takahashi · An ancient solution of the Ricci flow in dimension 4 converging to the Euclidean Schwarzschild metric · Theorem 3.5 and Lemma 3.6',7),
 spin:ax('math/0311253','X. Dai, X. Wang & G. Wei · On the stability of Riemannian manifolds with parallel spinors · local identity in Lemma 2.4',7),
 dwz:ax('2603.28014','Y. Deng, G. Wang & Y. Zhang · Ancient Ricci flows with nonnegative Ricci curvature · Theorem 1.4',4)
};
function add(num,slug,family,name,space,dim,fits,symmetry,authors,year,cites,summary,metric,formula,fields,opt={}){
 const id='ST'+num,sources=cites.split(' ').map(k=>papers[k]);
 const {kahler=family==='kahler',ric='unlisted',end='other',related=[],keywords='',signs={},mode=kahler?'linear':'unlisted'}=opt;
 if(kahler&&!fields.stability){
  sources.push(papers.lt);
  fields.stability=['Linear stability follows from the Lavoyer–Thompson result for steady gradient Kähler–Ricci solitons.','Lavoyer–Thompson 关于稳态梯度 Kähler–Ricci 孤立子的结果给出线性稳定性。',[sources.length]];
 }
 if(kahler&&!fields.pic)fields.pic=[t`Strict PIC fails. An orthonormal Kähler frame $(e,Je,v,Jv)$ has zero isotropic curvature.`,t`严格 PIC 不成立。Kähler 正交标架 $(e,Je,v,Jv)$ 的迷向曲率为零。`,[]];
 for(const v of Object.values(fields))v[2]??=[1];
 window.ATLAS_DATA.push({id,slug,group:'steady',type:'steady',family,name,space,spaceTex:space,dim,fits,symmetry,authors,year,summary,metric,formula,compact:false,kahler,keywords,related,refs:[]});
 window.ATLAS_FACTS.push({id,ric,end,mode,fields,sources,signs:{scalar:'positive',...signs}});
}
const ray=['Level diameters grow sublinearly. The pointed metric blow-down is a ray.','水平集直径次线性增长，带基点的度量吹降为射线。',[]];
const range=[t`$(0,1]$ after scaling to $R+|\nabla f|^2=1$. A critical point realizes $1$. Positive scalar curvature and decay to zero give the other endpoint.`,t`取尺度 $R+|\nabla f|^2=1$ 后值域为 $(0,1]$。临界点处取到 $1$；标量曲率为正，在无穷远趋于零。`,[]];
const sch='J. Schäfer';
function acyl(n,slug,name,space,dim,fits,summary,metric,formula,model){
 const flat=model==='flat',k3=model==='k3';
 const end=flat?[t`The limiting cylinder is flat. $|\mathrm{Rm}|=O(e^{-\delta s})$ for some $\delta>0$.`,t`极限圆柱平坦，对某个 $\delta>0$ 有 $|\mathrm{Rm}|=O(e^{-\delta s})$。`]:
 [t`The operator approaches the one on $D$, extended by zero in all other blocks, exponentially in cylinder coordinates.`,t`在圆柱坐标下，曲率算子指数趋近于 $D$ 的算子在其他分块补零后的直和。`];
 add(n,slug,'kahler',name,space,dim,fits,'S¹',sch,'2021','acyl',summary,metric,formula,
 {infinity:[t`In cylinder distance $s$ the metric tends exponentially with all derivatives to $ds^2+d\theta^2+g_D$ modulo the cyclic action. Here $g_D$ is Ricci-flat.`,t`以圆柱距离 $s$ 为坐标，度量连同各阶导数指数趋于 $ds^2+d\theta^2+g_D$ 的循环群商，其中 $g_D$ Ricci 平坦。`],
  scalar:[t`The lifted dilation has a zero on the central fibre. Since $R\to0$, the identity $\Delta_f R=-2|\mathrm{Ric}|^2$ and the strong minimum principle give $R>0$ for this nontrivial soliton.`,t`提升的伸缩场在中心纤维有零点。由 $R\to0$、$\Delta_f R=-2|\mathrm{Ric}|^2$ 和强极小值原理，此非平凡孤立子满足 $R>0$。`],
  range,scalarEnd:[t`$R=O(e^{-\delta s})$ for some $\delta>0$.`,t`存在 $\delta>0$ 使 $R=O(e^{-\delta s})$。`],
  ricciEnd:[t`$|\mathrm{Ric}|=O(e^{-\delta s})$ by Ricci-flatness of the limit.`,t`极限 Ricci 平坦，故 $|\mathrm{Ric}|=O(e^{-\delta s})$。`],
  sectionalEnd:flat?[t`All sectional curvatures decay exponentially.`,t`所有截面曲率均指数衰减。`]:[t`Planes in $D$ retain the limiting sectional curvatures of $g_D$. Mixed planes tend to zero.`,t`$D$ 内的平面趋于 $g_D$ 的相应截面曲率，混合截面曲率趋零。`],
  operatorEnd:end,cone:ray,volume:[t`Linear growth, $\operatorname{Vol}B_r\asymp r$.`,t`线性增长，$\operatorname{Vol}B_r\asymp r$。`],
  ...(k3?{sectional:['There are both signs far out on the end. The limiting K3 metric is Ricci-flat and nonflat.','末端存在正负两种截面曲率。极限 K3 度量 Ricci 平坦且非平坦。',[]],
   operator:['Indefinite at some points, by the sectional curvatures in the K3 directions.','由 K3 方向的截面曲率可知，某些点处曲率算子不定。',[]],
   pic:['Even weak PIC fails. The nonflat Ricci-flat K3 factor in the limit has a negative isotropic frame, which persists on the end.','弱 PIC 也不成立。极限中的非平坦 Ricci 平坦 K3 因子有迷向曲率为负的标架，该负性在末端保持。',[]]}:{})},
 {end:'cylinder',related:n===201?['schafer-elliptic','schafer-torus-cube','schafer-k3']:['schafer-acyl'],keywords:'Schafer ACyl crepant cylinder 等变消解',signs:k3?{sectional:'mixed',operator:'mixed',pic:'fails'}:{}});
}
acyl(201,'schafer-acyl',['Schäfer · cylindrical crepant resolutions','Schäfer · 圆柱型商的保典范消解'],t`M\longrightarrow(\mathbb C\times D)/\mathbb Z_k`,'2m, m≥2','4+even',
 [t`Take a compact Kähler $(m-1)$-fold $D$ with a nowhere vanishing volume form $\Omega$. An automorphism $\gamma$ of order $k>1$ multiplies $\Omega$ by $\zeta^{-1}$ for $\zeta=e^{2\pi i/k}$.`,t`设紧致 Kähler 流形 $D$ 的复维为 $m-1$，带无零点的全纯体积形式 $\Omega$。取 $k>1$ 阶自同构 $\gamma$，满足 $\gamma^*\Omega=\zeta^{-1}\Omega$，$\zeta=e^{2\pi i/k}$。`],
 [t`The dilation of $\mathbb C$ must lift holomorphically to the crepant resolution. Theorem 1.2 applies to restrictions of orbifold Kähler classes from the compactification.`,t`要求 $\mathbb C$ 的伸缩作用全纯提升到保典范消解。定理 1.2 适用于紧化上轨形 Kähler 类的限制。`],
 t`(z,w)\mapsto(\zeta z,\gamma w),\qquad Y_\infty=(S^1\times D)/\mathbb Z_k`);
acyl(202,'schafer-elliptic',['Schäfer · elliptic curve quotients','Schäfer · 椭圆曲线商曲面'],t`\widetilde{(\mathbb C\times E)/\mathbb Z_k}`,'4','4',
 [t`Example 4.11 resolves the cyclic quotient for $k=2,3,4,6$. Use a square elliptic curve $E$ for $2,4$ or a hexagonal one for $3,6$.`,t`例 4.11 消解 $k=2,3,4,6$ 的循环商。$k=2,4$ 可取正方形格椭圆曲线 $E$，$k=3,6$ 可取六角格。`],
 [t`The respective singularity lists are $4A_1$, $3A_2$, $A_1+2A_3$ and $A_1+A_2+A_5$. Each Kähler class on the resolution admits a soliton.`,t`按上述顺序，奇点类型分别为 $4A_1$、$3A_2$、$A_1+2A_3$、$A_1+A_2+A_5$。消解上的每个 Kähler 类均有孤立子。`],
 t`\gamma(z,w)=(\zeta z,\zeta^{-1}w),\qquad \zeta=e^{2\pi i/k},\quad D=E`,'flat');
acyl(203,'schafer-torus-cube',['Schäfer · nine exceptional planes','Schäfer · 九个例外射影平面'],t`\widetilde{(\mathbb C\times E^2)/\mathbb Z_3}`,'6','6',
 [t`For the hexagonal elliptic curve $E$, diagonal multiplication by a primitive cube root gives nine isolated points of type $\mathbb C^3/\mathbb Z_3$.`,t`取六角格椭圆曲线 $E$，以三次本原单位根对角相乘得到九个 $\mathbb C^3/\mathbb Z_3$ 型孤立奇点。`],
 [t`Each local resolution has exceptional $\mathbb{CP}^2$ with normal bundle $\mathcal O(-3)$. Example 4.12 gives a soliton in every Kähler class.`,t`每处消解的例外集均为法丛 $\mathcal O(-3)$ 的 $\mathbb{CP}^2$。例 4.12 给出每个 Kähler 类中的孤立子。`],
 t`\gamma(z,w_1,w_2)=e^{2\pi i/3}(z,w_1,w_2),\qquad D=E^2`,'flat');
acyl(204,'schafer-k3',['Schäfer · K3 involution','Schäfer · K3 对合'],t`\widetilde{(\mathbb C\times D)/\mathbb Z_2}`,'6','6',
 [t`Take a K3 surface $D$ with a holomorphic antisymplectic involution $\iota$ having nonempty fixed locus. Example 4.13 gives steady metrics in every Kähler class.`,t`取具有全纯反辛对合 $\iota$ 的 K3 曲面 $D$，要求不动点集非空。例 4.13 在每个 Kähler 类中给出稳态度量。`],
 [t`The singular strata are curves. Resolve transversely by the minimal $A_1$ resolution. The cylindrical model has nonzero full curvature.`,t`奇异层为曲线，在横截方向作 $A_1$ 极小消解。圆柱模型的全曲率张量不恒为零。`],
 t`\gamma(z,w)=(-z,\iota w),\qquad \iota^*\Omega_D=-\Omega_D`,'k3');

function momentum(n,slug,name,space,dim,fits,symmetry,summary,metric,vol){
 add(n,slug,'kahler',name,space,dim,fits,symmetry,sch,'2023','mom',summary,metric,
 t`\phi'+(Q'/Q-\mu)\phi=a,\quad \phi(\tau)=\frac{ae^{\mu\tau}}{Q(\tau)}\int_0^\tau e^{-\mu x}Q(x)\,dx,\quad \mu<0`,
 {ricci:[t`Nonnegative by Theorem 4.1. Tangent directions to the zero section lie in the kernel there. When $-\gamma$ is definite the Ricci tensor is positive off it.`,t`由定理 4.1 得 Ricci 非负，零截面处切向落在核中。若 $-\gamma$ 正定，则零截面外 Ricci 正定。`],
  range,operator:['Uniformly bounded curvature and positive injectivity radius by Lemma 4.4.','引理 4.4 给出曲率一致有界且单射半径有正下界。'],
  scalarEnd:[t`$R=O(s^{-1})$ in distance $s$. Indeed $\phi=-a/\mu+O(1/\tau)$, $\phi'=O(\tau^{-2})$ and $Q'/Q=O(1/\tau)$ in the Ricci trace, with $\tau\asymp s$.`,t`以距离 $s$ 计，$R=O(s^{-1})$。由 $\phi=-a/\mu+O(1/\tau)$、$\phi'=O(\tau^{-2})$、$Q'/Q=O(1/\tau)$ 代入 Ricci 迹公式可得，其中 $\tau\asymp s$。`],
  ricciEnd:[t`$|\mathrm{Ric}|\le R=O(s^{-1})$.`,t`$|\mathrm{Ric}|\le R=O(s^{-1})$。`,[]],
  volume:vol||[t`If $k=\deg Q$, the radial volume density is proportional to $Q(\tau)\,d\tau$ and $\operatorname{Vol}B_s\asymp s^{k+1}$.`,t`设 $k=\deg Q$，径向体积密度正比于 $Q(\tau)\,d\tau$，故 $\operatorname{Vol}B_s\asymp s^{k+1}$。`],
  cone:ray,rigidity:[t`Theorem 1.3 proves uniqueness for fixed vector field and Kähler class with difference in $C^\infty_{-\delta}$ for $\delta>2$.`,t`定理 1.3 在固定向量场、Kähler 类且两形式之差属于 $C^\infty_{-\delta}$，$\delta>2$ 时给出唯一性。`]},
 {ric:'nonnegative',related:n===205?['cao-steady-canonical','schafer-vector']:['schafer-canonical',n===206?'schafer-cotangent':'schafer-vector'],keywords:'Schafer momentum Hwang Singer 动量构造'});
}
momentum(205,'schafer-canonical',['Schäfer · canonical bundles and flags','Schäfer · 典范丛与旗流形'],t`K_B\to B^d`,'2d+2, d≥1','4+even','S¹',
 [t`Theorem 1.1 allows compact Kähler bases with constant nonnegative Ricci eigenvalues $\lambda_j$. This includes arbitrary invariant Kähler classes on flag varieties such as $\mathbb P(T^*\mathbb{CP}^n)$.`,t`定理 1.1 允许 Ricci 特征值 $\lambda_j$ 为非负常数的紧致 Kähler 底。这包括 $\mathbb P(T^*\mathbb{CP}^n)$ 等旗流形上的任意不变 Kähler 类。`],
 [t`Set $a=1$, $\gamma=-\mathrm{Ric}(\omega_B)$ and $Q(\tau)=\prod_j(1+\lambda_j\tau)$. The soliton class is the pullback of $[\omega_B]$.`,t`取 $a=1$、$\gamma=-\mathrm{Ric}(\omega_B)$、$Q(\tau)=\prod_j(1+\lambda_j\tau)$。孤立子所在的类为 $[\omega_B]$ 的拉回。`]);
momentum(206,'schafer-vector',['Schäfer · vector bundle momentum profiles','Schäfer · 向量丛上的动量构造'],t`E^a\to D^d,\quad a\ge2`,'2(a+d), d≥1','6+even','S¹',
 [t`On $p:\mathbb P(E)\to D$ take the tautological curvature $\gamma\le0$ induced by a Hermitian metric on $E$. Assume its eigenvalues for $\omega=p^*\omega_D-\gamma$ are constant and $\mathrm{Ric}(\omega)=-a\gamma$.`,t`在 $p:\mathbb P(E)\to D$ 上取 $E$ 的 Hermitian 度量诱导的重言线丛曲率 $\gamma\le0$。要求其关于 $\omega=p^*\omega_D-\gamma$ 的特征值恒定，且 $\mathrm{Ric}(\omega)=-a\gamma$。`],
 [t`For compact Kähler $D$, Theorem 1.2 gives a family in the pullback class. Here $a$ is the rank and $Q$ is the volume polynomial of $p^*\omega_D-\tau\gamma$ relative to $\omega$.`,t`底 $D$ 紧致 Kähler 时，定理 1.2 在拉回类中给出一族解。$a$ 为秩，$Q$ 为 $p^*\omega_D-\tau\gamma$ 相对于 $\omega$ 的体积多项式。`]);
momentum(207,'schafer-cotangent',['Cotangent bundles of projective spaces','射影空间的余切丛'],t`T^*\mathbb{CP}^d`,'4d, d≥2','8+4','SU(d+1)',
 [t`In Schäfer’s Example 3.3 the rank is $a=d$. The projectivized cotangent bundle is a homogeneous flag manifold. This specializes the vector bundle construction and also occurs in Dancer–Wang.`,t`Schäfer 例 3.3 中秩为 $a=d$，射影化余切丛是齐性旗流形。这是向量丛构造的特例，也见于 Dancer–Wang。`],
 [t`Use the Fubini–Study metric on the base. The tautological curvature is negative definite, so $Q$ has degree $2d-1$. The critical set is the zero section.`,t`底取 Fubini–Study 度量。重言线丛曲率负定，故 $Q$ 次数为 $2d-1$。临界集为零截面。`],
 [t`$\operatorname{Vol}B_s\asymp s^{2d}$ by the degree of $Q$.`,t`由 $Q$ 的次数得 $\operatorname{Vol}B_s\asymp s^{2d}$。`,[]]);

const bolt=(codim)=>[t`Normalize $R=1$ on the singular orbit. Its tangent Ricci eigenvalues vanish. Normal isotropy and trace give the normal eigenvalue $1/`+codim+'$.',t`奇异轨道上取 $R=1$。切向 Ricci 特征值为零。法向对称性与取迹给出法向特征值 $1/`+codim+'$。',[]];
function orbit(num,slug,name,space,dim,fits,symmetry,source,summary,metric,formula,extra,related,kahler=null){
 const wink=source==='wink',c=wink?1:2;
 add(num,slug,'cohom',name,space,dim,fits,symmetry,wink?'M. Wink':'H. Chi',wink?'2017':'2024',wink?'wink':source+' wink',summary,metric,formula,{
  range,scalarEnd:[t`$R\to0$ by Proposition 1.3 of Wink. In the unit normalization, the radial potential satisfies $f'\to-1$ and $R=1-(f')^2$.`,t`由 Wink 命题 1.3 得 $R\to0$。单位归一化下径向势函数满足 $f'\to-1$，且 $R=1-(f')^2$。`,[c]],
  ricciEnd:[t`In the radial direction $\mathrm{Ric}_{ss}=-f''\to0$.`,t`径向分量满足 $\mathrm{Ric}_{ss}=-f''\to0$。`,[c]],...extra
 },{related,kahler});
}
orbit(208,'wink-many-fano',['Wink · independent Fano factors','Wink · 独立缩放的 Fano 因子'],t`L\to\prod_{i=1}^m B_i`,'2+2Σdᵢ, m≥2','6+even','U(1)','wink',
 [t`Take $m\ge2$ Fano Kähler–Einstein bases of complex dimensions $d_i$. Choose an integral Euler class $\sum q_i c_1(B_i)$ with rational $q_i$. Theorem A gives an $m$-parameter family.`,t`取 $m\ge2$ 个复维为 $d_i$ 的 Fano Kähler–Einstein 底，Euler 类为整类 $\sum q_i c_1(B_i)$，其中 $q_i$ 为有理数。定理 A 给出 $m$ 参数族。`],
 ['Independent horizontal radii allow non-Kähler solutions. The circle collapses on the zero section.','各水平方向半径独立变化，允许非 Kähler 解。圆在零截面塌缩。'],
 t`g=ds^2+a^2\eta^2+\sum_i b_i^2g_i,\quad a(0)=0,\quad b_i(0)>0`,
 {ricci:bolt(2),infinity:[t`Under the extra assumptions of Proposition 2.18 the circle radius converges and $b_i^2/s\to 2p_i/\sqrt{-C}$ in Wink’s notation.`,t`在命题 2.18 的附加假设下，圆半径收敛，且依 Wink 的记号 $b_i^2/s\to2p_i/\sqrt{-C}$。`]},['stolarski-steady','wink-lpp']);
orbit(209,'wink-lpp',['Wink · Lü–Page–Pope bundles','Wink · Lü–Page–Pope 型丛'],t`L\times N^q,\qquad L\to B^d`,'2d+2+q, d≥1, q≥2','6+','U(1)','wink',
 [t`Use a line bundle over a Fano Kähler–Einstein base of complex dimension $d$ with Euler class rationally proportional to $c_1(B)$. Take a closed Einstein manifold $N$ with $\mathrm{Ric}_N=(q-1)g_N$.`,t`取复维 $d$ 的 Fano Kähler–Einstein 底上的线丛，Euler 类与 $c_1(B)$ 成有理比例。另取闭 Einstein 流形 $N$ 满足 $\mathrm{Ric}_N=(q-1)g_N$。`],
 ['The last factor is warped. Theorem B treats spheres and §2.2.2 permits the general Einstein factor.','最后一个因子带翘曲。定理 B 处理球面，第 2.2.2 节允许一般正 Einstein 因子。'],
 t`g=ds^2+a^2\eta^2+b^2g_B+c^2g_N`,{ricci:bolt(2),sectional:[t`Mixed planes between the base and $N$ have $K=-b'c'/(bc)$, negative where both radii increase.`,t`底空间与 $N$ 间的混合平面有 $K=-b'c'/(bc)$，两半径导数为正时为负。`,[]]},['wink-many-fano','bdgw-steady']);
orbit(210,'wink-twistor-low',['Wink · low-dimensional twistor bundles','Wink · 低维扭量丛'],t`\mathrm{Sp}(m+1)\times_{\mathrm{Sp}(1)\times\mathrm{Sp}(m)}\mathbb R^3`,'7, 11','7,11','Sp(m+1)','wink',
 [t`Theorem C extends the twistor construction to $m=1,2$. These rank-three bundles over $\mathbb{HP}^m$ have regular orbits $\mathbb{CP}^{2m+1}$.`,t`定理 C 将扭量构造扩展到 $m=1,2$。这些 $\mathbb{HP}^m$ 上的秩三实向量丛具有正则轨道 $\mathbb{CP}^{2m+1}$。`],
 ['The two-sphere fibre collapses at the singular orbit. The steady family has one parameter up to homothety.','二球面纤维在奇异轨道塌缩，稳态族模缩放有一个参数。'],
 t`S^2\longrightarrow\mathbb{CP}^{2m+1}\longrightarrow\mathbb{HP}^m`,
 {ricci:bolt(3),infinity:['The end is asymptotically paraboloidal by Remark 2.5(b).','由注 2.5(b)，末端渐近于抛物面。'],volume:[t`$\operatorname{Vol}B_s\asymp s^{2m+2}$.`,t`$\operatorname{Vol}B_s\asymp s^{2m+2}$。`,[]],cone:ray},['wink-twistor'],false);
for(const branch of [0,1,2]){
 const point=branch===0,line=branch===2;
 orbit(211+branch,['chi-acp-point','chi-acp-quaternion','chi-acp-line'][branch],
 [['Chi · collapsed quaternionic point models','Chi · 四元数空间上的塌缩族'],['Chi · collapsed quaternionic bundles','Chi · 四元数丛上的塌缩族'],['Chi · collapsed degree one and two bundles','Chi · 次数一、二的塌缩线丛族']][branch],
 [t`\mathbb H^{m+1}`,t`\mathbb{HP}^{m+1}\setminus\{p\}`,t`\mathcal O(k)\to\mathbb{CP}^{2m+1}`][branch],'4m+4, m≥1','8+4','Sp(m+1) × U(1)',line?'line':'chi',
 [[t`Theorem 1.4 with $s_1,s_2>0$ has a non-Kähler projective base at infinity. Setting $s_2=0$ instead gives the noncollapsed Jensen branch.`,t`定理 1.4 中 $s_1,s_2>0$ 时，无穷远的射影底为非 Kähler 度量。改取 $s_2=0$ 则得到非塌缩 Jensen 分支。`],
 [t`Theorem 1.3 gives a two-parameter steady branch with central $\mathbb{HP}^m$. The additional circle scale breaks the three-sphere symmetry of the two-summand construction.`,t`定理 1.3 给出以 $\mathbb{HP}^m$ 为中心的双参数稳态分支。额外的圆尺度打破了两分量构造中三球面的对称性。`],
 [t`Theorem 1.1 covers $k=1,2$. Here $0<\theta<\pi$ deforms the projective space along the twistor fibres.`,t`定理 1.1 处理 $k=1,2$。参数 $0<\theta<\pi$ 沿扭量纤维改变射影空间度量。`]][branch],
 [t`The circle radius tends to a positive constant. The other radii grow as $\sqrt{s}$, with the Ziller Einstein metric on $\mathbb{CP}^{2m+1}$ as transverse model.`,t`圆半径趋于正常数，其他半径按 $\sqrt s$ 增长，横向模型为 $\mathbb{CP}^{2m+1}$ 上的 Ziller Einstein 度量。`],
 [t`\gamma(s_1,s_2,0,s_4),\quad s_1,s_2,s_4>0,\quad s_1^2+s_2^2+s_4^2=1`,t`\zeta(s_1,s_2,0,s_4),\quad s_1,s_2,s_4>0,\quad s_1^2+s_2^2+s_4^2=1`,t`\xi(k,\theta,s_4,0),\qquad s_4>0,\quad k\in\{1,2\}`][branch],
 {ricci:point?[t`Transitive isotropy at the origin gives $\mathrm{Ric}(0)=g(0)/(4m+4)$ if $R(0)=1$.`,t`原点处单位球面上的迷向群作用可迁，故 $R(0)=1$ 时 $\mathrm{Ric}(0)=g(0)/(4m+4)$。`,[]]:bolt(line?2:4),
 infinity:['Asymptotically cigar-paraboloidal with a bounded circle direction.','末端渐近于雪茄型抛物面，圆方向有界。'],
 volume:[t`$\operatorname{Vol}B_s\asymp s^{2m+2}$ from the $4m+2$ expanding horizontal directions.`,t`由 $4m+2$ 个增长的水平方向得 $\operatorname{Vol}B_s\asymp s^{2m+2}$。`,[]],cone:ray},
 [['chi-quaternion','appleton-steady-nut'],['wink-hp','chi-acp-point'],['chi-steady-line','stolarski-steady']][branch]);
}

add(214,'steady-ivey-explicit','cohom',['Explicit five-dimensional Ivey metric','显式五维 Ivey 度量'],t`\mathbb R^3\times S^2`,'5','5','O(3) × O(3)','Betancourt de la Parra, Dancer & Wang','2014','bdw',
 [t`An explicitly integrable member of the multiply warped family, in the scale $R(0)=1$. Both sphere metrics have sectional curvature one.`,t`多重翘曲族中可显式求解的成员，取 $R(0)=1$。两个球面都用单位圆度量。`],
 [t`Use $g=ds^2+a^2g_1+b^2g_2$. At the origin $a'(0)=1$ and $b(0)=2$.`,t`取 $g=ds^2+a^2g_1+b^2g_2$。原点处有 $a'(0)=1$、$b(0)=2$。`],
 t`a^2=2s\tanh(s/2),\quad b^2=2s\coth(s/2),\quad f=\log(s/\sinh s)`,
 {scalar:[t`$R=1-(\coth s-1/s)^2$.`,t`$R=1-(\coth s-1/s)^2$。`],range,scalarEnd:[t`$R=2/s-1/s^2+O(e^{-2s})$.`,t`$R=2/s-1/s^2+O(e^{-2s})$。`,[]],
 ricci:[t`The eigenvalues $-f''$, $-f'a'/a$, $-f'b'/b$ are positive for $s>0$. At zero they limit to $1/3,1/3,0$ with multiplicities $1,2,2$.`,t`$s>0$ 时 $-f''$、$-f'a'/a$、$-f'b'/b$ 均正。在零点极限依次为 $1/3,1/3,0$，重数 $1,2,2$。`,[]],
 sectional:[t`$K_{12}=-a'b'/(ab)<0$ on mixed planes. The second sphere has $K=1/4$ at the central orbit.`,t`混合平面 $K_{12}=-a'b'/(ab)<0$，中心轨道上第二球面的切平面有 $K=1/4$。`,[]],
 operator:[t`Diagonal on adapted two-forms. For $h=a,b$ the radial and spherical eigenvalues are $-h''/h$ and $(1-(h')^2)/h^2$. The other four are $K_{12}$.`,t`适配二形式下对角化。对 $h=a,b$，径向和球面特征值为 $-h''/h$ 与 $(1-(h')^2)/h^2$，其余四个为 $K_{12}$。`,[]],
 pic:[t`Weak PIC fails. Take two vectors on each sphere in order to get isotropic curvature $4K_{12}<0$.`,t`弱 PIC 不成立。依次在两球面各取两个正交单位向量，迷向曲率为 $4K_{12}<0$。`,[]],
 operatorEnd:[t`The spherical eigenvalues are asymptotic to $1/(2s)$, the radial ones to $1/(4s^2)$ and the mixed ones to $-1/(4s^2)$.`,t`球面、径向、混合特征值依次渐近于 $1/(2s)$、$1/(4s^2)$、$-1/(4s^2)$。`,[]],
 ricciEnd:[t`Radial Ricci is asymptotic to $s^{-2}$ and tangential Ricci to $(2s)^{-1}$.`,t`径向 Ricci 渐近于 $s^{-2}$，切向 Ricci 渐近于 $(2s)^{-1}$。`,[]],
 volume:[t`Since $a^2b^2=4s^2$, the tube of radius $r$ about the zero section has volume $64\pi^2r^3/3$.`,t`由 $a^2b^2=4s^2$，零截面的半径 $r$ 管状邻域体积为 $64\pi^2r^3/3$。`,[]],cone:ray},
 {ric:'nonnegative',signs:{sectional:'mixed',operator:'mixed',pic:'fails'},related:['ivey-dancer-wang']});
for(const twisted of [true,false]){
 add(twisted?215:216,twisted?'cigar-screw':'cigar-calabi-yau','classic',twisted?['Cigar screw quotients','雪茄的螺旋商']:['Cigar × compact nonflat Calabi–Yau','雪茄与紧致非平坦 Calabi–Yau 的乘积'],
 twisted?t`(\Sigma_{\rm cig}\times\mathbb R)/\mathbb Z`:t`\Sigma_{\rm cig}\times D^m`,twisted?'3':'2m+2, m≥2',twisted?'3':'6+even',twisted?'T²':'U(1)',twisted?'A. Deruelle · classification':'J. Schäfer · product model',twisted?'2011':'2021',twisted?'screw':'cyl',
 twisted?[t`Identify $(s,\theta,u)$ with $(s,\theta+\alpha,u+L)$ for $L>0$. The radial potential descends for every angle, including irrational rotations.`,t`令 $(s,\theta,u)$ 与 $(s,\theta+\alpha,u+L)$ 等同，$L>0$。任意转角下径向势均可下降，包括无理旋转。`]:[t`Take $D$ compact, Kähler, nonflat and Ricci-flat, for instance a K3 surface. The end retains the full curvature of $D$.`,t`取紧致、非平坦且 Ricci 平坦的 Kähler 流形 $D$，例如 K3 曲面。末端保留 $D$ 的全曲率。`],
 ['Use geodesic radius on Hamilton’s cigar.','雪茄上使用测地半径。'],
 t`g=ds^2+\tanh^2s\,d\theta^2+`+(twisted?'du^2':'g_D')+t`,\quad f=-2\log\cosh s`,
 {scalar:[t`$R=4/\cosh^2 s$.`,t`$R=4/\cosh^2 s$。`,[]],range:['$(0,4]$.','$(0,4]$。',[]],
 ricci:[t`Two eigenvalues $2/\cosh^2 s$, the remainder zero.`,t`两个特征值为 $2/\cosh^2 s$，其余为零。`,[]],
 sectional:twisted?[t`$0\le K\le 2/\cosh^2 s$.`,t`$0\le K\le 2/\cosh^2 s$。`,[]]:['Both signs occur in the nonflat Ricci-flat factor. Mixed curvatures vanish.','非平坦的 Ricci 平坦因子上截面曲率有正有负，混合曲率为零。',[]],
 operator:twisted?[t`Spectrum $\{2/\cosh^2 s,0,0\}$.`,t`谱为 $\{2/\cosh^2 s,0,0\}$。`,[]]:[t`Direct sum of $2/\cosh^2 s$, $\mathcal R_D$ and the mixed zero block.`,t`由 $2/\cosh^2 s$、$\mathcal R_D$ 和混合零块直和而成。`,[]],
 pic:twisted?['Ordinary PIC requires four real dimensions.','通常的 PIC 要求实维数至少为四。',[]]:['Weak PIC fails on the nonflat Ricci-flat factor, since nonnegative isotropic curvatures with zero Ricci force flatness.','非平坦 Ricci 平坦因子不满足弱 PIC，因为 Ricci 平坦且迷向曲率非负会推出平坦。',[]],
 scalarEnd:[t`$R\sim 16e^{-2s}$.`,t`$R\sim 16e^{-2s}$。`,[]],ricciEnd:[t`$|\mathrm{Ric}|=R/\sqrt2$.`,t`$|\mathrm{Ric}|=R/\sqrt2$。`,[]],
 operatorEnd:twisted?['Exponential decay to zero.','指数衰减至零。',[]]:['Converges to the operator of the other factor extended by zero.','趋于另一因子的曲率算子在其余方向补零后的直和。',[]],
 volume:[t`The volume within distance $r$ of the central set is $2\pi A\log\cosh r$ where $A$ is its volume.`,t`距中心集不超过 $r$ 的区域体积为 $2\pi A\log\cosh r$，其中 $A$ 为中心集体积。`,[]],cone:ray},
 {end:'cylinder',kahler:!twisted,ric:'nonnegative',related:['hamilton-cigar',twisted?'steady-cigar-line':'schafer-k3'],signs:twisted?{sectional:'nonnegative',operator:'nonnegative',pic:'na'}:{sectional:'mixed',operator:'mixed',pic:'fails'}});
}

// The constant-potential branch is kept separate. Here r denotes geodesic distance at infinity.
function rf(n,slug,name,space,dim,fits,symmetry,authors,year,sources,summary,metric,formula,cone,volume,decay,extra,opt={}){
 const {ac=true,kahler=true,related=[]}=opt;
 const list=sources+(n===219?'':' spin')+(ac?' dwz':'');
 const count=list.split(' ').length;
 const fields={
 scalar:[t`$R=0$ identically, with $f$ constant.`,t`取常数势函数，$R$ 恒为零。`],range:[t`$\{0\}$.`,t`$\{0\}$。`,[]],
 ricci:[t`$\mathrm{Ric}=0$. The associated Ricci flow is static.`,t`$\mathrm{Ric}=0$，对应 Ricci 流静止。`],
 sectional:['At any nonflat point some sectional curvatures are positive and some negative, since their sum in every orthonormal frame vanishes.','在每个非平坦点，截面曲率有正有负，因为任意正交标架下各坐标截面曲率之和为零。',[]],
 operator:['At any nonflat point the curvature operator is nonzero and trace-free, hence indefinite.','在每个非平坦点，曲率算子非零且无迹，故不定。',[]],
 pic:['Weak PIC fails. For each four-plane, averaging isotropic curvature over its frames gives a multiple of the restricted scalar curvature. Under weak PIC and zero Ricci all isotropic curvatures vanish, forcing the Weyl tensor to vanish as well.','弱 PIC 不成立。固定四维子空间，在所有标架上对迷向曲率取平均，得到限制标量曲率的常数倍。若弱 PIC 且 Ricci 平坦，则所有迷向曲率均为零，迫使 Weyl 张量也为零。',[]],
 scalarEnd:['Identically zero.','恒为零。',[]],ricciEnd:['Identically zero.','恒为零。',[]],
 operatorEnd:decay,sectionalEnd:[t`The sectional curvatures obey the same decay bound as $|\mathrm{Rm}|$.`,t`截面曲率服从与 $|\mathrm{Rm}|$ 相同的衰减上界。`,[]],
 cone,volume,
 ...(ac?{tangent:[t`Every noncollapsed backward tangent flow is a Ricci-flat cone by Deng–Wang–Zhang, Theorem 1.4. Here the static flow has bounded curvature and positive asymptotic volume ratio.`,t`静止流曲率有界且渐近体积比为正。由 Deng–Wang–Zhang 定理 1.4，每个非塌缩的向后无穷远切流均为 Ricci 平坦锥。`,[count]]}:{}),
 ...(n===219?{}:{stability:[t`A parallel spinor gives $\langle(-\Delta-2\mathrm{Rm})h,h\rangle_{L^2}=\|D\Phi(h)\|_2^2\ge0$ for compactly supported symmetric tensors by the local Dai–Wang–Wei identity.`,t`平行旋量与 Dai–Wang–Wei 的局部恒等式给出 $\langle(-\Delta-2\mathrm{Rm})h,h\rangle_{L^2}=\|D\Phi(h)\|_2^2\ge0$，此处 $h$ 为紧支对称张量。`,[count-(ac?1:0)]]}),...extra};
 add(n,slug,'ricciflat',name,space,dim,fits,symmetry,authors,year,list,summary,metric,formula,fields,{kahler,ric:'flat',mode:n===219?'unstable':'linear',end:ac?'cone':'other',related,keywords:'Ricci flat 静止流 Ricci 平坦 constant potential',signs:{scalar:'flat',sectional:'mixed',operator:'mixed',pic:'fails'}});
}
for(const ale of [true,false]){
 rf(ale?217:218,ale?'gh-ale':'gh-alf',ale?['Gibbons–Hawking · multi-Eguchi–Hanson','Gibbons–Hawking · 多中心 Eguchi–Hanson']:['Gibbons–Hawking · multi-Taub–NUT','Gibbons–Hawking · 多中心 Taub–NUT'],
 t`M_k^4`,'4','4','U(1)','G. W. Gibbons & S. W. Hawking','1978','gh',
 ale?[t`Take $k\ge2$ distinct centres in $\mathbb R^3$ and $c=0$. For $k=2$ one gets the Eguchi–Hanson space. The omitted $k=1$ case is flat.`,t`在 $\mathbb R^3$ 中取 $k\ge2$ 个互异中心，令 $c=0$。$k=2$ 得 Eguchi–Hanson 空间，略去的 $k=1$ 情形平坦。`]:[t`Take $k\ge1$ distinct centres and $c=1$. The case $k=1$ gives Taub–NUT on $\mathbb R^4$.`,t`取 $k\ge1$ 个互异中心并令 $c=1$。$k=1$ 给出 $\mathbb R^4$ 上的 Taub–NUT 度量。`],
 [t`The circle coordinate has period $8\pi m$, $m>0$. With $d\alpha=*dV$ the hyperkähler metric extends smoothly over one point per centre.`,t`圆坐标周期为 $8\pi m$，$m>0$。取 $d\alpha=*dV$，在每个中心补入一点后超 Kähler 度量光滑延拓。`],
 t`g=V\,dx^2+V^{-1}(d\tau+\alpha)^2,\qquad V=c+\sum_{j=1}^k\frac{2m}{|x-p_j|}`,
 ale?[t`ALE with metric cone $\mathbb R^4/\mathbb Z_k$.`,t`ALE，度量切锥为 $\mathbb R^4/\mathbb Z_k$。`]:[t`ALF with metric blow-down $\mathbb R^3$. The circle length tends to $8\pi m$.`,t`ALF，度量吹降为 $\mathbb R^3$。圆长趋于 $8\pi m$。`],
 ale?[t`$\operatorname{AVR}=1/k$.`,t`$\operatorname{AVR}=1/k$。`,[]]:[t`$\operatorname{Vol}B_r\sim 8\pi m\,\omega_3r^3$.`,t`$\operatorname{Vol}B_r\sim 8\pi m\,\omega_3r^3$。`,[]],
 ale?[t`$|\mathrm{Rm}|=O(r^{-6})$. Centering the poles removes the dipole in $V$, giving relative metric error $O(|x|^{-2})=O(r^{-4})$ with differentiated bounds.`,t`$|\mathrm{Rm}|=O(r^{-6})$。以极点重心为原点消去 $V$ 的偶极项，度量相对误差为 $O(|x|^{-2})=O(r^{-4})$，可逐次求导。`,[]]:[t`$|\mathrm{Rm}|=O(r^{-3})$ from the first two derivatives of $V=1+O(|x|^{-1})$.`,t`由 $V=1+O(|x|^{-1})$ 的前两阶导数得 $|\mathrm{Rm}|=O(r^{-3})$。`,[]],{}, {ac:ale,related:[ale?'gh-alf':'gh-ale']});
}
rf(219,'euclidean-schwarzschild',['Euclidean Schwarzschild','欧氏 Schwarzschild 度量'],t`\mathbb R^2\times S^2`,'4','4','U(1) × SO(3)','K. Schwarzschild · Euclidean section','—','es tak',
 [t`For $m>0$, period $8\pi m$ in $\tau$ makes $r=2m$ a smooth two-sphere at the centre. The radial coordinate $r$ is the area radius.`,t`取 $m>0$，令 $\tau$ 周期为 $8\pi m$，则 $r=2m$ 为光滑的中心二球面。这里 $r$ 表示面积半径。`],
 ['The circle length tends to a constant. The full curvature has an explicit nonzero norm.','圆周长度趋于常数。全曲率张量范数有显式非零公式。'],
 t`g=Vd\tau^2+V^{-1}dr^2+r^2g_{S^2},\qquad V=1-2m/r`,
 [t`The metric blow-down is $\mathbb R^3$.`,t`度量吹降为 $\mathbb R^3$。`,[]],
 [t`$\operatorname{Vol}B_s\sim8\pi m\,\omega_3s^3$.`,t`$\operatorname{Vol}B_s\sim8\pi m\,\omega_3s^3$。`,[]],
 [t`$|\mathrm{Rm}|^2=48m^2/r^6$.`,t`$|\mathrm{Rm}|^2=48m^2/r^6$。`,[]],
 {operator:[t`The base and spherical two-forms have eigenvalue $2m/r^3$. The four mixed two-forms have eigenvalue $-m/r^3$.`,t`底与球面二形式对应特征值 $2m/r^3$，四个混合二形式对应特征值 $-m/r^3$。`,[]],
 sectional:[t`$-m/r^3\le K\le2m/r^3$ with both endpoints attained at every point.`,t`$-m/r^3\le K\le2m/r^3$，每点皆能达到两端。`,[]],
 stability:['Takahashi exhibits a negative direction for the quadratic form of the negative Lichnerowicz Laplacian and constructs an ancient flow converging to this metric in backward time.','Takahashi 给出负 Lichnerowicz Laplace 算子二次型的负方向，并构造向后收敛到此度量的古老流。',[2]]},
 {kahler:false,ac:false,related:['gh-alf']});
const quad=[t`$|\mathrm{Rm}|=O(r^{-2})$ by smooth conical asymptotics.`,t`由光滑渐近锥结构得 $|\mathrm{Rm}|=O(r^{-2})$。`,[]];
const ev=[t`Euclidean volume growth, $\operatorname{AVR}=\operatorname{Vol}(Y)/\operatorname{Vol}(S^{n-1})$ for link $Y$ in real dimension $n$.`,t`欧氏阶体积增长，实维 $n$、锥截面 $Y$ 时有 $\operatorname{AVR}=\operatorname{Vol}(Y)/\operatorname{Vol}(S^{n-1})$。`,[]];
rf(220,'stenzel-cotangent',['Stenzel · smoothed quadrics','Stenzel · 二次锥的光滑化'],t`T^*S^d`,'2d, d≥3','6+even','SO(d+1)','M. Stenzel','1993','cy',
 [t`Identify the cotangent bundle with the smoothing of an ordinary double point. For $d=3$ this is the deformed conifold.`,t`余切丛可视为普通二重点的光滑化。$d=3$ 时得到形变后的 conifold。`],
 [t`Conlon–Hein establish optimal conical rate $-2d/(d-1)$. The surface case recovers Eguchi–Hanson.`,t`Conlon–Hein 得到最优渐近锥速率 $-2d/(d-1)$。复二维情形给出 Eguchi–Hanson。`],
 t`\sum_{j=0}^d z_j^2=1,\qquad z\in\mathbb C^{d+1}`,
 [t`The Calabi–Yau cone on the quadric $\sum z_j^2=0$.`,t`二次簇 $\sum z_j^2=0$ 上的 Calabi–Yau 锥。`],ev,quad,{}, {related:['gh-ale','steady-conifold']});
rf(221,'calabi-canonical',['Calabi · Ricci-flat canonical bundles','Calabi · Ricci 平坦典范丛'],t`K_D\longrightarrow D^{m-1}`,'2m, m≥2','4+even','U(1)','E. Calabi','1979','cy',
 [t`Take a positive Kähler–Einstein base $D$. Calabi’s complete metric on the canonical line bundle has a compact zero section. The steady field here vanishes.`,t`取正 Kähler–Einstein 底 $D$。Calabi 在典范线丛上构造的完备度量具有紧致零截面，这里的稳态向量场恒为零。`],
 [t`The original class has conical rate $-2m$ in complex dimension $m$ by Conlon–Hein, Example 4.5.`,t`据 Conlon–Hein 例 4.5，原始构造所在类在复维 $m$ 时的渐近锥速率为 $-2m$。`],
 t`\operatorname{Ric}(g_D)=\lambda g_D,\quad \lambda>0,\quad \operatorname{Ric}(g_{K_D})=0`,
 [t`The link is the canonical circle bundle with its induced Sasaki–Einstein metric. For $D=\mathbb{CP}^{m-1}$ the cone is $\mathbb C^m/\mathbb Z_m$.`,t`锥截面为带诱导 Sasaki–Einstein 度量的典范圆丛。$D=\mathbb{CP}^{m-1}$ 时锥为 $\mathbb C^m/\mathbb Z_m$。`],ev,quad,{}, {related:['cao-steady-canonical','schafer-canonical']});
rf(222,'fhn-g2',['Foscolo–Haskins–Nordström · conical G₂ metrics','Foscolo–Haskins–Nordström · 渐近锥 G₂ 度量'],t`M_{p,q}^7`,'7','7','SU(2) × SU(2) × U(1)','L. Foscolo, M. Haskins & J. Nordström','2018','g2',
 [t`For coprime integers $1\le p\le q$, Theorem C gives a complete torsion-free $G_2$ metric at the critical parameter. The singular orbit is $S^2\times S^3$.`,t`对互素整数 $1\le p\le q$，定理 C 在临界参数得到完备无挠 $G_2$ 度量。奇异轨道为 $S^2\times S^3$。`],
 [t`The cone depends on $p+q$ alone, whereas distinct ordered pairs in this range give nonisometric metrics.`,t`锥仅由 $p+q$ 决定，而上述范围内不同数对给出非等距度量。`],
 t`d\varphi=d{*}\varphi=0,\qquad Y=(S^3\times S^3)/\Gamma_{p+q},\quad |\Gamma_{p+q}|=2(p+q)`,
 ['Cone over the cyclic quotient of the homogeneous nearly Kähler product of three-spheres.','两个三球面之积带齐性近 Kähler 结构，取循环商后作为锥截面。'],ev,quad,{}, {kahler:false});
})();
