/* Closed G2 structures inducing three-step nilsolitons, in the atlas scale. */
(()=>{
'use strict';
const t=String.raw;
const authors='M. Fernández, A. Fino & V. Manero';
const source=(url,label)=>({url,label});
const sources=[
 source('https://arxiv.org/pdf/1310.1864#page=13',authors+' · Laplacian flow of closed G₂-structures inducing nilsolitons · Theorems 3.1 and 3.6, pp. 13–14'),
 source('https://arxiv.org/pdf/0710.3595#page=1','P. Petersen & W. Wylie · On gradient Ricci solitons with symmetry · Theorem 1.1'),
 source('https://arxiv.org/pdf/1309.6017#page=3','M. Jablonski, P. Petersen & M. B. Williams · Linear stability of algebraic Ricci solitons · Proposition 1.5'),
 source('https://arxiv.org/pdf/0704.0095#page=7','E. Breuillard · Geometry of locally compact groups of polynomial growth and shape of large balls · Corollaries 1.6, 1.9'),
 source('https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-closed-g2.py','Atlas · Exact Koszul, exterior algebra and stability checks')
];
const phi=t`$\varphi=-124+135+167-236+257+347-456$`;
const sol=t`$D=\mathrm{Ric}^{\sharp}+I/2,\qquad \lambda=-1/2$`;
for(const n of [4,12]){
 const a=n===4,slug='closed-g2-n'+n,id=a?'EXG204':'EXG212';
 const fields={},brief=AtlasBriefs[slug]={};
 const put=(key,en,zh,S,refs=[])=>{fields[key]=[en,zh,refs];brief[key]=Array.isArray(S)?S:[S,S]};
 const struct=a?t`$de^3=s\,12,\quad de^6=s(13+24),\quad de^7=s\,15,\quad s=1/\sqrt5$`:
 t`$de^4=2A\,12,\quad de^5=-B\,23+A\,13,\quad de^6=-A\,23-B\,13$`+'\n\n'+t`$de^7=-2A\,34+A\,25+B\,26+A\,16-B\,15,\quad A=\sqrt6/12,\ B=\sqrt2/4$`;
 const rho=a?t`$\mathrm{Ric}^{\sharp}=\frac1{10}\operatorname{diag}(-3,-2,0,-1,-1,2,1)$`:
 t`$\mathrm{Ric}^{\sharp}=\frac14\operatorname{diag}(-1,-1,-1,0,0,0,1)$`;
 const scalar=a?t`$R=-2/5,\quad|\mathrm{Ric}|^2=1/5$`:t`$R=-1/2,\quad|\mathrm{Ric}|^2=1/4$`;
 const sec=a?t`$K_{12}=-3/20,\ K_{14}=0,\ K_{16}=1/20$`:t`$K_{12}=-1/8,\ K_{16}=0,\ K_{17}=1/24$`;
 const scale=a?t`$y=20\rho$`:t`$y=24\rho$`;
 const norm=a?t`$|\mathrm{Rm}|^2=33/50$`:t`$|\mathrm{Rm}|^2=5/6$`;
 const poly=a?t`$y^5(y-2)(y-1)^4(y+3)(y^2-2)^2(y^2-2y-2)(y^2+4y+2)(y^2+5y+2)$`:
 t`$y^7(y+6)(y-3)^2(y^2-6)(y^3+2y^2-9y-3)(y^3+2y^2-6y-3)^2$`;
 const check=t`$\mathcal R_{ij,kl}=\langle([\nabla_i,\nabla_j]-\nabla_{[e_i,e_j]})e_l,e_k\rangle$`;
 const Q=a?11:12,layers=a?'(4,2,1)':'(3,3,1)';
 const test=a?t`$\sqrt{33/50}+1/5<31/20$`:t`$\sqrt{5/6}+1/4<3/2$`;
 const stab=t`$|\mathrm{Rm}|+\rho_{\max}(\mathrm{Ric})<\operatorname{tr}D/2$`;
 ATLAS_DATA.push({id,slug,name:['Closed G₂ nilsoliton on N'+(a?'₄':'₁₂'),'N'+(a?'₄':'₁₂')+' 上的闭 G₂ 幂零孤立子'],type:'expanding',group:'expanding',family:'homogeneous',compact:false,kahler:false,gradient:false,recordedBy:'Wen-Qi Li',symmetry:'Left translations',space:t`N_{${n}}\cong\mathbb R^7`,spaceTex:t`N_{${n}}\cong\mathbb R^7`,dim:'7',fits:'7',authors,year:'2013',refs:[],
 keywords:'closed G2 3-step nilsoliton Fernandez Fino Manero n'+n,
 summary:[t`A closed $G_2$ form induces this complete left-invariant expanding metric on a simply connected three-step nilpotent group. The lower central quotients have dimensions $${layers}$.`,t`在单连通三步幂零群上，闭 $G_2$ 形式诱导完备左不变膨胀孤立子度量。降中心列各商空间的维数为 $${layers}$。`],
 formula:phi.slice(1,-1),
 metric:[t`Write $ij=e^i\wedge e^j$ in the orthonormal coframe, and similarly for triples. Its nonzero differentials in the atlas scale are`+'\n\n'+struct+'\n\n'+t`The closed form ${phi} induces this inner product. With ${sol}, the soliton field generates automorphisms with differential $\exp(-tD)$ at the identity.`,
 t`在正交归一余标架中记 $ij=e^i\wedge e^j$，三重外积同理。按图谱归一化后，非零的外微分为`+'\n\n'+struct+'\n\n'+t`闭形式 ${phi} 诱导该内积。令 ${sol}，孤立子向量场生成的自同构在单位元处的微分为 $\exp(-tD)$。`]});
 ATLAS_FACTS.push({id,ric:'mixed',end:'other',mode:'strict',sources:sources.map(s=>({...s})),signs:{scalar:'negative',precision:'exact',operator:'mixed',sectional:'mixed',pic:'fails',pic1:'fails',pic2:'fails'},fields});
 put('ricci',rho+t`. In coframe order, the diagonal entries of $D$ add on every nonzero bracket. This verifies the derivation equation. Positive Ricci eigenvalues exclude a homogeneous gradient expander by rigidity.`,rho+t`。按余标架顺序，$D$ 的对角元在每个非零括号上满足加法关系，故为导子。由齐性梯度孤立子的刚性定理，正 Ricci 特征值排除了梯度情形。`,rho,[1,2,5]);
 put('range',scalar+'. Both are constant by homogeneity.',scalar+'。由齐性知二者均为常数。',scalar,[5]);
 put('sectional',sec+t` for the indicated coordinate planes. These values exhibit both signs and a flat plane.`,sec+t`。这些坐标平面分别给出负、零、正截面曲率。`,sec,[5]);
 put('operator',norm+t`. An eigenvalue $\rho$ of the curvature operator on two-forms corresponds, with multiplicity, to a root of the following polynomial in ${scale}.`+'\n\n'+poly+'\n\n'+t`The Koszul formula gives ${check} in the ordered pair basis $i<j$, $k<l$. The full tensor norm squared is $4\operatorname{tr}(\mathcal R^2)$.`,
 norm+t`。令 ${scale}，二形式曲率算子的特征值 $\rho$ 与下列多项式的根逐一对应，按重数计。`+'\n\n'+poly+'\n\n'+t`由 Koszul 公式，在 $i<j$，$k<l$ 的有序指标对基下有 ${check}。四阶张量范数的平方为 $4\operatorname{tr}(\mathcal R^2)$。`,norm,[5]);
 put('pic',t`The average isotropic curvature over orthonormal four-frames is $4R/42<0$.`,t`正交四标架上的平均迷向曲率为 $4R/42<0$。`,['Weak PIC fails','不满足弱 PIC']);
 put('volume',t`The lower central quotients have dimensions $${layers}$ and weights $1,2,3$. Thus $\operatorname{Vol}B(e,r)\sim c\,r^{${Q}}$ with $c>0$.`,t`降中心列各商的维数为 $${layers}$，权重为 $1,2,3$，故 $\operatorname{Vol}B(e,r)\sim c\,r^{${Q}}$，其中 $c>0$。`,t`$Q=${Q}$`,[4]);
 put('stability',t`Strict linear stability for the curvature-normalized Ricci flow follows from ${test}. In the convention $\mathrm{Ric}=\lambda g+\frac12\mathcal L_X g$ the divergence is $\operatorname{tr}D$. Cauchy–Schwarz bounds the curvature term in Proposition 1.5, so ${stab} suffices.`,
 t`由 ${test}，该解对曲率归一化 Ricci 流严格线性稳定。按 $\mathrm{Ric}=\lambda g+\frac12\mathcal L_X g$ 的约定，散度为 $\operatorname{tr}D$。对命题 1.5 的曲率项用 Cauchy–Schwarz 不等式，只需验证 ${stab}。`,['Strict linear stability','严格线性稳定'],[3,5]);
}
})();
