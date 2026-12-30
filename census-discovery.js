/* Named constructions and explicit specializations with their own curvature data. */
(()=>{
'use strict';
const t=String.raw, both=(v,...refs)=>[v,v,refs], src=(label,url)=>({label,url});
const bm=src('Biquard & Macbeth · Steady Kähler–Ricci solitons on crepant resolutions · Theorem 1.1, Examples 6.1–6.3','https://arxiv.org/pdf/1711.02019#page=11');
const cd=src('Conlon & Deruelle · Steady gradient Kähler–Ricci solitons on crepant resolutions of Calabi–Yau cones · Theorem A','https://arxiv.org/pdf/2006.03100#page=3');
const dh=src('Dais & Henk · Gorenstein cyclic quotients · Theorem 8.2','https://arxiv.org/pdf/math/9803094#page=64');
const mt=src('Mizoguchi & Tamaru · Nilpotent Lie algebras obtained by quivers and Ricci solitons · Theorems 1.1 and 4.10','https://arxiv.org/pdf/2405.11184#page=13');
const ht=src('Tamaru · Parabolic subgroups of semisimple Lie groups and Einstein solvmanifolds · Theorems 2.3 and 5.3','https://arxiv.org/pdf/0711.1022#page=13');
const lt=src('Lafuente & Thompson · Expanding Ricci solitons and Higgs bundles · Proposition 3.4, Examples 3.10–3.11','https://arxiv.org/pdf/2506.11362#page=16');
function add(data,sources,fields,ric,signs){
 const type=data.id.startsWith('ST')?'steady':'expanding';
 window.ATLAS_DATA.push({type,group:type,compact:false,kahler:null,gradient:type==='steady',spaceTex:data.space,refs:[],...data});
 window.ATLAS_FACTS.push({id:data.id,ric,end:'other',mode:'unlisted',fields,sources,signs});
}
const mixed={sectional:'mixed',operator:'mixed'};
const expand={scalar:'negative',precision:'exact',pic:'fails',pic1:'fails',pic2:'fails'};

for(const cyclic of [true,false]){
 const m=cyclic?'m':'2',limit=cyclic?'4m':'8';
 const scalar=t`$R+|\nabla f|^2=${limit},\qquad R(M)=(0,${limit}]$.`;
 const fields={
  infinity:[t`For distance $s$ the curvature satisfies $|\mathrm{Rm}|=O(s^{-1})$. The asymptotic model is the steady Cao metric modulo the group.`,t`以 $s$ 表示测地距离，有 $|\mathrm{Rm}|=O(s^{-1})$。末端模型为 Cao 稳态度量的有限群商。`,[1,2]],
  range:[t`Atlas derivation. ${scalar} The fixed points in the Ricci calculation below lie on the exceptional set. At a fixed point its complex weights sum to $${m}$ by the crepant volume form. Thus $\operatorname{div}\nabla f=-${limit}$ there. Use the steady identity, curvature decay and the strong minimum principle for $\Delta_fR=-2|\mathrm{Ric}|^2$.`,
   t`本站推导。${scalar} 下述 Ricci 计算中的不动点位于例外集。保典范体积形式给出该点复权重之和为 $${m}$，故 $\operatorname{div}\nabla f=-${limit}$。再用稳态恒等式、曲率衰减及 $\Delta_f R=-2|\mathrm{Ric}|^2$ 的强极小值原理。`,[]],
  rigidity:['Theorem A gives uniqueness up to the flow of the lifted field for the prescribed class, invariance and decay.','定理 A 在指定 Kähler 类、不变性及衰减条件下，给出模提升向量场之流的唯一性。',[2]]
 };
 if(cyclic){
  const chart=t`$(z_1^l,z_2/z_1,\ldots,z_{m-1}/z_1,z_m/z_1^{l-m+1})$`;
  const eig=t`$\{(2l)^{[2]},0^{[2m-4]},(2m-2l)^{[2]}\}$`;
  fields.ricci=[t`Atlas derivation. At the origin of the chart ${chart} the scalar weights are $l,0,\ldots,0,m-l$. The chart is dual to the cone with rays $(1,\ldots,1,l-m+1)/l,e_2,\ldots,e_m$. The linearization of $\nabla f$ is minus twice the weights, giving the real Ricci spectrum ${eig}. Both sectional and operator signs occur there.`,
   t`本站推导。在坐标 ${chart} 的原点，标量作用的权重为 $l,0,\ldots,0,m-l$。该坐标与射线 $(1,\ldots,1,l-m+1)/l,e_2,\ldots,e_m$ 张成的锥对偶。$\nabla f$ 的线性化等于权重乘 $-2$，故实 Ricci 谱为 ${eig}。该点截面曲率与曲率算子均正负兼有。`,[]];
 }else{
  const eig=t`$\{ -4,-4,8,8\}$`;
  fields.ricci=[t`Atlas calculation. The central exceptional projective line in the D or E diagram has three distinguished intersection points. The connected scalar action preserves each component and fixes these points, so it fixes that entire line. The volume form has weight two. The adjacent line thus has tangent weight two at the junction and minus two at its opposite fixed point. There the transverse weight is four. Doubling both complex weights and counting each twice gives real Ricci spectrum ${eig}. Both sectional and operator signs occur there.`,
  t`本站推导。D 或 E 型图的中央例外射影直线上有三个交点。连通的标量作用保持各分支，固定这三点，故逐点固定中央直线。体积形式的权为二，故相邻直线在交点的切权为二，在另一个不动点的切权为负二，横向权为四。两复权各乘二、重数各二，得到该点的实 Ricci 谱 ${eig}。因此该处截面曲率与曲率算子谱均正负兼有。`,[]];
 }
 add({
  id:cyclic?'STD01':'STD02',slug:cyclic?'steady-cyclic-toric':'steady-du-val-de',family:'kahler',kahler:true,
  name:cyclic?['Steadies on Dais–Henk cyclic resolutions','Dais–Henk 循环商消解上的稳态孤立子']:['Steadies on Du Val resolutions of types D and E','D 型与 E 型杜瓦尔消解上的稳态孤立子'],
  dim:cyclic?'2m, m≥2':'4',fits:cyclic?'4+even':'4',symmetry:'S¹',
  space:cyclic?t`\widetilde{\mathbb C^m/\tfrac1l(1,\ldots,1,l-m+1)}`:t`\widetilde{\mathbb C^2/\Gamma},\qquad D_j\ (j\ge4),\ E_6,E_7,E_8`,
  authors:'Biquard & Macbeth · Conlon & Deruelle',year:'2017 / 2020',
  summary:cyclic?[t`A specialization of the crepant resolution theorem. For $l=1+j(m-1)$ with $j\ge2$, the cyclic action is free off zero. Dais and Henk give the smooth projective crepant resolution over the quotient. For $m=2$ this is type $A_{l-1}$.`,t`保典范消解定理的具体应用。取 $l=1+j(m-1)$，$j\ge2$，该循环群在原点外自由作用。Dais 和 Henk 给出到商空间的光滑射影保典范消解。$m=2$ 时为 $A_{l-1}$ 型。`]:
   [t`Example 6.1 for noncyclic $\Gamma\subset\mathrm{SU}(2)$. The minimal resolution is equivariant and crepant. Each Kähler class admits the complete steady metric by Theorem A.`,t`例 6.1 中的非循环子群 $\Gamma\subset\mathrm{SU}(2)$。极小消解等变且保典范。由定理 A，每个 Kähler 类中均有完备稳态度量。`],
  metric:[t`In the atlas convention $\nabla f$ lifts the negative radial field. We use Conlon and Deruelle’s all-class existence result with the opposite potential sign.`,t`按本站约定，$\nabla f$ 提升负径向场。采用 Conlon 与 Deruelle 在任意 Kähler 类中的存在性结果，将原文势函数反号。`],
  formula:t`\nabla f=\widetilde{-2r\partial_r},\qquad\operatorname{Ric}+\nabla^2 f=0`,
  keywords:'steady crepant resolution ADE Dynkin cyclic Gorenstein Cao',related:['biquard-macbeth-steady','conlon-deruelle-steady']
 },cyclic?[bm,cd,dh]:[bm,cd],fields,'mixed',{scalar:'positive',precision:'exact',...mixed,pic2:'fails'});
}

const homogeneous={
 infinity:['Transitive isometries identify the curvature tensors at all points.','由等距群传递作用，各点的曲率张量等价。',[]],
 sectional:['The two Ricci signs imply sectional and operator values of both signs.','Ricci 特征值正负兼有，故截面曲率与曲率算子也各有两种符号。',[]]
};
add({
 id:'EXD01',slug:'quiver-nilsoliton',family:'homogeneous',name:['Mizoguchi–Tamaru · quiver nilsolitons','Mizoguchi–Tamaru · 箭图幂零孤立子'],
 space:t`N_Q,\qquad\mathfrak n_Q=\mathbb R\{\text{paths of positive length in }Q\}`,dim:'n≥6',fits:'6+',symmetry:'N(Q)',authors:'F. Mizoguchi & H. Tamaru',year:'2024',
 summary:[t`Take a finite acyclic quiver with longest path of length at least three. Each nonempty directed path contributes one dimension. The longest length is the nilpotency step. Parallel arrows are allowed.`,
  t`取有限无有向圈箭图，最长路径长度至少为三。每条正长度有向路径贡献一维，最长路径的长度就是幂零步数。允许平行箭头。`],
 metric:[t`Multiply paths by concatenation when possible and by zero otherwise. Double the metric of Theorem 4.10 to obtain $\lambda=-1/2$. Its path basis is orthogonal and the derivation is diagonal.`,
  t`路径首尾可接时取拼接，否则乘积为零。将定理 4.10 的度量放大两倍得到 $\lambda=-1/2$。路径基正交，导子在该基下对角化。`],
 formula:t`[P,Q]=PQ-QP,\qquad\mathrm{Ric}^{\sharp}=-I/2+D,\quad D\in\mathrm{Der}(\mathfrak n_Q)`,
 keywords:'homogeneous nilpotent acyclic quiver path algebra',related:['graph-nilsoliton','parabolic-nilradical','free-high-step']
},[mt],{
 ...homogeneous,
 ricci:[t`Atlas derivation. For $PQ$ defined put $w_{PQ}=\|PQ\|^2/(\|P\|^2\|Q\|^2)$. Each concatenation contributes $-w_{PQ}/2$ to each input eigenvalue and $w_{PQ}/2$ to the output. A first arrow of a longest path has negative Ricci curvature, and the entire path has positive Ricci curvature.`,
  t`本站推导。对可拼接路径设 $w_{PQ}=\|PQ\|^2/(\|P\|^2\|Q\|^2)$。每次拼接给两个输入方向的 Ricci 特征值各贡献 $-w_{PQ}/2$，给输出方向贡献 $w_{PQ}/2$。最长路径的首条箭头对应负值，整条路径对应正值。`,[]],
 range:both(t`$R=-\tfrac12\sum_{P,Q:\ PQ\ne0}w_{PQ}<0$`)
},'mixed',{...expand,...mixed});
add({
 id:'EXD02',slug:'parabolic-nilradical',family:'homogeneous',name:['Tamaru · parabolic nilradicals','Tamaru · 抛物子代数的幂零根'],
 space:t`N_\Phi,\quad\mathfrak q_\Phi=\mathfrak m_\Phi\oplus\mathfrak a_\Phi\oplus\mathfrak n_\Phi`,dim:'n≥4',fits:'4+',symmetry:'NΦ',authors:'Hiroshi Tamaru',year:'2007 / 2011',
 summary:[t`Use the simply connected nilpotent group of a real semisimple parabolic, restricting here to nilpotency step at least three. Its metric comes from the Einstein solvable extension. Some members also come from quivers.`,
  t`取实半单李代数的抛物子代数，考虑其幂零根对应的单连通群，这里取幂零步数至少三。度量由 Einstein 可解扩张诱导。部分成员也可由箭图得到。`],
 metric:[t`For the split type A example use strictly upper block triangular real matrices with block sizes $b_1,\dots,b_s$, $s\ge4$. Write $N=\sum b_i$. The formulas below specialize to this case.`,
  t`下面公式专取分裂 A 型，即严格上分块三角实矩阵。各块大小为 $b_1,\dots,b_s$，$s\ge4$。记 $N=\sum b_i$。`],
 formula:t`\langle X,Y\rangle=N\operatorname{tr}(X^tY),\qquad n=\sum_{i<j}b_i b_j`,
 keywords:'Langlands parabolic Lie algebra nilsoliton upper triangular',related:['quiver-nilsoliton','lauret-solv-extension']
},[ht,src('Mizoguchi & Tamaru · Theorem 2.11 and Section 3.3','https://arxiv.org/pdf/2405.11184#page=4')],{
 ...homogeneous,
 ricci:[t`Atlas derivation for type A. On block $ij$ the eigenvalue is $(\sum_{i<k<j} b_k-\sum_{k<i}b_k-\sum_{k>j}b_k)/(2N)$ with multiplicity $b_ib_j$. Indeed each nonzero product of normalized matrix units has squared norm $1/N$. Adding $1/2$ makes these weights additive along block products, as required for a derivation.`,
  t`本站推导，限 A 型。块 $ij$ 上特征值为 $(\sum_{i<k<j}b_k-\sum_{k<i}b_k-\sum_{k>j}b_k)/(2N)$，重数 $b_ib_j$。每对归一化矩阵单位的非零乘积范数平方为 $1/N$。特征值加 $1/2$ 后沿分块乘法相加，满足导子条件。`,[]],
 range:[t`Type A has $R=-\sum_{i<j<k}b_ib_jb_k/(2N)$. For unit blocks this gives $R=-(N-1)(N-2)/12$.`,t`A 型有 $R=-\sum_{i<j<k}b_ib_jb_k/(2N)$。当各块大小均为一时，$R=-(N-1)(N-2)/12$。`,[]]
},'mixed',{...expand,...mixed});


for(const dev of [true,false]){
 const g=dev?'g':'2';
 const local=t`$\operatorname{spec}\mathrm{Ric}^\sharp=\{-1/2,-1/2,0,0\},\quad |\operatorname{Ric}|^2=1/2$.`;
 add({
  id:dev?'EXD03':'EXD04',slug:dev?'fuchsian-plane-expander':'reflection-plane-expander',
  family:'asymmetric',name:dev?['Fuchsian plane bundle expander','Fuchs 群平面丛膨胀子']:['Genus-two reflection bundle','亏格二曲面上的反射丛膨胀子'],
  dim:'4',fits:'4',space:t`\widetilde{\Sigma}_{${g}}\times_\rho\mathbb R^2`,symmetry:'Local ℝ²',
  gradient:!dev,authors:'Lafuente & Thompson',year:'2025',
  summary:dev?[t`Example 3.10. Lift the uniformizing representation of a closed surface of genus $g\ge2$ to $\mathrm{SL}_2(\mathbb R)$. Its developing map determines a locally homogeneous expanding metric.`,
   t`例 3.10。将亏格 $g\ge2$ 的闭曲面的单值化表示提升到 $\mathrm{SL}_2(\mathbb R)$。由发展映射得到局部齐性的膨胀度量。`]:
   [t`Example 3.11. On a closed genus-two surface the first generator swaps the two fibre coordinates. The other three generators act trivially. This gives a nonorientable total space with a local product metric.`,
    t`例 3.11。对亏格二闭曲面，第一条生成元交换纤维的两个坐标，其余三条生成元作用平凡。总空间不可定向，局部度量为直积。`],
  metric:dev?[t`Atlas coordinates on the upper half-plane $x+iy$ with fibre $(u,v)$. The field is $-(u\partial_u+v\partial_v)/2$. The base has curvature $-1/3$.`,t`本站采用上半平面坐标 $x+iy$ 与纤维坐标 $(u,v)$。向量场为 $-(u\partial_u+v\partial_v)/2$，底曲率为 $-1/3$。`]:
   [t`Take $K_{\Sigma}=-1/2$. The Euclidean fibre metric and its quadratic potential descend under the reflection.`,t`底曲率取 $K_{\Sigma}=-1/2$。纤维欧氏度量及二次势函数都在反射下不变。`],
  formula:dev?t`g=3\frac{dx^2+dy^2}{y^2}+\frac{(du-x\,dv)^2}{y}+y\,dv^2`:t`g=g_\Sigma+du^2+dv^2,\qquad f=-(u^2+v^2)/4`,
  related:dev?['higgs-four-expander','hitchin-expander']:['negative-einstein-gaussian','fuchsian-plane-expander'],
  keywords:'affine plane bundle monodromy equivariant hyperbolic surface locally homogeneous'
 },[lt],{
  ricci:[local+' The Lie derivative of the vertical Euler field is twice the vertical metric and zero horizontally.',local+' 竖直 Euler 场对度量的 Lie 导数等于竖直度量的两倍，在水平方向为零。',[]],
  range:both('$R=-1$'),
  sectional:dev?[t`Atlas derivation. Horizontal curvature is $-1/3$, vertical curvature $1/6$. At $x=0,y=1$ the two fibre shape matrices $\tfrac12 h^{-1}\partial_X h$ for a unit horizontal frame are traceless with eigenvalues $\pm1/(2\sqrt3)$. The Gauss equation gives vertical curvature as minus the sum of their determinants.`,
   t`本站推导。水平截面曲率为 $-1/3$，竖直为 $1/6$。在 $x=0,y=1$，取水平正交单位标架，纤维的两个形算子矩阵 $\tfrac12 h^{-1}\partial_X h$ 均无迹，特征值为 $\pm1/(2\sqrt3)$。由 Gauss 方程，竖直截面曲率等于两行列式之和的相反数。`,[]]:
   both(t`$K(M)=[-1/2,0]$`),
  ...(!dev?{operator:both(t`$\operatorname{spec}\mathcal R=\{(-1/2)^{[1]},0^{[5]}\}$`)}:{})
 },'nonpositive',{...expand,...(dev?mixed:{sectional:'nonpositive',operator:'nonpositive'})});
}
})();
