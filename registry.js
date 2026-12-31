(()=>{
'use strict';
const raw=String.raw,data=window.ATLAS_DATA,records=window.ATLAS_FACTS;
const group=['classic','closed','open','real','einstein','operations','pending','steady','expanding'];
for(const d of data)d.group=({SH01:'classic',SH02:'classic',SH03:'closed',SH04:'closed',SH05:'open',SH06:'open'})[d.id]||d.type;
function addFields(id,fields){Object.assign(records.find(x=>x.id===id).fields,fields)}
const noKernel=['No essential infinitesimal deformation remains, so the integrability question is vacuous on this slice.','约化后本质无穷小变形空间为零，无非零方向需要检验可积性。',[]];
addFields('SH01',{
 index:['0. The componentwise operator has no positive eigenvalue.','0。逐分量的算子没有正特征值。',[]],
 nullity:[raw`Reduced nullity $0$. All $n(n+1)/2$ constant symmetric tensors in the full kernel are Lie derivatives along linear fields.`,raw`约化零度为 $0$。未约化核中的 $n(n+1)/2$ 个常对称张量全是沿线性向量场的 Lie 导数。`,[]],
 integrability:noKernel
});
addFields('SH02',{
 index:[raw`Put $q=n-k$. The weighted slice count is $q$. Each $z_i g_S$ is divergence-free for the weighted measure, orthogonal to Ricci and has eigenvalue $1/2$. Before reduction also count one Ricci direction and, when $k>2$, the $k+1$ first spherical harmonics times $g_S$. These last tensors are Lie derivatives.`,raw`令 $q=n-k$。加权约化指标为 $q$。每个 $z_i g_S$ 加权无散、正交于 Ricci 张量且特征值为 $1/2$。约化前还计一个 Ricci 方向，以及 $k>2$ 时的 $k+1$ 个一次球谐乘 $g_S$ 的方向，后者是 Lie 导数。`,[2]],
 nullity:[raw`Reduced nullity $q(q+1)/2$. The modes are $(z^tAz-2\operatorname{tr}A)g_S$ for symmetric $A$. Constant tensors on the flat factor, and first harmonics times $g_S$ for $k=2$, are gauge. The mixed block has no parallel sphere one-forms. The trace-free spherical block is $\Delta_f-1/(k-1)$.`,raw`约化零度为 $q(q+1)/2$，模态为对称矩阵 $A$ 给出的 $(z^tAz-2\operatorname{tr}A)g_S$。平坦因子上的常张量及 $k=2$ 时的一次球谐乘 $g_S$ 都是规范方向。混合块无平行球面一形式，球面无迹块算子为 $\Delta_f-1/(k-1)$。`,[2,3]],
 integrability:['Strong rigidity obstructs every nonzero essential Jacobi mode from generating a smooth nearby family in the topology of the theorem. These operator counts are computed here. A stability label in a classification table need not use this space of variations.','在强刚性定理所用拓扑下，所有非零本质 Jacobi 模均不能生成光滑邻近族。上述算子计数是本站推导，分类表的稳定性标签未必采用这一变分空间。',[3]]
});
for(const [id,n] of [['SH03',1],['SH04',2]]){
 addFields(id,{index:[raw`At least $${n}$. The orthogonal complement of the Ricci form among weighted harmonic real $(1,1)$ forms has dimension $h^{1,1}-1=${n}$. This counts a positive subspace, not necessarily the whole positive spectrum.`,raw`至少 $${n}$。加权调和实 $(1,1)$ 形式中 Ricci 形式的正交补维数为 $h^{1,1}-1=${n}$。这里只计算了一个正子空间。`,[3]],
 integrability:['Uniqueness with fixed complex structure controls Kähler families. It gives no obstruction calculation for all Riemannian Jacobi fields.','固定复结构下的唯一性只限制 Kähler 族，不能据此判断一般黎曼 Jacobi 场的可积性。',[2]]});
}
addFields('SH05',{
 index:['0 on the reduced slice. The full operator has five positive modes. One is Ricci and four are Lie derivatives.','约化指标为 0。未约化张量算子有五个正模，包括一个 Ricci 方向和四个 Lie 导数。',[1]],
 nullity:['0 on the reduced slice. The full kernel has dimension 4 and consists of Lie derivatives.','约化零度为 0。未约化核为四维，全部为 Lie 导数。',[1]],
 integrability:noKernel
});
addFields('SH06',{index:[raw`At least $1$ in the weighted slice. The test tensor constructed from the two independent weighted harmonic forms gives a positive Rayleigh quotient.`,raw`加权约化指标至少为 $1$。由两个独立的加权调和形式构造的试验张量给出正 Rayleigh 商。`,[4]]});
const extra={
 'clw':['wang-zhu','li-two-point-blowup'],'li-two-point-blowup':['clw','wang-zhu'],
 'fik-higher':['fik-p2-1','fik-p2-2'],'fik-p2-1':['fik-p2-2','dw-conifold'],'fik-p2-2':['fik-p2-1','dw-conifold'],
 'mm-2-28':['mm-3-14'],'mm-3-14':['mm-2-28'],'buttsworth-wood':['dw-compact-3-31'],'angenent-knopf':['ak-einstein-fiber'],'sphere-product':['complex-projective','sphere'],'ccd-cubic':['chtx-double-blowup-three']
};
for(const d of window.CENSUS){
 let {fields,sources,space,slug,mode,ric,end,avr,...main}=d;
 const group=d.status==='candidate'?'pending':d.group||(d.kahler?(d.compact?'closed':'open'):'real');
 const id='SH-'+slug;
 data.push({id,slug,group,type:'shrinking',symmetry:'—',keywords:'',year:'—',...main,spaceTex:space,space,refs:[],related:extra[slug]||main.related||[],avr});
 records.push({id,mode:mode||'unlisted',ric:ric||'unlisted',end:end||(d.compact?'compact':'other'),fields,sources});
}
for(const r of records){
 const d=data.find(v=>v.id===r.id);
 if(d.type!=='shrinking')continue;
 if(r.fields.index)r.fields.index[2]??=[];
}
data.sort((a,b)=>group.indexOf(a.group)-group.indexOf(b.group));
})();

// Share the constant-potential boundary with the build-time text directory.
window.atlasShelf=(()=>{
 const negative=new Set('negative-einstein real-hyperbolic-expander damek-ricci-expander thompson-einstein-branch bohm-negative toral-ads taub-nut-ads taub-bolt-ads kottler-positive kottler-hyperbolic kottler-extremal'.split(' '));
 return d=>{
  const trivial=d.type==='shrinking'?d.group==='einstein':d.type==='steady'?d.family==='ricciflat'||d.slug==='steady-compact-flat-ricci':d.family==='einstein'||negative.has(d.slug);
  return trivial?'einstein':d.type;
 };
})();
