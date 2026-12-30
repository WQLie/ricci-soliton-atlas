/* Einstein scale Ric = -3 b g. The two Hodge summands may exchange under orientation reversal. */
(()=>{
'use strict';
const t=String.raw,eq=x=>[x,x];
window.AtlasODE.add('taub-bolt taub-nut-ads taub-bolt-ads',(put,ref,slug)=>{
 const flat=slug==='taub-bolt',nut=slug==='taub-nut-ads';
 const source=flat?'Page · Franchetti Section 2.1':nut?'Pedersen · Franchetti & Sánchez Galán Section 2.2.1':'Hawking, Hunter & Page · Franchetti & Sánchez Galán Sections 2.2.2–2.2.3';
 put('odeSource',source+'. '+(flat?'The regularity conditions fix the mass and the period.':'The second source gives the smooth complete branches at Einstein constant −3. Multiply that metric by six and its lengths and mass parameter by the square root of six.'),
 source+'。'+(flat?'光滑性条件确定质量参数与周期。':'第二篇文献给出 Einstein 常数为 −3 时的光滑完备分支。这里度量乘六，长度及质量参数乘以六的平方根。'),[1,2],eq(source));
 if(!flat&&!nut){
  const roots=t`$x_\pm=(p\pm\sqrt{p^2-8N^2+4N^4})/(2N)$, $2xM=x^2+N^2+b(x^4-6N^2x^2-3N^4)$.`;
  const special=t`$p\ge3,\ N^2=3p^2/[8(p-1)]$`;
  put('odeParameters',t`${roots} For $p=1$ both roots are admissible for $0<N^2\le(2-\sqrt3)/2$, coinciding at equality. For $p=2$ take only $x_+$ with $0<N^2<1$. For $p\ge3$ take only $x_+$ for all $N>0$. At ${special} this is the half-conformally flat quaternionic Eguchi–Hanson metric.`,
  t`${roots} 当 $p=1$ 时，$0<N^2\le(2-\sqrt3)/2$ 范围内两根均可取，等号时合并。当 $p=2$ 时只取 $x_+$，且 $0<N^2<1$。当 $p\ge3$ 时任意 $N>0$ 均只取 $x_+$。在 ${special} 处得到半共形平坦的四元数 Eguchi–Hanson 度量。`,[],eq(t`$x>N,\quad 2N[1+3b(x^2-N^2)]=px$`));
 }
 const ode=t`$r'=\sqrt{V(r)},\quad r''=\tfrac12V_r,\quad H_1=H_2=r\sqrt V/D,\quad H_3=V_r/(2\sqrt V)$.`;
 put('odeSystem',ode+t` Use arclength $s$ here. Below, derivatives on $V$ are with respect to $r$. The horizontal scale is $\sqrt D$ and the circle coefficient is $2N\sqrt V$.`,ode+t` 此处对弧长 $s$ 求导。下文 $V$ 的导数均对 $r$ 取。水平尺度为 $\sqrt D$，圆方向系数为 $2N\sqrt V$。`,[],eq(t`$dr/ds=\sqrt V$`));
 const defs=t`$dr/ds=\sqrt V,\ Q=N(1-4bN^2),\ A=(M-Q)/(r-N)^3,\ B=(M+Q)/(r+N)^3$.`;
 const spec=t`$\mathcal R|_{\Lambda^2_\pm}=-bI+\mathrm{diag}(2T,-T,-T),\quad T=A,B$.`;
 put('odeOperator',t`${defs} ${spec} The orientation fixes the order of the two blocks. At a removable endpoint use the continuous limits.`,
  t`${defs} ${spec} 两个分块的顺序由定向决定，端点处取连续极限。`,[],eq(t`$\mathrm{Ric}=-3bg,\quad R=-12b$`));
 const curv=t`$K_{03}=K_{12}=-V''/2=-b+A+B$, $K_{01}=K_{02}=K_{13}=K_{23}=N^2V/D^2-rV'/(2D)=-b-(A+B)/2$.`;
 const cross=t`$C=N(V'/D-2rV/D^2)=A-B$`;
 put('odeProof',t`In the radial, two horizontal and circle directions $0,1,2,3$, the radial Riccati and tangential Gauss equations give ${curv} The Codazzi coefficients between complementary wedges in cyclic order $03,01,02$ and $12,23,31$ are $(C,-C/2,-C/2)$ up to overall sign, with ${cross}. These follow from $d\eta=-\sin\theta\,d\theta\wedge d\phi$ and the principal curvatures $r\sqrt V/D,V'/(2\sqrt V)$. Take sums and differences of complementary wedges.`,
  t`用 $0,1,2,3$ 依次表示径向、两个水平及圆方向。由径向 Riccati 方程和切向 Gauss 公式得 ${curv} 互补二形式 $03,01,02$ 与 $12,23,31$ 间的 Codazzi 系数为 $(C,-C/2,-C/2)$，允许整体反号，其中 ${cross}。这由 $d\eta=-\sin\theta\,d\theta\wedge d\phi$ 和主曲率 $r\sqrt V/D,V'/(2\sqrt V)$ 得出。将互补二形式相加、相减即得分块。`,[],eq(t`$K_{03}+2K_{01}=-3b$`));
 const bounds=t`$l(T)=\min(2T,-T),\ h(T)=\max(2T,-T)$. $K_{\min}=-b+[l(A_0)+l(B_0)]/2$, $K_{\max}=-b+[h(A_0)+h(B_0)]/2$.`;
 const extrema=t`$-b+\min(l(A_0),l(B_0))$, $-b+\max(h(A_0),h(B_0))$`;
 put('odePlanes',t`Subscript zero denotes the inner endpoint. ${bounds} These are sharp since a unit simple two-form has independent Hodge components of norm $1/\sqrt2$. Both $|A|,|B|$ decrease or vanish identically, so the entire sectional interval occurs at that endpoint. The global operator extrema are ${extrema}.`,
  t`下标零表示内端。${bounds} 单位简单二形式的两个 Hodge 分量长度均为 $1/\sqrt2$，方向可独立选取。因 $|A|,|B|$ 各自递减或恒为零，整个截面曲率区间在内端即可取遍。曲率算子的全局两极值为 ${extrema}。`,[],eq(t`$K\in[K_{\min},K_{\max}]$`));
 const norm=t`$|\mathrm{Rm}|^2=24(b^2+A^2+B^2)$`;
 put('odeNorm',norm+t`. Its maximum is at the inner endpoint and its infimum is $24b^2$. Only the hyperbolic case attains the infimum.`,
  norm+t`。最大值在内端取得，下确界为 $24b^2$，只有双曲情形取到下确界。`,[],eq(norm));
 if(nut){
  const pole=t`$r=N+s^2/(8N)+O(s^4),\ A=0,\ B_0=1/(4N^2)-b$.`;
  put('odeTip',pole+t` The Hopf sphere collapses to a smooth point. At $N^2=3/2$ the metric has constant curvature $-1/6$.`,
   pole+t` Hopf 三球光滑塌缩为一点。$N^2=3/2$ 时为常曲率 $-1/6$。`);
  put('odeRange',t`Sectional curvature is strictly negative for $N^2>3/4$, nonpositive at equality and of both signs below it. For the curvature operator the corresponding threshold is $N^2=1$. At either threshold zero occurs only at the centre.`,
   t`$N^2>3/4$ 时截面曲率严格为负，等号时非正，低于阈值时正负兼有。曲率算子的对应阈值为 $N^2=1$。在各自的临界参数下仅中心出现零值。`,[],eq(t`$K<0\iff N^2>3/4$`));
 }else{
  const bolt=t`$x=${flat?'2N':'r_{\\min}'},\ D_0=x^2-N^2,\ r=x+ps^2/(8N)+O(s^4)$. $A_0=b/2+(p+2)/(4D_0)$, $B_0=b/2+(2-p)/(4D_0)$.`;
  put('odeTip',bolt+t` The circle length is $2\pi s+O(s^3)$ with the specified period. The bolt has intrinsic curvature $1/D_0$.`,bolt+t` 按上述周期，圆周长为 $2\pi s+O(s^3)$。中心二球内蕴曲率为 $1/D_0$。`);
  const span=flat?t`$K(M)=[-1/(6N^2),1/(3N^2)]$, $\min\mathcal R=-1/(4N^2)$, $\max\mathcal R=1/(2N^2)$`:t`$K_{03}(x)=1/D_0>0,\quad K_{01}(x)=-(3b+1/D_0)/2<0$`;
  put('odeRange',span+'. '+(flat?'Both signs occur on every orbit.':'Thus both signs occur at the bolt. All curvatures are strictly negative sufficiently far out.'),span+'。'+(flat?'每条轨道均有两种符号。':'中心二球处两种符号兼有，充分靠近无穷远处曲率算子负定。'),[],eq(span));
 }
 const end=t`$\mathcal R=-bI+O(r^{-3})$, $r^6(|\mathrm{Rm}|^2-24b^2)\to48(M^2+Q^2)$.`;
 put('odeEnd',end+(flat?t` Here $s\sim r$ and the limiting fibre length is $8\pi N$.`:t` Here $s=\sqrt6\log r+O(1)$ and the conformal boundary is represented by $d\Omega^2+4bN^2\eta^2$.`),
  end+(flat?t` 此时 $s\sim r$，纤维长度趋于 $8\pi N$。`:t` 此时 $s=\sqrt6\log r+O(1)$，共形边界的代表度量为 $d\Omega^2+4bN^2\eta^2$。`));
});
})();
