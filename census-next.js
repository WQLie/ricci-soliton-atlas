/* Explicit homogeneous expanders. Curvature calculations in the atlas normalization. */
(()=>{
'use strict';
const t=String.raw,both=v=>[v,v,[]],src=(label,url)=>({label,url});
const cd=src('Á. Cidre-Díaz & V. Sanmartín-López · Ricci solitons as submanifolds of complex hyperbolic spaces · Main Theorem (vi), (2.1)','https://ems.press/content/serial-article-files/52356#page=3');
const jpw=src('M. Jablonski, P. Petersen & M. Williams · Linear stability of algebraic Ricci solitons · Examples 5.2, 5.5 and Section 5.2','https://arxiv.org/pdf/1309.6017#page=20');
const stable=src('M. Jablonski, P. Petersen & M. Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7(2)','https://arxiv.org/pdf/1409.3251#page=2');
const lo=src('J. Lauret & D. Oscari · On nonsingular two-step nilpotent Lie algebras · Theorem 1.2 and the (2,8) curve, Section 3','https://www.famaf.unc.edu.ar/documents/844/AMat116.pdf#page=3');
function add(data,fields,sources,subgroup=false){
 ATLAS_DATA.push({type:'expanding',group:'expanding',family:'homogeneous',compact:false,kahler:null,gradient:false,recordedBy:"Wen-Qi Li",spaceTex:data.space,refs:[],...data});
 const signs={scalar:'negative',precision:'exact',operator:'mixed',sectional:subgroup?'other':'mixed',pic:'fails',pic1:'fails',pic2:'fails'};
 ATLAS_FACTS.push({id:data.id,ric:subgroup?'negative':'mixed',end:'other',mode:subgroup?'unlisted':'strict',sources,signs,fields:{
 infinity:['Left translations identify the curvature tensors at every point. All listed curvature bounds are attained at every base point.','左平移等同各点曲率张量。所列曲率界在每个基点均可取到。',[]],
 pic:['Negative scalar curvature rules out weak PIC by averaging over orthonormal four-frames.','对正交四标架取平均，负标量曲率排除弱 PIC。',[]],
 ...fields}});
}
const X=t`$D=\mathrm{Ric}^\sharp+I/2,\quad (d\Phi_s)_e=\exp(-sD)$.`;
const params=t`$n=2m+k+2,\ a^2=1/[2(n+2)],\ b^2=1/(m+2),\ a,b>0$.`;
const eigen=t`$\rho_T=-1/2,\quad\rho_V=-b^2/2-na^2,\quad\rho_E=-na^2,\quad\rho_Z=mb^2/2-2na^2$.`;
const K=t`$K(M)=[-a^2-3b^2/4,\ b^2/4-2a^2]$.`;
const plane=t`$\xi=pT\wedge Z+T\wedge x+y\wedge Z+W,\quad w=\langle W,\omega\rangle$. $K=-a^2+(b^2/4-a^2)|y|^2-3(ap+bw/2)^2$.`;
const op=t`$\begin{pmatrix}-4a^2&-\sqrt m\,ab\\-\sqrt m\,ab&-a^2-(2m+1)b^2/4\end{pmatrix},\quad\begin{pmatrix}-a^2&ab/2\\ ab/2&b^2/4-2a^2\end{pmatrix}$.`;
const rest=t`$(-a^2-b^2/4)^{[m^2-1]},\,(-a^2+b^2/4)^{[m(m-1)]},\,(-a^2)^{[k(2m+1)+\binom{k}{2}]},\,(-2a^2)^{[k]}$.`;
add({
 id:'EXN01',slug:'complex-hyperbolic-subgroup',name:['Heisenberg extensions inside complex hyperbolic space','复双曲空间中的 Heisenberg 扩张'],
 authors:'Á. Cidre-Díaz & V. Sanmartín-López',year:'2025 / 2026',symmetry:'Solvable',dim:'2m+k+2, m,k≥1',fits:'5+',
 space:t`\mathbb R\ltimes(H_{2m+1}\times\mathbb R^k)`,
 summary:[t`Case (vi) of the subgroup classification, a special abelian extension of a nilsoliton. The $k$ extra commuting directions change the sign of the largest sectional curvature while Ricci stays negative.`,
 t`子群分类第 (vi) 类，幂零孤立子的特殊交换扩张。额外 $k$ 个交换水平方向会改变最大截面曲率的符号，而 Ricci 始终负定。`],
 metric:[t`${params} Use orthogonal unit directions $T,Z$, the standard Kähler space $V=\mathbb C^m$ and $E=\mathbb R^k$. The brackets define a complete left-invariant metric on the simply connected group. The soliton field generates the automorphisms ${X}`,
 t`${params} 取正交单位方向 $T,Z$、标准 Kähler 空间 $V=\mathbb C^m$ 及 $E=\mathbb R^k$，各项正交。下列李括号给出单连通群上的完备左不变度量，孤立子场生成自同构 ${X}`],
 formula:t`[T,U]=aU\ (U\in V\oplus E),\quad [T,Z]=2aZ,\quad [U,U']=b\omega(U,U')Z\ (U,U'\in V)`,
 keywords:'solvsoliton complex hyperbolic Iwasawa Kähler angle Heisenberg',related:['lauret-solv-extension','heisenberg-solv-four','diagonal-negative-expander']
},{
 ricci:[t`Atlas derivation. ${eigen} Subtract $na\,\mathrm{ad}_T$ from the nilpotent Ricci values $-b^2/2,0,mb^2/2$ on $V,E,Z$. Also $\rho_T=-(n+2)a^2$. Then $D_Z=2D_V$ and $D_T=0$, verifying the derivation condition.`,t`本站推导。${eigen} 从幂零理想自身在 $V,E,Z$ 上的 Ricci 值 $-b^2/2,0,mb^2/2$ 减去 $na\,\mathrm{ad}_T$，并用 $\rho_T=-(n+2)a^2$。此时 $D_Z=2D_V$ 且 $D_T=0$，满足导子条件。`,[]],
 range:both(t`$R=-1/2-mb^2/2-n^2a^2,\qquad |\mathrm{Ric}|^2=-R/2$`),
 sectional:[t`Atlas calculation. ${K} For $k<2m+4$ all planes are negative. Equality gives nonpositive curvature with zero planes. Above the threshold both signs occur. On $\mathbb RT\oplus V\oplus\mathbb R Z$ a simple unit form satisfies ${plane} Use the blocks below with $\omega(u,v)=\langle Ju,v\rangle$ and $pW=-x\wedge y$. Since $|p|+|w|\le1$ by the comass of $T^*\wedge Z^*\pm\omega$ and $b>2a$, the two bounds follow. A complex line in $V$ and a $V,Z$ plane attain them. For a general plane its projected form remains decomposable and the remainder has diagonal values $-a^2,-2a^2$ inside the interval.`,
 t`本站推导。${K} 当 $k<2m+4$ 时截面曲率严格负，等号时非正且有零平面，大于该阈值则正负兼有。在 $\mathbb RT\oplus V\oplus\mathbb R Z$ 上，单位简单二形式满足 ${plane} 取 $\omega(u,v)=\langle Ju,v\rangle$，用下述分块及 $pW=-x\wedge y$ 展开即得。由 $T^*\wedge Z^*\pm\omega$ 的余质量为一得 $|p|+|w|\le1$，结合 $b>2a$ 即得两界。$V$ 中复直线及 $V,Z$ 平面分别取到两端。一般平面的投影二形式仍可分解，正交余项的对角值 $-a^2,-2a^2$ 也在该区间内。`,[]],
 operator:[t`Atlas calculation. Take the spectra of ${op} The first block acts on $T\wedge Z,\omega/\sqrt m$. The second occurs $2m$ times on pairs $T\wedge u,Ju\wedge Z$ and has negative determinant. The remaining eigenvalues with multiplicities are ${rest} The horizontal block on $V$ is $-a^2I-b^2(\Lambda^2J+2\omega\otimes\omega)/4$. The couplings follow from $\nabla_uT=-au,\ \nabla_u Z=-bJu/2,\ \nabla_T=0$.`,
 t`本站推导。取以下矩阵的谱 ${op} 第一块作用于 $T\wedge Z,\omega/\sqrt m$，第二块在 $T\wedge u,Ju\wedge Z$ 上重复 $2m$ 次，其行列式为负。其余特征值和重数为 ${rest} $V$ 上的水平块是 $-a^2I-b^2(\Lambda^2J+2\omega\otimes\omega)/4$，混合项由 $\nabla_uT=-au,\ \nabla_u Z=-bJu/2,\ \nabla_T=0$ 得出。`,[]]
},[cd],true);

const bracket=t`\langle [u,v],Z\rangle=\langle J_Zu,v\rangle,\quad [\mathfrak z,\mathfrak n]=0,\quad b^2=2/(\ell+4q)`;
const ric=t`$\dim V=\ell,\ \dim\mathfrak z=q,\quad \rho_V=-qb^2/2,\quad\rho_{\mathfrak z}=\ell b^2/4$.`;
const common={
 ricci:[t`Atlas calculation. ${ric} Use $\tfrac12\sum J_i^2$ on the horizontal space and $-\tfrac14\operatorname{tr}(J_iJ_j)$ on the centre. The two values of $D$ are in ratio $1:2$, so it is a derivation. The field generates the automorphisms ${X}`,
 t`本站推导。${ric} 水平部分取 $\tfrac12\sum J_i^2$，中心取 $-\tfrac14\operatorname{tr}(J_iJ_j)$。$D$ 的两个值之比为 $1:2$，故为导子。向量场生成自同构 ${X}`,[]],
 range:both(t`$R=-q\ell b^2/4,\qquad|\mathrm{Ric}|^2=q\ell b^2/8$`),
 volume:[t`The volume of radius $r$ balls is comparable to $r^{\ell+2q}$ for $r\ge1$. In exponential coordinates the two layers have sizes of order $r$ and $r^2$ by the step-two group law and commutator loops.`,t`$r\ge1$ 时球体积与 $r^{\ell+2q}$ 同阶。由二步群乘法和交换子回路，指数坐标中两层的尺度分别为 $r$ 和 $r^2$ 量级。`,[]],
 stability:['Strict linear stability under the curvature-normalized Ricci flow for two-step nilsolitons.','由二步幂零孤立子定理，在曲率归一化 Ricci 流下严格线性稳定。',[2]]
};
const ang=t`$aU+cZ,\ dV+eW,\quad a^2+c^2=d^2+e^2=1,\quad x=ae,\ y=cd$.`;
const mixed=t`$4K=-3a^2d^2|[U,V]|^2+x^2|J_WU|^2+y^2|J_ZV|^2-2xy\langle(J_ZJ_W-2J_WJ_Z)U,V\rangle$.`;
const frame=[t`Diagonalize the horizontal projection form on the plane to obtain a basis ${ang} Use nonnegative coefficients and orthonormal pairs $U,V$ and $Z,W$ in the horizontal space and centre respectively. The Koszul formula gives ${mixed}`,
 t`将水平投影的二次型在平面上对角化，得基 ${ang} 系数非负，$U,V$ 和 $Z,W$ 分别为水平层和中心的正交单位向量对。由 Koszul 公式得 ${mixed}`];
const hs=t`$K(M)=[-3b^2/4,b^2/2]$.`;
for(const q3 of [false,true]){
 const input=q3?t`$\ell=4m,\ m=r+s,\ r,s\ge1,\ q=3$. $J_Z(u,v)=b(Zu,-Zv)$ on $\mathbb H^r\oplus\mathbb H^s$, $Z\in\operatorname{Im}\mathbb H$.`:t`$\ell=4m,\ q=2,\quad J_1=bI,\ J_2=bJ$.`;
 const qual=q3?[t`The absolute trace of the normalized Clifford volume element is $4|r-s|$ instead of $4m$ for a single chirality. The two summands share the centre.`,t`归一化 Clifford 体积元的迹的绝对值为 $4|r-s|$，而单手性情形为 $4m$。两个分量共享同一中心。`]:
 [t`A Kaplan group of Heisenberg type with two-dimensional centre. Each horizontal quaternionic summand carries the same Clifford action.`,t`中心维数为二的 Kaplan 型 Heisenberg 群。每个水平四元数分量取相同的 Clifford 作用。`];
 const spec=t`$-1/2\ [m(2m+1)],\quad -m\ [2],\quad 0\ [2m(2m-1)-2+4m],\quad 1/2\ [m(2m-1)-1+4m],\quad (1\pm\sqrt{1+8m})/4\ [1]$.`;
 const op2=q3?{}:{operator:[t`Atlas calculation for $\mathcal R/b^2$, with multiplicities in brackets. ${spec} On horizontal two-forms split by the commuting involutions $\Lambda^2 I,\Lambda^2 J$. The joint $++$ space has dimension $m(2m+1)$ and the other three have dimension $m(2m-1)$ each, by taking traces. The horizontal block equals minus one quarter of the sum of the involutions minus half the sum of the outer squares of the $I,J$ forms. The unit $IJ$ form couples to the central area form with magnitude $\sqrt{2m}/2$. Mixed forms give $4m$ blocks with diagonal and absolute coupling $1/4$.`,
 t`本站推导。$\mathcal R/b^2$ 的谱及方括号内的重数为 ${spec} 对水平二形式同时分解可交换对合 $\Lambda^2 I,\Lambda^2 J$，取迹得 $++$ 空间维数为 $m(2m+1)$，其余三者维数各 $m(2m-1)$。水平块等于两个对合之和的负四分之一，再减 $I,J$ 形式各自张量平方之和的一半。单位 $IJ$ 形式与中心面积元耦合强度为 $\sqrt{2m}/2$，混合二形式给出 $4m$ 个对角元与耦合绝对值均为 $1/4$ 的二阶块。`,[]]};
 const u=q3?['Use a unit vector with equal squared mass in both summands and identical quaternionic entries in their first slots.','取在两个分量的第一坐标上四元数相同、质量各半的单位向量。']:['Any horizontal unit vector works.','任意水平方向单位向量均可。'];
 add({id:q3?'EXN03':'EXN02',slug:q3?'mixed-quaternionic-nilsoliton':'centre-two-h-type',family:'homogeneous',
 name:q3?['Mixed quaternionic H-type nilsolitons','混合手性四元数 H 型幂零孤立子']:['Kaplan groups with two-dimensional centre','二维中心的 Kaplan 群'],
 authors:'A. Kaplan (H-type groups) · Jablonski, Petersen & Williams (stability)',year:'1980–81 / 2013–14',
 dim:q3?'4m+3, m≥2':'4m+2, m≥1',fits:q3?'11+3mod4':'6+2mod4',space:q3?t`N(\mathbb H^r\oplus\mathbb H^s,\operatorname{Im}\mathbb H)`:t`N(\mathbb H^m,\mathbb R^2)`,symmetry:'Nilpotent',summary:qual,
 metric:[input+' Use the complete simply connected group with its left-invariant metric. Quaternion units act by left multiplication.',input.replace(' on ',' 作用于 ')+' 取完备单连通群上的左不变度量。四元数单位按左乘作用。'],
 formula:bracket,keywords:'Clifford Kaplan generalized Heisenberg H type nilsoliton',related:q3?['quaternionic-heisenberg-expander','damek-ricci-expander','centre-two-h-type']:['mixed-quaternionic-nilsoliton','lauret-oscari-pencil','heisenberg-expander']
 },{...common,...op2,sectional:[
 t`Atlas calculation. ${hs} ${frame[0]} Since $x+y\le1$, the positive upper estimate uses $x^2+y^2+6xy\le2$. The lower estimate uses $a^2d^2+2xy\le(ad+ce)^2\le1$. A horizontal $J_Z$ plane gives the minimum. The maximum uses equal coefficients and $V=-J_ZJ_WU/b^2$ with $[U,V]=0$. ${u[0]}`,
 t`本站推导。${hs} ${frame[1]} 由 $x+y\le1$ 有 $x^2+y^2+6xy\le2$，给出上界。下界用 $a^2d^2+2xy\le(ad+ce)^2\le1$。水平 $J_Z$ 平面取到最小值。最大值取所有系数相等且 $V=-J_ZJ_WU/b^2$、$[U,V]=0$。${u[1]}`,[]]},[jpw,stable]);
}


const pencil=t`$q=2,\ \ell=8,\ 0<t<1,\ h=\sqrt{1-t^2}$. $J_1=b\sqrt{1+tP}\,I,\quad J_2=b\sqrt{1-tP}\,J$.`;
const kp=t`$\min K=-3b^2(1+t)/4,\qquad 4\max K/b^2=\begin{cases}1+(3h-1)/2+t^2/[2(3h-1)]&t<4/5,\\1+t&t\ge4/5.\end{cases}$`;
const maxproof=t`$z=t|\cos(2\theta)|,\ w=\sqrt{9h^2+t^2-z^2}$. $L=(J_ZJ_W-2J_WJ_Z)/(b^2 w)$`;
const opt=t`$4K/b^2\le S+z\sqrt{S^2-Q^2}+wQ\le1+(w-1)Q+z\sqrt{1-2Q}$.`;
const cp=t`$s^{16}(s-\tfrac12)^9(s+\tfrac12)^6(s^2-h^2/4)^4(s^2-s/2-h^2)(s^2+2s-5t^2/4)^2$.`;
add({id:'EXN04',slug:'lauret-oscari-pencil',name:['Lauret–Oscari · nonsingular pencils of type (2,8)','Lauret–Oscari · (2,8) 型非奇异矩阵束'],
 authors:'J. Lauret & D. Oscari',year:'2012 / 2014',dim:'10',fits:'10',symmetry:'Nilpotent',space:t`N_t,\qquad \mathfrak n_t=\mathbb H^2\oplus\mathbb R^2`,
 summary:[t`A curve of pairwise non-isomorphic two-step groups. Their normalized Ricci spectra coincide, while the extremal sectional curvatures distinguish them. At $t=0$ one recovers the H-type metric.`,
 t`一条两两非同构的二步幂零群曲线。归一化 Ricci 谱相同，截面曲率极值却可将其区分。$t=0$ 恢复 H 型度量。`],
 metric:[t`Atlas coordinates on the complete simply connected group. ${pencil} Here $P$ is $+1,-1$ on the respective quaternionic summands and $I,J$ act by left multiplication. For $Z=(u,v)$ the Pfaffian is proportional to $(u^2+v^2)^2-t^2(u^2-v^2)^2$. Both four-dimensional blocks are simple pencils. Rescaling the centre coordinates gives the paper's parameter $((1+t)/(1-t))^2$.`,
 t`本站采用完备单连通群上的下列坐标。${pencil} 这里 $P$ 在两个四元数分量上分别为 $+1,-1$，$I,J$ 为左乘。对 $Z=(u,v)$，Pfaffian 正比于 $(u^2+v^2)^2-t^2(u^2-v^2)^2$。两个四维块均为简单矩阵束。缩放中心坐标后，原文参数为 $((1+t)/(1-t))^2$。`],
 formula:bracket,keywords:'Lauret Oscari Nikolayevsky two step pencil nonsingular Pfaffian nilsoliton',related:['centre-two-h-type','mixed-quaternionic-nilsoliton']
},{...common,
 sectional:[t`Atlas calculation. ${kp} ${frame[0]} For unit $Z$ we have $\|J_Z\|_{\mathrm{op}}^2\le b^2(1+t)$. Thus $a^2d^2+2xy\le1$ gives the lower bound, attained by the $I$ plane in the first summand.`+t` Proof of the upper endpoint. Take $\theta$ to be the angle of $Z$ from the first axis. Then ${maxproof} is orthogonal and commutes with $P$, by quaternion multiplication. Set $A=xLU,\ B=yV,\ S=x^2+y^2,\ Q=2|\langle A,B\rangle|$. The anisotropic term is bounded by $z|\langle P(A+B),A-B\rangle|$. Since $S+Q\le1$, ${opt} Maximizing over $0\le Q\le1/2$ gives $1+z$ when $w-1\le z$ and $(9h^2+t^2-1)/(2(w-1))$ otherwise. Each expression decreases with $w$ on its branch, and they agree at the transition. Thus take $w=3h$. Equality uses $Z=Z_2,W=Z_1$ and a unit $U$ in the first summand, $V=-LU$, so $[U,V]=0$. Choose $a=e=\sqrt{x},\ c=d=\sqrt{1-x}$ with $2x-1=t/(3h-1)$ below the threshold and $x=1$ otherwise.`,
 t`本站推导。${kp} ${frame[1]} 对单位 $Z$，$J_Z$ 的算子范数平方至多为 $b^2(1+t)$。故 $a^2d^2+2xy\le1$ 给出下界，由第一分量中 $I$ 平面取到。`+t`上端点证明。设 $\theta$ 为 $Z$ 与第一轴夹角。由四元数乘法，${maxproof} 正交且与 $P$ 交换。记 $A=xLU,\ B=yV,\ S=x^2+y^2,\ Q=2|\langle A,B\rangle|$。各向异性项至多为 $z|\langle P(A+B),A-B\rangle|$。由 $S+Q\le1$ 得 ${opt} 对 $0\le Q\le1/2$ 求最大值，若 $w-1\le z$ 得 $1+z$，否则得 $(9h^2+t^2-1)/(2(w-1))$。两式在各自分支上随 $w$ 递减且交界处相等，故取 $w=3h$。等号取 $Z=Z_2,W=Z_1$、第一分量中单位 $U$ 及 $V=-LU$，则 $[U,V]=0$。取 $a=e=\sqrt{x},\ c=d=\sqrt{1-x}$，阈值以下令 $2x-1=t/(3h-1)$，其余情形取 $x=1$。`,[]],


 operator:[t`Atlas characteristic polynomial for $\mathcal R/b^2$. ${cp} Mixed forms give eight pairs $0,1/2$. Forms between the quaternionic summands give $0,\pm h/2$ with multiplicities $8,4,4$. Each summand contributes three anti-self-dual values $-1/2$. The two $IJ$ forms and the central area form give $1/2$ and the factor $s^2-s/2-h^2$. On the pair of unit $I$ forms the diagonal is $-1\pm3t/2$ with coupling of magnitude $h$, and likewise for $J$.`,
 t`本站计算。$\mathcal R/b^2$ 的特征多项式为 ${cp} 混合形式给出八对 $0,1/2$。两个四元数分量之间给出 $0,\pm h/2$，重数为 $8,4,4$。每个分量贡献三个反自对偶值 $-1/2$。两个 $IJ$ 形式和中心面积元给出 $1/2$ 及因子 $s^2-s/2-h^2$。两个单位 $I$ 形式上对角为 $-1\pm3t/2$，耦合绝对值为 $h$，$J$ 同理。`,[]]
},[lo,stable,jpw]);
})();
