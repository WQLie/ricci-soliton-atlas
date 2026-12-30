/* The fans, covers and curvature calculations are atlas specializations. */
(()=>{
'use strict';
const t=String.raw, src=(label,p)=>({label,url:'https://arxiv.org/pdf/'+p});
const cd=src('R. Conlon & A. Deruelle · Steady gradient Kähler–Ricci solitons on crepant resolutions of Calabi–Yau cones · Theorem A','2006.03100#page=3');
const bm=src('O. Biquard & H. Macbeth · Steady Kähler–Ricci solitons on crepant resolutions · Example 6.2','1711.02019#page=11');
const cds=src('R. Conlon, A. Deruelle & S. Sun · Classification results for expanding and shrinking gradient Kähler–Ricci solitons · Corollary B','1904.00147#page=3');
const sch=src('J. Schäfer · Asymptotically cylindrical steady Kähler–Ricci solitons · Corollary 4.4 and Theorem 4.6','2103.12629#page=19');
const lt=src('L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons · Theorems A and B (preprint)','2609.21472#page=2');
const bySlug=s=>ATLAS_DATA.find(x=>x.slug===s);
const get=s=>ATLAS_FACTS.find(x=>x.id===bySlug(s).id);
const rec=(s,k,en,zh,refs=[],brief)=>{
 get(s).fields[k]=[en,zh,refs];
 if(brief)(AtlasBriefs[s]??={})[k]=brief;
 else if(AtlasBriefs[s])delete AtlasBriefs[s][k];
 bySlug(s).recordedBy='Wen-Qi Li';
};
const add=(d,refs)=>{
 const ex=d.type==='expanding',s=d.slug;
 ATLAS_DATA.push({...d,group:d.type,family:'kahler',spaceTex:d.space,compact:false,kahler:true,gradient:true,refs:[],recordedBy:'Wen-Qi Li'});
 ATLAS_FACTS.push({id:d.id,ric:ex?'other':'mixed',mode:ex?'strict':'linear',end:ex?'cone':'other',fields:{},sources:[...refs,lt],
 signs:{scalar:ex?'other':'positive',precision:ex?'partial':'exact',sectional:'mixed',operator:'mixed'}});
 rec(s,'stability',ex?'Strict linear stability in the weighted tensor space for asymptotically conical Kähler expanders.':'Linear stability in the weighted tensor space for complete steady gradient Kähler solitons.',
 ex?'渐近锥型 Kähler 膨胀子在加权张量空间中严格线性稳定。':'完备梯度稳态 Kähler 孤立子在加权张量空间中线性稳定。',[refs.length+1]);
 rec(s,'operator',t`Both signs occur. The real $(2,0)+(0,2)$ forms give a kernel of dimension at least $m(m-1)$ at each point, where $m$ is the complex dimension.`,t`曲率算子正负兼有。复维为 $m$ 时，每一点的实 $(2,0)+(0,2)$ 型二形式给出至少 $m(m-1)$ 维的核。`);
};
const cyc='steady-cyclic-triples';
add({id:'STR01',slug:cyc,type:'steady',dim:'6',fits:'6',space:t`X\longrightarrow\mathbb C^3/\tfrac1p(1,a,b)`,
 name:['Crepant cyclic threefolds with distinct weights','三种不同权的三维循环商保典范消解'],
 authors:'Biquard–Macbeth · Conlon–Deruelle',year:'2017 / 2020',symmetry:'S¹',
 summary:[t`Take $1<a<b$, $1+a+b=p$ and $\gcd(ab,p)=1$. The action is free off the origin and preserves the volume form. Theorem A gives a steady soliton in every Kähler class. The smallest example has $(p,a,b)=(7,2,4)$.`,
 t`取 $1<a<b$、$1+a+b=p$、$\gcd(ab,p)=1$。群作用在原点外自由并保持体积形式。定理 A 在每个 Kähler 类中给出一个稳态孤立子。最小的例子为 $(p,a,b)=(7,2,4)$。`],
 metric:[t`Atlas construction. In $N=\mathbb Z^3+\mathbb Z v$, first subdivide the unit simplex at $v=(1,a,b)/p$, then insert the remaining lattice points by star subdivisions. Each final triangle has no other lattice point, hence normalized area one by Pick’s theorem. The resolution is projective over the cone. Height one gives crepancy, and the scalar action lifts.`,
 t`本站构造。在格 $N=\mathbb Z^3+\mathbb Z v$ 中先用 $v=(1,a,b)/p$ 细分标准单形，再逐次以其余格点作星形细分。最后每个三角形均不含顶点之外的格点，由 Pick 定理知归一面积为一。消解映射为射影态射，射线高度为一保证保典范性，标量作用可提升。`],
 formula:t`\nabla f=-2\widetilde{r\partial_r},\qquad v=(1,a,b)/p,\qquad 1+a+b=p`,
 related:['steady-cyclic-toric','steady-du-val-de','biquard-macbeth-steady'],keywords:'SU(3) junior simplex cyclic quotient crepant toric'},[cd,bm]);
rec(cyc,'ricci',t`Atlas calculation. The chart with rays $v,e_2,e_3$ survives because its determinant is $1/p$ in standard coordinates. The dual monomials $z_1^p,z_2/z_1^a,z_3/z_1^b$ give the Ricci eigenvalues $2p,2(1-a),2(1-b)$, each twice, at its origin. For $p=7$ these are $14,-2,-6$. In any chart with ray matrix $V$, use $2V^{-1}(1,1,1)^t$ since $\mathrm{Ric}^\sharp=-D\nabla f$ there.`,
 t`本站推导。射线 $v,e_2,e_3$ 的行列式为 $1/p$，该光滑锥无需继续细分。在对偶单项式坐标 $z_1^p,z_2/z_1^a,z_3/z_1^b$ 的原点，Ricci 特征值为 $2p,2(1-a),2(1-b)$，各重二。$p=7$ 时为 $14,-2,-6$。任一极大锥以射线为列组成 $V$，因不动点处 $\mathrm{Ric}^\sharp=-D\nabla f$，三个复方向的值为 $2V^{-1}(1,1,1)^t$。`);
rec(cyc,'range',t`$R(M)=(0,12]$. The trace at the chart origin fixes $R+|\nabla f|^2=12$. Curvature tends to zero, so a negative minimum or an interior zero would contradict $\Delta_f R=-2|\mathrm{Ric}|^2$ and the strong minimum principle. All critical points of $f$ realize the maximum.`,
 t`$R(M)=(0,12]$。坐标原点处取迹得 $R+|\nabla f|^2=12$。曲率趋零，故若有负最小值或内部零点，均与 $\Delta_f R=-2|\mathrm{Ric}|^2$ 及强极小值原理矛盾。所有势函数临界点均达到最大值。`,[],['$(0,12]$','$(0,12]$']);
rec(cyc,'volume',t`$\operatorname{Vol} B_s\asymp s^3$. The end has circle length comparable to one, horizontal scales of order $\sqrt{s}$ in four real directions, and radial length comparable to $d\log r$.`,
 t`$\operatorname{Vol} B_s\asymp s^3$。末端圆方向长度有上下正界，四个实水平方向按 $\sqrt{s}$ 增长，径向长度元与 $d\log r$ 可比。`,[1]);
rec(cyc,'infinity',t`$|\mathrm{Rm}|=O(s^{-1})$ for distance $s$. The model in Theorem A gives level diameters $O(\sqrt{s})$ and hence a ray as spatial tangent cone.`,
 t`以 $s$ 表示距离，则 $|\mathrm{Rm}|=O(s^{-1})$。定理 A 的末端模型给出等径截面直径 $O(\sqrt{s})$，故空间切锥为射线。`,[1]);
rec(cyc,'rigidity','For each class, uniqueness up to the lifted radial flow holds within the invariance and decay assumptions of Theorem A.','固定 Kähler 类后，在定理 A 的不变性和衰减条件下模提升径向流唯一。',[1]);
const ac='schafer-cyclic-cover';
add({id:'STR02',slug:ac,type:'steady',dim:'2(d+1), d≥2',fits:'6+even',space:t`\widetilde{(\mathbb C\times D^d)/\mu_k}`,
 name:['Cylindrical steadies from cyclic Calabi–Yau covers','循环 Calabi–Yau 覆盖上的渐近圆柱稳态族'],
 authors:'J. Schäfer (existence theorem)',year:'2021',symmetry:'S¹',
 summary:[t`Atlas specialization. Let $Y^d$ be smooth Fano with $-K_Y=(k-1)L$, $k\ge3$, and choose a smooth connected branch divisor $B\in|kL|$. Take the cyclic cover $D=\{w^k=s_B\}\subset L$. Examples include the triple cover of $\mathbb P^1\times\mathbb P^1$ branched along a smooth $(3,3)$ curve, and the $(d+2)$-fold cover of $\mathbb P^d$ branched along a smooth hypersurface of degree $d+2$.`,
 t`本站特化。取光滑 Fano 流形 $Y^d$，设 $-K_Y=(k-1)L$、$k\ge3$，选光滑连通分支因子 $B\in|kL|$。令 $D=\{w^k=s_B\}\subset L$。例如沿光滑 $(3,3)$ 曲线对 $\mathbb P^1\times\mathbb P^1$ 作三重覆盖，或沿光滑 $d+2$ 次超曲面对 $\mathbb P^d$ 作 $d+2$ 重覆盖。`],
 metric:[t`Adjunction trivializes $K_D$. For $\zeta=e^{2\pi i/k}$ the deck transformation $w\mapsto\zeta^{-1}w$ acts on the volume form by $\zeta^{-1}$ as seen on the ramification divisor. Transversely to $B$ the quotient is $xy=u^k$ with $x=z^k,y=w^k,u=zw$. Successively blowing up the reduced singular loci gives the minimal $A_{k-1}$ resolution on each slice. This projective crepant construction commutes with dilation in $z$. Since $\pi_*\mathcal O_D=\bigoplus_{j=0}^{k-1}L^{-j}$, Kodaira vanishing and duality give $H^1(D,\mathbb R)=0$. Thus every Kähler class is allowed.`,
 t`伴随公式给出 $K_D$ 平凡。取 $\zeta=e^{2\pi i/k}$，沿分歧因子可见 $w\mapsto\zeta^{-1}w$ 在全纯体积形式上的作用为乘 $\zeta^{-1}$。沿 $B$ 横截的商为 $xy=u^k$，其中 $x=z^k,y=w^k,u=zw$。依次沿约化奇异集爆破，横截上即得 $A_{k-1}$ 极小消解。这一射影保典范构造与 $z$ 伸缩交换。由 $\pi_*\mathcal O_D=\bigoplus_{j=0}^{k-1}L^{-j}$、Kodaira 消没和对偶性得 $H^1(D,\mathbb R)=0$，故每个 Kähler 类均适用。`],
 formula:t`(z,w)\mapsto(\zeta z,\zeta^{-1}w),\qquad \nabla f=-2\widetilde{|z|\partial_{|z|}}`,
 related:['schafer-k3','schafer-elliptic','schafer-acyl'],keywords:'ACyl cyclic cover Calabi–Yau quartic K3 quintic ramification'},[sch]);
get(ac).end='cylinder';
const template=get('schafer-k3');
for(const k of ['infinity','scalarEnd','ricciEnd','sectionalEnd','tangent','flim','collapse','uniqueLimit']){
 const v=template.fields[k];if(v)rec(ac,k,...v);
}
get(ac).sources.push(template.sources[2]);
rec(ac,'volume',t`In the cylinder scale, $\operatorname{Vol}B_s\sim(2\pi/k)\operatorname{Vol}(D,g_{\rm RF})s$. The cyclic action on the cross section is free by rotation of its circle.`,
 t`原圆柱尺度下 $\operatorname{Vol}B_s\sim(2\pi/k)\operatorname{Vol}(D,g_{\rm RF})s$。圆方向的旋转使循环群在截面上的作用自由。`,[1]);
rec(ac,'range',t`$R(M)=(0,4]$ in the cylinder scale. The end gives $R\to0$. The trace at a fixed point gives $R+|\nabla f|^2=4$, and the strong minimum principle for $\Delta_f R=-2|\mathrm{Ric}|^2$ gives strict positivity.`,
 t`原圆柱尺度下 $R(M)=(0,4]$。末端 $R\to0$，不动点处取迹得 $R+|\nabla f|^2=4$，再用 $\Delta_f R=-2|\mathrm{Ric}|^2$ 的强极小值原理即得严格正性。`);
for(const s of [ac,'schafer-elliptic','schafer-k3','schafer-torus-cube']){
 const cube=s==='schafer-torus-cube', old=s!==ac;
 const q=t`$e_z=(i+1)v_i-i v_{i+1}$, $v_i=(k-i,i)/k$, $0\le i<k$`;
 rec(s,'ricci',t`Atlas calculation in the original cylinder scale $R+|\nabla f|^2=4$. Each complex dilation weight gives twice its value as a real Ricci eigenvalue of multiplicity two. `+(cube?t`At each resolved singularity the chart replacing $e_z$ by $v=(1,1,1)/3$ has $e_z=3v-e_2-e_3$. Thus the values at its origin are $6,-2,-2$.`:
 t`For each transverse $A_{k-1}$ singularity let $k$ be its local stabilizer order. In chart $i$, `+q+t`. At its origin the Ricci eigenvalues are $2(i+1),-2i$ and zero along the stratum.`)+
 (old?t` Divide these values by four for the scalar range normalized to $(0,1]$.`:''),
 t`本站计算采用原圆柱尺度 $R+|\nabla f|^2=4$。每个复伸缩权乘二即给出一个实 Ricci 特征值，重数为二。`+(cube?t`每处奇点消解后，取 $v=(1,1,1)/3$ 代替 $e_z$ 的光滑锥，则 $e_z=3v-e_2-e_3$。故在该坐标原点，三个复方向上的值为 $6,-2,-2$。`:
 t`在每个横截 $A_{k-1}$ 奇点处取局部稳定子阶数 $k$。由 `+q+t`，知第 $i$ 张坐标图的原点处 Ricci 特征值为 $2(i+1),-2i$，沿奇异层的切方向为零。`)+
 (old?t` 若按标量曲率值域 $(0,1]$ 归一化，以上数值均除以四。`:''));
 get(s).ric='mixed';
}
const high='cyclic-chain-expander',low='hirzebruch-jung-expander';
const sequence=t`$(u_0,h_0)=(0,p)$, $(u_1,h_1)=(1,q)$, $(u_{j+1},h_{j+1})=b_j(u_j,h_j)-(u_{j-1},h_{j-1})$`;
const rays=t`$E=\sum_{i=1}^d e_i$, $v_j=(u_j E+h_j e_{d+1})/p$`;
add({id:'EXR01',slug:high,type:'expanding',dim:'2(d+1), d≥2',fits:'6+even',space:t`X\longrightarrow\mathbb C^{d+1}/\tfrac1p(1,\ldots,1,q)`,
 name:['Cyclic quotient expanders with a chain of divisors','例外因子成链的高维循环商膨胀子'],
 authors:'Conlon–Deruelle–Sun (existence theorem)',year:'2019',symmetry:'Reeb circle',
 summary:[t`Atlas specialization of Corollary B. Use coprime $p>q>0$, with negative continued fraction of length $\ell\ge2$ as below. The quotient is smooth off the vertex. Resolving it produces $\ell$ compact exceptional divisors. The complex threefold $1/11(1,1,4)$ has two.`,
 t`本站对推论 B 的具体应用。取互素的 $p>q>0$，满足下列负连分数条件，$\ell\ge2$。商空间在顶点外光滑。消解产生 $\ell$ 个紧例外因子。例如三维复商 $1/11(1,1,4)$ 有两个。`],
 metric:[t`Use `+sequence+t`. Set `+rays+t`. Starting with the positive orthant in $\mathbb Z^{d+1}+\mathbb Z v_1$, successively star subdivide at $v_1,\ldots,v_\ell$. At step $j$ the ray is inside the cone of $v_{j-1},e_1,\ldots,e_d$ since $h_{j-1}v_j=E+h_jv_{j-1}$. The adjacent determinants $h_j u_{j+1}-h_{j+1}u_j=p$ and $h_\ell=1$ give smooth charts.`,
 t`取 `+sequence+t`，置 `+rays+t`。在格 $\mathbb Z^{d+1}+\mathbb Z v_1$ 的正正交锥内依次沿 $v_1,\ldots,v_\ell$ 作星形细分。由 $h_{j-1}v_j=E+h_jv_{j-1}$，第 $j$ 条射线在 $v_{j-1},e_1,\ldots,e_d$ 张成的锥内部。相邻行列式 $h_j u_{j+1}-h_{j+1}u_j=p$ 和 $h_\ell=1$ 保证所有坐标图光滑。`],
 formula:t`p/q=[b_1,\ldots,b_\ell]^-,\qquad b_j\ge3\ (j<\ell),\quad b_\ell\ge d+2`,
 related:[low,'kahler-canonical-expander','fik-expander'],keywords:'higher dimensional Hirzebruch Jung toric canonical resolution fan'},[cds]);
rec(high,'rigidity',t`Atlas verification of the canonical model. The map is projective by star subdivision. Across successive levels the wall relations are $v_{j-1}+v_{j+1}=b_jv_j$ with $v_{\ell+1}=E$. The canonical degrees are $b_j-2$ for $j<\ell$ and $b_\ell-d-1$ for the final wall. Within level $0\le j<\ell$, two charts omitting different $e_i$ share a wall with $E=h_jv_{j+1}-h_{j+1}v_j$. Its degree is $h_j-h_{j+1}-d\ge b_\ell-1-d>0$. These exhaust interior walls. Degrees are minus the sum of the coefficients of each relation with both outside coefficients one. Thus the canonical support function is strictly convex over the base, so $K_X$ is relatively ample. Corollary B gives uniqueness up to biholomorphism for the prescribed cone and curvature decay.`,
 t`本站对典范模型的验证。星形细分给出射影态射。相邻层间的壁关系为 $v_{j-1}+v_{j+1}=b_jv_j$，其中 $v_{\ell+1}=E$。典范次数在 $j<\ell$ 时为 $b_j-2$，末壁为 $b_\ell-d-1$。同一层 $0\le j<\ell$ 内略去不同 $e_i$ 的两张坐标图，其公共壁满足 $E=h_jv_{j+1}-h_{j+1}v_j$，次数为 $h_j-h_{j+1}-d\ge b_\ell-1-d>0$。这已枚举所有内壁。次数为将壁外两项系数取一后关系式各系数和的相反数。故典范丛的支撑函数在底锥上严格凸，$K_X$ 相对丰沛。推论 B 在给定锥和曲率衰减条件下给出模双全纯唯一性。`,[1],['Canonical degrees on all contracted curves','收缩曲线的典范次数']);
for(const s of [high,low]){
 const surf=s===low;
 const first=surf?t`$d=1$, $m=2$, `:t`$m=d+1$, `;
 const setup=surf?t` $p/q=[b_1,\ldots,b_\ell]^-$. `+sequence+'. '+rays+'. ':' ';
 const pair=t`$(u_{j+1}-h_{j+1},h_j-u_j,0^{[d-1]})$, $0\le j<\ell$`;
 rec(s,'ricci',t`Atlas calculation for the power cone $r=|z|^c$, $c>0$, `+first+t`$\omega_0=\tfrac i2\partial\bar\partial r^2$.`+setup+t`For each scalar dilation weight $w$, the real eigenvalue at the chart origin is $(w/c-1)/2$ twice. Indeed $\nabla f$ lifts $-r\partial_r/2$ after normalizing $\lambda=-1/2$. Expand $(1,\ldots,1)$ in each basis of rays. On charts containing $v_j,v_{j+1}$ the weights are `+pair+t`. The last chart has $(p,(1-u_\ell)^{[d]})$. The first chart has mixed Ricci signs for $0<c<p$.`,
 t`本站计算限于幂锥 $r=|z|^c$，$c>0$，`+first+t`$\omega_0=\tfrac i2\partial\bar\partial r^2$。`+setup+t`每个标量伸缩权 $w$ 在坐标原点给出实特征值 $(w/c-1)/2$，重数为二。归一到 $\lambda=-1/2$ 后 $\nabla f$ 提升 $-r\partial_r/2$。将 $(1,\ldots,1)$ 在各射线基下展开。含 $v_j,v_{j+1}$ 的坐标图给出 `+pair+t`，末图给出 $(p,(1-u_\ell)^{[d]})$。当 $0<c<p$ 时首图原点的 Ricci 谱即正负兼有。`,[1],['Ricci eigenvalues at the toric fixed points','环面不动点处的 Ricci 特征值']);
 const example=surf?t`$8/3=[3,3]^-$, $c=5/2$, $R=(2/5,-2/5,2/5)$`:t`$d=2$, $11/4=[3,4]^-$, $c=2$, $R=(1,-1/2,1/2)$`;
 rec(s,'scalar',t`At these points $R=\sum w/c-m$. For example, `+example+t` in chart order, listing one chart per level. These values prove a sign change without locating global extrema.`,
 t`这些点处 $R=\sum w/c-m$。例如 `+example+t`，按层依次各列一张图。它们是不动点处的取值，足以证明变号，尚未确定全局极值。`);
 rec(s,'volume',t`The power cone has $\operatorname{AVR}=c^m/p$. Its link metric is $c^2\eta^2+c g_{\rm FS}$ on the quotient of the Hopf sphere, with Fubini–Study holomorphic sectional curvature four. Each contracted invariant curve $C$ has area $4\pi K_X\cdot C$ by the soliton equation.`,
 t`幂锥的渐近体积比为 $c^m/p$。锥截面为 Hopf 球面的商，度量为 $c^2\eta^2+c g_{\rm FS}$，其中 Fubini–Study 全纯截面曲率取四。对每条收缩的不变曲线 $C$ 积分孤立子方程，得面积 $4\pi K_X\cdot C$。`);
 rec(s,'scalarEnd',t`For the power cone $r^2 R\to 4m(m-1)(1/c-1)$. The radial and Reeb directions have zero limiting rescaled Ricci curvature. Each horizontal direction contributes $2m(1/c-1)$ by the Hopf submersion formula. At $c=1$ the flat cone and the metric remainder in Corollary B give $|\mathrm{Rm}|=O(r^{-6})$.`,
 t`幂锥下 $r^2 R\to4m(m-1)(1/c-1)$。乘以 $r^2$ 后，径向与 Reeb 方向的 Ricci 曲率趋零，由 Hopf 黎曼下沉公式，每个水平方向贡献 $2m(1/c-1)$。$c=1$ 时锥平坦，由推论 B 的度量余项得 $|\mathrm{Rm}|=O(r^{-6})$。`,[1]);
 if(!surf)rec(s,'cone',t`For each prescribed Kähler cone on this quotient the complete expander has that unique spatial tangent cone, with $|\nabla^k\mathrm{Rm}|=O(r^{-2-k})$. The power cones form a subfamily.`,t`对商空间上每个给定的 Kähler 锥，存在以该锥为唯一空间切锥的完备膨胀子，且 $|\nabla^k\mathrm{Rm}|=O(r^{-2-k})$。幂锥是其中一个子族。`,[1]);
}
// The quotient connection gives the curvature bound even when C is not totally geodesic.
const obstruction=(s,en,zh,rational=true)=>{
 const f=get(s), b=t`$B=K(U,V)+K(U,JV)$`,ineq=t`$\min B\le 2\pi\deg Q/(\operatorname{rk} Q\cdot\operatorname{Area} C)<0$`;
 rec(s,'bisectional',t`Atlas calculation. `+en+t` For a unit real tangent $U$ to $C$ and a unit horizontal lift $V$ of a quotient direction in $Q$, put `+b+t`. The Chern curvature of the quotient $T^{1,0}X|_C\to Q$ equals the compressed ambient curvature plus a nonnegative squared second fundamental form. Taking the trace and integrating gives `+ineq+'.',
 t`本站推导。`+zh+t` 取曲线 $C$ 上单位实切向量 $U$，令 $V$ 为商丛 $Q$ 中单位方向的正交提升，置 `+b+t`。商映射 $T^{1,0}X|_C\to Q$ 诱导的 Chern 曲率等于环境曲率在正交补上的限制加上非负的第二基本形式平方项。取迹积分得 `+ineq+'。',[],['A negative orthogonal bisectional curvature','正交双截曲率的负值估计']);
 rec(s,'pic',t`The frame $(U,JU,V,-JV)$ has isotropic curvature $4B$ by the Kähler identities. A negative value rules out even weak PIC, PIC1 and PIC2.`,t`由 Kähler 恒等式，标架 $(U,JU,V,-JV)$ 的迷向曲率为 $4B$。其负值排除了弱 PIC、弱 PIC1 和弱 PIC2。`);
 Object.assign(f.signs??={},{pic:'fails',pic1:'fails',pic2:'fails'});
 if(rational){
  f.signs.sectional=f.signs.operator='mixed';
  rec(s,'sectional',t`A negative orthogonal bisectional curvature gives a negative section. Along the embedded rational curve the Gauss equation gives $K(U,JU)\ge K_C$ by minimality. Hence $\sup K\ge4\pi/\operatorname{Area} C$ by Gauss–Bonnet. The curvature operator also has both signs.`,
  t`正交双截曲率为负给出负的截面。嵌入的有理曲线极小，由 Gauss 方程 $K(U,JU)\ge K_C$，再由 Gauss–Bonnet 得 $\sup K\ge4\pi/\operatorname{Area} C$。曲率算子也正负兼有。`);
 }
};
for(const s of [cyc,ac,'steady-cyclic-toric','steady-du-val-de','schafer-elliptic','schafer-k3','schafer-torus-cube','steady-conifold','schafer-cotangent','dw-steady-bundle','cifarelli-steady-two','cifarelli-steady-three']){
 const tor=[cyc,'steady-cyclic-toric'].includes(s);
 const how=tor?['Take the compact invariant curve of an interior wall.','取内壁对应的紧不变曲线。']:
 s==='schafer-torus-cube'?['Take a line in an exceptional plane.','取例外射影平面内的一条直线。']:
 ['steady-conifold','schafer-cotangent'].includes(s)?
 ['Take a line on the zero section.','取零截面中的一条射影直线。']:
 ['Take a rational component of an exceptional fibre.','取例外纤维中的一个有理分支。'];
 const general=['dw-steady-bundle','cifarelli-steady-two','cifarelli-steady-three'].includes(s);
 if(general){
  obstruction(s,t`The base is Fano. Choose a smooth complete intersection curve $C$ there (the base itself in dimension one). The quotient onto a negative line summand $Q$ of the normal bundle has negative degree on $C$.`,t`底为 Fano 流形。取底内的光滑完全交曲线 $C$，一维时直接取底。零截面法丛的任一负线丛直和项给出商丛 $Q$，在 $C$ 上次数为负。`,false);
  get(s).signs.sectional=get(s).signs.operator='mixed';
  rec(s,'sectional','Both signs occur. A negative orthogonal bisectional curvature gives a negative plane, and positive scalar curvature supplies a positive one.','截面曲率正负兼有。负正交双截曲率给出负截面，正标量曲率保证存在正截面。');
 }else obstruction(s,how[0]+t` For this $C\simeq\mathbb P^1$, adjunction gives $\deg Q=-2$ for $Q=N_{C/X}$ since $K_X\cdot C=0$.`,how[1]+t` 对该 $C\simeq\mathbb P^1$，取 $Q=N_{C/X}$，由 $K_X\cdot C=0$ 和伴随公式得 $\deg Q=-2$。`);
}
for(const s of [high,low]){
 obstruction(s,t`For an invariant exceptional curve $C\simeq\mathbb P^1$ use $Q=N_{C/X}$, $D=K_X\cdot C>0$. Then $\deg Q=-D-2$, $\operatorname{Area} C=4\pi D$ and $\min B\le -(D+2)/(2dD)$.`,
 t`对例外不变曲线 $C\simeq\mathbb P^1$ 取 $Q=N_{C/X}$，记 $D=K_X\cdot C>0$。则 $\deg Q=-D-2$，$\operatorname{Area} C=4\pi D$，故 $\min B\le -(D+2)/(2dD)$。`);
}
obstruction('expander-curve-line',t`On the zero section $C=\Sigma_g$ take $Q=L$. Its degree is $-a$, so $\min B\le-a/[2(2g-2+a)]$.`,t`取零截面 $C=\Sigma_g$，令 $Q=L$，次数为 $-a$，故 $\min B\le-a/[2(2g-2+a)]$。`,false);
obstruction('projective-sum-expander',t`On a line $C$ in the zero section take $Q=\mathcal O(-a)|_C$. Then $\operatorname{Area} C=4\pi(ak-d-1)$ and $\min B\le-a/[2(ak-d-1)]$.`,t`取零截面中的直线 $C$ 和 $Q=\mathcal O(-a)|_C$，则 $\operatorname{Area} C=4\pi(ak-d-1)$，$\min B\le-a/[2(ak-d-1)]$。`);
obstruction('negative-sum-expander',t`For positive-dimensional base $D$, $L^*$ is ample. Take a smooth complete intersection curve $C$ in $D$ (or $D$ itself for a curve). Projection to a normal summand gives $Q=L|_C$ of negative degree.`,t`当底 $D$ 为正维时，$L^*$ 丰沛。取 $D$ 内光滑完全交曲线 $C$，一维时取 $D$ 本身。向法丛的直和项投影得到负次数的 $Q=L|_C$。`,false);
})();
