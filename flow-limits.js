// Backward blow-downs of steady solitons. A fixed-time spatial cone is a separate field.
// Reference numbers belong to the current entry. None of the background papers is
// credited with the direct computations below.
(()=>{
'use strict';
const tex=String.raw;
const ref=(id,label)=>({label,url:'https://arxiv.org/pdf/'+id});
const definitions=ref('2008.09298','R. Bamler · Compactness theory of the space of super Ricci flows · Example 1.3 and Definitions 5.4, 5.6, 5.8, 6.2');
const cmz=ref('2310.14020','P.-Y. Chan, Z. Ma & Y. Zhang · Dimension reduction for positively curved steady solitons · Theorems 1.2–1.5, 2.2 and Corollary 5.4');
const shrink=ref('2106.06904','P.-Y. Chan, Z. Ma & Y. Zhang · Ancient Ricci flows with asymptotic solitons · Assumption B and Theorem 1.1');
const four=ref('2102.04649','R. Bamler, B. Chow, Y. Deng, Z. Ma & Y. Zhang · Four-dimensional steady gradient Ricci solitons with 3-cylindrical tangent flows at infinity · §1, examples after Theorem 1.3');
const entropy=ref('2111.05517','P.-Y. Chan, Z. Ma & Y. Zhang · A local Sobolev inequality on Ricci flow and its applications · Theorem 1.14 and Corollary 1.15');
const dw=ref('2611.08206','Y. Deng & G. Wang · Classification of cohomogeneity one steady gradient Ricci solitons in dimensions four and five · Theorem 2.5 and Propositions 4.1–4.2 (preprint)');
const hs=ref('2603.21397','A. G. Hebbar & N. Šešum · Asymptotic geometry of four-dimensional steady solitons · §1 and Corollary 1.5 (preprint)');
const d4=ref('2611.39905','Y. Deng · Classification of four-dimensional κ-noncollapsed steady gradient Ricci solitons with nonnegative sectional curvature · Theorem 1.1 and Corollary 1.2 (preprint)');
const xiao=ref('2612.05909','Y. Xiao · Scalar curvature estimates for noncollapsed steady Ricci solitons with O(n−1)-symmetry · Theorem 1.3 and Corollary 1.4 (preprint)');
const law=ref('2505.20576','M. B. Law · On steady and expanding Ricci solitons with asymptotic symmetries · §1, paragraph before Theorem 1.6 (preprint)');
const entries=new Map(window.ATLAS_DATA.map(d=>[d.slug,d.id]));
const paperKey=url=>url?.match(/^https:\/\/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/)?.[1]??url;
function datum(slug){return window.ATLAS_FACTS.find(r=>r.id===entries.get(slug))}
function put(record,key,en,zh,...sources){
 const r=typeof record==='string'?datum(record):record;
 if(!r||r.fields?.[key])return;
 r.sources??=[]; r.fields??={};
 const indices=sources.map(source=>{
  if(typeof source==='number')return source;
  const i=r.sources.findIndex(s=>paperKey(s.url)===paperKey(source.url));
  if(i>=0){
   const locator=source.label.split(' · ').at(-1);
   if(!r.sources[i].label.includes(locator)){
    r.sources[i]={...r.sources[i],label:r.sources[i].label+' · '+locator};
   }
  }
  return i<0?r.sources.push({...source}):i+1;
 });
 r.fields[key]=[en,zh,[...new Set(indices)]];
}
const ray=[tex`The pointed metric blow-down is $[0,\infty)$. At radius $s$ the compact levels have diameter $O(\sqrt{s})$, which vanishes after distances are divided by $s$.`,tex`带点度量吹降为 $[0,\infty)$。半径 $s$ 处的紧水平集直径为 $O(\sqrt{s})$，距离除以 $s$ 后横向直径趋于零。`];
put('steady-euclidean','cone',tex`$\mathbb R^n$ at every scale.`,tex`任意尺度均为 $\mathbb R^n$。`);
put('steady-euclidean','tangent',tex`The static Euclidean flow is its own unique backward tangent. The affine drift generates translations by isometries.`,tex`静态欧氏流的唯一反向切流是自身。仿射势产生的平移是等距变换。`,definitions);
put('steady-euclidean','flim',tex`After centering at the pole, each rescaling has the same probability measures $(4\pi|t|)^{-n/2}e^{-|x|^2/(4|t|)}\,dx$ for $t<0$.`,tex`将热核极点移至原点后，每次缩放在 $t<0$ 的概率测度都为 $(4\pi|t|)^{-n/2}e^{-|x|^2/(4|t|)}\,dx$。`,definitions);
put('steady-compact-flat-ricci','tangent','One static point, with unit mass. This is a collapsed limit.','静态单点，测度为单位点质量。这是塌缩极限。',definitions);
put('steady-compact-flat-ricci','flim',tex`Directly, every slice has diameter $T^{-1/2}\operatorname{diam}_g M$ after rescaling. Attach the limit point at this distance from every point. This bounds the transport cost of every conjugate transition kernel.`,tex`直接计算可知，缩放后每个切片直径为 $T^{-1/2}\operatorname{diam}_g M$。令极限点与切片各点的距离均为此值，即得所有共轭转移核的运输代价上界。`,definitions);
put('bryant','cone',...ray,definitions);
put('bryant','tangent',tex`The unique backward tangent is the smooth round shrinking cylinder $S^{n-1}\times\mathbb R$. At $t=-1$ the sphere has radius $\sqrt{2(n-2)}$ in the convention $\partial_t g=-2\operatorname{Ric}$.`,tex`唯一反向切流是光滑的圆收缩柱面 $S^{n-1}\times\mathbb R$。采用 $\partial_t g=-2\operatorname{Ric}$ 时，$t=-1$ 切片的球半径是 $\sqrt{2(n-2)}$。`,definitions,cmz);
put('bryant','flim',tex`Bamler’s Example 1.3 gives convergence over compact intervals in $t<0$. Up to translation, the limiting measure is normalized spherical volume times the Gaussian on the line with variance $2|t|$.`,tex`Bamler 例 1.3 给出 $t<0$ 的紧时间区间上的收敛。相差一次平移，极限测度是球面归一化体积与直线上方差 $2|t|$ 的高斯测度之积。`,definitions,shrink);
put('steady-bryant-product','cone',tex`$[0,\infty)\times\mathbb R^q$, from the ray limit of the Bryant factor.`,tex`由 Bryant 因子吹降为射线，得到 $[0,\infty)\times\mathbb R^q$。`,definitions);
put('steady-bryant-product','tangent',tex`By products, the unique tangent is $S^{p-1}\times\mathbb R^{q+1}$. The sphere has radius $\sqrt{2(p-2)|t|}$.`,tex`由乘积得到唯一切流 $S^{p-1}\times\mathbb R^{q+1}$，球半径为 $\sqrt{2(p-2)|t|}$。`,definitions);
put('steady-bryant-product','flim',tex`The conjugate kernels factor. Tensor the Bryant couplings with the identical Gaussian coupling on $\mathbb R^q$. This preserves the transport bound in the product distance.`,tex`共轭热核按因子分解。将 Bryant 因子的耦合与 $\mathbb R^q$ 上的高斯恒等耦合取积，乘积距离下的运输代价仍满足原上界。`,definitions);

put('hamilton-cigar','cone',tex`$[0,\infty)$, since every parallel has diameter at most $\pi$.`,tex`各纬圈的直径至多为 $\pi$，故吹降为 $[0,\infty)$。`,1);
put('hamilton-cigar','tangent',tex`Atlas calculation at the tip. The collapsed limit is the static line with Gaussian measures of variance $2|t|$. At backward time $\tau=T|t|$, identify the evolving slice with the fixed cigar by the soliton diffeomorphism. Its conjugate diffusion then has generator $L=\Delta_f$. For $u=\log\cosh s$, $Lu=2$ and $Le^{-u}\le-e^{-u}$.`,tex`图谱推算，取尖点为基点。塌缩极限为静态直线，配方差 $2|t|$ 的高斯测度。在反向时间 $\tau=T|t|$ 用孤立子微分同胚把切片送到固定雪茄上，共轭扩散的生成元为 $L=\Delta_f$。令 $u=\log\cosh s$，则 $Lu=2$ 且 $Le^{-u}\le-e^{-u}$。`,1,definitions);
put('hamilton-cigar','flim',tex`Set $z=(u-2\tau)/\sqrt T$. Its slice distortion is at most $(\pi+\log 2)/\sqrt T$. Couple $dz=\sqrt{2/T}\tanh s\,dB_\tau$ to the line using the same Brownian increments without $\tanh s$. From any start, the mean square increment error is at most $(2/T)\int_0^\infty e^{-v}dv$, since $(1-\tanh s)^2\le e^{-u}$ and $\mathbb E e^{-u_v}\le e^{-v}$. Glue slices along the graph at the distortion bound. Couple first from the pole and then from each paired state. The triangle inequality gives averaged $W_1=O(T^{-1/2})$ for every pair of times in Bamler’s Definition 5.6.`,tex`令 $z=(u-2\tau)/\sqrt T$，切片距离的扭曲至多为 $(\pi+\log 2)/\sqrt T$。将 $dz=\sqrt{2/T}\tanh s\,dB_\tau$ 与去掉 $\tanh s$ 后的直线扩散用同一布朗增量耦合。因 $(1-\tanh s)^2\le e^{-u}$ 且 $\mathbb E e^{-u_v}\le e^{-v}$，任意起点的增量均方误差至多为 $(2/T)\int_0^\infty e^{-v}dv$。以扭曲上界为桥长沿图像粘合两切片。先从极点耦合，再从每对配对点耦合，由三角不等式得 Bamler 定义 5.6 中任意两个时刻的平均 $W_1=O(T^{-1/2})$。`,definitions);
function cigarProduct(r,double){
 put(r,'cone',double?tex`$[0,\infty)^2$, the product of two metric rays.`:tex`$[0,\infty)\times\mathbb R^q$ by taking the product of the spatial blow-downs.`,double?tex`两条度量射线的乘积 $[0,\infty)^2$。`:tex`各因子的度量吹降取积得到 $[0,\infty)\times\mathbb R^q$。`);
 put(r,'tangent',double?tex`Atlas calculation from the two tips. The tangent is the static plane with centered Gaussian of covariance $2|t|I_2$.`:tex`Atlas calculation from the tip and the Euclidean origin. The tangent is static $\mathbb R^{q+1}$ with centered Gaussian of covariance $2|t|I_{q+1}$.`,double?tex`图谱推算，基点取两个尖点。切流为静态平面，配协方差 $2|t|I_2$ 的中心高斯测度。`:tex`图谱推算，基点取尖点与欧氏原点。切流为静态 $\mathbb R^{q+1}$，配协方差 $2|t|I_{q+1}$ 的中心高斯测度。`,definitions);
 put(r,'flim',tex`See the calculation in the Hamilton cigar entry. Conjugate kernels factor, and taking independent couplings bounds the averaged transport error by the sum of the errors on the factors, $O(T^{-1/2})$.`,tex`见 Hamilton 雪茄条目的计算。共轭热核按因子分解，取独立耦合，平均运输误差由各因子误差之和控制，为 $O(T^{-1/2})$。`,definitions);
}
cigarProduct('steady-cigar-line',false);
window.cigarProductLimits=r=>cigarProduct(r,true);

put('lai-sector','cone',tex`The Euclidean sector of opening $\alpha\in(0,\pi)$, with vertex at the image of the tip.`,tex`开角 $\alpha\in(0,\pi)$ 的欧氏扇形，顶点对应原尖点。`,1,2);
put('lai-sector','tangent',tex`The unrescaled moving-basepoint limit $\mathbb R\times\mathrm{cigar}$ on the edge does not identify a backward tangent.`,tex`沿翼缘移基点、不缩放得到的 $\mathbb R\times\mathrm{cigar}$，不能据此认定为反向切流。`,1,definitions);
function collapsed(slug,...refs){
 put(slug,'flim',tex`Collapsed. The pointed Nash entropy tends to $-\infty$ at large backward scales. Indeed, a finite lower bound would bound Perelman’s $\nu$ below and force noncollapse. This excludes applying the noncollapsed limit theorem but leaves the collapsed limit model unspecified.`,tex`该例塌缩。反向大尺度下带点 Nash 熵趋于 $-\infty$。若有有限下界，则 Perelman 的 $\nu$ 有下界，从而推出非塌缩。这里不能套用非塌缩极限定理，未指定塌缩极限的模型。`,...refs,entropy);
}
collapsed('lai-sector',1);
collapsed('kahler-flying-wing',1);
put('lai-noncollapsed','cone',tex`A ray in dimension four. For $n>4$ the ray conclusion in Xiao’s preprint assumes, in particular, a tangent $S^{n-2}\times\mathbb R^2$.`,tex`四维时为射线。$n>4$ 时，Xiao 预印本中的射线结论特别要求已存在一个 $S^{n-2}\times\mathbb R^2$ 型切流。`,d4,xiao);
put('lai-noncollapsed','tangent',tex`In dimension four the non-Bryant family has unique tangent $S^2\times\mathbb R^2$ with sphere radius $\sqrt{2|t|}$. In higher dimensions every tangent splits a line. No higher-dimensional uniqueness is inferred here.`,tex`四维非 Bryant 族的唯一切流是 $S^2\times\mathbb R^2$，球半径 $\sqrt{2|t|}$。更高维的每个切流都分裂直线，此处不据此断言高维唯一性。`,cmz,hs);
put('lai-noncollapsed','flim',tex`In dimension four the smooth cylinder carries normalized spherical volume times a planar Gaussian of covariance $2|t|I_2$. Thus the limiting Nash entropy is $\log 2-1$. The further pointed limit $\mathrm{Bry}_3\times\mathbb R$ allowed by curvature rescaling is a different operation.`,tex`四维时，光滑柱面上取归一化球面体积与协方差 $2|t|I_2$ 的平面高斯测度之积，极限 Nash 熵为 $\log 2-1$。按远处基点的曲率缩放时还允许出现 $\mathrm{Bry}_3\times\mathbb R$，两种极限的取法不同。`,cmz,shrink);
put('chan-lai-lee','tangent',tex`For the noncollapsed subfamilies in Theorem 1.2 every backward tangent splits $\mathbb R$. The critical-point eigenvalues alone do not specify the tangent model.`,tex`定理 1.2 给出的非塌缩子族中，每个反向切流都分裂 $\mathbb R$。单凭临界点处的特征值不能指定切流模型。`,1,cmz);
put('lavoyer-peachey','tangent',tex`Under the closed-disk hypothesis of Theorem 1.2 and $q\ge3$, Remark 1.3 gives noncollapse, hence every backward tangent splits a line. Splitting $\mathbb R^p$ in that theorem concerns a different, moving-basepoint limit.`,tex`在定理 1.2 的闭盘假设及 $q\ge3$ 下，由注 1.3 得非塌缩，故每个反向切流都分裂直线。该定理中分裂 $\mathbb R^p$ 的结论针对另一种移基点极限。`,1,cmz);
for(const slug of ['chan-lai-lee','lavoyer-peachey']){
 put(slug,'flim',tex`On the stated noncollapsed branch, nonnegative curvature operator gives smooth subsequential asymptotic shrinkers at Perelman’s $\ell$-centers. Along each such subsequence the metric-flow limit carries the corresponding shrinker probability measure.`,tex`上述非塌缩分支的曲率算子非负。在 Perelman 的 $\ell$ 中心处，可取子列得到光滑渐近收缩子。相应子列的度量流极限配有该收缩子的概率测度。`,1,cmz,shrink);
}
for(const [slug,source] of [['cao-steady',2],['cao-steady-canonical',3],['dw-steady-bundle',1],['conlon-deruelle-steady',1],['biquard-macbeth-steady',2],['bdgw-steady',1],['appleton-steady-nut',1]]){
 put(slug,'cone',...ray,source);
}
for(const [slug,source] of [['cao-steady',2],['cao-steady-canonical',3],['conlon-deruelle-steady',1],['biquard-macbeth-steady',2]]){
 put(slug,'flim',tex`Atlas deduction for this end. In real dimension $n$, shells of width $\sqrt s$ at radius $s$ have volume comparable to $s^{(n-1)/2}$ and $R=O(1/s)$. A normalized cutoff on such a shell at scale $\tau=s$ gives $\mathcal W\le C-\frac12\log s$. Thus $\nu=-\infty$ and the pointed Nash entropy tends to $-\infty$. The spatial ray does not determine the collapsed flow limit.`,tex`图谱据末端估计推算。在实维 $n$ 下，半径 $s$、宽度 $\sqrt s$ 的壳层体积与 $s^{(n-1)/2}$ 同阶，且 $R=O(1/s)$。在壳层上取归一化截断函数，令 $\tau=s$，得 $\mathcal W\le C-\frac12\log s$。故 $\nu=-\infty$ 且带点 Nash 熵趋于 $-\infty$。度量射线无法单独确定塌缩流极限。`,source,entropy);
}
put('steady-conifold','cone',tex`For the Dancer–Wang branch the metric blow-down is a ray by the sublinear level diameters. This argument concerns only that branch.`,tex`Dancer–Wang 分支的水平集直径次线性增长，度量吹降为射线。该推导只适用于此分支。`,1);
put('ac-steady-nut','cone',tex`Min’s unique metric cone is $(\mathbb C^{m-1}/\Lambda)\times\mathbb R$. The parameter-dependent closed subgroup $\Lambda$ of the block torus can have positive dimension.`,tex`Min 得到唯一度量锥 $(\mathbb C^{m-1}/\Lambda)\times\mathbb R$。分块环面的闭子群 $\Lambda$ 随参数而变，可以有正维数。`,2);

put('appleton-steady-four','cone',...ray,1);
put('appleton-steady-four','tangent',tex`The unique backward tangent is $(S^3/\mathbb Z_k)\times\mathbb R$, $k\ge3$, with the round quotient of radius $2\sqrt{|t|}$. The example is identified in §1 of Bamler et al. The complete noncollapsed version of uniqueness is Chan–Ma–Zhang, Theorem 2.2.`,tex`唯一反向切流为 $(S^3/\mathbb Z_k)\times\mathbb R$，其中 $k\ge3$，球面商的半径为 $2\sqrt{|t|}$。Bamler 等在第 1 节指出该例，完备非塌缩情形的唯一性见 Chan–Ma–Zhang 定理 2.2。`,four,cmz,dw);
put('appleton-steady-four','flim',tex`Normalized lens-space volume times the Gaussian on the line. At $t=-1$ the compact factor has volume $16\pi^2/k$, so the limiting Nash entropy is $\log(2\sqrt\pi/k)-3/2$.`,tex`归一化透镜空间体积与直线高斯测度的乘积。$t=-1$ 时紧因子体积为 $16\pi^2/k$，故极限 Nash 熵为 $\log(2\sqrt\pi/k)-3/2$。`,four,shrink);

const wink=ref('1706.09712','M. Wink · Cohomogeneity one Ricci solitons from Hopf fibrations · Proposition 2.24');
const chi=ref('2411.00581','H. Chi · Non-shrinking Ricci solitons of cohomogeneity one from the quaternionic Hopf fibration · Theorems 1.4–1.5, Lemma 4.11');
const line=ref('2412.16907','H. Chi · Infinitely many non-collapsed steady Ricci solitons on complex line bundles · Theorem 1.4 and §5');
for(const [slug,link,zhLink,source] of [
 ['wink-hp',tex`$S^{4m+3}$`,tex`$S^{4m+3}$`,wink],
 ['wink-twistor',tex`$\mathbb{CP}^{2m+1}$`,tex`$\mathbb{CP}^{2m+1}$`,wink],
 ['wink-cayley',tex`$S^{15}$`,tex`$S^{15}$`,wink],
 ['chi-quaternion',tex`the Jensen $S^{4m+3}$`,tex`Jensen 度量的 $S^{4m+3}$`,chi],
 ['chi-octonion',tex`the Bourguignon–Karcher $S^{15}$`,tex`Bourguignon–Karcher 度量的 $S^{15}$`,chi],
 ['chi-steady-line',tex`the Jensen quotient $S^{4m+3}/\mathbb Z_k$`,tex`Jensen 度量的商 $S^{4m+3}/\mathbb Z_k$`,line]
]){
 put(slug,'cone',...ray,source);
 put(slug,'tangent',tex`On the noncollapsed paraboloidal branch each tangent splits a line. The asymptotic Einstein section is `+link+tex` with the metric selected by the orbit ODE. A conditional identification of the full limit follows below.`,tex`非塌缩抛物面分支上，每个切流都分裂直线。轨道方程选出的渐近 Einstein 横截面为 `+zhLink+tex`。下列判据给出识别完整极限的充分条件。`,source,dw,cmz);
 put(slug,'flim',tex`The one-singular-orbit estimates give bounded curvature and a uniform Nash entropy lower bound. If along a sequence the rescaled flows about $\ell$-centers converge smoothly on $[-2,-1]$ to the shrinking product of this section and a line, the same sequence has this measured cylinder as its $\mathbb F$-limit there. The section must be scaled to $\operatorname{Ric}_h=h/2$ at $t=-1$.`,tex`单奇异轨道估计给出曲率有界和 Nash 熵一致下界。若某序列沿 $\ell$ 中心缩放的流在 $[-2,-1]$ 光滑收敛到此横截面与直线的收缩乘积，则同一序列在该区间的 $\mathbb F$ 极限就是带测度的相应柱面。$t=-1$ 时横截面定标为 $\operatorname{Ric}_h=h/2$。`,dw,shrink);
}
for(const slug of ['appleton-steady-bundle','ivey-dancer-wang']){
 const ap=slug==='appleton-steady-bundle';
 put(slug,'cone',...ray,1);
 put(slug,'tangent',ap?tex`For $B=\mathbb{CP}^m$ the asymptotic cylinder in Law’s sense has section $S^{2m+1}/\mathbb Z_k$. A general Kähler–Einstein base does not justify using a round quotient.`:tex`The asymptotic paraboloid has the product Einstein section $S^d\times\prod_i M_i$. Its occurrence in the spatial asymptotics alone does not identify a tangent flow.`,ap?tex`当 $B=\mathbb{CP}^m$ 时，Law 意义下的渐近柱面以 $S^{2m+1}/\mathbb Z_k$ 为横截面。一般 Kähler–Einstein 底不能直接套用圆球商。`:tex`渐近抛物面的横截面是乘积 Einstein 流形 $S^d\times\prod_i M_i$。单凭该空间渐近模型不能识别切流。`,...(ap?[law,1]:[1]));
 put(slug,'flim',tex`For sequences with smooth complete convergence at $\ell$-centers on $[-2,-1]$, the resulting asymptotic shrinker with its probability measure gives the $\mathbb F$-limit on that interval. If it is a cylinder $N^{n-1}\times\mathbb R$ with compact Einstein section $h$ at time $-1$, its limiting Nash entropy is $\log(\operatorname{Vol}_h N/(4\pi e)^{(n-1)/2})$.`,tex`若沿 $\ell$ 中心的某个序列在 $[-2,-1]$ 上光滑收敛到完备流，则相应渐近收缩子连同其概率测度给出该区间的 $\mathbb F$ 极限。若为柱面 $N^{n-1}\times\mathbb R$，且 $-1$ 时刻的紧横截面 $h$ 是 Einstein 度量，则极限 Nash 熵为 $\log(\operatorname{Vol}_h N/(4\pi e)^{(n-1)/2})$。`,shrink);
}
for(const slug of ['cigar-screw','cigar-calabi-yau']){
 put(slug,'tangent',tex`Atlas calculation. At any fixed point of the central set the backward tangent is a static line with Gaussian measures of variance $2|t|$.`,tex`图谱推算。固定中心集上一点为基点，反向切流是静态直线，带方差 $2|t|$ 的高斯测度。`,1,definitions);
 put(slug,'flim',slug==='cigar-screw'?tex`The covering diffusion projects to the quotient. The radial process is unchanged and each radial level has diameter at most $\pi+L/2$ by choosing lifts with closest axial coordinates. The Hamilton cigar coupling therefore still gives $O(T^{-1/2})$ transport error.`:tex`The conjugate diffusion projects to the cigar diffusion. The compact factor costs at most $\operatorname{diam}(D)/\sqrt T$ in the rescaled distance. Apply the coupling in the Hamilton cigar entry.`,slug==='cigar-screw'?tex`覆盖空间的扩散投影到商后，径向过程不变。选择轴坐标最接近的提升可知，各径向水平集直径至多为 $\pi+L/2$。故 Hamilton 雪茄条目中的耦合仍给出 $O(T^{-1/2})$ 的运输误差。`:tex`共轭扩散投影为雪茄上的扩散。缩放距离下紧因子至多增加 $\operatorname{diam}(D)/\sqrt T$ 的代价。再应用 Hamilton 雪茄条目中的耦合即可。`,definitions);
}
const acyl=ref('2103.12629','J. Schäfer · Asymptotically cylindrical steady Kähler–Ricci solitons · Theorem 1.2, Definition 2.1 and Proposition 3.5');
for(const slug of ['schafer-acyl','schafer-elliptic','schafer-torus-cube','schafer-k3']){
 put(slug,'tangent',tex`Atlas calculation for the single cylindrical end. The backward tangent is a static Gaussian line. With $u=-f/2$ in atlas signs, $u=s+O(1)$ in cylinder distance, $\Delta_f u=2$ and $|\nabla u|^2=1-R/4\le1$. Compact sections and exponential metric convergence give $d(x,y)=|u(x)-u(y)|+O(1)$ uniformly.`,tex`单圆柱端的图谱推算。反向切流为静态高斯直线。按图谱记号令 $u=-f/2$，则 $u=s+O(1)$，其中 $s$ 为圆柱距离，$\Delta_f u=2$ 且 $|\nabla u|^2=1-R/4\le1$。由截面紧致和度量指数收敛，一致地有 $d(x,y)=|u(x)-u(y)|+O(1)$。`,acyl,definitions);
 put(slug,'flim',tex`Use the Hamilton cigar coupling with diffusion coefficient $\sqrt{2/T}|\nabla u|$. For small $b>0$, $(1-|\nabla u|)^2\le R/4\le C e^{-bu}$ and $\Delta_f e^{-bu}\le-b e^{-bu}$. As $u$ is bounded below, the squared coupling error for centered increments is $O(1/T)$ uniformly over all starting points and durations. This gives averaged $W_1=O(T^{-1/2})$.`,tex`采用 Hamilton 雪茄条目中的耦合，扩散系数改为 $\sqrt{2/T}|\nabla u|$。取充分小的 $b>0$，则 $(1-|\nabla u|)^2\le R/4\le C e^{-bu}$ 且 $\Delta_f e^{-bu}\le-b e^{-bu}$。由 $u$ 有下界，中心化增量的耦合均方误差对任意起点和时长一致为 $O(1/T)$，故平均 $W_1=O(T^{-1/2})$。`,acyl,definitions);
}
put('steady-ivey-explicit','tangent',tex`Atlas deduction. The tangent is $S^2\times S^2\times\mathbb R$ with both radii $\sqrt{2|t|}$. For an $\ell$-center at $-T$, write a reduced-length minimizer in the fixed metric as $y(\tau)=\Phi_{-\tau}\gamma(\tau)$ and set $F=-f$. Then $\int_0^T\sqrt\tau(R+|\dot y-\nabla F|^2)\,d\tau=O(\sqrt T)$. Since $|\nabla F|^2=1-R$, Cauchy–Schwarz gives $F(y(T))=T+O(\sqrt T)$, hence $s(y(T))/T\to1$.`,tex`图谱推算。切流为 $S^2\times S^2\times\mathbb R$，两个球半径均为 $\sqrt{2|t|}$。对 $-T$ 时刻的 $\ell$ 中心，将约化长度极小曲线送入固定度量，写成 $y(\tau)=\Phi_{-\tau}\gamma(\tau)$，令 $F=-f$。则 $\int_0^T\sqrt\tau(R+|\dot y-\nabla F|^2)\,d\tau=O(\sqrt T)$。由 $|\nabla F|^2=1-R$ 和 Cauchy–Schwarz 不等式，$F(y(T))=T+O(\sqrt T)$，故 $s(y(T))/T\to1$。`,1,shrink);
put('steady-ivey-explicit','flim',tex`Use $s=s(y(T))+\sqrt T z$ at $t=-1$. Moving this chart by the radial flow of $F'=\coth s-1/s$ for time $T(|t|-1)$ gives $s/T\to|t|$, $\partial_z s/\sqrt T\to1$ smoothly on compact subsets of $t<0$. The displayed warps divided by $\sqrt T$ both tend to $\sqrt{2|t|}$. Chan–Ma–Zhang on each rescaled interval $[-2a,-a]$ gives the cylinder measure and limiting Nash entropy $2(\log 2-1)$.`,tex`在 $t=-1$ 取 $s=s(y(T))+\sqrt T z$。以径向速度 $F'=\coth s-1/s$ 推动此坐标图，时长 $T(|t|-1)$。在 $t<0$ 的紧子集上光滑地有 $s/T\to|t|$ 与 $\partial_z s/\sqrt T\to1$，两个翘曲函数除以 $\sqrt T$ 均趋于 $\sqrt{2|t|}$。在每个缩放区间 $[-2a,-a]$ 应用 Chan–Ma–Zhang 定理，得到相应柱面测度及极限 Nash 熵 $2(\log 2-1)$。`,1,shrink);
})();

