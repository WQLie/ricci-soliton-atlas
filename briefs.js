// Compact summaries of the individual statements. Bounds, conditions and
// function spaces remain explicit. Each expanded row retains the full source.
(()=>{
'use strict';
const rows=window.AtlasBriefs={},extra=window.AtlasSupplements={};
function set(slugs,fields){
 for(const slug of slugs.split(' ')) Object.assign(rows[slug]??={},fields);
}
const eq=s=>['$'+s+'$','$'+s+'$'];
const zero=eq('0'),finite=['Finite','有限'],bound=n=>eq('\\ge '+n);
const strict=['Strictly linearly stable','严格线性稳定'];
const unstable=['Linearly unstable','线性不稳定'];
const noKernel={index:zero,nullity:zero,integrability:['Vacuous','无非零方向可检验'],infinitesimal:['Rigid modulo gauge','模规范无穷小刚性']};
const uniqueK=['Unique on the fixed complex surface up to automorphisms','固定复曲面后模全纯自同构唯一'];
const discrete=['Discrete weighted tensor spectrum','加权张量谱离散'];
const eigenOne=['Function eigenvalue $1$','函数特征值 $1$'];
const gap=['Positive weighted tensor gap','加权张量谱隙为正'];
const exponential=['Exponential convergence in DeTurck gauge for admissible perturbations','符合条件的扰动在 DeTurck 规范下指数收敛'];
for(const slug of ['sphere','spherical-space-form','gaussian-shrinker','fik']){
 set(slug,noKernel);
 extra[slug]={infinitesimal:['The reduced kernel is trivial.','约化核为零。',slug==='fik'?[1]:[]]};
}
set('gaussian-shrinker',{
 entropy:eq('\\Theta=1,\\quad\\nu=0'),spectrum:eq('\\sigma_j=j/2,\\quad j\\ge0'),
 stability:['Nonpositive form with parallel kernel','二次型非正，核为平行张量'],
 rigidity:['Gaussian density gap for $n\\ge2$','$n\\ge2$ 时有高斯密度间隙'],
 use:['Detecting Euclidean factors by multiplicity','用特征值重数识别欧氏因子'],
 fullIndex:zero,fullNullity:eq('n(n+1)/2')
});
Object.assign(extra['gaussian-shrinker'],{
 fullIndex:['There are no positive modes even before reduction.','约化前也无正模态。',[]],
 fullNullity:['The constant symmetric tensors span the full kernel.','常对称张量张成整个核。',[]]
});
set('round-cylinder',{
 spectrum:['Spherical harmonics and Hermite polynomials','球谐与 Hermite 多项式'],
 stability:['Spherical trace modes of eigenvalue $1-j/2$','球面迹方向的特征值为 $1-j/2$'],
 index:eq('q=n-k'),nullity:eq('q(q+1)/2'),
 integrability:['All nonzero essential modes obstructed in the rigidity topology','在刚性定理的拓扑下所有非零本质模态均受阻'],
 rigidity:['Strong rigidity','强刚性'],use:['Uniqueness of cylindrical Type I tangents on closed manifolds','闭流形上 I 型圆柱切流的唯一性']
});
set('koiso-cao wang-zhu bccd',{rigidity:uniqueK,spectrum:eigenOne});
set('koiso-cao wang-zhu',{stability:unstable,integrability:['Only fixed-complex-structure Kähler families controlled','仅控制固定复结构下的 Kähler 族']});
set('koiso-cao',{index:bound(1),use:['Invariant Yamabe problem','不变 Yamabe 问题']});
set('wang-zhu',{index:bound(2),use:['Numerical approximation on the pentagon','五边形上的数值逼近']});
set('fik',{
 entropy:eq('e^\\nu\\approx0.67195760'),volume:eq('\\operatorname{AVR}=1/2'),rigidity:uniqueK,
 spectrum:['Unreduced nonnegative eigenvalues $1,1-1/\\sqrt2,0$','未约化非负特征值 $1,1-1/\\sqrt2,0$'],
 stability:['Strictly linearly stable on the reduced slice (preprint)','约化后严格线性稳定（预印本）'],
 fullIndex:eq('5'),fullNullity:eq('4'),use:['Type I limits with positive remaining volume','剩余体积为正的 I 型极限']
});
Object.assign(extra.fik,{
 fullIndex:['One Ricci mode and four Lie derivatives.','一个 Ricci 方向和四个 Lie 导数方向。',[1]],
 fullNullity:['All four zero modes are Lie derivatives.','四个零模态都是 Lie 导数。',[1]]
});
set('bccd',{
 entropy:eq('e^\\nu\\approx0.56173663'),volume:['Quadratic growth, $\\operatorname{AVR}=0$','二次增长，$\\operatorname{AVR}=0$'],
 stability:['Linearly unstable (preprint)','线性不稳定（预印本）'],index:bound(1),
 use:['Blow-up limit as total volume vanishes','总体积趋于零时的吹起极限']
});

// Compact Kähler shrinkers. These lower bounds arise from a harmonic test.
for(const [slugs,lower] of [
 ['mm-toric-threefolds wang-zhu-toric-fano','\\rho(X)-1'],
 ['mm-2-28 mm-2-30 mm-2-31 koiso-cao-projective dw-compact-3-34',1],
 ['mm-3-14 mm-3-18 mm-3-21 mm-3-22 mm-3-23 mm-3-24 dw-compact-3-31 dw-compact-3-33',2],
 ['mm-4-5 mm-4-8',3],
 ['admissible-projective-bundles','\\sum_i\\rho(B_i)'],
 ['chi-li-compactification semisimple-toric-fibrations','\\rho(B)'],
 ['homogeneous-toric-bundles','\\rho(G^{\\mathbb C}/P)'],['nakagawa-ksm','\\rho(W)']
])set(slugs,{index:bound(lower),stability:['Weighted harmonic form test','加权调和形式判据']});
set('mm-2-28 mm-3-14',{integrability:['Families varying the complex structure','复结构变化的孤立子族']});
set('dw-compact-3-33 dw-compact-3-34',{
 nullity:['Undetermined by the cubic parameter count','三次方程的参数数目不能确定零度'],
 integrability:['Integrable variations of the cubic base','三次超曲面底空间的可积变形']
});
set('homogeneous-toric-bundles nakagawa-ksm semisimple-toric-fibrations',{rigidity:['Unique moment parameter $c$','矩条件唯一确定参数 $c$']});
set('spherical-fano',{stability:['Unstable for $\\nu$ if $\\rho(X)\\ge2$','$\\rho(X)\\ge2$ 时对 $\\nu$ 不稳定']});
set('pasquier-bn pasquier-b3 pasquier-cn pasquier-f4 pasquier-g2',{
 stability:['Harmonic form test inconclusive','调和形式检验未定'],
 rigidity:['Locally rigid complex structure','复结构局部刚性'],
 use:['Optimal Ricci lower bound in the anticanonical class','反典范类中的最优 Ricci 下界']
});
set('pasquier-g2',{rigidity:['One complex deformation parameter','一个复变形参数']});
const one='fik-p2-1 fik-p2-2 fik-higher ke-quadric-lines li-p2-rank-two ccd-cubic chtx-split-vectors';
const two='dw-conifold dw-flag-threefold chtx-double-blowup-three chtx-double-blowup';
const base='ke-root-lines li-equal-sums yang-flag-line cifarelli-unequal';
const products='dw-product-line dw-product-vectors';
const conditional='chtx-plane-point chtx-plane-line chtx-linear-centres wz-quadric';
const ac=[one,two,base,products].join(' ');
set(ac,{spectrum:discrete,nullity:finite});
set([ac,conditional,'chtx-toric'].join(' '),{rigidity:['Unique Kähler shrinker at fixed scale up to biholomorphism','固定尺度后 Kähler 收缩子模双全纯唯一']});
set(one,{stability:['Only the Ricci form in the harmonic test','调和检验中只有 Ricci 形式'],index:['Finite, exact count undetermined by this test','有限，检验未确定精确值']});
set(two,{stability:['Weighted harmonic forms with $b_2(X)=2$','加权调和形式，$b_2(X)=2$'],index:bound(1)});
set(base,{stability:['Weighted harmonic forms with $b_2(X)=b_2(B)$','加权调和形式，$b_2(X)=b_2(B)$'],index:bound('b_2(B)-1')});
set(products,{stability:['Weighted harmonic forms with $b_2(X)\\ge s$','加权调和形式，$b_2(X)\\ge s$'],index:bound('b_2(X)-1\\ge s-1')});
set(conditional,{index:['$\\ge1$ if curvature is bounded','若曲率有界则 $\\ge1$']});
set('buttsworth-wood',{stability:['Invertible reduced matching Jacobian','约化匹配方程的 Jacobi 矩阵可逆'],rigidity:['No local parallel complex structure or product splitting','无局部平行复结构或乘积分裂']});
set('angenent-knopf',{spectrum:discrete,index:finite,nullity:finite,use:['Multiple expanding continuations through a singular cone','穿越奇异锥的多种膨胀延拓']});
set('ak-einstein-fiber',{
 stability:['Unstable for product fibres with $\\ell\\ge2$ factors','含 $\\ell\\ge2$ 个因子的乘积纤维导致不稳定'],
 index:['$\\ge\\ell-1$ for product fibres','乘积纤维时 $\\ge\\ell-1$'],
 integrability:['Variations along Einstein families lift','Einstein 族的变形可提升'],
 rigidity:['Neither locally Kähler nor locally a product','局部无 Kähler 结构和乘积分裂'],
 use:['Families distinguished by the critical submanifold','利用临界子流形区分不同的度量']
});

// Einstein models, products and quotients.
set('positive-einstein fano-ke page clw toric-einstein-four bohm sasakian nearly-kahler homogeneous double-bundles',{
 spectrum:['Scalar test for conformal modes with $0<\\sigma<1$','以 $0<\\sigma<1$ 的函数特征值检验共形方向']
});
set('positive-einstein',{index:['TT and scalar contributions for nonspherical metrics','非球面情形的 TT 与函数谱贡献'],nullity:['TT kernel and scalar modes at $1$ for $n>2$','$n>2$ 时计 TT 核与特征值 $1$ 的函数模态']});
set('sphere',{spectrum:eq('\\sigma_\\ell=\\ell(\\ell+n-1)/(2(n-1))'),stability:strict});
set('spherical-space-form',{spectrum:['Invariant spherical harmonics','不变球谐']});
set('complex-projective',{
 spectrum:eq('\\sigma_j=j(j+m)/(m+1)'),stability:['Linearly neutral, dynamically unstable','线性中性，动力学不稳定'],
 index:zero,nullity:eq('m(m+2)'),integrability:['All nonzero essential modes obstructed','所有非零本质模态均受阻']
});
set('quaternionic-projective',{index:bound('m(2m+3)'),stability:unstable});
set('cayley-plane',{index:bound(26),stability:unstable});
set('sphere-product',{
 spectrum:['Sums of spherical eigenvalues','各球面特征值之和'],
 index:eq('(s-1)(1+\\sum_{p_i>2}(p_i+1))'),nullity:eq('3(s-1)\\#\\{i:p_i=2\\}'),
 integrability:['Third-order obstruction on $S^2\\times S^2$','$S^2\\times S^2$ 上的三阶障碍']
});
set('fano-ke',{index:bound('h^{1,1}-1'),integrability:['Tangents to smooth Kähler–Einstein families integrate','光滑 Kähler–Einstein 族的切向可积']});
for(let d=1;d<=6;d++){
 const k=4*(5-d),slug='del-pezzo-'+d;
 set(slug,{spectrum:rows['fano-ke'].spectrum,index:bound(9-d),stability:unstable});
 if(d<5)set(slug,{nullity:bound(k),integrability:[k+' real parameters in a marked Einstein family','带标记的 Einstein 族有 '+k+' 个实参数']});
}
set('del-pezzo-6',{nullity:bound(2)});
set('page clw',{index:bound(1),stability:unstable});
set('bohm',{index:['TT index diverges along double-cone sequences (preprint)','趋向双锥的序列上 TT 指标发散（预印本）']});
set('general-cylinder twisted-cylinder',{spectrum:['Factor spectra with Hermite shifts and invariant modes','因子谱、Hermite 平移与不变模态']});
set('general-cylinder',{index:bound('q'),nullity:bound('q(q+1)/2'),integrability:['Smooth Einstein families on the base lift','底空间上的光滑 Einstein 族可提升']});
set('twisted-cylinder',{index:['For round $N$, $\\dim(\\mathbb R^q)^\\Gamma$','圆球 $N$ 时为 $\\dim(\\mathbb R^q)^\\Gamma$'],nullity:['For round $N$, $\\dim(\\operatorname{Sym}^2\\mathbb R^q)^\\Gamma$','圆球 $N$ 时为 $\\dim(\\operatorname{Sym}^2\\mathbb R^q)^\\Gamma$'],integrability:['Obstructed quadratic modes for round factors','圆球因子的二次模态受阻']});
set('direct-products',{index:['$\\ge s-1$ for $s$ admissible nonflat factors','$s$ 个合适的非平坦因子给出 $\\ge s-1$']});
set('finite-quotients',{index:eq('\\dim(E_+^\\Gamma)'),nullity:['Dimension of the invariant reduced kernel','不变约化核维数']});
set('li-two-point-blowup',{spectrum:['Reported auxiliary gap at the approximation','工作稿所述近似解的辅助算子谱隙'],rigidity:['Proposed non-Einstein, non-Kähler tests','工作稿中的非 Einstein、非 Kähler 判据'],use:['Candidate third metric on the same manifold','同一流形上的第三个候选度量']});

// Steady and expanding models.
set('hamilton-cigar',{
 spectrum:['Weighted tensor zero mode $Rg$','加权张量零模态 $Rg$'],
 stability:['Linear stability for compactly supported variations (preprint)','紧支变分下线性稳定（预印本）'],
 rigidity:['Classification of finite-width eternal plane flows under curvature bounds','曲率有界条件下有限宽度平面永恒流的分类'],
 use:['Collapse despite curvature control','曲率受控时的塌缩']
});
set('bryant',{
 spectrum:gap,stability:exponential,rigidity:['Uniqueness under dimension-dependent hypotheses','在不同维数的相应假设下唯一'],
 use:['Type II model at a degenerate neckpinch','退化颈缩的 II 型模型']
});
set('cao-steady',{
 spectrum:['Nonnegative form for $-L_f$ on compactly supported tensors','$-L_f$ 在紧支张量上的二次型非负'],
 stability:['Linear stability and convergence for admissible Kähler potential perturbations','线性稳定，适当的 Kähler 势扰动下收敛'],
 rigidity:['Unique up to scaling and dilation within the rotational class','旋转对称类中模缩放与复伸缩唯一'],
 use:['Model at infinity for crepant resolutions','无差异解消上的无穷远模型']
});
set('gaussian-expander',{
 spectrum:eq('\\sigma_j=(n+j)/2,\\quad j\\ge0'),stability:strict,
 rigidity:['Euclidean cone uniqueness for $n\\ge3$ with nonnegative curvature operator','$n\\ge3$、曲率算子非负时欧氏锥的唯一性'],
 use:['Change in spectral bottom under potential reversal','势函数变号时的谱底变化']
});
set('bryant-expander',{
 spectrum:gap,stability:exponential,rigidity:['Round cone uniqueness with nonnegative curvature operator','曲率算子非负时的圆锥唯一性'],
 use:['Weak stability under small $L^\\infty$ perturbations','小 $L^\\infty$ 扰动下的弱稳定性']
});
set('fik-expander',{
 spectrum:gap,stability:['Strict linear stability and conditional dynamical convergence (preprint)','严格线性稳定及条件性动力学收敛（预印本）'],
 rigidity:['Unique within the invariant ansatz for fixed $k,p$','固定 $k,p$ 后在不变设定内唯一'],
 use:['Smoothing flat quotients at $p=1$','$p=1$ 时光滑化平坦商空间']
});
set('steady-euclidean',{spectrum:eq('[|a|^2/4,\\infty)'),stability:['Positive tensor gap exactly for $a\\ne0$','张量谱隙为正当且仅当 $a\\ne0$']});
set('steady-compact-flat-ricci',{rigidity:['Ricci-flat by weighted integration','加权积分推出 Ricci 平坦']});
set('kahler-flying-wing ac-steady-cao ac-steady-nut cao-steady-canonical dw-steady-bundle conlon-deruelle-steady biquard-macbeth-steady steady-conifold cifarelli-steady-two cifarelli-steady-three schafer-acyl schafer-elliptic schafer-torus-cube schafer-k3 schafer-canonical schafer-vector schafer-cotangent cigar-calabi-yau cusp-cone-surface futaki-wang-expander',{stability:['Linearly stable (preprint)','线性稳定（预印本）']});
set('schafer-canonical schafer-vector schafer-cotangent',{rigidity:['Unique for fixed field and class under prescribed decay','给定向量场、Kähler 类与衰减条件下唯一']});
set('appleton-steady-four appleton-steady-bundle',{rigidity:['Unique up to scale within the noncollapsed ansatz','非塌缩设定下模缩放唯一']});
set('appleton-steady-four',{stability:['Strict linear stability and conditional dynamical stability (preprint)','严格线性稳定及条件性动力学稳定（预印本）']});
set('gh-ale gh-alf stenzel-cotangent calabi-canonical fhn-g2',{stability:['Nonnegative form for compactly supported tensors','紧支张量上的二次型非负']});
set('euclidean-schwarzschild',{stability:['Negative Lichnerowicz direction and ancient flow','负向变分与古老流']});
set('narrow-cone-surface wide-cone-surface cao-kahler-expander kahler-canonical-expander negative-sum-expander projective-sum-expander expander-curve-line hirzebruch-jung-expander quotient-curve-expander',{stability:['Strictly linearly stable (preprint)','严格线性稳定（预印本）']});
set('measure-disc-expander measure-spiral-cylinder measure-spiral-plane',{rigidity:['Singular initial measure rules out a gradient model','奇异初始测度排除梯度结构'],use:['Transverse Radon measures','横截 Radon 测度']});
set('heisenberg-expander nil-four-expander graph-nilsoliton quaternionic-heisenberg-expander free-two-step heisenberg-solv-four damek-ricci-expander',{stability:['Strictly linearly stable for normalized flow','归一化流下严格线性稳定']});
})();
