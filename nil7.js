/* Supplement to the main catalogue. Identifiers follow arXiv:1311.4214v1.
   Use only catalogue values for HTML and mathematical expressions. */
window.NilSeven=(()=>{
'use strict';
const rows=window.NIL7_ROWS;
const tag=r=>r.code.replace('-p1',' (t = 1)').replace('-m1',' (t = −1)');
const slug=r=>'#nil7/'+r.code;
const source='https://arxiv.org/pdf/1311.4214v1';
const proof='https://github.com/WQLie/ricci-soliton-atlas/blob/main/check-nil7.py';
const num=f=>{const [a,b=1]=f.split('/');return +a/+b};
const fraction=([p,q])=>{const gcd=(x,y)=>y?gcd(y,x%y):x,g=gcd(Math.abs(p),q);return q===g?String(p/g):(p<0?'-':'')+'\\tfrac{'+Math.abs(p/g)+'}{'+q/g+'}'};
const pair=s=>{const [a,b=1]=s.split('/');return [+a,+b]};
const frac=s=>fraction(pair(s));
const norm=s=>s.toUpperCase().replace(/[−–]/g,'-').replace(/[^\dA-Z\-]/g,'');
const match=(q,r)=>[tag(r),r.code].some(k=>norm(k).includes(norm(q)));
const Q=r=>r.layers.reduce((s,m,i)=>s+(i+1)*m,0);
const kernel=r=>r.ric.filter(x=>x==='0').length;
const opts={q:'',step:'',op:'',sort:'code'};
const filters=()=>rows.filter(r=>match(opts.q,r)&&(!opts.step||r.layers.length===+opts.step)&&
 (!opts.op||(opts.op==='singular'?r.inertia[1]>0:opts.op==='regular'?r.inertia[1]===0:kernel(r)>0)))
 .sort((a,b)=>opts.sort==='step'?a.layers.length-b.layers.length:opts.sort==='R'?num(a.scalar)-num(b.scalar):opts.sort==='Rm'?num(b.norm)-num(a.norm):opts.sort==='Q'?Q(a)-Q(b):0);
function related(tr){
 return `<p class="nil-also">${tr('Families','连续族')} &nbsp; <a href="#gong-147e">147E</a> · <a href="#gong-147e1">147E1</a> · <a href="#nil-seven-qrs">1357QRS1</a> · <a href="#gong-1357s">1357S</a></p>`;
}
function formula(c){
 const piece=(v,k)=>{
  if(v==='0')return '';
  const add=v.startsWith('-')?'':'+',z=v.includes('r')&&/[+-]/.test(v.slice(1))?'('+v+')':v;
  const coeff=k&&v==='1'?'':k&&v==='-1'?'-':z;
  return (z.startsWith('(')?'+':add)+coeff.replaceAll('r','\\sqrt{10}')+(k?k===1?'x':'x^{'+k+'}':'');
 };
 return c.map((v,i)=>piece(v,c.length-1-i)).join('').replace(/^\+/,'').replaceAll('+-','-');
}
function brackets(r,math){
 const terms=new Map(),[x,y]=pair(r.scale);
 for(const [ijk,s]of r.brackets){
  const [i,j,k]=ijk,key=i+j,[a,b]=pair(s);
  const rad=fraction([Math.abs(a)*x,y*b]);
  const val=(a<0?'-':terms.has(key)?'+':'')+(rad==='1'?'':'\\sqrt{'+rad+'}')+'E_'+k;
  terms.set(key,(terms.get(key)||'')+val);
 }
 return [...terms].map(([ij,v])=>'<li>'+math('[E_'+ij[0]+',E_'+ij[1]+']='+v)+'</li>').join('');
}
function render({target,tr,math,esc,exportFile}){
 const main=document.getElementById('main'), name=tr('Seven-dimensional nilsolitons','七维幂零孤立子');
 const r=rows.find(r=>r.code===target);
 const home=`<a href="#atlas">${tr('Catalogue','目录')}</a> / <a href="#atlas/expanding">${tr('Expanders','膨胀型')}</a>`;
 const ref=`<a href="${source}#page=5">E. A. Fernández Culma · ${tr('Theorem 3.1','定理 3.1')}</a>`;
 const script=`<a href="${proof}">${tr('Exact calculations','精确计算程序')}</a>`;
 if(!r){
  main.innerHTML=`<article class="nil-seven">
  <div class="breadcrumb"><span>${home}</span><button id="nil-export">${tr('Download selection','导出筛选结果')} (JSON)</button></div>
  <h1>${name}</h1>
  <p>${tr('The 99 fixed brackets in','此表收录')} ${ref} ${tr('are listed separately from the main catalogue. All give complete non-gradient expanders with λ = −1/2.','中列明括号的 99 个固定例子，独立于主目录计数。它们都是 λ = −1/2 的完备非梯度膨胀子。')}</p>
  ${related(tr)}
  <form id="nil-filters" class="nil-filters">
  <label>${tr('Gong label','Gong 编号')}<input type="search" name="q" placeholder="${tr('e.g. 1357R','如 1357R')}" value="${esc(opts.q)}"></label>
  <label>${tr('Step','幂零步数')}<select name="step"><option value="">${tr('All','全部')}</option>${[2,3,4,5,6].map(i=>'<option>'+i+'</option>').join('')}</select></label>
  <label>${tr('Kernel','核空间')}<select name="op"><option value="">${tr('All','全部')}</option><option value="singular">${tr('Curvature operator singular','曲率算子有核')}</option><option value="regular">${tr('Curvature operator invertible','曲率算子可逆')}</option><option value="ric">${tr('Ricci tensor singular','Ricci 张量有核')}</option></select></label>
  <label>${tr('Sort by','排序')}<select name="sort"><option value="code">${tr('Source order','原文次序')}</option><option value="step">${tr('Step','步数')}</option><option value="R">R ↑</option><option value="Rm">|Rm|² ↓</option><option value="Q">Q ↑</option></select></label>
  <button type="button" id="nil-clear">${tr('Reset','重置')}</button></form>
  <div id="nil-count" role="status"></div>
  <div class="nil-paper"><table class="nil-list"><thead><tr>
  <th scope="col">${tr('Type','编号')}</th><th scope="col">${tr('Step','步数')}</th><th scope="col">R</th><th scope="col">|Rm|²</th><th scope="col"><small>${tr('Operator','曲率算子')} </small>(−, 0, +)</th><th scope="col">Q</th></tr></thead><tbody></tbody></table></div>
  <p class="note">${tr('The inertia counts add to 21. Q is the exponent of volume growth. Select a label for the orthonormal brackets, spectra and all 21 coordinate planes.','曲率算子负、零、正特征值的重数之和为 21。Q 为体积增长次数。点开编号可查正交归一括号、曲率谱与 21 个坐标平面的截面曲率。')} ${script}</p></article>`;
  const form=main.querySelector('form');
  const update=()=>{
   const sub=filters();
   main.querySelector('#nil-count').textContent=tr(sub.length+' of '+rows.length+' entries',sub.length+' / '+rows.length+' 条')+' · '+tr('operator inertia (negative, zero, positive)','曲率算子重数（负、零、正）');
   main.querySelector('tbody').innerHTML=sub.map(v=>`<tr><th scope="row"><a href="${slug(v)}">${tag(v)}</a></th><td>${v.layers.length}</td><td>${v.scalar.replace('-','−')}</td><td>${v.norm}</td><td>${v.inertia.join(', ')}</td><td>${Q(v)}</td></tr>`).join('');
   main.querySelector('#nil-export').disabled=!sub.length;
  };
  const sync=()=>{for(const k of Object.keys(opts))form.elements[k].value=opts[k];update()};
  form.onsubmit=e=>{e.preventDefault();const sub=filters();if(sub.length===1)location.hash=slug(sub[0])};
  form.oninput=()=>{for(const k of Object.keys(opts))opts[k]=form.elements[k].value;update()};
  main.querySelector('#nil-clear').onclick=()=>{Object.assign(opts,{q:'',step:'',op:'',sort:'code'});sync()};
  main.querySelector('#nil-export').onclick=()=>exportFile('nilsolitons-7.json',{source,convention:'brackets are [ijk, signed square in the source metric]. Multiply each signed square by scale before taking its signed square root. All curvature fields already use lambda=-1/2. Plane order is lexicographic i<j. Factors are [exponent, descending coefficients] for multiplier times the curvature operator, with r=sqrt(10). Inertia is negative, zero, positive. Norm is full |Rm|^2. Gap is tr(D)/2 minus the largest Ricci eigenvalue.',entries:filters()});
  sync();return;
 }
 const filtered=filters(),list=filtered.includes(r)?filtered:rows,i=list.indexOf(r);
 const dir=(r,prev)=>r?`<a href="${slug(r)}">${prev?'‹ ':''}${tag(r)}${prev?'':' ›'}</a>`:'<span></span>';
 const deriv=r.ric.map(a=>{const [n,d]=pair(a);return fraction([2*n+d,2*d])});
 const joined=list=>math('\\big('+list.join(',\\,')+'\\big)');
 const section=(title,val)=>`<div><dt>${title}</dt><dd>${val}</dd></div>`;
 const info=(a,b)=>`<p>${tr(a,b)}</p>`;
 let n=0;
 const planes=Array.from({length:6},(_,i)=>`<tr><th scope="row">${i+1}</th>${Array.from({length:6},(_,j)=>j<i?'<td></td>':'<td>'+r.planes[n++].replace('-','−')+'</td>').join('')}</tr>`).join('');
 const audit=r.code!=='1357R'?'':`<p class="nil-caution">${tr('Scale check for item (109). In the original scalar −1/4 convention the brackets give','原文第 109 项的标度核查。按原文标量曲率 −1/4 的约定，括号给出')} ${math('4D=\\tfrac4{13}\\operatorname{diag}(1,1,2,2,3,3,4)')}${tr('. Version 1 prints 4/11 for this coefficient. Indeed tr(4D) = 7 · 11/13 − 1 = 64/13. The integer weights sum to 16.','。预印本第一版此处印作 4/11。由 tr(4D) = 7 · 11/13 − 1 = 64/13，整数权重之和为 16，可独立复核。')}</p>`;
 const rel={'257A':['closed-g2-n4','N₄'],'1357QRS1-m1':['nil-seven-qrs','1357QRS1']}[r.code];
 main.innerHTML=`<article class="nil-seven">
 <div class="breadcrumb"><span>${home} / <a href="#nil7">${name}</a></span><button id="nil-row">JSON</button></div>
 <h1>${tag(r)}</h1>
 <p class="attribution">${ref} · ${tr('Calculations entered by','计算录入')} <span style="white-space:nowrap">Wen-Qi Li</span></p>
 <p>${tr('Complete non-gradient expanding soliton on a simply connected nilpotent Lie group.','单连通幂零 Lie 群上的完备非梯度膨胀孤立子。')} ${math('\\lambda=-1/2')}${rel?' · <a href="#'+rel[0]+'">'+rel[1]+'</a>':''}</p>
 <h2>${tr('Orthonormal brackets','正交归一基下的括号')}</h2>
 <ul class="nil-brackets">${brackets(r,math)}</ul>
 ${info('Unlisted brackets vanish up to skew symmetry. The displayed structure constants are the source constants multiplied by '+math('\\sqrt{'+frac(r.scale)+'}')+'.','除反对称性确定者以外，未列的括号为零。所示结构常数由原文系数乘以 '+math('\\sqrt{'+frac(r.scale)+'}')+' 得到。')}
 ${audit}
 <h2>${tr('Curvature and volume','曲率与体积')}</h2>
 <dl class="research entries nil-fields">
 ${section(tr('Ricci eigenvalues','Ricci 特征值'),joined(r.ric.map(frac)))}
 ${section(tr('Derivation D','导子 D'),joined(deriv))}
 ${section(tr('Contractions','曲率缩并'),math('R='+frac(r.scalar)+',\\quad |\\mathrm{Ric}|^2=-R/2,\\quad |\\mathrm{Rm}|^2='+frac(r.norm)))}
 ${section(tr('Lower central layers','降中心列各层'),r.layers.join(' · ')+' &nbsp; '+math('\\operatorname{Vol}B(e,r)\\sim C r^{'+Q(r)+'}'))}
 ${section(tr('Curvature operator','曲率算子'),r.inertia.join(' / ')+' '+tr('negative / zero / positive eigenvalues','负 / 零 / 正特征值的重数'))}
 </dl>
 <details><summary>${tr('Characteristic polynomial on two-forms','二形式上的特征多项式')}</summary>
 ${info('Use '+math('x='+r.multiplier+'\\rho')+' for each curvature eigenvalue ρ. Multiply the factors below with their indicated powers, up to an overall constant.','对曲率算子的特征值 ρ，取 '+math('x='+r.multiplier+'\\rho')+'。下列因子按所示幂次相乘，略去整体常数。')}
 <ul class="nil-poly">${r.factors.map(([n,c])=>'<li>'+math(n===1?formula(c):'('+formula(c)+')^{'+n+'}')+'</li>').join('')}</ul>
 </details>
 <details><summary>${tr('Sectional curvatures of the 21 coordinate planes','21 个坐标平面的截面曲率')}</summary>
 <div class="nil-paper"><table class="nil-list"><thead><tr><th scope="col">${math('K_{ij}')}</th>${[2,3,4,5,6,7].map(k=>'<th scope="col">'+k+'</th>').join('')}</tr></thead><tbody>${planes}</tbody></table></div>
 ${info('Row i and column j give the plane spanned by the indicated frame vectors. Extrema over arbitrary planes may differ.','第 i 行、第 j 列对应基向量张成的平面。任意平面上的极值可能与表内极值不同。')}
 </details>
 <h2>${tr('Linear stability','线性稳定性')}</h2>
 ${info('Strict linear stability follows from the explicit estimate','由下列显式估计得严格线性稳定性。')}
 <div class="eq">${math('\\lvert\\mathrm{Rm}\\rvert=\\sqrt{'+frac(r.norm)+'}<'+frac(r.gap)+'=\\tfrac12\\operatorname{tr}D-\\rho_{\\max}(\\mathrm{Ric})',true)}</div>
 <details><summary>${tr('Derivation and sources','计算依据与来源')}</summary>
 ${info('The Ricci entries and those of D are in frame order. Each bracket respects the weights of D = Ric + I/2. Its negative generates the soliton automorphisms. The positive Ricci eigenvalue excludes a gradient expander by homogeneous rigidity. Negative scalar curvature excludes weak PIC by averaging over four-frames.','Ricci 与 D 的各项按基的顺序给出。对每个非零括号，D = Ric + I/2 的权重满足加法关系。由 −D 生成孤立子自同构。由齐性刚性，正 Ricci 特征值排除梯度表示。在正交四标架上取平均，负标量曲率排除弱 PIC。')}
 ${info('The Koszul formula gives the curvature matrix. Its full tensor norm bounds the curvature term on symmetric tensors by Cauchy–Schwarz. Applying Proposition 1.5 proves strict linear stability in curvature-normalized flow. Volume growth uses the lower central layers weighted by their indices.','由 Koszul 公式求曲率矩阵。用 Cauchy–Schwarz 不等式，四阶张量范数控制对称二阶张量上的曲率项。由命题 1.5 得曲率归一化流的严格线性稳定性。体积增长次数按降中心列的层数加权。')}
 <ul class="refs"><li>${ref}</li><li><a href="https://arxiv.org/pdf/1309.6017#page=3">Jablonski, Petersen &amp; Williams · Proposition 1.5</a></li><li><a href="https://arxiv.org/pdf/0710.3595#page=1">Petersen &amp; Wylie · Theorem 1.1</a></li><li><a href="https://arxiv.org/pdf/0704.0095#page=7">Breuillard · Corollaries 1.6, 1.9</a></li><li>${script}</li></ul>
 </details>
 <div class="breadcrumb neighbours">${dir(list[i-1],true)}<a href="#nil7">${tr('Back to table','返回附表')}</a>${dir(list[i+1],false)}</div></article>`;
 main.querySelector('#nil-row').onclick=()=>exportFile(r.code+'.json',{source,normalization:'lambda=-1/2; structure constants = sign(value) sqrt(abs(value) * scale), value = signed squared source coefficient. Factors use r = sqrt(10). Pair order is lexicographic.',...r});
}
return {render,match,tag,slug,rows};
})();
