/* Complete Einstein metrics with constant potential. Real dimensions throughout. */
(()=>{
'use strict';
const t=String.raw;
const row=(en,zh)=>[en,zh,[]];
const both=x=>row(x,x);
function add(o){
 const {id,slug,name,spaceTex,summary,metric,formula,dim,fits,symmetry,authors,year,related,sources}=o;
 const hk=o.hk===true,type=hk?'steady':'expanding',scalar=hk?'flat':'negative',op=o.op||'mixed';
 ATLAS_DATA.push({id,slug,type,group:type,family:hk?'ricciflat':'einstein',compact:false,gradient:true,kahler:hk,space:spaceTex,spaceTex,name,summary,metric,formula,dim,fits,symmetry,authors,year:year||'',recordedBy:'Wen-Qi Li',refs:[],related,keywords:'Einstein '+(hk?'hyperkähler Ricci-flat 超凯勒 Ricci 平坦 ':'self-dual negative Einstein 自对偶负 Einstein ')+o.keywords});
 const ric=hk?t`$\mathrm{Ric}=0$`:t`$\mathrm{Ric}=-g/2,\quad |\mathrm{Ric}|^2=1$`;
 const range=hk?t`$R(M)=\{0\}$`:t`$R(M)=\{-2\}$`;
 const fields={ricci:both(ric),range:both(range),...o.fields};
 if(hk){
  fields.operator=row('At every nonflat point the curvature operator is nonzero and traceless, so it has eigenvalues of both signs.','在每个非平坦点，曲率算子非零且无迹，故正负特征值兼有。');
  fields.pic=row(t`Atlas calculation. Take an orthonormal pair with $K_{12}>0$. Ricci flatness gives $\sum_{a>2}(K_{1a}+K_{2a})=-2K_{12}<0$. Some two summands have negative sum. For those two directions, changing the sign of one vector makes the isotropic curvature negative for at least one choice.`,t`本站推导。取 $K_{12}>0$ 的正交单位向量对。由 Ricci 平坦性，$\sum_{a>2}(K_{1a}+K_{2a})=-2K_{12}<0$。其中必有两项之和为负。取相应两向量补成四标架，再考虑其中一个向量的两种符号，至少一种给出负的迷向曲率。`);
 }else fields.pic=row('The mean isotropic curvature over orthonormal frames is negative. Weak PIC, PIC1 and PIC2 all fail.','迷向曲率在正交单位标架上的平均值为负，故弱 PIC、PIC1 和 PIC2 均不成立。');
 AtlasBriefs[slug]={ricci:[ric,ric],range:[range,range]};
 ATLAS_FACTS.push({id,fields,signs:{sectional:op,operator:op,scalar,pic:'fails',pic1:'fails',pic2:'fails',precision:'exact'},sources,mode:'unlisted',ric:scalar,end:'other'});
}
add({
 id:'EOH1',slug:'biquard-gauduchon-cotangent',hk:true,authors:'Olivier Biquard & Paul Gauduchon',
 name:['Biquard–Gauduchon · cotangent bundles of compact Hermitian symmetric spaces','Biquard–Gauduchon · 紧型 Hermitian 对称空间的余切丛'],
 spaceTex:t`T^*\Sigma,\quad\Sigma=G/H`,dim:'4m, m≥2',fits:'8+4',symmetry:'G × U(1)',keywords:'Calabi Grassmannian cotangent bundle 余切丛',
 summary:[t`For a Hermitian symmetric space $\Sigma$ of compact type and complex dimension $m\ge2$, the metric is complete on the entire cotangent bundle. The projective case recovers Calabi’s metric.`,t`设 $\Sigma$ 为复维 $m\ge2$ 的紧型 Hermitian 对称空间。所得度量在整个余切丛上完备。取复射影空间即得 Calabi 度量。`],
 metric:[t`Identify covectors with tangent vectors using the base metric. Set $A=I R^\Sigma_{I\xi,\xi}$ with the authors’ convention $R_{X,Y}=\nabla_{[X,Y]}-[\nabla_X,\nabla_Y]$. The function below extends to $f(0)=1/4$.`,t`用底度量将余向量与切向量等同。令 $A=I R^\Sigma_{I\xi,\xi}$，沿用原文约定 $R_{X,Y}=\nabla_{[X,Y]}-[\nabla_X,\nabla_Y]$。下式在零点连续延拓为 $f(0)=1/4$。`],
 formula:t`\begin{gathered}\omega_I=\pi^*\omega_\Sigma+dd^c\langle f(A)\xi,\xi\rangle\\f(x)=\frac{\sqrt{1+x}-1-\log((1+\sqrt{1+x})/2)}{x}\end{gathered}`,
 fields:{
  sectional:row(t`Atlas calculation. Fibre rotations fix the zero section, so it is totally geodesic. Its tangent planes retain their base curvatures, including positive values. Ricci flatness then forces negative sectional curvature at the same points.`,t`本站推导。零截面是纤维旋转的不动点集，故全测地。其切平面保留底空间的截面曲率，其中有正值。由 Ricci 平坦性，同一点也有负截面曲率。`),
  uniqueness:row(t`Theorem 1 gives uniqueness among $G$-invariant hyperkähler metrics inducing the prescribed metric on $\Sigma$ and the canonical holomorphic symplectic form on $T^*\Sigma$.`,t`由定理 1，在零截面上诱导给定度量、且全纯辛形式为典范形式的 $G$ 不变超凯勒度量唯一。`),
  use:row(t`For $\Sigma=\mathrm{Gr}(2,5)$ the total space has real dimension $24$ and retracts onto the Grassmannian.`,t`取 $\Sigma=\mathrm{Gr}(2,5)$，则总空间实维为 $24$，并形变收缩到该 Grassmann 流形。`)
 },
 sources:[{label:'O. Biquard & P. Gauduchon · Hyperkähler metrics on cotangent bundles of Hermitian symmetric spaces · Theorem 1',url:'https://webusers.imj-prg.fr/~olivier.biquard/hs.pdf'}],
 related:['bielawski-dancer-hypertoric','gh-ale','schafer-cotangent']
});
add({
 id:'EOH2',slug:'bielawski-dancer-hypertoric',hk:true,authors:'Roger Bielawski & Andrew Dancer',year:'2000',
 name:['Bielawski–Dancer · smooth toric hyperkähler quotients','Bielawski–Dancer · 光滑环面超凯勒商'],
 spaceTex:t`M(u,\lambda)=\mathbb H^d/\!/\!/_{\lambda|_{\mathfrak n}}N`,dim:'4n, n≥2',fits:'8+4',symmetry:'Tⁿ',keywords:'hypertoric hyperplane arrangement 超平面配置',
 summary:[t`Take $d>n\ge2$ primitive integral vectors $u_i$ generating $\mathbb Z^n$. They define a torus map by $e_i\mapsto u_i$. Reduce flat $\mathbb H^d$ by its kernel $N$ with Lie algebra $\mathfrak n$. The smooth quotient is complete and has a residual tri-Hamiltonian $T^n$ action.`,t`取 $d>n\ge2$ 个本原整向量 $u_i$ 生成 $\mathbb Z^n$。由 $e_i\mapsto u_i$ 定义环面同态，记其核为 $N$，李代数为 $\mathfrak n$。对平坦的 $\mathbb H^d$ 作超凯勒约化。光滑商完备，剩余环面 $T^n$ 对三个辛形式均作 Hamilton 作用。`],
 metric:[t`For $\lambda_i\in\mathbb R^3$ take distinct affine flats $H_i$. Smoothness requires and suffices that no $n+1$ meet and that the normals of every intersecting $n$-tuple form a lattice basis.`,t`给定 $\lambda_i\in\mathbb R^3$，设仿射子空间 $H_i$ 两两不同。光滑的充要条件是任意 $n+1$ 个无公共点，且每组相交的 $n$ 个子空间对应的向量构成整格的一组基。`],
 formula:t`\begin{gathered}N=\ker(T^d\to T^n)\\H_i=\{x\in(\mathbb R^3)^n:\ \sum_j u_{ij}x_j=\lambda_i\}\end{gathered}`,
 fields:{
  sectional:row(t`Atlas calculation. A basis of normals gives a vertex and an extra normal extends to another basis. The two vertices differ by simplicity. By Theorem 6.7 the space is simply connected with Euler characteristic at least two, ruling out a complete flat metric. At any nonflat point $R=0$ forces both signs of sectional curvature.`,t`本站推导。一组基给出一个顶点，另取基外的向量并将其扩充为基。由无 $n+1$ 重交点可知两个顶点不同。定理 6.7 给出单连通性，且 Euler 示性数等于顶点数，至少为二，故完备度量不平坦。在每个非平坦点，由 $R=0$ 知截面曲率正负兼有。`),
  use:row(t`Atlas example in real dimension eight. Put $e=(1,0,0)$ and use $x=0$, $y=0$, $x+y=2e$, $x=e$ in $(\mathbb R^3)^2$. Five pairs meet, each with determinant $\pm1$, and no triple meets. Thus $\chi=5$.`,t`本站实例，实维八。取 $e=(1,0,0)$，在 $(\mathbb R^3)^2$ 中取 $x=0$、$y=0$、$x+y=2e$、$x=e$。恰五对相交，对应行列式均为 $\pm1$，且无三重交点，故 $\chi=5$。`)
 },
 sources:[{label:'R. Bielawski & A. Dancer · The geometry and topology of toric hyperkähler manifolds · Theorems 3.2, 6.1 and 6.7',url:'https://www.intlpress.com/site/pub/files/_fulltext/journals/cag/2000/0008/0004/CAG-2000-0008-0004-a002.pdf'}],
 related:['biquard-gauduchon-cotangent','gh-ale']
});
add({
 id:'EON1',slug:'calderbank-singer-sde',authors:'David M. J. Calderbank & Michael A. Singer',year:'2002',
 name:['Calderbank–Singer · self-dual Einstein fillings of lens spaces','Calderbank–Singer · 透镜空间的自对偶 Einstein 填充'],
 spaceTex:t`X_+\simeq\widetilde{\mathbb C^2/\tfrac1p(1,q)}`,dim:'4',fits:'4',symmetry:'T²',keywords:'toric cyclic resolution Hirzebruch Jung 链式消解',
 summary:[t`Resolve the cyclic quotient of weights $(1,q)$, where $0<q<p$ and $\gcd(p,q)=1$. On the minimal resolution $X$, the exceptional spheres $E_i$ have $E_i^2=-e_i$. The condition $c_1(X)<0$ amounts to $e_i\ge3$ for every $i$. We record chains of length $k\ge2$.`,t`取权为 $(1,q)$ 的循环商，其中 $0<q<p$ 且 $\gcd(p,q)=1$。在极小消解 $X$ 上，例外球面 $E_i$ 的自交数为 $-e_i$。条件 $c_1(X)<0$ 等价于所有 $e_i\ge3$。这里收录长度 $k\ge2$ 的链。`],
 metric:[t`Theorem B gives a torus-invariant scalar-flat Kähler metric $h$ and a defining function $F$. On the neighbourhood $X_+=\{F>0\}$ of the chain, diffeomorphic to $X$, the conformally related metric is complete and Einstein. Choose $a>0$ so that $\mathrm{Ric}=-g/2$.`,t`定理 B 给出环面不变的标量平坦 Kähler 度量 $h$ 和定义函数 $F$。在例外链的邻域 $X_+=\{F>0\}$ 上，共形变换后的度量为完备 Einstein 度量，且 $X_+$ 与 $X$ 微分同胚。选取 $a>0$ 使 $\mathrm{Ric}=-g/2$。`],
 formula:t`\begin{gathered}g=aF^{-2}h,\quad p/q=[e_1,\ldots,e_k]^-\\c_1(X)\cdot E_i=2-e_i\end{gathered}`,
 fields:{
  sectional:row(t`Atlas calculation. Each exceptional sphere is fixed by a circle subgroup, hence totally geodesic. Gauss–Bonnet gives a positive tangent sectional curvature somewhere on each sphere. Negative Ricci curvature forces a negative plane there as well.`,t`本站推导。每个例外球面都是某个圆子群的不动点集分支，因而全测地。由 Gauss–Bonnet 定理，每个球面上某点的切平面有正截面曲率。同一点由 Ricci 负定也有负截面曲率。`),
  operator:row(t`With orientation opposite to the complex orientation, $W^-=0$. Hence $\mathcal R|_{\Lambda^-}=(R/12)I=-I/6$. Positive sectional curvature somewhere forces a positive eigenvalue on $\Lambda^+$ there.`,t`取与复定向相反的定向，则 $W^-=0$。故 $\mathcal R|_{\Lambda^-}=(R/12)I=-I/6$。在有正截面曲率的点，$\Lambda^+$ 上必有正特征值。`),
  infinity:row(t`Conformally compact with conformal boundary on $L(p,q)$. In this normalization $K\to-1/6$ uniformly in the plane.`,t`度量共形紧致化后的边界为透镜空间 $L(p,q)$。在这里的归一化下，各平面的截面曲率一致趋于 $-1/6$。`),
  use:row(t`For $8/3=[3,3]^-$ the chain consists of two $(-3)$-spheres and $b_2=2$.`,t`取 $8/3=[3,3]^-$，例外链由两个自交数为 $-3$ 的球面组成，且 $b_2=2$。`)
 },
 sources:[{label:'D. Calderbank & M. Singer · Einstein metrics and complex singularities · Theorem B and `2',url:'https://arxiv.org/pdf/math/0206229#page=2'}],
 related:['hirzebruch-jung-expander','taub-bolt-ads']
});
add({
 id:'EON2',slug:'cortes-saha-one-loop',authors:'One-loop c-map · V. Cortés & A. Saha (curvature)',year:'2017',op:'negative',
 name:['One-loop deformation of the universal hypermultiplet','普适超多重态度量的单圈变形'],
 spaceTex:t`(0,\infty)\times\mathbb R^3`,dim:'4',fits:'4',symmetry:'Heis₃ ⋊ U(1)',keywords:'Cortés Saha quaternionic Kähler pinching cohomogeneity one 余齐性一',
 summary:[t`The complete Einstein metric has strictly negative curvature operator for $c>0$. On this simply connected domain all positive $c$ give isometric metrics. The separate case $c=0$ is complex hyperbolic space.`,t`当 $c>0$ 时，该完备 Einstein 度量的曲率算子负定。在此单连通区域上，所有正参数给出的度量彼此等距。$c=0$ 的情形为复双曲空间。`],
 metric:[t`Use coordinates $(\rho,\phi,\zeta,\tau)$ with $\rho>0$. Multiply equation (0.1) of Cortés–Saha by $12$ and put $A=(\rho+2c)/(\rho+c)$. The dilation $(r,s,u,v)\mapsto(cr,cs,\sqrt c\,u,\sqrt c\,v)$ pulls the metric back to the case $c=1$.`,t`取坐标 $(\rho,\phi,\zeta,\tau)$，其中 $\rho>0$。将 Cortés–Saha 的式 (0.1) 乘以 $12$，记 $A=(\rho+2c)/(\rho+c)$。伸缩 $(r,s,u,v)\mapsto(cr,cs,\sqrt c\,u,\sqrt c\,v)$ 将该度量拉回到 $c=1$ 的度量。`],
 formula:t`\begin{gathered}\eta=d\phi+\zeta\,d\tau-\tau\,d\zeta\\\frac{\rho^2}{3}g=A\,d\rho^2+A^{-1}\eta^2\\{}+2(\rho+2c)(d\zeta^2+d\tau^2)\end{gathered}`,
 fields:{
  operator:row(t`Write $x=(\rho/(\rho+2c))^3$. By Proposition 6, after rescaling, the eigenvalues are $-(1+2x)/6$, $-1/6$ and $-(1-x)/6$, of multiplicities $1,3,2$ respectively.`,t`记 $x=(\rho/(\rho+2c))^3$。由命题 6，缩放后的曲率算子特征值依次为 $-(1+2x)/6$、$-1/6$、$-(1-x)/6$，重数分别为 $1,3,2$。`),
  sectional:row(t`With $x=(\rho/(\rho+2c))^3$, the pointwise range is $[-(1+x)/6,-(2-x)/12]$. A unit simple bivector has equal squared projections $1/2$ onto the two Hodge summands. Since $0<x<1$, the global range is $(-1/3,-1/12)$ and neither endpoint is attained.`,t`令 $x=(\rho/(\rho+2c))^3$，逐点取值范围为 $[-(1+x)/6,-(2-x)/12]$。单位单二向量在两个 Hodge 分量上的投影模平方均为 $1/2$。由 $0<x<1$ 得全局取值范围 $(-1/3,-1/12)$，两端均不取到。`),
  infinity:row(t`As $\rho\downarrow0$ all sectional curvatures tend to $-1/6$. As $\rho\to\infty$ the pointwise minimum and maximum tend to $-1/3$ and $-1/12$ respectively.`,t`当 $\rho\downarrow0$ 时，所有截面曲率趋于 $-1/6$。当 $\rho\to\infty$ 时，逐点最小值和最大值分别趋于 $-1/3$ 与 $-1/12$。`)
 },
 sources:[{label:'V. Cortés & A. Saha · Quarter-pinched Einstein metrics interpolating between real and complex hyperbolic metrics · (0.1), Propositions 6 and 8, Theorem 9',url:'https://arxiv.org/pdf/1705.04186'},{label:'D. Robles-Llana, F. Saueressig & S. Vandoren · String loop corrected hypermultiplet moduli spaces',url:'https://arxiv.org/abs/hep-th/0602164'}],
 related:['taub-nut-ads','einstein-complex-hyperbolic','real-hyperbolic-expander']
});
})();
