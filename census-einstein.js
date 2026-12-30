/* Only constant potentials belong to the Einstein directory. */
(()=>{
'use strict';
const t=String.raw;
const common=[
 {label:'Lie groups and Riemannian symmetric spaces',url:'https://math.univ-cotedazur.fr/u/pecastaing/symmetric_spaces.pdf'},
 {label:'S. Gudmundsson & A. Lindström · A unifying framework for complex-valued eigenfunctions via the Cartan embedding · Table 1',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12234617/'}
];
const row=(en,zh,refs=[])=>[en,zh,refs];
const both=x=>row(x,x);
const mix='mixed';
function add(o){
 const {id,slug,name,spaceTex,summary,metric,formula,fields,dim,fits,kahler,symmetry,related}=o;
 const pos=o.sign===1,flat=o.sign===0,scalar=flat?'flat':pos?'positive':'negative',type=flat?'steady':pos?'shrinking':'expanding';
 const ns=flat?'0':pos?'1/2':'-1/2',sc=flat?'0':pos?'n/2':'-n/2';
 const op=flat?mix:pos?'nonnegative':'nonpositive',pic=pos?'weak':'fails';
 const data={id,slug,type,group:pos?'einstein':type,family:pos?'einstein':flat?'ricciflat':'einstein',compact:pos,gradient:true,kahler,space:spaceTex,spaceTex,name,summary,metric,formula,dim,fits,symmetry,authors:o.authors||'Élie Cartan · symmetric spaces',year:'',recordedBy:'Wen-Qi Li',refs:[],related,keywords:'Einstein '+(flat?'Ricci-flat Ricci 平坦':'symmetric space 对称空间')};
 ATLAS_DATA.push(data);
 const val=t`$\mathrm{Ric}=${ns}\,g,\quad |\mathrm{Ric}|^2=${flat?'0':'n/4'}$`;
 const ric=flat?t`$\mathrm{Ric}=0$`:val;
 const ricNote=flat?['The parallel spinor on the universal cover implies Ricci flatness. ','万有覆盖上存在平行旋量，故 Ricci 平坦。']:['Atlas calculation in real dimension $n$. ','本站推导，$n$ 为实维数。'];
 const scalarRange='$R(M)=\\{'+sc+'\\}$';
 const out={ricci:row(ricNote[0]+ric,ricNote[1]+ric),range:both(scalarRange),...fields};
 if(flat){
  const why='The metric is Ricci-flat and nonflat. Where the curvature tensor is nonzero, scalar curvature zero forces both signs, and the operator is traceless.';
  out.sectional=row(why,'度量 Ricci 平坦且非平坦。凡曲率张量非零处，由标量曲率为零可知截面曲率正负兼有，曲率算子亦无迹。');
  out.operator=row('At any nonflat point the operator has positive and negative eigenvalues by its trace.','在任意非平坦点，曲率算子因迹为零而有正负特征值。');
  out.pic=row('Nonnegative isotropic curvature fails. The frame average is zero. If all frame values were nonnegative, reversing one vector and permuting the frame would force vanishing of all disjoint four-index components and of the isotropic sums, hence flatness for an Einstein metric.','非负迷向曲率不成立。标架平均为零，若处处非负则每个标架上均为零。反转一个向量再轮换标架得四个互异指标的分量与迷向和均为零，由 Einstein 条件即得平坦。');
 }else out.pic=pos?row('Nonnegative curvature operator implies weak PIC2, PIC1 and PIC.','曲率算子非负，故满足弱 PIC2、PIC1 和 PIC。'):row('The frame average of isotropic curvature is negative, excluding weak PIC and its stronger variants.','迷向曲率在标架上的平均值为负，故不满足弱 PIC 及其加强条件。');
 const brief=AtlasBriefs[slug]={ricci:[ric,ric],range:[scalarRange,scalarRange]};
 for(const [k,s] of Object.entries(o.lead||{}))brief[k]=Array.isArray(s)?s:[s,s];
 ATLAS_FACTS.push({id,fields:out,signs:{sectional:o.sec||op,operator:op,scalar,pic,pic1:pic,pic2:pic,precision:'exact'},sources:o.sources||common.slice(),mode:'unlisted',ric:scalar,end:pos?'compact':o.end||'other'});
}
const classes=[
 ['real','Real','实','\\mathbb R',1,'SU(r)/SO(r)','SL(r,\\mathbb R)/SO(r)','r(r+1)/2−1','r(r-1)/2'],
 ['complex','Complex','复','\\mathbb C',2,'SU(r)','SL(r,\\mathbb C)/SU(r)','r²−1','r^2-1'],
 ['quaternionic','Quaternionic','四元数','\\mathbb H',4,'SU(2r)/Sp(r)','SU^*(2r)/Sp(r)','r(2r−1)−1','r(2r+1)']
];
for(const [tag,en,cn,k,a,co,nc,dim,b] of classes)for(const sign of [1,-1]){
 const pos=sign>0,pre=pos?'compact':'dual',mirror=pos?'dual':'compact',eps=pos?'+1':'-1';
 const space=pos?co:nc, group=space.split('/')[0].replaceAll('\\mathbb ','');
 const scale=t`$r\ge3,\ \mathbb F=${k},\ \delta=${a},\ c=2\delta r,\ \epsilon=${eps}$`;
 const jac=t`$\epsilon(x_i-x_j)^2/c\quad (i<j)$`;
 const range=pos?t`$0\le K\le1/(\delta r)$`:t`$-1/(\delta r)\le K\le0$`;
 const op=t`$\epsilon n/(4b)\ [b],\quad 0\ [n(n-1)/2-b],\quad b=${b}$`;
 add({id:'EHM'+a+pre[0],slug:'einstein-'+tag+'-matrix-'+pre,sign,spaceTex:space,dim:dim.replace('²','^2'),fits:'5+',kahler:false,
  name:pos?[[null,'Special unitary modulo special orthogonal','Special unitary groups',null,'Special unitary modulo symplectic'][a],[null,'特殊酉群模特殊正交群','特殊酉群的双不变度量',null,'特殊酉群模辛群'][a]]:[en+' determinant-one positive matrices',cn+'行列式为一的正定矩阵空间'],
  summary:[t`The ${pos?'compact dual of the ':''}determinant-one positive Hermitian matrices over $${k}$. The rank is $r-1$ and there are flat two-planes.`,t`$${k}$ 上行列式为一的正定自伴矩阵空间${pos?'的紧对偶':''}。秩为 $r-1$，存在平坦二平面。`],
  metric:[scale+'. Use the symmetric-pair tangent model of traceless self-adjoint matrices with the metric below and constant potential. The tangent matrix is the infinitesimal group generator.',scale+'。在对称对中用无迹自伴矩阵表示切向生成元，取下列度量与常势函数。'],
  formula:t`g(X,Y)=c\,\mathrm{Re}\,\mathrm{tr}(X^*Y),\qquad R_{X/\sqrt c}Y=(\epsilon/c)[X,[X,Y]]\quad (|X|_0=1)`,
  symmetry:a===2&&pos?'SU(r) × SU(r)':group.replace('^*','*'),related:['einstein-'+tag+'-matrix-'+mirror,pos?'homogeneous':'negative-einstein'],
  fields:{
   sectional:row(range+t`. In a Frobenius orthonormal model diagonalize the first unit direction, $\sum x_i=0,\ \sum x_i^2=1$. The normalized Jacobi eigenvalues on its orthogonal complement are ${jac}, each repeated $\delta$ times, together with $r-2$ diagonal zeros. The largest squared gap is two, attained at $(1,-1,0,\ldots)/\sqrt2$. The trace is $\epsilon\delta r/c$.`,range+t`。在 Frobenius 单位模型中对角化第一方向，$\sum x_i=0,\ \sum x_i^2=1$。其正交补上的归一化 Jacobi 特征值为 ${jac}，各重 $\delta$，另有 $r-2$ 个对角零值。差的平方最大为二，由 $(1,-1,0,\ldots)/\sqrt2$ 达到。迹为 $\epsilon\delta r/c$。`),
   operator:row(op+t`. Multiplicities are in brackets. The commutator maps onto the isotropy algebra. The operator is a signed Gram operator, scalar on that image by adjoint invariance (for $SO(4)$ reflection interchanges the ideals). Its trace is $R/2$.`,op+t`。方括号表示重数。交换子映满迷向代数，曲率算子为带符号的 Gram 算子。由伴随不变性在像上为标量（$SO(4)$ 情形反射交换两个理想），迹为 $R/2$。`),
   ...(pos?{}:{operatorEnd:both(t`$\nabla\mathrm{Rm}=0$`)})
  },lead:{sectional:range,operator:op}
 });
 const rankMin=a===1?3:2;
 const compactSpace=a===1?'SO(p+q)/(SO(p)\\times SO(q))':a===2?'SU(p+q)/S(U(p)\\times U(q))':'Sp(p+q)/(Sp(p)\\times Sp(q))';
 const gr=pos?compactSpace:compactSpace.replace('p+q','p,q').replace('SO(p,q)','SO_0(p,q)');
 const param=t`$q\ge p\ge ${rankMin},\ \mathbb F=${k},\ \delta=${a},\ \epsilon=${eps},\ c=2[\delta(p+q-2)+4(\delta-1)]$`;
 const jacg=t`$(x_i\pm x_j)^2\ [\delta]\ (i<j),\quad x_i^2\ [\delta(q-p)],\quad 4x_i^2\ [\delta-1],\quad 0\ [p-1]$`;
 const top=a===1?2:4,kg=pos?t`$0\le K\le ${top}/c$`:t`$-${top}/c\le K\le0$`;
 const alg=a===1?'j(j-1)/2':a===2?'j^2-1':'j(2j+1)';
 const ope=t`$\delta q\ [b_p],\quad\delta p\ [b_q]${a===2?',\\quad 2(p+q)\\ [1]':''},\quad b_j=${alg}$`;
 add({id:'EGR'+a+pre[0],slug:'einstein-'+tag+'-grassmann-'+pre,sign,spaceTex:gr,dim:(a===1?'':a)+'pq',fits:(a*rankMin*rankMin)+'+',kahler:a===2,
  name:[(a===1?'Oriented real':en)+' Grassmannians'+(pos?'':' · noncompact dual'),(a===1?'定向实':cn)+' Grassmann 流形'+(pos?'':'的非紧对偶')],
  summary:[t`Each tangent vector is a rectangular matrix over $${k}$. Singular values determine the entire Jacobi spectrum. The rank is $p$.`,t`切向量可表示成 $${k}$ 上的矩形矩阵，奇异值决定完整的 Jacobi 谱。秩为 $p$。`],
  metric:[param+'. Use constant potential and identify tangent vectors with the off-diagonal block of the Lie algebra.',param+'。取常势函数，用李代数的非对角块表示切向量。'],
  formula:t`g(X,Y)=c\,\mathrm{Re}\,\mathrm{tr}(X^*Y),\quad X,Y\in\mathbb F^{q\times p}`,symmetry:gr.split('/')[0].replace('_0','₀'),
  related:['einstein-'+tag+'-grassmann-'+mirror,pos?'homogeneous':'negative-einstein'],
  fields:{
   sectional:row(kg+t`. For a Frobenius unit direction with singular values $x_i$, multiply the following list by $\epsilon/c$. ${jacg}. Indeed the unscaled Jacobi map is $Y\mapsto XX^*Y+YX^*X-2XY^*X$. Diagonalize $X$ by singular value decomposition and split paired entries, extra rows and diagonal entries. The trace gives $\epsilon/2$ after scaling. Equal nonzero singular values attain the real bound and a rank-one direction attains the other bounds.`,kg+t`。设 Frobenius 单位方向的奇异值为 $x_i$，下列谱乘以 $\epsilon/c$ 即为 Jacobi 谱。${jacg}。未缩放的正号算子为 $Y\mapsto XX^*Y+YX^*X-2XY^*X$。奇异值分解后分成非对角成对项、多余行及对角项。缩放后迹为 $\epsilon/2$。实情形取两个相等的非零奇异值达到界，其余情形取秩一方向。`),
   operator:row(t`Multiply ${ope} by $\epsilon/c$ and fill the remaining dimensions of $\Lambda^2$ with zeros. For the bracket map $B$, $BB^*$ on the isotropy algebra has quadratic form $\|Y\mapsto DY-YA\|_{HS}^2/2$ for diagonal blocks $(A,D)$ with squared norm $(|A|^2+|D|^2)/2$. The traceless summands are orthogonal. In the complex case the relative central direction gives the extra simple eigenvalue.`,t`将 ${ope} 乘以 $\epsilon/c$，$\Lambda^2$ 的剩余维数均为零特征值。对括号映射 $B$，在对角块 $(A,D)$ 的范数平方取 $(|A|^2+|D|^2)/2$ 时，$BB^*$ 的二次型为 $\|Y\mapsto DY-YA\|_{HS}^2/2$。无迹分量正交，复情形另有相对中心方向贡献的单特征值。`),
   ...(pos?{}:{operatorEnd:both(t`$\nabla\mathrm{Rm}=0$`)})
  },lead:{sectional:kg,operator:t`$\epsilon/c$`+' × '+ope}
 });
}

for(const [tag,en,zh,model,dim,fit,a,b,c,op] of [
 ['complex','Complex','复',t`SU(q,1)/S(U(q)\times U(1))`,'2q','4+even','1','2q-2','4(q+1)',t`$-1/2\ [1],\ -1/[2(q+1)]\ [q^2-1]$`],
 ['quaternionic','Quaternionic','四元数',t`Sp(q,1)/(Sp(q)\times Sp(1))`,'4q','8+4','3','4q-4','8(q+2)',t`$-q/[2(q+2)]\ [3],\ -1/[2(q+2)]\ [q(2q+1)]$`],
 ['cayley','Cayley','Cayley ',t`F_{4(-20)}/\mathrm{Spin}(9)`,'16','16','7','8','72',t`$-1/9\ [36]$`]
]){
 const cay=tag==='cayley',quat=tag==='quaternionic';
 const jac=t`$-4/c\ [${a}],\quad -1/c\ [${b}],\qquad c=${c}$`;
 const range=t`$-4/c\le K\le-1/c$`;
 const dual=cay?'cayley-plane':quat?'quaternionic-projective':'complex-projective';
 const factor=t`$\mathcal S_\beta(s)=\sinh(s\sqrt{\beta/c})/\sqrt{\beta/c}$`;
 const why=cay?['The bracket image is the simple isotropy algebra of dimension 36. Its nonzero eigenvalue is the trace divided by 36.','括号像为 36 维单迷向代数，非零特征值为迹除以 36。']:['Use the noncompact matrix Grassmannian bracket with one column. Omit the zero-dimensional traceless one-by-one complex summand.','对非紧矩阵 Grassmann 流形的括号取一列。复情形去掉零维的一阶无迹分量。'];
 const pref=cay?'':'$q\\ge2$. ';
 add({id:'ERK'+tag.slice(0,2),slug:'einstein-'+tag+'-hyperbolic',sign:-1,spaceTex:model,dim,fits:fit,kahler:!quat&&!cay,sec:'negative',
 name:[en+' hyperbolic '+(cay?'plane':'spaces'),zh+'双曲'+(cay?'平面':'空间')],
 summary:[pref+'The rank-one noncompact dual of the projective model. The ratio of the extremal sectional curvatures is four.'+(quat?' This is the symmetric subfamily of the three-dimensional center Damek–Ricci entry.':''),pref+'相应射影空间的秩一非紧对偶。截面曲率的两个端点之比为四。'+(quat?'它也是中心维数三的 Damek–Ricci 条目中的对称子族。':'')],
 metric:[t`Normalize the two radial eigenvalues by requiring trace $-1/2$. The potential is constant. For ${factor} the volume density in geodesic polar coordinates is given below.`,t`将两个径向特征值归一化到迹为 $-1/2$，取常势函数。记 ${factor}，测地极坐标体积密度如下。`],
 formula:t`J(s)=\mathcal S_4(s)^{${a}}\mathcal S_1(s)^{${b}},\qquad c=${c}`,symmetry:cay?'F₄(−20)':quat?'Sp(q,1)':'SU(q,1)',related:[dual,'real-hyperbolic-expander',...(quat?['damek-ricci-expander']:[])],
 fields:{sectional:row(range+'. The Jacobi eigenvalues with multiplicity in each unit direction are '+jac+'. The two coefficients of the volume density solve the corresponding scalar Jacobi equations.',range+'。各单位方向的 Jacobi 特征值与重数为 '+jac+'，体积密度的两个因子分别解相应的标量 Jacobi 方程。',[1,2]),
 operator:row(op+'. All remaining eigenvalues are zero. '+why[0],op+'。其余特征值均为零。'+why[1]),
 volume:both(t`$\lim_{s\to\infty}s^{-1}\log\operatorname{Vol}B_s=(2\cdot ${a}+${b})/\sqrt c$`)},
 sources:[common[0],{label:'H. Karcher · A geometric classification of positively curved symmetric spaces and the isoparametric construction of the Cayley plane',url:'https://archive.numdam.org/item/AST_1988__163-164__111_0.pdf'}],lead:{sectional:range,operator:op}});
}
const row0=(id,slug,name,spaceTex,authors,summary,metric,formula,vol,infinity,related,sources,symmetry,dim='4')=>add({
 id,slug,sign:0,name,spaceTex,dim,fits:dim,kahler:dim==='4',metric,summary,formula,authors,related,sources,symmetry,
 end:['kronheimer-de','bryant-salamon-spin7'].includes(slug)?'cone':'other',fields:{volume:both(vol),infinity:row(...infinity,[1])}});
const ax=(label,id)=>({label,url:'https://arxiv.org/abs/'+id});
row0('ERF1','kronheimer-de',['Kronheimer · ALE spaces of type D and E','Kronheimer · D、E 型 ALE 空间'],
 t`\widetilde{\mathbb C^2/\Gamma}`,'P. B. Kronheimer',
 ['The noncyclic finite subgroups of $SU(2)$ give the binary dihedral, tetrahedral, octahedral and icosahedral cases. The exceptional curves have negative Cartan intersection matrix.',
 '取 $SU(2)$ 的非循环有限子群，即二元二面体、二元四面体、二元八面体和二元二十面体群。例外曲线的交矩阵为相应 Cartan 矩阵的负值。'],
 ['Take the hyperkähler quotient at a regular level with real parameter in a Weyl chamber and complex parameter zero, with constant soliton potential.','在实参数位于 Weyl 室内、复参数为零的正则水平取超 Kähler 商，孤立子势为常数。'],
 t`\Gamma\subset SU(2),\qquad D_k\ (k\ge4),\quad E_6,E_7,E_8`,
 t`$\operatorname{AVR}=1/|\Gamma|$`,
 ['The tangent cone at infinity is the Euclidean quotient by the group. Its link volume gives the ratio.','无穷远切锥是该群作用下的欧氏商，截面体积给出渐近体积比。'],['gh-ale','steady-du-val-de'],
 [{label:'H. Nakajima · ALE gravitational instantons, Theorem 98.1',url:'https://member.ipmu.jp/hiraku.nakajima/TeX/adhm.pdf#page=33'},{label:'L. Foscolo · Gravitational instantons and degenerations of Ricci-flat metrics on the K3 surface',url:'https://www.homepages.ucl.ac.uk/~ucahlfo/Survey_K3.pdf'}],'—');
const alf=ax('B. Schroers & M. Singer · Dₖ gravitational instantons as superpositions of Atiyah–Hitchin and Taub–NUT geometries','2004.02759');
row0('ERF2','atiyah-hitchin',['Atiyah–Hitchin manifold','Atiyah–Hitchin 流形'],t`\mathcal M_2^0`,'M. Atiyah & N. Hitchin',
 ['The four-dimensional reduced moduli space of charge-two monopoles, with the dihedral ALF end.','荷为二的单极子的四维约化模空间，带二面体型 ALF 端。'],
 ['Use the hyperkähler moduli metric with translations and the overall phase removed. Take constant potential.','去掉平移和整体相位，取模空间的超 Kähler 度量与常势函数。'],
 t`\operatorname{Ric}=0,\quad C_\infty=\mathbb R^3/\{\pm1\}`,t`$\operatorname{Vol}B_s\asymp s^3$`,
 ['At infinity the circle has bounded length and collapses in the spatial blow-down to the three-dimensional quotient.','无穷远处圆纤维长度有界，空间吹降时塌缩至三维商空间。'],['dihedral-alf','gh-alf'],[ax('L. Foscolo · Deformation theory of periodic monopoles (with singularities) · Introduction','1411.6946'),alf],'SO(3)');
row0('ERF3','dihedral-alf',['Dihedral ALF gluing metrics','二面体型 ALF 拼接度量'],t`D_k\ \mathrm{ALF},\ k\ge 3`,'B. Schroers & M. Singer',
 ['A family built from one Atiyah–Hitchin region and $k$ Taub–NUT regions.','由一个 Atiyah–Hitchin 区域和 $k$ 个 Taub–NUT 区域拼接得到。'],
 ['Use distinct nonzero points modulo the antipodal map and sufficiently small gluing parameter. The resulting hyperkähler metrics have constant soliton potential.','选取模对径映射后互异的非零点及充分小的拼接参数。所得超 Kähler 度量配常孤立子势。'],
 t`p_i\in\mathbb R^3\setminus\{0\},\quad p_i\ne\pm p_j\ (i\ne j)`,t`$\operatorname{Vol}B_s\asymp s^3$`,
 ['The ALF circle fibration has asymptotic base $\\mathbb R^3/\\{\\pm1\\}$.','ALF 圆纤维化的渐近底空间为 $\\mathbb R^3/\\{\\pm1\\}$。'],['atiyah-hitchin','gh-alf'],[alf],'—');
row0('ERF4','bryant-salamon-spin7',['Bryant–Salamon · Spin(7) spinor bundle','Bryant–Salamon · Spin(7) 旋量丛'],t`\mathbb S(S^4)`,'R. Bryant & S. Salamon',
 ['The real rank-four spinor bundle over the round four-sphere carries a complete asymptotically conical metric of holonomy Spin(7).','圆四维球面上的实秩四旋量丛带完备的渐近锥形 Spin(7) 和乐群度量。'],
 ['Take the Bryant–Salamon metric with any overall scale and constant potential.','取 Bryant–Salamon 度量，允许整体缩放，势函数为常数。'],
 t`\mathrm{Hol}(g)=\mathrm{Spin}(7),\quad C_\infty=C(S^7_{\mathrm{sq}})`,t`$\operatorname{Vol}B_s\asymp s^8$`,
 ['The link of the asymptotic cone is the squashed Einstein seven-sphere.','渐近锥截面为压扁的 Einstein 七维球面。'],['fhn-g2','homogeneous'],[ax('F. Lehmann · Deformations of asymptotically conical Spin(7)-manifolds','2101.10310'),ax('Complete non-compact Spin(7)-manifolds from self-dual Einstein 4-orbifolds','1901.04074')],'Sp(2)','8');

// Split the constant member from the affine drift without changing old links.
const eu=ATLAS_DATA.find(d=>d.slug==='steady-euclidean');
const ez={...eu,id:'ERF0',slug:'euclidean-constant',family:'ricciflat',name:['Euclidean space · constant potential','欧氏空间 · 常势函数'],
 summary:['The flat steady metric with zero soliton vector field.','孤立子向量场为零的平坦稳态度量。'],
 metric:['In real dimension $n\\ge1$ choose the additive constant to be zero.','取实维数 $n\\ge1$，并将势函数的加法常数取为零。'],
 formula:t`g=\sum_i dx_i^2,\qquad f=0`,related:['steady-euclidean','gaussian-shrinker','gaussian-expander'],recordedBy:'Wen-Qi Li',refs:[]};
ATLAS_DATA.push(ez);
ATLAS_FACTS.push({id:ez.id,fields:{ricci:both(t`$\mathrm{Ric}=0$`),range:both(t`$R(M)=\{0\}$`),sectional:both('$K=0$'),operator:both(t`$\mathcal R=0$`),volume:both(t`$\operatorname{Vol} B_s=\omega_n s^n$`),spectrum:both(t`$\operatorname{spec}(-\Delta_f)=[0,\infty)$`)},
 signs:{scalar:'flat',sectional:'flat',operator:'flat',precision:'exact'},sources:ATLAS_FACTS.find(r=>r.id===eu.id).sources.slice(0,1),mode:'unlisted',ric:'flat',end:'flat'});
AtlasBriefs[ez.slug]={};
eu.formula+=t`,\qquad a\ne0`;
eu.name=['Euclidean steady soliton · nonzero drift','欧氏稳态孤立子 · 非零漂移'];
eu.metric=['Here $a\\ne0$. The rotations preserving the drift are exactly those fixing $a$.','本条取 $a\\ne0$。保持漂移的旋转恰为固定 $a$ 的旋转。'];
eu.related=[ez.slug,...eu.related];
})();
