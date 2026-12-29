/* Non-Einstein compact Kähler examples. Families overlap. Unless specified,
   moment coordinates are anticanonical (for the form of g/2). */
(() => {
  const r=String.raw;
  const ref=(label,url)=>({label,url:url.startsWith('https://')?url:'https://arxiv.org/pdf/'+url});
  const hm=ref('Hall–Murphy · Linear stability of Kähler-Ricci solitons · Thm. 1.1 and proof','1008.1023#page=9');
  const ln=ref('Li–Ni · Kähler-Ricci shrinkers with nonnegative orthogonal bisectional curvature · Thm. 1.2','1903.02615#page=2');
  const dw=ref('Dancer–Wang · On Ricci solitons of cohomogeneity one · (3.24), Prop. 3.25, Rem. 3.26, Thm. 3.30, Ex. 3.31–3.34','0802.0759#page=19');
  const acg=ref('Apostolov–Calderbank–Gauduchon–Tønnesen-Friedman · Hamiltonian 2-forms IV · Thm. 1, Cor. 1','math/0511119#page=7');
  const wz=ref('Wang–Zhu · Kähler-Ricci solitons on toric manifolds · Thm. 1.1','https://maths-people.anu.edu.au/~wang/publications/2-AdvMath2004.pdf');
  const sh=ref('Hall · Computing Perelman’s ν-functional · Thms. 1.2, 1.4 and §3','0902.2805');
  const nsy=ref('Nitta–Saito–Yotsutani · Relative Ding and K-stability of toric Fano manifolds · Tables 1–3','1712.01131#page=11');
  const fg=ref('Fanography · Mori–Mukai numbers, blowup models and anticanonical degrees','https://fanography.info/');
  const cc=ref('Cable–Süß · On the classification of Kähler-Ricci solitons on Gorenstein del Pezzo surfaces · Thm. 1.8, Table 3','1705.02920#page=15');
  const is=ref('Ilten–Süß · K-stability for Fano manifolds with torus action of complexity one · Thm. 6.2','1507.04442#page=19');
  const err=ref('Süß · Erratum for “Fano Threefolds with 2-Torus Action” · Thm. 1.1','https://ems.press/content/serial-article-files/26447');
  const mw=ref('Miao–Wang · Kähler-Ricci solitons on Fano threefolds with non-trivial moduli · Thms. 1.1, 6.1, 6.6 and §§6–7','2309.14212#page=20');
  const ps=ref('Podestà–Spiro · Kähler-Ricci solitons on homogeneous toric bundles II · Thm. 1.1','math/0604071');
  const nk=ref('Nakagawa · Kähler-Ricci solitons on certain toric bundles · Ex. 1.1, Def. 2.4, Thms. 2.12–13','https://www.jstage.jst.go.jp/article/kyushujm/73/2/73_379/_pdf');
  const ajl=ref('Apostolov–Jubert–Lahdili · Weighted K-stability and coercivity · Thm. 3, Lemma 5.11','2104.09709#page=6');
  const dc=ref('Delcroix · K-stability of Fano spherical varieties · Thm. A','1608.01852#page=3');
  const dg=ref('Delgove · Kähler-Ricci solitons on horospherical manifolds · Thm. 1.1 and Cor. 1.2','1710.05623#page=2');
  const hkp=ref('Hwang–Kim–Park · Greatest Ricci lower bounds of projective horospherical manifolds · Thms. 1.1–2, Table 1 and §3','2107.09555#page=2');
  const pp=ref('Pasquier–Perrin · Local rigidity of quasi-regular varieties · Thm. 0.5, Prop. 2.3','0807.2327#page=3');
  const fut=ref('Futaki · Deformations of Fano manifolds with weighted solitons · Thm. 1.1 and proof in §§2–4','2305.03544');
  function add(entry,bound){
    const sources=[...entry.sources,ln,hm], k=sources.length;
    const fields={...entry.fields};
    fields.sectional=[r`Some orthogonal bisectional curvature is negative by Li–Ni’s splitting theorem. Hence some real plane has negative curvature. Positive scalar curvature gives a positive plane.`,r`由 Li–Ni 分裂定理可知，某处正交双截曲率为负，因而存在负截面曲率的实平面。正标量曲率又保证存在正截面曲率的实平面。`,[k-1]];
    if(bound){
      fields.stability??=[r`The $\nu$-Hessian is positive on the real $f$-harmonic $(1,1)$-forms orthogonal to the Ricci form in $L^2(e^{-f})$, converted to metric variations using $J$.`,r`取与 Ricci 形式加权正交的实 $f$-调和 $(1,1)$ 形式，用 $J$ 转成度量变分，$\nu$ 的二次变分在此子空间上正定。`,[k]];
      fields.index??=[r`$\operatorname{ind}_{\nu}\ge `+bound+r`$ by counting the $\rho(X)-1$ independent directions above.`,r`由上述 $\rho(X)-1$ 个独立方向得下界 $\operatorname{ind}_{\nu}\ge `+bound+'$。',[1,k]];
    }
    window.CENSUS.push({compact:true,kahler:true,mode:bound?'unstable':'partial',...entry,fields,sources});
  }
  const mm=id=>'MM '+id+' '+id.replace('.','-');
  const reduced=r`\int_P x\,e^{-\langle a,x\rangle}\,dx=0,\qquad f=\langle a,x\rangle+\mathrm{const}`;
  const counts=['2.33','2.35','2.36','3.26','3.28','3.29','3.30','3.31','4.9','4.10','4.11','4.12','5.2'];
  const toric={symmetry:'Tᵐ',authors:'Wang–Zhu',year:'2004',formula:reduced,
    metric:['Use the anticanonical moment polytope with primitive inward support constants −1. The exponential weight puts its barycenter at the origin.','将反典范矩多面体各面的本原内法向支撑常数取为 −1。对体积密度作指数加权，使重心回到原点。']};
  add({...toric,
    slug:'mm-toric-threefolds', name:['Toric Fano threefolds · 13 Mori–Mukai families','环面 Fano 三维簇 · 13 个 Mori–Mukai 家族'],
    space:r`X_P,\quad \dim_{\mathbb C}X_P=3,\quad \operatorname{bar}(P)\ne0`,dim:'6',fits:'6',symmetry:'T³',
    keywords:counts.map(mm).join(' ')+' toric Fano Mori Mukai Batyrev',
    summary:['The non-Einstein cases among the 18 smooth toric Fano threefolds are MM '+counts.join(', ')+'.','18 个光滑环面 Fano 三维簇中，非 Einstein 的编号为 MM '+counts.join('、')+'。'],
    fields:{
      volume:[r`In the order listed, $(-K_X)^3$ is $54,56,62,\ 46,48,50,50,52,\ 40,42,44,46,\ 36$. Multiply by $(4\pi)^3/6$ for the volume.`,r`按上述次序，$(-K_X)^3$ 为 $54,56,62,\ 46,48,50,50,52,\ 40,42,44,46,\ 36$，乘 $(4\pi)^3/6$ 即体积。`,[1]],
      entropy:[r`$e^\nu=e^{-3}\int_P e^{-\langle a,x\rangle}\,dx$ in lattice measure.`,r`取格点归一化测度，有 $e^\nu=e^{-3}\int_P e^{-\langle a,x\rangle}\,dx$。`,[4]],
      use:[r`MM 2.35 and 2.36 are the twists $k=1,2$ of Koiso–Cao. MM 3.28 and 4.10 are products of $\mathbb P^1$ with the one- and two-point blowups of $\mathbb P^2$.`,r`MM 2.35、2.36 是 Koiso–Cao 的 $k=1,2$ 情形。MM 3.28、4.10 是 $\mathbb P^1$ 分别与 $\mathbb P^2$ 的一点、两点爆破的乘积。`,[1,2]]
    },sources:[fg,ref('Fanography · List of toric Fano threefolds','https://fanography.info/toric/'),wz,sh,nsy,ref('Araujo et al. · The Calabi problem for Fano threefolds · Lemma 3.18','https://www.maths.ed.ac.uk/cheltsov/pdf/Fanos.pdf')]
  },r`\rho(X)-1`);
  add({...toric,
    slug:'wang-zhu-toric-fano', name:['Wang–Zhu · toric Fano manifolds in higher dimensions','Wang–Zhu · 高维环面 Fano 流形'],
    space:r`X_P,\qquad \dim_{\mathbb C} X_P=m,\qquad \int_P x\,dx\ne0`,dim:'2m, m≥4',fits:'8+even',keywords:'Delzant polytope toric Fano fourfold 124 112 Futaki',
    summary:['Every smooth compact toric Fano carries a soliton. The ordinary barycenter test selects exactly 112 non-Einstein fourfolds among the 124 isomorphism classes, including products.','每个光滑紧致环面 Fano 流形都存在孤立子。复四维的 124 个同构类中，按通常重心判据恰有 112 个非 Einstein 例子，含乘积。'],
    fields:{
      scalar:[r`With $f=\langle a,x\rangle$ one has $R_{\max}=m+\max_{v\in\mathrm{Vert}(P)}\langle a,v\rangle$, since $R+|\nabla f|^2=m+f$.`,r`取 $f=\langle a,x\rangle$ 时，$R+|\nabla f|^2=m+f$，故 $R_{\max}=m+\max_{v\in\mathrm{Vert}(P)}\langle a,v\rangle$。`,[1,2]],
      volume:[r`$\mathrm{Vol}(X,g)=(4\pi)^m\mathrm{Vol}_{\mathbb Z}(P)$, with the lattice cell of volume one.`,r`令基本格胞体积为一，则 $\mathrm{Vol}(X,g)=(4\pi)^m\mathrm{Vol}_{\mathbb Z}(P)$。`,[2]],
      entropy:[r`$e^\nu=e^{-m}\min_b\int_P e^{-\langle b,x\rangle}\,dx$.`,r`高斯密度 $e^\nu=e^{-m}\min_b\int_P e^{-\langle b,x\rangle}\,dx$。`,[2]],
      use:[r`Table 3 has $M_X=0$ precisely at 1, 5, 10, 26, 56, 59, 104, 113, 116, 118, 121 and 124. These 12 are KE. The relative Ding classification uses a different test.`,r`表 3 中 $M_X=0$ 的编号恰为 1、5、10、26、56、59、104、113、116、118、121、124。这 12 项为 KE。相对 Ding 稳定性另有判据。`,[1,3]]
    },sources:[wz,sh,nsy]
  },r`\rho(X)-1`);
  const mm1=[
    ['2.30',46,'0,0.51489',r`\operatorname{Bl}_{C_2}\mathbb P^3`,'a smooth conic in projective three-space','三维射影空间中的光滑二次曲线'],
    ['2.31',46,'0.28550,0.28550',r`\operatorname{Bl}_{\ell}Q^3`,'a line in the smooth quadric threefold','光滑三维二次超曲面中的直线'],
    ['3.18',36,'0,0.37970',r`\operatorname{Bl}_{\ell\sqcup C_2}\mathbb P^3`,'a disjoint line and smooth conic in projective three-space','三维射影空间中不相交的一条直线与一条光滑二次曲线'],
    ['3.21',38,'-0.69622,-0.69622',r`\operatorname{Bl}_{C_{2,1}}(\mathbb P^1\times\mathbb P^2)`,'a curve of bidegree (2,1) in the product','乘积中的双次数 (2,1) 曲线'],
    ['3.22',40,'0,0.91479',r`\operatorname{Bl}_{\{p\}\times C_2}(\mathbb P^1\times\mathbb P^2)`,'a smooth conic in one plane fiber','一个射影平面纤维中的光滑二次曲线'],
    ['3.23',42,'0.26618,0.67164',r`\operatorname{Bl}_{\widetilde C_2}(\operatorname{Bl}_p\mathbb P^3)`,'the strict transform of a smooth conic through the first blowup center','经过首次爆破中心的光滑二次曲线的严格变换'],
    ['3.24',42,'0,0.43475',r`\mathrm{Fl}(1,2;3)\times_{\mathbb P^2}\operatorname{Bl}_p\mathbb P^2`,'the fiber of the incidence flag variety above a point of the plane','关联旗簇在射影平面上一点处的纤维'],
    ['4.5',32,'-0.31043,-0.31043',r`\operatorname{Bl}_{C_{2,1}\sqcup C_{1,0}}(\mathbb P^1\times\mathbb P^2)`,'two disjoint curves of bidegrees (2,1) and (1,0) in the product','乘积中双次数为 (2,1) 和 (1,0) 的两条不相交曲线'],
    ['4.8',38,'0,0.62431',r`\operatorname{Bl}_{C_{0,1,1}}(\mathbb P^1)^3`,'a curve of multidegree (0,1,1) in the product of three projective lines','三条射影直线的乘积中多次数为 (0,1,1) 的曲线']
  ];
  const vol3=d=>[r`$(-K_X)^3=${d}$, hence $\mathrm{Vol}(g)=\frac{${d}}6(4\pi)^3$.`,r`$(-K_X)^3=${d}$，故 $\mathrm{Vol}(g)=\frac{${d}}6(4\pi)^3$。`,[1]];
  for(const [id,d,vec,space,center,zh] of mm1){
    const early=id==='3.21'||id==='4.5';
    const use=id==='4.5'?
      ['This is the specific two-torus example marked with an asterisk in Table 3. The erratum removes MM 3.8 because that proposed member is singular.','此处限于表 3 加星号的二维环面例子。勘误已删除 MM 3.8，原因是当时给出的成员有奇点。',[2,3,4]]:
      [r`The generic complex torus orbit has dimension two. Existence follows from the complexity-one criterion for modified K-stability.`,r`一般复环面轨道维数为二。存在性来自复杂度一情形的修正 K 稳定性判据。`,early?[3,4]:[2,3]];
    add({slug:'mm-'+id.replace('.','-'),name:['MM '+id+' · '+(early?'Ilten–Süß':'Cable–Süß'),'MM '+id+' · '+(early?'Ilten–Süß':'Cable–Süß')],
      space,dim:'6',fits:'6',symmetry:'T²',authors:early?'Ilten–Süß':'Cable–Süß',year:early?'2017':'2018',keywords:mm(id)+' Mori Mukai Fano complexity one '+center+' '+zh,
      summary:['A non-Einstein soliton on the blowup along '+center+'.','沿'+zh+'爆破所得的非 Einstein 孤立子。'],
      metric:['The displayed soliton vector uses the lattice basis and sign of Cable–Süß, Table 3. Its coordinates are rounded to five decimal places.','下列孤立子向量采用 Cable–Süß 表 3 的格基与符号约定，坐标保留五位小数。'],
      formula:r`\xi\approx(${vec}),\qquad \rho(X)=${id[0]},\qquad (-K_X)^3=${d}`,
      fields:{volume:vol3(d),use},sources:[fg,cc,err,...(early?[is]:[])]},String(Number(id[0])-1));
  }
  for(const second of [false,true]){
    const id=second?'3.14':'2.28',d=second?32:40,b=second?1:3,a=second?'0.52652556':'0.93778156';
    add({slug:'mm-'+id.replace('.','-'),name:['MM '+id+' · '+(second?'plane cubic and an exterior point':'plane cubic'),'MM '+id+' · '+(second?'平面三次曲线与平面外一点':'平面三次曲线')],
      space:second?r`\operatorname{Bl}_{C\sqcup\{p\}}\mathbb P^3,\quad p\notin\langle C\rangle`:r`\operatorname{Bl}_C\mathbb P^3,\quad C\subset\mathbb P^2\subset\mathbb P^3`,
      dim:'6',fits:'6',symmetry:'S¹',authors:'Miao–Wang',year:'2023',keywords:mm(id)+' Mori Mukai complexity two elliptic cubic Fano moduli j invariant',
      summary:['Every smooth member admits a non-Einstein soliton. Varying the elliptic curve C varies its j-invariant and gives a one-complex-dimensional family.','每个光滑成员都存在非 Einstein 孤立子。改变椭圆曲线 C 的 j 不变量可得一复维的模空间。'],
      metric:[r`In the shifted weight coordinate $w\in[-1,${b}]$, the slice density is $D(w)=(3+2w)^2/2$ for $w\le0$ and $(3-w)^2/2$ for $w\ge0$.`,r`平移后的权坐标为 $w\in[-1,${b}]$。当 $w\le0$ 时切片密度为 $D(w)=(3+2w)^2/2$，当 $w\ge0$ 时为 $(3-w)^2/2$。`],
      formula:r`\int_{-1}^{${b}}w e^{-aw}D(w)\,dw=0,\qquad a\approx ${a}`,
      fields:{volume:vol3(d),
        scalar:[r`Taking $f=aw$ gives $R+|\nabla f|^2=3+aw$. At the endpoint fixed sets $R(-1)=3-a$ and $R(${b})=3+${second?'':'3'}a=R_{\max}$.`,r`取 $f=aw$，则 $R+|\nabla f|^2=3+aw$。两端不动点集上 $R(-1)=3-a$，$R(${b})=3+${second?'':'3'}a=R_{\max}$。`,[2,3]],
        entropy:[r`Integrating the slice measure gives $e^\nu=e^{-3}\int_{-1}^{${b}} e^{-aw}D(w)\,dw\approx ${second?'0.257451':'0.279575'}$. This numerical value is independent of $j(C)$.`,r`对切片测度积分得 $e^\nu=e^{-3}\int_{-1}^{${b}}e^{-aw}D(w)\,dw\approx ${second?'0.257451':'0.279575'}$。此数值与 $j(C)$ 无关。`,[2,3]],
        integrability:[r`The family varies the complex structure, with the circle action induced by scaling the coordinate normal to the plane. The dimension of this moduli space alone does not compute the kernel of the full metric Hessian.`,r`此族改变复结构，圆作用来自缩放垂直于平面的齐次坐标。仅凭此模空间的维数不能确定全体度量变分下的 Hessian 核。`,[2]],
        use:second?[r`Blowing up the extra point in MM 2.28 cuts the weight range from $[-1,3]$ to $[-1,1]$ and removes the three-dimensional unipotent subgroup.`,r`在 MM 2.28 上再爆破这一点，权区间由 $[-1,3]$ 截为 $[-1,1]$，三维幺幂子群随之消失。`,[2]]:
          [r`The plane condition matters. The related blowup MM 2.23 of a smooth quadric along an elliptic quartic admits no Kähler-Ricci soliton.`,r`与此形成对照的是 MM 2.23。沿光滑椭圆四次曲线爆破三维光滑二次超曲面所得到的这一族不存在 Kähler–Ricci 孤立子。`,[2,4]]
      },sources:[fg,mw,sh,...(second?[]:[ref('Miao–Tian · A note on Kähler-Ricci flow on Fano threefolds · Thm. 1.2','2210.15263#page=2')])]},second?'2':'1');
  }
  const moment=r`f=ct,\quad \int_{-a}^b tD(t)e^{-ct}\,dt=0,\quad D(t)=(a+t)^{a-1}(b-t)^{b-1}\prod_i(p_i+k_i t)^{d_i}`;
  const profile=[r`For the anticanonical metric $g/2$ the circle profile is $\Theta(t)=-2e^{ct}D(t)^{-1}\int_{-a}^{t}sD(s)e^{-cs}\,ds$. Its endpoint slopes are $2,-2$.`,r`反典范度量 $g/2$ 的圆方向系数为 $\Theta(t)=-2e^{ct}D(t)^{-1}\int_{-a}^{t}sD(s)e^{-cs}\,ds$，两端斜率分别为 $2,-2$。`,[1]];
  add({
    slug:'koiso-cao-projective',name:['Koiso–Cao · twisted projective lines','Koiso–Cao · 扭曲射影直线丛'],
    space:r`\mathbb P_{\mathbb P^{m-1}}(\mathcal O\oplus\mathcal O(-k)),\quad 1\le k<m`,dim:'2m, m≥3',fits:'6+even',symmetry:'U(m)',authors:'Koiso, Cao',year:'1990–1996',keywords:'Koiso Cao Calabi ansatz projective bundle MM 2.35 2.36',
    summary:[r`There are $m-1$ twists in complex dimension $m$. The $k=1$ member is the point blowup of $\mathbb P^m$. Each also occurs in the toric construction.`,r`复维 $m$ 时有 $m-1$ 个扭曲参数。$k=1$ 即 $\mathbb P^m$ 在一点的爆破。全族也属于环面构造。`],
    metric:[r`Orient the fiber moment coordinate so that the base coefficient is $m+kt$ in $g/2$. The weighted first moment is strictly decreasing in $c$ with a unique positive zero.`,r`选取纤维矩坐标的方向，使 $g/2$ 的底空间系数为 $m+kt$。加权一阶矩随 $c$ 严格递减，有唯一正零点。`],
    formula:r`f=ct,\qquad \int_{-1}^{1}t(m+kt)^{m-1}e^{-ct}\,dt=0`,
    fields:{
      volume:[r`$\mathrm{Vol}(g)=(4\pi)^m\frac{(m+k)^m-(m-k)^m}{k\,m!}$.`,r`$\mathrm{Vol}(g)=(4\pi)^m\frac{(m+k)^m-(m-k)^m}{k\,m!}$。`,[1,3]],
      scalar:[r`On the two fixed sections $R=m\pm c$ at $t=\pm1$. The larger value is the global maximum by $R+|\nabla f|^2=m+ct$.`,r`在 $t=\pm1$ 的不动截面上 $R=m\pm c$。由 $R+|\nabla f|^2=m+ct$ 知较大者为全局最大值。`,[1,3]],
      ricci:[r`At $t=-1$ the Ricci eigenvalues are $1/2$ tangentially and $(1-c)/2$ normally, by the trace and the fixed-section symmetry. For $(m,k)=(3,2)$ the integral at $c=1$ is $20e-142/e>0$, so $c>1$ and the normal Ricci curvature is negative.`,r`在 $t=-1$ 处，由迹与不动截面的对称性，切向 Ricci 特征值为 $1/2$，法向为 $(1-c)/2$。当 $(m,k)=(3,2)$ 时，上式积分在 $c=1$ 处为 $20e-142/e>0$，故 $c>1$，法向 Ricci 曲率为负。`,[1,3]],
      entropy:[r`$e^\nu=\frac{e^{-m}}{(m-1)!}\int_{-1}^1(m+kt)^{m-1}e^{-ct}\,dt$. For MM 2.35 and 2.36 this gives approximately $0.431491$ and $0.382003$.`,r`$e^\nu=\frac{e^{-m}}{(m-1)!}\int_{-1}^1(m+kt)^{m-1}e^{-ct}\,dt$。代入 MM 2.35 和 2.36 的参数约得 $0.431491$ 和 $0.382003$。`,[1,3]]
    },sources:[dw,ref('Cao · Recent progress on Ricci solitons · Ex. 1.1','0908.2006#page=3'),sh]
  },'1');
  add({
    slug:'admissible-projective-bundles',name:['Admissible projective bundles · two summands','可容许射影丛 · 两个直和项'],
    space:r`\mathbb P_{B}(\mathcal O^{\oplus a}\oplus L^{\oplus b}),\quad B=\prod_i B_i,\quad a,b\ge1`,dim:'2(Σdᵢ+a+b−1)',fits:'6+even',symmetry:'U(a) × U(b)',authors:'Apostolov–Calderbank–Gauduchon–Tønnesen-Friedman, Dancer–Wang',year:'2005–2008',keywords:'ACGTF Hamiltonian 2-form projectivization Calabi ansatz blowdown Fano Koiso KE Hodge',
    summary:[r`Use lines in the bundle. Each positive KE factor has dimension $d_i$ and $c_1(B_i)=p_i H_i$ for a primitive class $H_i$. Write $c_1(L)=\sum_i k_i H_i$ and require $-p_i/b<k_i<p_i/a$.`,r`射影化取丛中的直线。正 KE 因子 $B_i$ 复维为 $d_i$，且 $c_1(B_i)=p_iH_i$，其中 $H_i$ 本原。写 $c_1(L)=\sum_i k_iH_i$，要求 $-p_i/b<k_i<p_i/a$。`],
    metric:[r`The density $D$ is defined up to scale. The soliton is non-Einstein precisely when $\int_{-a}^b tD(t)\,dt\ne0$. The two endpoint orbits have complex codimensions $a,b$.`,r`密度 $D$ 只确定到常数倍。非 Einstein 的充要条件为 $\int_{-a}^b tD(t)\,dt\ne0$。两端轨道复余维分别为 $a,b$。`],formula:moment,
    fields:{use:profile,
      scalar:[r`At the two critical sets the scalar curvatures are $m-ac$ and $m+bc$, where $m=\dim_{\mathbb C}X$. The larger value equals $R_{\max}$.`,r`两端临界子流形上的标量曲率为 $m-ac$ 和 $m+bc$，其中 $m=\dim_{\mathbb C}X$。较大值即 $R_{\max}$。`,[1]],
      volume:[r`In units of $(4\pi)^m$ the volume is $\frac{\int_{-a}^bD(t)\,dt}{(a-1)!(b-1)!}\prod_i\frac{\int_{B_i}H_i^{d_i}}{d_i!}$ for the displayed choice of $D$.`,r`按公式中的 $D$ 取值，体积除以 $(4\pi)^m$ 后为 $\frac{\int_{-a}^bD(t)\,dt}{(a-1)!(b-1)!}\prod_i\frac{\int_{B_i}H_i^{d_i}}{d_i!}$。`,[1,2]]
    },sources:[dw,acg]
  },r`\sum_i\rho(B_i)`);
  add({
    slug:'chi-li-compactification',name:['Chi Li · projective compactification','Chi Li · 向量丛的射影紧化'],
    space:r`\mathbb P_B(\mathcal O\oplus L^{\oplus q}),\quad q\ge1`,dim:'2(d+q)',fits:'6+even',symmetry:'U(q)',authors:'Chi Li',year:'2010',keywords:'rotationally symmetric projective compactification negative line bundle higher rank Calabi',
    summary:[r`Let $\dim_{\mathbb C}B=d$, $\mathrm{Ric}(\omega_B)=\tau\omega_B$ and the curvature form of $L$ be $-\epsilon\omega_B$, with $\tau>q\epsilon>0$. Compactify $L^{\oplus q}$ by a divisor at infinity.`,r`设 $\dim_{\mathbb C}B=d$，$\mathrm{Ric}(\omega_B)=\tau\omega_B$，线丛 $L$ 的曲率形式为 $-\epsilon\omega_B$，且 $\tau>q\epsilon>0$。给 $L^{\oplus q}$ 加上无穷远除子作紧化。`],
    metric:[r`In the coordinate of the admissible family this has $(a,b)=(1,q)$. The density tilts the mean of $t$ to the left, giving $c<0$ for $f=ct$.`,r`在可容许射影丛的坐标中 $(a,b)=(1,q)$。底空间因子使 $t$ 的均值左移，故势 $f=ct$ 的系数 $c<0$。`],
    formula:r`D(t)=(q-t)^{q-1}(\tau-\epsilon t)^d,\quad \int_{-1}^q tD(t)e^{-ct}\,dt=0`,
    fields:{use:[r`The zero section has complex codimension $q$. The infinity divisor is $B\times\mathbb P^{q-1}$. The open vector bundle with a complete noncompact soliton is a different metric problem.`,r`零截面的复余维为 $q$，无穷远除子为 $B\times\mathbb P^{q-1}$。开向量丛上的非紧完备孤立子另有边界条件。`,[1,2]]},
    sources:[ref('Chi Li · On rotationally symmetric Kähler-Ricci solitons · Thm. 2.2','https://arxiv.org/abs/1004.4049'),dw]
  },r`\rho(B)`);
  const fanoMod=[r`The Fermat cubics have no holomorphic vector fields. Vary their coefficients independently. The implicit function theorem gives smooth KE metrics on the base and the Dancer–Wang construction then uses the same moment profile. This describes variations coming from the base only.`,r`Fermat 三次超曲面没有非零全纯向量场。在 Fermat 点附近独立改变各因子方程的系数，由隐函数定理，底空间的 KE 度量光滑变化。此时 Dancer–Wang 构造沿用同一矩坐标剖面。这里仅讨论来自底空间的变形。`,[1,2]];
  for(const [ex,en,cn,space,m,rho,D,l,c,N] of [
    ['31','mixed twists on two planes','双射影平面上的异号扭曲',r`\mathbb P_{\mathbb P^2\times\mathbb P^2}(\mathcal O\oplus\mathcal O(-1,2))`,5,3,r`(3-t)^2(3+2t)^2`,1,'0.787368',0],
    ['33','two cubic threefolds','两个三次三维簇的乘积',r`\mathbb P_{F_3\times F_3}(\mathcal O\oplus\mathcal O(1,1))`,7,3,r`(2+t)^6`,1,'3.150447',20],
    ['34','two blowdowns over a cubic fourfold','三次四维簇上的两端吹下',r`\mathbb P_{F_4}(\mathcal O^{\oplus2}\oplus\mathcal O(1)^{\oplus2})`,7,2,r`(4-t^2)(3+t)^4`,2,'1.418877',20]
  ]){
    add({slug:'dw-compact-3-'+ex,name:['Dancer–Wang · '+en,'Dancer–Wang · '+cn],space,dim:String(2*m),fits:String(2*m),symmetry:l===2?'U(2) × U(2)':N?'S¹':'T⁵',authors:'Dancer–Wang',year:'2008',keywords:'DW 3.'+ex+' Calabi projective bundle '+(N?'Fermat cubic hypersurface moduli':'toric'),
      summary:N?[r`Here $F_d\subset\mathbb P^{d+1}$ is the Fermat cubic of complex dimension $d$. Both ends have complex codimension $${l}$.`,r`这里 $F_d\subset\mathbb P^{d+1}$ 为复维 $d$ 的 Fermat 三次超曲面，两端的复余维均为 $${l}$。`]:['Two different twists prevent cancellation of the ordinary Futaki character. This example also belongs to the toric list.','两项扭曲次数不同，通常 Futaki 特征未抵消。此例也属于环面族。'],
      metric:[r`For $f=ct$ the coefficient $c=2\kappa_1$ in the notation of Dancer–Wang is approximately $${c}$ by one-dimensional quadrature.`,r`取 $f=ct$，则 $c=2\kappa_1$，其中 $\kappa_1$ 采用 Dancer–Wang 的记号。一维数值积分得 $c\approx ${c}$。`],
      formula:r`D(t)=${D},\qquad \int_{-${l}}^{${l}} tD(t)e^{-ct}\,dt=0`,
      ...(N?{ric:'mixed'}:{}),
      fields:{scalar:[r`$R_{\max}=${m}+${l===1?'':'2'}c$. On the opposite critical set $R=${m}-${l===1?'':'2'}c$.`,r`$R_{\max}=${m}+${l===1?'':'2'}c$，另一端临界子流形上 $R=${m}-${l===1?'':'2'}c$。`,[1]],
        ...(N?{ricci:[r`At the minimum section of $f$ the tangential Ricci eigenvalue is $1/2$. The normal eigenvalue is $(1-c)/2<0$ by the trace and unitary symmetry. At $c=1$ the moment is $${ex==='33'?'9786e-72072/e':'144010/e^2-2610e^2'}>0$, so the zero exceeds one.`,r`在 $f$ 取极小值的临界子流形上，切向 Ricci 特征值为 $1/2$。由迹与酉对称性，法向特征值为 $(1-c)/2<0$。当 $c=1$ 时矩积分为 $${ex==='33'?'9786e-72072/e':'144010/e^2-2610e^2'}>0$，故零点大于一。`,[1]],
          integrability:fanoMod,
          nullity:[r`The Fermat Jacobian ring gives ${ex==='33'?'$2\\binom53$':'$\\binom63$'} complex parameters for the base, represented by square-free cubic monomials. This count alone does not determine the dimension of the metric kernel after taking the quotient by diffeomorphisms.`,r`Fermat 方程的 Jacobian 环中，无平方因子的三次单项式给出底空间的 ${ex==='33'?'$2\\binom53$':'$\\binom63$'} 个复参数。要把参数个数转化为约化零度的下界，还需核验提升后的度量变分在模微分同胚后仍线性无关。`,[1,2,3,4,5]]}:{}),
        use:[r`The unweighted moment is $${ex==='31'?'156/5':ex==='33'?'1368/7':'7680/7'}$ with the displayed positive density. Thus the solution is non-Einstein.`,r`按此正密度计算，不加权一阶矩为 $${ex==='31'?'156/5':ex==='33'?'1368/7':'7680/7'}$，故所得孤立子非 Einstein。`,[1]]
      },sources:[dw,...(N?[fut,ref('Cao–Sun–Zhang · A Weil–Petersson type metric on the space of Fano Kähler-Ricci solitons · Thms. 2.2, 3.1','2210.15627#page=5'),ref('Fatighenti–Rizzi–Zucconi · Weighted Fano varieties and infinitesimal Torelli · §2.1','1611.05355#page=5'),ref('Kröncke · Rigidity and infinitesimal deformability of Ricci solitons · §4, Def. 4.2','1408.6751#page=4')]:[])]},String(rho-1));
  }
  const pc=r`\int_{\Delta}x\,e^{-\langle c,x\rangle}D(x)\,dx=0,\qquad f=\langle c,x\rangle+\mathrm{const}`;
  const tilt=[r`The origin lies in the interior and $D$ is positive there. The integral of $e^{-\langle c,x\rangle}D(x)$ is strictly convex and proper, so the vector $c$ is unique. The non-Einstein case is $c\ne0$.`,r`原点在内部，$D$ 在内部为正。对 $e^{-\langle c,x\rangle}D(x)$ 积分所得函数严格凸且向无穷大发散，故 $c$ 唯一。$c\ne0$ 对应非 Einstein 情形。`,[1]];
  add({
    slug:'homogeneous-toric-bundles',name:['Podestà–Spiro · toric bundles over flags','Podestà–Spiro · 旗流形上的环面纤维丛'],
    space:r`G^{\mathbb C}\times_P F\longrightarrow G^{\mathbb C}/P`,dim:'2(d+ℓ)',fits:'6+even',symmetry:'G × T^ℓ',authors:'Podestà–Spiro',year:'2006',keywords:'homogeneous toric Fano flag manifold parabolic',
    summary:[r`Use a parabolic subgroup $P$, a flag base of dimension $d$ and a compact toric fiber $F$ of dimension $\ell$. The action of $P$ on $F$ factors through its complex torus. Require the total space to be Fano with nonzero ordinary Futaki character.`,r`取抛物子群 $P$，底为复维 $d$ 的旗流形，纤维为复维 $\ell$ 的紧环面簇 $F$。$P$ 经纤维的复环面作用，要求总空间为 Fano 且通常 Futaki 特征非零。`],
    metric:[r`On the fiber polytope $\Delta$, $D$ is the product of the horizontal affine root factors in Proposition 4.3, up to a constant. The soliton vector is vertical.`,r`在纤维矩多面体 $\Delta$ 上，$D$ 正比于命题 4.3 中各水平根方向的仿射因子之积。孤立子向量沿纤维。`],formula:pc,
    fields:{rigidity:tilt,use:[r`For a line fiber, the Dancer–Wang flag construction without blowdowns lands here. Their more general end collapses require the smoothness and consistency equations (4.10)–(4.14).`,r`纤维为射影直线时，Dancer–Wang 旗流形构造中不作吹下的情形属于此类。更一般的端点塌缩须满足该文 (4.10)–(4.14) 的相容与光滑性条件。`,[1,2]]},
    sources:[ps,ref('Dancer–Wang · Cohomogeneity one · §4, especially pp. 27–28','0802.0759#page=27')]
  },r`\rho(G^{\mathbb C}/P)`);
  add({
    slug:'nakagawa-ksm',name:['Nakagawa · KSM manifolds','Nakagawa · KSM 流形'],
    space:r`X_P\longrightarrow Z_W\longrightarrow W,\qquad -\mu_\alpha\in\operatorname{int}(P)`,dim:'2(d+ℓ)',fits:'6+even',symmetry:'T^ℓ',authors:'Nakagawa',year:'2019',keywords:'KSM toric bundle Koiso Sakane nonhomogeneous Fermat',
    summary:[r`Start with a positive KE base $W$ of complex dimension $d$, $\ell$ Hermitian line bundles with simultaneously diagonalizable constant curvature eigenvalues $\mu_\alpha\in\mathbb R^\ell$, and a smooth Fano polytope $P$.`,r`底空间 $W$ 为复维 $d$ 的正 KE 流形。取 $\ell$ 个 Hermitian 线丛，其曲率可同时对角化，特征值向量 $\mu_\alpha\in\mathbb R^\ell$ 为常量。$P$ 为光滑 Fano 多面体。`],
    metric:[r`On $\Delta=P^*$ use $D(x)=\prod_{\alpha=1}^d(1+\langle\mu_\alpha,x\rangle)$. Keep the examples for which $\int_{\Delta}xD(x)\,dx\ne0$.`,r`在 $\Delta=P^*$ 上取 $D(x)=\prod_{\alpha=1}^d(1+\langle\mu_\alpha,x\rangle)$，选取 $\int_{\Delta}xD(x)\,dx\ne0$ 的成员。`],
    formula:pc,fields:{rigidity:tilt,use:[r`Take a smooth KE hypersurface of degree $d$ in $\mathbb P^{d+1}$, e.g. the Fermat cubic threefold. For line bundles $\mathcal O_W(k_i)$ the test is $-k/2\in\operatorname{int}(P)$ and $D=(1+\langle k,x\rangle/2)^d$.`,r`可取 $\mathbb P^{d+1}$ 中次数为 $d$ 的光滑 KE 超曲面，例如 Fermat 三次三维簇。对线丛 $\mathcal O_W(k_i)$，检验条件为 $-k/2\in\operatorname{int}(P)$，密度为 $D=(1+\langle k,x\rangle/2)^d$。`,[1]]},
    sources:[nk]
  },r`\rho(W)`);
  add({
    slug:'semisimple-toric-fibrations',name:['Semi-simple principal fibrations with toric fiber','环面纤维的半单主丛构造'],
    space:r`Y=(F\times P)/T\longrightarrow B=\prod_i B_i`,dim:'2(ℓ+Σdᵢ)',fits:'6+even',symmetry:'T^ℓ',authors:'Apostolov–Jubert–Lahdili',year:'2021',keywords:'AJL weighted K-stability principal toric Fano bundle Hodge',
    summary:[r`The $B_i$ are positive KE Hodge manifolds of dimensions $d_i$ with Ricci constants $k_i$. Choose a principal torus connection with curvature $\sum_i\omega_i\otimes p_i$ and a smooth toric Fano fiber $F$ of dimension $\ell$.`,r`$B_i$ 是复维 $d_i$、Ricci 常数为 $k_i$ 的正 KE Hodge 流形。取曲率为 $\sum_i\omega_i\otimes p_i$ 的主环面丛联络，纤维为复维 $\ell$ 的光滑环面 Fano 簇 $F$。`],
    metric:[r`Use the full torus of the fiber. Require $k_i+\langle p_i,x\rangle>0$ everywhere on its canonical polytope $\Delta$. The weight is $D=\prod_i(k_i+\langle p_i,x\rangle)^{d_i}$.`,r`取纤维的全环面，要求在典范矩多面体 $\Delta$ 上处处有 $k_i+\langle p_i,x\rangle>0$。相应权重为 $D=\prod_i(k_i+\langle p_i,x\rangle)^{d_i}$。`],formula:pc,
    fields:{rigidity:tilt,use:[r`The same theorem yields a Sasaki–Einstein metric on a unit circle bundle of $K_Y$. Its automatic soliton conclusion uses a toric fiber.`,r`同一定理还给出 $K_Y$ 的单位圆丛上的 Sasaki–Einstein 度量。这里孤立子自动存在的结论用到纤维为环面簇。`,[1]]},sources:[ajl]
  },r`\rho(B)`);
  add({
    slug:'spherical-fano',name:['Spherical Fano manifolds · weighted barycenter test','球面 Fano 簇 · 加权重心判据'],
    space:r`X\supset G/H,\qquad \Delta^+=\Delta^+(X,-K_X)`,dim:'2m, m≥3',fits:'6+even',symmetry:'K ⊂ G',authors:'Delcroix, Delgove',year:'2016–2017',keywords:'spherical horospherical Fano variety toric Delcroix Delgove K-stability',
    summary:[r`A smooth Fano variety with a dense Borel orbit admits a soliton for the equivariant vector $\zeta$ exactly under the test below. Retain $\zeta\ne0$ for a non-Einstein example.`,r`光滑 Fano 簇若有稠密 Borel 轨道，则下面的判据等价于存在向量为 $\zeta$ 的等变孤立子。取 $\zeta\ne0$ 即为非 Einstein 例子。`],
    metric:[r`In Delcroix’s notation use the Duistermaat–Heckman density multiplied by $\exp(2\langle p-2\rho_Q,\tilde\zeta\rangle)$. The cone $\Xi$ is defined by invariant valuations.`,r`沿用 Delcroix 的记号，将 Duistermaat–Heckman 密度乘以 $\exp(2\langle p-2\rho_Q,\tilde\zeta\rangle)$。锥 $\Xi$ 由不变赋值决定。`],
    formula:r`\operatorname{bar}_{\mathrm{DH},\tilde\zeta}(\Delta^+)\in\operatorname{relint}(2\rho_Q+\Xi)`,
    fields:{use:[r`When $H$ contains a maximal unipotent subgroup, $X$ is horospherical. Every smooth Fano in this subclass admits a soliton. Toric varieties and the five nonhomogeneous Picard-one types are among them.`,r`若 $H$ 含极大幺幂子群，则 $X$ 是 horospherical 簇。此子类的光滑 Fano 簇均有孤立子，含环面簇和五类 Picard 数一的非齐性例子。`,[1,2,3]],
      stability:[r`This criterion tests modified K-stability. For $\rho(X)\ge2$, the same metric is linearly unstable for Perelman’s $\nu$ under unrestricted Riemannian variations.`,r`该判据检验修正 K 稳定性。当 $\rho(X)\ge2$ 时，同一度量在全体黎曼度量变分下对 Perelman 的 $\nu$ 线性不稳定。`,[1,5]]},sources:[dc,dg,hkp]
  });
  // Rank-one multipliers are defined in the exponential weight exp(-ct).
  // Root products agree with Hwang–Kim–Park §3 up to positive constants.
  const horo=[
    ['bn','Type Bₙ · adjacent nodes','Bₙ 型 · 相邻节点','n(n+3)','18+even',r`X_1(n)=(B_n,\alpha_{n-1},\alpha_n),\quad n\ge3`,'Bₙ',r`[-n,2]`,r`(2-t)(n+t)^{n-1}(2n+2+t)^{n(n-1)/2}`,r`n=3,\quad c\approx0.386543`,r`n=3:\ R(X)=60/67`],
    ['b3','Type B₃ · spinor hyperplane section','B₃ 型 · 旋量簇超平面截面','18','18',r`X_2=(B_3,\alpha_1,\alpha_3)`,'B₃',r`[-3,4]`,r`(3+t)^2(4-t)^3(10+t)`,r`c\approx0.100090`,r`R(X)=20/21`],
    ['cn','Odd symplectic Grassmannians','奇辛 Grassmann 流形','k(4n−3k+3)','10+even',r`X_3(n,k)=\mathrm{SGr}(k,2n+1),\quad 2\le k\le n`,'Cₙ',r`[-k,2n-2k+2]`,r`(k+t)^{k-1}(2n-2k+2-t)^{2n-2k+1}(4n-3k+4-t)^{k-1}`,r`n=k=2,\quad c\approx-0.169395`,r`n=k=2:\ R(X)=15/16`],
    ['f4','Exceptional type F₄','例外型 F₄','46','46',r`X_4=(F_4,\alpha_2,\alpha_3)`,'F₄',r`[-3,3]`,r`(9-t^2)^2(9+t)^7(15+t)^2(21+t)^2`,r`c\approx1.016468`,r`R(X)=178992099/243545402`],
    ['g2','Exceptional type G₂','例外型 G₂','14','14',r`X_5=(G_2,\alpha_2,\alpha_1)`,'G₂',r`[-2,2]`,r`(4-t^2)(4-t)(10-t)(6-t)`,r`c\approx-0.529383`,r`R(X)=56/67`]
  ];
  for(const [key,en,zh,dim,fits,space,symmetry,I,D,c,R] of horo){
    const cn=key==='cn',g2=key==='g2';
    add({slug:'pasquier-'+key,name:['Pasquier · '+en,'Pasquier · '+zh],space,dim,fits,symmetry,authors:'Pasquier, Delcroix, Delgove',year:'2009–2017',keywords:'horospherical spherical Fano Picard one rank 1 '+key+' '+(cn?'SGr odd symplectic Grassmannian Cn':'')+' '+(g2?'OGr(2,7)':''),
      summary:cn?[r`These parametrize isotropic $k$-planes for an alternating form of maximal rank on $\mathbb C^{2n+1}$. The smallest member $\mathrm{SGr}(2,5)$ has real dimension ten and Picard number one.`,r`这些流形参数化 $\mathbb C^{2n+1}$ 上极大秩交替形式的 $k$ 维迷向子空间。最小成员 $\mathrm{SGr}(2,5)$ 实维十，Picard 数一。`]:
        [r`A nonhomogeneous horospherical Fano of Picard number one. The two nodes specify the two closed orbits $G/P_i$ and $G/P_j$. The nonreductive automorphism group excludes a KE metric.`,r`这是 Picard 数一的非齐性 horospherical Fano 簇。两个节点决定两个闭轨道 $G/P_i$ 与 $G/P_j$。自同构群非约化，排除了 KE 度量。`],
      metric:[r`Use the parameter $t\in ${I}$ from Hwang–Kim–Park §3, centered at $2\rho_P$. Up to a constant the density is $D(t)=${D}$. The numerical coefficient below is for the weight $e^{-ct}$.`,r`用 Hwang–Kim–Park 第 3 节的参数 $t\in ${I}$，以 $2\rho_P$ 为原点。除常数因子外密度为 $D(t)=${D}$。下方数值是权 $e^{-ct}$ 的系数。`],
      formula:r`\int_{${I}}tD(t)e^{-ct}\,dt=0,\qquad ${c}`,
      fields:{
        use:[r`$${R}$. This is the supremal Ricci lower bound over the entire anticanonical Kähler class, distinct from the minimum Ricci eigenvalue of the soliton.`,r`$${R}$。这里指整个反典范 Kähler 类内 Ricci 下界的上确界，与这个孤立子自身的最小 Ricci 特征值要区分。`,[1]],
        stability:[r`Since $\rho=1$, the weighted harmonic $(1,1)$ test gives no unstable direction. This leaves the full $\nu$-index undetermined by that test.`,r`因 $\rho=1$，加权调和 $(1,1)$ 形式判据不给出不稳定方向，不能据此判定完整的 $\nu$ 指数。`,[1,6]],
        rigidity:g2?[r`$H^1(X,T_X)\cong\mathbb C$. The complex deformation has general fiber $\mathrm{OGr}(2,7)$. It does not by itself give a family of solitons through this metric.`,r`$H^1(X,T_X)\cong\mathbb C$。该复变形的一般纤维为 $\mathrm{OGr}(2,7)$，仅凭此不能推出经过本度量的孤立子族。`,[1,4]]:
          [r`$H^1(X,T_X)=0$ by Pasquier–Perrin. This is local rigidity of the complex structure and does not determine the Riemannian nullity.`,r`Pasquier–Perrin 证明 $H^1(X,T_X)=0$，即复结构局部刚性。这一结论不能确定黎曼变分的零度。`,[4]]
      },sources:[hkp,dg,dc,pp]
    });
  }
})();
