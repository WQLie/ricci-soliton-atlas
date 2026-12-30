/* Hopf homogeneous orbits. Q is fixed by a unit sphere, including on local covers. */
(()=>{
const t=String.raw,eq=x=>[x,x];
window.AtlasODE.add('chi-expander-line wink-twistor-expander wink-hp wink-twistor wink-cayley chi-quaternion chi-octonion chi-steady-line chi-hp-expander chi-quaternion-expander chi-spin9-expander wink-cayley-expander wink-twistor-low chi-acp-point chi-acp-quaternion chi-acp-line',(put,ref,slug,r)=>{
 const exp=slug.includes('expander'),spin=/spin9|octonion|cayley/.test(slug),tw=slug.includes('twistor'),acp=slug.includes('acp'),line=slug.endsWith('-line');
 const point=['chi-quaternion','chi-octonion','chi-spin9-expander','chi-quaternion-expander','chi-acp-point'].includes(slug);
 const equal=!tw&&!spin&&(slug==='wink-hp'||slug==='chi-quaternion');
 const author=slug.startsWith('wink')?'Wink':'Chi';
 const type=exp?'AC':acp?'ACP':'AP';
 const refs=[1];
 if(author==='Wink'&&slug!=='wink-twistor-expander') refs.push(ref('M. Wink · Theorem 2.1 and Remark 2.5(b)','https://arxiv.org/pdf/1710.11108#page=8'));
 if(line&&!acp&&!exp) refs.push(ref('H. Chi · Theorems 1.4–1.5 and Table 1','https://arxiv.org/pdf/2412.16907#page=3'));
 const plus=point&&!exp&&!acp;
 if(plus) refs.push(ref('H. Chi · Theorem 1.8','https://arxiv.org/pdf/2411.00581#page=5'));
 const en=exp?'The expanding family has conical ends.':acp?'The cigar-paraboloid branch has a limiting circle of positive radius.': 'The steady paraboloid branch has a nonround Einstein limit after rescaling the orbits.';
 const zh=exp?'膨胀族具有锥型末端。':acp?'雪茄乘抛物型分支的圆半径趋于正数。':'稳态抛物型分支的轨道重标度后趋于非圆 Einstein 度量。';
 const note=line&&exp?t` $0<\theta<\pi,\ s_4,s_5>0$.`:line?(acp?t` $k=1,2,\ 0<\theta<\pi$.`:t` Jensen AP, $k\ge3,\ 0<\theta<\pi,\ s_4=\alpha_{k,\theta}>0,\ s_5=0$.`):'';
 put('odeSource',author+' · '+en+note+(plus?t` Theorem 1.8 gives positive sectional curvature for sufficiently small $s_1>0$ near Bryant.`:''),
 author+' · '+zh+note+(plus?t` 定理 1.8 给出 Bryant 附近充分小的 $s_1>0$ 对应的正截面曲率结论。`:''),refs,eq(author+' · '+type));
 const lam=exp?t`-1/2`:'0';
 const orbit=spin?t`$(a_i)=(b,c),\ (d_i)=(7,8)$. $r_b=6/b^2+8b^2/c^4,\ r_c=28/c^2-14b^2/c^4$.`:
 tw?t`$(a_i)=(b,c),\ (d_i)=(2,4m)$. $r_b=4/b^2+4mb^2/c^4,\ r_c=(4m+8)/c^2-4b^2/c^4$.`:
 t`$(a_i)=(a,b,c),\ (d_i)=(1,2,4m)$. $r_a=2a^2/b^4+4ma^2/c^4,\ r_b=4/b^2-2a^2/b^4+4mb^2/c^4,\ r_c=(4m+8)/c^2-(2a^2+4b^2)/c^4$.`+(equal?t` $a=b$.`:'');
 const sys=t`$g=ds^2+\sum a_i^2Q_i,\ n=1+\sum d_i,\ \lambda=${lam}$. $H_i=a_i'/a_i,\ S=\mathrm{diag}(H_i I_{d_i}),\ \xi=\mathrm{tr}S-f'$. $H_i'=r_i-\lambda-\xi H_i,\ \xi'=-\lambda-\mathrm{tr}(S^2)$.`;
 put('odeSystem',t`Use the unit round sphere to normalize $Q$ on the local cover, taking the circle quotient for twistor orbits. The dimensions and intrinsic orbit Ricci eigenvalues are ${orbit} The last summand is horizontal. ${sys}`,
 t`以单位圆球在局部覆盖上诱导的度量归一化 $Q$，扭量轨道再取圆商。各分量维数及轨道内蕴 Ricci 特征值为 ${orbit} 最后一项是水平分量。${sys}`,[],eq(t`$\lambda=${lam},\ H_i'=r_i-\lambda-\xi H_i$`));
 const ric=t`$U_i=-H_i'-H_i^2,\ \rho_s=\sum d_iU_i=\lambda-f'',\ \rho_i=\lambda-f'H_i$. $R=\rho_s+\sum d_i\rho_i,\ |\mathrm{Ric}|^2=\rho_s^2+\sum d_i\rho_i^2,\ R'=2f'\rho_s$.`;
 put('odeRicci',t`The radial and orbit eigenvalues have multiplicities $1,d_i$. ${ric}`,t`径向和轨道特征值的重数分别为 $1,d_i$。${ric}`,[],eq(t`$\rho_s=\lambda-f'',\ \rho_i=\lambda-f'H_i$`));
 const spinQ=t`$P_iP_j+P_jP_i=2\delta_{ij}I,\ 0\le i,j\le8,\ \mathfrak g=\mathrm{span}\{P_iP_j:i<j\}$`;
 const quat=t`$X(u,z)=\begin{pmatrix}u&-z^*\\ z&0\end{pmatrix},\ z\in\mathbb H^m,\ u\in\mathrm{Im}\,\mathbb H$`;
 const groupEn=spin?t`Take nine symmetric real matrices of size 16 with ${spinQ}. Fix a unit $o$ with $P_0o=o$, use $\mathfrak k=\{X:Xo=0\}$ and its trace-orthogonal complement $\mathfrak m$. Identify $X$ with $Xo$ and use the $+,-$ eigenspaces of $P_0$ in $o^\perp$ for $b,c$.`:
 t`In $\mathfrak{sp}(m+1)$ use ${quat} for $\mathfrak m$, with isotropy $\mathfrak{sp}(m)$ in the lower block. The $I$ axis, $J,K$ axes and $z$ have scales $a,b,c$.`+(tw?t` Move the $I$ axis into isotropy and omit $a$.`:'');
 const groupZh=spin?t`取九个 16 阶实对称矩阵，满足 ${spinQ}。取单位向量 $P_0o=o$，令 $\mathfrak k=\{X:Xo=0\}$，取其迹正交补 $\mathfrak m$。将 $X$ 等同于 $Xo$，以 $o^\perp$ 中 $P_0$ 的正、负特征空间分别对应 $b,c$。`:
 t`在 $\mathfrak{sp}(m+1)$ 中取 ${quat} 为 $\mathfrak m$ 的元素，右下块为迷向代数 $\mathfrak{sp}(m)$。$I$ 轴、$J,K$ 两轴及 $z$ 的尺度依次为 $a,b,c$。`+(tw?t` 将 $I$ 轴移入迷向代数并删去 $a$。`:'');
 const nom=t`$2\langle L_XY,Z\rangle=\langle[X,Y]_{\mathfrak m},Z\rangle-\langle[Y,Z]_{\mathfrak m},X\rangle+\langle[Z,X]_{\mathfrak m},Y\rangle$. $T_{XY}=[L_X,L_Y]-L_{[X,Y]_{\mathfrak m}}-\mathrm{ad}_{[X,Y]_{\mathfrak k}}|_{\mathfrak m}$.`;
 const op=t`$N=\partial_s,\ B(N\wedge X_i,N\wedge Y_j)=U_i\langle X_i,Y_j\rangle$. $B(X\wedge Y,Z\wedge W)=\langle T_{XY}W,Z\rangle-\langle SX\wedge SY,Z\wedge W\rangle$. $B(N\wedge X,Y\wedge Z)=\langle [L_Z,S]Y-[L_Y,S]Z,X\rangle$.`;
 put('odeOperator',t`${groupEn} Use matrix brackets and the scaled orbit inner product. ${nom} In an orthonormal frame assemble the symmetric matrix ${op} Its eigenvalues are the roots of $\det(xI-B)$, with $|\mathrm{Rm}|^2=4\mathrm{tr}(B^2)$.`,
 t`${groupZh} 采用矩阵交换子及缩放后的轨道内积。${nom} 在正交单位标架中组装对称矩阵 ${op} 特征值为 $\det(xI-B)$ 的根，且 $|\mathrm{Rm}|^2=4\mathrm{tr}(B^2)$。`,[],eq(t`$\det(xI-B)=0$`));

 const horiz=t`$z_1=\langle XI,Y\rangle^2,\ z_2=\langle XJ,Y\rangle^2+\langle XK,Y\rangle^2$. $K_{cc}=(1+3z_1+3z_2)/c^2-3(${tw?'':'a^2z_1+'}b^2z_2)/c^4-H_c^2$.`;
 const planes=t`$K_{si}=U_i,\ K_{bc}=b^2/c^4-H_bH_c$.`+(spin?t` $K_{bb}=1/b^2-H_b^2,\ K_{cc}=4/c^2-3b^2/c^4-H_c^2$.`:tw?t` $K_{bb}=4/b^2-H_b^2$.`:
 t` $K_{ab}=a^2/b^4-H_aH_b,\ K_{bb}=4/b^2-3a^2/b^4-H_b^2,\ K_{ac}=a^2/c^4-H_aH_c$.`);
 const simp=t`$B(v,v),\ |v|=1,\ v\wedge v=0$`;
 put('odePlanes',t`For adapted planes, ${planes}`+(spin?'':t` For a horizontal pair orthonormal in $Q$, ${horiz} Horizontal extrema occur at $(1,0),(0,1)$ and, if $m>1$, also test $(0,0)$.`)+t` For all planes minimize and maximize ${simp}.`,
 t`适配平面满足 ${planes}`+(spin?'':t` 对 $Q$ 下正交单位水平向量对，${horiz} 水平截面极值只需比较 $(1,0),(0,1)$，$m>1$ 时加上 $(0,0)$。`)+t` 全部截面的极值由约束优化 ${simp} 给出。`,[],eq(t`$K_{si}=U_i,\ K_{bc}=b^2/c^4-H_bH_c$`));
 const d=point?'n-1':line?'1':tw?'2':spin?'7':'3';
 const tip=t`$F=f''(0),\ d=${d}$.`;
 const normal=t`$a_i=\eta_i s(1-\kappa_i s^2/6+O(s^4)),\ U_i(0)=\kappa_i$`;
 const eta=line?t`$\eta_a=k$`:tw?t`$\eta_b=2$`:t`$\eta_i=1$`;
 const fixed=t`$a_j=B_j(1+\sigma_j s^2/2+O(s^4)),\ \sigma_j=(r_j(0)-\lambda)/(d+1),\ U_j(0)=-\sigma_j$`;
 const sum=t`$\sum_i d_i\kappa_i=\lambda-F${point?'':'+\\sum_j d_j\\sigma_j'},\ \rho_s(0)=\rho_i(0)=\lambda-F,\ ${point?'':'\\rho_j(0)=\\lambda,\\ '}R(0)=n\lambda-(d+1)F$.`;
 put('odeTip',t`${tip} On collapsing directions $i$, ${normal} with ${eta}. `+(point?t`Isotropy acts transitively on unit vectors, so the tip sectional interval is $[\min\kappa_i,\max\kappa_i]$. `:t`For surviving directions $j$, ${fixed}. Evaluate $r_j(0)$ at zero collapsing radii. `)+sum,
 t`${tip} 在塌缩方向 $i$，${normal}，其中 ${eta}。`+(point?t`迷向群在单位向量上可迁，故原点截面曲率区间为 $[\min\kappa_i,\max\kappa_i]$。`:t`在保留方向 $j$，${fixed}。将塌缩半径置零求 $r_j(0)$。`)+sum,[],eq(t`$R(0)=n\lambda-(d+1)F$`));
 if(!point){
  r.signs.operator=r.signs.sectional='mixed';
  r.signs.pic=r.signs.pic1=r.signs.pic2='fails';
  const j=line?'b':'c',sum=t`$-4\sigma_${j}<0$`;
  r.fields.pic=[t`Atlas calculation. Choose two unit normals and a pair of orthonormal vectors in the surviving $${j}$ summand. The isotropy is transitive on the unit normals and preserves that summand. Hence all four mixed curvatures are $-\sigma_${j}$, with sum ${sum}. Flipping a vector if necessary makes the isotropic cross term nonpositive. Weak PIC fails.`,t`本站推导。取两个正交单位法向，再取保留的 $${j}$ 分量中两个正交单位切向。迷向群保持该分量并在单位法向上可迁，故四个混合截面曲率均为 $-\sigma_${j}$，和为 ${sum}。必要时将一个向量反向，使迷向曲率交叉项非正。故不满足弱 PIC。`,[]];
 }
 const boltEn=point?'':t` At the singular orbit $U_c(0)<0$ while a horizontal plane has positive curvature. Sectional and operator signs are mixed.`;
 const boltZh=point?'':t` 奇异轨道处 $U_c(0)<0$，水平截面曲率为正，故截面与算子均有正负两种符号。`;
 if(exp){
 const end=t`$a_i/s,\ a_i'\to\ell_i>0,\ \xi/s\to1/2$. $D_i=r_i(\ell)-(n-2)$. $s^4 U_i\to2D_i,\ s^4\rho_s\to2\sum d_iD_i,\ s^2\rho_i\to D_i,\ s^2R\to\sum d_iD_i$.`;
 put('odeEnd',t`Assume the first three limits for a conical profile. The remaining limits follow from the radial equations. ${end} The tangential block of $s^2 B$ tends to the link curvature operator minus the identity. All other blocks tend to zero.`,
 t`若锥型剖面满足下列首组极限，则其后各式成立。${end} $s^2 B$ 的切向块趋于截链曲率算子减去恒等算子，其他块趋于零。`,[],eq(t`$s^2\rho_i\to D_i$`));
 const deriv=t`$U_i'+(\xi-H_i)U_i=H_i(H_i^2-\mathrm{tr}(S^2)-r_i)-r_i'$.`;
 put('odeProof',t`Differentiate the radial equation to get ${deriv} By homogeneity $s^3r_i'\to-2r_i(\ell)$, so the right side times $s^3$ tends to $D_i$. The integrating factor and l’Hôpital’s rule yield the fourth-order radial limit, even for $D_i=0$. Gauss and Codazzi give the other blocks.`,
 t`微分径向方程得到 ${deriv} 由齐次性 $s^3r_i'\to-2r_i(\ell)$，右侧乘 $s^3$ 后趋于 $D_i$。积分因子及洛必达法则给出径向四阶极限，$D_i=0$ 时也成立。其余分块用 Gauss 与 Codazzi 公式。`,[],eq(t`$s^4 U_i\to 2D_i$`));
 }else{
 r.ric=point?'positive':'nonnegative';
 const beta=spin?'3/11':acp||tw?'1/(m+1)':'1/(2m+3)';
 const asym=t`$C=-(d+1)F>0,\ L=\sqrt C,\ D=${acp?'n-2':'n-1'},\ \xi\to L,\ b^2/c^2\to ${beta}${spin||tw?'':acp?',\\ a\\to A>0':',\\ a/b\\to1'}$.`;
 const end=t`$a_i^2/s\to\ell_i^2>0,\ sH_i\to1/2,\ s^2 U_i\to1/4,\ s\rho_i\to L/2$. $s^2\rho_s\to D/4,\ sR\to DL/2$.`;
 const circle=acp?t` $P=A^2(2/\ell_b^4+4m/\ell_c^4)/L,\ s^2H_a\to P,\ s^3U_a\to2P$.`:'';
 put('odeEnd',t`On the ${type} branch take ${asym} For growing factors $i$, ${end}${circle}`,
 t`在 ${type} 分支上取 ${asym} 对增长因子 $i$ 有 ${end}${circle}`,[],eq(t`$sR\to DL/2,\ s^2\rho_s\to D/4$`));
 const range=t`$R\in(0,C],\ R'<0\ (s>0)$`;
 put('odeRange',t`For these ends, ${range}. Ricci is positive on regular orbits. At $s=0$ it is positive on normal directions and zero on any surviving directions.${boltEn} Every regular orbit satisfies $0<\rho_i<C/d_i$ and $0<\rho_s<C$.`,
 t`在所述末端条件下，${range}。正则轨道处 Ricci 正定。起点处法向为正，若有保留方向则其值为零。${boltZh} 正则轨道上 $0<\rho_i<C/d_i$ 且 $0<\rho_s<C$。`,[],eq(t`$R\in(0,C]$`));
 const least=line||acp?'1':tw?'2':spin?'7':'3';
 const exact=!point&&(line||!acp);
 const ceiling=t`$p=-f',\ v=\rho_s=p',\ j=${least},\ 0<v<C/(j+1)$`;
 const test=t`$pv'=\sum d_i\rho_i^2-(C-v)v\le(C-p^2-v)^2/j-(C-v)v$.`;
 put('odeNorm',t`On each regular orbit ${ceiling}. `+(exact?t`Here $j=d$ and the exact radial Ricci range is $(0,C/(d+1)]$, with equality at the singular orbit alone. `:t`This upper bound need not be sharp. `)+t`Combine equal radii into blocks, each of dimension at least $j$. Since $\sum d_i\rho_i=C-p^2-v$, the potential equation gives ${test} The right hand side is strictly negative for $v\ge C/(j+1)$ on regular orbits. Since $v(0)=C/(d+1)$, such a value is impossible there.`,
 t`在正则轨道上 ${ceiling}。`+(exact?t`这里 $j=d$，径向 Ricci 的精确值域为 $(0,C/(d+1)]$，仅在奇异轨道取到上界。`:t`此上界未必最优。`)+t`将相同半径合并为一块，每块维数至少为 $j$。由 $\sum d_i\rho_i=C-p^2-v$ 及势函数方程得 ${test} 在正则轨道若 $v\ge C/(j+1)$，则右端严格为负。因 $v(0)=C/(d+1)$，故正则轨道上不可能出现这样的值。`,[],eq(exact?t`$0<\rho_s\le C/(d+1)$`:t`$\rho_s<C/(${least}+1)\quad(s>0)$`));

 const w=tw?'w=0':equal?'w=1':t`w=a^2/b^2`;
 const dif=spin?t`$z=b^2/c^2,\ r_b-r_c=(z-1)(22z-6)/(zc^2)$.`:
 t`$${w},\ z=b^2/c^2$.`+(tw||equal?'':t` $r_a-r_b=4(a^2-b^2)(1/b^4+m/c^4)$.`)+t` $r_b-r_c=(z-1)((4m+4+2w)z-4+2w)/(zc^2)$.`;
 const ratio=spin?t`$z\le1$`:t`$w,z\le1$`;
 const conc=t`$f'''+\xi f''=\mathrm{tr}(S^2)f',\ F<0$`;
 const deriv=t`$H_i''+\xi H_i'=r_i'-\xi'H_i$`;
 put('odeProof',t`${dif} For any squared ratio $y=(a_i/a_j)^2$, $(\log y)''+\xi(\log y)'=2(r_i-r_j)$. The displayed differences exclude an interior maximum above one, so ${ratio} by the two ends.`+(line?t` If $z(0)>1$, then $\sigma_b>\sigma_c$, forcing just such a maximum.`:'')+t` Thus $r_i>0$ and the integrating factor gives $H_i>0$. From ${conc}, the same argument gives $f''<0$ by continuation. Hence $R'<0$. For growing radii the orbit formulas and $a_i^2/s\to\ell_i^2>0$ give a finite $A_i=\lim sr_i$. Since $\xi\to L>0$, the integrating factor for $H_i$ gives $sH_i\to A_i/L$. Integrating $H_i$ yields $\lim\log a_i/\log s=A_i/L=1/2$. Substitution into the differentiated orbit formulas gives $s^2 r_i'\to-A_i$.`+(acp?t` For the bounded circle, $s^2r_a\to LP$ gives $s^2H_a\to P$, hence $s^3r_a'\to-2LP$.`:'')+t` Apply the integrating factor again to ${deriv}, using $\xi'=-\mathrm{tr}(S^2)$ to obtain the radial limits.`,
 t`${dif} 对任意平方比 $y=(a_i/a_j)^2$ 有 $(\log y)''+\xi(\log y)'=2(r_i-r_j)$。上式排除了大于一的内点极大值，结合两端得到 ${ratio}。`+(line?t` 若 $z(0)>1$，则 $\sigma_b>\sigma_c$，必出现这样的内点极大值。`:'')+t` 故 $r_i>0$，用积分因子得 $H_i>0$。又因 ${conc}，同法延拓得 $f''<0$，故 $R'<0$。对增长因子，由轨道公式及 $a_i^2/s\to\ell_i^2>0$ 知 $A_i=\lim sr_i$ 存在且有限。因 $\xi\to L>0$，用积分因子得 $sH_i\to A_i/L$。积分 $H_i$ 得 $\lim\log a_i/\log s=A_i/L=1/2$。代入微分后的轨道公式得 $s^2 r_i'\to-A_i$。`+(acp?t` 对有界圆方向，由 $s^2r_a\to LP$ 得 $s^2H_a\to P$，继而 $s^3r_a'\to-2LP$。`:'')+t` 再对 ${deriv} 使用积分因子，并用 $\xi'=-\mathrm{tr}(S^2)$，即得径向极限。`,[],eq(t`$r_i>0,\ H_i>0,\ f''<0$`));
 }
});
})();
