/* One-dimensional moment reduction for rank-one horospherical Kähler shrinkers. */
(()=>{
const t=String.raw,eq=x=>[x,x];
const tests={
 'pasquier-bn':['n=3',7.84037214,9.77308524],
 'pasquier-b3':['',8.69972932,9.40036090],
 'pasquier-cn':['n=k=2',4.66121098,5.33878902],
 'pasquier-f4':['',19.95034637,26.04940429],
 'pasquier-g2':['',5.94123331,8.05876669]
};
AtlasODE.add(Object.keys(tests).join(' '),(put,ref,slug,r)=>{
 const [example,lo,hi]=tests[slug],f4=slug==='pasquier-f4';
 const result=t`$${example?example+':\\quad ':''}(R_{\min},R_{\max})\approx(${lo},${hi})$`;
 put('odeSource','Delgove gives the invariant soliton and the weighted moment condition. The interval and Duistermaat–Heckman density above use Hwang, Kim and Park, `3. Their greatest Ricci lower bound is a different invariant from the minimum eigenvalue of this soliton.',
 'Delgove 给出不变孤立子与带权矩条件。上栏区间和 Duistermaat–Heckman 密度采用 Hwang、Kim 和 Park 第 3 节的参数。他们计算的最大 Ricci 下界与此孤立子的 Ricci 最小特征值是两个不同的不变量。',[1,2],eq('Delgove · Hwang–Kim–Park'));
 const sys=t`$[-a,b],\ N=\dim_{\mathbb C}X,\ D=\mathrm{const}\prod_{j=1}^{N-1} L_j,\ h_j=L_j'/L_j$. $f=ct+\mathrm{const},\ F=|\nabla t|_g^2,\ (De^{-ct} F)'=-tDe^{-ct}$. $F(t)=-e^{ct}D(t)^{-1}\int_{-a}^t x D(x)e^{-cx}\,dx$.`;
 put('odeSystem',sys+t` Use the centered moment coordinate above. The affine root lengths $L_j$ are the linear factors with multiplicities, padding by constants. In the rank-one invariant ansatz the soliton potential is affine in the moment. The normalized soliton identity gives $\Delta_f f=-f+\mathrm{const}$ and the weighted mean of $t$ vanishes. Taking divergence in the measure $D\,dt$ yields the ODE. The integral has one sign inside.`,
 sys+t` 采用上栏的中心化矩坐标。仿射根长度 $L_j$ 即按重数列出的线性因子，不足以常数补齐。秩一不变构造中势函数对矩坐标为仿射。由归一化孤立子恒等式 $\Delta_f f=-f+\mathrm{const}$ 及 $t$ 的加权均值为零，在测度 $D\,dt$ 下取散度得此方程。内部积分保持同号。`,[],eq(t`$(De^{-ct} F)'=-tDe^{-ct}$`));
 const ri=t`$\rho_0=(1-cF')/2,\quad \rho_j=(1-cFh_j)/2,\quad R=N+ct-c^2F$.`;
 put('odeRicci',ri+t` Each complex line counts twice. In arc length $dt/ds=\sqrt F$. The moment-circle length is proportional to $\sqrt F$ and the other squared orbit lengths to $L_j$. Indeed the invariant two-form pairs opposite root vectors by the moment evaluated on their bracket. The complex structure identifies the two real directions. Taking logarithmic derivatives gives the Hessian eigenvalues.`,
 ri+t` 每条复直线按实重数二计。弧长满足 $dt/ds=\sqrt F$。矩圆周长与 $\sqrt F$ 成正比，其余轨道长度平方与 $L_j$ 成正比。因不变二形式在相反根向量上的值由矩映射作用于其括号给出，复结构将两实方向配对。对轨道长度取对数导数即得 Hessian 特征值。`,[],eq(t`$R=N+ct-c^2F$`));
 const bound=t`$\bigcup_{p\in X}\operatorname{spec}\mathrm{Ric}^{\sharp}_p=[(1-|c|)/2,(1+|c|)/2]$.`;
 const why=t`$F\le\min(t+a,b-t),\ |Fh_j|\le1,\ -1\le F'\le1$.`;
 put('odeRicciSigns',bound+t` Concavity gives ${why} The normal eigenvalue covers the interval. These conclusions concern the given constants, with the displayed parameter choice for variable families. The density moment is strictly decreasing as a function of $c$. Its signs at $\pm1$ give`+(f4?t` $c>1$, so Ricci takes both signs.`:t` $|c|<1$, so Ricci is positive.`),
 bound+t` 由凹性得 ${why} 法向特征值已遍历全区间。以下符号对可变族限于上栏给定的样本参数。带权一阶矩关于 $c$ 严格递减，在 $\pm1$ 处判号得`+(f4?t` $c>1$，故 Ricci 正负兼有。`:t` $|c|<1$，故 Ricci 正定。`),[],example?eq(t`$${example}:\ \mathrm{Ric}>0$`):eq(f4?t`$c>1$`:t`$\mathrm{Ric}>0$`));
 const ends=t`$F(-a)=F(b)=0,\ F'(-a)=1,\ F'(b)=-1$. $R(-a)=N-ac,\ R(b)=N+bc$.`;
 put('odeTip',ends+t` The density vanishes to orders $a-1,b-1$ respectively. Insert the Taylor expansions in the integral, using the vanishing moment on the right.`,ends+t` 密度在两端分别按 $a-1,b-1$ 阶消失。代入积分式展开，右端使用全区间一阶矩为零。`,[],eq(t`$R(-a)=N-ac,\ R(b)=N+bc$`));

 const range=[t`$R''=-c^2F''>0$ in the interior, up to isolated zeros. Both extrema occur at endpoints if $|c|\le1$. Otherwise the minimum occurs at the unique solution of $F'=1/c$ and the maximum is the larger endpoint value. Numerical evaluation gives ${result}.`,t`内部除可能的孤立零点外有 $R''=-c^2F''>0$。若 $|c|\le1$，两个极值均在端点取得。否则最小值在 $F'=1/c$ 的唯一解处取得，最大值为两个端点值中较大者。数值代入得 ${result}。`];
 put('odeRange',...range,[],eq(result));
 const aux=t`$Q=\sum h_j^2,\ T=\sum h_j^3/Q,\ w=F'/F,\ Z=w-T$. $F'''=(c-\sum h_j)F''+2FQZ$, $Z'+(w+T)Z=F''/F+3(\sum h_j^4/Q-T^2)$.`;
 put('odeProof',aux+t` Differentiate the profile and use $h_j'=-h_j^2$. The variance term is nonnegative. On any component of $F''>0$, $Z$ starts nonnegative at an interior left boundary by the first identity. If the component begins at $-a$, convexity gives $w>1/(t+a)\ge T$. Hence $Z>0$ inside by the second identity, precluding an interior right boundary by the first. Convexity up to $b$ would give $w<-1/(b-t)\le T$, impossible. Analyticity and the different endpoint slopes now give strict concavity. The check script bounds exponentials by rational Taylor sums for the signs at $\pm1$.`,
 aux+t` 对剖面方程求导，使用 $h_j'=-h_j^2$。方差项非负。在 $F''>0$ 的任一连通分支，若左端为内点则第一式给出该处 $Z\ge0$。若从 $-a$ 开始，由凸性 $w>1/(t+a)\ge T$。第二式推出分支内 $Z>0$，第一式遂排除内点右端。若凸至 $b$，则 $w<-1/(b-t)\le T$，矛盾。再由解析性与两端斜率不同得严格凹。核查脚本用有理 Taylor 和对指数函数夹逼，在 $\pm1$ 处严格判号。`,[],['Concavity of the profile','剖面函数的凹性']);
 const K=t`$K_{s0}=-F''/2,\ K_{sj}=(Fh_j^2-F'h_j)/4$.`;
 put('odePlanes',K+t` These are the radial planes with the moment circle or a root direction, by the Jacobi equation for the stated lengths. The first is nonnegative. Full sectional extrema and all operator eigenvalues require additional orbit curvature data.`,
 K+t` 由所列长度的 Jacobi 方程得到径向与矩圆或各根方向的截面值，第一项非负。任意截面的全局极值与完整算子谱还需轨道曲率数据。`,[],eq(t`$K_{s0}=-F''/2$`));
 r.fields.range=['Atlas derivation. '+ri+' '+range[0],'本站推导。'+ri+range[1],[]];
 r.fields.ricci=['Atlas derivation. '+bound,'本站推导。'+bound,[]];
 AtlasBriefs[slug].range=eq(result);AtlasBriefs[slug].ricci=eq(t`$\min\operatorname{spec}\mathrm{Ric}^{\sharp}=(1-|c|)/2$`);
 if(!example)r.ric=f4?'mixed':'positive';
});
})();
