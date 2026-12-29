// The letters n and s always refer to the rotating factor, including on a product.
window.AtlasODE.add('bryant steady-bryant-product bryant-expander bryant-wide-expander',(put,ref,slug)=>{
 'use strict';
 const t=String.raw,product=slug==='steady-bryant-product',steady=product||slug==='bryant',wide=slug==='bryant-wide-expander';
 const refs=[];
 if(steady){
  refs.push(ref('S. Angenent, M. Caputo & D. Knopf · Minimally invasive surgery for Ricci flow singularities · Appendix C, (C.6) and Lemma 18, pp. 37–39','https://people.math.wisc.edu/~angenent/preprints/ack-d.pdf#page=37'));
  put('odeSource',
   t`Angenent, Caputo and Knopf give the steady radial system, positive sectional curvatures and the first three terms at both ends of the squared orbit speed. Their dimension is $n+1$ in their notation. Below, $n$ denotes the dimension of the Bryant factor and their orbit radius is $\sqrt t$.`,
   t`Angenent、Caputo 与 Knopf 给出稳态径向方程、正截面曲率以及轨道半径导数平方在两端的前三项展开。原文以 $n+1$ 表示流形维数。下文的 $n$ 指 Bryant 因子的维数，原文轨道半径为 $\sqrt t$。`,
   refs,['Steady radial equation and endpoint series','稳态径向方程与两端展开']);
 }else{
  refs.push(ref('A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons · pp. 4–5, discussion around Theorem 1.8','https://arxiv.org/pdf/1404.2390#page=4'));
  refs.push(ref('O. Chodosh · Expanding Ricci solitons asymptotic to cones · Appendix A, (8) and Proposition A.5 for the positive branch','https://arxiv.org/pdf/1303.2983#page=11'));
  put('odeSource',
   wide?t`Deruelle describes Bryant’s negatively curved expanders with round cone slope $c>1$. Chodosh records the negative branch but proves Proposition A.5 for positive curvature only. The wide-cone estimates below use the radial equation directly.`:
    t`Deruelle describes the positively curved family with $0<c<1$. Chodosh derives the radial equation and proves the expansion through order $t^{-1}$ with derivative estimates. In his notation $1-\alpha=c^2$ and the potential has opposite sign.`,
   wide?t`Deruelle 记载了圆锥斜率 $c>1$ 的负曲率 Bryant 膨胀子。Chodosh 提及负曲率分支，但命题 A.5 只证明正曲率情形。下文对宽锥直接使用径向方程估计。`:
    t`Deruelle 记载了 $0<c<1$ 的正曲率族。Chodosh 推导径向方程并证明至 $t^{-1}$ 阶的展开及导数估计。原文 $1-\alpha=c^2$，势函数与本站相差负号。`,
   refs,wide?['Negative curvature for a wide round cone','宽圆锥分支的负曲率']:['Positive curvature and the first cone correction','正曲率与锥的首个修正项']);
 }
 const scale=steady?t`$\lambda=0$, $R(0)=1$, $\kappa=1/(nm)$`:
  (wide?t`$\lambda=-1/2$, $c>1$, $-1/(2m)<\kappa<0$`:t`$\lambda=-1/2$, $0<c<1$, $\kappa>0$`);
 const equations=t`$f''=\lambda-mU$, $hf'=\lambda-U-kV$.`;
 const radial=t`$2y y_{tt}=y_t^2+(\lambda-k/t)y_t-ky(1-y)/t^2$.`;
 put('odeSystem',
  (product?t`Write $n=p$ for the Bryant factor and keep $q$ for the Euclidean dimension. `:'')+
  t`Use geodesic distance $s$ from the pole, $g_B=ds^2+a^2g_{S^{n-1}}$, $m=n-1$, $k=n-2$. Primes denote $s$ derivatives. Set $h=a'/a$, $U=-a''/a$, $V=(1-(a')^2)/a^2$ and $\kappa=-a'''(0)$. The radial and orbit equations are `+equations+
  t` With $t=a^2$ and $y(t)=(a')^2$ one gets $U=-y_t$, $V=(1-y)/t$. Eliminating $f'$ gives `+radial+' '+scale+'.',
  (product?t`取 $n=p$ 为 Bryant 因子维数，$q$ 仍为欧氏因子维数。`:'')+
  t`以 $s$ 为距极点的测地距离，$g_B=ds^2+a^2g_{S^{n-1}}$，$m=n-1$，$k=n-2$。撇号表示对 $s$ 求导。置 $h=a'/a$，$U=-a''/a$，$V=(1-(a')^2)/a^2$，$\kappa=-a'''(0)$。径向与轨道方向的方程为 `+equations+
  t` 取 $t=a^2$、$y(t)=(a')^2$，则 $U=-y_t$，$V=(1-y)/t$。消去 $f'$ 得 `+radial+' '+scale+'。',
  [],[scale,scale]);
 const ric=t`$mU$, $U+kV$`;
 const contract=t`$R=m(2U+kV)$, $|\mathrm{Ric}|^2=m^2 U^2+m(U+kV)^2$.`;
 put('odeRicci',
  t`The unit radial direction has eigenvalue $mU$ and the $m$ orbit directions have eigenvalue $U+kV$. `+
  (product?t`The $q$ Euclidean directions are the entire Ricci kernel. `:'')+contract,
  t`单位径向特征值为 $mU$，$m$ 个轨道方向的特征值为 $U+kV$。`+
  (product?t`全部零特征方向构成 $q$ 维欧氏因子。`:'')+contract,
  [],[ric+(product?t`, $0$`:''),ric+(product?t`, $0$`:'')]);
 const norm=t`$|\mathrm{Rm}|^2=4mU^2+2mkV^2$`;
 put('odeOperator',
  t`On real two-forms the radial wedges have eigenvalue $U$ with multiplicity $m$. Orbit wedges have eigenvalue $V$ with multiplicity $mk/2$. At the pole the two blocks merge. `+
  (product?t`The additional kernel has dimension $nq+q(q-1)/2$ from mixed and flat wedges. `:'')+
  t`Checks by contraction give $2\operatorname{tr}\mathcal R=R$ and `+norm+'.',
  t`在实二形式上，径向楔积块的特征值为 $U$，重数 $m$。轨道楔积块的特征值为 $V$，重数 $mk/2$。极点处两块特征值重合。`+
  (product?t`混合楔积与平直楔积给出额外的 $nq+q(q-1)/2$ 维核。`:'')+
  t`缩并校验得到 $2\operatorname{tr}\mathcal R=R$ 及 `+norm+'。',
  [],[norm,norm]);
 const interval=product?'$[0,V]$':wide?'$[V,U]$':'$[U,V]$';
 put('odePlanes',
  t`For a unit simple bivector let $x,z$ be the squared lengths of its radial and orbit wedge projections. Then $K=xU+zV$. `+
  (product?t`Here $x+z\le1$. Rotating one vector of an orbit plane into the Euclidean factor gives every value between zero and $V$.`:
   t`Here $x+z=1$. Fixing an orbit vector and rotating its orthogonal partner from the radial into the orbit direction realizes every intermediate value.`),
  t`对单位单二向量，令 $x,z$ 分别为其在径向和轨道楔积块上投影的长度平方。则 $K=xU+zV$。`+
  (product?t`此处 $x+z\le1$。将轨道平面的一个单位向量转向欧氏因子，即得零与 $V$ 之间的所有值。`:
   t`此处 $x+z=1$。固定一个轨道单位向量，将与其垂直的另一单位向量从径向转到轨道方向，便能取得所有中间值。`),
  [],['Pointwise sectional range '+interval,'逐点截面曲率值域 '+interval]);
 const I=wide?t`$I=[\kappa,0)$`:t`$I=(0,\kappa]$`;
 const ranges=t`$R\in nm I$, $|\mathrm{Ric}|\in(0,\sqrt n\,m|\kappa|]$, $|\mathrm{Rm}|\in(0,\sqrt{2nm}\,|\kappa|]$.`;
 const R=steady?'$R\\in(0,1]$':wide?t`$R\in[nm\kappa,0)$`:t`$R\in(0,nm\kappa]$`;
 put('odeRange',
  'Set '+I+t`. Each of $U,V$ ranges over $I$ and each nonzero Ricci eigenvalue over $mI$. `+
  (product?t`Including flat directions, sectional and operator values fill $[0,\kappa]$ and Ricci values fill $[0,m\kappa]$. `:
   t`The sectional and operator ranges are both $I$. `)+
  'The scalar and norm ranges are exact, '+ranges+
  (product?t` All absolute maxima of the norms occur along $\{0\}\times\mathbb R^q$.`:' The pole is the unique point maximizing each norm.'),
  '记 '+I+t`。$U,V$ 的值域各为 $I$，每个非零 Ricci 特征值的值域为 $mI$。`+
  (product?t`计入平直方向后，截面曲率和曲率算子特征值均取遍 $[0,\kappa]$，Ricci 特征值取遍 $[0,m\kappa]$。`:
   t`截面曲率与曲率算子特征值的值域均为 $I$。`)+
  '标量曲率及曲率范数的精确范围为 '+ranges+
  (product?t` 范数最大值恰沿 $\{0\}\times\mathbb R^q$ 取得。`:' 范数最大值只在极点取得。'),
  [],[R,R]);
 const signEN=wide?
  t`Here $U,V<0$ and $a''>0$. Since $R\to0$, its negative minimum is attained. At this minimum $\Delta_fR=2\lambda R-2|\mathrm{Ric}|^2\le2R(\lambda-R/n)$ gives $R\ge n\lambda$. The strong minimum principle for $R-n\lambda$ gives strict inequality since $R$ tends to zero. Hence $b=f''(0)=\lambda-m\kappa<0$. At any later zero of $f'$ the trace gives $f''=n\lambda-R<0$, so $f'<0$ off the pole. `:
  t`Since $U,V>0$, $f''=\lambda-mU<0$, hence $b=f''(0)<0$ and $f'<0$ off the pole. The increasing orbit radius has $a'>0$ by concavity and unboundedness. `;
 const signZH=wide?
  t`此处 $U,V<0$ 且 $a''>0$。因 $R\to0$，负的最小值能取到。在最小点由 $\Delta_fR=2\lambda R-2|\mathrm{Ric}|^2\le2R(\lambda-R/n)$ 得 $R\ge n\lambda$。对 $R-n\lambda$ 用强极小值原理并利用 $R$ 趋零，知不等式严格。因此 $b=f''(0)=\lambda-m\kappa<0$。在 $f'$ 的任何后续零点，取迹得 $f''=n\lambda-R<0$，故极点外 $f'<0$。`:
  t`因 $U,V>0$，有 $f''=\lambda-mU<0$，故 $b=f''(0)<0$，极点外 $f'<0$。轨道半径为无界凹函数，故 $a'>0$。`;
 const deriv=t`$U'=f'U-kh(U-V)$, $V'=2h(U-V)$.`;
 const critical=t`$u''/u=f''+(3h+U/h)f'<0$`;
 put('odeProof',
  signEN+t`The scalar identity $R'=2mUf'$ and differentiation of $V$ yield `+deriv+
  t` Put $u=|U|$, $v=|V|$. Then $(a^n(u-v))'=a^nf'u<0$ for $s>0$, so $0<u<v$, $v'<0$. In particular $u<|\kappa|$ and $f''<0$ for all radii. Since $h^2=a^{-2}-V$ we have $3h+U/h>0$. At a zero of $u'$ the equations give `+critical+
  t`. This contradicts a first zero since $u'<0$ near the pole. Both magnitudes tend to zero as $0<u<v\le(1+\sup(a')^2)/a^2$.`,
  signZH+t`由标量恒等式 $R'=2mUf'$ 与 $V$ 的导数得到 `+deriv+
  t` 令 $u=|U|$，$v=|V|$。对 $s>0$ 有 $(a^n(u-v))'=a^nf'u<0$，因此 $0<u<v$ 且 $v'<0$。特别地 $u<|\kappa|$，故全程 $f''<0$。由 $h^2=a^{-2}-V$ 得 $3h+U/h>0$。在 $u'$ 的零点方程给出 `+critical+
  t`。因在极点附近 $u'<0$，这与首次出现零点矛盾。由 $0<u<v\le(1+\sup(a')^2)/a^2$，两个绝对值均趋于零。`,
  [],[t`$0<|U|<|V|$ off the pole, both strictly decreasing in magnitude`,
   t`极点外 $0<|U|<|V|$，两个绝对值均严格递减`]);
 const coefficients=t`$b=\lambda-m\kappa$, $P=-\kappa b/(n+2)$, $Q=(\lambda-k\kappa)P/(n+4)$.`;
 const tip=t`$y=1-\kappa t+Pt^2+Qt^3+O(t^4)$, $U=\kappa-2Pt-3Qt^2+O(t^3)$, $V=\kappa-Pt-Qt^2+O(t^3)$.`;
 const tipR=t`$R=nm\kappa-m(n+2)Pt-m(n+4)Qt^2+O(t^3)$`;
 put('odeTip',
  t`Smooth odd $a$ with $a'(0)=1$ makes $y$ smooth at $t=0$. Comparing the constant and linear terms of the radial equation yields `+coefficients+' '+tip+' '+tipR+
  t`. Here $t=s^2-\kappa s^4/3+O(s^6)$. As $b<0$, the first corrections decrease both absolute curvatures.`,
  t`光滑奇函数 $a$ 满足 $a'(0)=1$，故 $y$ 在 $t=0$ 光滑。比较径向方程的常数项和一次项得 `+coefficients+' '+tip+' '+tipR+
  t`。这里 $t=s^2-\kappa s^4/3+O(s^6)$。由于 $b<0$，首个修正项使两种曲率的绝对值均减小。`,
  [],[t`$U(0)=V(0)=\kappa$, $R(0)=nm\kappa$`,t`$U(0)=V(0)=\kappa$，$R(0)=nm\kappa$`]);
 const proofEN=t`The monotone integrable function $|y_t|$ satisfies $t y_t\to0$. `;
 const proofZH=t`因 $|y_t|$ 单调且可积，$t y_t\to0$。`;
 const residualEN=t` The damping coefficient tends to a positive constant. By variation of constants a residual $O(t^{-j})$ gives an error of the same order, since the integrating kernel is bounded by $e^{-\delta(t-r)}$ for $t\ge r$ sufficiently large. Start at $j=2$, integrate from infinity to update the coefficient, and subtract successive powers to gain one order at each step. This estimates the derivative independently of the remainder for $y$.`;
 const residualZH=t` 阻尼系数趋于正常数。充分大的 $t\ge r$ 上积分核以 $e^{-\delta(t-r)}$ 为上界，故常数变易法将 $O(t^{-j})$ 的残差控制为同阶误差。从 $j=2$ 开始，由无穷远积分更新系数，逐项减去幂次项后每步提高一阶。这使导数估计不依赖于对 $y$ 的余项直接求导。`;
 if(steady){
  const series=t`$A=k^2$, $B=(3-k)A^2/k$, $D=(6-k)AB/k$. $y=A/t+B/t^2+D/t^3+O(t^{-4})$. $U=A/t^2+2B/t^3+3D/t^4+O(t^{-5})$. $V=1/t-A/t^2-B/t^3-D/t^4+O(t^{-5})$.`;
  const contraction=t` $U+kV=k/t+(1-k)A/t^2+O(t^{-3})$. $R/m=k/t+(2-k)A/t^2+O(t^{-3})$.`;
  const distance=t`$t=2ks+(B/2A)\log s+O(1)$`;
  const w=t`$2w_t+[k/(ty)+w-2/t]w=(k-3)/t^2$.`;
  const lead=t`$U\sim1/(4s^2)$, $V\sim1/(2ks)$, $R\sim m/(2s)$`;
  put('odeEnd',
   (product?t`These estimates concern escape in the Bryant factor. Translating only in $\mathbb R^q$ leaves every curvature unchanged. `:'')+
   series+contraction+t` The identity $dt/ds=2\sqrt{ty}$ gives `+distance+'. '+proofEN+
   t`As $a'\to0$ and $R+(f')^2=1$, $f'\to-1$. Thus $-f'\sqrt{ty}=-t y_t+k(1-y)\to k$, giving $ty\to A$. Then $w=(\log(ty))_t=o(1)$ satisfies `+w+residualEN,
   (product?t`以下估计针对 Bryant 因子内的逃逸。若只沿 $\mathbb R^q$ 平移，所有曲率均不变。`:'')+
   series+contraction+t` 由 $dt/ds=2\sqrt{ty}$ 得 `+distance+'。'+proofZH+
   t`由 $a'\to0$ 与 $R+(f')^2=1$ 得 $f'\to-1$。故 $-f'\sqrt{ty}=-t y_t+k(1-y)\to k$，即 $ty\to A$。此时 $w=(\log(ty))_t=o(1)$ 满足 `+w+residualZH,
   [],[lead,lead]);
 }else{
  const series=t`$C=c^2$, $p=2kC(1-C)$, $q=2(2-k)Cp$. $y=C+p/t+q/t^2+O(t^{-3})$. $U=p/t^2+2q/t^3+O(t^{-4})$. $V=(1-C)/t-p/t^2-q/t^3+O(t^{-4})$.`;
  const contraction=t` $U+kV=k(1-C)/t+(1-k)p/t^2+O(t^{-3})$. $R/m=k(1-C)/t+(2-k)p/t^2+O(t^{-3})$.`;
  const z=t`$2z_t+[(k/t-\lambda-z)/y]z=-k(1-y)/t^2$.`;
  const lead=t`$s^4U\to2k(c^{-2}-1)$, $s^2V\to c^{-2}-1$`;
  put('odeEnd',
   series+contraction+t` In particular $s^2R\to mk(c^{-2}-1)$ since $t/s^2\to C$. `+proofEN+
   t`Since $y\to C>0$, $z=y_t$ tends to zero and solves `+z+residualEN,
   series+contraction+t` 由 $t/s^2\to C$ 得 $s^2R\to mk(c^{-2}-1)$。`+proofZH+
   t`此处 $y\to C>0$，故 $z=y_t$ 趋于零且满足 `+z+residualZH,
   [],[lead,lead]);
 }
});
