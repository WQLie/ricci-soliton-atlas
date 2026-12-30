/* Momentum construction on the flag of a line in an r-plane.
   The flag specialization and estimates are atlas computations. */
(()=>{
'use strict';
const t=String.raw;
const lit=[
 {label:'J. Schäfer · Existence and uniqueness of S¹-invariant Kähler–Ricci solitons · Section 3, (28)–(33) and Theorem 1.2 (steady case)',url:'https://arxiv.org/pdf/2001.09858#page=11'},
 {label:'A. Dancer & M. Wang · On Ricci solitons of cohomogeneity one · Sections 3–4 (related bundle and flag profiles)',url:'https://arxiv.org/pdf/0802.0759#page=15'}];
const lt={label:'L. Lavoyer & A. Thompson · Linear stability of steady and expanding Kähler–Ricci solitons (preprint)',url:'https://arxiv.org/abs/2609.21472'};
const hm={label:'S. Hall & T. Murphy · On the linear stability of Kähler–Ricci solitons',url:'https://arxiv.org/abs/1008.1023'};
const defs=[
 ['GS01','grassmann-incidence','shrinking',['Grassmann incidence shrinkers','Grassmann 关联簇收缩子'],t`$a=0,\quad b=2(N-1)$`,
 ['The total space consists of pairs $(v,U)$ with $v\\in U$. Projection to the vector has generic fibre $\\operatorname{Gr}(r-1,N-1)$, while the fibre over zero is the whole base. The scalar curvature tends to the complex dimension of the generic fibre.',
 '全空间是满足 $v\\in U$ 的二元组 $(v,U)$。向向量投影的一般纤维为 $\\operatorname{Gr}(r-1,N-1)$，零纤维则是整个底流形。标量曲率趋于一般纤维的复维数。']],
 ['GS02','grassmann-twisted-shrinker','shrinking',['Shrinkers on twisted tautological bundles','扭曲重言丛上的收缩子'],t`$a\ge1,\quad ar<N-1,\quad b=2(N-1-ar)$`,
 ['Twisting by the Plücker line changes the end from a collapsing fibration to a smooth asymptotic cone. The smallest parameters are $(r,N,a)=(2,4,1)$.',
 '按 Plücker 负线丛扭曲后，末端从塌缩纤维化变为渐近光滑截面锥。最小参数为 $(r,N,a)=(2,4,1)$。']],
 ['GS03','grassmann-compact','shrinking',['Compact shrinkers on Grassmann projective bundles','Grassmann 底射影丛上的紧致收缩子'],t`$ar<N-1,\quad b=2(N-1-ar)$`,
 ['The two fixed components are the Grassmannian and a two-step flag manifold. Their complex codimensions are $r$ and one. Both support explicit Ricci spectra.',
 '两个不动分支分别为 Grassmann 流形和两步旗流形，复余维分别为 $r$ 和一。两端的 Ricci 谱均可显式计算。']],
 ['GT01','grassmann-steady','steady',['Steady solitons on twisted Grassmann bundles','Grassmann 扭曲丛上的稳态孤立子'],t`$N=ar+1,\quad b>0,\quad\alpha=-u<0$`,
 ['The determinant of the vector bundle equals the canonical bundle of the Grassmannian. For example take $(r,N,a)=(2,5,2)$. The fibre scale and the positive scale on the zero section play different roles.',
 '向量丛行列式为 Grassmann 流形的典范丛。例如 $(r,N,a)=(2,5,2)$。纤维方向与零截面方向的尺度各自进入方程。']],
 ['GE01','grassmann-expander','expanding',['Expanders on twisted Grassmann bundles','Grassmann 扭曲丛上的膨胀子'],t`$ar>N-1,\quad b=2(ar-N+1),\quad\alpha=-u<0$`,
 ['At fixed topology the potential slope controls the sign of the scalar curvature. On the rank-two bundle with $(N,a)=(4,2)$ all three scalar regimes occur.',
 '固定拓扑后，势函数斜率控制标量曲率的符号。在 $(N,a)=(4,2)$ 的秩二丛上三种标量曲率情形均出现。']]
];
// eps = 0 is the ordinary Grassmannian. Nonzero eps imposes isotropy.
for(const eps of [0,1,-1]) for(const [code,key,type,title,condition,blurb] of defs){
 const sym=eps===1, ort=eps===-1, tag=sym?'symplectic':ort?'orthogonal':'', group=sym?'IG':'OG';
 const id=eps?(sym?'I':'O')+code:code, sibling=k=>eps?k.replace('grassmann-',tag+'-flag-'):k, slug=sibling(key);
 const compact=code==='GS03',steady=type==='steady',exp=type==='expanding',sh=type==='shrinking',inc=code==='GS01';
 const base=eps?t`\operatorname{`+group+'}(r,N)':t`\operatorname{Gr}(r,N)`;
 const space=(compact?t`\mathbb P(\mathcal O\oplus E)`:t`E=S\otimes(\det S)^a`)+t`\longrightarrow `+base;
 const kind=sym?'symplectic':'orthogonal', zh=sym?'辛':'正交';
 const name=!eps?title:inc?[(sym?'Symplectic':'Orthogonal')+' incidence shrinkers',zh+'迷向关联簇收缩子']:compact?['Compact shrinkers over '+kind+' Grassmannians',zh+'迷向 Grassmann 底射影丛上的紧致收缩子']:[(steady?'Steady solitons':exp?'Expanders':'Shrinkers')+' on twisted bundles over '+kind+' Grassmannians',zh+'迷向 Grassmann 扭曲丛上的'+(steady?'稳态孤立子':exp?'膨胀子':'收缩子')];
 const fibre='$\\operatorname{'+group+'}(r-1,N-2)$';
 const summary=!eps?blurb:inc?['Over each nonzero '+(sym?'vector':'null vector')+' the incidence map has fibre '+fibre+'. Its complex dimension is the limit of the scalar curvature.', '投影到非零'+(sym?'向量':'各向同性向量')+'处的纤维为 '+fibre+'，其复维数恰为标量曲率的极限。']:compact?['The zero section and the isotropic flag at infinity have complex codimensions $r$ and one. The radial Ricci eigenvalue runs through the full spectrum.','零截面与无穷远处的迷向旗流形复余维分别为 $r$ 和一。径向 Ricci 特征值取遍整个谱。']:steady?['Here $\\det E=K_X$. Taking $(r,N,a)=(2,'+(sym?6:8)+',2)$ gives a complete example in real dimension '+(sym?18:22)+'.','此时 $\\det E=K_X$。取 $(r,N,a)=(2,'+(sym?6:8)+',2)$ 即得实维 '+(sym?18:22)+' 的完备例子。']:exp?['All four horizontal blocks have distinct shifts. On a rank-two bundle the Ricci eigenvalue of the second block changes sign twice.','四个水平块对应不同平移量。秩二丛的一个具体例子中，第二块 Ricci 特征值恰变号两次。']:['Twisting makes every horizontal coefficient grow at infinity. A smooth cone occurs already for $(r,N,a)=(2,'+(sym?6:8)+',1)$.','扭曲后所有水平方向的系数在无穷远均发散。取 $(r,N,a)=(2,'+(sym?6:8)+',1)$ 即得渐近锥形例子。'];
 const par=(eps?condition.replaceAll('N','I'):condition).slice(0,-1)+(sh?t`,\ \lambda=1/2$`:exp?t`,\ \lambda=-1/2$`:t`,\ \lambda=0$`);
 const data=eps?'$X='+base+t`,\ r\ge2,\ d=N-2r`+(sym?t`\in 2\mathbb Z_{\ge1}`:t`\ge3`)+t`,\ a\in\mathbb Z_{\ge0}$. $h=\dim_{\mathbb C}X=rd+`+(sym?'r(r+1)/2':'r(r-1)/2')+',\\ m=h+r,\\ I=N-r'+(sym?'+1':'-1')+'$':t`$2\le r\le N-2,\ a\in\mathbb Z_{\ge0},\ d=N-r,\ m=r(d+1)$`;
 const bundle=t`$E=S\otimes(\det S)^a$`;
 const form=t`\begin{gathered} t=\log\|v\|^2,\quad x=\Phi'(t),\quad F=dx/dt\\ \omega=b H_r+i\partial\bar\partial\Phi(t),\qquad f=\alpha x \end{gathered}`;
 const metric=[data+'. Write $S$ for the tautological bundle and take '+bundle+' with its induced metric. Projectivization parametrizes lines. Use '+par+'. The Plücker form $H_r$ integrates to $2\\pi$ on a line.',
 data+'。取重言丛 $S$，令 '+bundle+'，使用诱导度量，射影化取直线约定。参数满足 '+par+'。Plücker 形式 $H_r$ 在一条直线上积分为 $2\\pi$。'];
 ATLAS_DATA.push({id,slug,type,group:sh?(compact?'closed':'open'):type,family:'kahler',compact,gradient:true,kahler:true,
  space,spaceTex:space,name,summary,metric,formula:form,dim:eps?'2(h+r)':'2r(N−r+1)',fits:(eps?(sym?'18':steady?'22':'18'):steady?'16':'12')+'+even',symmetry:eps?(sym?'Sp(N/2)':'SO(N)'):'U(N)',authors:steady?'Atlas specialization · J. Schäfer (Theorem 1.2)':'Atlas specialization',year:'',recordedBy:'Wen-Qi Li',refs:[],
  related:defs.filter(v=>v[1]!==key).map(v=>sibling(v[1])).concat(eps?key:steady?'schafer-vector':compact?'admissible-projective-bundles':exp?'negative-sum-expander':'dw-product-vectors'),
  keywords:(eps?group+' '+tag+' isotropic '+zh+'迷向 ':'')+'cohomogeneity one flag variety Plücker tautological vector bundle momentum Grassmannian 余齐性一 齐性向量丛 旗流形'});
 const fields={},brief=AtlasBriefs[slug]={},sources=lit.slice();
 const signs={sectional:'mixed',operator:'mixed',scalar:exp?'other':'positive',pic:'fails',pic1:'fails',pic2:'fails',precision:'exact'};
 ATLAS_FACTS.push({id,fields,signs,sources,mode:compact?'unstable':steady?'linear':exp?'strict':'unlisted',ric:steady?'nonnegative':exp||compact?'other':'mixed',end:compact?'compact':steady||inc?'other':'cone'});
 const put=(key,en,zh,lead,refs=[])=>{fields[key]=[en,zh,refs];if(lead)brief[key]=Array.isArray(lead)?lead:[lead,lead]};
 put('odeSource',steady?'Schäfer’s Theorem 1.2 applies. The flag data and curvature calculations are worked out here.':
 'We use the bundle determinant calculation of Schäfer and the momentum method of Dancer and Wang. The flag data, endpoint argument and curvature estimates below are atlas calculations. The steady existence theorem alone does not imply this case.',
 steady?'此处适用 Schäfer 定理 1.2。旗流形数据和曲率由本站计算。':'采用 Schäfer 的向量丛行列式计算及 Dancer 与 Wang 的动量法。下列旗流形数据、端点论证与曲率估计为本站推导，稳态存在定理本身不推出本例。',steady?'Schäfer · Theorem 1.2':['Momentum method and atlas calculation','动量法与本站推导'],steady?[1]:[1,2]);
 const flag=eps?'$Z=\\mathbb P(E)=\\{(L,U): L\\subset U\\in X,\\ \\dim L=1\\}$':t`$Z=\mathbb P(E)=\operatorname{Fl}(1,r;N)$`;
 const theta=t`$\Theta=i\partial\bar\partial t=H_1+aH_r$`;
 const mult=sym?'d+1':'d', other=sym?'h-d-r':'h-d-r+1';
 const slopes=eps?t`$(\beta_i;d_i)=(x;r-1),(b+(a+1)x;`+mult+t`),(b+(a+1/2)x;r-1),(b+ax;`+other+')$':t`$(\beta_i;d_i)=(x;r-1),(b+(a+1)x;d),(b+ax;(r-1)d)$`;
 const decomp=sym?t`\operatorname{Sym}^2 U^*`:t`\Lambda^2 U^*`;
 const blocks=eps?['Use an adapted unitary basis starting with $L$. Besides $\\operatorname{Hom}(L,U/L)$ the tangent space has $\\operatorname{Hom}(U,\\mathbb C^d)\\oplus '+decomp+'$. On these last two summands $H_r$ measures the full squared matrix norm and $H_1$ only the first column. In the off-diagonal pairs involving the first index exactly half the norm lies in that column. Thus $bH_r+x\\Theta$ has four blocks, with coefficients and complex multiplicities ', '取以 $L$ 为首向量方向的适配酉基。除 $\\operatorname{Hom}(L,U/L)$ 外，切空间还有 $\\operatorname{Hom}(U,\\mathbb C^d)\\oplus '+decomp+'$。后两项上 $H_r$ 取矩阵全范数平方，$H_1$ 只取首列。涉及首指标的非对角成对项恰有一半范数平方落在首列。因此 $bH_r+x\\Theta$ 的四块系数与复重数为 ']:['In the three off-diagonal blocks for $1+(r-1)+d$, the horizontal form $bH_r+x\\Theta$ has coefficients and complex multiplicities ','按 $1+(r-1)+d$ 分块，水平形式 $bH_r+x\\Theta$ 在三个非对角块上的系数与复重数为 '];
 const pencil=t`$P=\prod\beta_i^{d_i},\quad H=P'/P,\quad F'+(H-\alpha)F=r-\lambda x$`;
 const sol=t`$F(x)=e^{\alpha x}P(x)^{-1}\int_0^x(r-\lambda y)P(y)e^{-\alpha y}\,dy$`;
 put('odeSystem','On '+flag+' take the hyperplane form $H_1$ from the line and $H_r$ from the plane. The tautological line over $Z$ gives '+theta+'. '+blocks[0]+slopes+'.\n\n'+pencil+'. '+sol+'. Here primes on $F,P$ are in $x$, and $ds=dx/\\sqrt{2F}$ is radial arclength.',
 '在 '+flag+' 上取直线投影的超平面形式 $H_1$ 和平面投影的 $H_r$。由 $Z$ 上的重言线丛得 '+theta+'。'+blocks[1]+slopes+'。\n\n'+pencil+'。'+sol+'。这里 $F,P$ 的导数对 $x$ 取，径向弧长元为 $ds=dx/\\sqrt{2F}$。',t`$F'+(P'/P-\alpha)F=r-\lambda x$`);
 const ri=eps?t`$\mathrm{Ric}_Z=rH_1+(I-1)H_r=\lambda bH_r+r\Theta$`:t`$\mathrm{Ric}_Z=rH_1+(N-1)H_r=\lambda bH_r+r\Theta$`;
 const eqBundle=sym?t`\Lambda^2 S^*`:t`\operatorname{Sym}^2 S^*`;
 const adj=eps?['The restricted '+(sym?'alternating':'symmetric')+' form cuts out the base as a regular zero of $'+eqBundle+'$ on the ordinary Grassmannian. Varying $U$ toward its paired dual realizes every form of the required symmetry in the differential. Adjunction gives $c_1(X)=I[H_r]$. ', '在普通 Grassmann 流形上将'+(sym?'交错':'对称')+'型限制到重言丛，得到 $'+eqBundle+'$ 的截面。向对偶配对空间变动 $U$，微分可取遍所需对称类型，故零集正则。由伴随公式得 $c_1(X)=I[H_r]$。']:['',''];
 const eqn=t`$\mathrm{Ric}(\omega)=\mathrm{Ric}_Z-i\partial\bar\partial\log(PF)$`;
 const force=t`$\partial_t\log(PF)=r-\lambda x+\alpha F$`;
 put('odeProof',adj[0]+'The relative Euler sequence for $\\mathbb P(S)$ gives relative first Chern class $r[H_1]-[H_r]$ in units of $2\\pi$. Add the base term $'+(eps?'I':'N')+'[H_r]$. The invariant representative is unique since the ratio of any two invariant volume forms is constant and an exact invariant real $(1,1)$ form has an averaged constant potential. Thus '+ri+'.\n\nIn a holomorphic fibre coordinate $w$ on the tautological line, the volume density relative to a fixed flag density is proportional to $PF/|w|^2$. Hence '+eqn+'. The ODE gives '+force+'. Substitution yields the soliton equation since $\\nabla x$ generates real fibre dilation and is holomorphic. The last identity follows from the radial block $dx^2/(2F)+2F\\theta^2$ with $\\theta$ of period $2\\pi$.',
 adj[1]+'对 $\\mathbb P(S)$ 使用相对 Euler 序列，以 $2\\pi$ 为单位得相对第一陈类 $r[H_1]-[H_r]$，再加上底的 $'+(eps?'I':'N')+'[H_r]$。不变体积形式之比为常数，而正合不变实 $(1,1)$ 形式的势可平均成常数，故 '+ri+'。\n\n在重言线丛的全纯纤维坐标 $w$ 中，体积密度相对于固定旗流形密度正比于 $PF/|w|^2$，故 '+eqn+'。方程给出 '+force+'。由径向块 $dx^2/(2F)+2F\\theta^2$ 和周期 $2\\pi$ 的联络形式知 $\\nabla x$ 生成实纤维伸缩，因而为全纯向量场。代回即得孤立子方程。',['Ricci form on the two-step flag','两步旗流形上的 Ricci 形式']);

 finish({sh,compact,inc,steady,exp,sym,ort,eps,put,sources});
}

// Two exceptional homogeneous flags, with both projections displayed together.
// Norms use the pullback of the fundamental projective embeddings.
const roofRef={label:'E. Fatighenti, M. Kapustka, G. Mongardi & M. Rampazzo · Generalized homogeneous roofs · Proposition 2.5 and Table 1',url:'https://cris.unibo.it/retrieve/58cf8c2d-3701-407c-a2ea-f283ea8017c3/Algebr-Represent-Theor22.pdf#page=6'};
const specs=[
 ['G2','G₂',1,2,2,5,'(0,1),(1,0),(1,1),(1,2),(1,3),(2,3)',[1087657,840043],[700222,392207]],
 ['F4','F₄',2,3,3,20,'(0,1)^2,(1,0)^2,(1,1)^4,(2,1)^6,(2,2)^3,(3,2)^2,(4,2),(4,3)^2',[1699010,2203977],[1319025,1886054]]
];
const branches=['incidence','compact','steady','expander'];
for(const [tag,label,I,J,rank,hd,pairs,op,cl] of specs)for(const key of branches){
 const compact=key==='compact',inc=key==='incidence',steady=key==='steady',exp=key==='expander',sh=compact||inc;
 const type=sh?'shrinking':steady?'steady':'expanding';
 const slugof=k=>tag.toLowerCase()+'-flag-'+k,slug=slugof(key), id='RF'+tag+(branches.indexOf(key)+1);
 const h=String(hd), m=hd+rank, group=tag[0]+'_'+tag[1], X=group+'/P^{i}';
 const space=(compact?t`\mathbb P(\mathcal O\oplus E_0)`:'E_a')+t`\longrightarrow `+X;
 const names={incidence:['Incidence shrinkers','关联簇收缩子'],compact:['Compact projective bundle shrinkers','紧射影丛收缩子'],steady:['Steady solitons on dual bundles','对偶向量丛上的稳态孤立子'],expander:['Twisted bundle expanders','扭曲向量丛膨胀子']};
 const notes={incidence:['The other projection collapses a projective fibre at infinity. The limiting scalar curvature equals its complex dimension.','另一投影的射影纤维在末端塌缩，标量曲率的极限为该纤维的复维数。'],
 compact:[tag==='G2'?'The first projection gives both Ricci signs, while the second gives positive Ricci curvature.':'Both projections give Ricci curvature of mixed sign near the zero section.',tag==='G2'?'第一种投影在零截面附近 Ricci 正负兼有，第二种投影给出正定 Ricci。':'两种投影均在零截面附近给出正负兼有的 Ricci 曲率。'],
 steady:['The determinant of the rank-$r$ bundle is the canonical bundle of the base. Its two homogeneous presentations have different momentum polynomials.','秩 $r$ 的丛的行列式为底流形典范丛。两种齐性构造给出不同的动量多项式。'],
 expander:['The circle bundle over the common flag is the link. The positive shifts in the momentum polynomial determine all horizontal Ricci sign changes.','极限锥的截面是公共旗流形上的圆丛。动量多项式的正平移量决定各水平块的 Ricci 变号。']};
 const param=sh?t`$a=0,\ b=2r,\ \lambda=1/2$`:steady?t`$a=1,\ b>0,\ \lambda=0,\ \alpha=-u<0$`:t`$a\in\mathbb Z_{\ge2},\ b=2r(a-1),\ \lambda=-1/2,\ \alpha=-u<0$`;
 const desc=t`$Z=${group}/P^{${I},${J}},\quad (i,j)=(${I},${J})$`;
 const bundles=t`$X_i=${X},\quad E_a=(\pi_{i*}\mathcal O_Z(H_j))^*\otimes\mathcal O_{X_i}(-aH_i)$`;
 const dims=t`$r=${rank},\ h=\dim_{\mathbb C}X_i=${h},\ m=h+r=${m}$`;
 const metric=[desc+' or its reverse, '+dims+'. Use the projection $\\pi_i:Z\\to X_i$ and fundamental hyperplane forms normalized to degree $2\\pi$ on a line. '+bundles+'. '+param+'.',desc+' 或对调两指标，'+dims+'。取投影 $\\pi_i:Z\\to X_i$ 及在直线上积分为 $2\\pi$ 的基本超平面形式。'+bundles+'。'+param+'。'];
 const form=t`\begin{gathered}t=\log\|v\|^2,\quad x=\Phi'(t),\quad F=dx/dt\\ \omega=bH_i+i\partial\bar\partial\Phi(t),\qquad f=\alpha x\end{gathered}`;
 ATLAS_DATA.push({id,slug,type,group:sh?(compact?'closed':'open'):type,family:'kahler',compact,gradient:true,kahler:true,space,spaceTex:space,name:names[key].map(n=>label+' · '+n),summary:notes[key],metric,formula:form,dim:String(2*m),fits:String(2*m),symmetry:label+' × U(1)',authors:steady?'Atlas specialization · J. Schäfer (Theorem 1.2)':'Atlas specialization',year:'',recordedBy:'Wen-Qi Li',refs:[],related:branches.filter(k=>k!==key).map(slugof).concat((tag==='G2'?'f4':'g2')+'-flag-'+key,steady?'schafer-vector':inc?'grassmann-incidence':compact?'grassmann-compact':'grassmann-expander'),keywords:'exceptional flag manifold homogeneous roof momentum vector bundle '+tag+' 例外旗流形 余齐性一'});
 const fields={},brief=AtlasBriefs[slug]={},sources=[...lit,roofRef];
 const signs={sectional:'mixed',operator:'mixed',scalar:exp?'other':'positive',pic:'fails',pic1:'fails',pic2:'fails',precision:'exact'};
 ATLAS_FACTS.push({id,fields,signs,sources,mode:compact?'unstable':steady?'linear':exp?'strict':'unlisted',ric:steady?'nonnegative':exp||(compact&&tag==='G2')?'other':'mixed',end:compact?'compact':exp?'cone':'other'});
 function put(key,en,zh,lead,refs=[]){
  fields[key]=[en,zh,refs];if(lead)brief[key]=Array.isArray(lead)?lead:[lead,lead];
 }
 const geom=t`$\mathbb P(E_a)=Z,\quad \Theta=i\partial\bar\partial t=H_j+aH_i,\quad \mathrm{Ric}_Z=r(H_i+H_j)=\lambda b H_i+r\Theta$`;
 put('odeSource','The two projective bundle structures are in Table 1 of [3]. '+(steady?'Schäfer’s Theorem 1.2 applies since the curvature is invariant and $\\mathrm{Ric}_Z=r\\Theta$. ':'The construction below uses the momentum method of [1,2]. ')+'The specializations, endpoint analysis and curvature values are atlas calculations. The two choices of projection are grouped here.',
 '两个射影丛结构见文献 [3] 表 1。'+(steady?'由不变性及 $\\mathrm{Ric}_Z=r\\Theta$ 可用 Schäfer 定理 1.2。':'下列构造使用文献 [1,2] 的动量法。')+'具体代入、端点分析和曲率均由本站推导。两个投影合并为一条。',['Homogeneous flag and momentum construction','齐性旗流形与动量构造'],[1,2,3]);
 const mult=t`$${pairs}$`, pencil=t`$\beta_{p,q}=p b+(ap+q)x,\quad P=\prod\beta_{p,q},\quad H=P'/P$`;
 const sol=t`$F'+(H-\alpha)F=r-\lambda x,\quad F=\frac{e^{\alpha x}}{P(x)}\int_0^x(r-\lambda y)P(y)e^{-\alpha y}\,dy$`;
 put('odeSystem',t`Use Bourbaki numbering. Restrict the positive coroots to coordinates $(i,j)$ and omit $(0,0)$. In the displayed order the pairs $(p,q)$ are ${mult}. Superscripts denote complex multiplicities $d_i$. For the reverse projection interchange the two coordinates. In the curvature formulas the subscript on a block enumerates the pairs. Use the pair $(1,1)$ as the second block. Each root sphere has degree given by pairing with its coroot, so the horizontal coefficients, up to fixed scale per root, give ${pencil}.`+'\n\n'+sol+t`. Here primes on $P,F$ are in $x$ and $ds=dx/\sqrt{2F}$.`,
 t`按 Bourbaki 编号。将正余根投影至 $(i,j)$ 两个坐标并去掉 $(0,0)$，所列顺序下的 $(p,q)$ 为 ${mult}，上标为复重数 $d_i$。反向投影时交换坐标。曲率式的块下标枚举这些数对，约定第二块取 $(1,1)$。根球面上基本线丛的次数由与余根配对给出，故略去各根固定尺度后有 ${pencil}。`+'\n\n'+sol+t`。其中 $P,F$ 对 $x$ 求导，$ds=dx/\sqrt{2F}$。`,t`$F'+(P'/P-\alpha)F=r-\lambda x$`);
 const fact=t`$\mathrm{Ric}(\omega)=\mathrm{Ric}_Z-i\partial\bar\partial\log(PF),\quad \partial_t\log(PF)=r-\lambda x+\alpha F$`;
 put('odeProof',t`Both projections have fibres $\mathbb P^{r-1}$, on which the other fundamental class has degree one. Fibrewise evaluation embeds the dual of the direct image as the vector space spanned by the fibre in the fundamental representation. Take its induced metric and use lines for projectivization. The tautological line has class $-H_j-aH_i$. Restricting the anticanonical class of $Z$ to both fibres determines both coefficients. The invariant forms are unique in their classes by averaging potentials. Thus ${geom}.`+
 '\n\n'+t`In a local fibre coordinate $w$ of the tautological line the volume relative to a fixed flag density is proportional to $PF/|w|^2$. This yields ${fact}. Substitution proves the soliton equation since $\nabla x$ generates real fibre dilation and is holomorphic. The radial metric is $dx^2/(2F)+2F\theta^2$ with circle period $2\pi$.`,
 t`两个投影的纤维均为 $\mathbb P^{r-1}$，另一个基本类在纤维上的次数为一。沿纤维取值的对偶映射将直像的对偶嵌入基本表示，像为该射影纤维张成的向量空间。取诱导度量，射影化取直线。重言线丛的类为 $-H_j-aH_i$。将 $Z$ 的反典范类限制到两种纤维即确定两个系数。由平均势函数知不变形式在类内唯一，故 ${geom}。`+
 '\n\n'+t`在重言线丛的局部纤维坐标 $w$ 中，相对固定旗流形体积的密度正比于 $PF/|w|^2$，故 ${fact}。因 $\nabla x$ 生成实纤维伸缩且为全纯向量场，代入即得孤立子方程。径向度量为 $dx^2/(2F)+2F\theta^2$，圆周期为 $2\pi$。`,['Projectivization and Ricci form','射影化与 Ricci 形式']);
 if(sh){
  const roots=compact?cl:op;
  const bound=t`$k<10^6\alpha<k+1,\quad k=${roots[0]},\ ${roots[1]}$`;
  put('odeThreshold',bound+t` in the listed and reversed orders respectively. To verify, integrate $(x-2r)Pe^{-\alpha x}$ by parts at the rational endpoints. Its sign changes from positive to negative. `+(compact?t`After multiplying by $e^{\alpha x_+}$ bound the exponential by its degree 128 Taylor sum and add at most the next term divided by $1-\alpha x_+/130$. `:'')+'The rational check is in check-roots.py.',
  bound+'，依次对应所列顺序和反向。验证时在两个有理端点对 $(x-2r)Pe^{-\\alpha x}$ 分部积分，其积分从正变负。'+(compact?t`乘 $e^{\alpha x_+}$ 后用 128 次 Taylor 和夹逼指数，余项上界为下一项除以 $1-\alpha x_+/130$。`:'')+'有理数核查见 check-roots.py。',bound);
 }
 finish({sh,compact,inc,steady,exp,eps:true,put,sources,roof:true});
}
function finish({sh,compact,inc,steady,exp,sym,ort,eps,put,sources,roof=false}){
 if(sh){
  const X=compact?t`$x_{+}=2(r+1)$`:t`$x_{+}=\infty$`;
  const mom=t`$\int_0^{x_+} (2r-x) P(x)e^{-\alpha x}dx=0$`;
  put('odeParameters',X+'. Choose $\\alpha>0$ by '+mom+'. Under the normalized weight the mean of $x$ decreases strictly with derivative minus its variance. It tends to zero as $\\alpha\\to\\infty$ and '+(compact?'at zero exceeds $2r$, the mean for $x^{r-1}$, because the remaining factor increases strictly.':'tends to infinity as $\\alpha\\downarrow0$.')+' This gives a unique slope. The integrand changes sign once, so $F>0$ inside.',
  X+'。由 '+mom+' 确定 $\\alpha>0$。归一权下 $x$ 的均值严格递减，导数是方差的负值。当 $\\alpha\\to\\infty$ 时均值趋零，'+(compact?'在零处则大于权 $x^{r-1}$ 的均值 $2r$，因为剩余因子严格递增。':'当 $\\alpha\\downarrow0$ 时趋于无穷。')+'故斜率唯一。被积函数仅变号一次，内部 $F>0$。',mom);
 }
 const smooth=t`$F=x+O(x^2),\quad x=c\|v\|^2+O(\|v\|^4),\quad c>0$`;
 const close=t`$F=x_+-x+O((x_+-x)^2)$`;
 put('odeTip','At the zero section '+smooth+'. Indeed $P$ vanishes to order $r-1$, and $1/F-1/x$ is analytic. Inverting the integrated series shows that $\\Phi$ is smooth in the squared bundle norm with positive first derivative there. '+(compact?'At infinity '+close+'. With inverse fibre coordinate, $x_+-x$ is analytic in $e^{-t}$ with positive linear coefficient. Subtract $x_+t$ from the potential and retain its horizontal term $x_+\\Theta$. This closes the infinity divisor smoothly.':'The integral is positive for all $x>0$. The growth at infinity gives divergence of both $\\int dx/F$ and $\\int dx/\\sqrt{2F}$. Thus the full bundle is covered and the compact orbits give completeness.'),
 '零截面处 '+smooth+'。因为 $P$ 消失阶为 $r-1$，且 $1/F-1/x$ 解析。积分后反演得 $\\Phi$ 关于丛范数平方光滑，且该处一阶导数为正。'+(compact?'无穷远处 '+close+'。换用逆纤维坐标，$x_+-x$ 关于 $e^{-t}$ 解析且一次项系数为正。从势中减去 $x_+t$，另保留其水平项 $x_+\\Theta$，故光滑补上无穷远因子。':'所有 $x>0$ 处积分为正。末端增长阶使 $\\int dx/F$ 和 $\\int dx/\\sqrt{2F}$ 均发散，故覆盖全丛，由轨道紧致得完备。'),['Smooth extension and completeness','光滑延拓与完备性']);
 const eig=t`$\rho_0=\lambda-\alpha F',\quad\rho_i=\lambda-\alpha F h_i,\qquad h_i=\beta_i'/\beta_i$`;
 const scalar=t`$R=2m\lambda-2\alpha(r-\lambda x+\alpha F),\quad R'=2\alpha\rho_0$`;
 put('odeRicci',eig+'. Real multiplicities are $2,2d_i$ by the radial Hessian and the derivative of $'+(roof?'bH_i':'bH_r')+'+x\\Theta$. '+scalar+'.',eig+'。由径向 Hessian 及 $'+(roof?'bH_i':'bH_r')+'+x\\Theta$ 的导数得实重数 $2,2d_i$。'+scalar+'。',eig);
 const ori=eps?t`$(\lambda-\alpha)^{[2r]},\ \lambda^{[2h]}$`:t`$(\lambda-\alpha)^{[2r]},\ \lambda^{[2rd]}$`;
 const cap=t`$(1/2+\alpha)^{[2]},\ (1/2)^{[2m-2]}$`;
 const ks=t`$K_{0i}=-(Fh_i)'/2,\quad K_{0,J0}=-F''$`;
 put('sectional','Both signs occur. Along a radial geodesic the two scales $\\sqrt{\\beta_i},\\sqrt{2F}$ give '+ks+' by minus the second derivative in distance divided by the scale. At the zero section the second block gives $-(a+1)/(2b)$ while a '+(roof?'simple-root line (degree one in the fundamental embedding)':'Plücker line')+' in the totally geodesic base has curvature $2/b$ (it is also a projective line in the ambient projective space).',
 '正负兼有。沿径向测地线，尺度 $\\sqrt{\\beta_i},\\sqrt{2F}$ 对距离求二阶导数再除以尺度并取负，得 '+ks+'。在零截面，第二块给出 $-(a+1)/(2b)$，而全测地底内的'+(roof?'单根射影直线（基本嵌入下次数为一）':' Plücker 直线')+'在环境射影空间中也是射影直线，故曲率为 $2/b$。',t`$\inf K\le -(a+1)/(2b)<0<2/b\le\sup K$`);
 put('operator','Both signs by the two planes above. Real anti-invariant forms contribute at least $m(m-1)$ zero eigenvalues.','上面两个平面给出正负号。实反不变形式贡献至少 $m(m-1)$ 个零特征值。',t`$\dim\ker\mathcal R\ge m(m-1)$`);
 put('pic',t`Choose the radial unit $U$ and a unit $V$ in the second block. This block is complex, so both $K(U,V)$ and $K(U,JV)$ tend to $-(a+1)/(2b)$. On $(U,JU,V,-JV)$ the isotropic curvature tends to $-4(a+1)/b$.`,t`取径向单位向量 $U$ 和第二块内的单位向量 $V$。此块为复子空间，故 $K(U,V),K(U,JV)$ 均趋于 $-(a+1)/(2b)$。在 $(U,JU,V,-JV)$ 上迷向曲率趋于 $-4(a+1)/b$。`,t`$-4(a+1)/b<0$`);

 if(roof&&inc){
   const link=t`$L=\lambda/\alpha,\quad L^2\theta^2+(L/2)g_{H_j}$`;
   const vol=t`$\operatorname{Vol} B_s\asymp s^{2(h+1)}$`;
   put('infinity','The link is the circle bundle of the negative generator over $X_j$ with metric '+link+'. Project the unit sphere bundle along the second ruling. The projective fibres stay bounded. After rescaling, the horizontal metrics converge uniformly on annuli since $x\\sim Ls^2/2$. Horizontal lifts and the vanishing rescaled fibre diameters give convergence of distances.',
    '截面为 $X_j$ 上负生成元的圆丛，度量为 '+link+'。将单位球丛沿第二个投影映下，射影纤维直径有界。由 $x\\sim Ls^2/2$，缩放后水平度量在环带上一致收敛，由水平提升及缩放后纤维直径趋零得距离收敛。',link);
   put('volume',vol+'. The polynomial has degree $h$ and the radial measure is proportional to $P(x)dx$.',vol+'。多项式次数为 $h$，径向体积元正比于 $P(x)dx$。',vol);
 }else if(!compact){
  const link=t`$L=\lambda/\alpha,\quad L^2\theta^2+(L/2)g_\Theta$`;
  put('infinity',steady?'The spatial tangent cone is a ray. The circle stays bounded and the flag directions grow as $\\sqrt{s}$, giving orbit diameter $O(\\sqrt{s})$. This is a fixed-time limit.':
  (inc?(ort?'The link is on the unit null vectors of the complex quadric cone':'The spatial cone has link on the Hopf sphere $S^{2N-1}$')+', with $\\Theta$ descending to the hyperplane form. The map $(v,U)\\mapsto v$ collapses the bounded Grassmannian fibres. The induced horizontal metrics divided by $s^2$ converge uniformly on scaled annuli. Horizontal lifts and bounded fibre diameters give convergence of distances.':'The asymptotic cone has smooth link on the unit sphere bundle. The expansion of $F$ differentiates termwise, hence $|\\mathrm{Rm}|=O(s^{-2})$.')+' The link metric is given by '+link+' since $x\\sim Ls^2/2$.',
  steady?'等时空间切锥为射线。圆方向长度有界，旗流形方向按 $\\sqrt{s}$ 增长，轨道直径为 $O(\\sqrt{s})$。':
  (inc?(ort?'空间切锥的截面在复二次锥的单位各向同性向量集上':'空间切锥的截面在 Hopf 球面 $S^{2N-1}$ 上')+'，$\\Theta$ 下降为超平面形式。映射 $(v,U)\\mapsto v$ 塌缩直径有界的 Grassmann 纤维。水平度量除以距离平方在缩放环带上趋向截面度量，由水平提升及纤维直径界得距离收敛。':'渐近锥以单位球面丛为光滑截面。$F$ 的展开可逐项求导，故 $|\\mathrm{Rm}|=O(s^{-2})$。')+'由 $x\\sim Ls^2/2$ 得截面度量 '+link+'。',steady?['Ray','射线']:link);
  const vol=steady?t`$\operatorname{Vol} B_s\asymp s^m$`:inc?ort?t`$\operatorname{Vol} B_s\asymp s^{2(N-1)}$`:t`$\operatorname{Vol} B_s\asymp s^{2N}$`:t`$\operatorname{Vol} B_s\asymp s^{2m}$`;
  put('volume',vol+'. Integrate $P(x)\\,dx$ against the fixed orbit measure. Distance to the compact zero section differs from distance to a fixed point there by a bounded amount.',vol+'。体积元为固定轨道测度乘 $P(x)\\,dx$。到紧零截面的距离与到其中定点的距离之差有界。',vol);
 }
 if(compact||steady||exp){
   sources.push(compact?hm:lt);
   const ss=compact?['The projective bundle formula gives $h^{1,1}\\ge2$. Hall–Murphy gives at least one unstable direction for the shrinker entropy.','射影丛公式给出 $h^{1,1}\\ge2$。由 Hall–Murphy 得收缩子熵至少有一个不稳定方向。',['Linearly unstable','线性不稳定']]:
   exp?['The smooth cone asymptotics give strict linear stability in the weighted tensor space by Lavoyer–Thompson.','由光滑渐近锥性质和 Lavoyer–Thompson 定理可知加权张量空间中严格线性稳定。',['Strict linear stability','严格线性稳定']]:
   ['Linear stability in the weighted tensor space by the steady theorem of Lavoyer–Thompson.','由 Lavoyer–Thompson 的稳态定理，在加权张量空间中线性稳定。',['Linear stability','线性稳定']];
   put('stability',...ss,[roof?4:3]);
 }
 const aa=t`$Q=\sum d_i h_i^2,\ T=\sum d_i h_i^3/Q,\ Y=F'/F-T$`;
 const pair=t`$F'''=(\alpha-H)F''+2FQY$`;
 const p2=t`$Y'+(F'/F+T)Y=F''/F+3(\sum d_i h_i^4/Q-T^2)$`;
 put('odeBarrier',aa+'. Direct differentiation gives '+pair+' and '+p2+'. The variance is strictly positive because a zero shift and a strictly positive shift occur. On a component of $F^{\\prime\\prime}>0$, its left endpoint forces $Y\\ge0$ there, or if it starts at zero, $F^{\\prime}/F>1/x\\ge T$. The second identity keeps $Y>0$, then the first excludes a finite interior right endpoint. '+(compact?'Convexity up to the upper zero would force a negative derivative there despite $Y>0$.':exp?'Thus any positive part of the second derivative persists to infinity.':'The end expansion is strictly concave, ruling this out.')+' On a concave interval an interior zero of $F^{\\prime\\prime}$ would force $Y=0$ and $F^{(4)}>0$ by the variance, impossible.',
 aa+'。直接求导得 '+pair+' 及 '+p2+'。因同时有零平移和正平移，方差严格为正。在 $F^{\\prime\\prime}>0$ 的一个连通区间，若左端为内点则该处 $Y\\ge0$，若左端为零则 $F^{\\prime}/F>1/x\\ge T$。第二式保持 $Y>0$，由第一式排除内点右端。'+(compact?'若凸性持续至上端零点，则上端附近导数为负，与 $Y>0$ 矛盾。':exp?'故二阶导数一旦为正即持续至无穷远。':'末端展开严格凹，排除这种情形。')+'在凹区间内若 $F^{\\prime\\prime}$ 有内点零点，则由方差项得 $Y=0$ 且 $F^{(4)}>0$，矛盾。',exp?['At most one transition from concavity to convexity','从凹到凸至多转折一次']:t`$F''<0$`);
 const shift=t`$t_i=\beta_i(0)/\beta_i'$`;
 const rad=t`$N_i=(x+t_i)F'-F,\quad N_i'=(x+t_i)F''<0,\quad K_{0i}=-N_i/[2(x+t_i)^2]$`;
 if(!exp){
  const limit=compact?t`$N_i(x_+)=-(x_++t_i)$`:steady?t`$N_i(\infty)=-r/u$`:t`$N_i(\infty)=Lt_i-C$`;
  put('odeRadial','For each positive slope write '+shift+'. Then '+rad+'. Since $N_i(0)=t_i$, a positive shift gives minimum $-1/(2t_i)$ at the zero section. With '+limit+', there is precisely one sign change if the final value is negative and none otherwise. The zero shift gives positive curvature in the interior. Constant factors give zero.',
  '正斜率时记 '+shift+'，则 '+rad+'。由 $N_i(0)=t_i$ 得正平移块在零截面达到最小值 $-1/(2t_i)$。由 '+limit+' 知末值为负时恰变号一次，否则不变号。零平移块在内部为正，常系数块恒为零。',t`$\min K_{0i}=-1/(2t_i)\quad(t_i>0)$`);
 }
 const at='At the zero section the Ricci spectrum is '+ori+'. ',atz='零截面上的 Ricci 谱为 '+ori+'。';
 if(compact){
  const R=t`$R(M)=[R(x_*),m+2\alpha]$`;
  put('range',R+t`. If $\alpha\le1/2$ take $x_*=0$, giving $R(0)=m-2r\alpha$. Otherwise $x_*$ is the unique root of $F'=1/(2\alpha)$. Indeed $F'$ decreases from one to minus one, so $R'$ increases and its larger endpoint value of $R$ occurs at $x_+$.`,
  R+t`。若 $\alpha\le1/2$，取 $x_*=0$，则 $R(0)=m-2r\alpha$。否则 $x_*$ 是 $F'=1/(2\alpha)$ 的唯一根。因为 $F'$ 从一严格递减至负一，$R'$ 严格递增，比较两端知 $x_+$ 给出全局最大值。`,R);
  put('ricci',at+'At the other end it is '+cap+'. Since $F^{\\prime}$ decreases from $1$ to $-1$ and $0\\le Fh_i\\le F/x\\le1$, the radial branch fills the entire spectrum. Positivity holds precisely when the mean at trial slope $1/2$ is below $2r$.',
   atz+'另一端为 '+cap+'。由 $F^{\\prime}$ 从一递减至负一及 $0\\le Fh_i\\le F/x\\le1$，径向分支取遍整个谱。Ricci 正定当且仅当试取斜率 $1/2$ 时均值小于 $2r$。',t`$\bigcup\operatorname{spec}\mathrm{Ric}^\sharp=[1/2-\alpha,1/2+\alpha]$`);
 }else if(steady){
  const R=t`$R(M)=(0,2ur]$`;
  put('odeEnd',t`$F=r/u-r(m-1)/(u^2x)+O(x^{-2})$ by repeated integration by parts. Hence $x\sim s\sqrt{2r/u}$ and $R\sim2r(m-1)/x$.`,t`反复分部积分得 $F=r/u-r(m-1)/(u^2x)+O(x^{-2})$。故 $x\sim s\sqrt{2r/u}$ 且 $R\sim2r(m-1)/x$。`,t`$R\sim2r(m-1)/x$`);
  put('ricci',at+'The radial eigenvalue $uF^{\\prime}$ decreases from $u$ to zero. The others are $uFh_i$ between zero and $u$, strictly positive outside the zero section.',
   atz+'径向特征值 $uF^{\\prime}$ 从 $u$ 递减至零，其余特征值 $uFh_i$ 在零和 $u$ 之间，离开零截面后均为正。',t`$0\le\mathrm{Ric}\le u g$`);
  put('range',R+'. The profile increases from zero to $r/u$ and $R=2ur-2u^2F$.',R+'。剖面从零递增至 $r/u$，且 $R=2ur-2u^2F$。',R);
 }else{
  const den=t`$j=\deg P,\ J=\sum t_i,\ L=\lambda/\alpha,\ C=((j+1)L-r)/\alpha,\ D=(jC-LJ)/\alpha$`;
  const end=t`$F=Lx+C+D/x+O(x^{-2})$`;
  const tail=inc?roof?t`$R=(r-1)-2\alpha^2D/x+O(x^{-2})$`:ort?t`$R=(m-N+1)-2\alpha^2D/x+O(x^{-2})$`:t`$R=(m-N)-2\alpha^2D/x+O(x^{-2})$`:t`$R=-2\alpha^2D/x+O(x^{-2})$`;
  put('odeEnd','Take '+shift+' for nonconstant factors only and repeat by multiplicity. Then '+den+'. Integration by parts gives '+end+' and '+tail+'. '+(exp?t`If $D=0$ the next coefficient is $[x^{-2}]F=-(L/u)\sum(t_i-J/j)^2<0$ by substitution.`:t`Under the moment weight, integration by parts yields $\alpha C=L\mathbb E\sum t_i/(x+t_i)<LJ\mathbb E H/j=LJ\alpha/j$. Pair increasing shifts with decreasing reciprocals and use $P(0)=0$. Thus $D<0$.`),
   '只对非常系数项取 '+shift+'，按重数展开。令 '+den+'。分部积分得 '+end+' 及 '+tail+'。'+(exp?t`若 $D=0$，代回得下一项系数 $[x^{-2}]F=-(L/u)\sum(t_i-J/j)^2<0$。`:t`对矩条件中的权分部积分得 $\alpha C=L\mathbb E\sum t_i/(x+t_i)<LJ\mathbb E H/j=LJ\alpha/j$。这里将递增平移与递减倒数反向配对，并用 $P(0)=0$，故 $D<0$。`),tail);
  if(!exp){
   const R=inc?roof?t`$R(M)=(r-1,m-2r\alpha]$`:ort?t`$R(M)=(m-N+1,m-2r\alpha]$`:t`$R(M)=(m-N,m-2r\alpha]$`:t`$R(M)=(0,m-2r\alpha]$`;
   put('range',R+'. Strict concavity and $F^{\\prime}\\to L$ imply $\\rho_0<0$. Hence $R$ decreases strictly from the zero section.',R+'。严格凹性及 $F^{\\prime}\\to L$ 推出 $\\rho_0<0$，故 $R$ 自零截面严格递减。',R);
   put('ricci',at+t`Here $\alpha>1/2$ since $F'$ decreases strictly from one to $L$. The bounds follow from $0<Fh_i\le F/x<1$ for changing blocks. Constant directions retain eigenvalue $1/2$. As $F-Lx$ increases from zero to $C$, the zero shift has negative Ricci and each positive shift changes sign exactly once if $Lt_i<C$, staying positive otherwise.`,
   atz+t`因 $F'$ 从一严格递减至 $L$，故 $\alpha>1/2$。对变化块有 $0<Fh_i\le F/x<1$，常方向保持特征值 $1/2$。因 $F-Lx$ 从零递增至 $C$，零平移块 Ricci 为负。正平移块在 $Lt_i<C$ 时恰变号一次，否则恒正。`,t`$\min\rho=1/2-\alpha,\quad\max\rho=1/2$`);
  }else{
   const cut=t`$t=t_i,\ \bar t=J/j,\quad u_c=m/(2r-\bar t),\quad W=2uF-x,\quad B_\infty=2r-m/u$`;
   const weq=t`$2(x+t)\rho_i=W-t,\quad 2\rho_0=W',\quad R=2ur-m-uW$`;
   const wode=t`$W'+(H+u)W=2ur-1-xH,\quad(\partial_u W)'+(H+u)\partial_u W=2r-W$`;
   const wt=t`$t\ge\bar t:\ u_t=m/(2r-t)$`;
   const wu=t`$0<t<\bar t:\ 1/2<u_t<u_c,\quad \max_{x>0} W(x,u_t)=t$`;
   const count=t`$N_t=(x+t)F'-F,\quad N_t'=(x+t)F'',\quad K_{0i}=-N_t/[2(x+t)^2]$`;
   put('odeRicciSigns',cut+'. '+weq+t`. The shifts are $`+(roof?'t_{p,q}=p b/(ap+q)':eps?'0,b/(a+1),b/(a+1/2),b/a':'0,b/(a+1),b/a')+t`$, all below $2r$. For a positive shift the eigenvalue becomes positive somewhere precisely for $u>u_t$, with the following thresholds. `+wt+'. '+wu+'.\n\n'+
   t`Indeed $W(0)=0,\ W(\infty)=B_\infty$. By the radial sign result, $W$ decreases for $u\le1/2$, has one strict maximum for $1/2<u<u_c$, and increases for $u\ge u_c$. At $u_c$ its limit is $\bar t$. Now `+wode+t`. The first equation gives $W<2r$ by comparison. The second gives $\partial_u W>0$ at positive radii by the integrating factor $Pe^{ux}$. Thus the interior maximum increases strictly and continuously from $0$ to $\bar t$. Continuity up to the two endpoints follows from the tail expansion, uniform for $u$ in compact positive intervals by polynomial integration by parts.`+
   '\n\n'+t`At threshold a finite zero occurs only for $0<t<\bar t$, at the unique maximum. Above threshold there are two crossings if $B_\infty<t$ and one otherwise. For $t=0$, the sign at positive radii is negative for $u\le1/2$, positive for $u\ge m/(2r)$, and changes once from positive to negative in between.`,
   cut+'。'+weq+t`。平移量为 $`+(roof?'t_{p,q}=p b/(ap+q)':eps?'0,b/(a+1),b/(a+1/2),b/a':'0,b/(a+1),b/a')+t`$，均小于 $2r$。对每个正平移块，存在 Ricci 正值当且仅当 $u>u_t$。阈值为 `+wt+'，或由唯一解给出 '+wu+'。\n\n'+
   t`事实上 $W(0)=0,\ W(\infty)=B_\infty$。由径向分量的符号，$u\le1/2$ 时 $W$ 递减，$1/2<u<u_c$ 时恰有一个严格最大点，$u\ge u_c$ 时递增。在 $u_c$ 处极限为 $\bar t$。又有 `+wode+t`。第一式用比较原理得 $W<2r$。第二式用积分因子 $Pe^{ux}$ 得正半径处 $\partial_u W>0$。所以内点最大值从零连续严格递增至 $\bar t$。两端连续性由末端展开得到，因对多项式逐次分部积分，展开在 $u$ 的紧正区间上一致。`+
   '\n\n'+t`在阈值处，仅 $0<t<\bar t$ 时有有限零点，即唯一最大点。超过阈值后，若 $B_\infty<t$ 则变号两次，否则一次。对零平移块，在正半径处，$u\le1/2$ 时负，$u\ge m/(2r)$ 时正，中间情形由正变负一次。`,
   ['Sharp slope thresholds for the horizontal blocks','各水平块的精确斜率阈值']);
   if(!roof){
   const double=sym?t`$(r,N,a,u)=(2,6,3,2999/1000),\ t=1,\ B_\infty=2996/2999$`:ort?t`$(r,N,a,u)=(2,8,3,733/200),\ t=1,\ B_\infty=732/733$`:t`$(r,N,a,u)=(2,6,3,571/200),\ t=1/2,\ B_\infty=284/571$`;
   const integ=eps?'$P=x(4+4x)^'+(sym?'3':'4')+'(4+7x/2)(4+3x)^'+(sym?'3':'4')+t`,\ G=\sum_{k=0}^{`+(sym?'9':'11')+t`}(-1)^ku^{-k-1}[(2+x/2)P]^{(k)}$`:t`$P=x(2+4x)^4(2+3x)^4,\quad G=\sum_{k=0}^{10}(-1)^ku^{-k-1}[(2+x/2)P]^{(k)}$`;
   const ww=eps?t`$W(20)=2u[G(20)-e^{-20u}G(0)]/P(20)-20>10001/10000$`:t`$W(4)=2u[G(4)-e^{-4u}G(0)]/P(4)-4>251/500$`;
   put('odeThreshold',double+t`. The Ricci eigenvalue on the second block changes sign exactly twice. In fact $W(0)=0$ and $W(\infty)<`+(eps?1:"1/2")+t`$, but $W(`+(eps?20:4)+t`)>`+(eps?1:"1/2")+t`$. For a rational verification take `+integ+t`. Then $G'+uG=(2+x/2)P$, so `+ww+t`. The inequality holds even on replacing $e^{-`+(eps?20:4)+t`u}$ by either $0$ or $1$ (see check-flag.py). The single maximum proved above makes both crossings unique on their respective sides.`,
   double+t`。第二块的 Ricci 特征值恰变号两次。事实上 $W(0)=0$ 且 $W(\infty)<`+(eps?1:"1/2")+t`$，但 $W(`+(eps?20:4)+t`)>`+(eps?1:"1/2")+t`$。为精确核查，取 `+integ+t`。则 $G'+uG=(2+x/2)P$，故 `+ww+t`。把 $e^{-`+(eps?20:4)+t`u}$ 分别换成 $0$ 与 $1$，两端的有理数都满足该下界，见 check-flag.py。上述单峰性保证最大点两侧各有唯一交点。`,
   ['Two Ricci sign changes on a rank-two bundle','秩二向量丛上两次 Ricci 变号的实例']);
   }
   const slope=t`$F\le x+x^2/(2(r+1))$`;
   const touch=t`$F''\le 1/2-H(x+t)/t+HtF/[x(x+t)]\le 1/2-(r-1)/t<1/t$`;
   put('odeRadial',count+t`. At zero $F''(0)=2(1/2-u-\sum_{t_i>0}1/t_i)/(r+1)<0$ since $b/a<2r$ and $`+(eps?'h':'rd')+t`$ shifts are positive. Thus $K_{0,J0}=-F''$ stays positive for $u\ge u_c$, and changes once from positive to negative otherwise. The function $N_t$ starts at $t$, decreases on the concave part, increases on the convex part and tends to $Lt-C$.`+
   '\n\n'+t`For any $t>0$, the global minimum of $K_{0i}$ is $-1/(2t)$ at zero. The profile integral gives `+slope+t` by retaining only the factor $(y/x)^{r-1}$ in the kernel for $0<y<x$. At a first positive contact $N_t=(x+t)^2/t$, substitute $F'=(x+t)/t+F/(x+t)$ in the differentiated ODE. Since $Q\le H/x,\ H\ge(r-1)/x$ and $t<2r$, we get `+touch+t`. This contradicts $N_t'\ge 2(x+t)/t$. For $t=0$, $N_0$ starts at zero, so $K_{0i}$ changes from positive to negative exactly when $C<0$.`,
   count+t`。在零点 $F''(0)=2(1/2-u-\sum_{t_i>0}1/t_i)/(r+1)<0$，因 $b/a<2r$ 且有 $`+(eps?'h':'rd')+t`$ 个正平移量。故 $K_{0,J0}=-F''$ 在 $u\ge u_c$ 时恒正，否则恰由正变负一次。$N_t$ 由 $t$ 出发，趋于 $Lt-C$，先递减，只有在 $F$ 的凸区间才递增。`+
   '\n\n'+t`对每个 $t>0$，$K_{0i}$ 的全局最小值为零截面上的 $-1/(2t)$。对 $0<y<x$ 在积分核中仅保留因子 $(y/x)^{r-1}$，得到 `+slope+t`。若正半径处首次触及 $N_t=(x+t)^2/t$，则把 $F'=(x+t)/t+F/(x+t)$ 代入微分后的方程。利用 $Q\le H/x,\ H\ge(r-1)/x$ 和 $t<2r$ 得 `+touch+t`。这与 $N_t'\ge 2(x+t)/t$ 矛盾。若 $t=0$，则 $N_0$ 由零出发，故 $K_{0i}$ 当且仅当 $C<0$ 时由正变负。`,
   ['Sharp minima on positive-shift blocks','正平移块的径向曲率精确下界']);
   const kap=t`$\kappa=r-J/(2j),\quad D=j(mL-\kappa)/u^2,\quad R_0=2ur-m$`;
   const str=t`$u\le1/2:\ R(M)=[R_0,0)$`,str2=t`$mL\le\kappa:\ R(M)=(0,R_0]$`;
   put('range',kap+'. '+str+'. '+str2+t`. Otherwise $R$ has its unique minimum at $F'=L$, and supremum $\max(R_0,0)$ attained iff $R_0\ge0$. This follows from $R'=-2u^2(F'-L)$ and the derivative signs below.`,
    kap+'。'+str+'。'+str2+t`。其余情形 $R$ 在 $F'=L$ 处达到唯一径向最小值，上确界 $\max(R_0,0)$ 当且仅当 $R_0\ge0$ 时取到。由 $R'=-2u^2(F'-L)$ 和下列导数符号即得。`,['Three scalar regimes','标量曲率的三种情形']);
   put('ricci',at+t`At a first zero of $F'$ we would have $F''=1/2+FQ>0$, impossible. By the variance argument $F'$ can only decrease then increase, allowing either part to be empty. For $D\le0$ it decreases to $L$ from above. For $D>0$ it approaches $L$ from below, so crosses it once exactly if $u>1/2$. At equality the initial second derivative is $-2\sum_{t_i>0}1/t_i/(r+1)<0$. Using $Fh_i\le F/x$, the upper bound is attained iff $u\ge1/2$.`,
    atz+t`若 $F'$ 有首个零点，则 $F''=1/2+FQ>0$，矛盾。由方差论证 $F'$ 只能先减后增，允许一段为空。$D\le0$ 时从上方递减趋于 $L$。$D>0$ 时从下方趋于 $L$，故当且仅当 $u>1/2$ 时穿过一次。等号时初始二阶导数为 $-2\sum_{t_i>0}1/t_i/(r+1)<0$。由 $Fh_i\le F/x$ 得上界当且仅当 $u\ge1/2$ 时取到。`,t`$\min\rho=-1/2,\quad\sup\rho=\max(0,u-1/2)$`);
  }
 }
}
})();
