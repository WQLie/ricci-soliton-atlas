/* Calabi profiles on a Hopf orbit. In a curvature operator, eigenspaces on
   Lambda^2 are real. The dimension m here is the complex dimension. */
(()=>{
const t=String.raw;
const eq=s=>[s,s];
const add=window.AtlasODE.add;
const profile=t`$g=dx^2/Y+4Y\eta^2+4xg_H$, $f=\alpha x+\mathrm{const}$, $Y'+(\ell/x-\alpha)Y=m-2\lambda x$.`;
const abc=t`$A=-Y''/2$, $B=-(Y/x)'/2$, $C=(x-Y)/x^2$.`;
const ric=t`$\rho_0=A+\ell B=\lambda-\alpha Y'/2$, $\rho_H=B+mC/2=\lambda-\alpha Y/(2x)$, $R=2\rho_0+2\ell\rho_H$.`;
const mat=t`$M=\begin{pmatrix}A&\sqrt\ell B\\\sqrt\ell B&mC/2\end{pmatrix}$`;
const op=t`$0^{[m\ell]},\,B^{[2\ell]},\,(C/2)^{[\ell^2-1]},\,L_-,L_+$`;
const norms=t`$|\mathrm{Rm}|^2=4(\mathrm{tr}(M^2)+2\ell B^2+(\ell^2-1)C^2/4)$.`;
const K=t`$K=Au^2+3Buv+\frac{B}{2}(1-u^2-h^2)+\frac{C}{4}(h^2+3v^2)$.`;
function common(put,par,short,rb,ob,kb,ext){
 put('odeSystem',
 t`Write $\ell=m-1$ and use the Hopf splitting of the unit sphere, horizontal holomorphic curvature $4$. Primes are in $x$ and $dx/ds=\sqrt Y$. ${profile} The two holomorphic sectionals and the mixed bisectional curvature are given by ${abc} Here $B/2$ is a real mixed sectional curvature. ${par[0]}`,
 t`置 $\ell=m-1$，取单位球的 Hopf 分解，水平底度量的全纯截面曲率为 $4$。撇号对 $x$ 求导，$dx/ds=\sqrt Y$。${profile} 径向全纯截面曲率、混合双截曲率与水平全纯截面曲率依次为 ${abc} 实混合截面曲率是 $B/2$。${par[1]}`,[],short);
 put('odeRicci',t`The radial complex line has real multiplicity $2$, the horizontal space $2\ell$. ${ric} These contractions also follow from the radial and horizontal Hessian eigenvalues. The trace in this equation is the real trace.`,
 t`径向复直线与水平空间的实重数分别为 $2,2\ell$。${ric} 亦可由势函数 Hessian 的两个特征值交叉核对。此处取实迹。`,[],rb);
 put('odeOperator',
 t`The spectrum on real two-forms is ${op}. The brackets denote multiplicities. Here $L_-\le L_+$ are the eigenvalues of ${mat}. Split off the anti-invariant forms, the mixed real $(1,1)$ forms, and the primitive horizontal forms. Pairing the radial Kähler form with the unit horizontal Kähler form gives the final block. The dimensions sum to $m(2m-1)$ and $2\mathrm{tr}\,\mathcal R=R$. ${norms}`,
 t`实二形式上的谱为 ${op}，方括号标重数。$L_-\le L_+$ 为 ${mat} 的特征值。先分出反不变、混合实 $(1,1)$ 与水平本原二形式，最后在径向及单位化水平 Kähler 形式张成的空间得到矩阵块。总维数为 $m(2m-1)$，$2\mathrm{tr}\,\mathcal R=R$。${norms}`,[],ob);
 put('odePlanes',t`For an oriented unit plane let $u,v$ be its signed Kähler areas in the radial and horizontal factors, and $h$ its projected horizontal area. Projection gives $|v|\le h\le1-|u|$ (equality $|v|=h$ in complex dimension two). Contracting the Kähler tensor, including its cross terms, gives ${K} ${ext[0]}`,
 t`取定向单位平面，$u,v$ 为径向与水平 Kähler 形式在平面上的带符号取值，$h$ 为水平投影面积。投影满足 $|v|\le h\le1-|u|$（复二维时 $|v|=h$）。保留混合项收缩 Kähler 张量得 ${K} ${ext[1]}`,[],kb);
}
const lower=[
 t`When $B<0$ and $AC>B^2$ with $A,C>0$, subtract $B/2$. The term $(C/4-B/2)(h^2-v^2)$ is nonnegative. The remaining binary form has determinant $AC-B^2-B(A+C+2B)/2>0$. For the upper bound take $|v|=h$ and $uv\le0$, then maximize the convex form in $(|u|,h)$ on the triangle. Both endpoints are attained. Thus $B/2\le K\le\max(A,C)$.`,
 t`若 $B<0$，$A,C>0$ 且 $AC>B^2$，从 $K$ 减去 $B/2$，分出非负项 $(C/4-B/2)(h^2-v^2)$，剩下二次型的行列式为 $AC-B^2-B(A+C+2B)/2>0$。求上界时置 $|v|=h,uv\le0$，余下关于 $(|u|,h)$ 的凸二次式在三角形顶点取最大值。故逐点有 $B/2\le K\le\max(A,C)$，两端皆能达到。`];

add('fik fik-p2-1 fik-p2-2 fik-higher',(put,ref,slug)=>{
 const four=slug==='fik';
 const src=ref('Feldman, Ilmanen & Knopf · Rotationally symmetric shrinking and expanding gradient Kähler–Ricci solitons','https://doi.org/10.4310/jdg/1090511686');
 const refs=[src];
 if(four)refs.push(ref('Naff & Ozuch · Appendix A, Proposition 93, curvature components (preprint)','https://arxiv.org/pdf/2509.05470#page=104'));
 put('odeSource','Feldman, Ilmanen and Knopf construct the shrinking line bundles and determine the profile.'+(four?' Naff and Ozuch give the individual curvature components in an adapted frame.':''),
 'Feldman、Ilmanen 与 Knopf 给出线丛收缩子构造及径向方程。'+(four?'Naff 与 Ozuch 在预印本中给出了适配标架下的具体曲率分量。':''),refs,four?eq('Feldman–Ilmanen–Knopf · Naff–Ozuch'):eq('Feldman–Ilmanen–Knopf'));
 const params=four?t`$m=2,k=1,x=r^2,Y=xF,p=1/\sqrt2$.`:t`$x=\phi/2,\ Y=F/2,\ p=1/(2\mu)$.`;
 const poly=t`$a=m-k,\ x\ge a,\ \lambda=1/2,\ \alpha=1/p,\ 0<p<1$. $y=p/x,\ \delta=1-p,\ S(y)=\sum_{j=0}^m\frac{m!}{(m-j)!}y^j$. $Y=x(1-\delta S(y))$, $\delta S(p/a)=1$.`;
 const rge=t`$\rho_0\in[(1-k/p)/2,0)$, $\rho_H\in(0,1/2]$, $R\in(0,m-k/p]$.`;
 const kg=four?t`$K(M)=[-1/4,1]$`:t`$K(M)=[-k/(4a),\max\{A(a),1/a\}]$`;
 common(put,eq(params+' '+poly),eq(t`$\mathcal O(-k),\ 1\le k<m,\ x\ge m-k$`),
 eq(t`$\rho_0<0<\rho_H,\quad 0<R\le m-k/p$`),eq(t`$B<0<L_-\le L_+,\quad\dim\ker\mathcal R=m(m-1)$`),eq(kg),lower);
 const bolt=t`$A(a)=(1+\ell k/a-k/p)/2,\ B(a)=-k/(2a),\ C(a)=1/a$.`;
 const more=four?t` $d=1-1/\sqrt2,\ b=\sqrt2-1$. $A=d/x^3$, $B=-b/(2x^2)-d/x^3$, $C=d/x+b/x^2+d/x^3$. $L_\pm(1)=(1+d\pm\sqrt{(1-d)^2+1})/2$.`:'';
 const vals=t`$B\in[-k/(2a),0)$, $C/2\in(0,1/(2a)]$, $L_\pm\in(0,L_\pm(a)]$.`;
 put('odeRange',t`${rge} ${vals} The $C/2$ block is absent for $m=2$. ${bolt} Both signs occur among the sectional curvatures at every point.${more}`,t`${rge} ${vals} $m=2$ 时无 $C/2$ 块。${bolt} 每点均有正、负实截面曲率。${more}`,[],eq(four?t`$\rho_0\in[-(\sqrt2-1)/2,0),\quad B\in[-1/2,0)$`:t`$B\in[-k/(2a),0),\quad L_\pm\in(0,L_\pm(a)]$`));
 const gram=t`$M=\frac{m\delta}{2x}\int_0^\infty e^{-u}(1+yu)^{m-2}vv^T\,du$, $v=(\sqrt\ell\,yu,-1-yu)^T$.`;
 put('odeProof',t`The polynomial satisfies the ODE and removes its growing homogeneous solution. Since $S=\int_0^\infty e^{-u}(1+yu)^mdu$, we get ${gram} Differentiating in $1/x$ removes the outside $1/x$ and replaces $e^{-u}$ by $ue^{-u}$, by integration by parts. Both matrices are positive definite by the span of $v$. Thus $AC>2\ell B^2/m\ge B^2$, and both eigenvalues decrease in $x$. In the $y^j$ terms of $C$, the multipliers for $A,B,\rho_0,\rho_H,R$ are respectively $j(j-1)/2,-j/2,j(j-m)/2,(m-j)/2,(m-j)(m-1-j)$. This proves all stated monotonicities.`,
 t`将多项式代回方程，恰好去掉增长的齐次解。由 $S=\int_0^\infty e^{-u}(1+yu)^mdu$ 得 ${gram} 对 $1/x$ 求导，分部积分后外部 $1/x$ 消去，权变为 $ue^{-u}$。因 $v$ 张成二维空间，两矩阵均正定。故 $AC>2\ell B^2/m\ge B^2$，两个特征值随 $x$ 严格下降。在 $C$ 的各个 $y^j$ 项中，$A,B,\rho_0,\rho_H,R$ 的对应乘数依次为 $j(j-1)/2,-j/2,j(j-m)/2,(m-j)/2,(m-j)(m-1-j)$，从而得到上述各量的单调性。`,[],['Positive moment matrix and coefficient signs','正定矩阵积分与系数符号']);
 put('odeTip',t`Here $s$ is distance from the zero section. From $Y(a)=0,\ Y'(a)=k$, every smooth profile $Q$ satisfies $Q(x(s))=Q(a)+kQ'(a)s^2/4+O(s^4)$. Use the finite polynomial above for its derivatives.`,
 t`取 $s$ 为到零截面的距离。由 $Y(a)=0,\ Y'(a)=k$，任一光滑剖面量 $Q$ 有 $Q(x(s))=Q(a)+kQ'(a)s^2/4+O(s^4)$。导数由上述有限多项式直接给出。`,[],eq(t`$x=a+ks^2/4+O(s^4)$`));
 const end=t`$A\sim\delta m\ell p^2/x^3$, $B\sim-\delta mp/(2x^2)$, $C\sim\delta/x$, $L_+\sim m\delta/(2x)$, $L_-\sim m\ell\delta p^2/(2x^3)$. $\rho_0\sim-\ell\delta mp/(2x^2)$, $\rho_H\sim m\delta/(2x)$, $R\sim m\ell\delta/x$.`;
 put('odeEnd',t`${end} Each leading term has relative error $O(x^{-1})$. Use $L_-=\det M/L_+$ to keep the cancelling terms. Integration of $ds=dx/\sqrt Y$ gives $x\sim ps^2/4$.`,t`${end} 每个首项的相对余项为 $O(x^{-1})$。由 $L_-=\det M/L_+$ 保留相消后的首项。积分 $ds=dx/\sqrt Y$ 得 $x\sim ps^2/4$。`,[],eq(t`$L_+=O(x^{-1}),\ B=O(x^{-2}),\ L_-=O(x^{-3})$`));
});
add('cao-steady cao-kahler-expander',(put,ref,slug,r)=>{
 const steady=slug==='cao-steady';
 const paper=steady?ref('H.-D. Cao · Existence of gradient Kähler–Ricci solitons · Theorem 1 and Section 2','https://arxiv.org/pdf/1203.4794#page=2'):ref('Chodosh & Fong · Rotational symmetry of conical Kähler–Ricci solitons · introduction after Theorem 1.2','https://arxiv.org/pdf/1304.0277#page=2');
 if(steady)put('odeSource','Cao constructs the radial steady solution on complex Euclidean space and proves strict positivity of real sectional curvature.','曹怀东构造复欧氏空间上的径向稳态解，并证明实截面曲率严格正。',[paper],['Cao · steady ODE and positive sectional curvature','曹怀东 · 稳态方程与正截面曲率']);
 else put('odeSource','Cao’s positive bisectional curvature expanders have conical ends. The cone determines the member of the rotational family.','曹怀东的正双截曲率膨胀子具有锥形末端，渐近锥确定旋转对称族中的成员。',[paper],['Cao expanders · conical end and bisectional curvature','Cao 膨胀子 · 锥形末端与双截曲率']);
 const par=steady?t`$x=\varphi/4,\ Y=(d\varphi/dt)/4,\ L=4,\ p=0,\ \lambda=0$.`:t`$x=u'/2,\ Y=dx/dt,\ t=\log|z|^2,\ 0<p<1,\ L=1/p,\ \lambda=-1/2$.`;
 const param=par+t` $\alpha=-L,\ T=Lx,\ D=L(1-p)$. $Y/x=p+(1-p)m\int_0^1(1-z)^\ell e^{-Tz}dz$.`;
 common(put,eq(param),eq(steady?t`$T=\varphi,\quad D=4$`:t`$T=x/p,\quad D=1/p-1$`),
 eq(t`$0<\rho_0,\rho_H\le D/2,\quad 0<R\le mD$`),eq(t`$\mathcal R\ge0,\quad\dim\ker\mathcal R=m(m-1)$`),eq(t`$K(M)=(0,D/(m+1)]$`),[
 t`A real simple unit form has nonzero invariant projection, so positivity on $(1,1)$ forms gives $K>0$. For an upper bound replace $uv$ by $|uv|$, then replace $A,B,C$ by their tip values. This gives $K\le C(0)(1+3(|u|+|v|)^2)/4\le C(0)$. A complex line at the origin realizes equality.`,
 t`实单位简单二形式的不变投影非零，故实 $(1,1)$ 形式上的正性给出 $K>0$。求上界时将 $uv$ 换为 $|uv|$，再将 $A,B,C$ 换为原点值，得到 $K\le C(0)(1+3(|u|+|v|)^2)/4\le C(0)$。原点的复直线取等号。`]);
 const ranges=t`$L_+\in(0,D/2]$, $L_-, B, C/2\in(0,D/(2(m+1))]$. $\rho_0,\rho_H\in(0,D/2]$, $R\in(0,mD]$.`;
 put('odeRange',ranges+' All listed nonconstant eigenvalues decrease strictly from the tip. Ignore blocks of multiplicity zero. The zero block is constant.',ranges+' 上述非常值特征值均从原点严格下降，忽略重数为零的块。零特征块恒定。',[],eq(steady?t`$R(M)=(0,4m]$`:t`$R(M)=(0,m(1/p-1)]$`));
 const gram=t`$M=\frac{mD}{2}\int_0^1 (1-z)^{m-2}e^{-Tz}vv^Tdz$, $v=(\sqrt\ell z,1-z)^T$.`;
 put('odeProof',t`Integrate the ODE with factor $x^\ell e^{Lx}$. Substitution and integration by parts give ${gram} The vectors span the plane, so $M$ and $-dM/dT$ are positive definite. Each entry decreases strictly. This proves the endpoint bounds and positivity on the invariant forms. The operator implies weak PIC2. Strict PIC fails on a Kähler four-frame.`,
 t`取积分因子 $x^\ell e^{Lx}$ 解方程，代入并分部积分得 ${gram} 向量张成平面，故 $M$ 与 $-dM/dT$ 均正定，各矩阵元也严格下降。由此得到端点界及不变二形式上的正性。曲率算子非负蕴含弱 PIC2，取 Kähler 四标架排除严格 PIC。`,[],['A positive matrix integral','正定矩阵积分']);
 const tip=t`$x=s^2/4+O(s^4)$, $C_0=D/(m+1)$, $(A,2B,C)=C_0[(1,1,1)-\frac{T}{m+2}(3,2,1)+O(T^2)]$.`;
 put('odeTip',tip+t` Expand $e^{-Tz}$ uniformly and use $\int_0^1z^i(1-z)^jdz=i!j!/(i+j+1)!$.`,tip+t` 将 $e^{-Tz}$ 一致展开，使用 $\int_0^1z^i(1-z)^jdz=i!j!/(i+j+1)!$ 即得。`,[],eq(t`$A(0)=2B(0)=C(0)=D/(m+1)$`));
 const end=t`$A\sim Dm\ell/T^3$, $B\sim Dm/(2T^2)$, $C\sim D/T$, $L_+\sim Dm/(2T)$, $L_-\sim Dm\ell/(2T^3)$. $\rho_0\sim Dm\ell/(2T^2)$, $\rho_H\sim Dm/(2T)$, $R\sim Dm\ell/T$.`;
 const rule=t`$\int_0^1 z^j e^{-Tz}dz=\frac{j!}{T^{j+1}}(1-e^{-T}\sum_{i=0}^j T^i/i!)$.`;
 put('odeEnd',end+t` Relative errors are $O(1/T)$. To recover higher orders expand the polynomial factors and apply ${rule} For the small eigenvalue use the determinant divided by $L_+$.`,end+t` 相对余项为 $O(1/T)$。将多项式因子展开，逐项代入 ${rule} 即可继续计算高阶，小特征值用行列式除以 $L_+$ 求得。`,[],eq(t`$R\sim Dm(m-1)/T$`));
 r.signs.sectional='positive';r.signs.operator='nonnegative';r.signs.pic=r.signs.pic1=r.signs.pic2='weak';
 if(!steady){r.fields.range=['Atlas derivation. $R(M)=(0,m(1/p-1)]$','本站推导。$R(M)=(0,m(1/p-1)]$',[]];r.signs.precision='exact'}
});

add('koiso-cao',(put,ref)=>{
 const refs=[ref('Torres Orozco · Koiso–Cao soliton','https://arxiv.org/pdf/1610.03891'),ref('Yang & Zheng · Cao–Koiso curvature calculation, pp. 20–21','https://arxiv.org/pdf/1611.06571#page=21')];
 put('odeSource','Torres Orozco studies the profile and scalar curvature. Yang and Zheng compute the curvature components and show that holomorphic sectional curvature fails to be strictly positive. We use soliton constant one half.','Torres Orozco 研究径向方程和标量曲率，Yang 与 Zheng 给出曲率分量并指出全纯截面曲率并非严格正。下文换算到孤立子常数为二分之一的实度量。',refs,eq('Torres Orozco · Yang–Zheng'));
 const par=t`$x=2+x_{\rm mom}+y_{\rm mom}\in[1,3]$, $\lambda=1/2,\ \alpha=c\approx0.52761952$. $Y=x^{-1}e^{cx}\int_1^x t(2-t)e^{-ct}dt$, $Y(3)=0$.`;
 common(put,eq(par),eq(t`$Y'+(1/x-c)Y=2-x$`),eq(t`$\rho_0,\rho_H>0,\quad 2-c\le R\le 2+c$`),eq(t`$0^{[2]},B^{[2]},L_-,L_+$`),eq(t`$K(M)=[-1/4,1]$`),[
 lower[0]+t` For $B\ge0$, $A,C\ge 2B$ and $A=(1-cY')/2-B\le(1+c)/2$. The operator is nonnegative. Use $|uv|$ and replace $B$ by $\max(A,C)/2$ to obtain $K\le\max(A,C)$. The global endpoints occur at $x=1$.`,
 lower[1]+t` 若 $B\ge0$，则 $A,C\ge2B$ 且 $A=(1-cY')/2-B\le(1+c)/2$。算子非负，取 $|uv|$ 后将 $B$ 换成 $\max(A,C)/2$ 即得 $K\le\max(A,C)$。全局两端都在 $x=1$ 取到。`]);
 const vals=t`$B(x_*)=0,\ C_*=C(x_*)$, $x_*\approx1.72829571,\ C_*\approx0.43412637$. $\rho_0\in[(1-c)/2,(1+c)/2]$, $\rho_H\in[C_*,1/2]$, $R\in[2-c,2+c]$. $B\in[-1/2,1/6]$, $C\in[1/3,1]$, $L_-\in[L_-(3),C_*]$, $L_+\in[C_*,L_+(1)]$.`;
 put('odeRange',vals+' The operator has two negative eigenvalues before the crossing and none afterwards. At the crossing its kernel has dimension four.',vals+' 在交点之前算子有两个负特征值，之后没有。交点处核为四维。',[],eq(t`$L_-(3)>0,\quad B\in[-1/2,1/6]$`));
 const rel=t`$z=cx,\ A=C+zB,\ xB'=A-2B,\ xC'=2B-C$. $w=B/C,\ xw'=1+(z-1)w-2w^2$.`;
 const branches=t`$a_\pm=(z\pm\sqrt{z^2+4})/2,\ P_\pm=C+a_\pm B$, $xP_\pm'/C=(a_\pm-1)[1+w(a_\pm-1+\frac{a_\pm(a_\pm+1)}{1+a_\pm^2})]$.`;
 put('odeProof',t`The integral at $3$ changes sign between $c=0.52$ and $0.53$ and the weighted mean of $t$ strictly decreases in $c$. At $Y/x=1$ its derivative would be $c-1<0$, so $C>0$. ${rel} The right side is positive at both endpoints $w=\pm1/2$ and concave in between. Thus $w$ increases from $-1/2$ to $1/2$. Consequently $B$ increases, $C$ decreases and $B(2)>0$ by the ODE. When $w<0$ we have $x<2$, hence $1+zw-w^2>0$ and $AC>B^2$. For $w\ge0$ this holds directly. Now $Y''=-2A<0$, $\rho_H'=cB$, $R'=2c\rho_0$. To sort the eigenvalues use ${branches} The bracket is positive since $-1<a_-<0$, and $a_+<5/3$ when $w<0$. Thus $P_+$ increases and $P_-$ decreases. They exchange order at $x_*$. The endpoint matrices give the ranges. Decimals are approximations.`,
 t`上端积分在 $c=0.52$ 与 $0.53$ 间变号，权 $te^{-ct}$ 下 $t$ 的均值随 $c$ 严格下降。若 $Y/x=1$ 则该比值导数为 $c-1<0$，故 $C>0$。${rel} 右端关于 $w$ 为凹函数，在 $w=\pm1/2$ 均为正，故解从 $-1/2$ 严格增到 $1/2$。于是 $B$ 递增，$C$ 递减，且由方程得 $B(2)>0$。若 $w<0$，则 $x<2$，故 $1+zw-w^2>0$ 即 $AC>B^2$。若 $w\ge0$，该式显然成立。于是 $Y''=-2A<0$，$\rho_H'=cB$，$R'=2c\rho_0$。为排序两特征值，令 ${branches} 由 $-1<a_-<0$ 及 $w<0$ 时 $a_+<5/3$ 可知方括号恒正。故 $P_+$ 增，$P_-$ 减，在 $x_*$ 互换次序，结合端点矩阵即得值域。小数仅作近似。`,[],['Two eigenvalue branches exchange order','两条特征值分支在区间内部相交']);
 const tip=t`$(A,B,C)|_1=(1-c/2,-1/2,1)$, $(A,B,C)|_3=(1/3+c/2,1/6,1/3)$. $Q=Q(b)+(2-b)Q'(b)s^2/4+O(s^4),\ b=1,3$.`;
 put('odeTip',tip+' Here s denotes distance from the corresponding divisor. Apply this to each smooth branch using the differential identities above. The manifold is compact.',tip+' 这里 s 为到相应除子的距离。各光滑分支的导数由上述恒等式给出。流形紧致，没有无穷远端。',[],eq(t`$x=b+(2-b)s^2/4+O(s^4)$`));
});

const planes=[
 t`Exact pointwise bounds follow by optimizing this quadratic. Take $u\ge0$ by orientation. For fixed $u,v$, take $h=|v|$ or, when $m\ge3$, also $h=1-u$. Optimize each quadratic on the two triangles $0\le\pm v\le1-u$ using vertices, edge and interior stationary points. These data are realizable. The two projection angles $\beta,\gamma$ have $\cos(\beta-\gamma)=u+h$ and $\cos(\beta+\gamma)=u-h$. Choose horizontal Kähler angle with cosine $v/h$ when $h>0$.`,
 t`逐点精确界可由二次式求得。调整定向使 $u\ge0$。固定 $u,v$ 时只需取 $h=|v|$，若 $m\ge3$ 再取 $h=1-u$。在三角形 $0\le\pm v\le1-u$ 上比较顶点、边上及内部驻点即可。这些参数都能实现，两个投影角满足 $\cos(\beta-\gamma)=u+h$、$\cos(\beta+\gamma)=u-h$，若 $h>0$ 令水平 Kähler 角的余弦为 $v/h$。`];
const start=t`$F=Y/x,\ Y=x^{-\ell}e^{\alpha x}\int_a^x (m-2\lambda t)t^\ell e^{-\alpha t}dt$.`;
const bolt=t`$x=a+ks^2/4+O(s^4)$, $A(a)=\lambda+k(\ell/a-\alpha)/2,\ B(a)=-k/(2a),\ C(a)=1/a$. $Q(x(s))=Q(a)+kQ'(a)s^2/4+O(s^4)$.`;
const tip=(put,v='')=>put('odeTip',bolt+' Apply this to smooth branches.'+v,bolt+' 该展开适用于各光滑分支。'+v,[],eq(t`$Y(a)=0,\ Y'(a)=k,\ B(a)<0<C(a)$`));
add('fik-expander',(put,ref,slug,r)=>{
 put('odeSource','Feldman, Ilmanen and Knopf construct the expanding family and determine its asymptotic cone. We use the cone exponent p of this entry.','Feldman、Ilmanen 和 Knopf 给出膨胀族的构造及渐近锥。下文沿用本条目的锥指数 p。',[1],eq('Feldman–Ilmanen–Knopf · Theorem 1.4'));
 const par=t`$k>m,\ a=k-m,\ x=u'/2\ge a,\ \lambda=-1/2,\ p>0,\ \alpha=-1/p$. ${start}`;
 common(put,eq(par),eq(t`$xF'=m+x-(m+x/p)F$`),eq(t`$\rho_0=(Y'/p-1)/2,\quad\rho_H=(F/p-1)/2$`),eq(t`$B(a)<0,\quad C(a)>0$`),['Both signs at the zero section','零截面处正负兼有'],planes);
 const sign=t`$r_a=k/p-m$.`;
 const range=[t`Let ${sign} For $p\le1$, $R\in(0,r_a]$. For $p\ge k$, $R\in[r_a,0)$. For $1<p<k$ let $x_0$ be the unique radius with $Y'=p$. The lower endpoint is $R(x_0)<0$, attained. The upper endpoint is $\max(r_a,0)$ and is attained exactly when $r_a\ge0$.`,
 t`记 ${sign} 当 $p\le1$ 时，$R\in(0,r_a]$。当 $p\ge k$ 时，$R\in[r_a,0)$。当 $1<p<k$ 时，令 $x_0$ 为使 $Y'=p$ 的唯一半径。下端点 $R(x_0)<0$ 可取到；上端点为 $\max(r_a,0)$，当且仅当 $r_a\ge0$ 时取到。`];
 put('odeRange',...range,[],eq(t`$R(a)=k/p-m,\quad R(\infty)=0$`));
 r.fields.range=['Atlas derivation. '+range[0],'本站推导。'+range[1],[]];r.signs.precision='exact';
 const ode=t`$G=F-p,\ Z=Y'-p,\ xG'=m(1-p)-(m+x/p)G$, $Z'+(\ell/x+1/p)Z=\ell G/x$, $R'=-Z/p^2$.`;
 put('odeProof',t`${ode} Thus $G$ starts negative. For $p<1$ it crosses zero once, and $Z>0$ at the crossing since $Z=G+xG'$. An integrating factor then gives $Z>0$ throughout. For $p\ge1$, $G<0$ and the weighted $Z$ strictly decreases from the sign of $k-p$. Its eventual sign follows from the end formula. These two signs are precisely those of $\rho_H,\rho_0$. The scalar ranges follow by integration.`,
 t`${ode} 起初 $G<0$。当 $p<1$ 时它恰好过零一次，且交点处 $Z=G+xG'>0$。用积分因子可知 $Z$ 全程为正。当 $p\ge1$ 时 $G<0$，乘积分因子后的 $Z$ 严格递减，初值符号由 $k-p$ 给出，末端符号由展开确定。$G,Z$ 的符号分别给出 $\rho_H,\rho_0$ 的符号，积分即得标量值域。`,[],['Ricci signs and scalar turning point','Ricci 符号与标量曲率转折点']);
 tip(put);
 const end=t`$d=1-p\ne0$, $F=p+mpd/x-m\ell p^2d/x^2+O(x^{-3})$. $A\sim m\ell p^2d/x^3$, $B\sim mpd/(2x^2)$, $C\sim d/x$. $\rho_0\sim m\ell pd/(2x^2)$, $\rho_H\sim md/(2x)$, $R\sim m\ell d/x$.`;
 const flat=t`$p=1,\ Q=e^{a-x}(a/x)^m$. $F=1-Q$, $C=Q/x,\ B=-(x+m)C/2,\ A=(x^2+2\ell x+m\ell)C/2$. $\rho_0=(x+\ell)Q/2$, $\rho_H=-Q/2$, $R=xQ$.`;
 put('odeEnd',end+' These are obtained by repeated integration by parts of the polynomial times an exponential, leaving only an exponentially small homogeneous term after the finite expansion. The flat cone needs the separate exact formula '+flat,end+' 对多项式乘指数逐次分部积分，有限展开后仅剩指数小的齐次项。平锥情形须单列，精确公式为 '+flat,[],eq(t`$p\ne1:\ R\sim m\ell(1-p)/x,\quad p=1:\ R=xQ$`));
});

add('koiso-cao-projective cao-steady-canonical',(put,ref,slug,r)=>{
 const compact=slug==='koiso-cao-projective';
 const refs=compact?[1]:[ref('Cao · Existence of gradient Kähler–Ricci solitons · Theorem 2','https://arxiv.org/pdf/1203.4794#page=2'),2];
 put('odeSource',compact?'Dancer and Wang give the compact construction and the integral fixing the potential.':'Cao constructs the canonical bundle solution. Dancer and Wang give the general bundle ansatz. We fix the zero-section scalar curvature to one.',
 compact?'Dancer 与 Wang 给出紧致构造及确定势函数参数的积分。':'Cao 构造典范丛解，Dancer 与 Wang 给出一般丛构造。这里将零截面处标量曲率归一为一。',refs,eq(compact?'Dancer–Wang':'Cao · Dancer–Wang'));
 const par=compact?t`$x=m+kt,\ a=m-k\le x\le b=m+k,\ \alpha=c/k,\ \lambda=1/2$.`:t`$k=m,\ a>0,\ x\ge a,\ \lambda=0,\ \alpha=-1/m$.`;
 common(put,eq(par+' '+start),eq(par),eq(compact?t`$(1-c)/2\le\rho_0\le(1+c)/2$`:t`$\rho_0>0,\quad\rho_H\ge0,\quad0<R\le1$`),eq(t`$A,C>0,\quad B(a)<0$`),['Both signs at the lower divisor','下端除子处正负兼有'],planes);
 const base=t`$F'(u)=0,\quad B<0\ (x<u),\quad B>0\ (x>u)$.`;
 const vals=compact?t`$\rho_H\in[(1-\alpha F(u))/2,1/2]$. $R\in[R(v),m+c]$.`:t`$\rho_0\in(0,1/2],\quad\rho_H\in[0,F(u)/(2m)],\quad R\in(0,1]$.`;
 const range=compact?[t`${base} ${vals} If $c\le1$, take $v=a$ and $R(v)=m-c$. Otherwise $v$ is the unique interior root of $Y'=1/\alpha$. The radial Ricci eigenvalue increases strictly from $(1-c)/2$ to $(1+c)/2$.`,
 t`${base} ${vals} 若 $c\le1$ 则取 $v=a$ 且 $R(v)=m-c$，否则 $v$ 为 $Y'=1/\alpha$ 的唯一内点解。径向 Ricci 特征值从 $(1-c)/2$ 严格增至 $(1+c)/2$。`]:
 [base+' '+vals+' Only the horizontal eigenvalue vanishes on the zero section.',base+' '+vals+' 在零截面上仅水平特征值为零。'];
 put('odeRange',...range,[],eq(compact?t`$R\in[R(v),m+c]$`:t`$\rho_H\in[0,F(u)/(2m)]$`));
 const param=compact?[t`$\ell/b<\alpha<1$. At the first trial exponent the weight $x^\ell e^{-\alpha x}$ increases. At the second, $\int_a^b(m-x)x^\ell e^{-x}dx=[x^me^{-x}]_a^b>0$ since $\log(b/a)>2k/m$. The weighted mean decreases strictly in the exponent. Thus $Y''<0$ at both ends by $Y'(a)=k,\ Y'(b)=-k$.`,
 t`$\ell/b<\alpha<1$。取左端试值时权 $x^\ell e^{-\alpha x}$ 递增，取右端试值时因 $\log(b/a)>2k/m$ 有 $\int_a^b(m-x)x^\ell e^{-x}dx=[x^me^{-x}]_a^b>0$。加权均值对指数严格递减。由 $Y'(a)=k,\ Y'(b)=-k$ 得两端 $Y''<0$。`]:
 [t`$Y''<0$ initially and eventually by the formulas at the two ends. Also $Y'$ tends to zero.`,t`由两端公式知 $Y''$ 在起点及充分远处为负，且 $Y'$ 趋零。`];
 const key=t`$xF'=m-2\lambda x-(m-\alpha x)F$.`;
 put('odeProof',param[0]+t` ${key} At $F=1$ the derivative would be negative, so $F<1$. Every stationary point has $Y''=xF''=\alpha F-2\lambda<0$. Hence there is a unique maximum at $u$. At any zero of $Y''$ one has $Y'''=2\ell F'/x$, positive before $u$ and negative after it. This excludes zeros on either side since $Y''$ is negative at $u$ and both ends. Thus $Y'$ decreases strictly. Apply $R'=2\alpha\rho_0$ to obtain the extrema.`,
 param[1]+t` ${key} 若 $F=1$ 则导数为负，故 $F<1$。每个驻点均有 $Y''=xF''=\alpha F-2\lambda<0$，所以极大点 $u$ 唯一。凡 $Y''=0$ 处都有 $Y'''=2\ell F'/x$，在 $u$ 前为正，之后为负。因 $Y''$ 在两端和 $u$ 处均负，两侧都不能有零点。于是 $Y'$ 严格递减。再用 $R'=2\alpha\rho_0$ 即得极值。`,[],['Strict concavity of the radial profile','径向剖面严格凹']);
 tip(put,compact?t` $x=b-ks^2/4+O(s^4),\ Y'(b)=-k,\ B(b)=k/(2b),\ C(b)=1/b,\ A(b)=\lambda-k(\ell/b-\alpha)/2$.`:'');
 if(compact){r.fields.range=['Atlas derivation. '+range[0],'本站推导。'+range[1],[]];r.signs.precision='exact';r.ric='other'}
 else{
  const end=t`$Y=m^2-m^3\ell/x+O(x^{-2})$, $A\sim m^3\ell/x^3$, $B\sim m^2/(2x^2)$, $C\sim1/x$, $\rho_0\sim m^2\ell/(2x^2)$, $\rho_H\sim m/(2x)$, $R\sim m\ell/x$, $x\sim ms$.`;
  put('odeEnd',end+' Repeated integration by parts gives a finite sum in reciprocal powers plus an exponentially small term, so the derivatives have the indicated expansions.',end+' 逐次分部积分得到有限负幂和与指数小的余项，可据此求各导数的展开。',[],eq(t`$R\sim (m-1)/s$`));
  r.ric='nonnegative';r.signs.operator=r.signs.sectional='mixed';
  r.signs.pic=r.signs.pic1=r.signs.pic2='fails';
  r.fields.pic=['Atlas derivation. At the zero section the radial and a horizontal complex line give negative orthogonal bisectional curvature $B(a)=-m/(2a)$. The associated real four-frame violates weak PIC.','本站推导。零截面处径向与水平复直线的正交双截曲率 $B(a)=-m/(2a)<0$，相应实四标架违反弱 PIC。',[]];
 }
});

add('calabi-canonical',(put,ref)=>{
 const n=ref('J. O. Lye · A detailed look at the Calabi–Eguchi–Hanson spaces','https://arxiv.org/pdf/2201.07295');
 put('odeSource',t`This entire calculation is restricted to the Fubini–Study base $D=\mathbb{CP}^{m-1}$. Lye gives the explicit Calabi–Eguchi–Hanson metric and curvature tensor. General Kähler–Einstein bases can have additional curvature components.`,t`以下整组公式仅适用于 $D=\mathbb{CP}^{m-1}$ 及其 Fubini–Study 度量。Lye 已给出 Calabi–Eguchi–Hanson 度量及曲率张量的显式公式。一般 Kähler–Einstein 底流形还会产生其他曲率分量。`,[n],['Projective base only · J. O. Lye','仅限射影空间底 · J. O. Lye']);
 const par=t`$\alpha=\lambda=0,\ k=m,\ x\ge a>0,\ Y=x-a^m/x^\ell,\ q=a^m/x^{m+1}$. $A=m\ell q/2,\ B=-mq/2,\ C=q$.`;
 common(put,eq(par),eq(t`$Y'+\ell Y/x=m$`),eq(t`$\mathrm{Ric}=0,\qquad R=0$`),eq(t`$L_-=0,\quad L_+=m^2q/2$`),eq(t`$K(M)=[-m/(4a),m\ell/(2a)]$`),[
 t`At a point $B/2\le K\le A$. Indeed $A\ge C$ and $AC\ge B^2$. After subtracting $B/2$ and setting $h=|v|$ for the minimum, the remaining form has positive diagonal and determinant $AC-B^2-B(A+C+2B)/2\ge0$. For the maximum set $|v|=h$ and take opposite signs. The convex form takes its maximum at a vertex of $|u|+h\le1$.`,
 t`逐点有 $B/2\le K\le A$。因 $A\ge C$ 且 $AC\ge B^2$，求下界时减去 $B/2$ 并置 $h=|v|$，剩余二次型对角元为正且行列式为 $AC-B^2-B(A+C+2B)/2\ge0$。求上界时令 $|v|=h$ 并取异号，凸二次式在 $|u|+h\le1$ 的三角形顶点取最大值。`]);
 const range=t`$q\in(0,1/a]$, $B\in[-m/(2a),0)$, $L_+\in(0,m^2/(2a)]$, $C/2\in(0,1/(2a)]$ $(m>2)$. $\dim\ker\mathcal R=m\ell+1$.`;
 put('odeRange',range,range,[],eq(t`$0<q\le1/a$`));
 put('odeProof',t`Multiplication by $x^\ell$ and $Y(a)=0$ give the unique profile above. Both Ricci contractions vanish. Also $\det M=0$, $\mathrm{tr}\,M=m^2q/2$. For $m=2$ one recovers the three nonzero eigenvalues $-q,-q,2q$.`,t`乘 $x^\ell$ 并使用 $Y(a)=0$ 得上述唯一剖面。两个 Ricci 收缩均为零，且 $\det M=0$，$\mathrm{tr}\,M=m^2q/2$。当 $m=2$ 时得到三个非零特征值 $-q,-q,2q$。`,[],eq(t`$\det M=0$`));
 tip(put);
 const end=t`$s=2\sqrt{x}+s_0+O(x^{1/2-m})$, $q=4^{m+1}a^m(s-s_0)^{-2m-2}(1+O(s^{-2m}))$.`;
 put('odeEnd',end+' Every nonzero curvature eigenvalue is a constant multiple of this function.',end+' 所有非零曲率特征值均为该函数的常数倍。',[],eq(t`$|\mathrm{Rm}|=O(s^{-2m-2})$`));
});

/* Global optimization on the real Grassmannian. Profile conventions as above. */
add('fik-expander koiso-cao-projective cao-steady-canonical',(put,ref,slug,r)=>{
 const exp=slug==='fik-expander',kc=slug==='koiso-cao-projective';
 const f=r.fields,brief=AtlasBriefs[slug]??={};
 function row(k,en,zh,v){f[k]=[en,zh,[]];brief[k]=Array.isArray(v)?v:eq(v)}
 const init=t`$A_0=\lambda+k(\ell/a-\alpha)/2,\ C_0=1/a,\ D_0=k/(2a)$`;
 const opRange=t`$\min\operatorname{spec}\mathcal R=-D_0,\quad\max\operatorname{spec}\mathcal R=L_+(a)$`;
 const km=kc?t`$\left[-\frac{k}{4a},\max\{A_0,C_0\}\right]$`:t`$\left[-\frac{k}{4a},A_0\right]$`;
 const lo=t`$K_-=\min\left\{-D_0/2,\frac{A_0 C_0-4D_0^2}{A_0+C_0+4D_0}\right\}$`;
 const hi=t`$K_+=\max(A_0,C_0)$`,high=t`$K_+=(D_0^2-A_0 C_0)/(2D_0-A_0-C_0)$`,test=t`$D_0>\max(A_0,C_0)$`;
 const bounds=exp?['The full sectional interval is $[K_-,K_+]$. '+lo+'. Use '+high+' if '+test+', and '+hi+' otherwise. For $p\\le1$ this simplifies to '+km+'.',
 '截面曲率值域为 $[K_-,K_+]$。'+lo+'。若 '+test+' 则 '+high+'，否则 '+hi+'。当 $p\\le1$ 时简化为 '+km+'。']:
 ['The full sectional interval is '+km+'.','截面曲率值域为 '+km+'。'];
 if(exp){
  const expRic=t`$\rho_H=(F/p-1)/2,\quad \rho_0=(Y'/p-1)/2,\quad h=(k/p-1)/2$`;
  const expSpan=t`$\min\rho=-1/2,\quad\sup\rho=\max(0,h)$`;
  const ex=t`$(m,k,p)=(2,4,8),\ (A_0,C_0,D_0)=(3/4,1/2,1),\quad K\in[-29/42,5/6]$`;
  row('ricci','Atlas calculation. '+expRic+'. '+expSpan+t`. The lower endpoint occurs on the horizontal space at the zero section. The upper one is attained exactly for $p\le k$, in the normal space there. Ricci is negative definite for $p>k$, nonpositive with a normal kernel on the zero section for $p=k$, and takes both signs for $p<k$.`,
  '本站推导。'+expRic+'。'+expSpan+t`。下端由零截面的水平空间取到。上端当且仅当 $p\le k$ 时由该处法向取到。若 $p>k$ 则 Ricci 负定，$p=k$ 时非正且仅在零截面有法向核，$p<k$ 时正负兼有。`,expSpan);
  put('odeRicciSigns',expRic+t`. For $p\le1$, $A>0$ by the block estimate, hence $Y'$ decreases from $k$ to $p$. For $p>1$, $A(a)>0$ and the tail is negative. Every zero of $A$ has $\dot A=2\ell B<0$. Thus the unique minimum of $\rho_0$ occurs at this zero, followed by strict increase to zero. Its supremum is $\max(0,h)$.`+
   '\n\n'+t`For $p\ge1$ the horizontal range is $[-1/2,0)$. For $p<1$ the maximum occurs at the unique zero of $B$, where $F=Y'<k$. In all cases positivity of $Y'$ follows at a hypothetical first zero from $Y''=1+\ell Y/x^2>0$.`,
   expRic+t`。当 $p\le1$，由矩阵块估计有 $A>0$，故 $Y'$ 从 $k$ 严格递减到 $p$。当 $p>1$，$A(a)>0$ 而末端为负。每个零点均有 $\dot A=2\ell B<0$。故 $\rho_0$ 在该唯一零点达到最小值，此后严格递增至零。其上确界为 $\max(0,h)$。`+
   '\n\n'+t`当 $p\ge1$，水平特征值的值域为 $[-1/2,0)$。当 $p<1$，其最大值在 $B$ 的唯一零点取得，此处 $F=Y'<k$。全部情形都有 $Y'>0$，否则在首个零点 $Y''=1+\ell Y/x^2>0$，矛盾。`,[],['Radial minimum and horizontal maximum','径向最小值与水平最大值']);
  bounds[0]+=' For example, '+ex+'. The minimum is below the mixed value $-1/2$ and the maximum exceeds both coordinate holomorphic curvatures.';
  bounds[1]+=' 例如 '+ex+'。最小值低于混合平面的 $-1/2$，最大值超过两个坐标方向的全纯截面曲率。';
 }else if(kc){
  const span=t`$\bigcup_x\operatorname{spec}\mathrm{Ric}^\sharp=[(1-c)/2,(1+c)/2],\quad c=k\alpha$`;
  row('ricci','Atlas calculation. '+span+t`. The normal eigenvalue $(1-\alpha Y')/2$ sweeps this interval by strict concavity. The horizontal branch lies in $(0,1/2]$. The estimate on $\alpha$ below proves strict positivity for $k=1$ and mixed sign for every $k\ge2$.`,
  '本站推导。'+span+t`。由严格凹性知法向特征值 $(1-\alpha Y')/2$ 取遍此区间。水平特征值在 $(0,1/2]$ 内。下方对 $\alpha$ 的估计表明 $k=1$ 时严格正定，$k\ge2$ 时正负兼有。`,span);
 }else{
  row('ricci',t`Atlas calculation. With $R(a)=1$, $\rho_0=Y'/(2m)$ decreases strictly from $1/2$ to zero. The horizontal eigenvalue $F/(2m)$ vanishes precisely on the zero section and is maximized at the unique zero of $B$.`,t`本站推导。取 $R(a)=1$，则 $\rho_0=Y'/(2m)$ 自 $1/2$ 严格递减至零。水平特征值 $F/(2m)$ 只在零截面为零，在 $B$ 的唯一零点取最大值。`,t`$0\le\mathrm{Ric}\le g/2$`);
 }
 const name=exp?['Both extrema occur on the zero section','两端都在零截面取到']:eq(km);
 const setup=kc?t`$a=m-k,\ b=m+k$`:exp?t`$a=k-m$`:t`$k=m$`;
 row('sectional','Atlas calculation. '+setup+', '+init+'. '+bounds[0]+' Both endpoints occur at $x=a$.','本站推导。'+setup+'，'+init+'。'+bounds[1]+' 两端均在 $x=a$ 取到。',name);
 row('operator',opRange+'. Both endpoints occur on the zero section. No interval assertion is made for the spectrum.',opRange+'。两端均在零截面达到。这里不断言谱填满区间。',t`$-k/(2a)\leq\mathcal R\leq L_+(a)$`);
 const ob=t`$B(a)=-k/(2a)$`;
 row('bisectional','The normal and horizontal complex lines at $x=a$ have orthogonal bisectional curvature '+ob+'.','在 $x=a$ 处，法向与水平复直线的正交双截曲率为 '+ob+'。',ob);
 row('pic',t`With $U$ normal and $V$ horizontal unit vectors at $x=a$, the frame $(U,JU,V,-JV)$ has isotropic curvature $4B(a)=-2k/a$. This excludes weak PIC, PIC1 and PIC2.`,t`在 $x=a$ 取单位法向量 $U$ 和单位水平向量 $V$。标架 $(U,JU,V,-JV)$ 的迷向曲率为 $4B(a)=-2k/a$，排除弱 PIC、PIC1 和 PIC2。`,t`$4B(a)=-2k/a<0$`);
 Object.assign(r.signs,{sectional:'mixed',operator:'mixed',pic:'fails',pic1:'fails',pic2:'fails'});
 const sys=t`$\dot Q=x\,dQ/dx,\ z=-\alpha x,\ D=-B,\ \delta=A-2B,\ \gamma=C-2B$`;
 const ds=t`$\dot A=-(\ell+z)A+2\ell B,\quad \dot B=\delta,\quad\dot C=-\gamma$`;
 const dep=t`$A=m C/2+(m-2+z)D,\quad\delta=m\gamma/2+zD$`;
 const barrier=t`$|B|\le D_0,\quad A\le A_0,\quad C\le C_0$`;
 put('odeBounds',init+'. '+bounds[0]+' '+opRange+'. Both kinds of extrema are attained at $x=a$. Connectedness of the real Grassmann bundle gives the entire sectional interval.',
 init+'。'+bounds[1]+' '+opRange+'。两类极值均在 $x=a$ 达到。实 Grassmann 丛连通，故截面曲率取遍两端之间的值。',[],name);
 let deriv,comparison;
 if(kc){
  const weights=t`$\ell/m<\alpha<\ell\log(b/a)/(2k)<m\ell/(ab)$`;
  deriv=[t`Pair the weights at $m\pm t$. The number $\ell\log((m+t)/(m-t))/(2t)$ increases strictly from $\ell/m$ by its power series. The moment condition therefore gives `+weights+t`, with the last estimate by the geometric series. Thus $A(b)<A(a)$. At any interior critical point $\ddot A=-3zA>0$ as $A>0$ by concavity of $Y$. Also $\dot B>0$ for $B\le0$, and once $B>0$ we have $\dot\delta=-(m+1+z)\delta-2zB$, preserving $\delta>0$. Hence $B$ increases to $k/(2b)$ and $A_0\ge2B$ throughout. Finally $0<C\le1/a$.`,
  t`将 $m\pm t$ 的权配对。由幂级数，$\ell\log((m+t)/(m-t))/(2t)$ 从 $\ell/m$ 严格递增，故由矩条件得 `+weights+t`，末个不等式用等比级数。于是 $A(b)<A(a)$。由 $Y$ 严格凹知 $A>0$，在 $A$ 的内驻点必有 $\ddot A=-3zA>0$。在 $B\le0$ 时 $\dot B>0$，而 $B>0$ 后 $\dot\delta=-(m+1+z)\delta-2zB$ 保持 $\delta>0$。故 $B$ 递增至 $k/(2b)$，全程有 $A_0\ge 2B$。又 $0<C\le1/a$。`];
  comparison=[t`Since $\alpha<1$ and $F<1$, $2D/C=m-x(1-\alpha F)/(1-F)<m+z$ for $D>0$. Also $c=k\alpha>1$ exactly for $k\ge2$ by the lower bound on $\alpha$.`,
  t`由 $\alpha<1$ 及 $F<1$，当 $D>0$ 时 $2D/C=m-x(1-\alpha F)/(1-F)<m+z$。另由 $\alpha$ 的下界可知 $c=k\alpha>1$ 当且仅当 $k\ge2$。`];
 }else{
  const mono=t`$\dot\delta=-(m+1+z)\delta+2zD$`;
  const phase=exp?[t`For $p\ge1$ the equation for $F$ gives $F<p$ and $F'>0$ (at a stationary point $xF''=1-F/p>0$). For $p<1$ one has $F<1$ and one maximum. Indeed $F$ crosses $p$ once, after which all stationary points are strict maxima, and the tail decreases.`,
  t`当 $p\ge1$，$F$ 方程给出 $F<p$ 且 $F'>0$，因为驻点处 $xF''=1-F/p>0$。当 $p<1$，有 $F<1$，且恰有一个最大点。事实上 $F$ 恰穿过 $p$ 一次，其后各驻点均为严格极大点，尾部递减。`]:['The unique maximum of $F$ is proved in the scalar calculation.','标量曲率计算证明 $F$ 有唯一极大点。'];
  deriv=[phase[0]+' While $D>0$, '+mono+t` keeps $\delta>0$, so $D$ decreases and $A$ decreases whenever positive. If $B$ becomes positive, then $Y'>0$ gives $2B<F/x<1/a$. On this branch $A_0\ge1/a$, so $\dot A<0$ at $A=A_0$. In every case $C\le1/a$.`,
   phase[1]+' 当 $D>0$，'+mono+t` 保持 $\delta>0$，所以 $D$ 递减，且 $A$ 在正值段递减。若 $B$ 变正，则由 $Y'>0$ 得 $2B<F/x<1/a$。此分支 $A_0\ge1/a$，故在 $A=A_0$ 时 $\dot A<0$。总有 $C\le1/a$。`];
  const comp=exp?t`$2D/C=m+x(1-F/p)/(1-F)\le m+z$`:t`$2D/C=m-xF/[m(1-F)]<m+z$`;
  comparison=[(exp?'For $p\\le1$ and ':'For ')+'$D>0$, $C>0$ and '+comp+'.',(exp?'在 $p\\le1$ 情形，':'')+'当 $D>0$，有 $C>0$ 且 '+comp+'。'];
 }
 put('odeBarrier','Write '+sys+'. Differentiate the profile and subtract the two Ricci formulas to obtain '+ds+' and '+dep+'.\n\n'+deriv[0]+t` Comparing the diagonal entries and absolute off-diagonal sizes with their initial values gives $L_+\le L_+(a)$ by the Rayleigh quotient. This dominates $B,C/2$ since $L_+(a)\ge\sqrt\ell D_0$ and $m C_0/2\ge C_0$.`,
 '记 '+sys+'。微分剖面方程并将两个 Ricci 公式相减得 '+ds+' 及 '+dep+'。\n\n'+deriv[1]+t` 对称矩阵块的对角元按上界比较，非对角元取绝对值比较，Rayleigh 商给出 $L_+\le L_+(a)$。又 $L_+(a)\ge\sqrt\ell D_0$ 且 $m C_0/2\ge C_0$，故此界也控制 $B,C/2$。`,[],eq(barrier));

 const ratio=t`$t=D/C,\quad A/C\ge m/2+2t^2-2t\ge (2\ell/m)t^2$`;
 const pin=t`$w=B/C,\quad\dot w=m/2+(1-m-z)w-2w^2$`;
 const root=t`$q>0,\quad q-\ell/q=m-2+z$`;
 const crit=t`$\dot w/w=-1-1/q<-z/(q+\ell/q)$`;
 const restrict=exp?['Here take $p\\le1$. ','本段限于 $p\\le1$。']:['',''];
 put('odeSigns',restrict[0]+comparison[0]+' For $D>0$ we have '+ratio+t`. The second difference is $2(t-m/2)^2/m$, and both inequalities cannot be equalities at once. Thus $M$ is positive definite. For $B>0$ put `+pin+'. With '+root+t` the smaller eigenvalue is $mC/2-qB$. At a first contact with $w=m/(2q)$ one would have `+crit+t`, strictly below the logarithmic derivative of the barrier. This is impossible since $w$ starts at zero. For $B=0$ use the identity for $A$.`+
  '\n\n'+t`Exactly $2\ell$ eigenvalues are negative where $B<0$. For $B>0$ all sections are positive, since the kernel consists only of anti-invariant forms, none of which is simple and nonzero. When $B=0$ mixed sections vanish.`,
  restrict[1]+comparison[1]+'在 $D>0$ 处有 '+ratio+t`。第二步差为 $2(t-m/2)^2/m$，两步不能同时取等号，故 $M$ 正定。若 $B>0$，令 `+pin+'。取 '+root+t`，较小特征值为 $mC/2-qB$。若首次触及 $w=m/(2q)$，则 `+crit+t`，小于屏障的对数导数。因 $w$ 从零出发，这是不可能的。在 $B=0$ 处用 $A$ 的恒等式。`+
  '\n\n'+t`因此 $B<0$ 时恰有 $2\ell$ 个负特征值。$B>0$ 时核仅由反不变形式组成，其中没有非零简单二形式，故实截面曲率全正。$B=0$ 时混合截面曲率为零。`,[],exp?['Operator signs for $p\\le1$','$p\\le1$ 的算子符号']:['Operator signs on both sides of $B=0$','$B=0$ 两侧的算子符号']);
 const quad=t`$J(u)=A_0u^2+2D_0u(1-u)+C_0(1-u)^2$`;
 const hpoly=t`$H(u)=Au^2-4Du(1-u)+C(1-u)^2$`;
 put('odeAttain',t`Orient so $u\ge0$. For radial and horizontal unit vectors $U,V$, the pair $\sqrt{u}\,U+\sqrt{1-u}\,V,\ \sqrt{u}\,JU\pm\sqrt{1-u}\,JV$ realizes $h=1-u,\ v=\pm h$. If $B<0$, $1-u^2-h^2\ge2uh$ gives $K\le A_0u^2+2D_0uh+C_0h^2$. Maximize `+quad+t` on $[0,1]$. The maximum is realized at $a$ by $v=-h=u-1$. To minimize when $C\ge0$ take $h=|v|$, then $v=h$. For $C<0$ take $v=h$ directly. The result is $-D/2$ plus a homogeneous quadratic in $u,h$, so the minimum is the lesser of $-D/2$ and the minimum of `+hpoly+t`. At $a$ these alternatives correspond to a mixed plane and a complex line with radial weight $u=(C_0+2D_0)/(A_0+C_0+4D_0)$.`+
  '\n\n'+restrict[0]+t`For $B<0$, $AC>B^2$ yields $H\ge-D/2$ by the determinant $(A+D/2)(C+D/2)-9D^2/4>0$. It also gives $\max J=\max(A_0,C_0)$. Where $B\ge0$, the operator is nonnegative. Using $2B\le A_0$ gives $K\le\max(A_0,C_0)(1+3(u+h)^2)/4$.`,
  t`定向使 $u\ge0$。取径向与水平单位向量 $U,V$，则正交单位向量对 $\sqrt{u}\,U+\sqrt{1-u}\,V,\ \sqrt{u}\,JU\pm\sqrt{1-u}\,JV$ 实现 $h=1-u,\ v=\pm h$。当 $B<0$，由 $1-u^2-h^2\ge2uh$ 得 $K\le A_0u^2+2D_0uh+C_0h^2$。在 $[0,1]$ 上最大化 `+quad+t`，于 $a$ 取 $v=-h=u-1$ 即实现上界。求最小值时，若 $C\ge0$ 先取 $h=|v|$ 再取 $v=h$，若 $C<0$ 直接取 $v=h$。结果是 $-D/2$ 加上 $u,h$ 的齐次二次式，故最小值为 $-D/2$ 与 `+hpoly+t` 最小值两者中较小者。在 $a$ 处分别对应混合平面和径向权 $u=(C_0+2D_0)/(A_0+C_0+4D_0)$ 的复直线。`+
  '\n\n'+restrict[1]+t`当 $B<0$，$AC>B^2$ 给出行列式 $(A+D/2)(C+D/2)-9D^2/4>0$，故 $H\ge-D/2$，也有 $\max J=\max(A_0,C_0)$。若 $B\ge0$，算子非负，且由 $2B\le A_0$ 得 $K\le\max(A_0,C_0)(1+3(u+h)^2)/4$。`,[],['Mixed planes and tilted complex lines','混合平面与倾斜复直线']);
 if(!exp)return;
 const derivH=t`$\dot H=\delta u[3-(m+2)u]-zAu^2\ge\delta u[3-(m+2+z)u]>0$`;
 const limit=t`$u^{-1}=1+m/2+zD/\gamma\ge1+m/2+z/3$`;
 put('odeExtrema',t`For $p>1$ we have $D,\delta>0$. Write $H=-2D+\delta u^2+\gamma(1-u)^2$. If $\gamma\le0$ its minimum is $C$ and $\dot C\ge0$. If $\gamma>0$ the minimizing $u=\gamma/(\delta+\gamma)$ satisfies `+limit+t` because $2D=mC+1-F/p>mC$ implies $\gamma\le3D$. Differentiate the minimum using $\dot\gamma=-\gamma-2\delta$ and the equation for $\delta$ to get `+derivH+t`. Thus the minimum cannot fall below its initial value. The other candidate $-D/2$ also increases. This proves the sharp lower bound for every wide cone.`,
  t`当 $p>1$，有 $D,\delta>0$。写成 $H=-2D+\delta u^2+\gamma(1-u)^2$。若 $\gamma\le0$，则最小值为 $C$，且 $\dot C\ge0$。若 $\gamma>0$，最小点 $u=\gamma/(\delta+\gamma)$ 满足 `+limit+t`，因为 $2D=mC+1-F/p>mC$ 推出 $\gamma\le3D$。利用 $\dot\gamma=-\gamma-2\delta$ 和 $\delta$ 的方程对最小值求导得 `+derivH+t`。故最小值不低于初值，另一候选 $-D/2$ 也递增。这就给出每个宽锥的精确下界。`,[],['Why the minimum stays on the zero section for $p>1$','为何 $p>1$ 时最小值仍在零截面']);
 const eig=t`$0<e=\ell/q<1,\quad L_-=mC/2-eD,\quad L_+=mC/2+qD$`;
 const dd=t`$\dot t/t=1/e-1>z/(q+e)$`;
 const qq=t`$\dot t/t=-1-1/q<-z/(q+e)$`;
 put('odeThreshold',t`Suppose $p>1$. With `+root+' we have '+eig+t`. Hence $L_-\ge mC/2-D=\rho_H\ge-1/2>-D_0$ and $C/2\ge L_-/m$ when $C<0$. The eigenvalue $B$ attains $-D_0$. The function $C$ changes from positive to negative exactly once since $F$ increases to $p$.`+
 '\n\n'+t`On $C>0$, $L_-$ crosses once from positive to negative if $ke(a)<m$, and is negative in the interior otherwise. At equality it vanishes at $a$. Indeed $t=D/C$ tends to infinity, and at $t=m/(2e)$ one has `+dd+t`, above the logarithmic derivative of the threshold (use $z=(1-e)(q+1)$). On $C<0$, $L_+$ crosses once from positive to negative. At $t=D/(-C)=m/(2q)$ one has `+qq+t`. The final sign follows from $\det M\sim m^2\ell p^2(1-p)^2/(4x^4)$ and negative trace. Thus all real sections are strictly negative sufficiently far out.`,
 t`设 $p>1$。取 `+root+'，则 '+eig+t`。故 $L_-\ge mC/2-D=\rho_H\ge-1/2>-D_0$，且 $C<0$ 时 $C/2\ge L_-/m$。特征值 $B$ 达到 $-D_0$。由于 $F$ 递增至 $p$，$C$ 恰从正变负一次。`+
 '\n\n'+t`在 $C>0$ 段，若 $ke(a)<m$ 则 $L_-$ 恰由正变负一次，否则内部为负，等号时在 $a$ 为零。事实上 $t=D/C$ 趋向无穷，且在 $t=m/(2e)$ 处有 `+dd+t`，大于阈值的对数导数，这里用 $z=(1-e)(q+1)$。在 $C<0$ 段，$L_+$ 恰由正变负一次。在 $t=D/(-C)=m/(2q)$ 处有 `+qq+t`。末端由 $\det M\sim m^2\ell p^2(1-p)^2/(4x^4)$ 及迹为负定号，故充分远处实截面曲率全负。`,[],['Wide cones and the two eigenvalue crossings','宽锥的两个特征值与过零条件']);
});

})();
