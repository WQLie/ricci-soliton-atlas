window.ATLAS_DATA.push(...[
  {
    id: 'SH01', slug: 'gaussian-shrinker',
    name: ['Gaussian shrinker', '高斯收缩子'],
    type: 'shrinking', dim: 'n ≥ 1', compact: false, kahler: null,
    space: 'ℝⁿ', spaceTex: String.raw`\mathbb{R}^{n}`,
    symmetry: 'O(n)', year: '—', authors: 'Classical',
    summary: [
      'The Euclidean metric with a quadratic potential is the flat model for gradient shrinkers. In even dimensions it is Kähler for the standard complex structure.',
      '欧氏度量配上二次势函数，给出了梯度收缩子的平坦模型。偶数维时，它关于标准复结构是 Kähler 的。'
    ],
    metric: [
      'With the minimum of f at the origin, the Hessian of f equals half the metric.',
      '取原点为势函数的极小点，f 的 Hessian 等于度量的一半。'
    ],
    formula: String.raw`g=\sum_{i=1}^{n}dx_i^2,\qquad f=\frac{|x|^2}{4}`,
    curvature: [
      'The full curvature tensor vanishes. In particular, Ric = 0 and R = 0.',
      '黎曼曲率张量恒为零，因而 Ric = 0，R = 0。'
    ],
    stability: [
      'The weighted Lichnerowicz operator acts componentwise by the drift Laplacian. Its quadratic form in Gaussian L² is nonpositive.',
      '加权 Lichnerowicz 算子逐分量作用为漂移 Laplace 算子，其在高斯加权 L² 空间中的二次型非正。'
    ],
    refs: [
      {label: 'Cao · Recent progress on Ricci solitons', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'Naff & Ozuch · Linear stability of the blowdown Ricci shrinker in 4D', url: 'https://arxiv.org/abs/2509.05470'}
    ],
    keywords: 'Euclidean flat Gaussian soliton 高斯 平坦 欧氏'
  },
  {
    id: 'SH02', slug: 'round-cylinder',
    name: ['Round cylinder', '圆柱收缩子'],
    type: 'shrinking', dim: 'n ≥ 3', compact: false, kahler: null,
    space: 'Sᵏ × ℝⁿ⁻ᵏ', spaceTex: String.raw`S^{k}\times\mathbb{R}^{n-k}`,
    symmetry: 'O(k+1) × O(n−k)', year: '—', authors: 'Classical',
    summary: [
      'A round sphere supplies the positive Ricci curvature and a Euclidean factor carries the potential. The sphere dimension satisfies 2 ≤ k < n.',
      '圆球因子提供正的 Ricci 曲率，势函数只依赖欧氏因子。球面维数满足 2 ≤ k < n。'
    ],
    metric: [
      'Use the unit round metric on the sphere and Euclidean coordinates z on the flat factor.',
      '下式中球面取单位圆球度量，z 为平坦因子上的欧氏坐标。'
    ],
    formula: String.raw`g=2(k-1)g_{S^k(1)}+|dz|^2,\qquad f=\frac{|z|^2}{4}`,
    curvature: [
      'R = k/2. Spherical planes have sectional curvature 1/[2(k−1)]. Mixed planes and planes tangent to the flat factor have curvature zero.',
      'R = k/2。球面因子内的截面曲率为 1/[2(k−1)]，混合截面与平坦因子内的截面曲率均为零。'
    ],
    stability: [
      'The weighted Lichnerowicz operator has a zero mode (z₁² − 2)gₛ, where gₛ is the spherical part of g. Colding and Minicozzi proved strong rigidity of these cylinders.',
      '记 gₛ 为度量的球面部分，则 (z₁² − 2)gₛ 是加权 Lichnerowicz 算子的零模。Colding 与 Minicozzi 证明了这类圆柱的强刚性。'
    ],
    refs: [
      {label: 'Petersen & Wylie · Rigidity of gradient Ricci solitons', url: 'https://arxiv.org/abs/0710.3174'},
      {label: 'Colding & Minicozzi · Singularities of Ricci flow and diffeomorphisms', url: 'https://arxiv.org/abs/2109.06240'}
    ],
    keywords: 'generalized cylinders rigid product 广义圆柱 刚性 乘积'
  },
  {
    id: 'SH03', slug: 'koiso-cao',
    name: ['Koiso–Cao', 'Koiso–Cao 收缩子'],
    type: 'shrinking', dim: '4', compact: true, kahler: true,
    space: 'Bl₁ ℂP²', spaceTex: String.raw`\operatorname{Bl}_{p}\mathbb{CP}^{2}`,
    symmetry: 'U(2)', year: '1990 / 1996', authors: 'N. Koiso, H.-D. Cao',
    summary: [
      'Koiso and Cao independently constructed this non-Einstein Kähler shrinker on the first Hirzebruch surface, the blow-up of the complex projective plane at one point.',
      'Koiso 与曹怀东分别在第一 Hirzebruch 曲面上构造了这个非 Einstein 的 Kähler 收缩子。该曲面由复射影平面在一点爆破得到。'
    ],
    metric: [
      'In anticanonical moment coordinates for g/2, the image is the trapezoid x, y ≥ −1 and −1 ≤ x + y ≤ 1. The potential is given up to a constant.',
      '取 g/2 的反典范矩坐标，矩像为梯形 x, y ≥ −1，−1 ≤ x + y ≤ 1。下式省略势函数的加法常数。'
    ],
    formula: String.raw`f=c(x+y),\qquad c\approx 0.52761952`,
    curvature: [
      'Ricci curvature is positive. The scalar curvature varies and has volume average 2.',
      'Ricci 曲率为正。标量曲率非常数，其体积平均值为 2。'
    ],
    stability: [
      'Linearly unstable for Perelman’s ν-functional by the Hall–Murphy criterion, since h¹˒¹ = 2.',
      '由 Hall–Murphy 判据，因 h¹˒¹ = 2，该解对 Perelman 的 ν 泛函线性不稳定。'
    ],
    refs: [
      {label: 'Cao · Recent progress on Ricci solitons', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'Hall · Computing Perelman’s ν-functional', url: 'https://arxiv.org/abs/0902.2805'},
      {label: 'Hall & Murphy · On the linear stability of Kähler-Ricci solitons', url: 'https://arxiv.org/abs/1008.1023'}
    ],
    keywords: 'Koiso Cao toric Fano F1 Hirzebruch del Pezzo CP2 blowup 曹怀东 复射影平面 爆破'
  },
  {
    id: 'SH04', slug: 'wang-zhu',
    name: ['Wang–Zhu', 'Wang–Zhu 收缩子'],
    type: 'shrinking', dim: '4', compact: true, kahler: true,
    space: 'Bl₂ ℂP²', spaceTex: String.raw`\operatorname{Bl}_{p,q}\mathbb{CP}^{2}`,
    symmetry: 'T²', year: '2004', authors: 'X.-J. Wang, X. Zhu',
    summary: [
      'Blowing up the complex projective plane at two distinct points gives a toric del Pezzo surface of degree seven. The Wang–Zhu existence theorem yields a non-Einstein Kähler shrinker on this surface.',
      '在复射影平面的两个不同点爆破，得到次数为 7 的环面型 del Pezzo 曲面。由 Wang–Zhu 存在性定理，该曲面上存在非 Einstein 的 Kähler 收缩子。'
    ],
    metric: [
      'In anticanonical moment coordinates for g/2, the image is the square [−1, 1]² cut by x + y ≤ 1. The potential is given up to a constant.',
      '取 g/2 的反典范矩坐标，矩像为正方形 [−1, 1]² 与半平面 x + y ≤ 1 的交。下式省略势函数的加法常数。'
    ],
    formula: String.raw`f=c(x+y),\qquad c\approx -0.43474766`,
    curvature: [
      'The scalar curvature is positive and nonconstant. Integrating R + Δf = 2 gives volume average 2.',
      '标量曲率为正且非常数。对 R + Δf = 2 积分可得其体积平均值为 2。'
    ],
    stability: [
      'Linearly unstable for Perelman’s ν-functional by the Hall–Murphy criterion, since h¹˒¹ = 3.',
      '由 Hall–Murphy 判据，因 h¹˒¹ = 3，该解对 Perelman 的 ν 泛函线性不稳定。'
    ],
    refs: [
      {label: 'Wang & Zhu · Kähler–Ricci solitons on toric manifolds with positive first Chern class', url: 'https://www.sciencedirect.com/science/article/pii/S0001870803002895'},
      {label: 'Hall · Computing Perelman’s ν-functional', url: 'https://arxiv.org/abs/0902.2805'},
      {label: 'Hall & Murphy · On the linear stability of Kähler-Ricci solitons', url: 'https://arxiv.org/abs/1008.1023'}
    ],
    keywords: 'Wang Zhu toric Fano del Pezzo CP2 blowup 王 朱 复射影平面 爆破'
  },
  {
    id: 'SH05', slug: 'fik',
    name: ['Feldman–Ilmanen–Knopf', 'Feldman–Ilmanen–Knopf 收缩子'],
    type: 'shrinking', dim: '4', compact: false, kahler: true,
    space: 'Bl₀ ℂ²', spaceTex: String.raw`\operatorname{Bl}_{0}\mathbb{C}^{2}`,
    symmetry: 'U(2)', year: '2003', authors: 'M. Feldman, T. Ilmanen, D. Knopf',
    summary: [
      'The four-dimensional blowdown shrinker lives on the total space of the tautological line bundle over ℂP¹. Its end is asymptotic to a metric cone.',
      '这个四维吹降收缩子定义在 ℂP¹ 上的重言线丛总空间上，其无穷远端渐近于度量锥。'
    ],
    metric: [
      'For r > 1 take a unit round coframe on S³ with η₁ along the Hopf fibers. The metric extends across the zero section at r = 1.',
      '在 r > 1 处取单位圆球 S³ 的正交归一余标架，η₁ 对应 Hopf 纤维方向。度量在 r = 1 处光滑延拓到零截面。'
    ],
    formula: String.raw`\begin{aligned}g&=4\left[\frac{dr^2}{F}+r^2(F\eta_1^2+\eta_2^2+\eta_3^2)\right]\\ F&=\frac{(r^2-1)(r^2+\sqrt{2}-1)}{\sqrt{2}\,r^4},\quad f=\sqrt{2}\,r^2\end{aligned}`,
    curvature: [
      'R = (2 − √2)/r² is positive and decays quadratically. The Ricci tensor has eigenvalues of both signs.',
      '标量曲率 R = (2 − √2)/r² 为正，并按二次反比衰减。Ricci 张量同时有正、负特征值。'
    ],
    stability: [
      'Naff and Ozuch proved strict linear stability in the sense of Cao–Hamilton–Ilmanen, modulo scaling and diffeomorphisms.',
      'Naff 与 Ozuch 证明了该解在去掉缩放和微分同胚方向后，具有 Cao–Hamilton–Ilmanen 意义下的严格线性稳定性。'
    ],
    refs: [
      {label: 'Feldman, Ilmanen & Knopf · Rotationally symmetric shrinking and expanding gradient Kähler-Ricci solitons', url: 'https://doi.org/10.4310/jdg/1090511686'},
      {label: 'Naff & Ozuch · Linear stability of the blowdown Ricci shrinker in 4D', url: 'https://arxiv.org/abs/2509.05470'}
    ],
    keywords: 'FIK blowdown O(−1) O(-1) conical blowup C2 吹降 爆破 渐近锥'
  },
  {
    id: 'SH06', slug: 'bccd',
    name: ['Bamler–Cifarelli–Conlon–Deruelle', 'Bamler–Cifarelli–Conlon–Deruelle 收缩子'],
    type: 'shrinking', dim: '4', compact: false, kahler: true,
    space: 'Blₚ(ℂP¹ × ℂ)', spaceTex: String.raw`\operatorname{Bl}_{p}(\mathbb{CP}^{1}\times\mathbb{C})`,
    symmetry: 'T²', year: '2024', authors: 'R. Bamler, C. Cifarelli, R. Conlon, A. Deruelle',
    summary: [
      'This complete Kähler shrinker arises as a rescaling limit of Kähler–Ricci flow. Blowing up a point of the complex cylinder produces a nonproduct example.',
      '这个完备 Kähler 收缩子是 Kähler–Ricci 流的缩放极限。其底流形由复圆柱在一点爆破得到，度量不具有乘积结构。'
    ],
    metric: [
      'In anticanonical moment coordinates for g/2, the image is given by −1 ≤ x ≤ 1, y ≥ −1 and x + y ≥ −1. The potential is given up to a constant.',
      '取 g/2 的反典范矩坐标，矩像由 −1 ≤ x ≤ 1，y ≥ −1 和 x + y ≥ −1 给出。下式省略势函数的加法常数。'
    ],
    formula: String.raw`f=a(x+2y),\qquad a\approx 0.64379776`,
    curvature: [
      'Scalar curvature is positive and bounded, and does not tend uniformly to zero at infinity.',
      '标量曲率为正且有界，在无穷远处不一致趋于零。'
    ],
    stability: [
      'Naff and Ozuch proved linear instability in the sense of Cao–Hamilton–Ilmanen.',
      'Naff 与 Ozuch 证明了该解在 Cao–Hamilton–Ilmanen 意义下线性不稳定。'
    ],
    refs: [
      {label: 'Bamler et al. · A new complete two-dimensional shrinking gradient Kähler-Ricci soliton', url: 'https://arxiv.org/abs/2206.10785'},
      {label: 'Wang & Zhu · Singular Kähler-Ricci solitons and complete gradient shrinking Kähler-Ricci solitons on non-compact manifolds', url: 'https://arxiv.org/abs/2611.21051'},
      {label: 'Naff & Ozuch · Linear stability and instability of Kähler Ricci solitons', url: 'https://arxiv.org/abs/2511.15885'}
    ],
    keywords: 'BCCD toric cylinder CP1 blowup 圆柱 爆破'
  }
]);
