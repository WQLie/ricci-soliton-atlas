/* Two explicit examples with a singular orbit of positive dimension. */
(()=>{
const add=window.AtlasODE.add,t=String.raw,eq=x=>[x,x];
add('steady-ivey-explicit',(put,ref)=>{
 const source=1;
 put('odeSource','The superpotential construction gives two spherical warping functions and the potential displayed in Geometry. Set the energy parameter equal to one.','文献用超势法得到“几何”中所列的两个球面翘曲函数和势函数，这里能量参数取一。',[source],eq('Betancourt de la Parra–Dancer–Wang'));
 const sys=t`$h=1/s,\ t=1/\sinh s,\ D=-f'=\coth s-h,\ E=D'=h^2-t^2$. $H_\pm=(h\pm t)/2$, $\xi=2H_++2H_-+D$. $H_\pm'=a_\pm^{-2}-\xi H_\pm,\ \xi'=-2(H_+^2+H_-^2)$.`;
 put('odeSystem',sys+t` Use $a_+=a,\ a_-=b,\ H_\pm=a_\pm'/a_\pm$ for the two unit sphere factors. The plus sphere collapses at $s=0$.`,sys+t` 两个单位球面因子分别取 $a_+=a,\ a_-=b,\ H_\pm=a_\pm'/a_\pm$。正号球面在 $s=0$ 塌缩。`,[],eq(t`$H_\pm=(1/s\pm1/\sinh s)/2$`));
 const ric=t`$\rho_s=E,\ \rho_\pm=DH_\pm,\ R=E+2hD=1-D^2$. $|\mathrm{Ric}|^2=E^2+D^2(h^2+t^2)$.`;
 put('odeRicci',ric+' Multiplicities are 1, 2 and 2. Only the minus sphere contributes a kernel at the singular orbit.',ric+' 重数依次为 1、2、2。仅奇异轨道有核，恰为负号球面的切空间。',[],['Positive off the singular orbit','奇异轨道外正定']);
 const op=t`$U_\pm=-H_\pm'-H_\pm^2=E/4\pm tD/2$, $V=a_\pm^{-2}-H_\pm^2=E/4+hD/2$, $W=-H_+H_-=-E/4$. $|\mathrm{Rm}|^2=8(U_+^2+U_-^2+V^2+2W^2)$.`;
 put('odeOperator',op+' The radial blocks each have dimension two. The sphere area forms give the same eigenvalue V twice. The four mixed forms give W.',op+' 两个径向块各二维，两个球面面积形式对应同一个二重特征值 V。四维混合块对应 W。',[],eq(t`$U_+^{[2]},U_-^{[2]},V^{[2]},W^{[4]}$`));
 put('odePlanes',t`$W\le U_-\le U_+\le V$. Each eigenvalue has a simple two-form representative, hence the interval $[W,V]$ is exact at every point. In particular the mixed curvature is strictly negative everywhere.`,t`$W\le U_-\le U_+\le V$。各块均含单位简单二形式，故逐点截面曲率值域恰为 $[W,V]$。混合截面曲率处处严格负。`,[],eq(t`$K(M)=[-1/12,1/4]$`));
 const ran=t`$\rho_s,\rho_+\in(0,1/3]$, $\rho_-\in[0,\max_{[0,8]}\rho_-]$, $0<R\le1$. $U_+,V\in(0,1/4]$, $W\in[-1/12,0)$, $U_-\in[-1/12,\max_{[0,8]}U_-]$.`;
 put('odeRange',ran+t` The two interior maxima are specified by compact optimization. For $s\ge8$, $U_-\le1/256<U_-(6)$ and $\rho_-\le1/16<\rho_-(3)$ by direct substitution.`,ran+t` 两个内部极大值用紧区间最优化表示。直接代入可知 $s\ge8$ 时 $U_-\le1/256<U_-(6)$ 且 $\rho_-\le1/16<\rho_-(3)$。`,[],eq(t`$0\le\mathrm{Ric}\le g/3,\quad 0<R\le1$`));
 const q=t`$\frac{E}{tD}=\frac{\sinh^2s-s^2}{s(s\cosh s-\sinh s)}$.`;
 put('odeProof',t`Since $\sinh s>s$, $E>0$. Compare coefficients in $3(\sinh^2s-s^2)\le s^2\sinh^2s$ to get $E\le1/3$. Integrating gives $0<D\le s/3$. Now ${q} The ratios of the coefficients of $s^{2j}$ are $2^{2j-1}/[2j(2j-2)]$ for $j\ge2$. They increase strictly from one. Pairing opposite terms in the quotient derivative shows that the ratio increases strictly, and it tends to infinity. Thus $E\ge tD$, proving the ordering. The eigenvalue $U_-$ changes sign exactly once where the ratio is two, at $s\approx3.75795$.`,
 t`由 $\sinh s>s$ 得 $E>0$。逐项比较 $3(\sinh^2s-s^2)\le s^2\sinh^2s$ 得 $E\le1/3$，积分得 $0<D\le s/3$。又有 ${q} 当 $j\ge2$ 时，分子、分母 $s^{2j}$ 项的系数比为 $2^{2j-1}/[2j(2j-2)]$，从一严格递增。对商求导后交换求和指标配对，可知商严格递增，其极限为正无穷。故 $E\ge tD$，得到上述排序。商等于二时 $U_-$ 唯一一次变号，位置约为 $s=3.75795$。`,[],['A unique sign change of the second radial curvature','第二个径向曲率仅变号一次']);
 const tip=t`$(U_+,U_-,V,W)=(1/4,-1/12,1/4,-1/12)+s^2(-1/18,1/45,-1/36,1/60)+O(s^4)$. $(\rho_s,\rho_+,\rho_-)=(1/3,1/3,0)+s^2(-1/15,-1/20,1/36)+O(s^4)$.`;
 put('odeTip',tip,tip,[],eq(t`$R=1-s^2/9+O(s^4)$`));
 const end=t`$U_\pm=h^2/4\pm(1-h)e^{-s}+O(e^{-2s})$, $V=h/2-h^2/4+O(e^{-2s})$, $W=-h^2/4+O(e^{-2s})$. $\rho_s=h^2+O(e^{-2s})$, $\rho_\pm=(h-h^2)/2\pm(1-h)e^{-s}+O(e^{-2s})$, $R=2h-h^2+O(e^{-2s})$.`;
 put('odeEnd',end,end,[],eq(t`$R=2/s-1/s^2+O(e^{-2s})$`));
});
add('euclidean-schwarzschild',(put,ref)=>{
 const src=ref('Kunduri & Lucietti · Equation (1)','https://arxiv.org/pdf/2107.02540#page=1');
 put('odeSource','The Euclidean Schwarzschild metric is a smooth Ricci-flat gravitational instanton with the indicated circle period.','欧氏 Schwarzschild 是光滑 Ricci 平坦引力瞬子，文献给出度量和圆周周期。',[src],eq('Kunduri–Lucietti · (1)'));
 const ode=t`$m>0,\ r\ge 2m,\ \tau\sim\tau+8\pi m$. $ds=dr/\sqrt V$, $a=\sqrt V=r'$, $r''=m/r^2$, $a''=-2ma/r^3$.`;
 put('odeSystem',ode+' Primes refer to distance from the bolt.',ode+' 撇号对到奇异轨道的测地距离求导。',[],eq(t`$r'=\sqrt{1-2m/r}$`));
 const eig=t`$q=m/r^3$. $-a''/a=(1-r'^2)/r^2=2q$, $-r''/r=-a'r'/(ar)=-q$.`;
 put('odeOperator',eig+' The radial-circle plane and the sphere give the positive block. The four remaining coordinate planes give the negative block.',eig+' 径向与圆周张成的平面、球面的切平面给出正块，余下四个坐标平面给出负块。',[],eq(t`$(2q)^{[2]},(-q)^{[4]}$`));
 put('odeRicci',t`Each diagonal Ricci entry is $2q-q-q=0$. The off-diagonal entries vanish by the block decomposition. Thus $R=|\mathrm{Ric}|=0$.`,t`每个 Ricci 对角元为 $2q-q-q=0$，分块分解表明非对角元也为零，故 $R=|\mathrm{Ric}|=0$。`,[],eq(t`$\rho_i=0,\ R=0$`));
 put('odePlanes',t`Both extreme eigenspaces contain simple forms. The sectional range at a point is exactly $[-q,2q]$.`,t`极端特征空间均包含简单二形式，故逐点值域恰为 $[-q,2q]$。`,[],eq(t`$K(M)=[-1/(8m^2),1/(4m^2)]$`));
 const range=t`$0<q\le1/(8m^2)$, $0<|\mathrm{Rm}|^2=48q^2\le3/(4m^4)$.`;
 put('odeRange',range+' The norm follows by summing the squared eigenvalues and multiplying by four. The outer extrema occur on the bolt.',range+' 将算子特征值平方和乘四得到张量范数的平方。外侧端点在奇异轨道上取到。',[],eq(t`$|\mathrm{Rm}|^2\in(0,3/(4m^4)]$`));
 const tip=t`$r=2m+s^2/(8m)+O(s^4)$, $q=(8m^2)^{-1}(1-3s^2/(16m^2)+O(s^4))$.`;
 put('odeTip',tip,tip,[],eq(t`$q(0)=1/(8m^2)$`));
 const far=t`$s=r+m\log(r/m)+O(1)$, $q=m/s^3+3m^2\log(s/m)/s^4+O(s^{-4})$.`;
 put('odeEnd',far,far,[],eq(t`$q\sim m/s^3$`));
});
})();
