/* Smooth four-dimensional Euclidean NUT and bolt branches. */
(()=>{
'use strict';
const t=String.raw,src=(label,url)=>({label,url}),both=x=>[x,x,[]];
const page=src('D. N. Page · Taub-NUT instanton with an horizon (1978)','https://doi.org/10.1016/0370-2693(78)90016-3');
const tb=src('G. Franchetti · Harmonic forms and spinors on the Taub-bolt space · Sections 2–2.1','https://arxiv.org/pdf/1812.07512#page=5');
const ped=src('H. Pedersen · Einstein metrics, spinning top motions and monopoles (1986)','https://doi.org/10.1007/BF01458016');
const hhp=src('S. W. Hawking, C. J. Hunter & D. N. Page · Nut charge, anti-de Sitter space and entropy · Section 3','https://arxiv.org/pdf/hep-th/9809035#page=7');
const ads=src('G. Franchetti & R. Sánchez Galán · Harmonic forms on asymptotically AdS metrics · Sections 2.2.1–2.2.3','https://arxiv.org/pdf/2204.01106#page=6');
for(const [id,slug,name,space,authors,year,sources,summary,related] of [
 ['STT01','taub-bolt',['Page · Taub–Bolt instanton','Page · Taub–Bolt 引力瞬子'],t`\mathcal O(-1)\to\mathbb{CP}^1`,'Don N. Page','1978',[page,tb],
  [t`The Hopf circle collapses along a round two-sphere. The complete Ricci-flat metric has an ALF end with cubic volume growth.`,t`Hopf 圆沿圆二球塌缩。此完备 Ricci 平坦度量具有 ALF 末端，球体积按距离的三次方增长。`],['gh-alf','euclidean-schwarzschild','taub-bolt-ads']],
 ['EXT01','taub-nut-ads',['Pedersen · Taub–NUT–AdS','Pedersen · Taub–NUT–AdS 度量'],t`\mathbb R^4`,'Henrik Pedersen','1986',[ped,ads],
  [t`A complete half-conformally flat Einstein filling of a Berger three-sphere. The round boundary gives hyperbolic space.`,t`Berger 三球面的完备半共形平坦 Einstein 填充。边界为圆度量时得到双曲空间。`],['taub-bolt-ads','negative-einstein','gh-alf']],
 ['EXT02','taub-bolt-ads',['Taub–Bolt–AdS · lens space boundaries','Taub–Bolt–AdS · 透镜空间边界'],t`\mathcal O(-p)\to\mathbb{CP}^1`,'S. W. Hawking, C. J. Hunter & D. N. Page','1998',[hhp,ads],
  [t`The Einstein filling has a totally geodesic two-sphere and boundary $S^3/\mathbb Z_p$. For $p=1$ two bolt sizes can fill the same boundary. The family includes the quaternionic Eguchi–Hanson metrics for $p\ge3$.`,t`该 Einstein 填充有一个全测地二球，边界为 $S^3/\mathbb Z_p$。当 $p=1$ 时，同一边界可有两种不同的二球半径。族中包括 $p\ge3$ 的四元数 Eguchi–Hanson 度量。`],['taub-nut-ads','taub-bolt','toral-ads']]
]){
 const flat=id==='STT01',nut=id==='EXT01',type=flat?'steady':'expanding';
 const params=flat?t`$N>0,\ p=1,\ M=5N/4,\ r\ge2N,\ b=0$`:nut?t`$N>0,\ p=1,\ M=N(1-4bN^2),\ r\ge N,\ b=1/6$`:t`$N>0,\ p\in\mathbb Z_{>0},\ r\ge x>N,\ V(x)=0,\ V'(x)=p/(2N),\ b=1/6$`;
 const data=t`$D=r^2-N^2,\ \eta=d\psi+\cos\theta\,d\phi,\ \Delta\psi=4\pi/p$`;
 const metric=[t`${params}. ${data}. Here $d\Omega^2$ is the unit round metric and the potential is constant.`,t`${params}。${data}。这里 $d\Omega^2$ 为单位圆二球度量，势函数为常数。`];
 const formula=t`g=V^{-1}dr^2+D\,d\Omega^2+4N^2V\eta^2,\qquad V=\frac{r^2-2Mr+N^2+b(r^4-6N^2r^2-3N^4)}{D}`;
 window.ATLAS_DATA.push({id,slug,type,group:type,family:flat?'ricciflat':'cohom',name,space,spaceTex:space,authors,year,summary,metric,formula,dim:'4',fits:'4',symmetry:'U(2)',compact:false,kahler:false,refs:[],related,keywords:'Taub NUT bolt Einstein ODE '+(flat?'ALF':nut?'Pedersen Berger AdS':'AdS quaternionic Eguchi Hanson')});
 const ric=flat?'flat':'negative',sign=nut?'other':'mixed';
 const fields={range:both(flat?'$R=0$':'$R=-2$'),ricci:both(flat?t`$\mathrm{Ric}=0$`:t`$\mathrm{Ric}=-g/2$`)};
 window.ATLAS_FACTS.push({id,ric,end:'other',mode:'unlisted',fields,sources,signs:{scalar:ric,sectional:sign,operator:sign,precision:'exact',pic:'fails',pic1:'fails',pic2:'fails'}});
}
})();

