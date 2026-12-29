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
 t`Exact pointwise bounds follow by optimizing this quadratic. Take $u\ge0$ by orientation. For fixed $u,v$, take $h=|v|$ or, when $m\ge3$, also $h=1-u$. Optimize each quadratic on the two triangles $0\le\pm v\le1-u$ using vertices, edge and interior stationary points. These data are realizable. The two projection angles $\beta,\gamma$ have $\cos(\beta-\gamma)=u+h$ and $\cos(\beta+\gamma)=u-h$. Choose horizontal Kähler angle with cosine $v/h$ when $h>0$. We leave parameter-dependent extrema over $x$ in this form.`,
 t`逐点精确界可由二次式求得。调整定向使 $u\ge0$。固定 $u,v$ 时只需取 $h=|v|$，若 $m\ge3$ 再取 $h=1-u$。在三角形 $0\le\pm v\le1-u$ 上比较顶点、边上及内部驻点即可。这些参数都能实现，两个投影角满足 $\cos(\beta-\gamma)=u+h$、$\cos(\beta+\gamma)=u-h$，若 $h>0$ 令水平 Kähler 角的余弦为 $v/h$。依赖参数的全局极值仍需对 $x$ 优化。`];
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
 put('odeProof',t`${ode} Thus $G$ starts negative. For $p<1$ it crosses zero once, and $Z>0$ at the crossing since $Z=G+xG'$. An integrating factor then gives $Z>0$ throughout. For $p\ge1$, $G<0$ and the weighted $Z$ strictly decreases from the sign of $k-p$. Its eventual sign follows from the end formula. These two signs are precisely those of $\rho_H,\rho_0$. The scalar ranges follow by integration. At all radii the remaining operator signs can be tested by $B,C$ and the trace and determinant of $M$.`,
 t`${ode} 起初 $G<0$。当 $p<1$ 时它恰好过零一次，且交点处 $Z=G+xG'>0$。用积分因子可知 $Z$ 全程为正。当 $p\ge1$ 时 $G<0$，乘积分因子后的 $Z$ 严格递减，初值符号由 $k-p$ 给出，末端符号由展开确定。$G,Z$ 的符号分别给出 $\rho_H,\rho_0$ 的符号，积分即得标量值域。算子各块的符号可逐点由 $B,C$ 及矩阵 $M$ 的迹和行列式判定。`,[],['Ricci signs and scalar turning point','Ricci 符号与标量曲率转折点']);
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
})();
