/* Complete smooth gradient shrinkers. A record is a metric, family, or construction.
 * References are local to a record. Numbering starts at 1. */
(()=>{
const r=String.raw;
const paper=(id,label)=>({label,url:'https://arxiv.org/pdf/'+id});
const pw=paper('0710.3174','Petersen & Wylie · Rigidity of gradient Ricci solitons');
const ch=paper('1304.2697','Cao & He · Linear stability of Perelman’s ν-entropy on symmetric spaces of compact type · Theorems 1.1, 4.3 and tables');
const hall=paper('0902.2805','Hall · Computing Perelman’s ν-functional · Proposition 2.1 and Corollary 2.3');
const hm=paper('1008.1023','Hall & Murphy · On the linear stability of Kähler–Ricci solitons · Theorem 1.1');
const lw=paper('2301.09784','Li & Wang · On Kähler Ricci shrinker surfaces · Theorems 1.1–1.2 and Table 1');
const ko=paper('1408.6751','Kröncke · Rigidity and infinitesimal deformability of Ricci solitons · §§3, 6');
const nne=paper('2511.15885','Naff & Ozuch · Linear stability and instability of Kähler Ricci solitons · Appendix A, Table 1');
const add=d=>window.CENSUS.push(d);
function ein(d){
 const a=d.dim==='4'?'2':'n/2';
 const F={
 scalar:[r`$R=${a}$ everywhere, $|\operatorname{Ric}|^2=n/4$.`,r`恒有 $R=${a}$、$|\operatorname{Ric}|^2=n/4$。`,[]],
 ricci:[r`All $n$ eigenvalues are $1/2$. The normalized potential is $F=n/2$.`,r`全部 $n$ 个特征值均为 $1/2$，归一化势为 $F=n/2$。`,[]],
 ...(d.slug==='positive-einstein'?{
 volume:[r`$\operatorname{Vol}(g)=(2\lambda_0)^{n/2}\operatorname{Vol}(g_0)$ if $\operatorname{Ric}(g_0)=\lambda_0g_0$.`,r`若 $\operatorname{Ric}(g_0)=\lambda_0 g_0$，则 $\operatorname{Vol}(g)=(2\lambda_0)^{n/2}\operatorname{Vol}(g_0)$。`,[]],
 entropy:[r`$\Theta=(4\pi e)^{-n/2}\operatorname{Vol}(g)$ and $\nu=\log\Theta$.`,r`$\Theta=(4\pi e)^{-n/2}\operatorname{Vol}(g)$，$\nu=\log\Theta$。`,[]],
 spectrum:[r`On functions $-\Delta_f=-\Delta$. Any nonconstant eigenfunction with eigenvalue $\sigma<1$ gives a positive conformal direction modulo gauge unless its Hessian is pure trace.`,r`函数算子 $-\Delta_f=-\Delta$。非常数本征函数若满足 $\sigma<1$ 且 Hessian 不为纯迹，则给出一个模规范的正变分方向。`,[d.sources.length+1]],
 }:{}),
 ...d.fields};
 add({group:'einstein',year:'—',fits:'2+',dim:'n≥2',symmetry:'—',kahler:null,compact:true,ric:'positive',
 metric:[r`Rescale a positive Einstein metric to Einstein constant $1/2$ and take a constant potential.`,r`将正 Einstein 度量归一化到 Einstein 常数 $1/2$，取常势。`],
 formula:r`\operatorname{Ric}(g_0)=\lambda_0g_0,\quad g=2\lambda_0g_0,\quad F=n/2`,...d,fields:F,sources:[...d.sources,ch]});
}
ein({slug:'positive-einstein',name:['Positive Einstein metrics','正 Einstein 度量'],space:'N^n',authors:'Classical',keywords:'trivial compact Einstein irreducible Fano',summary:['Every complete positive Einstein metric defines a shrinking soliton. Myers’ theorem gives compactness. The entries below specialize this class.','每个完备正 Einstein 度量都定义一个收缩子，由 Myers 定理可知其紧致。以下条目细分这一类。'],fields:{
 sectional:[r`For $n\ge3$, $|\mathrm{Rm}|^2=|W|^2+n/(2(n-1))$. The average of sectional curvatures through each given unit vector is $1/(2(n-1))$.`,r`当 $n\ge3$ 时，$|\mathrm{Rm}|^2=|W|^2+n/(2(n-1))$。过任一给定单位向量的截面曲率平均为 $1/(2(n-1))$。`,[]],
 index:[r`For a nonspherical compact Einstein metric, add the TT eigenvalue count of $L$ above zero to the multiplicities of scalar eigenvalues in $(0,1)$. TT means divergence free and trace free.`,r`对非圆球的紧 Einstein 度量，将 $L$ 在无散无迹张量上的正特征值重数和与函数谱在 $(0,1)$ 内的重数和相加。`,[2]],
 nullity:[r`In dimension $n>2$, add the TT kernel dimension to the multiplicity of the function eigenvalue $1$. A representative for the latter is $ug+2\nabla^2u$.`,r`当 $n>2$ 时，零度等于无散无迹核维数加上函数特征值 $1$ 的重数。后者对应的代表为 $ug+2\nabla^2u$。`,[2]]},sources:[pw,ko]});
ein({slug:'sphere',name:['Round sphere','圆球面'],space:'S^n',symmetry:'O(n+1)',authors:'Classical',keywords:'round sphere space form',mode:'strict',
 summary:[r`The simply connected space form of constant positive curvature. A Kähler structure is possible only for $n=2$.`,r`单连通正常曲率空间形式。仅 $n=2$ 时可为 Kähler。`],
 formula:r`a=\sqrt{2(n-1)},\quad g=a^2g_{S^n(1)},\quad F=n/2`,fields:{
 sectional:[r`$K=1/(2(n-1))$, $|\mathrm{Rm}|^2=n/(2(n-1))$ and $\operatorname{diam}=\pi\sqrt{2(n-1)}$.`,r`$K=1/(2(n-1))$，$|\mathrm{Rm}|^2=n/(2(n-1))$，直径为 $\pi\sqrt{2(n-1)}$。`,[]],
 volume:[r`$2\pi^{(n+1)/2}[2(n-1)]^{n/2}/\Gamma((n+1)/2)$.`,r`$2\pi^{(n+1)/2}[2(n-1)]^{n/2}/\Gamma((n+1)/2)$。`,[]],
 spectrum:[r`$\sigma_\ell=\ell(\ell+n-1)/(2(n-1))$. The first harmonics multiply $g$ to give Lie derivatives. On the trace-free part $L=\Delta-1/(n-1)$.`,r`$\sigma_\ell=\ell(\ell+n-1)/(2(n-1))$。一次球谐乘以 $g$ 给出 Lie 导数。无迹部分满足 $L=\Delta-1/(n-1)$。`,[]],
 stability:['Strictly stable on the reduced slice.','在约化空间上严格线性稳定。',[1]],
 index:[r`$0$. Before reduction there is the constant trace and, for $n>2$, the $n+1$ first harmonics.`,r`$0$。约化前的正模为常迹方向，以及 $n>2$ 时的 $n+1$ 个一次球谐方向。`,[]],
 nullity:[r`$0$. For $n=2$ the three unreduced zero modes are pure gauge.`,r`$0$。当 $n=2$ 时，未约化的三个零模均为规范方向。`,[]],
 integrability:['There are no nonzero essential infinitesimal soliton deformations.','没有非零的本质无穷小孤立子变形。',[]]},sources:[ch]});
ein({slug:'spherical-space-form',name:['Spherical space forms','球面空间形式'],space:r`S^n/\Gamma`,authors:'Classical',keywords:'RP lens projective Poincare finite group quotient space forms',mode:'strict',kahler:false,summary:[r`Take a nontrivial finite subgroup of $O(n+1)$ acting freely on the round sphere. Examples include $\mathbb{RP}^n$ and odd-dimensional lens spaces.`,r`将圆球面除以自由作用的非平凡有限群 $\Gamma\subset O(n+1)$，包括 $\mathbb{RP}^n$ 和奇维透镜空间。`],fields:{
 sectional:[r`$K=1/(2(n-1))$.`,r`$K=1/(2(n-1))$。`,[]],
 volume:[r`$\operatorname{Vol}(S^n_{\sqrt{2(n-1)}})/|\Gamma|$.`,r`$\operatorname{Vol}(S^n_{\sqrt{2(n-1)}})/|\Gamma|$。`,[]],
 spectrum:['Keep exactly the invariant spherical harmonics. The degree-one block has no invariants.','仅保留群不变球谐。一次球谐没有不变向量。',[]],
 index:['0 by lifting to the cover.','提升到球面可知为 0。',[]],nullity:['0 by lifting.','提升可知为 0。',[]],integrability:['No essential kernel.','本质核为零。',[]]},sources:[pw]});
ein({slug:'complex-projective',name:['Fubini–Study','Fubini–Study 度量'],space:r`\mathbb{CP}^m`,dim:'2m, m≥2',fits:'4+even',authors:'Classical',symmetry:'PU(m+1)',mode:'linear',kahler:true,keywords:'CP complex projective space Fubini Study',summary:[r`The complex projective space of complex dimension $m\ge2$. The projective line is the round two-sphere.`,r`复维 $m\ge2$ 的复射影空间。复射影直线是二维圆球面。`],
 formula:r`g=4(m+1)g_{\mathrm{FS}},\qquad K_{\rm hol}(g_{\mathrm{FS}})=4`,fields:{
 sectional:[r`$K=(1+3\cos^2\alpha)/(4(m+1))$ for Kähler angle $\alpha$.`,r`Kähler 角为 $\alpha$ 的截面满足 $K=(1+3\cos^2\alpha)/(4(m+1))$。`,[]],
 volume:[r`$\operatorname{Vol}=(4\pi)^m(m+1)^m/m!$.`,r`$\operatorname{Vol}=(4\pi)^m(m+1)^m/m!$。`,[]],
 entropy:[r`$\Theta=(m+1)^m/(m!e^m)$.`,r`$\Theta=(m+1)^m/(m!e^m)$。`,[]],
 spectrum:[r`$\sigma_j=j(j+m)/(m+1)$ on functions. At $j=1$ the eigenspace is the real space of trace-free Hermitian matrices.`,r`函数谱为 $\sigma_j=j(j+m)/(m+1)$。$j=1$ 的特征空间可等同于无迹 Hermitian 矩阵的实向量空间。`,[1,4]],
 stability:['Linearly neutral, dynamically unstable under the normalized flow.','线性中性，归一化流下动力学不稳定。',[3,4]],
 index:['0 on the reduced slice.','约化指标为 0。',[4]],
 nullity:[r`$m(m+2)$. There is no TT Einstein kernel. The eigenfunctions with $\sigma=1$ give independent tensors $ug+2\nabla^2 u$.`,r`$m(m+2)$。无散无迹 Einstein 核为零，$\sigma=1$ 的本征函数给出独立张量 $ug+2\nabla^2u$。`,[1,2]],
 integrability:[r`No nonzero essential mode integrates. For even $m$, all are obstructed at second order. For odd $m$, rigidity also excludes modes that survive the quadratic obstruction.`,r`非零本质模均不可积。偶数 $m$ 时全部在二阶受阻。奇数 $m$ 时，刚性也排除越过二阶障碍的方向。`,[1,2]]},sources:[ko,paper('2203.07762','Li & Zhang · Rigidity of complex projective spaces in Ricci shrinkers · Theorem 1.1'),paper('1806.01722','Compact Hermitian symmetric spaces, coadjoint orbits, and the dynamical stability of the Ricci flow')]});
for(const h of [true,false]){
 ein({slug:h?'quaternionic-projective':'cayley-plane',name:h?['Quaternionic projective space','四元数射影空间']:['Cayley plane','Cayley 平面'],space:h?r`\mathbb{HP}^m`:r`\mathbb{O}P^2`,dim:h?'4m, m≥2':'16',fits:h?'8+four':'16',symmetry:h?'Sp(m+1)':'F₄',kahler:false,mode:'unstable',authors:'Classical',
 summary:h?[r`The quaternionic line is a sphere, so here $m\ge2$.`,r`四元数射影直线为圆球面，此处取 $m\ge2$。`]:['The compact rank-one symmetric space of exceptional type.','例外型紧秩一对称空间。'],
 formula:h?r`g=8(m+2)g_0,\quad 1\le K(g_0)\le 4`:r`g=72g_0,\quad 1\le K(g_0)\le 4`,
 fields:{sectional:h?['$1/(8(m+2))\\le K\\le1/(2(m+2))$.','$1/(8(m+2))\\le K\\le1/(2(m+2))$。',[]]:['$1/72\\le K\\le 1/18$.','$1/72\\le K\\le1/18$。',[]],
 volume:h?[r`$[8(m+2)]^{2m}\pi^{2m}/(2m+1)!$.`,r`$[8(m+2)]^{2m}\pi^{2m}/(2m+1)!$。`,[]]:[r`$72^8\pi^8\,3!/11!$.`,r`$72^8\pi^8\,3!/11!$。`,[]],
 spectrum:h?[r`$\sigma_1=(m+1)/(m+2)$.`,r`$\sigma_1=(m+1)/(m+2)$。`,[1]]:['$\\sigma_1=2/3$.','$\\sigma_1=2/3$。',[1]],
 stability:['The first scalar eigenspace is destabilizing.','首个正函数特征空间产生不稳定方向。',[1]],
 index:h?[r`At least $m(2m+3)$, the dimension of trace-free quaternionic Hermitian matrices.`,r`至少 $m(2m+3)$，即无迹四元数 Hermitian 矩阵空间的实维数。`,[1]]:['At least 26 from the first eigenspace.','由首个正特征空间可得至少 26。',[1]]},sources:[]});
}
ein({slug:'sphere-product',name:['Products of round spheres','圆球面乘积'],space:r`\prod S^{p_i}`,dim:'n≥4',fits:'4+',symmetry:'∏ O(pᵢ+1)',mode:'unstable',authors:'Classical',keywords:'Einstein product S2 S2',summary:[r`Each of the $s\ge2$ factors has dimension $p_i\ge2$. The factors may be rescaled independently before imposing the common Einstein constant.`,r`取 $s\ge2$ 个维数 $p_i\ge2$ 的圆球面因子，分别缩放以使 Einstein 常数相同。`],
 formula:r`g=\bigoplus_i2(p_i-1)g_{S^{p_i}(1)}`,fields:{
 sectional:[r`Mixed planes have zero curvature. In factor $i$, $K_i=1/(2(p_i-1))$.`,r`混合截面曲率为零，第 $i$ 个因子内 $K_i=1/(2(p_i-1))$。`,[]],
 volume:['Multiply the volumes of the rescaled factors.','各归一化球面体积相乘。',[]],
 spectrum:[r`On functions add the eigenvalues $\ell_i(\ell_i+p_i-1)/(2(p_i-1))$ over all factors.`,r`函数特征值是各因子 $\ell_i(\ell_i+p_i-1)/(2(p_i-1))$ 之和。`,[]],
 stability:['Relative scalings are unstable.','因子之间的相对缩放给出不稳定方向。',[2]],
 index:[r`$(s-1)(1+\sum_{p_i>2}(p_i+1))$. Take the $s-1$ relative scalings, then first harmonics on each larger sphere times any other metric factor.`,r`$(s-1)(1+\sum_{p_i>2}(p_i+1))$。除 $s-1$ 个相对尺度外，维数大于二的因子上的一次球谐乘以任一其他度量因子也贡献正模。`,[]],
 nullity:[r`$3(s-1)\#\{i:p_i=2\}$. A first harmonic on $S^2$ times another metric factor is a zero mode. The same-factor tensors are gauge. The mixed and trace-free blocks are strictly negative by the rough Laplacian and the sphere curvature term.`,r`$3(s-1)\#\{i:p_i=2\}$。二维因子的一次球谐乘以其他因子度量得到零模，同一因子上的为规范方向。由粗 Laplace 算子及球面曲率项，混合块与各无迹块严格为负。`,[]],
 integrability:[r`On $S^2\times S^2$ all six essential modes pass order two and are obstructed at order three. This assertion is specific to that product.`,r`在 $S^2\times S^2$ 上，六维本质核的每个非零方向均通过二阶条件，在三阶受阻。此处只对这一乘积作此断言。`,[1]]},sources:[paper('2108.02326','Sun & Zhu · Rigidity of spherical product Ricci solitons · Theorems 1.1–1.3 and §§4–5')]});


ein({slug:'fano-ke',name:['Kähler–Einstein Fano manifolds','Kähler–Einstein Fano 流形'],space:'X^m',dim:'2m, m≥1',fits:'2+even',authors:'Tian, Chen, Donaldson & Sun',kahler:true,keywords:'K-polystable Fano manifold projective KE',
 summary:['Smooth K-polystable Fano manifolds with their positive Kähler–Einstein metrics. This includes products and homogeneous flag varieties.','光滑 K-多稳定 Fano 流形上的正 Kähler–Einstein 度量，包括乘积和齐性旗流形。'],
 formula:r`[\omega_g]=4\pi c_1(X),\qquad D=\int_X c_1(X)^m`, fields:{
 volume:[r`$(4\pi)^m D/m!$.`,r`$(4\pi)^m D/m!$。`,[]],
 entropy:[r`$\Theta=D/(m!e^m)$.`,r`$\Theta=D/(m!e^m)$。`,[]],
 index:[r`At least $h^{1,1}-1$ by varying primitive harmonic real $(1,1)$ forms.`,r`由本原调和实 $(1,1)$ 形式得到下界 $h^{1,1}-1$。`,[2]],
 integrability:['A smooth family of inequivalent normalized Kähler–Einstein metrics gives integrable directions wherever the derivative is nonzero modulo gauge. Other modes require separate obstruction tests.','归一化 Kähler–Einstein 度量的光滑族若在模规范后导数非零，即给出可积方向。其他模态需单独检验。',[]]},sources:[paper('1302.0282','Chen, Donaldson & Sun · Kähler–Einstein metrics on Fano manifolds III'),hm]});
for(let k=3;k<=8;k++){
 const D=9-k,h=2*Math.max(0,2*k-8),nu=Math.log(D/2)-2;
 ein({slug:'del-pezzo-'+D,name:['Del Pezzo surface of degree '+D,D+' 次 del Pezzo 曲面'],space:r`\mathrm{Bl}_{${k}}\mathbb{CP}^2`,dim:'4',fits:'4',authors:'Tian',kahler:true,mode:'unstable',symmetry:k===3?'T²':'finite',keywords:'del Pezzo Tian KE blowups Bl'+k+' dP'+D,values:{density:Math.exp(nu),nu,rMax:2,meanR:2},
 summary:[r`Blow up ${k} points in del Pezzo general position. Here $b_2=${k+1}$, $\chi=${k+3}$ and $\tau=${1-k}$. The local complex moduli dimension is ${h/2}.`,r`在 del Pezzo 一般位置上爆破 ${k} 个点。$b_2=${k+1}$，$\chi=${k+3}$，$\tau=${1-k}$。局部复模维数为 ${h/2}。`],
 formula:r`[\omega]=4\pi c_1(X),\qquad c_1^2=9-${k}=${D}`,fields:{
 volume:[r`$${8*D}\pi^2$. By Gauss–Bonnet the full tensor energy is $\int|\mathrm{Rm}|^2=${32*(k+3)}\pi^2$.`,r`$${8*D}\pi^2$。由 Gauss–Bonnet，四阶张量范数给出 $\int|\mathrm{Rm}|^2=${32*(k+3)}\pi^2$。`,[]],
 entropy:[r`$\Theta=${D}/(2e^2)$, $\nu\approx ${nu.toFixed(8)}$.`,r`$\Theta=${D}/(2e^2)$，$\nu\approx ${nu.toFixed(8)}$。`,[]],
 stability:['Unstable by the primitive harmonic forms.','本原调和形式给出不稳定方向。',[2]],
 index:[r`At least ${k} since $h^{1,1}=${k+1}$.`,r`至少 ${k}，因为 $h^{1,1}=${k+1}$。`,[2]],
 ...(h?{integrability:[r`Moving the points gives ${h} real moduli locally before the finite quotient. The automorphism group is finite, so the implicit function theorem for the Kähler–Einstein potential gives a smooth Einstein family in a marked deformation chart.`,r`在取有限商之前，改变爆破点局部给出 ${h} 个实模。自同构群有限，故可对 Kähler–Einstein 势方程用隐函数定理，在带标记的形变坐标中得到光滑 Einstein 族。`,[1]],nullity:[r`At least ${h} real directions from complex deformations. Here $h^1(TX)=2k-8$ for $k=${k}$ blow-ups, by varying the points modulo projective transformations.`,r`复形变至少贡献 ${h} 个实方向。用射影变换消去参数后，$k=${k}$ 个爆破点给出 $h^1(TX)=2k-8$。`,[1]]}:k===3?{nullity:['At least two from the two Hamiltonian circle actions.','由两个 Hamilton 圆作用可得至少两个方向。',[3]]}:{})},sources:[lw,hm,ko]});
}
for(const [k,name,author,dens] of [[1,'Page','D. Page',.5172],[2,'Chen–LeBrun–Weber','X. Chen, C. LeBrun & B. Weber',.4552]]){
 ein({slug:k===1?'page':'clw',name:[name+' metric',name+' 度量'],space:r`\mathrm{Bl}_{${k}}\mathbb{CP}^2`,dim:'4',fits:'4',authors:author,mode:'unstable',symmetry:k===1?'U(2)':'T²',kahler:false,keywords:'CLW Einstein conformal Hermitian Page',related:[k===1?'koiso-cao':'wang-zhu'],values:{rMax:2,meanR:2},
 summary:['An Einstein Hermitian metric conformal to an extremal Kähler metric. The non-Einstein Kähler shrinker on the same smooth manifold is listed separately.','与极值 Kähler 度量共形的 Einstein Hermitian 度量。同一光滑流形上的非 Einstein Kähler 收缩子另列。'],
 formula:r`g=C\,s_h^{-2}h,\quad C>0,\qquad\operatorname{Ric}_g=\tfrac12 g`,
 metric:['Here h denotes the extremal Kähler metric and its scalar curvature is the conformal factor before inversion.','其中 h 为极值 Kähler 度量，共形因子由其标量曲率给出。'],
 fields:{volume:[r`$\operatorname{Vol}\approx ${((4*Math.PI*Math.E)**2*dens).toFixed(1)}$. The full curvature energy is $32\pi^2\chi=${32*(3+k)}\pi^2$.`,r`$\operatorname{Vol}\approx ${((4*Math.PI*Math.E)**2*dens).toFixed(1)}$。全曲率能量为 $32\pi^2\chi=${32*(3+k)}\pi^2$。`,[1]],
 entropy:[r`$\Theta\approx ${dens}$ (four decimals), $\nu\approx ${Math.log(dens).toFixed(3)}$.`,r`$\Theta\approx ${dens}$（四位小数），$\nu\approx ${Math.log(dens).toFixed(3)}$。`,[1]],
 stability:['Linearly unstable by a TT variation.','存在无散无迹的不稳定变分。',[2]],index:['At least one on the reduced slice.','约化指标至少为 1。',[2]]},sources:[hall,paper('2310.10109','Biquard & Ozuch · Instability of conformally Kähler, Einstein metrics'),k===1?paper('1111.4981','Hall, Haslhofer & Siepmann · The stability inequality for Ricci-flat cones · Theorem 1.6'):paper('0705.0710','Chen, LeBrun & Weber · On conformally Kähler, Einstein manifolds')]});
}
ein({slug:'toric-einstein-four',name:['Torus-invariant Einstein four-manifolds','环面不变 Einstein 四流形'],space:r`X^4`,dim:'4',fits:'4',authors:'T. Ozuch, M. Li & S. Sun',year:'2026',status:'preprint',symmetry:'T²',keywords:'toric four dimensional Ozuch Li Sun connected sums',
 summary:[r`For a closed simply connected smooth four-manifold admitting an effective two-torus action, Li–Sun give the criterion below for an invariant Einstein metric, possibly for a different action. This includes $\#_j(S^2\times S^2)$ and $j\mathbb{CP}^2\#(2j+1)\overline{\mathbb{CP}}{}^2$, $j\ge2$, also constructed by Ozuch.`,r`对承认有效二维环面作用的闭单连通光滑四流形，Li–Sun 给出下列存在判据，允许改变环面作用。包含 Ozuch 也构造的 $\#_j(S^2\times S^2)$ 与 $j\mathbb{CP}^2\#(2j+1)\overline{\mathbb{CP}}{}^2$，$j\ge2$。`],
 metric:['The torus action is isometric. A nontrivial Killing field on a simply connected compact Einstein manifold forces positive Einstein constant by the Bochner identity.','环面等距作用。在紧单连通 Einstein 流形上，非零 Killing 场结合 Bochner 恒等式迫使 Einstein 常数为正。'],
 formula:r`\chi(X)\ge3|\tau(X)|,\qquad\int_X |\mathrm{Rm}|^2\,dV=32\pi^2\chi(X)`,
 fields:{use:[r`For $a\mathbb{CP}^2\#b\overline{\mathbb{CP}}{}^2$, insert $\chi=2+a+b$, $\tau=a-b$. The criterion concerns an isometric torus action and does not assume Kähler geometry.`,r`对 $a\mathbb{CP}^2\# b\overline{\mathbb{CP}}{}^2$，代入 $\chi=2+a+b$、$\tau=a-b$。条件针对等距环面作用，无 Kähler 假设。`,[1,2]]},sources:[paper('2610.10425','M. Li & S. Sun · Compact toric Einstein four-manifolds · Theorems 1.1–1.2 (preprint)'),paper('2610.08052','T. Ozuch · Positive Einstein metrics on infinitely many four-manifolds · Theorem 1.1 (preprint)')]});
ein({slug:'bohm',name:['Böhm metrics','Böhm 度量'],space:r`S^{p+q+1},\,S^{p+1}\times S^q`,dim:'5≤n≤9',fits:'5,6,7,8,9',authors:'C. Böhm',symmetry:'SO(p+1) × SO(q+1)',kahler:false,summary:[r`Inhomogeneous Einstein sequences with $p,q\ge2$ and $p+q\le8$. Their limiting singular cones are excluded.`,r`$p,q\ge2$、$p+q\le8$ 时的非齐性 Einstein 度量序列。奇异极限锥另作区别。`],formula:r`g=ds^2+a^2g_{S^p}+b^2g_{S^q}`,fields:{
 sectional:[r`Radial curvatures are $-a''/a,-b''/b$, factor curvatures $(1-(a')^2)/a^2,(1-(b')^2)/b^2$, and mixed curvature $-a'b'/(ab)$.`,r`径向为 $-a''/a,-b''/b$，因子内为 $(1-(a')^2)/a^2,(1-(b')^2)/b^2$，混合截面为 $-a'b'/(ab)$。`,[]],
 index:['Along the sequences converging to the double cone the TT index tends to infinity, by Verger’s preprint. This supplies no individual exact count.','据 Verger 预印本，沿收敛到双锥的序列，无散无迹指标趋于无穷。该结论未给出逐个度量的确切指标。',[2]]},sources:[paper('hep-th/0208031','Gibbons, Hartnoll & Pope · Böhm and Einstein–Sasaki metrics'),paper('2608.25865','Verger · Instability of Böhm’s Einstein metrics (preprint)')]});
ein({slug:'sasakian',name:['Sasaki–Einstein manifolds','Sasaki–Einstein 流形'],space:'Y^{2m+1}',dim:'2m+1',fits:'3+odd',authors:'Boyer, Galicki, Kollár, Liu, Sano, Tasin et al.',symmetry:'Reeb flow',kahler:false,
 summary:[r`Compact links of Ricci-flat Kähler cones. There are infinitely many families on each odd-dimensional standard sphere of dimension at least five and on odd-dimensional exotic spheres bounding parallelizable manifolds.`,r`Ricci 平坦 Kähler 锥的紧截面。每个至少五维的奇维标准球面，以及界住可平行化流形的奇维怪球面上，都有无穷多个族。`],
 formula:r`\operatorname{Ric}(h)=2m h,\qquad g=4m h`,
 fields:{sectional:['Every plane containing the Reeb direction has curvature $1/(4m)$.','包含 Reeb 方向的每个平面上曲率均为 $1/(4m)$。',[]]},sources:[paper('2203.08468','Liu, Sano & Tasin · Infinitely many families of Sasaki–Einstein metrics on spheres')]});
ein({slug:'nearly-kahler',name:['Strict nearly Kähler six-manifolds','严格近 Kähler 六流形'],space:r`S^6,\ S^3\times S^3,\ \ldots`,dim:'6',fits:'6',authors:'Foscolo & Haskins et al.',kahler:false,symmetry:'SU(2) × SU(2) for the inhomogeneous examples',
 summary:['Includes the homogeneous six-dimensional models and the inhomogeneous cohomogeneity-one metrics of Foscolo–Haskins on the sphere and the product of three-spheres.','包括六维齐性模型以及 Foscolo–Haskins 在六维球面与三维球面乘积上构造的非齐性余齐性一度量。'],formula:r`\operatorname{Ric}(h)=5h,\qquad g=10h,\qquad R=3`,fields:{},sources:[paper('1501.07838','Foscolo & Haskins · New G₂-holonomy cones and exotic nearly Kähler structures')]});
ein({slug:'homogeneous',name:['Homogeneous Einstein spaces','齐性 Einstein 空间'],space:'G/H',authors:'Various authors',symmetry:'G',keywords:'Jensen squashed spheres Wallach flag Stiefel Grassmann symmetric compact Lie group bi-invariant Aloff Wallach Wang Ziller',summary:['Includes positive compact symmetric spaces, bi-invariant metrics on compact semisimple groups, squashed Einstein spheres, flag spaces and other homogeneous Einstein metrics. Different invariant metrics on one space need not be isometric.','包括正 Einstein 紧对称空间、紧半单群的双不变度量、压扁球面、旗流形及其他齐性 Einstein 度量。同一空间可有多个不等距的不变度量。'],
 fields:{use:['The isotropy representation reduces the invariant Einstein equation to algebraic equations. Stability restricted to invariant tensors does not test every mode.','迷向表示可将不变 Einstein 方程化为代数方程。仅检验不变张量不能判断全部模态。',[1]]},sources:[paper('2112.08469','The stability of standard homogeneous Einstein manifolds')]});
ein({slug:'double-bundles',name:['Einstein double disk bundles','双圆盘丛 Einstein 度量'],space:r`D_-\cup_{G/H}D_+`,dim:'n≥4',fits:'4+',authors:'H. Chi et al.',year:'2026',status:'preprint',symmetry:'G',
 summary:[r`Positive cohomogeneity-one Einstein metrics from homogeneous sphere fibrations satisfying the structural bounds in the cited existence theorem. These include certain $S^3$, $S^4$ and $S^5$ bundles.`,r`对满足所引存在定理结构常数界的齐性球面纤维化，可得到正 Einstein 余齐性一度量。包括某些 $S^3$、$S^4$ 与 $S^5$ 丛。`],
 formula:r`g=ds^2+g_s,\qquad\operatorname{Ric}_g=\tfrac12 g`,fields:{},sources:[paper('2612.09848','Chi · Examples of cohomogeneity one Einstein metrics via a structural criterion (preprint)')]});

const tw=paper('2603.26903','Gomes & Marrocos · §2, twisted products');
for(const twisted of [false,true]){
 const mult=twisted?r`/|\Gamma|`:'';
 const en=twisted?'For a round cross-section take the invariant part of every block. ':'',cn=twisted?'圆截面时取各模态的不变部分。':'';
 add({group:'operations',slug:twisted?'twisted-cylinder':'general-cylinder',name:twisted?['Twisted cylinders','扭曲圆柱']:['Einstein cylinders','广义 Einstein 圆柱'],space:twisted?r`N^p\times_\Gamma\mathbb R^q`:r`N^p\times\mathbb R^q`,dim:'n≥3',fits:'3+',authors:'Petersen & Wylie',keywords:'rigid generalized flat bundle cylinder quotients',related:['round-cylinder',twisted?'general-cylinder':'twisted-cylinder'],kahler:null,compact:false,ric:'nonnegative',avr:'0',
 summary:twisted?[r`A finite group acts freely on the Einstein factor and orthogonally on the Gaussian factor. For instance $(x,z)\mapsto(-x,-z)$ on $S^p\times\mathbb R^q$.`,r`有限群自由等距作用于 Einstein 因子，并正交作用于高斯因子。例如 $S^p\times\mathbb R^q$ 上的 $(x,z)\mapsto(-x,-z)$。`]:['Take any closed positive Einstein manifold times a Gaussian.','任取闭正 Einstein 流形乘以高斯空间。'],
 metric:[r`On the cover use the product metric with $\operatorname{Ric}_N=g_N/2$, $p\ge2$ and $q\ge1$.`,r`在覆盖上取乘积度量，$\operatorname{Ric}_N=g_N/2$，$p\ge2$、$q\ge1$。`],formula:r`g=g_N+|dz|^2,\qquad F=p/2+|z|^2/4`,
 fields:{
 scalar:['$R=p/2$.','$R=p/2$。',[]],
 ricci:[r`Eigenvalues $1/2$ and $0$ with multiplicities $p,q$. Hence $|\operatorname{Ric}|^2=p/4$.`,r`特征值 $1/2$ 与 $0$ 重数为 $p,q$。故 $|\operatorname{Ric}|^2=p/4$。`,[]],
 sectional:['Only the compact factor contributes to curvature.','只有紧因子贡献曲率。',[]],
 infinity:twisted?[r`Blow-down $\mathbb R^q/\rho(\Gamma)$, where $\rho$ is the orthogonal action.`,r`吹降为 $\mathbb R^q/\rho(\Gamma)$，其中 $\rho$ 是正交作用。`,[]]:['The blow-down is Euclidean of dimension $q$.','吹降得到 $q$ 维欧氏空间。',[]],
 volume:[r`$V(r)\sim\omega_q\operatorname{Vol}(N)r^q${mult}$, $\mathrm{AVR}=0$.`,r`$V(r)\sim\omega_q\operatorname{Vol}(N)r^q${mult}$，$\mathrm{AVR}=0$。`,[]],
 entropy:[r`$\Theta=\operatorname{Vol}(N)(4\pi e)^{-p/2}${mult}$.`,r`$\Theta=\operatorname{Vol}(N)(4\pi e)^{-p/2}${mult}$。`,[]],
 spectrum:[r`On the product, scalar eigenvalues are $\sigma_i(N)+j/2$. A tensor mode of $L_N$ with eigenvalue $\mu$ times a degree $j$ Hermite polynomial has eigenvalue $\mu-j/2$. On any quotient keep the invariant modes.`,r`积空间的函数特征值为 $\sigma_i(N)+j/2$。$L_N$ 的 $\mu$ 特征张量乘 $j$ 次 Hermite 多项式得 $\mu-j/2$ 模。取商后仅保留不变模。`,[]],
 index:twisted?[r`For round $N$, $\dim(\mathbb R^q)^\Gamma$, zero for simultaneous antipodal inversion.`,r`圆截面时为 $\dim(\mathbb R^q)^\Gamma$，同时取反的例子中为零。`,[]]:['At least $q$ from $z_i g_N$.','由 $z_i g_N$ 得到下界 $q$。',[]],
 nullity:twisted?[r`For round $N$, $\dim(\operatorname{Sym}^2\mathbb R^q)^\Gamma$. In the inversion example this is $q(q+1)/2$.`,r`圆截面时为 $\dim(\operatorname{Sym}^2\mathbb R^q)^\Gamma$。同时取反时为 $q(q+1)/2$。`,[]]:[r`At least $q(q+1)/2$ via $(z^tAz-2\operatorname{tr} A)g_N$ for symmetric $A$.`,r`由对称矩阵 $A$ 给出的 $(z^tAz-2\operatorname{tr} A)g_N$ 得下界 $q(q+1)/2$。`,[]],
 integrability:twisted?['A family downstairs lifts. For round factors the essential invariant quadratic modes are obstructed upstairs.','商上变形可提升。圆截面时不变的本质二次模在覆盖上受阻。',[3]]:['Any smooth normalized Einstein deformation of N lifts. The generalized cylinder rigidity theorem has extra hypotheses on N.','紧因子的光滑归一化 Einstein 变形可以提升。广义圆柱刚性定理对紧因子另有假设。',[4]]},sources:[pw,tw,paper('2109.06240','Colding & Minicozzi · Singularities of Ricci flow and diffeomorphisms · §9'),paper('2305.06143','On the rigidity of Ricci shrinkers · Theorem 1.2')]});
}

const rule={group:'operations',compact:null,kahler:null,authors:'Classical',ric:'other',fits:'2+',dim:'n≥2',sources:[pw]};
add({...rule,slug:'direct-products',name:['Products of shrinkers','一般收缩子直积'],space:r`\prod_i M_i`,summary:['Includes Gaussian and positive Einstein factors and products of nontrivial shrinkers.','包括与高斯或正 Einstein 因子的直积，以及多个非平凡收缩子的直积。'],
 metric:['For a factor of constant λᵢ first multiply its metric by 2λᵢ.','常数为 λᵢ 的因子先将度量乘以 2λᵢ。'],formula:r`g=\bigoplus_i g_i,\quad F=\sum_i F_i,\quad\Theta=\prod_i\Theta_i`,
 fields:{scalar:[r`$R=\sum_i R_i$ with additive weighted means.`,r`$R=\sum_i R_i$，加权平均值也相加。`,[]],ricci:['The Ricci spectra combine with multiplicity.','Ricci 谱合并并保留重数。',[]],sectional:['Mixed planes are flat.','混合截面平坦。',[]],volume:['Two-sided volume growth exponents add.','双边体积增长指数相加。',[]],entropy:['Entropies add.','熵相加。',[]],spectrum:['Function eigenvalues add.','函数特征值相加。',[]],
 index:['For $s$ nonflat factors with admissible Ricci tensors at least $s-1$, from factor Ricci modes after removing the total Ricci direction.','若有 $s$ 个非平坦因子且 Ricci 张量属于变分空间，剔除总 Ricci 方向后，因子 Ricci 模给出下界 $s-1$。',[]],
 integrability:['Integrable factor variations lift.','因子可积变形可提升。',[]]}});

add({...rule,slug:'finite-quotients',name:['Free finite quotients','自由有限商'],space:r`M/\Gamma`,summary:['Take a free finite isometric action preserving the potential.','取保持势函数的自由有限等距群作用。'],metric:['The covering pullback recovers the original metric and normalized potential.','覆盖拉回恢复原度量及归一化势。'],formula:r`\pi^*\bar g=g,\quad\pi^*\bar F=F,\quad\bar\nu=\nu-\log|\Gamma|`,
 fields:{scalar:['Scalar range unchanged.','标量曲率值域不变。',[]],ricci:['Local curvature spectra are unchanged.','局部曲率谱不变。',[]],volume:['Divide total volume and asymptotic volume ratio, where defined, by the degree.','总体积及存在时的渐近体积比均除以覆盖次数。',[]],entropy:['Divide density by the group order.','中心密度除以群阶。',[]],
 index:[r`For the positive spectral space upstairs take $\dim(E_+^\Gamma)$.`,r`取覆盖的正谱空间的不变维数 $\dim(E_+^\Gamma)$。`,[]],nullity:['Apply the same formula to the reduced kernel.','对约化核用同一不变子空间公式。',[]],integrability:['Equivariant families descend. Invariance of the tangent alone is insufficient.','等变族可以下降。仅有切向量不变并不足够。',[]]}});
})();
