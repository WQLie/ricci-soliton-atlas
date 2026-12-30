/* Filiform nilsolitons. Real dimension is n throughout, independent of bracket conventions. */
(()=>{
'use strict';
const t=String.raw,src=(label,url)=>({label,url});
const nik=src('Y. Nikolayevsky · Einstein solvmanifolds with a simple Einstein derivation · Section 4, (8)–(9), Table 1 and the proof for V(n) on p. 9','https://arxiv.org/pdf/0707.4595#page=7');
const pay=q=>src('T. L. Payne · The existence of soliton metrics for nilpotent Lie groups · Theorem '+(q?'35':'25')+' and Corollary 36','https://arxiv.org/pdf/0809.5068#page='+(q?'44':'33'));
const jpw=src('M. Jablonski, P. Petersen & M. B. Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7(1)','https://arxiv.org/pdf/1409.3251#page=2');
const criterion=src('M. Jablonski, P. Petersen & M. B. Williams · Linear stability of algebraic Ricci solitons · Proposition 2.9 and Corollary 2.12','https://arxiv.org/pdf/1309.6017#page=9');
const growth=src('E. Breuillard · Geometry of locally compact groups of polynomial growth and shape of large balls · Corollaries 1.6, 1.9 and (4)','https://arxiv.org/pdf/0704.0095#page=8');
const nil=t`$D=\mathrm{Ric}^\sharp+I/2,\quad (d\Phi_\tau)_e=\exp(-\tau D)$.`;
const vol=t`$\operatorname{Vol} B(e,r)\sim c r^{1+n(n-1)/2},\quad c>0$.`;
function add(data,fields,sources){
 const q=data.id==='EXF02',witt=data.id==='EXF03';
 ATLAS_DATA.push({type:'expanding',group:'expanding',family:'homogeneous',compact:false,kahler:null,gradient:false,recordedBy:'Wen-Qi Li',symmetry:'Nilpotent',spaceTex:data.space,refs:[],...data});
 const signs={scalar:'negative',precision:'exact',operator:'mixed',sectional:'mixed',pic:'fails',pic1:'fails',pic2:'fails'};
 ATLAS_FACTS.push({id:data.id,ric:'mixed',end:'other',mode:witt?'unlisted':'strict',sources:[...sources,jpw,growth,...(witt?[]:[criterion])],signs,fields:{
 ...fields,
 pic:[t`The orthonormal four-frame average $4R/(n(n-1))$ is negative, excluding weak PIC.`,t`正交四标架上的迷向曲率平均值 $4R/(n(n-1))$ 为负，排除弱 PIC。`,[]],
 infinity:['The left translations identify curvature tensors at every point. The norms of curvature and Ricci are constant and positive.','左平移把各点的曲率张量对应起来。曲率张量与 Ricci 张量的范数为正常数。',[]],
 volume:[t`${vol} The lower central series has layer dimensions $2,1,\ldots,1$ in degrees $1$ through $n-1$. Apply the Bass–Guivarc’h formula and ball volume asymptotics.`,t`${vol} 下中心列从第 $1$ 层到第 $n-1$ 层的维数依次为 $2,1,\ldots,1$，代入 Bass–Guivarc’h 公式及球体积渐近定理即得。`,[sources.length+2]],
 cone:['The pointed metric blow-down is the associated graded Carnot group with its horizontal length metric. '+(witt?'In the associated grading only the brackets with the first generator survive. This gives the standard filiform group.':'Here the given group is already stratified, with horizontal layer spanned by $T,E_1$.'),'度量的指向吹降极限为相伴分次 Carnot 群，赋予水平长度度量。'+(witt?'相伴分次中只有与首个生成元的括号保留，得到标准丝状群。':'该群本身已有分层，水平层由 $T,E_1$ 张成。'),[sources.length+2]],
 stability:fields.stability||[(q?'In dimension six':'In dimensions five and six')+' the metric is strictly linearly stable for the curvature-normalized Ricci flow by Theorem 1.7(1).','由定理 1.7(1)，'+(q?'六维':'五维及六维')+'成员对曲率归一化 Ricci 流严格线性稳定。',[sources.length+1]]
 }});
}
const weights=t`$C=m(m^2-1)/12,\quad s^2=1/[2(C+1)],\quad w_i=s\sqrt{i(m-i)},\quad s>0$.`;
const chain=t`[T,E_i]=w_iE_{i+1}\quad(1\le i<m)`;
const coord=t`$K(T,E_i)=(w_{i-1}^2-3w_i^2)/4,\quad w_0=w_m=0$.`;
const ops=t`$A=\operatorname{ad}_T|_V=S+H,\quad S^*=S,\ H^*=-H,\quad M=-S^2-[S,H]$.`;
const eig=t`$\sigma_i=s(i-(m+1)/2),\qquad i=1,\ldots,m$.`;
const why=[t`On homogeneous polynomials of degree $m-1$, identify $E_i$ with $\sqrt{\binom{m-1}{i-1}}x^{m-i}y^{i-1}$. Then $S=s(y\partial_x+x\partial_y)/2$ is diagonal in monomials in $x+y,x-y$ with eigenvalues ${eig}`,
 t`在 $m-1$ 次齐次多项式空间中，将 $E_i$ 对应于 $\sqrt{\binom{m-1}{i-1}}x^{m-i}y^{i-1}$。则 $S=s(y\partial_x+x\partial_y)/2$ 在 $x+y,x-y$ 的单项式基中对角化，特征值为 ${eig}`];
for(const q of [false,true]){
 const b=q?t`$b^2=2/(m+4),\ b>0,\ Z\perp V\oplus\mathbb RT$.`:'';
 const extra=q?t`,\qquad [E_i,E_{m+1-i}]=(-1)^{i+1}bZ\quad(1\le i\le m/2)`:'';
 const ric=q?t`$\rho_T=-Cs^2,\quad \rho_i=s^2(i-(m+1)/2)-b^2/2,\quad \rho_Z=mb^2/4$.`:t`$\rho_T=-Cs^2,\quad \rho_i=s^2(i-(m+1)/2)$.`;
 const T=q?t`$t=b^2/4,\quad F=F_0-tCs^2+(3m^2+5m)t^2/2$.`:t`$F=F_0$.`;
 const norm=t`$F=|\mathrm{Rm}|^2/4=\operatorname{tr}\mathcal R^2,\quad C_4=C(3m^2-7)/20,\quad F_0=s^4[(C^2+C_4)/2+C]$.`;
 const test=t`$2\sqrt{F}+\rho_{\max}<\operatorname{tr} D/2=n/4+R/2$.`;
 const stab=q?[t`For $m\ge6$, $\rho_{\max}=mt$ and $\operatorname{tr} D/2>(m+1)/4-mt/2$. For $m=6$, $F<169/400$ gives $2\sqrt F+mt<8/5$ and the right side exceeds $8/5$. For even $m\ge8$, $F<5/8$. At $m=8$ use $mt=1/3$ and thereafter $mt<1/2$ to conclude.`,
 t`当 $m\ge6$ 时，$\rho_{\max}=mt$ 且 $\operatorname{tr} D/2>(m+1)/4-mt/2$。在 $m=6$ 时 $F<169/400$，从而 $2\sqrt F+mt<8/5$，右端大于 $8/5$。对偶数 $m\ge8$ 有 $F<5/8$，在 $m=8$ 用 $mt=1/3$，之后用 $mt<1/2$ 即得。`]:
 [t`For $m\ge6$ use $\rho_{\max}=(m-1)s^2/2\le1/8$ and $\operatorname{tr}D/2>m/4$.`,
 t`当 $m\ge6$ 时，用 $\rho_{\max}=(m-1)s^2/2\le1/8$ 及 $\operatorname{tr} D/2>m/4$ 即得。`];
 const scalar=q?t`$R=-Cs^2-mb^2/4`:t`$R=-Cs^2`;
 const metric=t`$V=\operatorname{span}(E_1,\ldots,E_m)$. ${weights} ${b} ${nil}`;
 const op=q?t`$\displaystyle\begin{pmatrix}M&\beta JS\\\beta JS&\beta^2 I\end{pmatrix}\oplus\big[-\Lambda^2 S-\beta^2(\Lambda^2 J+2\omega\otimes\omega)\big]\oplus0$.`:t`$\mathcal R=M\oplus(-\Lambda^2 S)$`;
 const js=t`$\beta=b/2,\quad JE_i=(-1)^{i+1}E_{m+1-i},\quad \omega(u,v)=\langle Ju,v\rangle$.`;
 const qder=t`$JS=-SJ,\ JH=HJ$. $\nabla_Tu=Hu,\ \nabla_u T=-Su,\ \nabla_u v=\langle Su,v\rangle T+\beta\omega(u,v)Z,\ \nabla_Zu=\nabla_u Z=-\beta Ju$.`;
 const qspec=t`$\det((z-\beta^2)(zI-M)-\beta^2S^2)$.`;
 const block=t`$\operatorname{diag}(p_i^2-\beta^2)-2\beta^2\mathbf1\mathbf1^t$`;
 const k=t`$j=(m-1)/2,\qquad \operatorname{range} K=[\lambda_{\min}(M),s^2j^2]$.`;
 add({id:q?'EXF02':'EXF01',slug:q?'filiform-central':'filiform-standard',dim:q?'n=2r≥6, m=n-2':'n=m+1, m≥4',fits:q?'6+even':'5+',
 name:q?['Naturally graded filiform nilsolitons of type Q','Q 型自然分次丝状幂零孤立子']:['Standard filiform nilsolitons','标准丝状幂零孤立子'],
 authors:q?'T. L. Payne':'J. Lauret · T. L. Payne',year:q?'2008':'2002 / 2008',space:q?t`N(\mathfrak m_1(n)),\quad n=m+2`:t`N(\mathfrak m_0(n)),\quad n=m+1`,
 summary:q?[t`The second naturally graded filiform series has step $n-1$ and even dimension $n$. The alternating central bracket pairs the opposite ends of the chain.`,t`第二类自然分次丝状李代数的维数 $n$ 为偶数，幂零步数为 $n-1$。交错的中心括号将链中位置对称的基向量配对。`]:
 [t`A codimension-one abelian ideal and a single Jordan chain give step $n-1$ in dimension $n$. The four-dimensional case has a separate entry.`,t`余维一的交换理想与一条 Jordan 链给出维数 $n$、步数 $n-1$ 的幂零群。四维情形另列。`],
 metric:['Use the complete left-invariant metric on the simply connected group. The displayed basis is orthonormal. The automorphisms $\\Phi_\\tau$ generate the soliton field. '+metric,
 '取单连通群上的完备左不变度量，所列基正交归一。自同构族 $\\Phi_\\tau$ 给出孤立子向量场。'+metric],
 formula:chain+extra,keywords:'filiform nilsoliton naturally graded high step Lauret Payne '+(q?'Qn m1':'Ln m0'),related:[q?'filiform-standard':'filiform-central','nil-four-expander','truncated-witt']
 },{
 stability:[t`Strict linear stability for the curvature-normalized Ricci flow in every listed dimension. Theorem 1.7(1) covers $n\le6$. For larger dimensions the atlas applies Corollary 2.12. By Cauchy–Schwarz on the curvature contraction, it suffices that ${test} Squaring the operator blocks below gives ${norm} ${T} Here $\operatorname{tr} S^4=s^4 C_4$, and $C_4\le C^2$ gives $F_0<1/4$. ${stab[0]}`,
 t`全部所列维数的成员对曲率归一化 Ricci 流严格线性稳定。定理 1.7(1) 覆盖 $n\le6$。更高维由本站应用推论 2.12 得到。对曲率缩并用 Cauchy–Schwarz 不等式，充分条件为 ${test} 对所列曲率算子分块平方取迹得 ${norm} ${T} 其中 $\operatorname{tr} S^4=s^4 C_4$，由 $C_4\le C^2$ 得 $F_0<1/4$。${stab[1]}`,[3,5]],
 ricci:[t`Atlas normalization of the Ricci vector in Payne’s construction. ${ric} The chain contributes $(w_{i-1}^2-w_i^2)/2$ on $E_i$. The derivation identity holds since $D_T=s^2=D_{i+1}-D_i$.`+(q?t` Also $D_i+D_{m+1-i}=1-b^2=D_Z$. Jacobi follows from $w_i=w_{m-i}$.`:''),
 t`将 Payne 构造中的 Ricci 向量归一化得 ${ric} 链在 $E_i$ 上贡献 $(w_{i-1}^2-w_i^2)/2$。由 $D_T=s^2=D_{i+1}-D_i$ 可验导子恒等式。`+(q?t` 又有 $D_i+D_{m+1-i}=1-b^2=D_Z$。由 $w_i=w_{m-i}$ 得 Jacobi 恒等式。`:''),[1]],
 range:[scalar+t`,\quad |\mathrm{Ric}|^2=-R/2$`,scalar+t`,\quad |\mathrm{Ric}|^2=-R/2$`,[]],
 sectional:q?[t`Atlas calculation. ${coord} In addition $K(T,Z)=0$ and $K(u,Z)=b^2/4$ for unit $u\in V$. On orthonormal $u,v\in V$, $K(u,v)=-\det(S|_{\operatorname{span}(u,v)})-3b^2\omega(u,v)^2/4$, using the compression of $S$ to the plane.`,
 t`本站推导。${coord} 另有 $K(T,Z)=0$，且对单位 $u\in V$，$K(u,Z)=b^2/4$。对正交单位向量 $u,v\in V$，将 $S$ 正交压缩到该平面后有 $K(u,v)=-\det(S|_{\operatorname{span}(u,v)})-3b^2\omega(u,v)^2/4$。`,[]]:
 [t`Atlas calculation. ${k} ${coord} The operator endpoints are the same. The first block has only simple bivectors. Its maximum is at most $s^2j$ since $[S,H]$ has diagonal $(w_i^2-w_{i-1}^2)/2$ and no other entries. Testing $M$ on an extreme eigenvector of $S$ gives $-s^2j^2$. The second block has eigenvalues $-\sigma_i\sigma_l$ for $i<l$. Opposite extreme eigenvectors span a maximizing plane.`,
 t`本站推导。${k} ${coord} 曲率算子的两个端点相同。第一块中的二向量均可分解。因 $[S,H]$ 为对角阵，对角元为 $(w_i^2-w_{i-1}^2)/2$，该块上端至多 $s^2j$。用 $S$ 的极端特征向量测试 $M$ 得 $-s^2j^2$。第二块特征值为 $-\sigma_i\sigma_l$，$i<l$。对应两端特征值的两个 $S$ 特征向量张成最大平面。`,[]],
 operator:q?[t`Atlas calculation. ${ops} ${js} In the order $(T\wedge V,V\wedge Z),\Lambda^2V,T\wedge Z$ the operator is ${op} This follows from Koszul, with all unlisted covariant derivatives zero. ${qder} The first block has characteristic polynomial ${qspec} ${why[0]} Let $p_i$ enumerate the positive eigenvalues of $S$ with unit eigenvectors $u_i$. On $u_i\wedge Ju_i$ the second block is ${block}. For each pair $i<l$, the four remaining values are $\pm p_i p_l\pm\beta^2$ with independent signs.`,
 t`本站推导。${ops} ${js} 按 $(T\wedge V,V\wedge Z),\Lambda^2V,T\wedge Z$ 排列，曲率算子为 ${op} 由 Koszul 公式可得 ${qder} 其余协变导数为零。第一块特征多项式为 ${qspec} ${why[1]} 记 $S$ 的正特征值为 $p_i$，相应单位特征向量为 $u_i$。第二块在 $u_i\wedge Ju_i$ 张成的子空间上为 ${block}，每对 $i<l$ 另给四个特征值 $\pm p_i p_l\pm\beta^2$，两符号独立。`,[]]:
 [t`Atlas calculation. ${ops} On $(T\wedge V)\oplus\Lambda^2V$, ${op}. Use $\nabla_Tu=Hu,\ \nabla_u T=-Su,\ \nabla_u v=\langle Su,v\rangle T,\ \nabla_TT=0$ for $u,v\in V$. ${why[0]}`,
 t`本站推导。${ops} 在 $(T\wedge V)\oplus\Lambda^2V$ 上有 ${op}。对 $u,v\in V$，用 $\nabla_Tu=Hu,\ \nabla_u T=-Su,\ \nabla_u v=\langle Su,v\rangle T,\ \nabla_TT=0$ 即得。${why[1]}`,[]]
 },[pay(q),nik]);
}

const vec=t`$P=(1,2,\ldots,n),\quad \alpha_{ij}=\varepsilon_{i+j}-\varepsilon_i-\varepsilon_j,\quad c_{ij}=(j-i)e^{\alpha_{ij}\cdot h}$.`;
const solve=t`$h\perp P,\qquad \sum_{i<j,\ i+j\le n}c_{ij}^2\alpha_{ij}=2\rho$.`;
const re=t`$\rho_i=-1/2+3i/[2(2n+1)]$.`;
const m5=t`$n=5:\quad (c_{12}^2,c_{13}^2,c_{14}^2,c_{23}^2)=(3,3,2,2)/11$.`;
const cp=t`$(z-2)^2(z^3+4z^2-40z-112)(z^5+10z^4-68z^3-560z^2+616z+1792)$.`;
const conn=t`$2B_i E_j=c_{ij}E_{i+j}-c_{i,j-i}E_{j-i}-c_{j,i-j}E_{i-j}$. $\mathcal R_{ij,kl}=\langle([B_i,B_j]-c_{ij}B_{i+j})E_l,E_k\rangle$.`;
const planes=t`$4K(E_i,E_j)=c_{i,j-i}^2-3c_{ij}^2\quad(i<j)$.`;
const sum=t`$2\sum\alpha_{ij}+\alpha_{1m}+\sum_{i=1}^{m-1}\alpha_{i,i+2}=2(2n+1)\rho,\quad m=\lfloor n/2\rfloor$.`;
const sc=t`$R=-n(n-1)/[4(2n+1)],\quad |\mathrm{Ric}|^2=-R/2$.`;
add({id:'EXF03',slug:'truncated-witt',dim:'n≥5',fits:'5+',name:['Truncated Witt nilsolitons','截断 Witt 幂零孤立子'],
 authors:'Y. Nikolayevsky',year:'2007',space:t`N(V(n))`,
 summary:[t`Nikolayevsky proves existence in all dimensions in the proof of Theorem 2. We start at dimension five, where the truncation first differs from the standard filiform algebra. Its nilpotency step is $n-1$.`,
 t`Nikolayevsky 在定理 2 的证明中给出全维数的存在性。此处从五维起列，这时截断 Witt 代数开始区别于标准丝状代数。幂零步数为 $n-1$。`],
 metric:[t`Atlas normalization on the simply connected group with its complete left-invariant metric. The bracket below uses the algebraic basis. Take $E_i=e^{-h_i}e_i$ orthonormal. With standard coordinate vectors $\varepsilon_i$ set ${vec} Thus $[E_i,E_j]=c_{ij}E_{i+j}$. Omit terms outside the index range. The metric is determined by ${solve} Here ${re} The soliton field generates the automorphisms ${nil} For example, ${m5}`,
 t`本站在单连通群上取归一化完备左不变度量。下列括号使用代数基。令 $E_i=e^{-h_i}e_i$ 正交归一，记标准坐标向量为 $\varepsilon_i$，取 ${vec} 则 $[E_i,E_j]=c_{ij}E_{i+j}$，下标越界的项略去。度量由 ${solve} 确定，其中 ${re} 孤立子场生成自同构族 ${nil} 例如 ${m5}`],
 formula:t`[e_i,e_j]=(j-i)e_{i+j}\qquad (1\le i<j,\ i+j\le n)`,keywords:'Nikolayevsky truncated Witt graded filiform V(n) nilsoliton',related:['filiform-standard','filiform-central','nil-four-expander']
},{
 ricci:[t`Atlas calculation. ${re} In the orthonormal basis the nilpotent Ricci formula gives $2\operatorname{diag}\mathrm{Ric}^\sharp=\sum c_{ij}^2\alpha_{ij}$ with zero off-diagonal entries. Thus $D$ is a positive multiple of the grading and the soliton equation holds. The Ricci kernel is one-dimensional for $n\equiv1\pmod3$ and trivial otherwise. To verify existence of the stated normalization, count coordinates as in Section 4.1 to get ${sum} All coefficients in this representation are positive. The $\alpha_{ij}$ span $P^\perp$ since the brackets with index one together with $(2,3)$ force every orthogonal vector to be proportional to $P$. Thus $\sum c_{ij}^2-4\rho\cdot h$ is strictly convex and coercive on $P^\perp$. Indeed it is a sum of exponentials minus positive linear terms in the corresponding spanning coordinates. Its unique minimum solves the displayed system.`,
 t`本站推导。${re} 在上述正交归一基下，幂零群 Ricci 公式给出 $2\operatorname{diag}\mathrm{Ric}^\sharp=\sum c_{ij}^2\alpha_{ij}$，非对角元为零。因此 $D$ 是分次导子的正倍数，孤立子方程成立。当 $n\equiv1\pmod3$ 时 Ricci 的核为一维，其余情形核为零。为验证归一化的存在性，按原文第 4.1 节逐坐标计数得 ${sum} 此表示中各系数均为正。与全部 $\alpha_{ij}$ 正交时，仅用首个指标为一的各项和 $(2,3)$ 项即知该向量与 $P$ 成比例，故 $\alpha_{ij}$ 张成 $P^\perp$。于是 $\sum c_{ij}^2-4\rho\cdot h$ 在 $P^\perp$ 上严格凸且强制。事实上它按上述张成系的坐标分解为指数函数减去正系数线性函数之和，唯一极小点即解所列方程。`,[1]],
 range:[sc,sc,[]],
 sectional:[t`Atlas calculation. ${planes} In particular $4K(E_1,E_2)=-3c_{12}^2<0$ and $4K(E_1,E_n)=c_{1,n-1}^2>0$.`,t`本站推导。${planes} 特别地 $4K(E_1,E_2)=-3c_{12}^2<0$ 且 $4K(E_1,E_n)=c_{1,n-1}^2>0$。`,[]],
 operator:[t`Atlas calculation by the Koszul formula, with $B_i=\nabla_{E_i}$ on invariant fields. ${conn} For $n=5$ the characteristic polynomial of $44\mathcal R$ is ${cp}`,
 t`本站由 Koszul 公式推导。在左不变向量场上取 $B_i=\nabla_{E_i}$，则 ${conn} 当 $n=5$ 时 $44\mathcal R$ 的特征多项式为 ${cp}`,[]]
},[nik]);
})();

