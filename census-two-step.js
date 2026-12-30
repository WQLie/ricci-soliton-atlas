/* Explicit two-step expanders in the atlas normalization. */
(()=>{
'use strict';
const t=String.raw;
const cite=(id,label)=>({url:'https://arxiv.org/pdf/'+id,label});
const lo=(page,part)=>cite('1209.3060#page='+page,'J. Lauret & D. Oscari · On nonsingular two-step nilpotent Lie algebras · '+part);
const refStab=cite('1409.3251#page=2','M. Jablonski, P. Petersen & M. B. Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7(2)');
const refVol=cite('0704.0095#page=7','E. Breuillard · Geometry of locally compact groups of polynomial growth and shape of large balls · Corollaries 1.6, 1.9');
const refGrad=cite('0710.3595#page=1','P. Petersen & W. Wylie · On gradient Ricci solitons with symmetry · Theorem 1.1');
const def=t`$\mathfrak n=V\oplus Z,\quad (\dim V,\dim Z)=(l,q),\qquad\langle[X,Y],z\rangle=\langle J_z X,Y\rangle$`;
const scale=t`$C=2q/(l+4q),\quad-\sum_a J_a^2=C I,\quad -\operatorname{tr}(J_aJ_b)=lC\delta_{ab}/q$`;
const ric=t`$\rho_V=-q/(l+4q),\quad\rho_Z=l/(2(l+4q))$`;
const R=t`$R=-lq/(2(l+4q))$`;
const sol=t`$\lambda=-1/2,\quad D=\mathrm{Ric}^{\sharp}+I/2=\frac{l+2q}{2(l+4q)}\operatorname{diag}(I,2I)$`;
const sec=t`$K(X,Y)=-3|[X,Y]|^2/4,\quad K(X,z)=|J_zX|^2/4,\quad K(z,w)=0$`;
const norm=t`$L=\sum_{a,b}\operatorname{tr}(J_aJ_bJ_aJ_b),\qquad 8|\mathrm{Rm}|^2=3l^2 C^2/q+4lC^2+L$`;
const check=t`$\nabla_XY=[X,Y]/2,\quad \nabla_X z=\nabla_z X=-J_zX/2,\quad\nabla_z w=0$`;
const VQ=t`$\operatorname{Vol}B(e,r)\sim c\, r^{l+2q},\quad c>0$`;
function add(data,ref,verify,detail,mx){
 const {id,slug}=data,fields={},brief=AtlasBriefs[slug]={};
 const put=(key,en,zh,short,refs=[])=>{fields[key]=[en,zh,refs];brief[key]=Array.isArray(short)?short:[short,short]};
 const pair=data.metric;
 const dim11=id==='EXQ01'||id==='EXQ02'||id==='EXQ03';
 const rho=dim11?t`$\rho_V=-3/20\ (8),\quad\rho_Z=1/5\ (3)$`:ric;
 const scalar=dim11?t`$R=-3/5,\quad|\mathrm{Ric}|^2=3/10$`:R;
 ATLAS_DATA.push({type:'expanding',group:'expanding',family:'homogeneous',compact:false,kahler:null,gradient:false,recordedBy:'Wen-Qi Li',symmetry:'Left translations',spaceTex:data.space,refs:[],...data,
 formula:data.formula.slice(1,-1),metric:[
 t`Use the simply connected two-step group with ${def}. The second summand is central. Give the orthogonal sum its complete left-invariant metric. `+pair[0]+t` The soliton field generates automorphisms with differential $\exp(-\tau D)$ at the identity.`,
 t`取单连通二步幂零群，定义为 ${def}，第二个直和项为中心。正交直和的内积诱导完备左不变度量。`+pair[1]+t`孤立子向量场生成的自同构在单位元处的微分为 $\exp(-\tau D)$。`]});
 ATLAS_FACTS.push({id,ric:'mixed',end:'other',mode:'strict',sources:[ref,refStab,refVol,refGrad],signs:{scalar:'negative',precision:'exact',operator:'mixed',sectional:'mixed',pic:'fails',pic1:'fails',pic2:'fails'},fields});
 put('ricci',rho+t`. In an orthonormal central basis the atlas normalization gives ${scale}. `+verify[0]+t` The Ricci blocks are $\sum_a J_a^2/2$ and $(-\operatorname{tr}(J_aJ_b)/4)_{ab}$, so ${sol}. This is a derivation by the grading. The positive central eigenvalue excludes homogeneous gradient rigidity.`,
 rho+t`。在中心的正交归一基下，图谱的归一化给出 ${scale}。`+verify[1]+t`两个 Ricci 块为 $\sum_a J_a^2/2$ 和 $(-\operatorname{tr}(J_aJ_b)/4)_{ab}$，故 ${sol}。由分次可知它是导子。中心的正特征值排除了齐性梯度孤立子的刚性情形。`,rho,[1,4]);
 put('range',scalar+t`. Constant globally, with $|\mathrm{Ric}|^2=-R/2$.`,scalar+t`。全局为常数，且 $|\mathrm{Ric}|^2=-R/2$。`,scalar);
 put('sectional',sec+t`. Here $X,Y$ and $z,w$ are orthonormal pairs in $V$ and $Z$, respectively. `+mx[0],sec+t`。其中 $X,Y$ 与 $z,w$ 分别为 $V$ 和 $Z$ 中的正交归一向量对。`+mx[1],['Both signs and flat planes','有正、负及零截面曲率']);
 put('operator',t`Both signs occur on simple bivectors. The atlas contraction in the full tensor convention gives ${norm}. `+detail[0]+t` From ${check}, the four-horizontal terms contribute $(3l^2C^2/q+3L)/8$ to $|\mathrm{Rm}|^2$, and the two-horizontal terms contribute $(4lC^2-2L)/8$.`,
 t`在单二向量上即取到正负两种符号。图谱按四阶张量范数缩并得 ${norm}。`+detail[1]+t`由 ${check}，四个水平方向对 $|\mathrm{Rm}|^2$ 的贡献为 $(3l^2 C^2/q+3L)/8$，两个水平方向的贡献为 $(4l C^2-2L)/8$。`,['Mixed spectrum and curvature norm','混合符号及曲率范数']);
 put('pic',t`The mean isotropic curvature of an orthonormal four-frame is $4R/[n(n-1)]<0$ for $n=l+q$.`,t`取 $n=l+q$，正交四标架上的平均迷向曲率为 $4R/[n(n-1)]<0$。`,['Weak PIC fails','不满足弱 PIC']);
 put('volume',VQ+'. The layers have degrees one and two.',VQ+'。两层的分次分别为一和二。',dim11?t`$Q=14$`:t`$Q=l+2q$`,[3]);
 put('cone','The blow-down is the same graded group with the Carnot–Carathéodory metric induced by the horizontal inner product.','吹降极限为同一分次群，距离为水平内积诱导的 Carnot–Carathéodory 距离。',['Carnot group','Carnot 群'],[3]);
 put('stability','Strict linear stability for the curvature-normalized Ricci flow follows from the two-step nilsoliton theorem.','由二步幂零孤立子的稳定性定理，对曲率归一化 Ricci 流严格线性稳定。',['Strict linear stability','严格线性稳定'],[2]);
}
const loAuthors='J. Lauret & D. Oscari';
const triples=[
 ['lo-quadratic-product',['Product of two positive quadrics','两个正定二次型的乘积'],
 t`$t_1^2+t_2^2+t_3^2=1,\quad 0<t_3\le t_2\le t_1,\quad t_3<t_1$`,
 t`$(13,t_1\,24,57,68),\ (15,t_2\,26,-37,-48),\ (17,t_3\,28,35,46)$`,
 t`$(x^2+y^2+z^2)(t_1x^2+t_2y^2+t_3z^2)$`,
 ['The equal-weight H-type case is omitted. The two factors of the polynomial are unordered.','略去等权的 H 型情形。两个二次因子不分顺序。']],
 ['lo-quartic-pencil',['Lauret–Oscari quartic pencil','Lauret–Oscari 四次型族'],
 t`$a=-r,\quad b=-1/r,\quad r\ge1$`,
 t`$(a\,13,b\,24,58,67),\ (16,25,37,48),\ (18,-27,36,45)$`,
 t`$x^4+y^4+z^4+(r+1/r)x^2y^2$`,
 ['The coefficient runs from two to infinity.','混合项系数取遍从二到无穷的范围。']],
 ['lo-quartic-square',['A deformation of the squared norm quartic','平方范数四次型的变形'],
 t`$t>1,\quad a=(2t^2+1+\sqrt{4t^2+1})/(2t^2)$`,
 t`$(-t^2\,13,-t^2\,24,57,68),\ (15,26,37,48),\ (a\,18,27,-36,-a^{-1}\,45)$`,
 t`$(X^2+y^2+z^2)^2+t^{-2}X^2 z^2,\quad X=tx$`,
 [t`Direct expansion of the displayed matrix in Proposition 4.3 gives $a+a^{-1}-2=t^{-2}$ in these coordinates. We retain the matrix parameter, distinguishing it from the coefficient printed after the matrix.`,t`按命题 4.3 给出的矩阵直接展开，在所标坐标下得到 $a+a^{-1}-2=t^{-2}$。这里保留矩阵参数，与原文矩阵之后列出的混合项系数区分。`]]
];
const min=t`$Y_e=h_i+h_j+k_a,\qquad\min_Y\sum_{e=(ij,a)}(c_e^2 e^{Y_e}-Y_e/10)$`;
const normalize=[
 t`For the atlas metric replace each signed coefficient $c_e$ by $c_e e^{Y_e/2}$, where ${min}. The minimum over this linear image exists and is unique in $Y$ by strict convexity and coercivity. The change is diagonal in the two layers. Each vertex meets three edges and each color has four. Differentiating in $h_i,k_a$ gives squared sums $3/10,4/10$ respectively. Disjoint matchings give the vanishing off-diagonal terms.`,
 t`图谱度量把带符号系数 $c_e$ 换为 $c_e e^{Y_e/2}$，其中 ${min}。在线性像上函数严格凸且强制，故极小点 $Y$ 存在且唯一。该变换对应两层的对角基变换。每个顶点接三条边，每种颜色有四条边。对 $h_i,k_a$ 求导得到平方和分别为 $3/10,4/10$。每色为匹配且不同颜色不共边，故非对角元为零。`];
triples.forEach(([slug,name,params,edges,pf,comment],i)=>{
 const ref=lo(i===0?19:20,'Proposition 4.'+(i+1)+' and Lemma 2.19');
 add({id:'EXQ0'+(i+1),slug,name,space:t`N^{11}\cong\mathbb R^{11}`,dim:'11',fits:'11',year:'2012',authors:loAuthors,
 summary:[t`A nonsingular two-step nilsoliton with $(l,q)=(8,3)$ and parameters ${params}. The original Pfaffian up to sign is ${pf}. `+comment[0],t`非奇异二步幂零孤立子，$(l,q)=(8,3)$，参数为 ${params}。原括号的 Pfaffian 相差符号为 ${pf}。`+comment[1]],
 metric:[t`For $xJ_1+yJ_2+zJ_3$ list the three sets of upper triangular entries in order. Each two-digit label denotes a matrix position, preceded by its signed coefficient. The original data are ${edges}. Use the diagonal normalization under Ricci curvature.`,t`按 $xJ_1+yJ_2+zJ_3$ 的三个坐标依次列上三角元。两位数字表示行、列，其前为带符号系数。原始数据为 ${edges}。度量取 Ricci 栏所列的对角归一化。`],
 formula:pf,keywords:'Lauret Oscari Pfaffian type (3,8) nonsingular two-step nilsoliton'},ref,normalize,
 ['Use the balanced matrices in the trace.','迹公式中使用已归一化的矩阵。'],
 [t`For a matched edge of final weight $w_e=c_e^2 e^{Y_e}$ the corresponding horizontal plane has curvature $-3w_e/4$ and either incident mixed plane has curvature $w_e/4$.`,t`取归一化权重 $w_e=c_e^2 e^{Y_e}$，该边的水平面曲率为 $-3w_e/4$，任一端点与对应中心方向的混合平面曲率为 $w_e/4$。`]);
});
const repRef=lo(23,'Section 5.1, compact Lie algebra representations and reference [L99]');
const repProof=[t`The scalar Casimir gives the first identity. Invariance of the trace form and simplicity of the central Lie algebra before making it abelian give the second by taking the trace.`,t`标量 Casimir 算子给出第一式。在把中心李代数改为交换代数之前，由其单性及迹型的不变性，再取迹得到第二式。`];
const cas=a=>[t`For the chosen basis the adjoint Casimir is $c_{\rm ad}=${a}$. Thus $L=lC^2-lC c_{\rm ad}s^2/2$ by expanding $\sum_{a,b}\|[J_a,J_b]\|^2$.`,t`所取基下伴随表示的 Casimir 常数为 $c_{\rm ad}=${a}$。展开 $\sum_{a,b}\|[J_a,J_b]\|^2$ 得 $L=lC^2-lC c_{\rm ad}s^2/2$。`];
const plane=M=>[t`The minimum on horizontal planes is $-3M^2/4$ and the maximum on horizontal-central planes is $M^2/4$, with $M=\max_{|z|=1}\|J_z\|_{\rm op}=${M}$. Choose a maximizing pair $X,z$ and $Y=J_z X/M$.`,t`水平面中的最小值为 $-3M^2/4$，水平与中心的混合平面中最大值为 $M^2/4$，其中 $M=\max_{|z|=1}\|J_z\|_{\rm op}=${M}$。取达到最大值的 $X,z$，再取 $Y=J_z X/M$。`];
for(const odd of [true,false]){
 const mod=odd?t`$r=3,5,\ldots,\quad l=2(r+1)$`:t`$r=4,6,\ldots,\quad l=r+1$`;
 const J=t`$q=3,\quad J_z=s\,d\pi_r(z),\quad s^2=6/[r(r+2)(l+12)]$`;
 const V=odd?['underlying real representation','底实表示']:['invariant real form','不变实形式'];
 const obs=odd?['Every nonzero central direction acts invertibly. The first case has dimension eleven.','每个非零中心方向对应的算子都可逆。首例维数为十一。']:['Every nonzero central direction gives a one-dimensional kernel. The first case has dimension eight.','每个非零中心方向对应一维核。首例维数为八。'];
 add({id:odd?'EXQ04':'EXQ05',slug:odd?'su2-odd-nilsoliton':'su2-even-nilsoliton',
 name:odd?['Odd symmetric powers of SU(2)','SU(2) 的奇次对称幂']:['Even symmetric powers of SU(2)','SU(2) 的偶次对称幂'],
 space:t`N_{\pi_r}\cong\mathbb R^{l+3}`,dim:odd?'4k+3, k≥2':'2k+4, k≥2',fits:odd?'11+odd':'8+even',year:'1999',authors:'J. Lauret · compact representations',
 summary:[t`Take the ${V[0]} of $\operatorname{Sym}^r\mathbb C^2$ with ${mod}. `+obs[0],t`取 $\operatorname{Sym}^r\mathbb C^2$ 的${V[1]}，${mod}。`+obs[1]],
 metric:[t`Identify $Z$ with imaginary quaternions with their usual norm. Put ${J}. The weights on a unit direction are $r,r-2,\ldots,-r$ before scaling, repeated twice upon complexifying the underlying real module for odd degree. Their squares average $r(r+2)/3$, giving Casimir $r(r+2)$.`,t`中心取带通常内积的纯虚四元数空间。令 ${J}。归一化前单位方向的权为 $r,r-2,\ldots,-r$。奇次时底实表示复化后每个权出现两次。权的平方平均为 $r(r+2)/3$，故 Casimir 常数为 $r(r+2)$。`],formula:J,keywords:'SU(2) compact representation two-step nilsoliton binary forms'},repRef,repProof,cas(8),plane('sr'));
}
const adj=t`$l=q=\dim\mathfrak k,\quad J_z=s\,\operatorname{ad}_z,\quad s^2=2/5$`;
add({id:'EXQ06',slug:'adjoint-nilsoliton',name:['The adjoint two-step group','伴随表示的二步幂零群'],space:t`N_{\rm ad}\cong\mathfrak k\oplus\mathfrak k`,dim:'2 dim k',fits:'16+even',authors:'J. Lauret · compact representations',year:'1999',
 summary:[t`Take a compact simple Lie algebra $\mathfrak k$ of rank at least two. A regular $z$ gives $\dim\ker J_z=\operatorname{rank}\mathfrak k$. Both $\mathrm{Ric}$ eigenvalues are dimension independent, $-1/5$ and $1/10$.`,t`取秩至少二的紧单李代数 $\mathfrak k$。对正则元 $z$ 有 $\dim\ker J_z=\operatorname{rank}\mathfrak k$。两个 Ricci 特征值 $-1/5$ 与 $1/10$ 均与维数无关。`],
 metric:[t`Each copy has the negative Killing form. Take ${adj}. Only brackets of two vectors in the first copy survive and take values in the second. The unscaled adjoint Casimir is one by the Killing normalization.`,t`两份空间都用负 Killing 型，取 ${adj}。仅保留第一份中两向量之间的括号，取值于第二份。负 Killing 型归一化使未缩放的伴随 Casimir 常数为一。`],formula:adj,keywords:'adjoint compact simple Lie algebra nilsoliton'},repRef,repProof,cas(1),plane(t`s\max_{\alpha}\|\alpha\|`));
const cliff=t`$q\ge4,\qquad J_z=s\,c(z),\quad c(z)^2=-|z|^2I,\quad s^2=2/(l+4q)$`;
add({id:'EXQ07',slug:'clifford-higher-centre',name:['H-type groups with larger centre','高维中心的 H 型群'],space:t`N(V,Z)\cong\mathbb R^{l+q}`,dim:'l+q, q≥4',fits:'12+',authors:'A. Kaplan',year:'1981',
 summary:[t`Choose any nonzero real orthogonal Clifford module of dimension $l$ for $q\ge4$ negative generators. For instance $q=4,l=8$ gives dimension twelve. Lower centre dimensions have separate entries.`,t`取任意非零的 $l$ 维实正交 Clifford 模，负平方生成元个数为 $q\ge4$。例如 $q=4,l=8$ 给出十二维。低维中心另列。`],
 metric:[t`Use skew-adjoint Clifford multiplication with ${cliff}. All mixed horizontal-central planes have the same positive sectional curvature $s^2/4$.`,t`用斜自伴的 Clifford 乘法，${cliff}。每个水平与中心的混合平面都有相同的正截面曲率 $s^2/4$。`],formula:cliff,keywords:'Kaplan Clifford module generalized Heisenberg H type'},lo(2,'H-type groups, after Kaplan, and Theorem 2.16'),
 ['Polarize the Clifford relation and take traces.','将 Clifford 关系极化并取迹。'],
 [t`Anticommutation for distinct indices gives $L=lq(2-q)s^4$.`,t`不同指标的反交换关系给出 $L=lq(2-q)s^4$。`],plane('s'));
})();
