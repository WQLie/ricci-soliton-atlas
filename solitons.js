window.ATLAS_DATA.push(...[
  {
    id: 'ST01', slug: 'hamilton-cigar', type: 'steady',
    name: ['Hamilton cigar', 'Hamilton 雪茄'],
    dim: '2', compact: false, kahler: true,
    space: 'ℝ²', spaceTex: String.raw`\mathbb{R}^2`, symmetry: 'SO(2)',
    year: '1988', authors: 'Richard S. Hamilton',
    summary: [
      'The length of a circle at distance s from the tip is 2π tanh s. The end approaches a cylinder of circumference 2π.',
      '距顶点 s 的测地圆周长为 2π tanh s，末端渐近于周长为 2π 的圆柱。'
    ],
    metric: [
      'In Euclidean polar coordinates, s = arsinh r. The tip scalar curvature is normalized to 4.',
      '用欧氏极径 r 表示测地距离 s = arsinh r，顶点标量曲率归一化为 4。'
    ],
    formula: String.raw`g=ds^2+\tanh^2 s\,d\theta^2,\qquad f=-2\log\cosh s`,
    curvature: [
      'R = 2K = 4 sech² s, with exponential decay along the end.',
      'R = 2K = 4 sech² s，在无穷远处指数衰减。'
    ],
    stability: [
      'Under the hypotheses of Ma–Witt, Theorem 2, Ricci flow subconverges to a cigar modulo diffeomorphisms.',
      '在 Ma–Witt 定理 2 的初始度量条件下，Ricci 流经微分同胚拉回后有子列收敛到雪茄孤立子。'
    ],
    refs: [
      {label: 'H.-D. Cao · Recent Progress on Ricci Solitons, Example 1.4', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'L. Ma & I. Witt · Stability of cigar soliton, Theorem 2', url: 'https://arxiv.org/abs/1112.6073'}
    ],
    keywords: 'cigar soliton Hamilton 汉密尔顿 雪茄孤立子'
  },
  {
    id: 'ST02', slug: 'bryant', type: 'steady',
    name: ['Bryant steady soliton', 'Bryant 稳态孤立子'],
    dim: 'n ≥ 3', compact: false, kahler: false,
    space: 'ℝⁿ', spaceTex: String.raw`\mathbb{R}^n`, symmetry: 'SO(n)',
    year: '—', authors: 'Robert L. Bryant',
    summary: [
      'At large geodesic distance s the radius of a spherical orbit grows like √s. The volume of a ball of radius s grows like s raised to the power (n + 1)/2.',
      '当测地距离 s 充分大时，球面轨道半径与 √s 同阶，测地球体积与 s 的 (n + 1)/2 次方同阶。'
    ],
    metric: [
      'Set R(0) = 1 at the tip. Smoothness gives a(0) = 0, a′(0) = 1 and f′(0) = 0. The radial equation is shown below.',
      '取顶点标量曲率 R(0) = 1。光滑性给出 a(0) = 0、a′(0) = 1 和 f′(0) = 0。下式给出径向方程。'
    ],
    formula: String.raw`g=ds^2+a(s)^2g_{S^{n-1}},\qquad f''=(n-1)\frac{a''}{a}`,
    curvature: [
      'All sectional curvatures are positive. The scalar curvature decays like 1/s.',
      '所有截面曲率均为正，标量曲率按 1/s 的阶衰减。'
    ],
    stability: [
      'Dynamically stable for perturbations satisfying Deruelle’s hypotheses (Corollary 1.7).',
      '对满足 Deruelle 论文中扰动条件的初值，具有动力学稳定性（推论 1.7）。'
    ],
    refs: [
      {label: 'H.-D. Cao · Recent Progress on Ricci Solitons, Example 1.5', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons, Corollary 1.7', url: 'https://arxiv.org/abs/1404.2390'}
    ],
    keywords: 'rotationally symmetric Bryant soliton 旋转对称'
  },
  {
    id: 'ST03', slug: 'cao-steady', type: 'steady',
    name: ['Cao steady soliton', 'Cao 稳态孤立子'],
    dim: '2m, m ≥ 2', compact: false, kahler: true,
    space: 'ℂᵐ', spaceTex: String.raw`\mathbb{C}^m`, symmetry: 'U(m)',
    year: '1996', authors: 'Huai-Dong Cao',
    summary: [
      'On large geodesic spheres the Hopf circles have bounded length while the diameter of the projective base grows like the square root of the distance.',
      '在大测地球面上，Hopf 纤维的周长保持有界，复射影底空间的直径随测地距离的平方根增长。'
    ],
    metric: [
      'Write t = log |z|², ω = (i/2)∂∂̄u(t) and φ = u′. Choose φ ∼ eᵗ as t → −∞ and use the scale fixed by the equation below.',
      '令 t = log |z|²、ω = (i/2)∂∂̄u(t)、φ = u′。取 t → −∞ 时 φ ∼ eᵗ，尺度由下式固定。'
    ],
    formula: String.raw`\varphi^{m-1}e^{\varphi}\varphi'=e^{mt},\qquad f=-\varphi`,
    curvature: [
      'Sectional curvature is positive. Here R(0) = 4m and R decays like the reciprocal of the distance.',
      '截面曲率为正。该尺度下 R(0) = 4m，标量曲率按测地距离倒数的阶衰减。'
    ],
    stability: [
      'The linear stability theorem for steady gradient Kähler–Ricci solitons in the Lavoyer–Thompson preprint applies here.',
      'Lavoyer–Thompson 预印本中关于稳态梯度 Kähler–Ricci 孤立子的线性稳定性定理适用于此例。'
    ],
    refs: [
      {label: 'H.-D. Cao · Recent Progress on Ricci Solitons, Example 1.6(a)', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'R. J. Conlon & A. Deruelle · Steady gradient Kähler–Ricci solitons on crepant resolutions, §2.2.3', url: 'https://perso.imj-prg.fr/alix-deruelle/wp-content/uploads/deruelle-pub/steadies/master2.pdf'},
      {label: 'L. Lavoyer & A. Thompson · Linear Stability of Steady and Expanding Kähler-Ricci Solitons', url: 'https://arxiv.org/abs/2609.21472'}
    ],
    keywords: '曹怀东 Cao Kähler Ricci soliton Hopf'
  },
  {
    id: 'EX01', slug: 'gaussian-expander', type: 'expanding',
    name: ['Gaussian expander', '高斯膨胀孤立子'],
    dim: 'n ≥ 1', compact: false, kahler: null,
    space: 'ℝⁿ', spaceTex: String.raw`\mathbb{R}^n`, symmetry: 'O(n)',
    year: '—', authors: '—',
    summary: [
      'The flat metric satisfies the expanding soliton equation with a negative quadratic potential. In even dimensions it is Kähler for the standard complex structure.',
      '平坦度量配上负二次势函数即满足膨胀孤立子方程。偶数维时，标准复结构使其成为 Kähler 度量。'
    ],
    metric: [
      'Center the potential at the origin and take λ = −1/2. Then Hess f = −g/2.',
      '取势函数中心为原点，λ = −1/2，此时 Hess f = −g/2。'
    ],
    formula: String.raw`g=\sum_{j=1}^{n}dx_j^2,\qquad f=-\frac{|x|^2}{4}`,
    curvature: ['Rm, Ric and R vanish identically.', 'Rm、Ric 和 R 恒为零。'],
    stability: [
      'For compactly supported smooth tensors, integration by parts gives the lower bound n/2 for −Δ_f in L²(e⁻ᶠ dV). Here Δ_f = Δ − ∇_{grad f}.',
      '对紧支撑光滑张量，分部积分给出 −Δ_f 在 L²(e⁻ᶠ dV) 中的下界 n/2，其中 Δ_f = Δ − ∇_{grad f}。'
    ],
    refs: [
      {label: 'H.-D. Cao · Recent Progress on Ricci Solitons, Example 1.11', url: 'https://arxiv.org/abs/0908.2006'},
      {label: 'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons', url: 'https://arxiv.org/abs/1404.2390'}
    ],
    keywords: 'Gaussian flat Euclidean expander 平坦 欧氏空间'
  },
  {
    id: 'EX02', slug: 'bryant-expander', type: 'expanding',
    name: ['Bryant expander', 'Bryant 膨胀孤立子'],
    dim: 'n ≥ 3', compact: false, kahler: false,
    space: 'ℝⁿ', spaceTex: String.raw`\mathbb{R}^n`, symmetry: 'SO(n)',
    year: '—', authors: 'Robert L. Bryant',
    summary: [
      'The positively curved branch has one member for each cone slope 0 < c < 1. The link of the asymptotic cone is a round sphere of radius c.',
      '正曲率分支由锥斜率 0 < c < 1 参数化。渐近锥的截面是半径为 c 的标准圆球面。'
    ],
    metric: [
      'Use geodesic radius s and λ = −1/2. The smooth tip satisfies a(0) = 0 and a′(0) = 1.',
      '取测地半径 s 和 λ = −1/2。光滑顶点处有 a(0) = 0、a′(0) = 1。'
    ],
    formula: String.raw`g=ds^2+a(s)^2g_{S^{n-1}},\qquad \lim_{s\to\infty}\frac{a(s)}{s}=c`,
    curvature: [
      'For s > 0 the radial and tangential sectional curvatures are −a″/a and (1 − (a′)²)/a². Both are positive.',
      '当 s > 0 时，径向和切向截面曲率分别为 −a″/a 和 (1 − (a′)²)/a²，二者均为正。'
    ],
    stability: [
      'Deruelle’s Theorem 1.8 gives strict linear stability and dynamical stability under the stated perturbation hypotheses.',
      '由 Deruelle 定理 1.8 知其严格线性稳定，在该文的扰动条件下也具有动力学稳定性。'
    ],
    refs: [
      {label: 'O. Chodosh · Expanding Ricci Solitons Asymptotic to Cones, Appendix', url: 'https://arxiv.org/abs/1303.2983'},
      {label: 'A. Deruelle · Stability of non compact steady and expanding gradient Ricci solitons, Theorem 1.8', url: 'https://arxiv.org/abs/1404.2390'}
    ],
    keywords: 'rotationally symmetric Bryant positive curvature cone 旋转对称 渐近锥'
  },
  {
    id: 'EX03', slug: 'fik-expander', type: 'expanding',
    name: ['Feldman–Ilmanen–Knopf expander', 'Feldman–Ilmanen–Knopf 膨胀孤立子'],
    dim: '2m, m ≥ 2', compact: false, kahler: true,
    space: '𝒪(−k) → ℂℙᵐ⁻¹', spaceTex: String.raw`\mathcal{O}(-k)\to\mathbb{CP}^{m-1}`, symmetry: 'U(m)',
    year: '2003', authors: 'Mikhail Feldman, Tom Ilmanen & Dan Knopf',
    summary: [
      'For each integer k > m and each p > 0 this line bundle carries a complete expander. Its end approaches a Kähler cone on the cyclic quotient of punctured complex space.',
      '对每个整数 k > m 和每个 p > 0，该线丛上都有一个完备膨胀孤立子。其末端渐近于去心复空间的循环群商上的 Kähler 锥。'
    ],
    metric: [
      'At λ = −1/2, use a radial Kähler potential u(t) off the zero section, with t = log |z|² on the cover. The cone potential is eᵖᵗ/p up to scale.',
      '取 λ = −1/2。在零截面外使用径向 Kähler 势 u(t)，其中 t = log |z|² 定义在覆盖空间上。渐近锥势相差常数倍为 eᵖᵗ/p。'
    ],
    formula: String.raw`\omega=i\partial\bar\partial u(t),\qquad \omega_\infty=\frac{i}{p}\partial\bar\partial |z|^{2p}`,
    curvature: [
      'On tangent vectors to the zero section, Ric = −g/2. The curvature norm is O(s⁻²) at geodesic distance s from the zero section.',
      '限制在零截面的切方向上有 Ric = −g/2。记到零截面的测地距离为 s，则无穷远处曲率范数为 O(s⁻²)。'
    ],
    stability: [
      'Strict linear stability follows from the Lavoyer–Thompson preprint for asymptotically conical expanding gradient Kähler–Ricci solitons.',
      '由 Lavoyer–Thompson 预印本中关于渐近锥型膨胀梯度 Kähler–Ricci 孤立子的定理可知其严格线性稳定。'
    ],
    refs: [
      {label: 'Feldman, Ilmanen & Knopf · Rotationally Symmetric Shrinking and Expanding Gradient Kähler-Ricci Solitons, Theorem 1.4', url: 'https://doi.org/10.4310/jdg/1090511686'},
      {label: 'L. Lavoyer & A. Thompson · Linear Stability of Steady and Expanding Kähler-Ricci Solitons', url: 'https://arxiv.org/abs/2609.21472'}
    ],
    keywords: 'FIK expander negative line bundle asymptotically conical 负线丛 渐近锥'
  }
]);
