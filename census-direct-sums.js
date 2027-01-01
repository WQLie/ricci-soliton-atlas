/* Unpublished manuscripts cited by the Atlas. Commit-pinned PDF links keep
   the theorem and page numbers stable when an author submits a revision. */
(()=>{
'use strict';
const t=String.raw;
const archive='https://github.com/WQLie/ricci-soliton-manuscripts/blob/24d7f138a6c8d2d7969adbb5e8f2e0883f18aa0d/';
const code={label:'Atlas · Exact checks for §§4–5, 7–9 and 11 · rational arithmetic',
 url:'https://github.com/WQLie/ricci-soliton-atlas/blob/main/Ricci_Direct_Sums_Checks_v3.py'};
const quad={label:'Arezzo, Ghigi & Pirola · Symmetries, quotients and Kähler–Einstein metrics · Corollary 3.1',
 url:'https://arxiv.org/pdf/math/0402316v2#page=26'};
const title='Hamiltonian two-forms and Ricci curvature of Kähler–Ricci shrinkers on direct sum bundles';
const paper={label:'Li Wen-Qi · '+title+' · unpublished, v3 (2027)',url:archive+'Ricci_Direct_Sums_v3.pdf'};
const script20={label:'Atlas · Exact horizontal sign tests in dimensions 20, 32 and 34',url:'https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-quadrics20.py'};
const source={title:[title,'直和丛上 Kähler–Ricci 收缩子的 Hamilton 二形式与 Ricci 曲率'],
 name:'Wen-Qi Li',discoverer:['Li Wen-Qi','Li Wen-Qi'],affiliation:['East China Normal University','华东师范大学'],profile:'https://wqlie.github.io/',
 url:paper.url,revision:'24d7f138a6c8d2d7969adbb5e8f2e0883f18aa0d',version:'v3',date:'2027-01-02',pages:31,language:'en',status:'unpublished'};
function existing(slug){
 const d=ATLAS_DATA.find(x=>x.slug===slug);
 const r=ATLAS_FACTS.find(v=>v.id===d.id);
 return {d,r};
}
function addRef(r,x){
 const n=r.sources.findIndex(y=>y.url===x.url);
 return n<0?r.sources.push(x):n+1;
}
function field(r,key,labels,en,zh,refs=[paper]){
 if(r.fields[key])throw Error(r.id+' already has '+key);
 r.fields[key]=[en,zh,refs.map(x=>addRef(r,x))];
 (r.briefs??={})[key]=Array.isArray(labels)?labels:[labels,labels];
}
// Keep the submitted constructions distinct from subsequent atlas extensions.
for(const [slug,file,pages,keys] of [
 ['ou-circle-shrinker','Ou_Circle_Bundles_7D.pdf',21,['scalar','range','ricci','sectional','volume','use']],
 ['ou-toric-shrinker','Ou_Toric_Shrinker_18D.pdf',9,['ricci','scalar','range','use']]
]){
 const {d,r}=existing(slug);
 const url=archive+file;
 d.permission='authorized';
 Object.assign(d.manuscript,{url,revision:'24d7f138a6c8d2d7969adbb5e8f2e0883f18aa0d',pages,language:'zh',status:'unpublished'});
 const n=addRef(r,{label:'Jianyu Ou (欧剑宇) · '+d.manuscript.title[1]+' · unpublished · PDF',url});
 for(const key of keys){
  const row=r.fields[key];
  if(!row[2].includes(n))row[2].push(n);
 }
}
const all='li-direct-sums',projective='li-vertical-32',five='li-quadrics-20',eight='li-quadrics-34';
const cross='toric-crossed-degrees',cif='cifarelli-unequal',split='chtx-split-vectors';
function add(input){
 const d={type:'shrinking',group:'open',family:'open',compact:false,kahler:true,gradient:true,
  authors:source.name,recordedBy:source.name,permission:'authorized',year:'2027',status:'unpublished',
  manuscript:source,refs:[],space:input.spaceTex,...input};
 const r={id:d.id,fields:{},briefs:{},sources:[paper],end:'cone',mode:'unlisted',ric:'mixed',
  signs:{scalar:'positive',sectional:'mixed',operator:'mixed',precision:'partial',pic:'unlisted',pic1:'unlisted',pic2:'unlisted'}};
 ATLAS_DATA.push(d);
 ATLAS_FACTS.push(r);
 const put=(k,...a)=>field(r,k,...a);
 put('sectional',['Both signs at the zero section','零截面处正负兼有'],
  'At the zero section the Ricci trace through a unit tangent vector is positive, and the trace through a unit normal vector is negative. Each trace sums sectional curvatures of planes through that vector. Thus some plane has each sign at the same point.',
  '零截面处，沿单位切向量的 Ricci 值为正，沿单位法向量的值为负。各自等于一组经过该向量的截面曲率之和，故同一点必有正、负两种截面曲率。');
 put('operator',['Indefinite at the zero section','零截面处不定'],
  'The curvature operator takes both signs on unit decomposable bivectors by the sectional test. The Rayleigh quotient gives eigenvalues of both signs.',
  '由截面曲率的两种符号，曲率算子在单位可分解二向量上取正值和负值。由 Rayleigh 商知其特征值正负兼有。');
 return put;
}
const normEn='Use fibre moments for $g/2$ and set $f=0$ on the zero section. ';
const normZh='取 $g/2$ 的纤维矩坐标，令势函数在零截面上取零。';
const end=put=>put('infinity',['Asymptotically conical','渐近锥'],
 'Lemma 2.4. Contract the compact zero section to the vertex of the cone over the projectivized bundle. The complete shrinker is asymptotically conical and its curvature tends to zero.',
 '引理 2.4。将紧零截面收缩到丛射影化所对应的锥顶。完备收缩子渐近于锥，曲率在无穷远处趋于零。');
{
 const put=add({id:'SHLI01',slug:all,dim:'2(N+r), r≥2',fits:'14+even',symmetry:'Tʳ',
  name:['Unequal direct sums over positive Kähler–Einstein bases','正 Kähler–Einstein 底上的不等次直和丛'],
  spaceTex:t`E=\bigoplus_{a=1}^r\bigotimes_i L_i^{k_{ia}}\longrightarrow\prod_i B_i`,
  keywords:'Li Wen-Qi Wen-Qi Li Cifarelli Conjecture 1.8 shrinking branch negative line bundles weighted moments nonseparated Hamiltonian two-form index counting 非分离 加权矩 负线丛 收缩分支 计数',
  summary:[t`Take compact positive Kähler–Einstein bases of complex dimensions $n_i$, $L_i^{p_i}=K_{B_i}$, $k_{ia}\ge1$ integral and $b_i=p_i-\sum_a k_{ia}>0$. Here $N=\sum n_i$. We require at least two distinct columns and either multiple bases or rank at least three. Theorem C in the working draft allows nonintegral auxiliary slopes $(n_i+1)k_{ia}/p_i$.`,
   t`各紧正 Kähler–Einstein 底复维为 $n_i$，取 $L_i^{p_i}=K_{B_i}$，$k_{ia}$ 为正整数，$b_i=p_i-\sum_a k_{ia}>0$，记 $N=\sum n_i$。本条要求至少两种不同的列，并且底因子至少两个或秩至少三。工作稿定理 C 允许辅助斜率 $(n_i+1)k_{ia}/p_i$ 非整数。`],
  metric:[normEn+t`Choose the unique $u$ for which the density proportional to $P(s)e^{-u\cdot s}$ on the positive orthant has mean $1$ in each coordinate. Put $A_0=N+r-\sum_a u_a$ and $M_{ia}=b_i u_a/k_{ia}$. Theorem C gives a complete solution.`,
   normZh+t`在正正交象限中取唯一的 $u$，使密度正比于 $P(s)e^{-u\cdot s}$ 的分布各坐标均值皆为 $1$。记 $A_0=N+r-\sum_a u_a$，$M_{ia}=b_i u_a/k_{ia}$。定理 C 给出完备解。`],
  formula:t`P(s)=\prod_i(b_i+k_i\cdot s)^{n_i},\qquad f=u\cdot s`,related:[cif,split,'dw-product-vectors',cross,projective,five,eight]});
 put('hamiltonian',['Additive separation of the weighted degrees','加权次数满足加性分离'],
  t`Theorem A. A nonparallel Hamiltonian two-form exists precisely when $M_{ia}=z_a-\gamma_i$. Its order equals the number of distinct columns. For a single base separation is automatic. Equal powers combine into one group. The draft treats the shrinking branch of Cifarelli’s parameter problem.`,
  t`定理 A。存在非平行 Hamilton 二形式当且仅当 $M_{ia}=z_a-\gamma_i$。阶数等于互异列的个数。单底时自动分离，相同幂次合并为一组。稿件讨论 Cifarelli 参数问题的收缩分支。`);
 put('ricci',['Mixed on the zero section','零截面上正负兼有'],
  t`Proposition 2.5. The horizontal eigenvalue is $1/2$ on the zero section. Each normal complex line has eigenvalue $(1-u_a)/2<0$. The real signature there is $(2N,2r,0)$ in positive, negative, zero order. For one base this holds everywhere.`,
  t`命题 2.5。零截面上的水平特征值为 $1/2$，各复法线的特征值为 $(1-u_a)/2<0$。按正、负、零计，实符号为 $(2N,2r,0)$。单底情形处处如此。`);
 put('ricciHorizontal',t`$M_{ia}<A_0$`,
  t`Theorems B–C. The $i$th horizontal eigenvalue takes negative values on axis $a$ exactly under this inequality. Equality gives strict positivity at finite points of that axis. Under separation it is globally positive exactly when $\min_a M_{ia}\ge A_0$, with range $(0,1/2]$. The general axis test leaves off-axis points open.`,
  t`定理 B、C。第 $i$ 个水平特征值在第 $a$ 轴上取负值当且仅当此严格不等式成立。等号时该轴上每个有限点均严格为正。分离时，全局正性等价于 $\min_a M_{ia}\ge A_0$，此时值域为 $(0,1/2]$。一般情形的轴判据不判定轴外符号。`);
 put('ricciVertical',['Separated case and end behavior','分离时的值域与一般情形的远端符号'],
  t`Theorems B and E. In the separated case each vertical eigenvalue branch has range $[(1-u_a)/2,0)$. In general the vertical tensor is negative definite near the zero section and on an open part of every sufficiently large fibre level. The complex gradient line is negative far out. For each $1\le j<r$ there are examples with $j$ positive complex vertical directions elsewhere on those levels. A finite global sign criterion is still open.`,
  t`定理 B、E。分离时，各竖直特征值分支的值域为 $[(1-u_a)/2,0)$。一般情形在零截面附近以及每个充分大纤维等势面的一块开集上负定。远端复梯度线为负。对每个 $1\le j<r$ 都有例子在同层别处出现 $j$ 个正的复竖直方向。一般情形的有限全局判据仍待解决。`);
 put('scalar',t`$R|_Z=A_0>0$`,
  t`Propositions 2.5 and 8.1. Scalar curvature is positive, tends to zero and has coarea mean strictly below $A_0$ on each positive potential level. Under separation Theorem B gives the pointwise range $(0,A_0]$ with equality precisely on the zero section.`,
  t`命题 2.5、8.1。标量曲率为正且在无穷远处趋于零。每个正等势面上的余面积平均值严格小于 $A_0$。分离时定理 B 给出逐点值域 $(0,A_0]$，仅在零截面达到最大值。`);
 put('isometryCount',['Counting modulo row and column permutations','按行列置换去重计数'],
  t`Proposition 11.2 counts the full projective construction, including equal columns. For rank two on $\mathbb P^n\times\mathbb P^n$ put $T=n(n-1)/2$, $H=\lfloor n/2\rfloor$, $D=(T-H)/2$. There are $(T^2+H^2+2T)/4$ isometry classes. At least $D(D+1)/2$ fail separation, by strictly opposite row orders. At $n=10$ these counts are $535$ and $210$. This includes previously known toric examples.`,
  t`命题 11.2 计入整个射影空间构造，包含相同列。对 $\mathbb P^n\times\mathbb P^n$ 上的秩二情形，记 $T=n(n-1)/2$、$H=\lfloor n/2\rfloor$、$D=(T-H)/2$。共有 $(T^2+H^2+2T)/4$ 个等距类。至少 $D(D+1)/2$ 类因两行严格反序而不分离。取 $n=10$ 得 $535$ 和 $210$。其中包括已有的环面例子。`,[paper,code]);
 put('rigidity',['One scale, one metric per complex total space','固定尺度和复总空间的唯一性'],
  'Lemma 2.4 gives uniqueness up to biholomorphism. Lemma 11.1 recovers the zero section and its normal bundle from the metric, up to conjugation. Corollary 11.4 gives continuum many isometry classes at a fixed dimension depending on the rank and the prescribed positive vertical index.',
  '引理 2.4 给出模双全纯变换的唯一性。引理 11.1 从度量恢复零截面与法丛，允许复共轭。推论 11.4 对每个秩及指定的正竖直指标，在某个固定维数给出连续统多个等距类。');
 end(put);
}
// Fixed-dimensional records. The horizontal signs in dimension 20 are
// a separate atlas calculation. Only dimensions 32 and 34 use the axis
// obstruction for positive vertical index.
const examples=[
 {id:'SHLI20',slug:five,dim:'20',base:t`X_5\times\mathbb P^3`,twist:'(-2,-1),(-1,-2)',b:'(1,1)',p:'(4,4)',
  polynomial:'(1+2x+y)^5(1+x+2y)^3',box:t`4.10<u_1<4.11,\quad3.66<u_2<3.67`,
  origin:'2.22<A_0<2.24',slopes:'(3,3/2)',n:8,axis:'(-,+),(+,-)',
  name:['Crossed degrees over two quadrics and projective space · 20D','两二次超曲面交与射影空间上的交叉扭转 · 20 维']},
 {id:'SHLI32',slug:projective,dim:'32',base:t`\mathbb P^6\times\mathbb P^8`,twist:'(-4,-3),(-1,-5)',b:'(2,1)',p:'(7,9)',
  polynomial:'(2+4x+y)^6(1+3x+5y)^8',box:t`6.98<u_1<6.99,\quad6.16<u_2<6.17`,
  origin:'2.84<A_0<2.86',theta:t`\tfrac{17}{3}u_1-14A_0<-\tfrac3{20}`,n:14,axis:'(+,-),(+,-)',
  name:['Vertical Ricci sign change over projective space factors · 32D','射影空间乘积上的竖直 Ricci 变号 · 32 维']},
 {id:'SHLI34',slug:eight,dim:'34',base:t`X_8\times\mathbb P^7`,twist:'(-4,-3),(-1,-4)',b:'(2,1)',p:'(7,8)',
  polynomial:'(2+4x+y)^8(1+3x+4y)^7',box:t`8.03<u_1<8.04,\quad5.54<u_2<5.55`,
  origin:'3.41<A_0<3.43',theta:t`\tfrac{19}{3}u_1-15A_0<-\tfrac{23}{100}`,slopes:'(36/7,9/7)',n:15,axis:'(+,-),(+,-)',
  name:['Vertical Ricci sign change over an intersection of quadrics · 34D','两二次超曲面交上的竖直 Ricci 变号 · 34 维']}
];
for(const ex of examples){
 const {id,slug,dim,name,base,twist,b,p,polynomial,box,origin,theta,slopes,n,axis}=ex;
 const varying=slug!==projective;
 const note=slug===five?['The two horizontal signs reverse between the distant axes. The vertical sign off the zero section is only partially determined.',
  '两坐标轴远端的水平符号相反。零截面外的竖直符号仅部分确定。']:
  ['The vertical Ricci tensor takes three distinct signatures on each sufficiently large potential level.',
   '每个充分大的等势面上都出现三种不同的竖直 Ricci 符号。'];
 const baseIntro=varying?[t`$X_d$ is a smooth intersection of two quadrics in $\mathbb P^{d+2}$. Theorem 11.3 gives continuum many isometry classes on one smooth manifold. `,
  t`$X_d$ 为 $\mathbb P^{d+2}$ 中两二次超曲面的光滑完全交。定理 11.3 在同一个光滑流形上给出连续统多个等距类。`]:
  ['Example 9.4 specializes a toric construction. The calculation concerns the fibre restriction of Ricci curvature. ',
   '例 9.4 是环面构造的一个特例，计算涉及 Ricci 张量在纤维方向的限制。'];
 const datum='$p='+p+t`,\ b=`+b+'$';
 const spaceTex=t`\mathcal O`+twist.replace('),(',t`)\oplus\mathcal O(`)+t`\longrightarrow `+base;
 const refs=varying?[paper,quad]:[paper,{label:'Collins, Huang, Tong & Xu · Toric existence theorem · Theorem 1.2',url:'https://arxiv.org/pdf/2609.24884#page=3'}];
 const put=add({id,slug,dim,name,spaceTex,fits:dim,symmetry:varying?'T²':'T¹⁶',
  summary:baseIntro.map((s,i)=>s+note[i]),keywords:'Li Wen-Qi Wen-Qi Li rank two direct sum nonseparated Ricci signature vertical inertia axes 非分离 竖直 水平 秩二 直和丛 '+(varying?'quadrics pencil moduli continuum 二次曲面 笔 模空间 连续统':'projective toric 负法向'),
  metric:[normEn+datum+'. The density proportional to $P(x,y)e^{-f}$ on the positive quadrant has both coordinate means equal to one. The columns have opposite order in the two rows.',
    normZh+datum+'。第一象限中密度正比于 $P(x,y)e^{-f}$ 的分布两坐标均值皆为一。两行中列的大小次序相反。'],
  formula:'P='+polynomial+t`,\qquad f=u_1x+u_2y`,related:[all,cross,...[five,projective,eight].filter(x=>x!==slug)]});
 const calc=script20;
 const where=varying?['Theorem 11.3','定理 11.3']:['Example 9.4','例 9.4'];
 const cutoff='$A_0='+(n+2)+'-u_1-u_2$';
 put('hamiltonian',['No nonparallel Hamiltonian two-form','无非平行 Hamilton 二形式'],
  where[0]+'. Opposite strict order in the two rows rules out separation by Lemma 4.1 and Theorem A. '+
   (varying?'The first auxiliary slope vector is $'+slopes+'$. Existence follows from Theorem C with the Kähler–Einstein base supplied by Arezzo, Ghigi and Pirola.':'Existence on this projective product also follows from the toric theorem.'),
  where[1]+'。两行严格反序，由引理 4.1 和定理 A 排除分离。'+
   (varying?'第一组辅助斜率为 $'+slopes+'$。底空间的 Kähler–Einstein 度量由 Arezzo、Ghigi 和 Pirola 给出，再用定理 C。':'此射影空间乘积上的存在性也来自环面定理。'),refs);
 put('ricci','$('+2*n+',4,0)$',
  'Proposition 2.5. At the zero section the real signature in positive, negative, zero order is $('+2*n+',4,0)$. Horizontal eigenvalues are $1/2$. The two normal eigenvalues $(1-u_a)/2$ are strictly negative, each with real multiplicity two.',
  '命题 2.5。零截面上的实符号按正、负、零计为 $('+2*n+',4,0)$。水平特征值为 $1/2$，两个法向特征值 $(1-u_a)/2$ 均严格为负，实重数各二。');
 const horiz=slug===five?t`The floors of $(x^2yH_1,xy^2H_2)$ in the notation of Example 9.4 are $(9,2)$ and $(-10,-19)$ at the lower and upper rate corners. Negative mixed log derivative gives the rectangle by conditional covariance. `:'';
 const horizZh=slug===five?t`按例 9.4 的记号，在权重矩形左下、右上角，$(x^2yH_1,xy^2H_2)$ 的逐项下取整分别为 $(9,2)$ 和 $(-10,-19)$。对数密度的混合偏导为负，由条件协方差得到此矩形。`:'';
 put('ricciHorizontal','$'+axis+'$',
  'Atlas calculation from Corollary 2.6. $'+box+'$. '+horiz+'With '+cutoff+', compare $b_i u_a/k_{ia}$ with $A_0$. On the distant first and second axes the signs in base order are $'+axis+'$, respectively. Each minus sign forces a zero along that axis.',
  '本站据推论 2.6 计算。$'+box+'$。'+horizZh+'令 '+cutoff+'，比较 $b_i u_a/k_{ia}$ 与 $A_0$。在第一、第二轴的远端，按底因子顺序，水平符号依次为 $'+axis+'$。每个负号都迫使该轴上出现零点。',[paper,calc]);
 if(theta){
  put('ricciVertical',['All three signatures on large levels','大等势面上三种符号齐全'],
   where[0]+'. The exact rate bounds give $'+box+'$ and $\\Theta_1='+theta+'$. The first axis has one positive and one negative complex vertical direction far out. On the same level the vertical tensor is negative definite on an open set. By continuity and the negative gradient line the possible complex inertias are exactly $(0,2,0),(0,1,1),(1,1,0)$, in positive, negative, zero order.',
   where[1]+'。精确权重界为 $'+box+'$，由此有 $\\Theta_1='+theta+'$。第一轴远端的复竖直方向一正一负。同层另有一块开集上竖直张量负定。由连续性及复梯度线的负性，按正、负、零计，复竖直惯性恰为 $(0,2,0),(0,1,1),(1,1,0)$。',[paper,code]);
 }else{
  put('ricciVertical',['Negative definite near the zero section','零截面附近负定'],
   'Theorem E also gives negative definiteness on an open part of every sufficiently large fibre level, with a negative complex gradient line throughout the end. The horizontal sign reversals alone give no positive vertical direction.',
   '由定理 E，每个充分大的纤维等势面上也有一块开集使竖直张量负定，远端复梯度线处处为负。水平变号本身不能推出存在正的竖直方向。');
 }
 put('scalar','$'+origin+'$',
  'Proposition 2.5 and the moment bounds give $R|_Z=A_0$ with $'+origin+'$. Scalar curvature is positive and tends to zero. The upper endpoint of its global range is left open.',
  '命题 2.5 与矩积分界给出 $R|_Z=A_0$，其中 $'+origin+'$。标量曲率处处为正且趋于零，全局上端点待定。',[paper,calc]);
 if(varying)put('isometryCount',['Continuum many isometry classes','连续统多个等距类'],
   t`Theorem 11.3. The $d+3$ singular members of the defining pencil determine a configuration on $\mathbb P^1$. Isometric total spaces give projectively equivalent configurations up to conjugation. Varying the configuration leaves the fibre equation unchanged.`,
   t`定理 11.3。定义二次曲面束的 $d+3$ 个奇异成员在 $\mathbb P^1$ 上给出点构型。若总空间等距，则这些构型在允许复共轭后射影等价。改变点构型不改变纤维方程。`,refs);
 end(put);
}
// Add only the conclusions supported by the draft to previously catalogued examples.
for(const key of [cif,split,'li-equal-sums','dw-product-vectors',cross]){
 const {d,r}=existing(key);
 d.related=[...new Set([...(d.related||[]),all])];
 const prefix='Li Wen-Qi, unpublished v3. ',pre='Li Wen-Qi 未发表稿 v3。';
 if(key===cross){
  field(r,'ricciHorizontal',['Opposite signs on the two distant axes when the bases have equal dimension','等维底时两轴远端水平符号相反'],
   prefix+t`Theorem D requires $p=q$. Both horizontal eigenvalues are positive on $x=y$. Far out on the first and second axes the signs are $(-,+)$ and $(+,-)$. They are never simultaneously nonpositive. On every sufficiently large level at least two moment values have real Ricci kernel of dimension at least $2p$.`,
   pre+t`定理 D 要求 $p=q$。在 $x=y$ 上两个水平特征值均为正。两轴远端的符号依次为 $(-,+)$ 与 $(+,-)$，两者从不同时非正。每个充分大的等势面至少有两个不同的矩坐标使实 Ricci 核维数至少为 $2p$。`);
  field(r,'ricciVertical',['Partial sign information','部分符号信息'],
   prefix+'Theorem E gives negative definiteness near the zero section and on an open part of every sufficiently large fibre level. The horizontal result does not decide the remaining vertical signs.',
   pre+'定理 E 给出零截面附近的竖直负定性，每个充分大的纤维等势面上也有一块开集竖直负定。水平结论不能判定其余竖直符号。');
  field(r,'hamiltonian',['Nonseparated for all allowed dimensions','所有允许的维数均不分离'],
   prefix+'Theorem A and Lemma 4.1 exclude a nonparallel Hamiltonian two-form because the degrees are strictly oppositely ordered.',
   pre+'两行次数严格反序，由定理 A 和引理 4.1 排除非平行 Hamilton 二形式。');
  field(r,'scalarMean',['Strict decrease for the smallest crossed pair','最低维交叉例的平均值严格递减'],
   prefix+t`Corollary 8.2 concerns $(p,q,a,b)=(3,3,2,1)$. With the potential shifted to vanish on the zero section, the coarea mean of $R$ decreases strictly to zero. This averages with $dA/|\nabla f|$ and gives no pointwise monotonicity claim.`,
   pre+t`推论 8.2 适用于 $(p,q,a,b)=(3,3,2,1)$。将势平移为在零截面取零后，$R$ 关于 $dA/|\nabla f|$ 的等势面平均值严格递减到零。此处只断言平均值的单调性。`,[paper,code]);
 }else{
  const multi=key==='dw-product-vectors';
  field(r,'ricciVertical',['Every vertical eigenvalue is negative','竖直特征值处处严格为负'],
   prefix+t`Theorem B. Write $u_a$ for the rates with unit coordinate means in (1.2). Each vertical branch has range $[(1-u_a)/2,0)$. `+(multi?'The columns agree, so separation holds.':'There is one base. The horizontal eigenvalue has range $(0,1/2]$ and the signature is constant.'),
   pre+t`定理 B。以式 (1.2) 中使各坐标均值为一的权重为 $u_a$。各竖直分支的值域为 $[(1-u_a)/2,0)$。`+(multi?'所有列相同，故满足分离条件。':'这里只有一个底因子，水平特征值的值域为 $(0,1/2]$，全局符号不变。'));
  if(key===cif||key===split)field(r,'hamiltonian',['Order equals the number of distinct powers','阶数等于互异幂次的个数'],
   prefix+'Theorem A gives a Hamiltonian two-form of this order on the shrinking branch. Equal powers count once. The original existence reference is retained separately.',
   pre+'定理 A 在收缩分支上给出相应阶数的 Hamilton 二形式，相同幂次合并计数。原有存在性文献另列。');
 }
}
})();
