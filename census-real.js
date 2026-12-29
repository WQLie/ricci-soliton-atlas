(() => {
  const r = String.raw;
  const arxiv = (label, id, page) => ({label, url: 'https://arxiv.org/pdf/' + id + (page ? '#page=' + page : '')});
  const ak = arxiv('Angenent & Knopf · Ricci solitons, conical singularities, and nonuniqueness · Main Theorem, Theorems B–C, §3.1, Appendix A', '1909.08087');
  const asymptotics = arxiv('Angenent & Knopf · Lemmas 12.1.4, 14.4.2 and 15.2.1', '1909.08087',39);
  const lower = arxiv('Chow, Lu & Yang · A lower bound for the scalar curvature of noncompact nonflat Ricci shrinkers · Theorem 1', '1102.0548');
  const finite = arxiv('Yudowitz · Semi-Continuity of the Morse Index for Ricci Shrinkers · Theorem 3.3, (3.4)–(3.5), Definition 3.6', '2408.10751',15);
  const warped = arxiv('M. A. R. de Moura Horácio · On Ricci solitons whose level hypersurfaces have parallel second fundamental form · Lemma 2.1', '2610.11209',6);
  const models = arxiv('Stolarski · Closed Ricci Flows with Singularities Modeled on Asymptotically Conical Shrinkers · Theorem 1.1', '2202.03386',2);
  const draft = 'https://github.com/WQLie/ricci4-shrinker';

  window.CENSUS.push({
    slug:'buttsworth-wood', name:['Buttsworth–Wood flag bundle','Buttsworth–Wood 旗流形上的射影丛'],
    space:r`\mathrm{SU}(3)\times_{T^2}\mathbb{CP}^{1}`, dim:'8', fits:'8',
    kahler:false, compact:true, ric:'mixed', symmetry:'PSU(3) × S¹',
    authors:'Timothy Buttsworth, Henry Wood', year:'2026', status:'preprint',
    keywords:'BW flag bundle cohomogeneity one two-sided shooting interval arithmetic Kähler Dancer Wang 旗流形 双端打靶 余齐性一',
    summary:[
      r`On the full flag manifold $B=\mathrm{SU}(3)/T^2$ take $L^2=K_B$. The simply connected bundle $\mathbb P(\mathcal O\oplus L)$ admits both this nowhere locally Kähler metric and a Dancer–Wang Kähler shrinker.`,
      r`在全旗流形 $B=\mathrm{SU}(3)/T^2$ 上取 $L^2=K_B$。单连通射影丛 $\mathbb P(\mathcal O\oplus L)$ 上既有这个处处非局部 Kähler 的度量，也有 Dancer–Wang 的 Kähler 收缩子。`
    ],
    metric:[
      r`A circle collapses onto a copy of $B$ at each endpoint. Here $\theta$ is its connection and $Q_{ij}$ is the negative Killing form on the indicated root plane. The formula doubles the paper’s metric to set $\lambda=1/2$, retaining its coordinate $t$.`,
      r`两端各有一个圆纤维塌缩到一份 $B$。$\theta$ 是圆丛联络，$Q_{ij}$ 是相应根平面上的负 Killing 型。下式把原文度量乘以 2，使 $\lambda=1/2$，并沿用原文的坐标 $t$。`
    ],
    formula:r`g=2\big[dt^2+f_0^2\theta^2+f_1^2Q_{13}+f_2^2(Q_{12}+Q_{23})\big],\qquad f=u(t)`,
    fields:{
      scalar:[
        r`At either singular orbit, the normal Hessian has two equal eigenvalues and the tangential Hessian vanishes. Tracing gives $R=4-u''$, hence $R(0)\simeq1.70384$ and $R(T)\simeq6.33842$ from the shooting data.`,
        r`在两个奇异轨道上，势的法向 Hessian 有两个相同的特征值，切向 Hessian 为零。取迹得 $R=4-u''$，由打靶数据算出 $R(0)\simeq1.70384$，$R(T)\simeq6.33842$。`,[1,2]
      ],
      ricci:[
        r`At both endpoints the Ricci eigenvalues are $\tfrac12$ (multiplicity 6) and $(1-u'')/2$ (multiplicity 2), with $u''(0)\simeq2.296157$ and $u''(T)\simeq-2.338420$. Thus Ricci has mixed signs on the first section and is positive definite on the second.`,
        r`两端 Ricci 特征值均为 $\tfrac12$（6 重）与 $(1-u'')/2$（2 重），其中 $u''(0)\simeq2.296157$，$u''(T)\simeq-2.338420$。所以第一截面上 Ricci 正负兼有，第二截面上正定。`,[1,2]
      ],
      sectional:[
        r`Both signs occur at $t=0$ by the Ricci eigenvalues. At the matching orbit $t=T_L$ every plane containing the unit normal has $K\ge 10537/(2\cdot10^6)$ after rescaling Table 5.`,
        r`由 Ricci 特征值可知 $t=0$ 处截面曲率正负兼有。在匹配轨道 $t=T_L$，把表 5 的结果换算到当前尺度，所有含单位法向量的平面均满足 $K\ge10537/(2\cdot10^6)$。`,[2,3]
      ],
      rigidity:[
        r`The normal Ricci eigenvalue is simple at the matching orbit, and the normal Jacobi operator is positive there. Analyticity extends the obstructions to parallel complex structures and local product splittings to every open set.`,
        r`匹配轨道的法向 Ricci 特征值是单重的，法向 Jacobi 算子正定。结合解析性，可在每个非空开集上排除平行复结构及非平凡的局部乘积分解。`,[3]
      ],
      stability:[
        r`With $T_L$ fixed the authors prove $\|I-CDF\|_\infty<1$ on a seven-parameter box. This gives an invertible matching Jacobian and local uniqueness in the reduced shooting problem only. The full $\nu$-index and nullity require a separate analysis.`,
        r`固定 $T_L$ 后，作者在七维参数盒上证明 $\|I-CDF\|_\infty<1$。这只给出约化打靶问题中匹配映射的导数可逆及局部唯一性。完整的 $\nu$ 指标和零度仍需另行分析。`,[2]
      ]
    },
    sources:[
      arxiv('Buttsworth & Wood · A compact non-Kähler shrinking Ricci soliton · Main Theorem, (6)–(12), Proposition 3.1, §3.2','2611.20552',2),
      arxiv('Buttsworth & Wood · Table 1, (42), Theorem 4.3, Corollary 4.4 and Remark 4.5','2611.20552',13),
      arxiv('Buttsworth & Wood · Propositions 5.1–5.2, Remark 5.3, Table 5, Lemma 5.4 and Proposition 5.6','2611.20552',22)
    ]
  },
  {
    slug:'li-two-point-blowup', name:['Li’s four-dimensional candidate','Wen-Qi Li 的四维候选收缩子'],
    space:r`\mathbb{CP}^2\#2\overline{\mathbb{CP}}^{\,2}`, dim:'4', fits:'4',
    kahler:false, compact:true, symmetry:'T² ⋊ ℤ₂',
    authors:'Wen-Qi Li', year:'2026', status:'candidate',
    keywords:'Li Wen-Qi WQLie torus action two point blow-up pentagon compact cohomogeneity two Wang Zhu CLW 五边形 余齐性二 两点爆破 工作稿',
    summary:[
      r`The public working draft of 28 December 2026 proposes a locally irreducible, nowhere locally Kähler shrinker on the two-point blow-up. All bounds here are conditional on its computer-assisted argument, which the atlas has not independently verified.`,
      r`2026 年 12 月 28 日的公开工作稿提出一个两点爆破上的候选收缩子，声称局部不可约且处处非局部 Kähler。下列界以该稿的计算机辅助论证成立为前提，图谱尚未独立核验。`
    ],
    metric:[
      r`The orbit space is a pentagon with successive collapsing circles $e_1,e_1+e_2,e_2,e_1,e_2$. Reversing both angles eliminates the cross terms. We double the draft metric $g_D$ to obtain $\lambda=1/2$ and retain the additive constant of its potential.`,
      r`轨道空间为五边形，沿五条边依次塌缩的圆由 $e_1,e_1+e_2,e_2,e_1,e_2$ 生成。同时反转两个角变量消去交叉项。将稿中度量 $g_D$ 乘以 2 以取 $\lambda=1/2$，保留势的原加法常数。`
    ],
    formula:r`g=2g_D=2\big(G_{ij}(x)\,dx^i dx^j+H_{ij}(x)\,d\theta^i d\theta^j\big),\qquad f=f(x)`,
    fields:{
      scalar:[
        r`The draft’s $Q=0$ and the trace equation would give $R+|\nabla f|^2=2+f$. At torus fixed points $df=0$, so the bounds in §8 imply $2.649100<R(p_0)<2.649103$ and $1.407460<R(p_2)<1.407464$.`,
        r`若稿中 $Q=0$ 及收缩子方程成立，取迹得 $R+|\nabla f|^2=2+f$。环面不动点处 $df=0$，故由第 8 节的势函数界可推出 $2.649100<R(p_0)<2.649103$，$1.407460<R(p_2)<1.407464$。`,[1,2]
      ],
      volume:[
        r`The reported interval $139.6983<\operatorname{Vol}_{g_D}<139.6986$ would give $558.7932<\operatorname{Vol}_g<558.7944$ in this normalization.`,
        r`工作稿给出 $139.6983<\operatorname{Vol}_{g_D}<139.6986$。换算至图谱尺度，体积应满足 $558.7932<\operatorname{Vol}_g<558.7944$。`,[1,2]
      ],
      spectrum:[
        r`The draft reports $\operatorname{spec}(\mathcal A)\cap[-0.03,0.03]=\varnothing$ on invariant tensor–scalar pairs at the approximation, in its original scale. This auxiliary gap does not determine the $\nu$-index or nullity of the proposed exact metric.`,
        r`在原稿尺度下，作者报告近似解处的辅助算子 $\mathcal A$ 限制到不变的张量与函数对后，满足 $\operatorname{spec}(\mathcal A)\cap[-0.03,0.03]=\varnothing$。该谱隙不能确定候选精确度量的 $\nu$ 指标或零度。`,[1,2]
      ],
      rigidity:[
        r`The proposed bound $\operatorname{osc} f>1.24$ excludes an Einstein metric. A Kähler shrinker at this scale has volume $8\pi^2 c_1^2$, whereas the proposed interval lies strictly between $56\pi^2$ and $64\pi^2$.`,
        r`若 $\operatorname{osc}f>1.24$，即可排除 Einstein 度量。该尺度的 Kähler 收缩子体积为 $8\pi^2 c_1^2$，而候选体积严格介于 $56\pi^2$ 与 $64\pi^2$ 之间。`,[1,2]
      ],
      use:[
        r`If confirmed, the candidate would give a third metric on this smooth manifold alongside the Wang–Zhu Kähler shrinker and the Chen–LeBrun–Weber Einstein metric.`,
        r`若得到确认，此例将与 Wang–Zhu 的 Kähler 收缩子、Chen–LeBrun–Weber 的 Einstein 度量一起，给出同一光滑流形上的三种不同度量。`,[1,2]
      ]
    },
    sources:[
      {label:'Wen-Qi Li · A compact non-Kähler gradient shrinking Ricci soliton in dimension four · Working draft and verification package', url:draft},
      {label:'Wen-Qi Li · Working draft · Theorem 1.1, §2, Propositions 4.2, 5.1 and 8.1', url:draft+'/blob/c9c9d3a9c2520b0f7471ed96067f97a3e893ffcf/Ricci4_Shrinker.pdf'}
    ]
  },
  {
    slug:'angenent-knopf', name:['Angenent–Knopf double warps','Angenent–Knopf 双重翘曲收缩子'],
    space:r`S^p\times\mathbb R^{q+1}`, dim:'5–9', fits:'5,6,7,8,9',
    kahler:false, compact:false, end:'cone', ric:'mixed', symmetry:'SO(p+1) × SO(q+1)',
    authors:'Sigurd B. Angenent, Dan Knopf', year:'2022',
    keywords:'AK Böhm Ricci flat cone nonuniqueness cohomogeneity one doubly warped AC 双重翘曲 渐近锥 非唯一性 余齐性一',
    summary:[
      r`Each of the 15 ordered pairs $p,q\ge2$ with $d=p+q\le8$ yields a sequence of complete shrinkers of dimension $d+1$. The $S^p$ factor survives at the origin and $S^q$ collapses.`,
      r`取 $p,q\ge2$ 且 $d=p+q\le8$。共 15 组有序参数，每组都给出一列 $d+1$ 维完备收缩子。在原点 $S^p$ 保持正半径，$S^q$ 塌缩。`
    ],
    metric:[
      r`Use geodesic distance $s$ from the zero section in the scale $\lambda=1/2$. Smooth filling requires $a$ odd with $a'(0)=1$, while $b,f$ are even and $b(0)>0$. Both sphere metrics have unit sectional curvature.`,
      r`取 $\lambda=1/2$ 尺度下到零截面的距离 $s$。光滑填充要求 $a$ 奇延拓且 $a'(0)=1$，$b,f$ 偶延拓且 $b(0)>0$。两个球面的标准度量均取截面曲率 1。`
    ],
    formula:r`g=ds^2+a(s)^2g_{S^q}+b(s)^2g_{S^p},\qquad f=f(s)`,
    fields:{
      infinity:[
        r`Write $A=\lim a/s$ and $B=\lim b/s$. The link is $(S^q,A^2g_{S^q})\times(S^p,B^2g_{S^p})$. Along the sequence $(A^2,B^2)\to((q-1)/(d-1),(p-1)/(d-1))$, the parameters of the Ricci-flat cone.`,
        r`记 $A=\lim a/s$，$B=\lim b/s$。锥截面是 $(S^q,A^2g_{S^q})\times(S^p,B^2g_{S^p})$。沿序列有 $(A^2,B^2)\to((q-1)/(d-1),(p-1)/(d-1))$，即 Ricci 平坦锥的参数。`,[1,2]
      ],
      scalar:[
        r`Tracing the cone curvature gives $s^2R\to C=q(q-1)/A^2+p(p-1)/B^2-d(d-1)$. For every smooth member $C>0$ by the lower bound of Chow–Lu–Yang, even though $C\to0$ along the sequence.`,
        r`对锥的曲率取迹得 $s^2R\to C=q(q-1)/A^2+p(p-1)/B^2-d(d-1)$。由 Chow–Lu–Yang 的下界，每一个光滑例子均有 $C>0$，而沿整列收缩子 $C\to0$。`,[1,2,3]
      ],
      ricci:[
        r`Differentiating the asymptotics gives $R'\sim-2C/s^3$ and $f'\sim s/2$. Thus $\operatorname{Ric}_{ss}=R'/(2f')\sim-2C/s^4$ and the positive scalar curvature forces a positive tangential eigenvalue far out.`,
        r`由可微的渐近展开得 $R'\sim-2C/s^3$ 及 $f'\sim s/2$。故 $\operatorname{Ric}_{ss}=R'/(2f')\sim-2C/s^4$，而标量曲率为正，所以在远端还存在正的切向特征值。`,[1,2,3]
      ],
      sectional:[
        r`For $w=a,b$, radial and same-sphere planes have $K=-w''/w$ and $K=(1-(w')^2)/w^2$, respectively. A plane mixing the two spheres has $K=-a'b'/(ab)\sim-1/s^2$.`,
        r`对 $w=a,b$，径向平面和同一球面内的切平面分别有 $K=-w''/w$ 和 $K=(1-(w')^2)/w^2$。跨两个球面的混合平面满足 $K=-a'b'/(ab)\sim-1/s^2$。`,[1,2]
      ],
      volume:[
        r`Dividing the link volume by that of the unit $d$-sphere gives $\operatorname{AVR}=A^q B^p |S^q|\,|S^p|/|S^d|$.`,
        r`将锥截面体积除以单位 $d$ 维球面体积，得到 $\operatorname{AVR}=A^q B^p |S^q|\,|S^p|/|S^d|$。`,[1,2]
      ],
      spectrum:[
        r`Curvature is bounded by smoothness at the core and quadratic decay at infinity. Thus $-(\Delta_f+2\mathrm{Rm})$ on weighted square-integrable symmetric tensors has discrete spectrum of finite multiplicity tending to $+\infty$.`,
        r`零截面附近的光滑性和远端曲率的二次衰减保证曲率有界。因此加权平方可积对称张量上的 $-(\Delta_f+2\mathrm{Rm})$ 具有离散谱，各特征值的重数有限，特征值趋于 $+\infty$。`,[1,2,4]
      ],
      index:[
        r`The reduced positive index is finite for each member. The multiplicity of forward Ricci flows in Theorem C counts expanding continuations and does not give this index.`,
        r`每个例子的约化正指标均有限。定理 C 中的重数统计由膨胀子给出的向前延拓，不能用来确定该指标。`,[1,4]
      ],
      nullity:[
        r`The reduced weighted kernel is finite-dimensional by the discrete spectrum.`,
        r`由离散谱可知，约化加权核为有限维。`,[4]
      ],
      use:[
        r`For every $k$, one can choose a member whose singular cone admits at least $k$ expanding continuations on each of the two fillings. Stolarski also realizes every such shrinker as a singularity model of a Ricci flow on a closed manifold.`,
        r`给定 $k$，可选取一例，其奇异锥在两种填充拓扑上各有至少 $k$ 种膨胀延拓。Stolarski 还证明，可将每个这样的收缩子实现为闭流形上 Ricci 流的奇点模型。`,[1,5]
      ]
    },
    sources:[ak,asymptotics,lower,finite,models]
  },
  {
    slug:'ak-einstein-fiber', name:['Angenent–Knopf with an Einstein factor','Angenent–Knopf 的 Einstein 因子推广'],
    space:r`N^p\times\mathbb R^{q+1}`, dim:'7–9', fits:'7,8,9',
    kahler:false, compact:false, end:'cone', ric:'mixed', symmetry:'SO(q+1) × Isom(N,h)',
    authors:'Angenent–Knopf (corollary)', year:'2022',
    keywords:'AK nonround Einstein factor warping del Pezzo degree four Kähler Einstein moduli product instability 推论 非圆 Einstein 因子 双重翘曲 可积变形 模空间',
    summary:[
      r`As a direct consequence of the warped equations, one can replace the surviving sphere by any closed $(N^p,h)$ with $\operatorname{Ric}_h=(p-1)h$. We list the new cases of nonconstant sectional curvature, so $p\ge4$, $q\ge2$, $d=p+q\le8$. In dimensions $p=2,3$ only spherical space forms occur.`,
      r`由翘曲方程直接推出。把不塌缩的球面换成任一满足 $\operatorname{Ric}_h=(p-1)h$ 的闭流形 $(N^p,h)$。此处收录截面曲率非常数的新情形，故 $p\ge4$，$q\ge2$，$d=p+q\le8$。因子维数 $p=2,3$ 时仅得到球面空间形式。`
    ],
    metric:[
      r`Retain the original profiles $a,b,f$. Only the Ricci tensor of $h$ enters the soliton equations, and $b$ is even with $b(0)>0$. The smooth collapse of $S^q$, completeness and conical end are preserved.`,
      r`沿用球面构造的 $a,b,f$。收缩子方程中仅需 $h$ 的 Ricci 张量，且 $b$ 为偶函数，$b(0)>0$。故 $S^q$ 的光滑塌缩、完备性和渐近锥端都得到保留。`
    ],
    formula:r`g=ds^2+a(s)^2g_{S^q}+b(s)^2h,\qquad f=f(s)`,
    fields:{
      ricci:[
        r`On $TN$ the Ricci eigenvalue is $(p-1)(1-(b')^2)/b^2-b''/b-q\,a'b'/(ab)$. The radial and spherical blocks are unchanged. The radial eigenvalue is negative sufficiently far out.`,
        r`$TN$ 方向的 Ricci 特征值为 $(p-1)(1-(b')^2)/b^2-b''/b-q\,a'b'/(ab)$。径向及球面方向的分块不变，径向特征值在充分远处为负。`,[1,2,3,4]
      ],
      scalar:[
        r`The profile $R(s)$ is identical to that of the round-factor solution with the same $a,b$. With $A=\lim a/s$, $B=\lim b/s$ we have $s^2R\to q(q-1)/A^2+p(p-1)/B^2-d(d-1)>0$.`,
        r`$R(s)$ 与相同 $a,b$ 对应的球面构造完全一致。记 $A=\lim a/s$，$B=\lim b/s$，则 $s^2R\to q(q-1)/A^2+p(p-1)/B^2-d(d-1)>0$。`,[1,2,3,4]
      ],
      sectional:[
        r`For a plane $\sigma\subset TN$, $K_g(\sigma)=(K_h(\sigma)-(b')^2)/b^2$. On mixed $S^q$–$N$ planes $K_g=-a'b'/(ab)$. Hence sectional curvature detects geometry lost by the Ricci contraction.`,
        r`对 $\sigma\subset TN$ 有 $K_g(\sigma)=(K_h(\sigma)-(b')^2)/b^2$，而 $S^q$ 与 $N$ 的混合平面有 $K_g=-a'b'/(ab)$。因此截面曲率能区分 Ricci 缩并后消失的几何信息。`,[1,4,7]
      ],
      infinity:[
        r`The cone link is $(S^q,A^2g_{S^q})\times(N,B^2h)$. Its limiting Einstein parameters along the sequence agree with those for round factors.`,
        r`锥截面是 $(S^q,A^2g_{S^q})\times(N,B^2h)$。沿序列趋近的 Einstein 参数与圆球面构造相同。`,[1,2,4]
      ],
      volume:[
        r`The link volume gives $\operatorname{AVR}=A^q B^p|S^q|\operatorname{Vol}_h(N)/|S^d|$.`,
        r`由锥截面体积得到 $\operatorname{AVR}=A^q B^p |S^q|\operatorname{Vol}_h(N)/|S^d|$。`,[1,4]
      ],
      entropy:[
        r`Normalize $R+|\nabla f|^2=f$. The weighted volume changes only by the ratio of factor volumes, so $\nu_N-\nu_{S^p}=\log(\operatorname{Vol}_h(N)/|S^p|)$ for fixed profiles.`,
        r`取 $R+|\nabla f|^2=f$。固定翘曲函数后，加权体积只差因子体积比，故 $\nu_N-\nu_{S^p}=\log(\operatorname{Vol}_h(N)/|S^p|)$。`,[1,4,6]
      ],
      stability:[
        r`For a product of $\ell\ge2$ Einstein factors, let $k$ be a parallel trace-free relative rescaling of their metrics. Then $H=b^2k$ satisfies $\operatorname{div}_fH=0$ and $\langle H,\operatorname{Ric}\rangle=0$. The warped formulas give $2\mathrm{Rm}(H,H)-|\nabla H|^2=2(p-1)|H|^2/b^2$, a positive test in the weighted form.`,
        r`当 $N$ 是 $\ell\ge2$ 个 Einstein 因子的乘积时，取各因子度量的平行无迹相对缩放 $k$。则 $H=b^2k$ 满足 $\operatorname{div}_fH=0$ 和 $\langle H,\operatorname{Ric}\rangle=0$。由翘曲公式得 $2\mathrm{Rm}(H,H)-|\nabla H|^2=2(p-1)|H|^2/b^2$，故加权二次型在此方向为正。`,[4,5,7]
      ],
      index:[
        r`For this product subfamily the $\ell-1$ independent trace-free rescalings give $\operatorname{ind}_\nu\ge\ell-1$. Radial cutoffs preserve both constraints and their energy cost tends to zero. In particular $N=S^2\times S^2$, $q=2$ gives an unstable seven-dimensional example.`,
        r`对上述乘积子族，$\ell-1$ 个独立无迹缩放给出 $\operatorname{ind}_\nu\ge\ell-1$。径向截断保持两个约束，截断能量趋于零。例如 $N=S^2\times S^2$、$q=2$ 给出一个不稳定的七维例子。`,[2,4,5,7]
      ],
      integrability:[
        r`Every smooth path of normalized Einstein metrics $h_t$ gives a path of exact shrinkers with tangent $b^2\dot h_0$. Thus deformations obtained by differentiating such paths are integrable. This does not classify the entire kernel.`,
        r`任意一条归一化 Einstein 度量的光滑路径 $h_t$ 都给出一条精确收缩子路径，切向量为 $b^2\dot h_0$。因此由这些路径导出的变形可积，整个核的分类仍需进一步分析。`,[1,4]
      ],
      rigidity:[
        r`Where $a'b'\ne0$, mixed curvature endomorphisms generate the rotations of the tangent space of the distance level. A parallel complex structure would have to preserve their common kernel, a real line. The radial line is itself nonparallel. Analyticity makes these points dense, excluding both local Kähler structures and local product splittings.`,
        r`在 $a'b'\ne0$ 处，混合曲率算子生成等距超曲面切空间上的全部旋转。平行复结构必须保持公共核这一实直线，而径向直线本身也不平行。由解析性，这些点稠密，故排除了局部 Kähler 结构和局部乘积分解。`,[1,2,4]
      ],
      use:[
        r`For $p=4,q=2$ take $N=\mathbb{CP}^2\#5\overline{\mathbb{CP}}^{\,2}$ with its two complex parameters of Kähler–Einstein metrics. Local irreducibility fixes $f$ up to a constant. At fixed profiles its unique four-dimensional critical component recovers $b(0)^2h$. Nonisometric factors thus yield nonisometric shrinkers.`,
        r`取 $p=4,q=2$，令 $N=\mathbb{CP}^2\#5\overline{\mathbb{CP}}^{\,2}$，其 Kähler–Einstein 度量有两个复模参数。局部不可约性使势至多差一个常数。固定翘曲函数后，势临界集的唯一四维分支带有度量 $b(0)^2h$。因此不等距的因子给出不等距的收缩子。`,[1,2,4,8]
      ]
    },
    sources:[
      ak,asymptotics,lower,warped,finite,
      arxiv('Y. Li & B. Wang · Heat kernel on Ricci shrinkers · (1.2)–(1.3), Theorem 1.1','1901.05691',2),
      arxiv('Kröncke · Stable and unstable Einstein warped products · (2.3)–(2.4), (2.7)–(2.9)','1507.01782',4),
      arxiv('LeBrun · Einstein Metrics, Harmonic Forms, and Symplectic Four-Manifolds · Del Pezzo moduli, p. 4','1408.1078',4)
    ]
  });
})();

