/* Nonconstant expanders. Load before AtlasODE so the orbit calculations can find the bundle. */
(()=>{
'use strict';
const t=String.raw, eq=x=>[x,x,[]], both=(en,zh,refs=[])=>[en,zh,refs];
const src={label:'M. Domínguez-Vázquez, V. Sanmartín-López & H. Tamaru · Codimension one Ricci soliton subgroups of solvable Iwasawa groups · Theorem A',url:'https://arxiv.org/pdf/2102.02236#page=3'};
{
 const id='EXCL',slug='chi-expander-line';
 const space=t`\mathcal O(k)\longrightarrow\mathbb{CP}^{2m+1}`;
 const param=t`$m\ge1,\ k\ge1,\ 0<\theta<\pi,\ s_4,s_5>0$`;
 const init=t`$b_0^2=2s_5/(1+\sin\theta),\quad c_0^2=4s_5/(1+\cos\theta+\sin\theta),\quad u=-f''(0)=s_4/(2s_5)$`;
 const frame=t`$S^{4m+3}/\mathbb Z_k$`;
 ATLAS_DATA.push({id,slug,type:'expanding',family:'cohom',group:'expanding',compact:false,gradient:true,kahler:null,space,spaceTex:space,dim:'4m+4, m≥1',fits:'8+4',symmetry:'Sp(m+1)U(1)',authors:'Hanci Chi',year:'2024',recordedBy:'Wen-Qi Li',
 name:['Chi · expanders on squashed projective bases','Chi · 压缩射影底上的线丛膨胀子'],
 summary:['The two-sphere fibres of the twistor projection have an independent scale. The circle collapses along a projective zero section, and the end is asymptotically conical.','扭量投影的二球面纤维有独立尺度。圆沿射影零截面塌缩，末端渐近锥形。'],
 metric:[t`Use ${param}. For $k=1,2$ the entire indicated domain occurs. For $k\ge3$ take $s_4\ge\beta_{k,\theta}$ from Theorem 1.3, retaining equality only if $\beta_{k,\theta}>0$. The principal orbit is ${frame}. The radius $a$ multiplies the unit Hopf direction before the cyclic quotient. The other radii are $b,c$ on the twistor fibre and the horizontal space.`,t`取 ${param}。$k=1,2$ 时所列参数均可取。$k\ge3$ 时限于定理 1.3 的 $s_4\ge\beta_{k,\theta}$，仅当 $\beta_{k,\theta}>0$ 时保留等号。主轨道为 ${frame}。$a$ 为取循环商之前单位 Hopf 方向的尺度，$b,c$ 分别给出扭量纤维及水平空间的尺度。`],
 formula:t`g=ds^2+a^2Q_1+b^2Q_2+c^2Q_3,\quad (d_i)=(1,2,4m),\quad a'(0)=k`,related:['chi-steady-line','chi-acp-line','chi-quaternion-expander','wink-line-expander'],refs:[],keywords:'Chi cohomogeneity one lens space twistor AC 余齐性一 线丛扭量'});
 const tip=t`$\rho_{\rm normal}(0)=u-1/2,\quad\rho_{\rm tangent}(0)=-1/2,\quad R(0)=s_4/s_5-(2m+2)$`;
 const fields={ricci:both(t`Atlas calculation. ${tip}. The multiplicities are $2$ and $4m+2$. For $s_4>s_5$ both signs occur near the zero section. For $s_4<s_5$ Ricci is negative definite there.`,t`本站推导。${tip}。重数分别为 $2$ 与 $4m+2$。当 $s_4>s_5$ 时零截面附近正负兼有，当 $s_4<s_5$ 时该处负定。`),
 odeParameters:both(t`Chi, (2.3) and (3.5)–(3.7). ${init}. Thus $0<b_0<c_0$, and the zero section differs from the Fubini–Study metric. Use $a(0)=b'(0)=c'(0)=f'(0)=0$. The parameter $s_4=0$ is Einstein and excluded.`,t`Chi 公式 (2.3) 与 (3.5)–(3.7) 给出 ${init}，故 $0<b_0<c_0$，零截面度量不同于 Fubini–Study 度量。另有 $a(0)=b'(0)=c'(0)=f'(0)=0$。排除 $s_4=0$ 的 Einstein 情形。`,[1]),
 sectional:both(t`Both signs at the zero section. The mixed normal and twistor plane has $K=-1/4-2/b_0^2-2m b_0^2/c_0^4$. The twistor two-plane has $K=4/b_0^2$. These follow by taking $a\to0$ in the orbit and tip formulas.`,t`零截面处正负兼有。法向与扭量方向张成的平面有 $K=-1/4-2/b_0^2-2m b_0^2/c_0^4$。扭量二平面有 $K=4/b_0^2$。两式由轨道及中心公式令 $a\to0$ 得到。`),
 operator:both('The twistor and mixed planes have opposite signs.','扭量平面和混合平面给出相反符号。'),
 infinity:both(t`The link is ${frame} with three limiting scales. The AC assertion does not prescribe a round or Jensen link.`,t`截面为带三个极限尺度的 ${frame}，渐近锥结论未指定为圆或 Jensen 度量。`,[1]),volume:eq(t`$\operatorname{Vol}B_s\asymp s^{4m+4}$`)};
 ATLAS_FACTS.push({id,fields,mode:'unlisted',ric:'other',end:'cone',signs:{scalar:'other',precision:'partial',sectional:'mixed',operator:'mixed'},sources:[{label:'H. Chi · Infinitely many non-collapsed steady Ricci solitons on complex line bundles · v4, Theorems 1.1 and 1.3, Sections 2–3',url:'https://arxiv.org/pdf/2412.16907v4#page=2'}]});
}
{
 const id='EXA2',slug='a2-rank-one-extension';
 const space=t`N_{\mathbb F}\rtimes\mathbb R`;
 const dim=t`$\mathbb F=\mathbb C,\mathbb H,\mathbb O,\quad \ell=\dim_{\mathbb R}\mathbb F=2,4,8$`;
 const par=t`$c=a+b,\ a\ne b,\ \ell(a^2+b^2+c^2)=1/2,\ s^2=1/(3\ell)$`;
 ATLAS_DATA.push({id,slug,type:'expanding',family:'homogeneous',group:'expanding',compact:false,gradient:false,kahler:null,space,spaceTex:space,dim:'7, 13, 25',fits:'7,13,25',symmetry:'Left translations',authors:'Atlas specialization · Lauret',year:'',recordedBy:'Wen-Qi Li',
 name:['Rank-one extensions of the A₂ nilpotent groups','A₂ 型幂零群的秩一扩张'],
 summary:['The sign of the central Ricci eigenvalue changes at a rational value of the squared extension weight. The two horizontal Ricci eigenvalues are always nonpositive.','中心 Ricci 特征值在扩张权重平方的一个有理阈值处变号，两个水平 Ricci 特征值恒非正。'],
 metric:[t`Take ${dim} and ${par}. On the simply connected group give $X,Y,Z$ the metrics of three orthogonal copies of $\mathbb F$, perpendicular to the unit vector $T$. Products in the bracket use the normed algebra. The nilpotent part is two-step, so no associativity assumption is needed. Use the left-invariant metric.`,t`取 ${dim} 及 ${par}。在单连通群上，$X,Y,Z$ 是三份相互正交的 $\mathbb F$，均与单位向量 $T$ 垂直。括号使用赋范代数的乘法，幂零部分为二步，无需结合律。度量取左不变延拓。`],
 formula:t`[X_x,Y_y]=sZ_{xy},\quad\operatorname{ad}_T|_{X,Y,Z}=(a,b,c)`,related:['iwasawa-division','lauret-solv-extension','heisenberg-solv-four'],refs:[],keywords:'division algebra complex quaternion octonion Iwasawa A2 solvsoliton 复数 四元数 八元数'});
 const sp=t`$\rho_T=-1/2,\quad\rho_X=-1/6-2\ell ca,\quad\rho_Y=-1/6-2\ell cb,\quad\rho_Z=1/6-2\ell c^2$`;
 const test=t`$x=\ell c^2\in[0,1/3),\quad \{\rho_X,\rho_Y\}=-1/6-x\pm\sqrt{x(1-3x)},\quad (x+1/6)^2-x(1-3x)=4(x-1/12)^2$`;
 const sol=t`$D=\mathrm{Ric}^\sharp+I/2,\quad (d\Phi_t)_e=\exp(-tD)$`;
 const k=t`$K(T,X)=-a^2,\quad K(X,Y)=-c^2,\quad K(X,Z)=1/(12\ell)-ac$`;
 const fields={
 ricci:both(t`Atlas calculation. ${sp}. The last three multiplicities are $\ell$. ${test}. Thus Ricci is mixed for $x<1/12$, negative definite for $x>1/12$ and nonpositive with nullity $2\ell$ at equality.`,
 t`本站推导。${sp}。后三项重数均为 $\ell$。${test}。因此 $x<1/12$ 时 Ricci 正负兼有，$x>1/12$ 时负定，取等号时非正，核维数为 $2\ell$。`),
 range:eq(t`$R=-1/2-\ell/6-4\ell^2c^2,\qquad |\mathrm{Ric}|^2=-R/2$`),
 sectional:both(t`For unit vectors in the indicated blocks, ${k}, and interchange $X,a$ with $Y,b$. The two-step terms are $-3s^2/4$ and $s^2/4$ by norm multiplicativity. Subtract the product of the extension weights by Gauss. If $ab\le0$ this proves both signs. These values refer to adapted planes only.`,t`在相应分块内取单位向量，${k}，并可交换 $X,a$ 和 $Y,b$。由范数乘法性知二步部分贡献 $-3s^2/4$ 与 $s^2/4$，再由 Gauss 公式减去扩张权重之积。$ab\le0$ 时可知正负兼有。此处只列适配平面。`),
 pic:both(t`Two vectors from $X$ and two from $Y$ give cross-sectional sum $-4c^2$. When $c=0$, use two $X$ vectors against $T,Z$ instead to get $-1/(3\ell)$. Choose the frame sign making the remaining term nonpositive.`,t`从 $X,Y$ 各取两向量，四个混合截面曲率之和为 $-4c^2$。当 $c=0$，取两个 $X$ 向量与 $T,Z$ 配对，得 $-1/(3\ell)$。调整标架符号使余项非正。`),
 derivation:both(t`Lauret's abelian extension construction [1]. By the orthonormal bracket formula the nilpotent Ricci values are $(-1,-1,1)\ell s^2/2$. The extension subtracts $2\ell c\,\mathrm{ad}_T$ on that ideal and has $\rho_T=-\mathrm{tr}(\mathrm{ad}_T^2)$. Hence ${sol} gives the soliton field since $D_Z=D_X+D_Y$ and $D_T=0$. The excluded equal weights give the Einstein member. A homogeneous gradient soliton would have parallel Ricci by [2]. But $\nabla_X X=aT$ for unit $X$, and for at least one nonzero weight its horizontal eigenvalue differs from $-1/2$. Indeed $\rho_X=\rho_T$ with $a\ne b$ forces $a=2c,\ b=-c$, and the other weight then suffices.`,t`应用 Lauret 的交换扩张构造 [1]。由正交归一括号公式，幂零部分的 Ricci 值为 $(-1,-1,1)\ell s^2/2$。扩张在该理想上减去 $2\ell c\,\mathrm{ad}_T$，且 $\rho_T=-\mathrm{tr}(\mathrm{ad}_T^2)$。因 $D_Z=D_X+D_Y$ 且 $D_T=0$，${sol} 给出孤立子向量场。相等权重对应的 Einstein 成员已排除。齐性梯度孤立子的 Ricci 由 [2] 必平行。但单位向量满足 $\nabla_X X=aT$，且至少一个非零权重对应的水平特征值不同于 $-1/2$。事实上 $a\ne b$ 时 $\rho_X=\rho_T$ 推出 $a=2c,\ b=-c$，取另一个权重即可。`,[1,2])};
 const proof=fields.derivation;
 delete fields.derivation;
 fields.ricci=[fields.ricci[0]+'\n\n'+proof[0],fields.ricci[1]+'\n\n'+proof[1],proof[2]];
 AtlasBriefs[slug]={ricci: [sp,sp]};
 ATLAS_FACTS.push({id,fields,mode:'unlisted',ric:'other',end:'other',signs:{scalar:'negative',precision:'partial',sectional:'other',operator:'other',pic:'fails',pic1:'fails',pic2:'fails'},sources:[{label:'J. Lauret · Ricci soliton solvmanifolds · Proposition 4.3',url:'https://arxiv.org/pdf/1002.0384'},{label:'P. Petersen & W. Wylie · On gradient Ricci solitons with symmetry · Theorem 1.1',url:'https://arxiv.org/pdf/0710.3595'}]});
}
{
 const d=ATLAS_DATA.find(d=>d.slug==='diagonal-negative-expander');
 const r=ATLAS_FACTS.find(a=>a.id===d.id),n=r.sources.push(src);
 const f=t`$W^3\subset\mathbb C H^2,\quad(a_1,a_2)=(1,2)/\sqrt{10},\quad R=-7/5,\quad K(M)=[-2/5,-1/10]$`;
 r.fields.sectional[0]+=' The Lohnherr hypersurface in Theorem A(ii) has just the short and double root weights, so after normalization '+f+'.';
 r.fields.sectional[1]+=' 定理 A(ii) 的 Lohnherr 超曲面恰有单根与二倍根两种权重，归一化得 '+f+'。';
 r.fields.sectional[2].push(n);
 d.keywords=(d.keywords||'')+' Lohnherr hypersurface fan 复双曲平面超曲面';
}
})();
