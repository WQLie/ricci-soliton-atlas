/* Complete expanders, lambda = -1/2. The vector convention for a general
   soliton is Ric + L_X g / 2 = -g / 2. Fields carry local reference numbers. */
(()=>{
'use strict';
const r=String.raw;
const ref=(label,id)=>({label,url:id.startsWith('http')?id:'https://arxiv.org/pdf/'+id});
const proj=(a,b,...ix)=>[a,b,ix.length?ix:[1]];
const add=(i,slug,family,name,space,dim,fits,symmetry,authors,year,summary,metric,formula,sources,fields,opts={})=>{
 const id='EX'+i;
 const {ric='unlisted',end='other',mode='unlisted',keywords='',...rest}=opts;
 window.ATLAS_DATA.push({id,slug,type:'expanding',group:'expanding',family,name,space,spaceTex:space,dim,fits,
  symmetry,authors,year,summary,metric,formula,compact:false,kahler:null,refs:[],keywords,...rest});
 window.ATLAS_FACTS.push({id,mode,ric,end,fields,sources});
};
const pw=ref('Petersen & Wylie · Rigidity of gradient Ricci solitons · Definition 1','0710.3174');
const bm=ref('Bernstein & Mettler · Two-dimensional gradient Ricci solitons revisited · Theorem 1(3)','1303.6854#page=2');
const pt=ref('Peachey & Topping · All two-dimensional expanding Ricci solitons · Theorems 1.4, 1.5 and 5.1','2307.05306');
const der=ref('Deruelle · Stability of non compact steady and expanding gradient Ricci solitons · discussion before Theorem 1.8, Theorem 1.8','1404.2390#page=4');
const lt=ref('Lavoyer & Thompson · Linear Stability of Steady and Expanding Kähler-Ricci Solitons · preprint','https://arxiv.org/abs/2609.21472');
const ks=i=>proj('The Lavoyer–Thompson preprint proves strict linear stability for asymptotically conical expanding gradient Kähler–Ricci solitons.','Lavoyer–Thompson 预印本证明了渐近锥型膨胀梯度 Kähler–Ricci 孤立子的严格线性稳定性。',i);
const growth=proj(r`For the smooth compact link $(Y,h)$, $\mathrm{AVR}=\operatorname{Vol}(Y,h)/\operatorname{Vol}(S^{n-1},g_{\rm rd})$.`,r`若光滑紧致截面为 $(Y,h)$，则 $\mathrm{AVR}=\operatorname{Vol}(Y,h)/\operatorname{Vol}(S^{n-1},g_{\rm rd})$。`);
const ac=proj(r`The end is asymptotically conical.`,r`末端渐近于度量锥。`);
const sect=proj(r`$K(\partial_s,e_i)=-a_i''/a_i$ in the $i$-th orbit direction.`,r`沿第 $i$ 个轨道方向的径向截面曲率为 $K(\partial_s,e_i)=-a_i''/a_i$。`);
const pre={status:'preprint'};
add(101,'negative-einstein','classic',['Negative Einstein metrics','负 Einstein 度量'],r`N^n`,'n≥2','2+','—','Classical','—',
 ['Every complete Einstein metric with negative Einstein constant gives an expander after scaling. This covers closed and open manifolds.','任何 Einstein 常数为负的完备 Einstein 度量经缩放后均给出膨胀子，涵盖闭与非紧流形。'],
 ['For an initial Einstein constant −a, multiply the metric by 2a and take a constant potential.','设原 Einstein 常数为 −a，将度量乘以 2a，势函数取常数。'],
 r`\mathrm{Ric}=-g/2,\qquad f=0`,[pw],{
 scalar:proj(r`$R=-n/2$ identically.`,r`标量曲率恒为 $R=-n/2$。`),
 ricci:proj(r`$|\mathrm{Ric}|^2=n/4$ and all eigenvalues are $-1/2$.`,r`$|\mathrm{Ric}|^2=n/4$，全部特征值为 $-1/2$。`),
 rigidity:proj(r`On a closed connected gradient expander, the minimum principle applied to $\Delta_f R=-R-2|\mathrm{Ric}|^2$ gives $R\ge-n/2$. Integrating the trace gives equality everywhere and $f$ is constant.`,r`对闭连通梯度膨胀子，由 $\Delta_f R=-R-2|\mathrm{Ric}|^2$ 的最小值原理可得 $R\ge-n/2$。迹方程积分迫使处处取等，故 $f$ 为常数。`)
 },{compact:null,ric:'negative',keywords:'Einstein hyperbolic compact negative scalar'});
add(102,'real-hyperbolic-expander','classic',['Real hyperbolic space forms','实双曲空间形式'],r`\mathbb H^n/\Gamma`,'n≥2','2+','O⁺(1,n) on cover','Classical','—',
 ['The quotient by any free properly discontinuous group of hyperbolic isometries inherits the constant-potential soliton.','取任意自由、正常不连续作用的双曲等距群的商，常势孤立子即下降到商空间。'],
 ['Write the hyperbolic metric on the universal cover in geodesic polar coordinates.','在万有覆盖上使用测地极坐标。'],
 r`g=ds^2+L^2\sinh^2(s/L)g_{S^{n-1}},\qquad L=\sqrt{2(n-1)}`,[pw],{
 sectional:proj(r`$K=-1/[2(n-1)]$, hence $|\mathrm{Rm}|^2=n/[2(n-1)]$.`,r`$K=-1/[2(n-1)]$，故 $|\mathrm{Rm}|^2=n/[2(n-1)]$。`),
 scalar:proj(r`$R=-n/2$.`,r`$R=-n/2$。`),
 volume:proj(r`On the cover $\lim_{s\to\infty}s^{-1}\log\operatorname{Vol} B_s=\sqrt{(n-1)/2}$. A quotient may have finite volume.`,r`万有覆盖满足 $\lim_{s\to\infty}s^{-1}\log\operatorname{Vol} B_s=\sqrt{(n-1)/2}$，商空间体积则可能有限。`)
 },{compact:null,ric:'negative',keywords:'hyperbolic sphere negative curvature'});
add(103,'negative-einstein-gaussian','classic',['Negative Einstein × Gaussian','负 Einstein 与高斯的乘积'],r`N^p\times\mathbb R^q`,'p+q≥3','3+','Isom(N) × O(q)','Petersen & Wylie','2007',
 [r`Take $p\ge2$, $q\ge1$ and a complete factor satisfying $\mathrm{Ric}_N=-g_N/2$.`,r`取 $p\ge2$、$q\ge1$ 和满足 $\mathrm{Ric}_N=-g_N/2$ 的完备因子。`],
 ['The potential is constant on the Einstein factor. The construction also descends under free proper diagonal actions preserving it.','势函数在 Einstein 因子上为常数。取保持该势函数的自由恰当对角作用的商，仍得到孤立子。'],
 r`g=g_N+g_{\rm Euc},\qquad f=-|x|^2/4`,[pw],{
 ricci:proj(r`Eigenvalues $-1/2,0$ have multiplicities $p,q$. Mixed sectional curvatures vanish.`,r`特征值 $-1/2,0$ 的重数分别为 $p,q$，混合截面曲率为零。`),
 scalar:proj(r`$R=-p/2$, $|\mathrm{Ric}|^2=p/4$.`,r`$R=-p/2$，$|\mathrm{Ric}|^2=p/4$。`),
 volume:proj(r`For closed $N$ the product has $\operatorname{Vol}B_s\sim\operatorname{Vol}(N)\omega_qs^q$, where $\omega_q$ is the Euclidean unit ball volume.`,r`$N$ 闭时，乘积满足 $\operatorname{Vol}B_s\sim\operatorname{Vol}(N)\omega_qs^q$，其中 $\omega_q$ 为欧氏单位球体积。`)
 },{ric:'nonpositive',keywords:'rigid product flat bundle'});
for(const positive of [true,false]){
 const c=positive?'0<c<1':'c>1';
 add(positive?104:105,positive?'narrow-cone-surface':'wide-cone-surface','rotational',
 positive?['Plane with cone angle below 2π','小于 2π 锥角的平面膨胀子']:['Plane with cone angle above 2π','大于 2π 锥角的平面膨胀子'],
 r`\mathbb R^2`,'2','2','SO(2)','Bernstein & Mettler','2013',
 [r`The cone angle is $2\pi c$, with $${c}$. This is family $g_${positive?6:7}$ of the surface classification.`,r`锥角为 $2\pi c$，其中 $${c}$。对应曲面分类中的 $g_${positive?6:7}$ 族。`],
 [r`Let $g=ds^2+a^2d\theta^2$, $a(0)=0$, $a'(0)=1$. Isotropy of the Hessian gives $f'/a$ constant, fixed by the cone slope.`,r`令 $g=ds^2+a^2d\theta^2$，$a(0)=0$，$a'(0)=1$。Hessian 为度量的倍数，故 $f'/a$ 为常数，由锥斜率确定。`],
 r`f'=-\frac{a}{2c},\qquad K=-\frac{a''}{a}=\frac{a'-c}{2c}`,[bm,pt,lt],{
 scalar:proj(r`$R(0)=1/c-1$ and $R=R(0)e^{f-f(0)}$.`,r`$R(0)=1/c-1$，且 $R=R(0)e^{f-f(0)}$。`),
 sectional:proj(positive?'Gauss curvature is positive and decreases to zero.':'Gauss curvature is negative and increases to zero.',positive?'Gauss 曲率为正且递减至零。':'Gauss 曲率为负且递增至零。'),
 volume:proj(r`$\operatorname{Area} B_s\sim\pi c s^2$. The intermediate angle $2\pi$ gives the flat Gaussian.`,r`$\operatorname{Area} B_s\sim\pi c s^2$。中间的锥角 $2\pi$ 给出平坦高斯解。`),
 stability:ks(3)
 },{ric:positive?'positive':'negative',end:'cone',kahler:true,mode:'strict',avr:'c',keywords:'surface cone Bernstein Mettler Hamilton'});
}
add(106,'cusp-cone-surface','rotational',['Cusp to cone on a punctured plane','去心平面上的尖点与锥端'],r`\mathbb C^*`,'2','2','SO(2)','Bernstein & Mettler','2013',
 [r`The complete family $g_8$ has one hyperbolic cusp and a conical end of arbitrary angle $2\pi c>0$.`,r`完备的 $g_8$ 族一端为双曲尖点，另一端渐近锥，锥角可取任意 $2\pi c>0$。`],
 [r`Use $s\in\mathbb R$, increasing from cusp to cone, and $a'(+\infty)=c$.`,r`取从尖点指向锥端的坐标 $s\in\mathbb R$，且 $a'(+\infty)=c$。`],
 r`g=ds^2+a^2d\theta^2,\qquad f'=-a/(2c)`,[bm,pt,lt],{
 sectional:proj(r`$K=(a'/c-1)/2$. The cusp limit is $-1/2$ and the conical limit is zero.`,r`$K=(a'/c-1)/2$，尖点端趋于 $-1/2$，锥端趋于零。`),
 volume:proj(r`The cusp has finite area. The growing end contributes $\pi c s^2+o(s^2)$ to a ball of radius $s$.`,r`尖点端面积有限，锥端对半径 $s$ 的球的面积贡献为 $\pi c s^2+o(s^2)$。`),
 stability:proj('Linear stability follows from the gradient Kähler theorem in the Lavoyer–Thompson preprint.','由 Lavoyer–Thompson 预印本中的梯度 Kähler 孤立子定理得线性稳定性。',3)
 },{ric:'negative',kahler:true,avr:'c',mode:'linear',keywords:'surface puncture cusp cylindrical topology'});
add(107,'ramos-cusp','rotational',['Ramos torus cusp','Ramos 环面尖点'],r`\mathbb R\times T^2`,'3','3','T²','Daniel Ramos','2012',
 ['A complete three-dimensional soliton interpolates between a constant-curvature cusp and an end with sectional curvature tending to zero.','这个三维完备孤立子的一端渐近常曲率尖点，另一端截面曲率趋于零。'],
 ['The two torus directions are warped by the same positive function.','两个环面方向采用同一个正翘曲函数。'],
 r`g=ds^2+a(s)^2g_{T^2},\qquad f''=-\tfrac12+2a''/a`,
 [ref('Ramos · An asymptotically cusped three dimensional expanding gradient Ricci soliton','https://arxiv.org/abs/1211.4513')],{
 sectional:proj(r`$K_{\rm rad}=-a''/a$, $K_{\rm tan}=-(a'/a)^2$ and $-1/4<K<0$.`,r`$K_{\rm rad}=-a''/a$，$K_{\rm tan}=-(a'/a)^2$，且 $-1/4<K<0$。`),
 scalar:proj(r`$R=4K_{\rm rad}+2K_{\rm tan}\in(-3/2,0)$.`,r`$R=4K_{\rm rad}+2K_{\rm tan}\in(-3/2,0)$。`),
 rigidity:proj('Ramos proves uniqueness on this topology with the stated strict curvature pinching and the same normalization.','Ramos 给出在该拓扑、同一尺度与上述严格曲率夹逼下的唯一性结论。')
 },{ric:'negative',kahler:false,keywords:'Ramos cusp pinching torus'});
add(108,'bryant-wide-expander','rotational',['Bryant expander with a wide cone','宽锥型 Bryant 膨胀子'],r`\mathbb R^n`,'n≥3','3+','SO(n)','Robert L. Bryant','—',
 [r`For $c>1$ the asymptotic sphere has radius $c$. The positive and flat cases correspond to $0<c<1$ and $c=1$.`,r`当 $c>1$ 时，渐近锥截面为半径 $c$ 的圆球。$0<c<1$ 和 $c=1$ 分别对应正曲率与平坦情形。`],
 [r`The orbit radius has $a(0)=0$, $a'(0)=1$.`,r`轨道半径满足 $a(0)=0$，$a'(0)=1$。`],
 r`g=ds^2+a^2g_{S^{n-1}},\qquad f''=-\tfrac12+(n-1)a''/a`,[der],{
 sectional:proj(r`$K_{\rm rad}=-a''/a$, $K_{\rm tan}=(1-(a')^2)/a^2$. In particular $s^2K_{\rm tan}\to c^{-2}-1<0$.`,r`$K_{\rm rad}=-a''/a$，$K_{\rm tan}=(1-(a')^2)/a^2$。特别地，$s^2K_{\rm tan}\to c^{-2}-1<0$。`),
 scalar:proj(r`$s^2R\to(n-1)(n-2)(c^{-2}-1)$.`,r`$s^2R\to(n-1)(n-2)(c^{-2}-1)$。`),
 volume:proj(r`$\mathrm{AVR}=c^{n-1}>1$.`,r`$\mathrm{AVR}=c^{n-1}>1$。`)
 },{end:'cone',avr:'c^{n-1}',keywords:'rotational cone Bryant negative'});
add(109,'lifted-cusp-expander','rotational',['Universal cover of the cusp expander','尖点膨胀子的万有覆盖'],r`\mathbb R^2`,'2','2','ℝ','Peachey & Topping','2023',
 ['Unwrapping the circle of the two-ended cusp soliton gives a plane without a pole of rotation.','将双端尖点膨胀子的圆方向展开，得到无旋转极点的平面。'],
 ['The angular coordinate runs over the real line. The potential has no critical point.','角坐标取遍实轴，势函数没有临界点。'],
 r`g=ds^2+a(s)^2dy^2,\qquad f'=-a/(2c),\quad y\in\mathbb R`,[pt,bm,lt],{
 sectional:proj(r`$-1/2<K<0$ by local isometry to the cusp model.`,r`局部等距于尖点模型，故 $-1/2<K<0$。`,1,2),
 rigidity:proj('This is the translation-invariant model of Theorem 5.1(1).','这是定理 5.1(1) 中的平移不变模型。'),
 stability:proj('The gradient Kähler linear stability theorem applies on the cover.','提升后仍可应用梯度 Kähler 线性稳定性定理。',3)
 },{kahler:true,ric:'negative',mode:'linear'});
for(const [i,slug,en,zh,space,measure,label] of [
 [110,'measure-disc-expander','Measure expander on a disc','圆盘上的测度膨胀子',r`\mathbb D`,r`\mu=e^x dx\otimes\delta_1,\qquad X=-\partial_x`,'Ai'],
 [111,'measure-spiral-cylinder','Spiral cylinder','螺旋柱面',r`\mathbb C^*`,r`\mu=(F_\beta)_*(e^x dx\otimes\delta_0),\quad X=-\partial_x-\beta\partial_\theta`,'Biii'],
 [112,'measure-spiral-plane','Spiral plane','螺旋平面',r`\mathbb C`,r`z=e^{x+i\theta},\qquad X=-\partial_x-\beta\partial_\theta`,'Cii']
]){
 add(i,slug,'asymmetric',[en,zh],space,'2','2','—','Peachey & Topping','2023',
 [r`Family ${label}. The unique complete conformal Ricci flow from this measure gives the metric at time one.`,r`取 ${label} 族，以指定测度为初值的唯一完备共形 Ricci 流在时刻一给出膨胀度量。`],
 i===110?[r`In upper half-plane coordinates $(x,y)$ the measure is supported on $y=1$. The atlas reverses the sign of the paper’s field.`,r`使用上半平面坐标 $(x,y)$，初始测度支撑在 $y=1$ 上。本站向量场与原文符号相反。`]:
 [r`Push $e^x dx\otimes\delta_0$ forward by $F_\beta(x,\theta)=(x,\theta+\beta x)$ with $\beta>0$${i===112?', then fill the puncture with zero mass':''}. The atlas reverses the sign of the paper’s field.`,r`取 $\beta>0$，将 $e^x dx\otimes\delta_0$ 由 $F_\beta(x,\theta)=(x,\theta+\beta x)$ 推前${i===112?'，再补入零质量的原点':''}。本站向量场与原文符号相反。`],
 measure,[pt],{
 scalar:proj(r`The trace gives $R=-1-\operatorname{div}X=2K$.`,r`取迹得 $R=-1-\operatorname{div}X=2K$。`),
 rigidity:proj('The transverse atom gives a singular initial measure. The gradient models in Theorem 5.1 all have absolutely continuous initial measures, so this example is non-gradient.','横向点质量使初始测度奇异。定理 5.1 中各梯度模型的初始测度均绝对连续，故此例非梯度。'),
 use:proj('The atom may be replaced by any nonzero transverse Radon measure. The non-gradient test above is for the atom.','原子可换为任意非零横向 Radon 测度。上述非梯度判定针对所取原子。')
 },{gradient:false,kahler:true,keywords:'non-gradient surface measure spiral'});
}
const cd=ref('Conlon & Deruelle · Expanding Kähler-Ricci solitons coming out of Kähler cones · Theorem A and Corollary B','1607.03546#page=2');
const cds=ref('Conlon, Deruelle & Sun · Classification results for expanding and shrinking gradient Kähler–Ricci solitons · Corollary B','https://msp.org/gt/2024/28-1/gt-v28-n1-p04-p.pdf');
const fik=ref('Feldman, Ilmanen & Knopf · Rotationally symmetric shrinking and expanding gradient Kähler-Ricci solitons · Theorems 1.3–1.4','https://doi.org/10.4310/jdg/1090511686');
const cf=ref('Chodosh & Fong · Rotational symmetry of conical Kähler–Ricci solitons · §1','1304.0277#page=2');
const kp={end:'cone',kahler:true,mode:'strict'};
const decay=proj(r`Smooth cone asymptotics imply $|\nabla^j\mathrm{Rm}|=O(s^{-2-j})$ for $j\ge0$.`,r`光滑渐近锥估计给出 $|\nabla^j\mathrm{Rm}|=O(s^{-2-j})$，其中 $j\ge0$。`);
add(113,'cao-kahler-expander','kahler',['Cao expander on complex space','复欧氏空间上的 Cao 膨胀子'],r`\mathbb C^m`,'2m, m≥2','4+even','U(m)','Huai-Dong Cao','1997',
 [r`For $0<p<1$ the radial metric smooths the cone with angle $2\pi p$ on every complex line.`,r`给定 $0<p<1$，径向度量将各复直线上锥角为 $2\pi p$ 的锥光滑化。`],
 ['The cone potential determines the asymptotic metric. The Euclidean limit has p = 1.','给定锥势确定渐近度量。参数 p = 1 对应欧氏极限。'],
 r`\omega_\infty=\frac{i}{p}\partial\bar\partial |z|^{2p}`,[fik,cf,lt],{
 ricci:proj('Positive holomorphic bisectional curvature gives positive Ricci curvature.','全纯双截曲率为正，故 Ricci 曲率为正。',2),
 volume:proj(r`$\mathrm{AVR}=p^m$. The Hopf direction scales in length by $p$ and horizontal directions by $\sqrt p$ on the unit link.`,r`$\mathrm{AVR}=p^m$。单位截面上 Hopf 方向的长度因子为 $p$，水平方向为 $\sqrt p$。`),
 rigidity:proj('Chodosh–Fong obtain rotational symmetry under their positive bisectional curvature and cone assumptions.','Chodosh–Fong 在正双截曲率与文中的渐近锥条件下证明旋转对称性。',2),
 stability:ks(3)
 },{...kp,ric:'positive',avr:'p^m',keywords:'radial Cao Kähler positive bisectional'});
add(114,'kahler-canonical-expander','kahler',['Smooth canonical models of Kähler cones','Kähler 锥的光滑典范模型'],r`M\to C_0`,'2m, m≥2','4+even','Reeb torus','Conlon, Deruelle & Sun','2024',
 ['A Kähler cone with smooth canonical model admits an asymptotically conical gradient Kähler expander on that model.','若 Kähler 锥具有光滑典范模型，则在该模型上存在渐近锥型梯度 Kähler 膨胀子。'],
 ['On an equivariant resolution, test the canonical class on each positive-dimensional irreducible analytic subvariety V of the exceptional set.','在等变解消上，对例外集内每个正维不可约解析子簇 V 检验典范类。'],
 r`\int_V c_1(K_M)^j\wedge\omega^{\dim_{\mathbb C}V-j}>0,\qquad 1\le j\le\dim_{\mathbb C}V`,[cds,cd,lt],{
 infinity:decay,volume:growth,
 rigidity:proj('The prescribed Kähler cone determines the gradient Kähler expander up to the equivalence in the classification theorem.','在分类定理规定的等价关系下，给定的 Kähler 锥决定对应的梯度 Kähler 膨胀子。',1,2),
 stability:ks(3)
 },{...kp,keywords:'resolution AC classification'});
add(115,'negative-sum-expander','kahler',['Conlon–Deruelle direct sums','Conlon–Deruelle 负线丛直和'],r`L^{\oplus k}\to D`,'2(d+k)≥4','4+even','S¹','Conlon & Deruelle','2016',
 [r`Let $L$ be a negative line bundle over a compact Kähler $d$-fold and $k\ge1$. Corollary B tests positivity on the zero section.`,r`取紧致 Kähler 复 $d$ 维流形上的负线丛 $L$，$k\ge1$。推论 B 在零截面上检验正性。`],
 ['The lifted radial field is proportional to the fibre Euler field. The zero section is a critical submanifold of the potential.','径向场的提升与纤维 Euler 场成比例。零截面为势函数的临界子流形。'],
 r`K_M|_D=K_D\otimes(L^*)^{\otimes k},\qquad c_1(K_D)-k c_1(L)>0`,[cd,lt],{
 ricci:proj(r`Along $D$, $\nabla^2f|_{TD}=0$ and $\mathrm{Ric}|_{TD}=-g|_{TD}/2$.`,r`沿 $D$ 有 $\nabla^2 f|_{TD}=0$，故 $\mathrm{Ric}|_{TD}=-g|_{TD}/2$。`),
 infinity:decay,volume:growth,stability:ks(2)
 },kp);
add(116,'projective-sum-expander','kahler',['Projective base with higher-rank normal bundle','射影底空间与高秩法丛'],r`\mathcal O_{\mathbb P^d}(-a)^{\oplus k}`,'2(d+k)≥6','6+even','U(d+1) × U(k)','Conlon & Deruelle','2016',
 [r`For $k\ge2$, $d,a\ge1$ choose invariant regular cone data over $\mathbb P^{k-1}\times\mathbb P^d$. The condition is $ak>d+1$.`,r`取 $k\ge2$、$d,a\ge1$，在 $\mathbb P^{k-1}\times\mathbb P^d$ 上选取不变的正则锥数据。存在条件为 $ak>d+1$。`],
 ['The determinant of the normal bundle contributes ak times the hyperplane class after dualizing.','法丛行列式取对偶后贡献 ak 倍超平面类。'],
 r`K_M|_{\mathbb P^d}=\mathcal O(ak-d-1)`,[cd,lt],{
 ricci:proj(r`The tangential Ricci eigenvalue at the zero section is $-1/2$, in at least $2d$ real directions.`,r`零截面切向 Ricci 特征值为 $-1/2$，对应至少 $2d$ 个实方向。`),
 volume:proj(r`For a line $\ell$ in the zero section, $\int_\ell\omega_g=4\pi(ak-d-1)$ since $[\omega_g]=-4\pi c_1(M)$.`,r`由 $[\omega_g]=-4\pi c_1(M)$，零截面内的直线 $\ell$ 满足 $\int_\ell\omega_g=4\pi(ak-d-1)$。`),
 infinity:decay,stability:ks(2)
 },kp);
add(117,'expander-curve-line','kahler',['Negative line over a curve of positive genus','正亏格曲线上的负线丛'],r`L\to\Sigma_g`,'4','4','S¹','Conlon & Deruelle','2016',
 [r`If $g\ge1$ and $\deg L=-a<0$, canonical positivity is automatic for regular cone data.`,r`若 $g\ge1$ 且 $\deg L=-a<0$，正则锥数据下典范类的正性条件自动成立。`],
 ['The area follows by integrating the normalized soliton equation over the zero section.','在零截面上积分归一化的孤立子方程即可得到下列面积。'],
 r`\deg(K_M|_{\Sigma_g})=2g-2+a,\qquad \operatorname{Area}_g(\Sigma_g)=4\pi(2g-2+a)`,[cd,lt],{
 ricci:proj(r`$\mathrm{Ric}|_{T\Sigma_g}=-g|_{T\Sigma_g}/2$.`,r`$\mathrm{Ric}|_{T\Sigma_g}=-g|_{T\Sigma_g}/2$。`),
 infinity:decay,volume:growth,stability:ks(2)
 },kp);
add(118,'futaki-wang-expander','kahler',['Futaki–Wang transverse negative case','Futaki–Wang 横向负曲率情形'],r`(0,\infty)\times S`,'2m, m≥2','4+even','Reeb circle','Futaki & Wang','2009',
 ['Take compact Sasaki data with negative Kähler–Einstein transverse metric. The cone manifold without its apex supports a complete Kähler expander.','取紧致 Sasaki 流形，横向度量为负 Kähler–Einstein 度量。去掉顶点的锥流形承载完备的 Kähler 膨胀子。'],
 ['The radial coordinate refers to the cone description. The original cone metric is incomplete at zero, while the soliton has infinite distance to both ends.','径向坐标来自底层锥结构。原锥度量在零端不完备，而孤立子到两端的距离都无穷。'],
 r`\operatorname{Ric}^{T}=\kappa g^T,\qquad\kappa<0`,[ref('Futaki & Wang · Constructing Kähler-Ricci solitons from Sasaki-Einstein manifolds · Theorem 1.2','0910.3723#page=2'),lt],{
 infinity:proj('There are two topological ends. The transverse Einstein hypothesis forces the Reeb action to be quasi-regular.','共有两个拓扑端。横向 Einstein 负性假设迫使 Reeb 作用拟正则。'),
 stability:proj('The Lavoyer–Thompson preprint gives linear stability for gradient Kähler expanders.','Lavoyer–Thompson 预印本给出梯度 Kähler 膨胀子的线性稳定性。',2)
 },{kahler:true,mode:'linear'});
const coneEq=r`g_\infty=ds^2+s^2h,\qquad R_\infty=s^{-2}\left(R_h-(n-1)(n-2)\right)`;
const coneMetric=['Here h is the link metric and n the real dimension of the cone. The curvature formula is for the limiting cone.','此处 h 为截面度量，n 为锥的实维数。曲率公式针对极限锥。'];
add(119,'deruelle-positive-cone','cone',['Deruelle smoothing of positively curved links','Deruelle 正曲率截面锥的光滑化'],r`\mathbb R^n`,'n≥3','3+','Isom(Y,h)','Alix Deruelle','2015',
 [r`Take a smooth, compact, simply connected link $(Y,h)$ with curvature operator $\mathrm{Rm}_h\ge1$. The cone admits an expanding smoothing with nonnegative curvature operator.`,r`取光滑紧致单连通截面 $(Y,h)$，其曲率算子满足 $\mathrm{Rm}_h\ge1$。所得锥可用曲率算子非负的膨胀子光滑化。`],
 coneMetric,coneEq,[ref('Deruelle · Smoothing out positively curved metric cones by Ricci expanders · Theorem 1.3','1502.07921#page=2'),der],{
 volume:growth,rigidity:proj('Uniqueness holds among gradient expanders with nonnegative curvature operator and the prescribed cone.','在具有指定渐近锥且曲率算子非负的梯度膨胀子中唯一。'),
 stability:proj('Deruelle proves strict linear stability and dynamical stability for the perturbations of Theorem 1.8.','Deruelle 定理 1.8 给出严格线性稳定性和相应扰动下的动力学稳定性。',2)
 },{end:'cone',mode:'strict',ric:'other',keywords:'curvature operator prescribed cone'});
add(120,'bamler-chen-s3','cone',['Bamler–Chen degree on the four-ball','Bamler–Chen 四维球上的度理论'],r`\mathbb R^4`,'4','4','—','Bamler & Chen','2023',
 [r`Any smooth metric $h$ on $S^3$ with $R_h\ge6$ gives a cone admitting a complete gradient expander with nonnegative scalar curvature.`,r`任取 $S^3$ 上满足 $R_h\ge6$ 的光滑度量 $h$，相应锥具有标量曲率非负的完备梯度膨胀子光滑化。`],
 ['Use the trivial group in the degree result to obtain a smooth filling.','在度理论结论中取平凡群，以得到光滑填充。'],
 r`g_\infty=ds^2+s^2h,\quad R_\infty=(R_h-6)/s^2`,
 [ref('Bamler & Chen · Degree theory for 4-dimensional asymptotically conical gradient expanding solitons · Theorem 1.5 and Corollary 1.6','2305.03154#page=5')],{
 volume:growth,scalar:proj(r`$R\ge0$. The hypothesis concerns scalar curvature, without a lower bound of one on the link curvature operator.`,r`$R\ge0$。该假设只涉及标量曲率，无需截面曲率算子下界为一。`),
 rigidity:proj('Degree one provides existence. It does not count solutions without signs.','度为一给出存在性，不能将其当作忽略符号的解数。')
 },{end:'cone',keywords:'four-dimensional expander degree Bamler Chen'});
add(121,'bamler-chen-conlon-expander','cone',['Non-Kähler filling of a Kähler cone','Kähler 锥的非 Kähler 光滑化'],r`\mathcal O_{\mathbb P^1}(-3)`,'4','4','—','Bamler, Chen & Conlon','2026',
 [r`In the $(p,q)=(3,1)$ example the underlying filling is the minimal resolution of $\mathbb C^2/\frac13(1,1)$. The deformed expander is non-Kähler although its tangent cone is Kähler.`,r`在 $(p,q)=(3,1)$ 的例子中，填充的底流形为 $\mathbb C^2/\frac13(1,1)$ 的极小解消。形变后的膨胀子非 Kähler，但其切锥是 Kähler 锥。`],
 ['The tangent cone uses a specific perturbed metric on the quotient by the indicated generator.','切锥采用下述生成元给出的商空间上的特定扰动度量。'],
 r`C_\infty=\mathbb C^2/\langle\operatorname{diag}(\zeta,\zeta^2)\rangle,\quad \zeta=e^{2\pi i/3}`,
 [ref('Bamler, Chen & Conlon · A non-Kähler expanding Ricci soliton with a Kähler tangent cone at infinity · Theorem A, §3','2603.25082'),cds],{
 infinity:decay,volume:growth,
 rigidity:proj(r`The cone of type $\frac13(1,2)$ has no smooth canonical model, so it cannot arise in the smooth gradient Kähler classification.`,r`$\frac13(1,2)$ 型锥无光滑典范模型，故不能出现在光滑梯度 Kähler 膨胀子分类中。`,1,2)
 },{...pre,kahler:false,end:'cone',keywords:'Kähler tangent cone lens space'});
add(122,'angenent-knopf-expander','cone',['Angenent–Knopf nonunique fillings','Angenent–Knopf 非唯一填充'],r`\mathbb R^{p+1}\times S^q`,'5≤n≤9','5,6,7,8,9','SO(p+1) × SO(q+1)','Angenent & Knopf','2019',
 [r`For $p,q\ge2$ and $n=p+q+1\le9$, infinitely many expanders smooth the same Ricci-flat cone over $S^p\times S^q$.`,r`取 $p,q\ge2$、$n=p+q+1\le9$。同一个以 $S^p\times S^q$ 为截面的 Ricci 平坦锥具有无穷多个膨胀子光滑化。`],
 ['The orbit radii have the following slopes for the Ricci-flat limit cone. Interchanging the roles of the factors gives the other filling topology.','对 Ricci 平坦极限锥，轨道半径的渐近斜率如下。交换两个因子的角色给出另一种填充拓扑。'],
 r`g=ds^2+a^2g_{S^p}+b^2g_{S^q},\quad (a^2,b^2)/s^2\to\frac{(p-1,q-1)}{n-2}`,
 [ref('Angenent & Knopf · Ricci solitons, conical singularities, and nonuniqueness · Theorem A','1909.08087#page=5')],{
 sectional:proj(r`A plane mixing the two sphere factors has $K=-a'b'/(ab)\sim-s^{-2}$.`,r`由两个球面因子各取一个方向形成的平面满足 $K=-a'b'/(ab)\sim-s^{-2}$。`),
 volume:growth,rigidity:proj('For each k, every nearby cone in a sufficiently small two-parameter neighborhood has at least k fillings in this construction.','对每个 k，在充分小的双参数邻域中，每个邻近锥都至少有 k 个这样的填充。')
 },{end:'cone',keywords:'double warped singularity continuation nonuniqueness'});
const nw=ref('Nienhaus & Wink · New expanding Ricci solitons starting in dimension four · Theorem A','2307.16683');
const raj=ref('Rajan · Cohomogeneity one expanding Ricci solitons and the expander degree · Theorems 1.1–1.3','2510.15192#page=2');
const don=ref('Donovan · Cohomogeneity one 4-dimensional gradient Ricci solitons · Theorem 1.1','2503.15033#page=4');
const wink=ref('Wink · Complete Ricci solitons via estimates on the soliton potential · Theorems A–C','1710.11108#page=2');
const hopf=ref('Wink · Cohomogeneity one Ricci solitons from Hopf fibrations · Theorems A–B','1706.09712#page=2');
const chi=ref('Chi · Non-shrinking Ricci solitons of cohomogeneity one from the quaternionic Hopf fibration · Theorems 1.3–1.5','2411.00581#page=2');
const multiple=ref('Buzano, Dancer, Gallaugher & Wang · Non-Kähler expanding Ricci solitons II','1311.5097');
const dw=ref('Dancer & Wang · Non-Kähler expanding Ricci solitons','0810.2925');
for(const first of [true,false]){
 add(first?123:124,first?'s1-r3-expander':'s2-r2-expander','cohom',first?['Circle core in dimension four','四维圆周核膨胀子']:['Sphere core in dimension four','四维球面核膨胀子'],first?r`S^1\times\mathbb R^3`:r`S^2\times\mathbb R^2`,'4','4','SO(2) × SO(3)','Nienhaus & Wink, Rajan','2023–25',
 first?['The two-sphere collapses. Every pair of positive asymptotic radii occurs.','二球面塌缩。每一对正的渐近半径都可以实现。']:['The circle collapses onto a two-sphere. There is a two-parameter family of complete gradient expanders.','圆纤维沿二球面塌缩，得到双参数完备梯度膨胀子族。'],
 first?[r`Choose $a(0)>0$, $b(0)=0$, $b'(0)=1$ and $f''(0)<0$.`,r`取 $a(0)>0$、$b(0)=0$、$b'(0)=1$ 及 $f''(0)<0$。`]:[r`Choose $b(0)>0$, $a(0)=0$, $a'(0)=1$ and $f''(0)<0$.`,r`取 $b(0)>0$、$a(0)=0$、$a'(0)=1$ 及 $f''(0)<0$。`],
 r`g=ds^2+a^2d\theta^2+b^2g_{S^2},\qquad (a,b)/s\to(A,B)`,[nw,raj,multiple],{
 scalar:proj(r`The cone has scalar curvature $(2/B^2-6)/s^2$. For $B<1/\sqrt3$ the expander has positive scalar curvature.`,r`锥标量曲率为 $(2/B^2-6)/s^2$。当 $B<1/\sqrt3$ 时，膨胀子的标量曲率为正。`,1,2),
 volume:proj(r`The link has volume $8\pi^2 A B^2$, so $\mathrm{AVR}=4AB^2$.`,r`截面体积为 $8\pi^2 A B^2$，故 $\mathrm{AVR}=4AB^2$。`,2),
 rigidity:proj(r`Rajan computes the symmetric expander degree as $${first?1:0}$. This signed invariant is not an unsigned count of metrics.`,r`Rajan 算得对称膨胀子度为 $${first?1:0}$，它是带符号的不变量，不能直接解读为度量个数。`,2)
 },{end:'cone',avr:'4AB^2',keywords:'expander degree multiply warped circle sphere'});
}
const warp=r`g=ds^2+a_1^2g_{S^{d_1}}+\sum_{i=2}^r a_i^2 g_i,\qquad\mathrm{Ric}_{g_i}=\mu_i g_i`;
const warpTitle=['The first sphere collapses smoothly at s = 0. The other radii are positive with vanishing first derivatives there.','首个球因子在 s = 0 处光滑塌缩，其他半径在此处为正且一阶导数为零。'];
const warpSec=proj(r`Between distinct factors $i,j$ the sectional curvature is $-a_i'a_j'/(a_i a_j)$.`,r`因子 $i,j$ 之间的混合截面曲率为 $-a_i'a_j'/(a_i a_j)$。`);
add(125,'positive-warped-expander','cohom',['Multiple positive Einstein factors','多个正 Einstein 因子的翘曲积'],r`\mathbb R^{d_1+1}\times\prod_{i=2}^r M_i`,'n≥4','4+','SO(d₁+1)','Dancer & Wang, Buzano et al., Nienhaus & Wink','2008–23',
 [r`Take $r\ge2$, $d_1\ge1$ and closed Einstein factors with $\mu_i>0$. The construction gives $r$ parameters and includes collapsing circles.`,r`取 $r\ge2$、$d_1\ge1$，其余因子为满足 $\mu_i>0$ 的闭 Einstein 流形。构造有 $r$ 个参数，包括圆塌缩。`],
 warpTitle,warp,[nw,dw,multiple],{sectional:warpSec,infinity:ac,volume:growth},{end:'cone',keywords:'Gastel Kronz Dancer Wang multiple warped products'});
add(126,'ricci-flat-link-expander','cohom',['Prescribed sphere × Ricci-flat links','指定球面与 Ricci 平坦流形乘积截面'],r`\mathbb R^{d_1+1}\times\prod_{i=2}^r M_i`,'n≥4','4+','SO(d₁+1)','Nienhaus & Wink','2023',
 [r`For $d_1\ge2$ and compact Ricci-flat $M_i$ the asymptotic radii of all factors can be prescribed independently.`,r`当 $d_1\ge2$ 且各 $M_i$ 是紧致 Ricci 平坦流形时，全部因子的渐近半径可独立给定。`],
 warpTitle,warp,[nw],{sectional:warpSec,volume:growth,
 scalar:proj(r`If $A=\lim a_1/s$, then $s^2R\to d_1(d_1-1)/A^2-(n-1)(n-2)$.`,r`设 $A=\lim a_1/s$，则 $s^2R\to d_1(d_1-1)/A^2-(n-1)(n-2)$。`)
 },{end:'cone',keywords:'torus K3 multiple warped products'});
add(127,'negative-warped-expander','cohom',['Warping with negative Einstein factors','含负 Einstein 因子的翘曲积'],r`\mathbb R^{d_1+1}\times\prod_{i=2}^r M_i`,'n≥4','4+','SO(d₁+1)','Nienhaus & Wink','2023',
 [r`Theorem A(a) allows arbitrary Einstein constants. Here at least one $\mu_i<0$, for example a compact hyperbolic surface.`,r`定理 A(a) 允许任意 Einstein 常数。此处取至少一个 $\mu_i<0$，例如闭双曲曲面。`],
 warpTitle,warp,[nw],{sectional:warpSec,
 ricci:proj(r`The radial component is $-\sum_i d_i a_i''/a_i=-1/2-f''$.`,r`径向分量为 $-\sum_i d_i a_i''/a_i=-1/2-f''$。`),
 infinity:proj('The general cone conclusion of Theorem A(b) requires all remaining Einstein constants to be nonnegative.','定理 A(b) 的一般渐近锥结论要求其余 Einstein 常数都非负。')
 },{keywords:'warped arbitrary sign hyperbolic'});
const bianchi=r`g=ds^2+\sum_{i=1}^3a_i^2\sigma_i^2,\qquad f''=-1/2+\sum_{i=1}^3 a_i''/a_i`;
for(const [i,slug,en,zh,space,sym,u,v] of [
 [128,'donovan-r4','Donovan triaxial family','Donovan 三轴度量族',r`\mathbb R^4`,'SU(2)','A three-parameter family contains a two-parameter Einstein subfamily. All three orbit directions collapse at the origin.','三参数族内含双参数 Einstein 子族。原点处三个轨道方向一起塌缩。'],
 [129,'donovan-line','Donovan line bundles','Donovan 线丛族',r`\mathcal O_{\mathbb P^1}(-k)`,'U(2) / SU(2)',r`For every $k\ge1$ there is a two-parameter U(2) family. For $k=1,2,4$ there is also a three-parameter SU(2) family.`,r`任取 $k\ge1$ 都有双参数 U(2) 族。当 $k=1,2,4$ 时另有三参数 SU(2) 族。`]
]){
 add(i,slug,'cohom',[en,zh],space,'4','4',sym,'Patrick Donovan','2025',[u,v],
 [r`Use an invariant coframe $\sigma_i$ on the covering three-sphere of a principal orbit. Here we record the non-Einstein branch.`,r`取主轨道的三球面覆盖上的不变标架对偶 $\sigma_i$。此处记录非 Einstein 分支。`],
 bianchi,[don],{sectional:sect,infinity:ac,volume:growth},{end:'cone',keywords:'SU2 Bianchi IX lens spaces'});
}
const lineEq=r`g=ds^2+a^2\theta^2+\sum_i b_i^2 g_i,\qquad a(0)=0,\quad a'(0)=1`;
const lineTitle=['The connection form is normalized to have circle period 2π. The circle collapses at the zero section.','联络形式按圆周周期 2π 归一化。圆纤维在零截面塌缩。'];
const lineRic=proj(r`At the zero section $f'=0$. Along its tangent space $\mathrm{Ric}=-g/2$ because $f$ is critical on the whole section.`,r`零截面上 $f'=0$，整个零截面为临界子流形，故沿其切向有 $\mathrm{Ric}=-g/2$。`);
add(130,'wink-line-expander','cohom',['Wink line bundles over products','Wink 乘积底空间上的线丛'],r`L\to \prod_{i=1}^m V_i`,'2d+2≥4','4+even','S¹','Matthias Wink','2017',
 [r`The $V_i$ are Fano Kähler–Einstein manifolds of total complex dimension $d$. If the Euler class is a rational linear combination of their first Chern classes, there is an $(m+1)$-parameter family.`,r`各 $V_i$ 为 Fano Kähler–Einstein 流形，总复维数 $d$。若 Euler 类是各第一陈类的有理线性组合，则存在 $m+1$ 参数的膨胀子族。`],
 lineTitle,lineEq,[wink,hopf],{ricci:lineRic,
 sectional:proj(r`The radial sectional curvatures are $-a''/a$ and $-b_i''/b_i$.`,r`径向截面曲率分别为 $-a''/a$ 与 $-b_i''/b_i$。`),
 use:proj('For a single factor the Hopf fibration paper gives non-Kähler examples under its twisting inequality.','单因子情形下，Hopf 纤维化论文在扭曲不等式条件下给出非 Kähler 例子。',2)
 },{keywords:'Wink non Kähler Euler class Fano'});
add(131,'wink-sphere-line','cohom',['Wink line bundles with a sphere factor','Wink 带球面因子的线丛'],r`L\times S^m`,'n≥6','6+','S¹ × SO(m+1)','Matthias Wink','2017',
 [r`Take $m>1$ and a line bundle over a Fano Kähler–Einstein manifold $V$ with $c_1(L)\in\mathbb Q c_1(V)$. The sphere has its own warping function.`,r`取 $m>1$ 以及 Fano Kähler–Einstein 流形 $V$ 上满足 $c_1(L)\in\mathbb Q c_1(V)$ 的线丛。球面具有独立的翘曲函数。`],
 lineTitle,r`g=ds^2+a^2\theta^2+b^2g_V+c^2g_{S^m}`,[wink],{ricci:lineRic,
 sectional:proj(r`The tangent sphere planes have curvature $(1-(c')^2)/c^2$.`,r`球面切平面曲率为 $(1-(c')^2)/c^2$。`)
 },{keywords:'Lü Page Pope warped sphere'});
for(const [i,slug,en,zh,space,dim,fits,sym,dims,authors,year,u,v,sources] of [
 [132,'chi-hp-expander','Punctured quaternionic projective space','去点四元数射影空间',r`\mathbb{HP}^{m+1}\setminus\{*\}`,'4m+4, m≥1','8+4','Sp(m+1) U(1)','1,2,4m','Wink, Chi','2017–24','A three-parameter family with a quaternionic projective singular orbit extends the two-summand construction.','三参数族以四元数射影空间为奇异轨道，推广了双分量构造。',[chi,hopf]],
 [133,'chi-quaternion-expander','Quaternionic Hopf spheres','四元数 Hopf 球面轨道',r`\mathbb H^{m+1}`,'4m+4, m≥1','8+4','Sp(m+1) U(1)','1,2,4m','Hanci Chi','2024','A three-parameter family has a point as its singular orbit. Two parameters control the initial squashing.','三参数族以一点为奇异轨道，两个参数控制初始压缩。',[chi]],
 [134,'chi-spin9-expander','Spin(9) expander','Spin(9) 膨胀子',r`\mathbb R^{16}`,'16','16','Spin(9)','7,8','Hanci Chi','2024','The two-parameter family on the octonionic plane has a point singular orbit and principal orbit the 15-sphere.','八元数平面上的双参数族以一点为奇异轨道，主轨道为十五维球面。',[chi]],
 [135,'wink-cayley-expander','Punctured Cayley plane','去点 Cayley 平面',r`\mathbb{OP}^2\setminus\{*\}`,'16','16','Spin(9)','7,8','Matthias Wink','2017','The two-parameter family has a singular eight-sphere. The seven-dimensional Hopf fibre collapses there.','双参数族以八维球面为奇异轨道，七维 Hopf 纤维在此塌缩。',[hopf]]
]){
 add(i,slug,'cohom',[en,zh],space,dim,fits,sym,authors,year,[u,v],
 ['The invariant orbit metric splits into blocks of dimensions dᵢ. The displayed radial equation uses geodesic distance.','不变轨道度量按维数 dᵢ 分块。下列径向方程采用测地距离。'],
 r`(d_i)=(${dims}),\qquad f''=-1/2+\sum_i d_i a_i''/a_i`,sources,
 {sectional:sect,infinity:ac,volume:growth},{end:'cone',keywords:'Wink Chi Hopf Sp Spin octonions'});
}
add(136,'gomes-marrocos-expander','asymmetric',['Flat sphere bundles with infinite holonomy','具有无限和乐群的平坦球丛'],r`\mathbb R^2\times(\mathbb H^2\times S^m)/\Gamma`,'m+4, m≥2','6+','SO(2)','Gomes & Marrocos','2026',
 [r`Let $\Gamma$ be the group of a closed hyperbolic surface. Twist the sphere of a multiply warped expander by a representation $h:\Gamma\to SO(m+1)$ of infinite image.`,r`取闭双曲曲面的基本群 $\Gamma$。用无限像表示 $h:\Gamma\to SO(m+1)$ 扭曲多重翘曲膨胀子的球面因子。`],
 ['Locally the metric is a product with a hyperbolic plane of curvature −1/2.','度量局部为原膨胀子与曲率 −1/2 的双曲平面的乘积。'],
 r`\gamma\cdot(x,z,y)=(x,\gamma z,h(\gamma)y)`,
 [ref('Gomes & Marrocos · On a special class of gradient Ricci solitons · Example 4 and Proposition 1','2603.26903#page=6'),multiple],{
 scalar:proj(r`$R=R_{\rm warped}-1\to-1$ along the warped end.`,r`沿翘曲端 $R=R_{\rm warped}-1\to-1$。`),
 rigidity:proj('Infinite holonomy persists on every finite cover. The authors distinguish uncountably many metrics on a fixed manifold.','任意有限覆盖都保留无限和乐群。作者在固定流形上区分了不可数多个度量。')
 },pre);
const sol=ref('Lauret · Ricci soliton solvmanifolds · Proposition 4.3','1002.0384');
const stab=ref('Jablonski, Petersen & Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7','1409.3251#page=2');
const gik=ref('Guenther, Isenberg & Knopf · Linear stability of homogeneous Ricci solitons','https://arxiv.org/abs/math/0606793');
const alg=['Use an orthonormal frame. The Ricci endomorphism equals −I/2 plus a symmetric derivation. The soliton field generates the automorphisms with the negative of that derivation.','在正交归一标架下，Ricci 自同态为 −I/2 加一个对称导子。孤立子向量场生成的自同构对应此导子的相反数。'];
const ng={gradient:false,keywords:'non-gradient homogeneous solvsoliton nilsoliton Lie group'};
const nilstab=proj('Strict linear stability holds for the curvature-normalized Ricci flow of Theorem 1.7.','对定理 1.7 中的曲率归一化 Ricci 流严格线性稳定。',2);
add(137,'heisenberg-expander','homogeneous',['Heisenberg nilsolitons','Heisenberg 群幂零膨胀子'],r`H_{2m+1}`,'2m+1, m≥1','3+odd','H₂ₘ₊₁ ⋊ U(m)','Lauret, Baird & Danielo, Lott','—',
 ['The center is spanned by Z. Each horizontal pair has the same bracket and all other basic brackets vanish.','中心由 Z 张成。各水平向量对具有相同括号，其他基本括号均为零。'],alg,
 r`[X_i,Y_i]=Z/\sqrt{m+2}`,[sol,stab,gik],{
 ricci:proj(r`The horizontal eigenvalue is $-1/(2m+4)$ and the central one is $m/(2m+4)$.`,r`水平特征值为 $-1/(2m+4)$，中心方向为 $m/(2m+4)$。`),
 scalar:proj(r`$R=-m/(2m+4)$. For $m=1$ this is the three-dimensional Nil metric.`,r`$R=-m/(2m+4)$。当 $m=1$ 时即为三维 Nil 度量。`,1,3),
 stability:nilstab
 },{...ng,mode:'strict',ric:'mixed'});
add(138,'sol-three-expander','homogeneous',['Sol geometry','三维 Sol 几何'],r`\mathbb R^2\rtimes\mathbb R`,'3','3','Sol','Baird & Danielo, Lott','—',
 ['The two horizontal directions expand and contract at reciprocal rates. The simply connected group carries the soliton.','两个水平方向按互为倒数的倍率伸缩。孤立子定义在单连通群上。'],alg,
 r`[T,X]=X/2,\quad [T,Y]=-Y/2,\quad [X,Y]=0`,[sol,gik],{
 sectional:proj(r`$K(X,Y)=1/4$ and $K(T,X)=K(T,Y)=-1/4$.`,r`$K(X,Y)=1/4$，$K(T,X)=K(T,Y)=-1/4$。`),
 scalar:proj(r`$\mathrm{Ric}=\operatorname{diag}(-1/2,0,0)$ in the order $(T,X,Y)$, so $R=-1/2$.`,r`按 $(T,X,Y)$ 排列，$\mathrm{Ric}=\operatorname{diag}(-1/2,0,0)$，故 $R=-1/2$。`),
 stability:proj('Guenther, Isenberg and Knopf prove linear stability in their modified flow.','Guenther、Isenberg 与 Knopf 证明其修正流下的线性稳定性。',2)
 },{...ng,mode:'linear',ric:'nonpositive',kahler:false});
add(139,'nil-four-expander','homogeneous',['Four-dimensional filiform nilsoliton','四维丝状幂零群膨胀子'],r`\mathrm{Nil}^4`,'4','4','Nil⁴','Lauret, Lott','—',
 ['This three-step Lie algebra has the following nonzero brackets up to antisymmetry.','这个三步幂零李代数的非零括号如下，省略反对称项。'],alg,
 r`[e_1,e_2]=e_3/\sqrt3,\quad [e_1,e_3]=e_4/\sqrt3`,[sol,stab,gik],{
 ricci:proj(r`$\mathrm{Ric}=\operatorname{diag}(-2,-1,0,1)/6$. Adding $I/2$ gives the derivation with eigenvalues $1,2,3,4$ divided by six.`,r`$\mathrm{Ric}=\operatorname{diag}(-2,-1,0,1)/6$。加上 $I/2$ 即得特征值为 $1,2,3,4$ 各除以六的导子。`),
 scalar:proj(r`$R=-1/3$, $|\mathrm{Ric}|^2=1/6$.`,r`$R=-1/3$，$|\mathrm{Ric}|^2=1/6$。`),
 stability:nilstab
 },{...ng,ric:'mixed',mode:'strict'});
add(140,'diagonal-solv-expander','homogeneous',['Trace-free diagonal extensions','无迹对角可解扩张'],r`\mathbb R^m\rtimes\mathbb R`,'m+1≥3','3+','Solvable','Jorge Lauret','2010',
 ['Take real coefficients with sum zero and sum of squares 1/2. This includes Sol in dimension three.','实系数之和为零，平方和为 1/2。三维时包括 Sol。'],alg,
 r`[T,e_i]=a_i e_i,\quad [e_i,e_j]=0,\quad D=\tfrac12 I_{\mathbb R^m}\oplus0`,[sol],{
 sectional:proj(r`$K(T,e_i)=-a_i^2$, $K(e_i,e_j)=-a_i a_j$ for $i\ne j$.`,r`$K(T,e_i)=-a_i^2$，$i\ne j$ 时 $K(e_i,e_j)=-a_i a_j$。`),
 scalar:proj(r`$R=-1/2$ and $\mathrm{Ric}$ vanishes on the abelian ideal.`,r`$R=-1/2$，且 $\mathrm{Ric}$ 在交换理想上为零。`)
 },{...ng,ric:'nonpositive'});
const higgs=ref('Lafuente & Thompson · Expanding Ricci solitons and Higgs bundles · Theorems A–C, Corollaries E–F, Proposition 6.6, Remark 6.8','2506.11362');
const affEq=r`\tau(h)=0,\qquad\operatorname{Ric}_B=-g_B/2+h^*g_{\rm sym}`;
const affM=['The equivariant harmonic map h records the fibre metrics. The horizontal distribution is a flat connection.','等变调和映射 h 编码纤维度量。水平分布给出平坦联络。'];
for(const [i,slug,en,zh,space,dim,fits,sym,u,v] of [
 [141,'hitchin-expander','Hitchin representations','Hitchin 表示',r`\widetilde\Sigma_g\times_\rho\mathbb R^k`,'k+2≥5','5+','Local ℝᵏ',r`For $k\ge3$ the Hitchin component for $\mathrm{SL}_k(\mathbb R)$ gives a family with $(2g-2)(k^2-1)$ real parameters over a closed surface of genus $g\ge2$.`,r`对 $k\ge3$，$\mathrm{SL}_k(\mathbb R)$ 的 Hitchin 分支在亏格 $g\ge2$ 的闭曲面上给出具有 $(2g-2)(k^2-1)$ 个实参数的族。`],
 [142,'higgs-four-expander','Four-dimensional Higgs bundle family','四维 Higgs 丛族',r`\widetilde\Sigma_g\times_\rho\mathbb R^2`,'4','4','Local ℝ²',r`For $g\ge3$, Corollary E yields $10g-14$ real parameters of non-gradient expanders with constant scalar curvature. None is locally homogeneous.`,r`当 $g\ge3$，推论 E 给出 $10g-14$ 个实参数的常标量曲率非梯度膨胀子，均非局部齐性。`],
 [143,'higgs-heisenberg-expander','Heisenberg extensions over surfaces','曲面上的 Heisenberg 扩张',r`\widetilde\Sigma_g\times_\rho H_3`,'5','5','Local H₃','With orientation-preserving monodromy, the Heisenberg examples correspond to affine plane-bundle examples over the same surface by central extension.','当单值作用保持定向时，Heisenberg 例子通过中心扩张对应同一曲面上的仿射平面丛例子。']
]){
 add(i,slug,'asymmetric',[en,zh],space,dim,fits,sym,'Lafuente & Thompson','2025',[u,v],affM,affEq,[higgs],{
 scalar:i===143?proj('The scalar curvature is a strictly negative constant by Remark 6.8.','由注 6.8，标量曲率为严格负常数。'):proj(r`$R=-\dim(B)/2=-1$ by Remark 6.8.`,r`由注 6.8，$R=-\dim(B)/2=-1$。`),
 infinity:proj('The nonzero constant scalar curvature rules out a smooth asymptotic cone.','非零常标量曲率排除了光滑渐近锥。'),
 rigidity:proj('Proposition 6.6 requires abelian fibres and a parallel fibre metric for a gradient representation.','由命题 6.6，梯度表示要求纤维为交换群，且纤维度量平行。')
 },{...pre,gradient:false,keywords:'Higgs bundle affine non-gradient monodromy constant scalar curvature'});
}
})();
