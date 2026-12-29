// Complete steady gradient solitons. Related constructions can intersect.
(()=>{
'use strict';
const t=String.raw;
const paper=(id,label,p)=>({label,url:'https://arxiv.org/'+(p?'pdf/':'abs/')+id+(p?'#page='+p:'')});
const refs={
 survey:paper('0908.2006','H.-D. Cao · Recent progress on Ricci solitons · §1',3),
 der:paper('1404.2390','A. Deruelle · Stability of noncompact steady and expanding gradient Ricci solitons · Theorem 1.5 and Corollary 1.7',4),
 wing:paper('2010.07272','Y. Lai · A family of 3D steady gradient solitons that are flying wings · Theorems 1.1, 1.4 and Corollaries 1.3, 1.5',2),
 sector:paper('2207.02714','Y. Lai · 3D flying wings for any asymptotic cones'),
 four:paper('2611.39905','Y. Deng · Classification of four-dimensional κ-noncollapsed steady gradient Ricci solitons with nonnegative sectional curvature · preprint'),
 phase:paper('2612.01639','H. Fang · Symmetry and uniqueness of four-dimensional steady Ricci solitons · preprint'),
 decay:paper('2611.40481','D. Han, A. G. Hebbar & N. Šešum · Geometry of symmetric 4D steady solitons · preprint'),
 xiao:paper('2612.05909','Y. Xiao · Scalar curvature estimates for noncollapsed gradient steady Ricci solitons with O(n−1)-symmetry · preprint'),
 lp:paper('2509.25081','L. Lavoyer & L. T. Peachey · Steady gradient Ricci solitons with O(p) × O(q) symmetry · Theorems 1.1–1.2',1),
 cll:paper('2510.23005','P.-Y. Chan, Y. Lai & M.-C. Lee · Higher-dimensional flying wing steady Ricci solitons · Theorems 1.1–1.2, Remark 6.1',2),
 ccl:paper('2403.04089','P.-Y. Chan, R. J. Conlon & Y. Lai · A family of Kähler flying wing steady Ricci solitons · Theorem A',3),
 lt:paper('2609.21472','L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · Theorem A, preprint'),
 ac:paper('2305.15626','V. Apostolov & C. Cifarelli · Hamiltonian 2-forms and new explicit Calabi–Yau metrics and gradient steady Kähler–Ricci solitons · Theorems 1.2, 1.4',2),
 min:paper('2411.04553','D. Min · The asymptotic behavior of the Taub–NUT type soliton of Apostolov and Cifarelli · Theorem 1.1',1),
 dwk:paper('0802.0759','A. Dancer & M. Wang · On Ricci solitons of cohomogeneity one · Theorem 3.20(i)',18),
 cd:paper('2006.03100','R. J. Conlon & A. Deruelle · Steady gradient Kähler–Ricci solitons on crepant resolutions of Calabi–Yau cones · Theorem A',3),
 bm:paper('1711.02019','O. Biquard & H. Macbeth · Steady Kähler–Ricci solitons on crepant resolutions of finite quotients of complex Euclidean space'),
 cf:paper('2410.23645','C. Cifarelli · Explicit complete Ricci-flat metrics and Kähler–Ricci solitons on direct sum bundles · Theorem B and Example 1.5',4),
 dw:paper('0806.4408','A. Dancer & M. Wang · Some new examples of non-Kähler Ricci solitons · Theorems 3.10 and 4.17, Proposition 4.18',7),
 bg:paper('1309.6140','M. Buzano, A. Dancer, M. Gallaugher & M. Wang · A family of steady Ricci solitons and Ricci-flat metrics · Theorems 4.3, 4.5, Remark 4.6'),
 ap:paper('1708.00161','A. Appleton · A family of non-collapsed steady Ricci solitons in even dimensions greater or equal to four · Theorems 1.2, 1.3 and 1.5',4),
 nut:paper('1708.00161','A. Appleton · A family of non-collapsed steady Ricci solitons · Theorem 8.1',22),
 law:paper('2611.10444','M. B. Law · Uniqueness and stability of Appleton’s solitons · preprint'),
 deng:paper('2611.08206','Y. Deng & G. Wang · Classification of cohomogeneity one steady gradient Ricci solitons in dimension four and five · preprint'),
 sto:paper('1511.04087','M. Stolarski · Steady Ricci solitons on complex line bundles'),
 butt:paper('2111.12807','T. Buttsworth · SU(2)-invariant steady gradient Ricci solitons on four-manifolds · Theorem 1',1),
 wink:paper('1706.09712','M. Wink · Cohomogeneity one Ricci solitons from Hopf fibrations · Theorems A–C',2),
 chi:paper('2411.00581','H. Chi · Non-shrinking Ricci solitons of cohomogeneity one from quaternionic Hopf fibration'),
 chiline:paper('2412.16907','H. Chi · Infinitely many non-collapsed steady Ricci solitons on complex line bundles')
};
function add(number,slug,family,name,space,dim,fits,symmetry,authors,year,source,summary,metric,formula,fields,opts={}){
 const id='ST'+number,{compact=false,kahler=family==='kahler',ric='unlisted',end=compact?'compact':'other',mode=kahler?'linear':'unlisted',related=[],keywords='',status}=opts;
 const sources=source.split(' ').map(k=>refs[k]);
 if(kahler&&!fields.stability){
  sources.push(refs.lt);
  fields.stability=[t`The Lavoyer–Thompson preprint gives linear stability on weighted symmetric tensors. It provides no positive spectral gap here.`,t`Lavoyer–Thompson 预印本给出加权对称张量上的线性稳定性。此处不据此断言正谱隙。`,[sources.length]];
 }
 for(const field of Object.values(fields))field[2]??=[1];
 window.ATLAS_DATA.push({id,slug,type:'steady',group:'steady',family,name,dim,fits,compact,kahler,space,spaceTex:space,symmetry,authors,year,summary,metric,formula,refs:[],keywords,related,...(status?{status}:{})});
 window.ATLAS_FACTS.push({id,mode,ric,end,fields,sources});
}
add(101,'steady-euclidean','classic',['Euclidean steady soliton','欧氏稳态孤立子'],t`\mathbb R^n`,'n≥1','1+','O(n) ⋉ ℝⁿ','Classical','—','survey',
 ['An affine potential gives a parallel soliton field. Keeping the Euclidean metric fixed, changing the slope changes the drift.','仿射势函数给出平行孤立子向量场。固定欧氏度量时，改变斜率会改变漂移项。'],
 ['The displayed symmetry is for the metric. For a nonzero slope, only rotations fixing the slope preserve the drift.','这里给出度量的对称群。若斜率非零，只有固定斜率的旋转才保持漂移。'],
 t`g=\sum_i dx_i^2,\qquad f=\langle a,x\rangle+b`,
 {scalar:[t`$R=0$ and $R+|\nabla f|^2=|a|^2$.`,t`$R=0$ 且 $R+|\nabla f|^2=|a|^2$。`,[]],
 sectional:['Every sectional curvature vanishes.','截面曲率恒为零。',[]],
 volume:[t`$\operatorname{Vol}B_s=\omega_n s^n$, where $\omega_n$ is the volume of the unit ball.`,t`$\operatorname{Vol}B_s=\omega_n s^n$，其中 $\omega_n$ 是单位球体积。`,[]],
 spectrum:[t`Multiplication by $e^{-f/2}$ conjugates $-\Delta_f$ to $-\Delta+|a|^2/4$ on unweighted Euclidean space. The spectrum is $[|a|^2/4,\infty)$.`,t`乘以 $e^{-f/2}$ 将 $-\Delta_f$ 共轭到无权欧氏空间上的 $-\Delta+|a|^2/4$，谱为 $[|a|^2/4,\infty)$。`,[]],
 stability:['The same conjugation applies componentwise to the tensor operator. There is a positive lower bound for its negative precisely when the slope is nonzero.','对张量算子逐分量作同一共轭。其负算子有正下界当且仅当斜率非零。',[]]},
 {ric:'flat',end:'flat',mode:'linear',kahler:null,keywords:'affine trivial flat 平坦 仿射',related:['gaussian-shrinker','gaussian-expander']});
add(102,'steady-compact-flat-ricci','classic',['Compact Ricci-flat metrics','紧致 Ricci 平坦度量'],t`M^n`,'n≥1','1+','—','Classical','—','survey',
 ['Every closed steady gradient soliton belongs to this class. Flat tori and K3 surfaces with Ricci-flat Kähler metrics are examples.','任意闭稳态梯度孤立子都属于此类。例子包括平坦环面以及带 Ricci 平坦 Kähler 度量的 K3 曲面。'],
 ['The contracted soliton equation makes the potential harmonic once the metric is Ricci-flat. Compactness then makes it constant.','Ricci 平坦时，取迹得势函数调和，再由紧致性知其为常数。'],
 t`\mathrm{Ric}=0,\qquad f=\mathrm{const}`,
 {scalar:[t`$R=0$ everywhere.`,t`$R$ 恒为零。`,[]],
 sectional:['In dimensions at most three Ricci-flatness forces flatness. The K3 example shows that this fails in dimension four.','维数不超过三时 Ricci 平坦推出平坦，四维 K3 曲面说明这一结论不再成立。',[]],
 rigidity:[t`Integrate $\Delta_fR=-2|\mathrm{Ric}|^2$ against $e^{-f}dV$ to obtain Ricci-flatness.`,t`将 $\Delta_fR=-2|\mathrm{Ric}|^2$ 关于 $e^{-f}dV$ 积分即得 Ricci 平坦性。`]},
 {compact:true,kahler:null,ric:'flat',keywords:'Calabi–Yau K3 torus compact trivial Yau',related:['steady-euclidean']});
add(103,'steady-cigar-line','classic',['Cigar × Euclidean space','雪茄与欧氏空间的乘积'],t`\mathbb R^2\times\mathbb R^q`,'q+2, q≥1','3+','O(2) × E(q)','Hamilton · product','—','survey wing',
 [t`Taking $q=1$ gives the pointed limit along either edge of a three-dimensional flying wing, with scale set by its angle.`,t`取 $q=1$ 得到三维飞翼沿翼缘的带点极限，其尺度由张角决定。`],
 ['Use distance s from the tip on the cigar factor and a constant potential on the Euclidean factor.','取雪茄因子上到尖点的距离 s，在欧氏因子上取常势函数。'],
 t`g=ds^2+\tanh^2 s\,d\theta^2+|dz|^2,\qquad f=-2\log\cosh s`,
 {scalar:[t`$R=4\operatorname{sech}^2s$. This is constant along any flat line at fixed $s$.`,t`$R=4\operatorname{sech}^2s$。固定 $s$ 时沿任意平直方向保持不变。`,[]],
 ricci:[t`Two eigenvalues are $2\operatorname{sech}^2s$, the other $q$ vanish.`,t`两个特征值为 $2\operatorname{sech}^2s$，其余 $q$ 个为零。`,[]],
 volume:[t`$\operatorname{Vol}B_r\asymp r^{q+1}$ by comparison with products of balls.`,t`与两因子上测地球的直积比较，得 $\operatorname{Vol}B_r\asymp r^{q+1}$。`,[]],
 use:['For q = 1 see the pointed limit in Lai, Corollary 1.5.','当 q = 1 时，见 Lai 推论 1.5 中的带点极限。',[2]]},
 {ric:'nonnegative',kahler:null,related:['hamilton-cigar','lai-sector']});
add(104,'steady-bryant-product','classic',['Bryant × Euclidean space','Bryant 与欧氏空间的乘积'],t`\mathbb R^p\times\mathbb R^q`,'p+q, p≥3, q≥1','4+','O(p) × E(q)','Bryant · product','—','survey four',
 ['The null directions are exactly the flat factor. In dimension four the product is the three-dimensional Bryant soliton times a line.','零 Ricci 方向恰好给出平直因子。四维时为三维 Bryant 孤立子与直线的乘积。'],
 ['Normalize the Bryant tip to scalar curvature one and pull its potential back to the product.','将 Bryant 尖点标量曲率归一到一，并将其势函数拉回乘积。'],
 t`g=g_{\rm Bry}^{(p)}+|dz|^2,\qquad f(x,z)=f_{\rm Bry}(x)`,
 {scalar:[t`$R=1$ along $\{0\}\times\mathbb R^q$. It decays only as the distance in the Bryant factor diverges.`,t`沿 $\{0\}\times\mathbb R^q$ 有 $R=1$。只有 Bryant 因子中的距离趋于无穷时它才衰减。`,[]],
 sectional:['Mixed two-planes are flat. Two-planes in the Bryant factor have positive curvature.','混合二平面平坦，Bryant 因子内部的二平面有正曲率。',[]],
 volume:[t`Ball comparison gives $\operatorname{Vol}B_r\asymp r^{q+(p+1)/2}$.`,t`由测地球比较得 $\operatorname{Vol}B_r\asymp r^{q+(p+1)/2}$。`,[]],
 rigidity:['This is the nonflat split model in Deng’s preprint on four-dimensional noncollapsed steady solitons with nonnegative sectional curvature.','Deng 关于四维非塌缩且截面曲率非负的稳态孤立子分类预印本给出此非平坦分裂模型。',[2]]},
 {ric:'nonnegative',related:['bryant','lai-noncollapsed']});

add(105,'lai-sector','asymmetric',['Lai · three-dimensional flying wings','Lai · 三维飞翼'],t`\mathbb R^3`,'3','3','ℤ₂ × O(2)','Yi Lai','2020–22','wing sector',
 [t`Every angle $0<\alpha<\pi$ occurs as the opening of a sector at infinity. These solitons are collapsed.`,t`无穷远扇形的张角可取任意 $0<\alpha<\pi$。这些孤立子是塌缩的。`],
 [t`Normalize $R(p)=1$ at the tip. Let $\Gamma$ be the geodesic fixed by the circle action.`,t`将尖点归一为 $R(p)=1$，令 $\Gamma$ 为圆周作用固定的测地线。`],
 t`\lim_{s\to\pm\infty}R(\Gamma(s))=\sin^2(\alpha/2)`,
 {scalar:['The edge limit is positive, so there is no uniform scalar curvature decay at infinity.','翼缘极限为正，故标量曲率在无穷远处不一致衰减。'],
 sectional:['The curvature operator is positive.','曲率算子正定。'],
 infinity:['The metric blow-down is a plane sector. Moving the base point out along the axis without rescaling gives a line times a cigar.','距离缩放极限是平面扇形。不缩放度量，沿轴将基点移至无穷远，得到直线与雪茄的乘积。',[1,2]]},
 {ric:'positive',related:['steady-cigar-line','lai-noncollapsed']});
add(106,'lai-noncollapsed','asymmetric',['Lai · noncollapsed axial solitons','Lai · 非塌缩轴对称族'],t`\mathbb R^n`,'n≥4','4+','ℤ₂ × O(n−1)','Yi Lai','2020','wing decay four phase xiao',
 ['Prescribe the ratio between the axial and transverse Ricci eigenvalues at the fixed point. The higher-dimensional examples are noncollapsed.','指定不动点处轴向与横向 Ricci 特征值之比。该高维构造非塌缩。'],
 [t`With $R(p)=1$ and ratio $a\in(0,1)$, tracing Ricci determines both eigenvalues.`,t`令 $R(p)=1$，比例为 $a\in(0,1)$，取迹即确定两个特征值。`],
 t`\operatorname{Ric}_p=\frac{\operatorname{diag}(a,1,\ldots,1)}{a+n-1}`,
 {sectional:['The curvature operator is positive.','曲率算子正定。'],
 scalar:[t`In dimension four $R\to0$ at infinity. With a tangent flow $S^{n-2}\times\mathbb R^2$ at infinity, Xiao’s preprint gives the sharp upper order $O(r^{-1}\log r)$.`,t`四维时 $R$ 在无穷远趋于零。若无穷远有切流 $S^{n-2}\times\mathbb R^2$，Xiao 预印本给出最优上界阶 $O(r^{-1}\log r)$。`,[2,5]],
 rigidity:['For four-dimensional noncollapsed steady solitons with positive curvature operator, Fang’s preprint classifies the normalized non-Bryant metrics by an intrinsic phase. Deng’s classification also treats the split cases.','对四维曲率算子正定的非塌缩稳态孤立子，Fang 预印本用内蕴相位分类归一化非 Bryant 度量。Deng 的分类也涵盖分裂情形。',[3,4]]},
 {ric:'positive',related:['bryant','lai-sector','chan-lai-lee']});
add(107,'chan-lai-lee','asymmetric',['Chan–Lai–Lee · prescribed Ricci eigenvalues','Chan–Lai–Lee · 指定 Ricci 特征值'],t`M^n`,'n≥4','4+','O(2) ⊆ Isom','P.-Y. Chan, Y. Lai & M.-C. Lee','2025','cll',
 [t`This $(n-2)$-parameter construction allows three or more distinct Ricci eigenvalues at a critical point.`,t`此 $(n-2)$ 参数构造容许临界点处 Ricci 张量有三个或更多不同的特征值。`],
 ['The largest eigenvalue occurs at least twice. Equal eigenvalue blocks give orthogonal symmetries.','最大特征值的重数至少为二。相等的特征值分组给出正交对称性。'],
 t`0\le\lambda_1\le\cdots\le\lambda_{n-1}=\lambda_n,\quad\sum_i\lambda_i=R(p)=1`,
 {ricci:['These are prescribed pointwise values at p. The curvature operator is nonnegative everywhere.','这是在 p 点指定的值。曲率算子处处非负。'],
 infinity:[t`For $2\le k\le n-2$ the authors construct an $(n-k-1)$-parameter noncollapsed subfamily with $O(k+1)$ symmetry.`,t`对 $2\le k\le n-2$，作者得到具有 $O(k+1)$ 对称性的 $(n-k-1)$ 参数非塌缩子族。`]},
 {ric:'other',kahler:null,status:'preprint',keywords:'higher dimensional flying wings 高维飞翼',related:['lai-noncollapsed','lavoyer-peachey']});
add(108,'lavoyer-peachey','asymmetric',['Lavoyer–Peachey · two orthogonal factors','Lavoyer–Peachey · 双正交群作用'],t`\mathbb R^{p+q}`,'p+q, p≥2, q≥2','4+','O(p) × O(q)','L. Lavoyer & L. T. Peachey','2025','lp',
 ['The invariant planes in the two factors at the vertex have a prescribed ratio of sectional curvatures.','顶点处两个因子内部平面的截面曲率之比可以指定。'],
 [t`Write $K_m$ for the curvature of a mixed two-plane. The scalar curvature follows by counting planes.`,t`以 $K_m$ 表示混合二平面曲率，按平面数求和得到标量曲率。`],
 t`K_p=\theta K_q,\quad 0<\theta<1,\quad R=p(p-1)K_p+q(q-1)K_q+2pqK_m`,
 {sectional:['The full curvature operator is positive.','完整曲率算子为正。'],
 infinity:[t`If the ideal boundary is a closed $p$-disk as in Remark 5.2, curvature rescaling along the $O(q)$-fixed set yields subsequential flow limits splitting $\mathbb R^p$. The disk condition is an additional hypothesis.`,t`若理想边界为注 5.2 所述的闭 $p$ 维盘，沿 $O(q)$ 不动点集按曲率缩放，流的子列极限分裂出 $\mathbb R^p$。闭盘条件为额外假设。`]},
 {ric:'positive',related:['chan-lai-lee']});
const Cm=t`\mathbb C^m`, m2='2m, m≥2';
add(109,'kahler-flying-wing','kahler',['Chan–Conlon–Lai · Kähler flying wings','Chan–Conlon–Lai · Kähler 飞翼'],Cm,m2,'4+even','U(1) × U(m−1)','P.-Y. Chan, R. J. Conlon & Y. Lai','2024','ccl',
 ['At one endpoint there is a cigar times a Cao soliton of one lower complex dimension. The other endpoint is Cao’s rotational soliton.','一端为雪茄与低一复维的 Cao 孤立子的乘积，另一端为旋转对称的 Cao 孤立子。'],
 ['Use the least sectional curvature at the critical point as parameter. The display describes the interior of the interval.','以临界点处最小截面曲率为参数。下式取参数区间内部。'],
 t`R(p)=1,\quad 0<\min_{\pi\subset T_pM}K(\pi)<\frac1{2m(m+1)}`,
 {sectional:[t`The curvature operator restricted to real $(1,1)$-forms is positive in the interior.`,t`区间内部，曲率算子限制在实 $(1,1)$ 形式上为正。`],
 volume:[t`The solitons are collapsed, with zero asymptotic volume ratio and $\operatorname{Vol} B_r\ge c r^m$ for large r.`,t`该族塌缩，渐近体积比为零，且大半径下 $\operatorname{Vol} B_r\ge c r^m$。`]},
 {ric:'positive',related:['cao-steady','ac-steady-cao','lai-sector']});
const ac='V. Apostolov & C. Cifarelli';
add(110,'ac-steady-cao','kahler',['Apostolov–Cifarelli · Cao type','Apostolov–Cifarelli · Cao 型'],Cm,m2,'4+even',t`$\prod_j U(d_j+1)$`,ac,'2023','ac',
 [t`An order-$\ell$ Hamiltonian two-form yields an $(\ell-1)$-parameter family of irreducible metrics for each partition. The case $\ell=1$ recovers Cao.`,t`每个分拆对应一个由 $\ell$ 阶 Hamilton 二形式构造的 $(\ell-1)$ 参数不可约度量族。$\ell=1$ 恢复 Cao 例子。`],
 ['Each summand records the complex dimension of a unitary block.','每一项给出一个酉群分块的复维数。'],
 t`m=\sum_{j=1}^{\ell}(d_j+1),\qquad d_j\ge0`,
 {volume:[t`$\operatorname{Vol} B_r\asymp r^m$.`,t`$\operatorname{Vol} B_r\asymp r^m$。`],
 sectional:[t`For $m=\ell=2$, sectional curvature is positive and scalar curvature attains its maximum at the origin.`,t`当 $m=\ell=2$ 时，截面曲率为正，标量曲率在原点取最大值。`]},
 {related:['cao-steady','ac-steady-nut','kahler-flying-wing']});
add(111,'ac-steady-nut','kahler',['Apostolov–Cifarelli · Taub–NUT type','Apostolov–Cifarelli · Taub–NUT 型'],Cm,m2,'4+even',t`$U(1)\times\prod_{j<\ell}U(d_j+1)$`,ac,'2023','ac min',
 [t`An $(\ell-1)$-parameter family contains an $(\ell-2)$-parameter Ricci-flat locus. In complex dimension two that locus is Taub–NUT.`,t`$(\ell-1)$ 参数族内含 $(\ell-2)$ 参数 Ricci 平坦子族，复二维时后者即 Taub–NUT。`],
 ['One complex direction is distinguished in this Hamiltonian two-form construction.','此 Hamilton 二形式构造中有一个特殊复方向。'],
 t`m=1+\sum_{j<\ell}(d_j+1),\qquad \ell\ge2,\quad d_j\ge0`,
 {volume:[t`Apostolov–Cifarelli report growth of order $r^{2m-1}$.`,t`Apostolov–Cifarelli 文中给出的体积增长阶为 $r^{2m-1}$。`],
 infinity:[t`Min identifies the unique asymptotic cone as $(\mathbb C^{m-1}/\Lambda)\times\mathbb R$, where $\Lambda$ is a closed subgroup of the block torus determined by the parameters.`,t`Min 确定唯一渐近锥为 $(\mathbb C^{m-1}/\Lambda)\times\mathbb R$，其中 $\Lambda$ 是依赖参数的分块环面闭子群。`,[2]]},
 {ric:'other',related:['ac-steady-cao','appleton-steady-nut']});

const cigarEnd={
 infinity:['The circular direction stays of bounded size. The remaining orbit lengths grow like the square root of distance.','圆方向的长度保持有界，其余轨道方向长度按距离平方根增长。'],
 volume:[t`In complex dimension $m$, $\operatorname{Vol} B_s\asymp s^m$.`,t`复维数为 $m$ 时，$\operatorname{Vol} B_s\asymp s^m$。`]
};
add(112,'cao-steady-canonical','kahler',['Cao · canonical bundle of projective space','Cao · 射影空间的典范丛'],t`K_{\mathbb{CP}^{m-1}}`,m2,'4+even','U(m)','H.-D. Cao','1996','survey dwk cd',
 [t`The zero section resolves the scalar quotient singularity of $\mathbb C^m/\mathbb Z_m$. The case $m=2$ lives on the cotangent bundle of the two-sphere.`,t`零截面消解标量商 $\mathbb C^m/\mathbb Z_m$ 的奇点。$m=2$ 时底光滑流形是二球面的余切丛。`],
 ['The circle fixes the zero section, where the radial potential has zero gradient. Normalize scalar curvature there to one.','圆作用固定零截面，径向势函数在此梯度为零。将此处的标量曲率归一为一。'],
 t`K_{\mathbb{CP}^{m-1}}=\mathcal O(-m),\qquad R+|\nabla f|^2=1`,
 {ricci:[t`At the zero section Ricci vanishes on tangent directions. Normal circle symmetry and the trace give two normal eigenvalues $1/2$.`,t`在零截面切向上 Ricci 为零。由法向圆对称性和取迹得到两个法向特征值均为 $1/2$。`,[1,2]],
 infinity:[...cigarEnd.infinity,[2,3]],volume:[...cigarEnd.volume,[2,3]]},
 {related:['cao-steady','dw-steady-bundle','appleton-steady-four']});
add(113,'dw-steady-bundle','kahler',['Dancer–Wang · equal summands','Dancer–Wang · 同次直和丛'],t`L^{\oplus a}\to \prod_i B_i`,m2,'4+even','S¹','A. Dancer & M. Wang','2008','dwk',
 [t`The factors $B_i$ are Kähler–Einstein Fano manifolds. For $b$ factors the construction gives a $b$-parameter steady family.`,t`各 $B_i$ 是 Kähler–Einstein Fano 流形。若有 $b$ 个因子，构造给出 $b$ 参数的稳态族。`],
 [t`Let $c_1(B_i)=p_i\eta_i$ with $\eta_i$ primitive, and $c_1(L)=\sum_iq_i\eta_i$ on the product. The scalar circle acts in the fibers.`,t`设 $c_1(B_i)=p_i\eta_i$，其中 $\eta_i$ 为本原类，乘积上 $c_1(L)=\sum_iq_i\eta_i$。圆群在纤维中作标量作用。`],
 t`-a q_i=p_i,\qquad m=a+\sum_i\dim_{\mathbb C}B_i`,
 {...cigarEnd,ricci:['At the zero section the radial potential is critical, so its Hessian and Ricci both vanish on tangent vectors there.','零截面是径向势函数的临界子流形，因此 Hessian 与 Ricci 在其切向上均为零。']},
 {related:['cao-steady-canonical','steady-conifold','cifarelli-steady-two']});
const cdFields={infinity:[t`For distance $s$ the full curvature satisfies $|\mathrm{Rm}|=O(s^{-1})$. The end has cigar–paraboloid geometry.`,t`按测地距离 $s$ 计，全曲率满足 $|\mathrm{Rm}|=O(s^{-1})$。末端为雪茄与抛物面结合的几何。`],
 volume:[t`$\operatorname{Vol} B_s\asymp s^m$. The model grows in $2m-2$ transverse directions at rate $\sqrt{s}$.`,t`$\operatorname{Vol} B_s\asymp s^m$。模型有 $2m-2$ 个横向方向按 $\sqrt{s}$ 增长。`]};
add(114,'conlon-deruelle-steady','kahler',['Conlon–Deruelle · Calabi–Yau cone resolutions','Conlon–Deruelle · Calabi–Yau 锥的消解'],t`M\longrightarrow C(Y)`,m2,'4+even','Reeb torus','R. J. Conlon & A. Deruelle','2020','cd',
 ['Take a Calabi–Yau cone with trivial canonical bundle and a crepant resolution to which the Reeb torus lifts. Every Kähler class contains a steady soliton.','取典范丛平凡的 Calabi–Yau 锥及其允许 Reeb 环面作用提升的保典范消解。每个 Kähler 类中都存在稳态孤立子。'],
 [t`For cone radius $r$, the leading Kähler form at infinity is given below. The resolved soliton is not asymptotic to the original cone metric.`,t`以 $r$ 表示锥半径，末端 Kähler 形式的主项如下。消解后的稳态孤立子不渐近于原锥度量。`],
 t`t=\log r^2,\qquad \widehat\omega=\frac{i}{2}\partial\bar\partial\left(\frac{mt^2}{2}\right)`,
 {...cdFields,rigidity:['Uniqueness is up to the flow of the lifted radial field for fixed Kähler class, prescribed field, invariance and decay as in Theorem A.','在定理 A 指定的 Kähler 类、向量场、不变性和衰减条件下，模提升的径向向量场之流唯一。']},
 {related:['biquard-macbeth-steady','steady-conifold']});
add(115,'biquard-macbeth-steady','kahler',['Biquard–Macbeth · quotient resolutions','Biquard–Macbeth · 有限商的消解'],t`M\to\mathbb C^m/G`,m2,'4+even','S¹','O. Biquard & H. Macbeth','2017','bm cd',
 [t`Start with a finite subgroup $G\subset SU(m)$ acting freely away from the origin and an equivariant crepant resolution.`,t`取原点外自由作用的有限子群 $G\subset SU(m)$，并取等变的保典范消解。`],
 ['The scalar circle lifts over the exceptional set. In the scalar cyclic case the resolution can be written explicitly.','标量圆作用提升到例外集之上。标量循环群情形可显式写出消解。'],
 t`G=\mathbb Z_m:\qquad K_{\mathbb{CP}^{m-1}}\longrightarrow\mathbb C^m/\mathbb Z_m`,
 {infinity:[...cdFields.infinity,[2]],volume:[...cdFields.volume,[2]],rigidity:['The Conlon–Deruelle theorem covers the equivariant cone setting and allows arbitrary Kähler classes.','Conlon–Deruelle 定理涵盖这一等变锥情形，并允许任意 Kähler 类。',[2]]},
 {related:['conlon-deruelle-steady','cao-steady-canonical']});
add(116,'steady-conifold','kahler',['Resolved conifold · two steady constructions','小消解锥上的两种稳态构造'],t`\mathcal O(-1)^{\oplus2}\to\mathbb{CP}^1`,'6','6','T²','Dancer–Wang, Conlon–Deruelle, Cifarelli','2008–24','dwk cd cf',
 ['Two different volume exponents occur on the same complex manifold. The equal-summand and Hamiltonian two-form constructions give distinct metrics.','同一复流形上出现两个不同的体积增长指数。等次直和丛构造与 Hamilton 二形式构造给出不同度量。'],
 ['The bundle has rank two and its determinant is the canonical bundle of the base.','向量丛的秩为二，其行列式丛等于底空间的典范丛。'],
 t`\det E=\mathcal O(-2),\qquad K_{\mathrm{Tot}(E)}\cong\mathcal O`,
 {volume:[t`The Dancer–Wang construction gives growth $s^3$. Cifarelli, Example 1.5, gives $s^{10/3}$ in a one-parameter steady family.`,t`Dancer–Wang 构造给出 $s^3$ 阶增长，Cifarelli 的例 1.5 给出 $s^{10/3}$ 阶增长的单参数稳态族。`,[1,3]],
 rigidity:['Volume growth separates the two families even up to scaling. Uniqueness results requiring prescribed asymptotics are consistent with this.','体积增长指数在缩放下不变，故两族不同。这与预设渐近条件的唯一性结果相容。',[2,3]]},
 {related:['dw-steady-bundle','cifarelli-steady-two']});
for(const three of [false,true]){
 const label=three?['Cifarelli · three summand groups','Cifarelli · 三组直和项']:['Cifarelli · two summand groups','Cifarelli · 两组直和项'];
 add(three?118:117,three?'cifarelli-steady-three':'cifarelli-steady-two','kahler',label,
 three?t`(L^a)^{\oplus u}\oplus (L^b)^{\oplus v}\oplus L^c`:t`(L^a)^{\oplus u}\oplus L^b`,
 three?'2m, m≥6':'2m, m≥3',three?'12+even':'6+even',three?'T³':'T²','C. Cifarelli','2024','cf',
 [t`On a Kähler–Einstein Fano base $B$ with $L^{i_B}=K_B$, the total space carries a one-parameter family of steady metrics. The exponents and multiplicities are positive integers.`,t`设 $B$ 是 Kähler–Einstein Fano 底空间，$L^{i_B}=K_B$。全空间上存在单参数稳态族，指数与重数均取正整数。`],
 ['The determinant condition is equivalent to triviality of the canonical bundle upstairs.','行列式条件等价于全空间典范丛平凡。'],
 three?t`ua+vb+c=i_B,\qquad a>b,\qquad m=\dim_{\mathbb C}B+u+v+1`:t`ua+b=i_B,\qquad m=\dim_{\mathbb C}B+u+1`,
 {volume:[t`The steady metrics have volume growth of order $s^{(4m-2)/3}$. The Ricci-flat construction on the same bundle has order $s^{2m-1}$.`,t`稳态度量的体积增长阶为 $s^{(4m-2)/3}$，同一丛上另一 Ricci 平坦构造的增长阶为 $s^{2m-1}$。`],
 use:three?[t`For $B=\mathbb{CP}^3$ choose $(a,b,c)=(2,1,1)$, $u=v=1$. Then $m=6$.`,t`取 $B=\mathbb{CP}^3$，$(a,b,c)=(2,1,1)$，$u=v=1$，则 $m=6$。`]:[t`For $B=\mathbb{CP}^2$ choose $(a,b)=(2,1)$ and $u=1$. Then $m=4$.`,t`取 $B=\mathbb{CP}^2$，$(a,b)=(2,1)$，$u=1$，则 $m=4$。`]},
 {related:['steady-conifold','dw-steady-bundle']});
}

for(const circle of [false,true]){
 add(circle?120:119,circle?'bdgw-steady':'ivey-dancer-wang','cohom',
 circle?['Buzano–Dancer–Gallaugher–Wang · circle collapse','Buzano–Dancer–Gallaugher–Wang · 圆纤维塌缩']:['Ivey–Dancer–Wang · multiple warping','Ivey–Dancer–Wang · 多重翘曲'],
 circle?t`\mathbb R^2\times\prod_i M_i`:t`\mathbb R^{d+1}\times\prod_i M_i`,
 circle?'n≥4':'n≥5',circle?'4+':'5+',circle?'O(2)':'O(d+1)',
 circle?'M. Buzano, A. Dancer, M. Gallaugher & M. Wang':'T. Ivey, A. Dancer & M. Wang',circle?'2013':'2008',circle?'bg wink':'dw deng',
 [t`Take $k\ge1$ closed positive Einstein factors $M_i$. The regular levels carry a round sphere and one scale function for each factor.`,t`取 $k\ge1$ 个正 Einstein 闭流形 $M_i$。正则水平集带一个圆球面和每个因子各自的尺度函数。`],
 circle?['The collapsing sphere is a circle of asymptotically constant radius.','塌缩的球面是一维圆，半径在无穷远趋于正常数。']:[t`The collapsing sphere has dimension $d\ge2$. In real dimension five the base can be a two-sphere with $d=2$.`,t`塌缩的球面维数 $d\ge2$。实五维时可取 $d=2$，底为二球面。`],
 t`g=ds^2+a(s)^2g_{S^d}+\sum_i b_i(s)^2g_i`+(circle?t`,\quad d=1`:''),
 {ricci:['Ricci is nonnegative. It vanishes in directions tangent to the critical submanifold at zero radius.','Ricci 非负。半径为零时，临界子流形切向上的 Ricci 为零。'],
 sectional:[t`Two distinct Einstein factors give negative mixed curvatures $-b'_i b'_j/(b_i b_j)$ on the regular part.`,t`若有两个不同的 Einstein 因子，则正则部分对应的混合曲率 $-b'_i b'_j/(b_i b_j)$ 为负。`],
 volume:circle?[t`Each $b_i$ grows like $\sqrt{s}$, so $\operatorname{Vol}B_s\asymp s^{n/2}$.`,t`各 $b_i$ 均按 $\sqrt{s}$ 增长，故 $\operatorname{Vol}B_s\asymp s^{n/2}$。`]:[t`All radii grow like $\sqrt{s}$ and $\operatorname{Vol} B_s\asymp s^{(n+1)/2}$.`,t`所有半径均按 $\sqrt{s}$ 增长，且 $\operatorname{Vol}B_s\asymp s^{(n+1)/2}$。`],
 ...(!circle?{rigidity:['The Deng–Wang preprint identifies the Ivey–Dancer–Wang and Bryant models in its five-dimensional non-Ricci-flat, noncollapsed cohomogeneity-one classification up to finite covers.','Deng–Wang 预印本在五维非 Ricci 平坦、非塌缩、余齐性一的情形下，得到有限覆盖后的 Ivey–Dancer–Wang 与 Bryant 分类。',[2]]}:{})},
 {ric:'nonnegative',related:[circle?'ivey-dancer-wang':'bdgw-steady','bryant']});
}
const boltRicci=[t`With $R=1$ on the zero section, Ricci vanishes tangentially and has eigenvalue $1/2$ on the normal plane by the circle symmetry.`,t`令零截面上 $R=1$，由临界子流形性质与法向圆作用可知，切向 Ricci 为零，法向平面上的特征值为 $1/2$。`];
const parab=[t`In real dimension $n$ the orbit metric is asymptotic to $s h$ for a fixed metric $h$. Thus $\operatorname{Vol}B_s\asymp s^{(n+1)/2}$.`,t`实维数为 $n$ 时，轨道度量渐近于 $s h$，其中 $h$ 是固定度量。故 $\operatorname{Vol} B_s\asymp s^{(n+1)/2}$。`];
const boltMetric=t`g=ds^2+a(s)^2\eta^2+b(s)^2g_B,\qquad a(0)=0,\quad b(0)>0`;
for(const four of [true,false]){
 add(four?121:122,four?'appleton-steady-four':'appleton-steady-bundle','cohom',
 four?['Appleton · four-dimensional line bundles','Appleton · 四维线丛']:['Appleton · higher-dimensional line bundles','Appleton · 高维线丛'],
 four?t`\mathcal O_{\mathbb{CP}^1}(-k)`:t`L_k\to B^m`,four?'4':'2m+2, m≥2',four?'4':'6+even',four?'U(2)':'U(1)','A. Appleton','2017',four?'ap law deng':'ap law',
 four?[t`For every $k\ge3$ there is a noncollapsed steady metric with principal orbits $S^3/\mathbb Z_k$ and a central two-sphere.`,t`每个 $k\ge3$ 都给出非塌缩稳态度量，主轨道为 $S^3/\mathbb Z_k$，中心为二球面。`]:[t`Let $B$ be Kähler–Einstein Fano with $c_1(B)=p\sigma$ for primitive $\sigma$. Take $c_1(L_k)=k\sigma$ up to sign, $k>p$. For $\mathbb{CP}^m$ this requires $k>m+1$.`,t`设 $B$ 为 Kähler–Einstein Fano，$c_1(B)=p\sigma$，其中 $\sigma$ 为本原类。线丛第一陈类取 $\pm k\sigma$，$k>p$。当底为 $\mathbb{CP}^m$ 时要求 $k>m+1$。`],
 ['A circle collapses at the zero section. Both the circle and the horizontal radius grow like the square root of distance at infinity.','圆在零截面塌缩。末端的圆半径和水平方向尺度均按距离平方根增长。'],boltMetric,
 {ricci:boltRicci,volume:parab,
 rigidity:['Law proves uniqueness up to scaling within the noncollapsed Appleton ansatz.','Law 证明了非塌缩 Appleton 设定下模缩放的唯一性。',four?[2,3]:[2]],
 ...(four?{stability:['Law’s preprint proves strict linear stability and deduces dynamical stability under the perturbation hypotheses of Deruelle.','Law 预印本证明严格线性稳定，并在 Deruelle 的扰动条件下推出动力学稳定。',[2]]}:{})},
 {mode:four?'strict':'unlisted',related:four?['buttsworth-steady','cao-steady-canonical']:['chi-steady-line','stolarski-steady']});
}
add(123,'appleton-steady-nut','cohom',['Appleton · Taub–NUT-like solitons','Appleton · 类 Taub–NUT 族'],t`\mathbb R^{2m}`,m2,'4+even','U(m)','A. Appleton','2017','nut',
 ['Both Hopf radii vanish at a point. The Hopf circles remain bounded at infinity while the horizontal radius grows.','Hopf 两个方向的半径同时在一点消失。无穷远处 Hopf 圆保持有界，水平尺度增长。'],
 [t`Write $a_0=a'''(0)$ and $b_0=b'''(0)$ for the vertical and horizontal radii. The two first derivatives at zero are one.`,t`竖直和水平半径的三阶初值记为 $a_0=a'''(0)$ 与 $b_0=b'''(0)$，两者的一阶初值均为一。`],
 t`a_0<b_0,\qquad f''(0)=a_0+(2m-2)b_0<0`,
 {scalar:[t`$R(0)=-2m f''(0)$.`,t`$R(0)=-2m f''(0)$。`],
 volume:[t`$a\to A>0$, $b\sim B\sqrt s$ and $\operatorname{Vol} B_s\asymp s^m$.`,t`$a\to A>0$，$b\sim B\sqrt s$，故 $\operatorname{Vol} B_s\asymp s^m$。`],
 use:[t`The boundary $a_0=b_0$ with negative $f''(0)$ gives Bryant. Vanishing $f''(0)$ gives the Ricci-flat boundary.`,t`在 $a_0=b_0$ 且 $f''(0)<0$ 的边界得到 Bryant。$f''(0)=0$ 是 Ricci 平坦边界。`]},
 {kahler:null,related:['cao-steady','ac-steady-nut','bryant']});
add(124,'stolarski-steady','cohom',['Stolarski · circle bundles over Fano bases','Stolarski · Fano 底上的圆丛'],t`L\to B^m`,'2m+2, m≥1','4+even','U(1)','M. Stolarski','2015','sto wink',
 ['The line bundle has first Chern class proportional to that of a positive Kähler–Einstein base. The construction supplies a one-parameter family.','线丛第一陈类与正 Kähler–Einstein 底的第一陈类成比例。该构造给出单参数族。'],
 ['The vertical radius collapses at the zero section. The horizontal metric there stays nondegenerate.','竖直半径在零截面塌缩，水平度量在此保持非退化。'],boltMetric,
 {ricci:boltRicci,use:['Outside the canonical bundle the resulting metrics are non-Kähler. Wink’s Theorem B treats a range of these bundles by a different ODE argument.','除典范丛情形外，所得度量非 Kähler。Wink 定理 B 用另一种常微分方程方法处理其中部分线丛。',[1,2]]},
 {kahler:null,related:['appleton-steady-bundle','cao-steady-canonical']});
add(125,'buttsworth-steady','cohom',['Buttsworth · triaxial solitons','Buttsworth · 三轴不等长族'],t`\mathcal O_{\mathbb{CP}^1}(-4)`,'4','4','SU(2)','T. Buttsworth','2021','butt deng',
 ['A one-parameter family on the disk bundle of Euler number −4 breaks the standard U(2) symmetry of Appleton’s construction.','Euler 数为 −4 的平面丛上有一个单参数族，破坏了 Appleton 构造的标准 U(2) 对称性。'],
 [t`On the regular orbits $SU(2)/\mathbb Z_4$ use the diagonal invariant metric, with three separate radius functions.`,t`在正则轨道 $SU(2)/\mathbb Z_4$ 上用对角不变度量，允许三个不同的半径函数。`],
 t`g=ds^2+\sum_{i=1}^3a_i(s)^2\sigma_i^2`,
 {use:['The proof perturbs the noncollapsed Appleton model by topological degree. Noncollapse of the initial model is not a conclusion about the perturbations.','证明通过拓扑度扰动非塌缩的 Appleton 模型。初始模型的非塌缩性不能直接传给扰动。'],
 rigidity:['Compare with the Deng–Wang classification, which requires noncollapse.','可与 Deng–Wang 的分类对比，该分类要求非塌缩。',[2]]},
 {related:['appleton-steady-four']});

for(const [number,slug,name,space,dim,fits,symmetry,orbit,d] of [
 [126,'wink-hp',['Wink · quaternionic Hopf bundle','Wink · 四元数 Hopf 丛'],t`\mathbb{HP}^{m+1}\setminus\{p\}`,'4m+4, m≥1','8+4','Sp(1) × Sp(m+1)',t`S^{4m+3}`,3],
 [127,'wink-twistor',['Wink · twistor sphere bundle','Wink · 扭量球丛'],t`\mathrm{Sp}(m+1)\times_{\mathrm{Sp}(1)\times\mathrm{Sp}(m)}\mathbb R^3`,'4m+3, m≥3','15+3mod4','Sp(m+1)',t`\mathbb{CP}^{2m+1}`,2],
 [128,'wink-cayley',['Wink · punctured Cayley plane','Wink · 去点 Cayley 平面'],t`\mathbb{OP}^2\setminus\{p\}`,'16','16','Spin(9)',t`S^{15}`,7]
]){
 const B=d===7?'S^8':t`\mathbb{HP}^m`;
 add(number,slug,'cohom',name,space,dim,fits,symmetry,'M. Wink','2017','wink',
 [t`The regular orbit $${orbit}$ fibers over the singular orbit $${B}$ with fiber $S^${d}$. Wink constructs a one-parameter family up to homothety.`,t`正则轨道 $${orbit}$ 以 $S^${d}$ 为纤维，以奇异轨道 $${B}$ 为底。Wink 得到模缩放的单参数族。`],
 ['In the two-summand invariant metric the vertical sphere collapses. The base metric stays nondegenerate.','两分量不变度量中竖直球面塌缩，底度量保持非退化。'],
 t`g=ds^2+a(s)^2g_V+b(s)^2g_H,\qquad a(0)=0,\ b(0)>0`,
 {volume:parab,infinity:['The steady branch is noncollapsed and asymptotically paraboloidal.','稳态分支非塌缩且渐近于抛物面。'],
 ricci:[t`At the singular orbit normalize $R=1$. Ricci has tangent eigenvalue zero and normal eigenvalue $1/${d+1}$ by radial symmetry and trace.`,t`在奇异轨道归一化 $R=1$。由径向对称性和取迹可知，Ricci 切向特征值为零，法向特征值为 $1/${d+1}$。`]},
 {related:d===7?['chi-octonion']:['chi-quaternion','wink-cayley']});
}
for(const oct of [false,true]){
 const base=oct?'S^8':t`\mathbb{HP}^m`,orbit=oct?'S^{15}':'S^{4m+3}',fib=oct?'S^7':'S^3';
 add(oct?130:129,oct?'chi-octonion':'chi-quaternion','cohom',
 oct?['Chi · Bourguignon–Karcher asymptotics','Chi · Bourguignon–Karcher 球面渐近族']:['Chi · Jensen asymptotics','Chi · Jensen 球面渐近族'],
 oct?t`\mathbb O^2`:t`\mathbb H^{m+1}`,oct?'16':'4m+4, m≥1',oct?'16':'8+4',oct?'Spin(9)':'Sp(m+1)','H. Chi','2024','chi',
 [t`The asymptotically paraboloidal steady branch is a one-parameter family on Euclidean space. The asymptotic cross section is a squashed Einstein sphere.`,t`此渐近抛物面稳态分支给出欧氏空间上的单参数族。渐近横截面为压缩的 Einstein 球面。`],
 oct?['The singular orbit here is a point, unlike the punctured Cayley plane.','此处奇异轨道为一点，与去点 Cayley 平面的情形不同。']:[t`Chi also constructs a Jensen-asymptotic family on $\mathbb{HP}^{m+1}\setminus\{p\}$ with singular orbit $\mathbb{HP}^m$.`,t`Chi 还在 $\mathbb{HP}^{m+1}\setminus\{p\}$ 上构造 Jensen 渐近族，其奇异轨道为 $\mathbb{HP}^m$。`],
 t`${fib}\longrightarrow ${orbit}\longrightarrow ${base},\qquad g\sim ds^2+s h`,
 {volume:parab,infinity:['The asymptotically paraboloidal family is noncollapsed.','该渐近抛物面族非塌缩。']},
 {related:oct?['wink-cayley']:['wink-hp','chi-steady-line']});
}
add(131,'chi-steady-line','cohom',['Chi · odd-dimensional projective bases','Chi · 奇复维射影底'],t`\mathcal O(k)\to\mathbb{CP}^{2m+1}`,'4m+4, m≥1','8+4','Sp(m+1)','H. Chi','2024','chiline',
 [t`For every $k\ge3$ the family contains infinitely many asymptotically paraboloidal steady metrics. The metric on the base need not be Kähler–Einstein.`,t`每个 $k\ge3$ 都有无穷多个渐近抛物面稳态度量。底度量不必是 Kähler–Einstein。`],
 ['The orbit structure comes from the circle fibration of a lens space over a twistor space.','轨道结构来自透镜空间到扭量空间的圆纤维化。'],
 t`S^1\to S^{4m+3}/\mathbb Z_k\to\mathbb{CP}^{2m+1}\to\mathbb{HP}^m`,
 {volume:parab,use:[t`For $3\le k\le 2m+1$ Chi also obtains an asymptotically conical Ricci-flat metric. The steady branch considered here is noncollapsed.`,t`当 $3\le k\le 2m+1$ 时，Chi 还得到一个渐近锥 Ricci 平坦度量。这里的稳态分支非塌缩。`]},
 {related:['appleton-steady-bundle','chi-quaternion']});
})();
