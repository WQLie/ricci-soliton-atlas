/* Geometric consequences of the quotient and horospherical constructions.
   The specific actions and the deductions below are atlas entries. */
(()=>{
'use strict';
const t=String.raw;
const ref=(label,url)=>({label,url});
function add(data,sources,ric,end,mode,signs,fields,brief){
 ATLAS_DATA.push({spaceTex:data.space,refs:[],recordedBy:'Wen-Qi Li',year:'',gradient:true,...data});
 ATLAS_FACTS.push({id:data.id,ric,end,mode,signs,fields,sources});
 AtlasBriefs[data.slug]=brief;
}
const action=t`$a(w,x,y)=(\bar w,x+L,-y),\quad b(w,x,y)=(e^{i\alpha}w,x,y+T)$`;
const gauge=t`$L,T>0,\ \alpha\in\mathbb R/2\pi\mathbb Z$`;
const core=t`$r=2\operatorname{arsinh}|w|,\quad K=\tfrac12\operatorname{sech}^2(r/2)$`;
add({
 id:'STOB01',slug:'cigar-klein-bottle',type:'steady',group:'steady',family:'cohom',dim:'4',fits:'4',compact:false,kahler:false,
 space:t`(\mathbb C_{\rm cig}\times\mathbb R^2)/\Gamma`,symmetry:'S¹',authors:'Atlas specialization · A. Deruelle (quotient construction)',
 name:['Cigar bundles over a flat Klein bottle','平坦 Klein 瓶上的雪茄丛'],
 summary:[t`The critical set is a flat Klein bottle. Its normal holonomy contains a reflection and a rotation through $\alpha$. The total space is orientable and the metric is not Kähler.`,
 t`势函数的临界集为平坦 Klein 瓶。其法丛的和乐群含反射及转角为 $\alpha$ 的旋转。全空间可定向，度量非 Kähler。`],
 metric:[gauge+'. '+action+t`. These generators satisfy $aba^{-1}=b^{-1}$. The action on the flat factor is free and properly discontinuous. Both generators preserve the potential and the product orientation, so the complete steady soliton descends. The parallel Ricci kernel restricts to the tangent bundle of the Klein bottle. A compatible parallel complex structure would preserve this kernel and orient that bundle.`,
 gauge+'。'+action+t`。两生成元满足 $aba^{-1}=b^{-1}$。平坦因子上的作用自由且正常不连续。两者都保持势函数和乘积定向，故完备稳态孤立子下降到商空间。平行的 Ricci 核分布在 Klein 瓶上即其切丛。相容的平行复结构必保持核分布，从而给 Klein 瓶定向，矛盾。`],
 formula:t`g=\frac{4|dw|^2}{1+|w|^2}+dx^2+dy^2,\qquad f=-\log(1+|w|^2)`,
 keywords:'Klein bottle flat normal bundle Hamilton cigar screw holonomy Deruelle quotient nonorientable soul',related:['zhang-cigar-holonomy','cigar-screw','steady-cigar-line','hamilton-cigar']},
 [ref('A. Deruelle · Steady gradient Ricci soliton with curvature in L¹ · Theorem 1.1 and quotient discussion, p. 12','https://perso.imj-prg.fr/wp-content/uploads/deruelle-pub/SGS.pdf#page=12')],
 'nonnegative','cylinder','unlisted',{scalar:'positive',precision:'exact',sectional:'nonnegative',operator:'nonnegative',pic:'weak',pic1:'weak',pic2:'weak'},{
 scalar:[core+t`. The cigar metric is $dr^2+4\tanh^2(r/2)d\theta^2$. Its Gaussian curvature is $K$, so $R=2K$ and $R+|\nabla f|^2=1$.`,
 core+t`。雪茄度量为 $dr^2+4\tanh^2(r/2)d\theta^2$，高斯曲率为 $K$，故 $R=2K$ 且 $R+|\nabla f|^2=1$。`,[]],
 range:[t`$R(M)=(0,1]$. Equality at the upper end holds precisely on the Klein bottle $w=0$.`,t`$R(M)=(0,1]$，最大值恰在 Klein 瓶 $w=0$ 上达到。`,[]],
 ricci:[t`$(K,K,0,0)$. The positive eigenvalue decreases from $1/2$ to zero along each normal ray.`,t`$(K,K,0,0)$。正特征值沿每条法射线从 $1/2$ 严格递减，趋于零。`,[]],
 sectional:[t`At each point the range is $[0,K]$. The curvature of a unit plane equals $K$ times the squared area of its projection to the cigar.`,t`逐点范围为 $[0,K]$。单位平面的截面曲率等于 $K$ 乘以其在雪茄因子上投影的面积平方。`,[]],
 operator:[t`$K$ with multiplicity one and zero with multiplicity five. The positive eigenline is the exterior square of the cigar tangent distribution.`,t`$K$ 一重，零五重。正特征线为雪茄切分布的二次外幂。`,[]],
 pic:[t`Nonnegative curvature operator implies weak PIC2. A frame with its first two vectors tangent to the cigar and its last two flat gives zero isotropic curvature.`,t`曲率算子非负，故满足弱 PIC2。取前两向量切于雪茄、后两向量切于平坦因子的标架，各向同性曲率为零。`,[]],
 infinity:[t`$K\sim 2e^{-r}$. The metric approaches the flat cylinder over $(S^1(2)\times\mathbb R^2)/\Gamma$ at rate $O(e^{-r})$ with all derivatives. Here $S^1(2)$ has radius two and the action is induced on the angle of $w$.`,
 t`$K\sim 2e^{-r}$。度量及各阶导数以 $O(e^{-r})$ 的速率趋向以 $(S^1(2)\times\mathbb R^2)/\Gamma$ 为截面的平坦圆柱。其中圆的半径为二，作用由 $w$ 的角坐标诱导。`,[]],
 volume:[t`$\operatorname{Vol}\{r<s\}=8\pi LT\log\cosh(s/2)$. The level area is $4\pi LT\tanh(s/2)$. Integrating $R$ against it gives $\int_M R\,dV=4\pi LT$.`,
 t`$\operatorname{Vol}\{r<s\}=8\pi LT\log\cosh(s/2)$。等距面的面积为 $4\pi LT\tanh(s/2)$。由此积分得 $\int_M R\,dV=4\pi LT$。`,[]],
 functionSpectrum:[t`Conjugation by $e^{-f/2}$ carries $-\Delta_f$ on $L^2(e^{-f}dV)$ to $-\Delta+(1+R)/4$ on ordinary $L^2$. The positive remainder rules out an eigenfunction at $1/4$. Radial cutoffs $\chi(r/j)$ with $0\ne\chi\in C_c^\infty(1,2)$ have Rayleigh quotients tending to $1/4$ for the conjugated operator.`,
 t`乘以 $e^{-f/2}$ 将 $L^2(e^{-f}dV)$ 上的 $-\Delta_f$ 酉共轭为普通 $L^2$ 上的 $-\Delta+(1+R)/4$。余项严格为正，排除 $1/4$ 处的特征函数。取 $0\ne\chi\in C_c^\infty(1,2)$，则径向截断 $\chi(r/j)$ 对共轭后算子的 Rayleigh 商趋于 $1/4$。`,[]],
 use:[t`This is an explicit specialization of the cigar quotient construction in Deruelle. The subgroup $\langle a^2,b\rangle$ gives the orientable double cover of the base. A finite cover of the total space splits as the cigar times a flat torus exactly when $\alpha/(2\pi)$ is rational. Indeed, every finite-index subgroup contains a positive power of $b$, while a product has trivial normal holonomy along the scalar maximum set.`,
 t`这是 Deruelle 所述雪茄商构造的一种具体取法。子群 $\langle a^2,b\rangle$ 对应底空间的定向二重覆盖。全空间有分裂为雪茄与平坦环面直积的有限覆盖，当且仅当 $\alpha/(2\pi)$ 为有理数。任一有限指数子群都含 $b$ 的某个正幂，而直积在标量曲率最大值集上的法丛和乐是平凡的。`,[1]]
 },{
 functionSpectrum:[t`$\inf\sigma(-\Delta_f)=1/4$, not an eigenvalue.`,t`$\inf\sigma(-\Delta_f)=1/4$，不是特征值。`]
 });

const cases=[
 t`$B_n\ (n\ge3):\ (n-1,n,2,n),\quad d=n(n+3)$`,
 t`$B_3:\ (1,3,4,3),\quad d=18$`,
 t`$C_n\ (2\le k\le n):\ (k,k-1,k,2(n+1-k)),\quad d=k(4n+3-3k)$`,
 t`$F_4:\ (2,3,3,3),\quad d=46$`,
 t`$G_2:\ (2,1,2,2),\quad d=14$`
].join('\n\n');
const model=t`$\pi:\widetilde X=\operatorname{Bl}_Z X\to X,\quad p:\widetilde X=\mathbb P_Y(\mathcal O_Y\oplus N_{Y/X})\to Y$`;
const avg=t`$0<\min R<m=\operatorname{Vol}(\widetilde X)^{-1}\int_{\widetilde X}R\,dV<\max R,\quad 2m=d$`;
add({
 id:'SHOB01',slug:'pasquier-closed-blowup',type:'shrinking',group:'closed',family:'kahler',dim:'2m, m≥5',fits:'10+even',compact:true,kahler:true,
 space:t`\operatorname{Bl}_Z X`,symmetry:'K ⊂ G',authors:'Atlas specialization · B. Pasquier (varieties) · T. Delcroix (existence)',
 name:['Blow-ups of Pasquier varieties along the closed automorphism orbit','沿自同构群闭轨道爆破 Pasquier 簇所得的收缩子'],
 summary:[t`Blow up only the closed $\operatorname{Aut}(X)$-orbit $Z$ in each of the five nonhomogeneous families of Picard number one. The resulting horospherical Fano manifolds have Picard number two and nonconstant soliton potential. The smallest is $\operatorname{Bl}_{\mathbb P^3}\operatorname{IG}(2,5)$ for the odd symplectic form of rank four.`,
 t`对 Picard 数为一的五类非齐性 Pasquier 簇，只沿 $\operatorname{Aut}(X)$ 的闭轨道 $Z$ 爆破。所得 horospherical Fano 流形的 Picard 数为二，孤立子势函数非常数。最低维情形是秩四奇辛形式对应的 $\operatorname{Bl}_{\mathbb P^3}\operatorname{IG}(2,5)$。`],
 metric:[model+t`. For the two closed $G$-orbits $Y=G/P_i$ and $Z=G/P_j$, write $(i,j, r,s)$ with $r,s$ their respective complex codimensions. The real dimension is $d$. The projectivization parametrizes lines.`+'\n\n'+cases,
 model+t`。两个 $G$-闭轨道为 $Y=G/P_i$ 和 $Z=G/P_j$。以下记 $(i,j, r,s)$，其中 $r,s$ 依次为二者的复余维，$d$ 为实维数。射影化取直线约定。`+'\n\n'+cases],
 formula:t`-K_{\widetilde X}=(r+1)\pi^*H+(s-1)p^*H_Y`,
 keywords:'horospherical Picard two Bn B3 Cn F4 G2 odd symplectic Grassmannian blowup Pasquier Delcroix',
 related:['pasquier-bn','pasquier-b3','pasquier-cn','pasquier-f4','pasquier-g2','spherical-fano','grassmann-compact','symplectic-flag-compact','orthogonal-flag-compact','f4-flag-compact','g2-flag-compact']},
 [
 ref('B. Pasquier & L. Manivel · Theorem 1 (Pasquier classification and invariant center)','https://arxiv.org/pdf/2012.05513#page=2'),
 ref('R. Gonzales, C. Pech, N. Perrin & A. Samokhin · ``1.5–1.6, Fact 1.7 and Tables 1–2','https://arxiv.org/pdf/1803.05063#page=7'),
 ref('T. Delcroix · K-stability of Fano spherical varieties · Corollary 5.7','https://arxiv.org/pdf/1608.01852#page=38'),
 ref('X. Li & L. Ni · Theorem 1.2 and Proposition 4.1','https://arxiv.org/pdf/1903.02615#page=2'),
 ref('S. Hall & T. Murphy · On the linear stability of Kähler–Ricci solitons · Theorem 1.1','https://arxiv.org/pdf/1008.1023#page=1')
 ],'unlisted','compact','unstable',{scalar:'positive',precision:'bounds',sectional:'mixed',operator:'mixed',pic:'fails',pic1:'fails',pic2:'fails'},{
 use:[t`Existence follows by applying Delcroix’s theorem to the blow-up. Write $H,H_Y$ for the ample generators on $X,Y$ and $E$ for the exceptional divisor. The graph of linear projection to $Y$ gives a closed embedding $(\pi,p)$ into $X\times Y$ with $p^*H_Y=\pi^*H-E$. Substitution into $-K_{\widetilde X}=(r+s)\pi^*H-(s-1)E$ gives the displayed formula. Both coefficients are positive. Thus the blow-up is smooth Fano and still contains the same dense horospherical orbit.`,
 t`存在性由 Delcroix 的定理应用于爆破得到。记 $H,H_Y$ 为 $X,Y$ 的丰沛生成元，$E$ 为例外除子。到 $Y$ 的线性投影的图闭包给出闭嵌入 $(\pi,p):\widetilde X\hookrightarrow X\times Y$，且 $p^*H_Y=\pi^*H-E$。代入 $-K_{\widetilde X}=(r+s)\pi^*H-(s-1)E$ 得上式，两系数都为正。故爆破后仍光滑且为 Fano，并保留原来的稠密 horospherical 轨道。`,[1,2,3]],
 rigidity:[t`Every automorphism of $X$ lifts since it preserves $Z$. Conversely $\operatorname{Aut}^0(\widetilde X)$ preserves $\pi^*H$ since $\operatorname{Pic}^0(\widetilde X)=0$. Its complete linear system gives $\pi$ followed by the embedding of $X$, so this group acts on $X$. The kernel is trivial on the dense complement of $E$ and hence everywhere. Thus the two connected automorphism groups agree. Nonreductivity excludes a Kähler–Einstein metric by Matsushima’s theorem.`+'\n\n'+t`The contraction $\pi$ is divisorial. This distinguishes these varieties from the compact Grassmann and exceptional flag bundles listed below. Those projectivizations of $\mathcal O\oplus E$ also have Picard number two. Their boundary rays are given by projection and the globally generated $\mathcal O(1)$, trivial along the zero section. For untwisted $E$, the second map factors off the zero section through the other flag projection with positive-dimensional fibres. For the negative Plücker twists, the Plücker factor recovers the base point off the zero section, leaving only that section contracted, in codimension at least two.`,
 t`$X$ 的每个自同构均保持 $Z$，故能提升。反之，因 $\operatorname{Pic}^0(\widetilde X)=0$，$\operatorname{Aut}^0(\widetilde X)$ 保持 $\pi^*H$。该完全线性系给出的映射为 $\pi$ 后接 $X$ 的嵌入，故该群作用于 $X$。核在 $E$ 的稠密补集上作用平凡，因而处处平凡。两个连通自同构群相同。由 Matsushima 定理，非约化性排除 Kähler–Einstein 度量。`+'\n\n'+t`收缩 $\pi$ 是除子收缩，可据此区别于下列 Grassmann 及例外型旗流形的紧射影丛。后者 $\mathbb P(\mathcal O\oplus E)$ 的 Picard 数也是二，两个边界射线分别由丛投影及全局生成、沿零截面平凡的 $\mathcal O(1)$ 给出。未扭曲时第二映射在零截面外沿另一旗投影的正维纤维收缩。作负 Plücker 扭曲时，零截面外可由 Plücker 因子恢复底点，因此仅收缩余维至少为二的零截面。`,[1,2]],
 range:[avg+t`. Trace and integrate at $\lambda=1/2$. A constant scalar curvature would force $\Delta f=0$. Positivity follows at a minimum from $\Delta_f R=R-2|\mathrm{Ric}|^2$ and the strong maximum principle.`,
 avg+t`。取 $\lambda=1/2$ 后取迹积分。若标量曲率恒定则 $\Delta f=0$。由 $\Delta_f R=R-2|\mathrm{Ric}|^2$ 在极小点的取值及强极值原理得严格正性。`,[]],
 pic:[t`Weak PIC implies nonnegative orthogonal bisectional curvature in the Kähler case. Li–Ni would then give a locally symmetric shrinker with constant scalar curvature. Thus even weak PIC fails.`,
 t`Kähler 情形下弱 PIC 蕴含正交双截曲率非负。由 Li–Ni 的分类将得到局部对称、标量曲率恒定的收缩子，矛盾。故弱 PIC 已不成立。`,[4]],
 sectional:[t`Some orthogonal bisectional curvature is negative. It is, up to positive normalization, $K(u,v)+K(u,Jv)$. At the same point $R>0$ forces a positive sectional curvature, so the curvature operator also has both signs.`,
 t`某处存在负的正交双截曲率。它相差正因子等于 $K(u,v)+K(u,Jv)$。同一点 $R>0$ 保证存在正截面曲率，故曲率算子也有正负两种特征值。`,[4]],
 stability:[t`The projective bundle formula over $Y$ gives $h^{1,1}=2$. Hall–Murphy therefore gives linear instability for Perelman’s $\nu$-entropy.`,
 t`由 $Y$ 上的射影丛公式得 $h^{1,1}=2$。Hall–Murphy 定理给出关于 Perelman $\nu$ 熵的线性不稳定性。`,[5]],
 index:[t`At least one unstable direction survives removal of diffeomorphisms and scaling. This lower bound does not determine the full index.`,t`除去微分同胚与缩放后仍至少有一个不稳定方向。此下界不能确定指标的精确值。`,[5]]
 },{
 use:['A positive combination of the two hyperplane classes is anticanonical.','反典范类是两个超平面类的正线性组合。'],
 rigidity:['The connected automorphism group remains nonreductive after blowing up.','爆破后连通自同构群仍非约化。']
 });
})();

