// Eight-dimensional nilsolitons. Row keys refer to the support in the cited table.
const NilEight=(()=>{
const rows=window.NIL8_ROWS, state={q:'',step:'',kind:''};
const sum=v=>v.reduce((a,b)=>a+b,0), gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(n,d)=>{const g=gcd(Math.abs(n),d);return (n<0?'−':'')+Math.abs(n/g)+(d===g?'':'/'+d/g)};
const src='https://dergipark.org.tr/en/download/article-file/1691587#page=';
const page=(key)=>{
 const [i,j]=key.split('.').map(Number);
 return i===1?j<=9?11:j<=27?12:j<=39?13:j<=56?14:j<=72?15:16:i===2?j<=12?16:17:j<=4?17:18;
};
const origin='Kadıoğlu (2022), Tables 1–3, https://doi.org/10.35378/gujs.911475';
const formula=r=>r.key==='1.68'?'(1+t,6-t,t,5-t,5-t,3,t)':'(3,t-1,7-t,t-1,6-t,6-t,t)';
function at(r,p){
 if(!p)return r;
 const nums=r.key==='1.68'?[10+p,60-p,p,50-p,50-p,30,p]:[30,p-10,70-p,p-10,60-p,60-p,p];
 return {...r,t:p/10,b:r.b.map(([i,j,k],x)=>[i,j,k,nums[x]]),c:190,r:r.r.map(x=>10*x)};
}
const pack=r=>({
 source:origin, page:page(r.key), normalization:'lambda = -1/2. r/(2c) = ordered Ricci spectrum. w = primitive derivation weights. h = step. f = abelianization dimension.',
 coefficients:r.why==='nice'?'[i,j,k,u] means [ei,ej]=u ek in an algebraic basis. q/c is a feasibility certificate, not a metric.':'[i,j,k,u] means [ei,ej]=sign(u) sqrt(abs(u)/c) ek in an orthonormal basis.',
 ...(r.why==='curve'?{squares:formula(r)+'/19',interval:r.key==='1.68'?'0<t<5':'1<t<6',t:r.key==='1.68'?2:3}:{}), ...r
});
function render({target,tr,math,esc,exportFile}){
 const main=document.getElementById('main'), r=rows.find(x=>x.key===target);
 const name=tr('Eight-dimensional nilsolitons','八维幂零孤立子');
 const labels={fixed:tr('Explicit metric','显式度量'),curve:tr('One parameter','单参数族'),nice:tr('Nice basis','好基判据')};
 const kind=a=>a.why||'fixed';
 const top=`<article class="nil-seven"><div class="breadcrumb"><a href="#atlas/tables">${tr('Tables','专题表')}</a> · <a href="#nil7">${tr('Dimension seven','七维')}</a> · <a href="#nil8">${tr('Dimension eight','八维')}</a></div>`;
 const sources=`<p class="attribution"><a href="${src+(r?page(r.key):11)}">Kadıoğlu (2022) · ${r?tr('Table ','表 ')+r.key.replace('.',tr(', row ','，第 '))+(tr('',' 行')):tr('Tables 1–3','表 1–3')}</a> · <a href="https://arxiv.org/pdf/0805.0646#page=12">Nikolayevsky · ${tr('Theorem 4','定理 4')}</a> · <a href="https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-nil8.py">${tr('Verification script','核验脚本')}</a></p><p class="attribution">${tr('Table compiled by Wen-Qi Li. Bracket checks and curvature calculations by the Atlas.','录入人 Wen-Qi Li。括号核验及曲率计算由本站完成。')}</p>`;
 if(!r){
  main.innerHTML=top+`<h1>${name}</h1>
  <p>${tr('The 82 rows index bracket supports on simply connected nilpotent Lie groups. They give 59 fixed metrics, two one-parameter families and 21 existence proofs using a nice basis. All are expanding with λ = −1/2.','本表按单连通幂零 Lie 群的非零括号位置索引，共 82 行。含 59 个固定的显式度量、两个单参数族和 21 个用好基判据验证存在性的例子。均为膨胀子，归一化为 λ = −1/2。')}</p>
  <p>${tr('The labels give the original table and row. For example,','编号沿用原文的表号和行号。例如，')} <a href="#nil8/1.68">1.68</a> ${tr('and','与')} <a href="#nil8/1.69">1.69</a> ${tr('have the same scalar curvature but different Ricci spectra.','的标量曲率相同，Ricci 谱不同。')}</p>
  <form class="nil-filters"><label>${tr('Row or weights','编号或权重')}<input name="q" type="search" value="${esc(state.q)}" placeholder="1.68"></label>
  <label>${tr('Step','幂零步数')}<select name="step"><option value="">${tr('All','全部')}</option>${[3,4,5,6].map(x=>`<option>${x}</option>`).join('')}</select></label>
  <label>${tr('Verification','验证方式')}<select name="kind"><option value="">${tr('All','全部')}</option>${Object.keys(labels).map(k=>`<option value="${k}">${labels[k]}</option>`).join('')}</select></label>
  <button type="reset">${tr('Reset','重置')}</button><button type="button" id="nil-save">${tr('Export selection','导出筛选结果')} · JSON</button></form>
  <div id="nil-count" role="status"></div><div class="nil-paper"><table class="nil-list"><thead><tr>${[tr('Row','编号'),tr('Step','步数'),tr('Generators','生成元数'),'R',tr('Verification','验证方式'),tr('Weights of D','D 的权重')].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody></tbody></table></div>
  <p>${tr('The source identifies the supports. The signs below are chosen independently. This selection does not classify all eight-dimensional nilsolitons.','原文提供非零括号的位置，结构常数的符号由本站另行选取。本表只列经核验的部分，不构成八维分类。')}</p>${sources}</article>`;
  const form=main.querySelector('form'),el=form.elements;let set=[];
  el.step.value=state.step;el.kind.value=state.kind;
  const update=()=>{
   for(const k of Object.keys(state))state[k]=el[k].value;
   const q=state.q.trim().replace(/[,\s]+/g,' ');
   set=rows.filter(a=>(!state.step||a.h===+state.step)&&(!state.kind||kind(a)===state.kind)&&(!q||a.key.includes(q)||a.w.join(' ').includes(q)));
   main.querySelector('#nil-count').textContent=set.length+' / '+rows.length;
   main.querySelector('tbody').innerHTML=set.map(a=>`<tr><th scope="row"><a href="#nil8/${a.key}">${a.key}</a></th><td>${a.h}</td><td>${a.f}</td><td>${frac(sum(a.r),2*a.c)}</td><td>${labels[kind(a)]}</td><td>${a.w.join(', ')}</td></tr>`).join('');
  };
  form.oninput=update;form.onsubmit=e=>e.preventDefault();form.onreset=e=>{e.preventDefault();for(const k of Object.keys(state))el[k].value='';update()};
  main.querySelector('#nil-save').onclick=()=>exportFile('nil8.json',set.map(pack));
  update();return;
 }
 const nice=r.why==='nice',curve=r.why==='curve',first=r.key==='1.68';
 const prev=rows[rows.indexOf(r)-1],next=rows[rows.indexOf(r)+1];
 main.innerHTML=top+`<h1>${name} · ${r.key}</h1>
 <p>${labels[kind(r)]} · ${tr('Step ','幂零步数 ')+r.h} · ${tr('Generators ','生成元数 ')+r.f} · λ = −1/2</p>
 <h2>${tr('Ricci spectrum','Ricci 谱')}</h2>
 <p>Ric = diag(${r.r.map(a=>frac(a,2*r.c)).join(', ')})</p>
 <p>R = ${frac(sum(r.r),2*r.c)}</p>
 <p>${tr('Weights of D = Ric + I/2','D = Ric + I/2 的权重')}</p><div class="eq">${math('('+r.w.join(',')+')')}</div>
 <p>${tr('The eigenvalues are simple and have both signs. These left-invariant metrics are complete.','Ricci 特征值均为单重，且正负兼有。这些左不变度量均完备。')}</p>
 ${r.key==='1.49'?`<p class="nil-caution">${tr('Computing the lower central series gives step 3 here. The source lists 4.','按降中心列计算，本行幂零步数为 3。原表标为 4。')}</p>`:''}
 <h2>${tr('Lie brackets','Lie 括号')}</h2>
 ${curve?`<p>${tr('The squared coefficients below, in order, are','下列系数的平方依次为')}</p><div class="eq">${math(formula(r)+'/19',true)}</div><p>${math(first?'0<t<5':'1<t<6')} · ${tr('The Ricci spectrum and scalar curvature are constant along this family.','沿此族 Ricci 谱与标量曲率均不变。')}</p>
 <label>t = <output id="nil-t"></output> &ensp;<input type="range" id="nil-slider" aria-label="t" min="${first?0.1:1.1}" max="${first?4.9:5.9}" step="0.1" value="${first?2:3}"></label>`:''}
 <p>${nice?tr('These integers define the algebra in an auxiliary basis. An orthonormal frame for the soliton is not specified.','以下整数系数在辅助基中定义 Lie 代数。此处没有给出孤立子度量的标准正交基。'):tr('The frame is orthonormal. Unlisted brackets vanish up to skew symmetry.','以下采用标准正交基。除反对称性确定的项外，未列出的括号均为零。')}</p>
 <ul id="nil-bracket" class="nil-brackets"></ul>
 ${nice?`<h2>${tr('Existence certificate','存在性验证')}</h2>
 <p>${tr('For each bracket with indices (i,j,k), take the row of Y to be','对每个指标为 (i,j,k) 的括号，取矩阵 Y 的对应行为')} ${math('e_i+e_j-e_k')}. ${tr('In the order above,','按上述顺序取')}</p>
 <div class="eq">${math('v=('+r.q.join(',')+')^T/'+r.c,true)}</div>
 <div class="eq">${math('v>0,\\quad YY^T v=\\mathbf{1},\\quad \\operatorname{diag}(\\mathrm{Ric})=-Y^Tv/2.',true)}</div>
 <p>${tr('The nice-basis criterion gives a nilsoliton. Every solution has the same image under the transpose of Y. The vector v alone does not prescribe squared structure constants.','由好基判据得到幂零孤立子。各解经 Y 的转置作用后所得向量相同。这里的 v 只验证存在性，不能直接用作结构常数的平方。')}</p>`:`<h2>${tr('Coordinate sectional curvatures','坐标截面曲率')}</h2><p>${tr('Each entry gives the curvature of the plane spanned by the indicated basis vectors. Extrema over arbitrary planes are not asserted.','第 i 行第 j 列给出基向量所张平面的截面曲率。此表仅涉及坐标平面，不据此断言任意平面上的极值。')}</p><div class="nil-paper"><table class="nil-list" id="nil-k"></table></div>`}
 <button type="button" id="nil-save">${tr('Export row','导出本行')} · JSON</button>${sources}
 <div class="breadcrumb neighbours">${prev?`<a href="#nil8/${prev.key}">← ${prev.key}</a>`:''}<a href="#nil8">${tr('Back to table','返回附表')}</a>${next?`<a href="#nil8/${next.key}">${next.key} →</a>`:''}</div></article>`;
 const slider=main.querySelector('#nil-slider');
 function update(){
  const a=at(r,slider?Math.round(+slider.value*10):0);
  if(slider)main.querySelector('#nil-t').value=a.t.toFixed(1);
  const K=Array.from({length:8},()=>Array(8).fill(0));
  main.querySelector('#nil-bracket').innerHTML=a.b.map(([i,j,k,u])=>{
   const n=Math.abs(u), v=frac(n,a.c);
   K[i-1][j-1]-=3*n;K[i-1][k-1]+=n;K[j-1][k-1]+=n;
   const factor=(u<0?'-':'')+(nice?(n===1?'':n):v==='1'?'':'\\sqrt{'+v+'}');
   return `<li>${math('[e_'+i+',e_'+j+']='+factor+'e_'+k)}</li>`;
  }).join('');
  if(!nice)main.querySelector('#nil-k').innerHTML='<thead><tr><th>i / j</th>'+K.map((_,i)=>'<th scope="col">'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+K.map((row,i)=>`<tr><th scope="row">${i+1}</th>${row.map((v,j)=>'<td>'+(i===j?'—':frac(i<j?v:K[j][i],4*a.c))+'</td>').join('')}</tr>`).join('')+'</tbody>';
  main.querySelector('#nil-save').onclick=()=>exportFile('nil8-'+r.key+'.json',pack(a));
 }
 if(slider)slider.oninput=update;
 update();
}
return {rows,render,pack};
})();
