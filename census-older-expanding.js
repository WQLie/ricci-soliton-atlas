/* Older expanding solitons, in Ric + L_X g / 2 = -g / 2 normalization. */
(()=>{
'use strict';
const t=String.raw, ref=(label,id)=>({label,url:'https://arxiv.org/pdf/'+id});
const field=(en,zh,...refs)=>[en,zh,refs];
const both=(v,...refs)=>field(v,v,...refs);
const will=ref('C. Will · A curve of nilpotent Lie algebras which are not Einstein nilradicals · (14), Lemmas 3.1–3.2','0802.2544#page=6');
const stable=ref('M. Jablonski, P. Petersen & M. B. Williams · On the linear stability of expanding Ricci solitons · Theorem 1.7(2)','1409.3251#page=2');
const lauret=ref('J. Lauret · Ricci soliton solvmanifolds · Proposition 4.3, Remark 4.5 and §6.1','1002.0384#page=8');
const will10=ref('C. Will · The space of solsolitons in low dimensions · §3.1','1010.4344#page=7');
const jpw=ref('M. Jablonski, P. Petersen & M. B. Williams · Linear stability of algebraic Ricci solitons · §4.1 and Example 4.7','1309.6017#page=19');
const ty=ref('P. M. Topping & H. Yin · Smoothing a measure on a Riemann surface using Ricci flow · Theorem 5.1, (5.2)–(5.3) and Example 5.4','2107.14686#page=21');
const pt=ref('L. T. Peachey & P. M. Topping · All two-dimensional expanding Ricci solitons · Theorems 1.4, 1.5 and 5.1','2307.05306#page=5');
const indefinite={sectional:'mixed',operator:'mixed'};
const neg={scalar:'negative',precision:'exact'};
const fail={pic:'fails',pic1:'fails',pic2:'fails'};
const na={pic:'na',pic1:'na',pic2:'na'};
function add(d,sources,fields,ric,signs,mode='unlisted'){
 const surface=d.dim==='2';
 window.ATLAS_DATA.push({...d,type:'expanding',group:'expanding',family:surface?'asymmetric':'homogeneous',
  compact:false,gradient:false,kahler:surface?true:null,spaceTex:d.space,recordedBy:'Wen-Qi Li',refs:[]});
 window.ATLAS_FACTS.push({id:d.id,end:'other',fields,sources,ric,signs,mode});
}
const nonGradient=field(t`The scalar curvature is constant and the Ricci operator is invertible. A gradient potential would satisfy $\mathrm{Ric}^\sharp\nabla f=0$, hence be constant, contradicting the two Ricci signs.`,
 t`标量曲率为常数且 Ricci 算子可逆。梯度势须满足 $\mathrm{Ric}^\sharp\nabla f=0$，故只能为常数，与 Ricci 特征值正负兼有矛盾。`);
const pic=field('Negative scalar curvature rules out weak PIC in dimensions at least four.','维数至少为四时，负标量曲率排除弱 PIC。');
add({
 id:'EXH801',slug:'will-nine-nilsoliton',name:['Will’s nine-dimensional nilsolitons','Will 的九维幂零孤立子'],
 space:t`N_t,\quad \mathfrak n_t=\mathbb R^6\oplus\mathbb R^3`,dim:'9',fits:'9',symmetry:'Left translations',authors:'Cynthia E. Will',year:'2008',
 summary:[t`In Will’s equation (14), $t>1$ gives pairwise nonisomorphic two-step groups. Their normalized Ricci spectra coincide. The later counterexamples in the same paper have different brackets.`,
 t`Will 的式 (14) 在 $t>1$ 时给出两两不同构的二步幂零群，归一化的 Ricci 谱相同。同文稍后的反例使用另一组括号。`],
 metric:[t`In the orthonormal basis below write $[i,j]=[e_i,e_j]$. Only these six brackets and their skew counterparts are nonzero. The metric in Lemma 3.1 is multiplied by $3(1+t^2)$.`,
 t`下式在正交归一基中写 $[i,j]=[e_i,e_j]$，仅列出非零括号，反序由反对称性确定。将引理 3.1 的度量乘以 $3(1+t^2)$。`],
 formula:t`\begin{gathered}a=[3(1+t^2)]^{-1/2},\quad b=ta\\{}[5,4]=ae_7,\qquad [3,6]=be_7\\{}[1,6]=ae_8,\qquad [5,2]=be_8\\{}[3,2]=ae_9,\qquad [1,4]=be_9\end{gathered}`,
 related:['graph-nilsoliton','lauret-solv-extension'],keywords:'Will two step nine 6 3 nilpotent Einstein nilradical 9D 二步幂零'
},[will,stable],{
 ricci:field(t`Each horizontal basis vector occurs once with each coefficient. Each central output has the same squared sum $a^2+b^2=1/3$. Thus $\mathrm{Ric}^\sharp=(-I_6\oplus I_3)/6$, and the derivation is $D=(I_6\oplus 2I_3)/3$.`,
  t`每个水平基向量各出现一次系数 $a$ 和 $b$。每个中心方向的输入系数平方和均为 $a^2+b^2=1/3$。因此 $\mathrm{Ric}^\sharp=(-I_6\oplus I_3)/6$，导子为 $D=(I_6\oplus 2I_3)/3$。`,1),
 range:both(t`$R\equiv-1/2$`),
 sectional:field(t`Atlas calculation. For orthonormal vectors, horizontal pairs contribute $-3|[U,V]|^2/4$ and a horizontal–central pair contributes $|J_ZU|^2/4$, where $\langle J_ZU,V\rangle=\langle Z,[U,V]\rangle$. In particular $K_{36}=-3b^2/4$, $K_{37}=b^2/4$ and $K_{78}=0$.`,
  t`本站计算。水平截面的曲率为 $-3|[U,V]|^2/4$，水平与中心的混合截面为 $|J_ZU|^2/4$，其中 $\langle J_ZU,V\rangle=\langle Z,[U,V]\rangle$，所取向量正交归一。特别地，$K_{36}=-3b^2/4$、$K_{37}=b^2/4$、$K_{78}=0$。`),
 operator:field('The two sectional signs force an indefinite curvature operator at every point.','每一点都有正负两种截面曲率，故曲率算子不定。'),
 pic,rigidity:nonGradient,
 stability:field('All these two-step nilsolitons are strictly linearly stable for curvature-normalized Ricci flow.','这些二步幂零孤立子在曲率归一化 Ricci 流下均严格线性稳定。',2)
},'mixed',{...indefinite,...neg,...fail},'strict');

add({
 id:'EXH802',slug:'mixed-diagonal-expander',name:['Diagonal solvsolitons with mixed weights and nonzero trace','异号权重的非零迹对角可解孤立子'],
 space:t`\mathbb R\ltimes_A\mathbb R^m`,dim:'m+1≥3',fits:'3+',symmetry:'Left translations',authors:'J. Lauret · C. Will',year:'2010',
 summary:[t`Take nonzero weights of both signs, with $S=\sum_i a_i\ne0$. In dimension three these include $(a_1,a_2)=(1,\alpha)/\sqrt{2(1+\alpha^2)}$ for $-1<\alpha<0$. The endpoints give Sol and $\mathbb H^2\times\mathbb R$.`,
 t`取正负兼有且均非零的权重，令 $S=\sum_i a_i\ne0$。三维时可取 $(a_1,a_2)=(1,\alpha)/\sqrt{2(1+\alpha^2)}$，其中 $-1<\alpha<0$。两个端点分别给出 Sol 和 $\mathbb H^2\times\mathbb R$。`],
 metric:[t`In the left-invariant orthonormal frame $T=\partial_t$, $E_i=e^{a_i t}\partial_{x_i}$, the brackets are $[T,E_i]=a_i E_i$. The soliton derivation vanishes on $T$ and acts by $1/2-Sa_i$ on $E_i$.`,
 t`左不变正交归一标架为 $T=\partial_t$、$E_i=e^{a_i t}\partial_{x_i}$，括号为 $[T,E_i]=a_i E_i$。孤立子导子在 $T$ 上为零，在 $E_i$ 上的特征值为 $1/2-Sa_i$。`],
 formula:t`g=dt^2+\sum_{i=1}^m e^{-2a_it}\,dx_i^2,\qquad A=\operatorname{diag}(a_i),\quad\sum_i a_i^2=\tfrac12`,
 related:['diagonal-solv-expander','diagonal-negative-expander','sol-three-expander','higher-rank-diagonal'],keywords:'nonunimodular almost abelian real diagonal mixed sign Bianchi VI 非幺模'
},[lauret,will10],{
 ricci:field(t`$\rho_T=-1/2$, $\rho_i=-Sa_i$. Both signs occur everywhere, with no zero eigenvalues.`,
 t`$\rho_T=-1/2$、$\rho_i=-Sa_i$。每一点都有正负特征值，且无零特征值。`,1,2),
 range:both(t`$R\equiv-1/2-S^2$`),
 operator:field(t`Atlas calculation. The connection satisfies $\nabla_{E_i}T=-a_iE_i$, $\nabla_{E_i}E_j=\delta_{ij}a_iT$ and $\nabla_T=0$ on this frame. Thus the curvature operator is diagonal on $T\wedge E_i$ and $E_i\wedge E_j$ with eigenvalues $-a_i^2$ and $-a_i a_j$, respectively.`,
 t`本站计算。在此标架上 $\nabla_{E_i}T=-a_iE_i$、$\nabla_{E_i}E_j=\delta_{ij}a_iT$、$\nabla_T=0$。曲率算子在 $T\wedge E_i$ 与 $E_i\wedge E_j$ 上对角化，特征值依次为 $-a_i^2$ 与 $-a_i a_j$。`),
 sectional:field(t`Both extreme eigenvectors can be chosen simple. The exact range is $[-\max_i a_i^2,-(\min_i a_i)(\max_j a_j)]$.`,
 t`两个极端特征值都可取单二向量为特征向量。截面曲率的精确范围为 $[-\max_i a_i^2,-(\min_i a_i)(\max_j a_j)]$。`),
 pic,rigidity:nonGradient
},'mixed',{...indefinite,...neg});
add({
 id:'EXH803',slug:'higher-rank-diagonal',name:['Higher-rank diagonal extensions of Euclidean space','欧氏空间的高秩对角扩张'],
 space:t`\mathbb R^r\ltimes_W\mathbb R^m`,dim:'m+r≥5',fits:'5+',symmetry:'Left translations',authors:'J. Lauret · C. Will · M. Jablonski, P. Petersen & M. B. Williams',year:'2010–2013',
 summary:[t`Let $W$ have nonzero rows $w_i\in\mathbb R^r$, with $2\le r<m$. Exclude $\mathbf 1\in\operatorname{im}W$, precisely the Einstein case. The columns specify commuting symmetric derivations of the abelian nilradical.`,
 t`矩阵 $W$ 的各行 $w_i\in\mathbb R^r$ 均非零，$2\le r<m$。排除 $\mathbf 1\in\operatorname{im}W$，这恰是 Einstein 情形。各列给出阿贝尔幂零根上两两交换的对称导子。`],
 metric:[t`Write $\mathfrak a=\mathbb R^r$, $H=\sum_i w_i$, $E_i=e^{\langle w_i,t\rangle}\partial_{x_i}$. The soliton derivation is zero on $\mathfrak a$ and has eigenvalues $D_i=1/2-\langle w_i,H\rangle$ on the fibers.`,
 t`令 $\mathfrak a=\mathbb R^r$、$H=\sum_i w_i$、$E_i=e^{\langle w_i,t\rangle}\partial_{x_i}$。孤立子导子在 $\mathfrak a$ 上为零，在纤维方向的特征值为 $D_i=1/2-\langle w_i,H\rangle$。`],
 formula:t`g=|dt|^2+\sum_i e^{-2\langle w_i,t\rangle}dx_i^2,\qquad W^\top W=\tfrac12 I_r`,
 related:['mixed-diagonal-expander','lauret-solv-extension','diagonal-solv-expander'],keywords:'solvsoliton rank two three abelian nilradical Grassmannian JPW Example 4.7'
},[lauret,will10,jpw],{
 ricci:field(t`$\mathrm{Ric}^\sharp|_{\mathfrak a}=-I_r/2$, $\rho_i=-\langle w_i,H\rangle$. The fiber signs are the opposites of the corresponding row sums of $WW^\top$.`,
 t`$\mathrm{Ric}^\sharp|_{\mathfrak a}=-I_r/2$、$\rho_i=-\langle w_i,H\rangle$。纤维方向的符号由 $WW^\top$ 相应行和取负得到。`,1,2,3),
 range:both(t`$R\equiv-r/2-|H|^2$`),
 operator:field(t`Atlas calculation. For $A\in\mathfrak a$, $\nabla_{E_i}A=-\langle w_i,A\rangle E_i$, $\nabla_{E_i}E_j=\delta_{ij}w_i$ and $\nabla_A=0$ on the frame. On $\Lambda^2\mathfrak a$, $\mathfrak a\wedge E_i$ and $E_i\wedge E_j$ the respective blocks are $0$, $-w_i\otimes w_i$ and $-\langle w_i,w_j\rangle$.`,
 t`本站计算。对 $A\in\mathfrak a$，有 $\nabla_{E_i}A=-\langle w_i,A\rangle E_i$、$\nabla_{E_i}E_j=\delta_{ij}w_i$，且在标架上 $\nabla_A=0$。曲率算子在 $\Lambda^2\mathfrak a$、$\mathfrak a\wedge E_i$、$E_i\wedge E_j$ 上依次为 $0$、$-w_i\otimes w_i$、$-\langle w_i,w_j\rangle$。`),
 sectional:field(t`$K_{\min}=-\max_i|w_i|^2$, $K_{\max}=\max(0,\max_{i<j}(-\langle w_i,w_j\rangle))$. Cauchy–Schwarz bounds the fiber blocks, and each extremum is realized by a plane.`,
 t`$K_{\min}=-\max_i|w_i|^2$，$K_{\max}=\max(0,\max_{i<j}(-\langle w_i,w_j\rangle))$。柯西不等式控制纤维块的下界，两个极值均由截面达到。`),
 use:field(t`In the second metric of Example 4.7, the rows of $\sqrt6W$ are $(0,1,1),(1,0,1),(1,-1,0),(1,1,-1)$. Substitution gives the Ricci spectrum $-(2,4,2,3,3,3,3)/6$ (fibers first), $R=-10/3$ and $K\in[-1/2,1/6]$.`,
 t`例 4.7 的第二个度量中，$\sqrt6W$ 各行为 $(0,1,1),(1,0,1),(1,-1,0),(1,1,-1)$。代入可得 Ricci 谱 $-(2,4,2,3,3,3,3)/6$（纤维在前）、$R=-10/3$、$K\in[-1/2,1/6]$。`,3),
 stability:field('The second metric in Example 4.7 fails a sufficient test for linear stability. This leaves stability undecided by that test.','例 4.7 的第二个度量未通过文中的线性稳定性充分判据，故该判据无法确定其稳定性。',3),
 pic,rigidity:field(t`Constant scalar curvature would force a gradient potential to be independent of $t$, since $\mathrm{Ric}^\sharp\nabla f=0$. Then $e^{2\langle w_i,t\rangle} f_{x_ix_i}=-D_i$ for every $t$. As every $w_i\ne0$, this would force $D=0$, excluded above.`,
 t`标量曲率为常数，梯度势须满足 $\mathrm{Ric}^\sharp\nabla f=0$，故与 $t$ 无关。于是对所有 $t$ 均有 $e^{2\langle w_i,t\rangle} f_{x_ix_i}=-D_i$。各 $w_i\ne0$，只能有 $D=0$，与排除 Einstein 情形矛盾。`)
},'other',{...neg,...fail,sectional:'other',operator:'other'});

add({
 id:'EXH804',slug:'topping-yin-line',name:['Topping–Yin expander from a line','Topping–Yin 直线测度膨胀子'],
 space:t`\mathbb R^2`,dim:'2',fits:'2',symmetry:'ℝ',authors:'P. M. Topping & H. Yin',year:'2021',
 summary:[t`A complete plane expander with an explicit flow from line measure. Its Gauss curvature is positive inside $|x|<1$ and negative outside $|x|\le1$.`,
 t`由直线测度出发的完备平面膨胀子，Ricci 流有显式公式。高斯曲率在 $|x|<1$ 时为正，在 $|x|>1$ 时为负。`],
 metric:[t`At time one, translations in $y$ are isometries. In the atlas sign convention the soliton field is $X=-x\partial_x-y\partial_y$. The transverse arclength is $s=\sqrt2\operatorname{arsinh}x$.`,
 t`时刻一的度量沿 $y$ 方向平移不变。按图谱符号约定，孤立子向量场为 $X=-x\partial_x-y\partial_y$。横向弧长为 $s=\sqrt2\operatorname{arsinh}x$。`],
 formula:t`g=\frac{2(dx^2+dy^2)}{1+x^2},\qquad g(t)=\frac{2t(dx^2+dy^2)}{t^2+x^2},\quad t>0`,
 related:['measure-straight-expanders','measure-spiral-plane'],keywords:'Topping Yin line measure hyperbolic plane Buscher dual curvature sign changing'
},[ty,pt],{
 sectional:field(t`$K=(1-x^2)/(2(1+x^2))$. The maximum $1/2$ occurs precisely on the $y$-axis. The zero set consists of $x=\pm1$. The infimum $-1/2$ is never attained.`,
 t`$K=(1-x^2)/(2(1+x^2))$。最大值 $1/2$ 恰在 $y$ 轴上达到。零集是两条直线 $x=\pm1$。下确界 $-1/2$ 不取到。`,1),
 range:both(t`$R=2K\in(-1,1]$`),
 ricci:both(t`$\mathrm{Ric}^{\sharp}=K I_2,\qquad K_{g(t)}=\frac{t^2-x^2}{2t(t^2+x^2)}$`),
 operator:both(t`$\operatorname{spec}\mathcal R=\{K\}$`),
 infinity:field(t`Atlas calculation. $K+1/2=\operatorname{sech}^2(s/\sqrt2)\sim4e^{-\sqrt2|s|}$ as $|s|\to\infty$. Along vertical lines curvature is constant, so there is no single curvature limit at infinity.`,
 t`本站计算。当 $|s|\to\infty$ 时，$K+1/2=\operatorname{sech}^2(s/\sqrt2)\sim4e^{-\sqrt2|s|}$。沿每条竖直线曲率恒定，故无穷远处没有统一的曲率极限。`),
 use:field(t`As $t\downarrow0$ the area measures converge weakly locally to $2\pi\mathcal H^1$ restricted to $x=0$. In class (Ci) this corresponds to $\alpha=1$ and two antipodal angular atoms of equal weight.`,
 t`当 $t\downarrow0$ 时，面积测度局部弱收敛到限制在 $x=0$ 上的 $2\pi\mathcal H^1$。按 (Ci) 分类，这对应 $\alpha=1$ 与角向上两个等权对径原子。`,1,2),
 rigidity:field(t`Every Killing field preserves $K$, so it is vertical wherever $x\ne0$. The Killing equation then gives a constant multiple of $\partial_y$. None of the forms $(X+c\partial_y)^\flat$ is closed.`,
 t`Killing 场保持 $K$，故在 $x\ne0$ 处只能沿竖直方向。Killing 方程进一步给出它是 $\partial_y$ 的常数倍。对任何 $c$，$(X+c\partial_y)^\flat$ 都不是闭形式。`)
},'changing',{...indefinite,...na,scalar:'mixed',precision:'exact'});
add({
 id:'EXH805',slug:'measure-straight-expanders',name:['Measure expanders from a single line or ray','单条直线或射线测度生成的膨胀子'],
 space:t`\mathbb R\times(0,\pi),\quad\mathbb R^2,\quad\mathbb R\times S^1`,dim:'2',fits:'2',symmetry:'—',authors:'L. T. Peachey & P. M. Topping',year:'2023',
 summary:[t`Four singular initial measures in classes (Aii), (Bi), (Bii) and (Ci). Each determines a unique complete smooth conformal Ricci flow for positive times. All four metrics at time one have Gauss curvature of both signs.`,
 t`取 (Aii)、(Bi)、(Bii)、(Ci) 四类中的奇异初始测度。每个测度都唯一确定正时间上的完备光滑共形 Ricci 流。四类度量在时刻一的高斯曲率均变号。`],
 metric:[t`Use $\alpha>0$. Take the strip with $b=\pi/2$ in (Aii), the plane with $\alpha=1,b=0$ in (Bi), and the cylinder with $b=0$ in (Bii). In (Ci) push the cylinder measure forward by $z=e^{x+i\theta}$ and give the origin zero mass. The corresponding field is $-r\partial_r/\alpha$. The atlas uses the opposite field sign to the paper.`,
 t`取 $\alpha>0$。(Aii) 在带域上取 $b=\pi/2$，(Bi) 在平面上取 $\alpha=1,b=0$，(Bii) 在圆柱上取 $b=0$。(Ci) 经 $z=e^{x+i\theta}$ 推前圆柱测度，在原点赋零质量，向量场为 $-r\partial_r/\alpha$。图谱的向量场符号与原文相反。`],
 formula:t`\mu=e^{\alpha x}dx\otimes\delta_b,\qquad X=-\alpha^{-1}\partial_x,\qquad g=g(1)`,
 related:['topping-yin-line','measure-disc-expander','measure-spiral-cylinder','measure-spiral-plane'],keywords:'Peachey Topping Yin Aii Bi Bii Ci strip cylinder dilation translation singular transverse Dirac measure'
},[pt],{
 use:field(t`The Dirac mass is transverse. The product measure has no point masses, as required by the smoothing theorem. In (Ci) the measure on the positive real ray is $r^{\alpha-1}dr$, locally finite at zero.`,
 t`Dirac 质量只出现在横向。乘积测度没有点质量，满足光滑化定理的条件。(Ci) 中正实射线上的测度为 $r^{\alpha-1}dr$，在原点附近局部有限。`,1),
 sectional:field(t`Atlas argument. Self-similarity propagates either global sign to every positive time. If $K\ge0$, then $\partial_t dA=-2K\,dA$ gives $\mu\ge dA_{g(1)}$, impossible off the support. If $K\le0$, then $\mu\le dA_{g(1)}$, impossible for a nonzero singular measure. Thus $K$ changes sign and vanishes somewhere.`,
 t`本站推导。自相似性会把任一全局符号传递到所有正时刻。若 $K\ge0$，由 $\partial_t dA=-2K\,dA$ 得 $\mu\ge dA_{g(1)}$，在支集以外矛盾。若 $K\le0$，则 $\mu\le dA_{g(1)}$，与非零奇异测度矛盾。因此 $K$ 必变号，且有零点。`),
 ricci:field(t`In the product charts, with $g=u(dx^2+dy^2)$, both Ricci eigenvalues equal $K=-1/2+\partial_x\log u/(2\alpha)$. In (Ci) use logarithmic polar coordinates away from the origin.`,
 t`在乘积坐标中写 $g=u(dx^2+dy^2)$，两个 Ricci 特征值均为 $K=-1/2+\partial_x\log u/(2\alpha)$。(Ci) 在原点外用对数极坐标。`),
 rigidity:field(t`The gradient cases in Theorem 5.1 have absolutely continuous initial measures. Changing the field by a Killing field $V$ cannot evade this obstruction. For a gradient potential $f$, $\nabla^2(Vf)=0$, so $\nabla(Vf)=0$ on this nonflat surface. Thus $V$ commutes with $\nabla f$ and its isometries leave the self-similar flow unchanged.`,
 t`定理 5.1 中梯度情形的初始测度均绝对连续。加入 Killing 场 $V$ 也无法绕过这一限制。若有梯度势 $f$，则 $\nabla^2(Vf)=0$，在非平坦曲面上推出 $\nabla(Vf)=0$。因此 $V$ 与 $\nabla f$ 交换，其等距变换不改变自相似流。`,1)
},'changing',{...indefinite,...na,scalar:'mixed'});
})();