/* The degree-one branch in the four-dimensional steady classification. */
(()=>{
 const t=String.raw,id='STT02',space=t`\mathcal O(-1)\to\mathbb{CP}^1`;
 const data=t`$a'(0)=1,\ b(0)=1,\ K_h=4,\ d\eta=2\omega_h,\ u=-f''(0)>0$.`;
 ATLAS_DATA.push({id,slug:'steady-bolt-one',type:'steady',group:'steady',family:'cohom',
 name:['Degree-one steady bolt','一次线丛上的稳态孤立子'],dim:'4',fits:'4',symmetry:'U(2)',compact:false,kahler:false,gradient:true,space,spaceTex:space,
 authors:'E. Ribeiro Jr & H. Tran (parameter classification)',year:'2026',refs:[],
 summary:[t`The collapsed family with Euler number of absolute value one. The normalized parameter runs through all $u>0$. This is the degree-one case of the positive-base circle bundle ansatz.`,t`Euler 数绝对值为一的塌缩族。归一化参数遍历所有 $u>0$。这是正曲率底圆丛构造中的一次情形。`],
 metric:[data+' The circle has period $2\\pi$. The zero section is a round two-sphere.',data+' 圆周周期取 $2\\pi$，零截面为圆二球。'],
 formula:t`g=ds^2+a(s)^2\eta^2+b(s)^2h,\qquad a(0)=b'(0)=f'(0)=0`,
 keywords:'collapsed conformally Kahler isoparametric O(-1) degree one Ribeiro Tran Stolarski',related:['stolarski-steady','appleton-steady-four','cao-steady-canonical','bdgw-steady']});
 ATLAS_FACTS.push({id,ric:'nonnegative',mode:'unlisted',end:'other',signs:{scalar:'positive',precision:'exact'},sources:[
 {label:'E. Ribeiro Jr & H. Tran · Steady conformally Kähler Ricci solitons with isoparametric potential · Theorem 1.1 and Proposition 5.1(iii), pp. 25–28','url':'https://arxiv.org/pdf/2610.40994#page=25'}],
 fields:{range:['$R(M)=(0,2u]$','$R(M)=(0,2u]$',[]],
 infinity:[t`$a\to a_\infty>0,\quad b^2\sim8s/\sqrt{2u}$. The circle stays bounded and the solution is collapsed.`,t`$a\to a_\infty>0,\quad b^2\sim8s/\sqrt{2u}$。圆纤维保持有界，解塌缩。`,[1]],
 volume:[t`Atlas calculation. $V(r)\sim 8\pi^2a_\infty r^2/\sqrt{2u}$ by integrating the orbit volume $2\pi^2ab^2$. The distance from a fixed point on the bolt differs from $s$ by a bounded amount.`,t`本站推导。对轨道体积 $2\pi^2ab^2$ 积分得 $V(r)\sim 8\pi^2a_\infty r^2/\sqrt{2u}$。从零截面固定点量起的距离与 $s$ 相差有界。`,[]]}});
})();
