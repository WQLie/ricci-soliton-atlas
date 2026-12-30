/* Iwasawa hyperplanes and multiple Jordan chains. All scales are for lambda=-1/2. */
(()=>{
'use strict';
const t=String.raw, ref=(id,label)=>({label,url:'https://arxiv.org/pdf/'+id});
const sl=part=>ref('2212.04743#page=3','V. Sanmartín-López · Codimension one Ricci soliton subgroups of nilpotent Iwasawa groups · Main Theorem ('+part+')');
const jp='M. Jablonski, P. Petersen & M. B. Williams · ';
const stab=ref('1309.6017#page=9',jp+'Linear stability of algebraic Ricci solitons · Corollary 2.12 and Section 5');
const low=ref('1409.3251#page=2',jp+'On the linear stability of expanding Ricci solitons · Theorem 1.7');
const growth=ref('0704.0095#page=8','E. Breuillard · Geometry of locally compact groups of polynomial growth and shape of large balls · Corollaries 1.6, 1.9');
const pay=ref('0809.5068#page=17','T. L. Payne · The existence of soliton metrics for nilpotent Lie groups · Example 11 and Theorem 25');
const deriv=t`$D=\mathrm{Ric}^\sharp+I/2,\ (d\Phi_\tau)_e=\exp(-\tau D)$`;
const test=t`$|\mathrm{Rm}|+\rho_{\max}<\tfrac12\operatorname{tr}D=n/4+R/2$`;
const eig=t`$2\langle\mathrm{Ric}\,v,v\rangle=\sum_{i<j}\langle[e_i,e_j],v\rangle^2-\sum_i|[v,e_i]|^2$`;
function add(data,source,rho,desc,scalar,Q,sec,op,stability){
 const {id,slug}=data,fields={},brief=AtlasBriefs[slug]={};
 const put=(key,en,zh,lead,refs=[])=>{fields[key]=[en,zh,refs];if(lead)brief[key]=Array.isArray(lead)?lead:[lead,lead]};
 const profile=data.metric;
 ATLAS_DATA.push({type:'expanding',group:'expanding',family:'homogeneous',compact:false,kahler:null,gradient:false,recordedBy:'Wen-Qi Li',symmetry:'Left translations',spaceTex:data.space,refs:[],authors:'V. Sanmartín-López',year:'2022',...data,metric:[
 profile[0]+' Use the complete left-invariant metric on the simply connected group, with the indicated orthogonal Euclidean blocks and $s>0$. The soliton field generates the automorphisms '+deriv+'.',
 profile[1]+'取单连通群上的完备左不变度量，各块带标准内积且相互正交，$s>0$。孤立子向量场生成的自同构族满足 '+deriv+'。']});
 const signs={scalar:'negative',precision:'exact',operator:'mixed',sectional:'mixed',pic:'fails',pic1:'fails',pic2:'fails'};
 ATLAS_FACTS.push({id,ric:'mixed',end:'other',mode:'strict',sources:[source,stab,growth,...(id==='EXI04'?[low]:[])],signs,fields});
 put('ricci',rho+'. '+desc[0]+' Apply '+eig+' in an orthonormal basis. The eigenvalues of $D$ add on every nonzero bracket, verifying the derivation condition.',
 rho+'。'+desc[1]+'对正交归一基使用 '+eig+'。逐个非零括号检验可见 $D$ 的特征值可加，故为导子。',rho,[1]);
 put('range',scalar+t`. Constant, with $|\mathrm{Ric}|^2=-R/2$.`,scalar+t`。处处为常数，且 $|\mathrm{Ric}|^2=-R/2$。`,scalar);
 put('sectional',sec[0]+' '+sec[1],sec[0]+'。'+sec[2],sec[0]);
 put('operator',op[0]+' '+op[1],op[0]+'。'+op[2],op[0]);
 put('pic',t`The isotropic curvature has negative mean $4R/(n(n-1))$ over orthonormal four-frames. Weak PIC fails.`,t`迷向曲率在正交四标架上的平均值为 $4R/(n(n-1))<0$，故不满足弱 PIC。`,['Weak PIC fails','不满足弱 PIC']);
 const vol=t`$\operatorname{Vol} B(e,r)\sim c r^Q,\ c>0$`;
 put('volume',vol+'. '+Q+'. Each layer contributes its dimension times its degree.',vol+'，'+Q+'。各层按次数加权求和。',Q,[3]);
 put('cone','The pointed blow-down is the same graded group with the Carnot–Carathéodory distance induced on the first layer. The Riemannian curvature norm is constant before rescaling.','度量吹降极限是同一分次群，距离取第一层内积诱导的 Carnot–Carathéodory 距离。原度量的曲率范数处处相等。',['Carnot group','Carnot 群'],[3]);
 put('stability','Strict linear stability for the curvature-normalized Ricci flow. '+stability[0],'对曲率归一化 Ricci 流严格线性稳定。'+stability[1],['Strict linear stability','严格线性稳定'],id==='EXI04'?[2,4]:[2]);
}
const calc=['The atlas calculation uses the Koszul formula and contracts the full curvature tensor. Both signs occur on simple bivectors. See check-iwasawa.py.',
'本站用 Koszul 公式求联络并缩并完整曲率张量。可分解二向量上已有正负两种符号。计算见 check-iwasawa.py。'];
const pv=t`$X+Z,Y+W$`;
const two=t`$K=-3|[X,Y]|^2/4+|J_W X+J_Z Y|^2/4-\langle J_Z X,J_W Y\rangle$`;
const bound=t`$|[X,Y]|\le s|X||Y|,\ \|J_Z\|\le s|Z|$`;
const ab=t`$a=|X||Y|,\ b=|Z||W|,\ a+b\le1$`;
const eq=t`$((i,0),1)/\sqrt2,\ ((j,0),-k)/\sqrt2,\ ij=k$`;
add({id:'EXI01',slug:'iwasawa-division',dim:'11, 23',fits:'11,23',
 name:['Quaternionic and octonionic Iwasawa hyperplanes','四元数与八元数 Iwasawa 超平面'],
 space:t`(\operatorname{Im}\mathbb K\oplus\mathbb K)\oplus\mathbb K,\quad\mathbb K=\mathbb H,\mathbb O`,
 summary:[t`Removing a real direction from one simple root space in type $A_2$ gives a two-step nilsoliton. The largest sectional curvature occurs on a plane mixing horizontal and central vectors.`,
 t`在 $A_2$ 型的一个单根空间去掉一个实方向得到二步幂零孤立子。最大截面曲率由同时含有水平分量和中心分量的平面取到。`],
 metric:[t`The ambient spaces in case (iii) are $SL_3(\mathbb H)/Sp(3)$ and $E_6^{-26}/F_4$. Write $\ell=\dim_{\mathbb R}\mathbb K=4,8$. The last summand is central.`,
 t`主定理 (iii) 的环境空间是 $SL_3(\mathbb H)/Sp(3)$ 和 $E_6^{-26}/F_4$。记 $\ell=\dim_{\mathbb R}\mathbb K=4,8$，末块为中心。`],
 formula:t`[(a,b),(a',b')]=s(ab'-a'b),\qquad s^2=1/(3\ell-2)`,
 keywords:'division algebra quaternions octonions nilsoliton Iwasawa A2 Cayley',related:['iwasawa-outer','quaternionic-heisenberg-expander','mixed-quaternionic-nilsoliton']},
 sl('iii'),t`$2\mathrm{Ric}^\sharp/s^2=(-\ell,1-\ell,\ell-1)$`,
 [t`The blocks have dimensions $\ell-1,\ell,\ell$. Multiplication by any unit preserves the norm.`,t`三块的维数为 $\ell-1,\ell,\ell$。任意范数为一的元素的左乘或右乘均保范数。`],
 t`$R=-\ell(\ell-1)s^2/2$`,t`$Q=4\ell-1$`,
 [t`$-3s^2/4\le K\le s^2/2$`,
 'Both endpoints are sharp. For an orthonormal pair '+pv+' with central parts $Z,W$, define '+t`$\langle J_Z X,Y\rangle=\langle Z,[X,Y]\rangle$`+'. Koszul gives '+two+'. Norm multiplicativity and Cauchy–Schwarz give '+bound+'. With '+ab+' the lower bound follows from $3a^2/4+ab\\le3/4$. For the upper bound use $|X||W|+|Y||Z|\\le1$ and $ab\\le1/4$. Unit vectors in separate horizontal summands give the minimum. The maximum is realized by '+eq+' inside a quaternionic subalgebra.',
 '两端均取到。对正交单位向量 '+pv+'，设中心分量为 $Z,W$，定义 '+t`$\langle J_Z X,Y\rangle=\langle Z,[X,Y]\rangle$`+'。Koszul 公式给出 '+two+'。由范数乘性和 Cauchy–Schwarz 不等式有 '+bound+'。令 '+ab+'，从 $3a^2/4+ab\\le3/4$ 得下界，利用 $|X||W|+|Y||Z|\\le1$ 和 $ab\\le1/4$ 得上界。两个水平直和分量各取一个单位向量即得最小值。四元数子代数中的 '+eq+' 给出最大值。'],
 [t`$|\mathrm{Rm}|^2/s^4=93,\ 938\quad(\ell=4,8)$`,...calc],
 ['This follows from the two-step theorem in Section 5.','由第 5 节的二步幂零孤立子稳定性定理得到。']);
const enough=['By Cauchy–Schwarz, Corollary 2.12 applies if '+test+'. ','由 Cauchy–Schwarz 不等式，推论 2.12 的一个充分条件为 '+test+'。'];
const wit=['These two planes certify both signs. The values need not be the global extrema.','这两个平面证明存在正负两种曲率。此处未断定它们是全局极值。'];
const b2=t`$(n/4+R/2-\rho_{\max})/s^2=(d^2+d+2)/2>\sqrt{2d^2+3d}$`;
add({id:'EXI02',slug:'iwasawa-quadric',dim:'2d+2, d≥2',fits:'6+even',
 name:['Three-step factors from the hyperbolic quadric','双曲二次曲面导出的三步幂零因子'],
 space:t`\mathbb RT\oplus\mathbb R^d_U\oplus\mathbb R^d_V\oplus\mathbb R Z`,
 summary:[t`Delete one short-root direction in case (iv) for $SO_0(2,d+3)/(SO(2)\times SO(d+3))$. The matching direction in the next layer splits off as a flat line. This entry describes the complementary nilsoliton.`,
 t`在主定理 (iv) 的 $SO_0(2,d+3)/(SO(2)\times SO(d+3))$ 情形删去一个短单根方向。下一层与之配对的方向分裂出一条平直直线。此处列出其正交补上的幂零孤立子。`],
 metric:[t`Take $d\ge2$ and $1\le i,j\le d$. In the full nilpotent group the same brackets run to $d+1$. After deleting $U_{d+1}$, $V_{d+1}$ is central and orthogonal to all brackets.`,
 t`取 $d\ge2$ 及 $1\le i,j\le d$。原幂零群的同类括号中指标取至 $d+1$。删去 $U_{d+1}$ 后，$V_{d+1}$ 成为与所有括号正交的中心方向。`],
 formula:t`[T,U_i]=sV_i,\quad [U_i,V_j]=s\delta_{ij}Z,\quad s^2=1/(d+2)`,
 keywords:'quadric B2 three-step real SO nilsoliton Iwasawa',related:['iwasawa-outer','nil-four-expander']},
 sl('iv'),t`$2\mathrm{Ric}^\sharp/s^2=(-d,-2,0,d)$`,
 ['The order is $T,U,V,Z$. The incoming and outgoing terms cancel on $V$.','顺序为 $T,U,V,Z$。在 $V$ 上两个求和项抵消。'],
 t`$R=-ds^2$`,t`$Q=3d+4$`,
 [t`$K(T,U_i)=-3s^2/4,\quad K(U_i,Z)=s^2/4$`,...wit],
 [t`$|\mathrm{Rm}|^2/s^4=2d^2+3d$`,calc[0]+' Reflection of each pair $(U_i,V_i)$ forces every label to occur an even number of times in a nonzero curvature component. At unit bracket scale the connection on any subset of labels is unchanged. Thus the squared norm has the form $Ad+B\\binom d2$. At $d=2,3$ it is $14,27$.',calc[1]+'各对 $(U_i,V_i)$ 可独立同时反号，故非零曲率分量的每个指标标签都出现偶数次。单位括号尺度下取任意标签子集不改变该子系统上的联络。平方范数形如 $Ad+B\\binom d2$，在 $d=2,3$ 时分别为 $14,27$。'],
 [enough[0]+'Here '+b2+'.',enough[1]+'本例满足 '+b2+'。']);
const v3=t`$\operatorname{ad}_e^*\operatorname{ad}_e-\operatorname{ad}_e\operatorname{ad}_e^*$`;
const m3=t`$e=(E_{12}+E_{34})/\sqrt2$`;
const m4=t`$U\ni u\mapsto(u,-u)/\sqrt2,\ (v,w)\in V\mapsto(w-v)/\sqrt2$`;
const a3=t`$(n/4+R/2-\rho_{\max})/s^2$`;
add({id:'EXI03',slug:'iwasawa-outer',dim:'11, 23',fits:'11,23',
 name:['Iwasawa hyperplanes of type A₃','A₃ 型 Iwasawa 超平面'],
 space:t`\{X\in\mathfrak n_4(\mathbb K):\operatorname{Re}(x_{12}+x_{34})=0\}`,
 summary:[t`The unit normal has equal components along the two outer simple roots. The first and third layers have Ricci curvatures of opposite signs. The middle layer lies in the Ricci kernel.`,
 t`单位法向量在两端单根方向上分量等长。第一层和第三层的 Ricci 曲率符号相反，第二层为 Ricci 张量的核。`],
 metric:[t`Use strictly upper triangular matrices over $\mathbb K=\mathbb C,\mathbb H$ with $d=\dim_{\mathbb R}\mathbb K=2,4$ and the real Frobenius metric. Group the entries into $L=(12,34)$ subject to the displayed constraint, $U=23$, $V=(13,24)$ and $Z=14$.`,
 t`取 $\mathbb K=\mathbb C,\mathbb H$ 上的严格上三角矩阵，$d=\dim_{\mathbb R}\mathbb K=2,4$，内积为实 Frobenius 内积。分块为满足上述约束的 $L=(12,34)$ 及 $U=23$，$V=(13,24)$，$Z=14$。`],
 formula:t`[X,Y]=s(XY-YX),\quad s^2=1/(4d-1)`,
 keywords:'nilsoliton Iwasawa A3 complex quaternionic upper triangular',related:['iwasawa-division','iwasawa-quadric','parabolic-nilradical']},
 sl('vi'),t`$2\mathrm{Ric}^\sharp/s^2=(-2d,1-2d,0,2d-1)$`,
 ['In the order $L,U,V,Z$ the unrestricted values at unit scale are $(-2d,-2d,0,2d)$. Removing '+m3+' adds '+v3+'. Indeed '+m4+', so the corrections on $V$ cancel.',
 '按 $L,U,V,Z$ 排列，单位尺度下未限制时的值为 $(-2d,-2d,0,2d)$。删去 '+m3+' 后的修正为 '+v3+'。由 '+m4+' 可见 $V$ 上的修正抵消。'],
 t`$R=-d(2d-1)s^2$`,t`$Q=10d-1$`,
 [t`$K(iE_{12},E_{23})=-3s^2/4,\quad K(iE_{12},E_{14})=s^2/4$`,...wit],
 [t`$|\mathrm{Rm}|^2/s^4=66,\ 644\quad(d=2,4)$`,...calc],
 [enough[0]+'For $d=2,4$ respectively, '+a3+' equals $59/4,275/4$, exceeding $\\sqrt{66},\\sqrt{644}$.',enough[1]+'对 $d=2,4$，'+a3+' 分别为 $59/4,275/4$，大于相应的 $\\sqrt{66},\\sqrt{644}$。']);
const chain=t`$C_i=m_i(m_i^2-1)/12,\quad C=\sum_i C_i,\quad s^2=1/[2(C+1)]$`;
const block=t`$A=\operatorname{ad}_T|_V=S+H,\ S^*=S,\ H^*=-H,\ M=-S^2-[S,H]$`;
const conn=t`$\nabla_T v=Hv,\ \nabla_vT=-Sv,\ \nabla_v w=\langle Sv,w\rangle T,\ \nabla_T T=0$`;
const j=t`$J=(\max_i m_i-1)/2\ge1$`;
const coef=t`$E_{ij}\leftrightarrow\sqrt{\binom{m_i-1}{j-1}} x^{m_i-j}y^{j-1}$`;
const sj=t`$S=s(y\partial_x+x\partial_y)/2$`;
const trace=t`$C_4=\operatorname{tr}(S^4)/s^4=\sum_i C_i(3m_i^2-7)/20\le C^2$`;
const norm=t`$|\mathrm{Rm}|^2/4=s^4[(C^2+C_4)/2+C]<1/4$`;
const margin=t`$\rho_{\max}=s^2J\le1/6,\ n/4+R/2>(n-1)/4\ge3/2$`;
add({id:'EXI04',slug:'jordan-nilsoliton',dim:'1+Σmᵢ',fits:'6+',authors:'Atlas specialization · T. L. Payne (Example 11)',year:'',
 name:['Nilsolitons with several Jordan chains','多条 Jordan 链的幂零孤立子'],
 space:t`\mathbb R T\ltimes V,\quad V=\bigoplus_{i=1}^h \mathbb R^{m_i}`,
 summary:[t`The same vector $T$ acts on every chain of the abelian ideal. The nilpotency step is the longest chain length. The highest sectional curvature depends only on this length and the normalization.`,
 t`同一个 $T$ 作用在交换理想的所有链上。幂零步数为最长链的长度。最大截面曲率仅依赖此长度与归一化尺度。`],
 metric:[t`Take $h\ge2$, $m_i\ge2$, $\max m_i\ge3$ and $1\le j<m_i$ in the brackets. Apply the single-chain weights to each block of Payne’s Example 11 with one common factor. `+chain+'.',
 t`取 $h\ge2$，$m_i\ge2$，$\max m_i\ge3$，括号中 $1\le j<m_i$。对 Payne 例 11 的各块采用单链权重及公共尺度。`+chain+'。'],
 formula:t`[T,E_{ij}]=s\sqrt{j(m_i-j)}\,E_{i,j+1},\qquad [V,V]=0`,
 keywords:'Jordan blocks almost abelian nilpotent nilsoliton filiform Payne',related:['filiform-standard','nil-four-expander','filiform-central']},
 pay,t`$\rho_T=-Cs^2,\quad\rho_{ij}=s^2(j-(m_i+1)/2)$`,
 [t`The sum of squared weights on chain $i$ is $2s^2 C_i$. The difference of adjacent Ricci eigenvalues equals $\rho_T+1/2=s^2$.`,
 t`第 $i$ 条链上的权重平方和为 $2s^2 C_i$。相邻 Ricci 特征值之差为 $\rho_T+1/2=s^2$。`],
 t`$R=-Cs^2$`,t`$Q=1+\sum_i m_i(m_i+1)/2$`,
 [t`$\operatorname{range}K=[\lambda_{\min}(M),s^2J^2]$`,
 'Here '+j+'. Use the two operator blocks below. Every bivector in the first is simple. On an extreme eigenvector of $S$ the Rayleigh quotient of $M$ is $-s^2J^2$. The top eigenvalue of $M$ is at most $s^2J$ because $-[S,H]$ is diagonal with entries $\\rho_{ij}$. In the second block all values lie between $\\pm s^2J^2$, and the two extreme eigenvectors of $S$ span a maximizing plane.',
 '其中 '+j+'。下列曲率算子的第一块全由可分解二向量组成。取 $S$ 的极端特征向量，$M$ 的 Rayleigh 商为 $-s^2J^2$。由于 $-[S,H]$ 为对角元 $\\rho_{ij}$ 的对角阵，$M$ 的最大特征值至多为 $s^2J$。第二块的谱在 $\\pm s^2J^2$ 之间，$S$ 两端的特征向量张成最大平面。'],
 [t`$\mathcal R=M\oplus(-\Lambda^2 S)$`,block+'. The blocks are on $T\\wedge V$ and $\\Lambda^2V$. Use '+conn+'. On each chain '+coef+' identifies '+sj+', whose eigenbasis consists of monomials in $x+y,x-y$.',
 block+'。两块分别作用于 $T\\wedge V$ 和 $\\Lambda^2V$。代入 '+conn+' 即得。对每条链用 '+coef+'，得到 '+sj+'，在 $x+y,x-y$ 的单项式基下对角化。'],
 ['Theorem 1.7 covers dimension six. For $n\\ge7$ the atlas checks the following estimate. '+enough[0]+'Summing fourth powers gives '+trace+'. Squaring the operator blocks gives '+norm+'. Finally '+margin+'.',
 '定理 1.7 覆盖六维情形。对 $n\\ge7$，本站核算如下。'+enough[1]+'四次方求和得 '+trace+'。对算子两块平方求迹得 '+norm+'。再用 '+margin+' 即得。']);
})();
