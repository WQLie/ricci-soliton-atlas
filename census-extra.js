/* Concrete quotient, cusp and Einstein specializations. */
(()=>{
'use strict';
const t=String.raw, both=(x,...refs)=>[x,x,refs], src=(label,url)=>({label,url});
const gm=src('Gomes & Marrocos · On a special class of gradient Ricci solitons · Examples 1–3 (preprint)','https://arxiv.org/pdf/2603.26903#page=5');
const th=src('A. Thompson · Inhomogeneous deformations of Einstein solvmanifolds · Proposition 5.1','https://arxiv.org/pdf/2305.05923#page=13');
const ra=src('D. Ramos · An asymptotically cusped three dimensional expanding gradient Ricci soliton','https://arxiv.org/pdf/1211.4513');
const fik=src('Feldman, Ilmanen & Knopf · Theorem 1.3 (Cao), p. 174','https://doi.org/10.4310/jdg/1090511686');
const bo=src('C. Böhm · Non-compact cohomogeneity one Einstein manifolds · Theorem A','https://www.numdam.org/article/BSMF_1999__127_1_135_0.pdf#page=3');
const ad=src('M. T. Anderson · Dehn filling and Einstein metrics in higher dimensions · Section 2','https://www.math.stonybrook.edu/~anderson/dehn.pdf#page=6');
function add(id,slug,family,name,space,dim,fits,symmetry,authors,year,summary,metric,formula,sources,fields,ric,signs,related=[],end='other',opts={}){
 const type=id.startsWith('SH')?'shrinking':id.startsWith('ST')?'steady':'expanding';
 const group=type==='shrinking'?family:type;
 window.ATLAS_DATA.push({id,slug,group,type,family,name,space,spaceTex:space,dim,fits,symmetry,authors,year,summary,metric,formula,compact:false,kahler:false,refs:[],related,keywords:'ODE radial 曲率',...opts});
 window.ATLAS_FACTS.push({id,ric,end,mode:'unlisted',fields,sources,signs});
}
const mixed={sectional:'mixed',operator:'mixed'},neg={scalar:'negative',precision:'exact',pic:'fails',pic1:'fails',pic2:'fails'};
for(const flat of [true,false]){
 add(flat?'EX301':'EX302',flat?'thompson-flat-cusp':'ricci-flat-cusp','cohom',flat?['Thompson · flat torus cusps','Thompson · 高维平坦环面尖点']:['Cusp over a nonflat Ricci-flat manifold','非平坦 Ricci 平坦底的尖点膨胀子'],
 flat?t`\mathbb R\times T^d`:t`\mathbb R\times N^d`,flat?'d+1, d≥3':'d+1, d≥4',flat?'4+':'5+',flat?'Tᵈ':'Isom(N,h)',flat?'Adam Thompson':'Atlas specialization of the Thompson profile',flat?'2023':'—',
 flat?[t`The abelian orbit case of Thompson’s construction extends the three-dimensional Ramos solution. Quotient each Euclidean orbit by a lattice. Here $d\ge3$.`,t`Thompson 构造的交换轨道情形推广三维 Ramos 解。将各欧氏轨道除以同一格，取 $d\ge3$。`]:
 [t`Atlas deduction. Substitute a closed nonflat Ricci-flat $(N^d,h)$ for the torus, for instance a Ricci-flat K3 surface. The level sets need not be homogeneous.`,t`本站推导。用闭的非平坦 Ricci 平坦流形 $(N^d,h)$ 替换环面，例如取 Ricci 平坦 K3 曲面。水平集一般不再齐性。`],
 [t`Take $\mathrm{Ric}_h=0$. The left end is exponentially thin and the right end approaches a cone. The scale of $a$ is free.`,t`取 $\mathrm{Ric}_h=0$。左端指数收缩，右端渐近于锥。允许将 $a$ 乘任意正常数。`],
 t`g=ds^2+a(s)^2h,\qquad f=f(s),\qquad s\in\mathbb R`,[th,ra],{
 range:both(t`$R(M)=(-(d+1)/2,0)$`),ricci:both(t`$-g/2<\mathrm{Ric}<0$`),
 sectional:flat?both(t`$K(M)=(-1/(2d),0)$`):both(t`$K(M)=\mathbb R$`),
 scalarEnd:both(t`$R(-\infty)=-(d+1)/2,\qquad R(s)\sim-d(d-1)/s^2\quad(s\to+\infty)$`),
 cone:[t`The conical end has link $(N,c^2h)$ where $a(s)/s\to c>0$. The other end contributes a half-line in the pointed metric blow-down.`,t`锥端的截面为 $(N,c^2h)$，其中 $a(s)/s\to c>0$。另一端在带基点度量吹降时另给出一条半直线。`,[]]
 },'negative',{...neg,...(flat?{sectional:'negative',operator:'negative'}:mixed)},[flat?'ramos-cusp':'thompson-flat-cusp']);
}
add('EX303','cao-wide-kahler','kahler',['Cao · wide Kähler cones','Cao · 大锥角 Kähler 膨胀子'],t`\mathbb C^m`,'2m, m≥2','4+even','U(m)','Huai-Dong Cao','1997',
 [t`The rotational family also exists for $p>1$. Its cone angle on each complex line is $2\pi p$.`,t`旋转对称族还包括 $p>1$ 的分支。每条复直线上的锥角是 $2\pi p$。`],
 [t`Use $\omega=i\partial\bar\partial u(\log|z|^2)$ and $\lambda=-1/2$.`,t`取 $\omega=i\partial\bar\partial u(\log|z|^2)$，孤立子常数为 $\lambda=-1/2$。`],t`\omega_\infty=\frac{i}{p}\partial\bar\partial |z|^{2p},\qquad p>1`,[fik],{
 range:both(t`$R(M)=[m(1/p-1),0)$`),sectional:both(t`$K(M)=[(1/p-1)/(m+1),0)$`),operator:both(t`$\mathcal R\le0,\qquad\dim\ker\mathcal R=m(m-1)$`)
 },'negative',{...neg,sectional:'negative',operator:'nonpositive'},['cao-kahler-expander','gaussian-expander'],'cone',{kahler:true,avr:'p^m'});

for(const shrink of [false,true])for(const extra of [false,true]){
 const srcSlug=shrink?'angenent-knopf':'ivey-dancer-wang',d=window.ATLAS_DATA.find(e=>e.slug===srcSlug),s0=window.ATLAS_FACTS.find(r=>r.id===d.id).sources[0];
 const model=shrink?'Angenent–Knopf':'Ivey';
 const name=extra?(shrink?['Angenent–Knopf · diagonal projective twist','Angenent–Knopf · 射影空间对角扭转']:['Ivey · antipodal mapping torus','Ivey · 对径映射环面束']):[model+' · diagonal involution',model+' · 对角对合商'];
 const space=extra?(shrink?t`\mathbb R^{k+1}\times(S^m\times S^q)/\mathbb Z_2`:t`\mathbb R^{k+1}\times(S^m\times\mathbb R)/\mathbb Z`):t`(\mathbb R^{k+1}\times S^m)/\mathbb Z_2`;
 const desc=extra?(shrink?[t`Add a round $S^q$, $q\ge2$, with $\mathrm{Ric}=g/2$, then identify $(y,z)\sim(-y,-z)$ on the two surviving spheres. This gives Example 3.`,t`加入 $\mathrm{Ric}=g/2$ 的圆球面 $S^q$，$q\ge2$，再将两个非塌缩球面上的 $(y,z)$ 与 $(-y,-z)$ 等同。见文献例 3。`]:
 [t`Identify $(y,z)\sim(-y,z+2\pi)$ on $S^m\times\mathbb R$. The resulting bundle is nonorientable for even $m$. This is Example 2.`,t`在 $S^m\times\mathbb R$ 上令 $(y,z)\sim(-y,z+2\pi)$。所得丛在 $m$ 为偶数时不可定向。见文献例 2。`]):
 [t`The involution $(v,y)\mapsto(-v,-y)$ is free even at $v=0$. This specialization of Example 1 has singular orbit $\mathbb{RP}^m$. It is locally the covering soliton.`,t`对合 $(v,y)\mapsto(-v,-y)$ 在 $v=0$ 处仍然自由。这是文献例 1 的特例，奇异轨道为 $\mathbb{RP}^m$，局部几何与覆盖孤立子相同。`];
 const limit=shrink?(extra?t`$R(M)=(q/2,q/2+R_{\max}^{\rm AK}]$`:t`$R(M)=(0,R_{\max}^{\rm AK}]$`):t`$R(M)=(0,1]$`;
 add((shrink?'SH':'ST')+(extra?'302':'301'),(shrink?'ak':'ivey')+(extra?'-bundle-twist':'-diagonal-quotient'),shrink?'operations':'cohom',name,space,extra?(shrink?'k+m+q+1':'k+m+2'):'k+m+1',shrink?(extra?'7+':'5,6,7,8,9'):(extra?'6+':'5+'),'SO(k+1) × SO(m+1)'+(extra?(shrink?' × SO(q+1)':' × S¹'):''),'Gomes & Marrocos · '+model+' profile','2026',desc,
 [model+t` profiles, $k,m\ge2$. `+(shrink?t`$k+m\le8$.`:t`$R+|\nabla f|^2=1$.`),model+t` 剖面，$k,m\ge2$。`+(shrink?t`$k+m\le8$。`:t`$R+|\nabla f|^2=1$。`)],
 t`ds^2+a(s)^2g_{S^k}+b(s)^2g_{S^m}`+(extra?(shrink?t`+2(q-1)g_{S^q}`:t`+dz^2`):''),[gm,s0],{
 range:both(limit,1,2), scalarEnd:both(shrink&&extra?t`$R\to q/2$`:t`$R\to0$`,1,2),
 ...(shrink?{entropy:both(extra?t`$\nu=\nu_{\rm AK}+\nu_{S^q}-\log 2$`:t`$\nu=\nu_{\rm AK}-\log 2$`)}:{})
 },shrink?'mixed':'nonnegative',{...mixed,scalar:'positive',precision:shrink?'partial':'exact'},[srcSlug],shrink&&!extra?'cone':'other');
}
for(const flat of [true,false]){
 add(flat?'ST303':'EX304',flat?'bohm-ricci-flat':'bohm-negative',flat?'ricciflat':'cohom',flat?['Böhm · noncompact Ricci-flat products','Böhm · 非紧 Ricci 平坦多重翘曲']:['Böhm · negative Einstein products','Böhm · 负 Einstein 多重翘曲'],
 t`\mathbb R^{k+1}\times\prod_{i=2}^r N_i`,'n≥5','5+','SO(k+1) × ∏ Gᵢ','Christoph Böhm','1999',
 [t`The noncompact branch of Theorem A with $k\ge2$ and nonflat compact isotropy irreducible homogeneous $N_i=G_i/K_i$. Here $r\ge2$ counts all orbit factors.`,t`非紧构造见定理 A，取 $k\ge2$ 及非平坦紧迷向不可约齐性空间 $N_i=G_i/K_i$。这里 $r\ge2$ 包括全部轨道因子。`],
 [t`The first radius vanishes smoothly at zero. The other radii are initially positive with zero slopes. We take a constant potential.`,t`首个半径在零处光滑塌缩，其余半径初值为正且初速度为零，取常势函数。`],
 t`g=ds^2+a_1^2g_{S^k}+\sum_{i=2}^ra_i^2g_i`,[bo],{range:both(flat?t`$R=0$`:t`$R=-n/2$`),ricci:both(flat?t`$\mathrm{Ric}=0$`:t`$\mathrm{Ric}=-g/2$`)},flat?'flat':'negative',flat?{...mixed,scalar:'flat',precision:'exact'}:{...neg,sectional:'other',operator:'other'},['bohm'], 'other',{kahler:null});
}
add('EX305','toral-ads','cohom',['Toral AdS black holes','环面型 AdS 黑洞度量'],t`\mathbb R^2\times T^{n-2}`,'n≥4','4+','Tⁿ⁻¹','M. Anderson · toral model','2000s',
 [t`Use a flat torus $(T^{n-2},h)$ and horizon $r_0>0$. This complete negative Einstein metric gives an expander with constant potential.`,t`取平坦环面 $(T^{n-2},h)$ 及 $r_0>0$。该完备负 Einstein 度量配常势函数给出膨胀子。`],
 [t`$L^2=2(n-1),\ r\ge r_0$. Choose the period $4\pi/V'(r_0)$ for $\tau$ to fill the disc smoothly.`,t`$L^2=2(n-1),\ r\ge r_0$。取 $\tau$ 的周期为 $4\pi/V'(r_0)$，使圆盘光滑填入。`],
 t`g=\frac{dr^2}{V}+Vd\tau^2+r^2h,\qquad V=\frac{r^2}{L^2}(1-(r_0/r)^{n-1})`,[ad],{range:both(t`$R=-n/2$`),ricci:both(t`$\mathrm{Ric}=-g/2$`)},'negative',{...neg,sectional:'other',operator:'other'},['euclidean-schwarzschild','negative-einstein']);
add('EX306','akbar-woolgar','cohom',['Akbar–Woolgar · hyperbolic surface','Akbar–Woolgar · 双曲曲面膨胀子'],t`\mathbb R_s\times\mathbb R_t\times\Sigma^2`,'4','4','ℝ × Isom(Σ,h)','M. M. Akbar & E. Woolgar','2008',
 [t`A complete nongradient expander. Take $(\Sigma,h)$ of curvature $-1$, either the hyperbolic plane for cohomogeneity one or a closed hyperbolic surface for a locally homogeneous orbit geometry.`,t`完备的非梯度膨胀子。取曲率 $-1$ 的 $(\Sigma,h)$。若取双曲平面则为余齐性一，取闭双曲面时各层仅局部齐性。`],
 [t`$q=(1+e^s)^{-1}$, $a=(1-q)^{1/\sqrt2}$, $b^2=2/q$. We use $\mathrm{Ric}+\mathcal L_Xg/2=-g/2$.`,t`令 $q=(1+e^s)^{-1}$、$a=(1-q)^{1/\sqrt2}$、$b^2=2/q$。取 $\mathrm{Ric}+\mathcal L_Xg/2=-g/2$。`],
 t`g=ds^2+a^2dt^2+b^2h,\qquad X=\frac{q}{\sqrt2}\partial_s-\frac{t}{2}\partial_t`,
 [src('Akbar & Woolgar · Ricci solitons and Einstein-scalar field theory · (2.3), (3.16)–(3.19)','https://arxiv.org/pdf/0808.3126#page=14')],
 {range:both(t`$R(M)=(-2,-3/2)$`),sectional:both(t`$K(M)=(-1/2,(\sqrt2-1)/4]$`),scalarEnd:both(t`$R(-\infty)=-2,\quad R(+\infty)=-3/2$`)},'negative',{...neg,...mixed},['thompson-flat-cusp'],'other',{gradient:false});
})();

