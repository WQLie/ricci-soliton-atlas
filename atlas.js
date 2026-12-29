/* Static catalog. URL fragments work on GitHub Pages and on disk. */
(() => {
'use strict';
const $=s=>document.querySelector(s), data=window.ATLAS_DATA;
const home='https://wqlie.github.io/', repo='https://github.com/WQLie/ricci-soliton-atlas';
function pref(k,v){try{if(v!==undefined)localStorage.setItem('ars-'+k,v);return localStorage.getItem('ars-'+k);}catch{}}
let zh=pref('lang')==='zh', view=pref('view')==='list'?'list':'grid', filtersVisible=false;
const tr=(a,b)=>zh?b:a, t=pair=>pair[+zh];
const types=['all','shrinking','steady','expanding'];
const labels=()=>[tr('All','全部'),tr('Shrinking','收缩型'),tr('Steady','稳态'),tr('Expanding','膨胀型')];
const title='Atlas of Ricci Solitons';
const get=slug=>data.find(d=>d.slug===slug);
const math=(s,b=false)=>katex.renderToString(s,{displayMode:b,throwOnError:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let chosen=(pref('compare')||'').split(',').filter(get).slice(0,3);
const empty=()=>({type:'all',q:'',dim:'',compact:'',kahler:'',calc:''});
let f=empty(), lastScroll=0, lastPage='', timer;
const svg={
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 open:'<path d="M5 19 19 5M6 5h13v13"/>',
 grid:'<path d="M3.5 3.5h6v6h-6zM14.5 3.5h6v6h-6zM3.5 14.5h6v6h-6zM14.5 14.5h6v6h-6z"/>',
 list:'<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
 filter:'<path d="M3 7h6m4 0h8M3 17h10m4 0h4"/><circle cx="11" cy="7" r="2.1"/><circle cx="15" cy="17" r="2.1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 down:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 close:'<path d="m6 6 12 12m0-12L6 18"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 git:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.55v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.3-5.25-1.28-5.25-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.12-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.07.78 2.15v3.16c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .7"/>'
};
function icon(k){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg[k]}</svg>`;}
const logo=' <svg class="logo" viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">'+
 Array.from({length:8},(_,i)=>'<ellipse cx="21" cy="21" rx="19" ry="8" transform="rotate('+i*22.5+' 21 21)"/>').join('')+'</svg>';
const catalog=()=>tr('Catalogue','图谱'), compare=()=>tr('Compare','比较'), methods=()=>tr('Conventions','约定');
function nav(page){
  const items=[['atlas',catalog()],['compare',compare()+` <b id="count">${chosen.length}</b>`],['notes',methods()]];
  $('#nav').innerHTML=`<nav><a class="brand" href="#atlas" aria-label="${title}">${logo}</a>
    ${items.map(([id,s])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${s}</a>`).join('')}</nav>
    <div class="tools"><button data-op="lang" lang="${zh?'en':'zh-Hans'}">${tr('中文','EN')}</button>
    <a class="gh" href="${repo}" target="_blank" rel="noopener" aria-label="GitHub">${icon('git')}<span>GitHub</span></a></div>`;
  $('#foot').innerHTML=`<span>${title} &nbsp;·&nbsp; <a href="${home}">Wen-Qi Li</a></span><button data-op="json">${icon('down')} ${tr('Download catalogue','下载图谱数据')} (JSON)</button>`;
}
function button(op,name,ico,more=''){
 return `<button class="btn" data-op="${op}" ${more}>${ico?icon(ico):''}${name}</button>`;
}
function options(key,lab,pairs){
 return `<label>${lab}<select data-filter="${key}"><option value="">${tr('Any','不限')}</option>${pairs.map(([v,l])=>`<option value="${v}" ${f[key]===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
}
function filterCount(){return ['dim','kahler','compact','calc'].filter(k=>f[k]).length;}
const compact=d=>d.compact?tr('Compact','紧致'):tr('Noncompact','非紧');
const yesno=v=>v?tr('Yes','是'):tr('No','否');
const kahler=d=>d.kahler==null?tr('Varies with parameters','依参数而定'):yesno(d.kahler);
const category=d=>`<span class="kind ${d.type}"><i></i>${labels()[types.indexOf(d.type)]}</span>`;
const fits=(d,n)=>d.dim==='4'||d.dim==='2'? d.dim==n : d.dim.includes('2m')? n>=4&&n%2===0:n>=+d.dim.slice(-1);
function catalogue(){
 $('#main').innerHTML=`<div class="mast"><div><h1>${title}</h1><p>by <a href="${home}">Wen-Qi Li</a></p></div><canvas id="land" aria-hidden="true"></canvas></div>
 <section class="bar">
 <div id="types"></div>
 <div class="actions"><label class="search">${icon('search')}<input type="search" id="find" value="${esc(f.q)}" placeholder="${tr('Search solitons…','搜索孤立子…')}" aria-label="${tr('Search solitons','搜索孤立子')}"></label>
 ${button('filter',tr('Filters','筛选')+'<span id="fc"></span>','filter','aria-controls="filters" aria-expanded="'+filtersVisible+'"')}
 <div class="views">${['grid','list'].map(k=>button(k,'',k,`aria-pressed="${view===k}" aria-label="${k==='grid'?tr('Gallery','图示'):tr('List','列表')}"`)).join('')}</div></div>
 </section>
 <div id="filters" ${filtersVisible?'':'hidden'}>
 ${options('dim',tr('Real dimension','实维数'),Array.from({length:12},(_,i)=>[String(i+1),i+1]))}
 ${options('compact',tr('Compactness','紧致性'),[true,false].map(v=>[String(v),compact({compact:v})]))}
 ${options('kahler','Kähler',[true,false,null].map(v=>[String(v),kahler({kahler:v})]))}
 ${options('calc',tr('Interactive calculation','交互计算'),[['1',tr('Available','可计算')]])}
 <button data-op="reset">${tr('Reset all','全部重置')}</button></div>
 <div id="status" role="status"></div><div id="results"></div>
 <div id="tray"></div>`;
 Figures.banner($('#land'));
 $('#find').oninput=e=>{f.q=e.target.value;results();};
 document.querySelectorAll('[data-filter]').forEach(el=>el.onchange=()=>{f[el.dataset.filter]=el.value;results();});
 results();tray();
}
function pick(d,full=false){
 const active=chosen.includes(d.slug);
 return `<button class="pick${full?' btn':''}" data-op="pick" data-slug="${d.slug}" aria-pressed="${active}" aria-label="${compare()} · ${t(d.name)}"><span class="box">${icon('check')}</span><span>${active?tr('Selected','已选'):compare()}</span></button>`;
}
const code=d=>d.id.slice(0,2)+'–'+d.id.slice(2);
function card(d){
 return `<article class="${d.type}">
 <div class="plate"><canvas data-id="${d.id}" aria-hidden="true"></canvas></div>
 <div class="over"><span class="num">${code(d)}</span>${category(d)}</div>
 <div class="info"><h2><a href="#${d.slug}">${t(d.name)}${icon('arrow')}</a></h2>
 <div class="spec"><span>${math(d.spaceTex)}</span><span>${d.dim.match(/^\d$/)?'n = ':''}${d.dim}</span><span>${compact(d)}</span></div></div>
 ${pick(d)}</article>`;
}
function plates(){
 document.querySelectorAll('canvas[data-id]').forEach(cv=>{
  const d=data.find(e=>e.id===cv.dataset.id); Figures.draw(cv,d.id,d.type);
 });
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2010-\u2015\s·_-]/g,'');
function results(){
 const rows=data.filter(d=>(!f.dim||fits(d,+f.dim))&&(!f.kahler||String(d.kahler)===f.kahler)&&
   (!f.compact||String(d.compact)===f.compact)&&(!f.calc||Calculator.has(d.slug))&&
   f.q.trim().split(/\s+/).every(q=>norm([d.id,d.slug,...d.name,d.space,d.authors,d.keywords,d.symmetry,d.type,...d.summary].join(' ')).includes(norm(q))));
 $('#types').innerHTML=types.map((type,i)=>`<button class="kind ${type}" data-op="type" data-value="${type}" aria-pressed="${type===f.type}">${i?'<i></i>':''}${labels()[i]} <small>${rows.filter(d=>!i||type===d.type).length}</small></button>`).join('');
 const filtered=rows.filter(d=>f.type==='all'||f.type===d.type);
 $('#fc').textContent=filterCount()?' ('+filterCount()+')':'';
 $('#status').textContent=tr(filtered.length+' entries',filtered.length+' 个条目');
 $('#results').className=view;
 $('#results').innerHTML=filtered.length?filtered.map(card).join(''):`<div class="empty"><h2>${tr('No matching solitons','没有匹配的孤立子')}</h2>${button('reset',tr('Reset search and filters','清除搜索与筛选'))}</div>`;
 plates();
}
function tray(){
 if(!$('#tray'))return;
 $('#tray').hidden=!chosen.length;
 $('#tray').innerHTML=`<span>${tr('Selected','已选')} ${chosen.length} / 3</span>
 <button data-op="clear">${tr('Clear','清空')}</button><a href="#compare">${compare()} ${icon('arrow')}</a>`;
}
const back=()=>`<a class="back" href="#atlas">${icon('back')} ${catalog()}</a>`;
const eq=d=>({shrinking:'1/2',steady:'0',expanding:'−1/2'})[d.type];
const properties=()=>[
 [tr('Manifold','流形'),d=>math(d.spaceTex)],
 [tr('Real dimension','实维数'),d=>d.dim],
 [tr('Symmetry','对称群'),d=>d.symmetry],
 [tr('Compact','紧致'),d=>yesno(d.compact)],
 ['Kähler',kahler],['λ',eq]
];
function caption(d){
 switch(d.id) {
 case 'SH01':case 'EX01':return tr('Graph of the potential in dimension two','二维势函数图像');
 case 'SH03':case 'SH04':return tr('Affine potential above the moment polygon','矩多边形上的仿射势函数');
 case 'ST01':return tr('Surface of revolution of the cigar metric','雪茄度量的旋转曲面');
 default:return tr('Schematic illustration','几何示意图');
 }
}
function detail(d){
 const next=data[(data.indexOf(d)+1)%data.length];
 $('#main').innerHTML=`<div class="reader">
 <div class="breadcrumb">${back()}${pick(d,true)}</div>
 <section class="heading ${d.type}"><div><div class="key"><span class="num">${code(d)}</span>${category(d)}</div>
 <h1>${t(d.name)}</h1><p class="credit">${[d.authors==='Classical'?tr('Classical','经典例子'):d.authors,d.year].filter(s=>s!=='—').join(' · ')}</p>
 <p>${t(d.summary)}</p></div>
 <figure><canvas data-id="${d.id}" aria-hidden="true"></canvas><figcaption>${caption(d)}</figcaption></figure></section>
 <dl class="facts">${properties().map(([k,v])=>`<div><dt>${k}</dt><dd>${v(d)}</dd></div>`).join('')}</dl>
 <section class="text"><h2>${tr('Metric and potential','度量与势函数')}</h2>
 <p>${t(d.metric)}</p><div class="eq">${math(d.formula,true)}</div>
 <h2>${tr('Curvature','曲率')}</h2><p>${t(d.curvature)}</p></section>
 <div id="compute"></div>
 <section class="text"><h2>${tr('Stability and rigidity','稳定性与刚性')}</h2><p>${t(d.stability)}</p>
 <h2>${tr('References','参考文献')}</h2>
 <ol class="refs">${d.refs.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)} ${icon('open')}</a></li>`).join('')}</ol></section>
 <div class="breadcrumb"><a href="#notes">${methods()}</a><a href="#${next.slug}">${t(next.name)} ${icon('arrow')}</a></div></div>`;
 plates();
 if(Calculator.has(d.slug)) Calculator.mount($('#compute'),d,zh);
}
function comparison(){
 const rows=chosen.map(get);
 const fields=[
  [tr('Type','类型'),category],...properties(),
  [tr('Curvature','曲率'),d=>t(d.curvature)],
  [tr('Stability and rigidity','稳定性与刚性'),d=>t(d.stability)],
  [tr('Metric and potential','度量与势函数'),d=>t(d.metric)],
  [tr('Construction','构造'),d=>d.authors==='Classical'?tr('Classical','经典例子'):d.authors]
 ];
 if(rows.some(d=>['SH03','SH04'].includes(d.id))){
  const quantities=[['Rₘₐₓ','rMax'],['⟨R⟩f','meanR'],['ν','nu'],['Θ','density']];
  fields.splice(7,0,...quantities.map(([k,key])=>[k+' ≈',d=>['SH03','SH04'].includes(d.id)?Toric.compute(d.slug)[key].toFixed(8):'—']));
 }
 $('#main').innerHTML=`<div class="comparison">${back()}<h1>${compare()}</h1>
 <div class="comparebar">${rows.length<3?`<label><select id="add" aria-label="${tr('Add a soliton','添加孤立子')}"><option value="">＋ ${tr('Add a soliton','添加孤立子')}</option>${data.filter(d=>!chosen.includes(d.slug)).map(d=>`<option value="${d.slug}">${t(d.name)}</option>`).join('')}</select></label>`:''}
 ${rows.length?button('clear',tr('Clear','清空'),'close'):''}</div>
 ${!rows.length?`<div class="empty"><h2>${tr('Choose up to three solitons','最多可选择三个孤立子')}</h2><p>${tr('Start with the two compact toric surfaces to compare their curvature and entropy.','可先比较两种紧致环面簇上的收缩子的曲率与熵。')}</p>${button('pair','Koiso–Cao  &  Wang–Zhu','plus')}</div>`:
 `<div class="scroll" tabindex="0"><table><thead><tr><th></th>${rows.map(d=>`<th scope="col"><canvas data-id="${d.id}" aria-hidden="true"></canvas><a href="#${d.slug}">${t(d.name)}</a>
 <button data-op="pick" data-slug="${d.slug}" aria-label="${tr('Remove','移除')} ${t(d.name)}">${icon('close')}</button></th>`).join('')}</tr></thead>
 <tbody>${fields.map(([k,fn])=>`<tr><th scope="row">${k}</th>${rows.map(d=>`<td>${fn(d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="note">${tr('A dash indicates no value is listed here. For normalizations and hypotheses, see the individual entries and ','横线表示本表未提供该数值。归一化与定理假设见条目及')}<a href="#notes">${methods()}</a>.</p>`}</div>`;
 plates(); if($('#add'))$('#add').onchange=e=>toggle(e.target.value);
}
function notes(){
 $('#main').innerHTML=`<div class="reader prose">${back()}<h1>${methods()}</h1>
 <p>${tr('This first selection comprises twelve examples and families of complete gradient Ricci solitons. An entry may cover several dimensions or a continuous family. The catalogue is incomplete.','目前选录 12 个完备梯度 Ricci 孤立子的例子或例子族。一个条目可能涵盖多个维数或一个连续族，目录将继续补充。')}</p>
 <h2>${tr('Normalization','归一化')}</h2>
 <div class="eq">${math(String.raw`\operatorname{Ric}_g+\nabla^2_g f=\lambda g,\qquad R+\Delta_g f=n\lambda`,true)}</div>
 <p>${tr('The dimension n is real. We use λ = 1/2 for shrinkers, 0 for steady solitons, and −1/2 for expanders. Each steady entry specifies its own scale. The potential is defined up to an additive constant. R is scalar curvature, with R = 2K on a surface.','n 表示实维数。收缩型、稳态、膨胀型分别取 λ = 1/2、0、−1/2。稳态的尺度在各条目中给出。势函数允许相差加法常数。R 为标量曲率，在曲面上 R = 2K。')}</p>
 <p>${tr('Symmetry denotes a group preserving the example. The Kähler column refers to the indicated metric and dimension. For the round cylinders, the sphere factor must be two-dimensional and the Euclidean factor even-dimensional to give a Kähler product.','对称群列出保持该例子的一组对称变换。Kähler 一项针对给定度量与维数。圆柱的球面因子为二维且欧氏因子为偶数维时，乘积度量为 Kähler 度量。')}</p>
 <h2>${tr('Stability','稳定性')}</h2>
 <p>${tr('The sign of a weighted operator, the second variation of Perelman’s ν, rigidity and convergence under Ricci flow answer different questions. Each entry identifies the conclusion used. Consult the cited theorem for the gauge, decay at infinity and admissible perturbations.','加权算子的符号、Perelman ν 泛函的二阶变分、刚性、Ricci 流下的收敛性分别回答不同的问题。条目逐一注明结论类型，规范、无穷远衰减及扰动空间以所引定理为准。')}</p>
 <div class="eq">${math(String.raw`\Delta_f=\Delta-\nabla_{\nabla f},\qquad L_f h=\Delta_f h+2\operatorname{Rm}(h)`,true)}</div>
 <p>${tr('The drift Laplacian is symmetric for the measure exp(−f) dV. We use the curvature action with Rm(g) = Ric. A zero mode of this operator alone does not imply a family of solitons.','漂移 Laplace 算子关于测度 exp(−f) dV 对称。曲率作用取 Rm(g) = Ric 的符号约定。仅有线性化算子的零模不能推出孤立子族的存在。')}</p>
 <h2>${tr('Illustrations and numerical values','图示与数值')}</h2>
 <p>${tr('The Gaussian plates graph a two-dimensional potential. The Koiso–Cao and Wang–Zhu plates show the height of f, shifted vertically above their moment polygons. The cigar is drawn as a surface of revolution. Other plates illustrate the geometry schematically. The header is decorative.','高斯条目绘制二维势函数图像。Koiso–Cao 和 Wang–Zhu 条目将势函数图像竖直平移至矩多边形上方。雪茄图依据旋转曲面公式绘制。其余插图仅为示意，页首曲面仅作装饰。')}</p>
 <p>${tr('Calculations run locally. Displayed decimals are approximate, with no certified error bounds. The comparison table uses 400 Simpson panels per smooth segment for the two compact toric examples.','计算在本地完成。显示的小数是浮点近似，未给出严格误差界。两个紧致环面簇例子在比较表中的计算对每段光滑区间采用 400 个 Simpson 面板。')}</p>
 </div>`;
}
function changed(){
 pref('compare',chosen.join(',')); $('#count').textContent=chosen.length;
 if(lastPage==='compare')comparison();
 else {
  document.querySelectorAll('.pick').forEach(el=>{
   const state=chosen.includes(el.dataset.slug);
   el.setAttribute('aria-pressed',state);
   el.lastElementChild.textContent=state?tr('Selected','已选'):compare();
  });
  tray();
 }
}
function toggle(slug){
 if(!get(slug))return;
 if(chosen.includes(slug))chosen=chosen.filter(s=>s!==slug);
 else if(chosen.length<3)chosen.push(slug);
 else{
  clearTimeout(timer);
  $('#notice').textContent=tr('Select up to three solitons. Remove one to add another.','最多比较三个条目，请先取消一个选择。');
  timer=setTimeout(()=>$('#notice').textContent='',3200);
  return;
 }
 changed();
}
function route(keep=false){
 const slug=location.hash.slice(1), d=get(slug);
 const page=['compare','notes'].includes(slug)?slug:d?'entry':'atlas';
 if(lastPage==='atlas'&&!keep)lastScroll=window.scrollY;
 const scroll=keep?window.scrollY:page==='atlas'?lastScroll:0;
 lastPage=page;
 document.documentElement.lang=zh?'zh-Hans':'en';
 document.title=(d?t(d.name)+' · ':page==='compare'?compare()+' · ':page==='notes'?methods()+' · ':'')+title;
 nav(page==='entry'?'atlas':page);
 if(page==='entry')detail(d);else if(page==='compare')comparison();else if(page==='notes')notes();else catalogue();
 window.scrollTo(0,scroll);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-op]'); if(!b)return;
 const op=b.dataset.op;
 switch(op){
 case 'lang':zh=!zh;pref('lang',zh?'zh':'en');route(true);break;
 case 'type':f.type=b.dataset.value;results();break;
 case 'reset':f=empty();catalogue();break;
 case 'filter':filtersVisible=!filtersVisible;$('#filters').hidden=!filtersVisible;b.setAttribute('aria-expanded',filtersVisible);break;
 case 'grid':case 'list':
  view=op;pref('view',op);$('#results').className=op;
  document.querySelectorAll('.views button').forEach(a=>a.setAttribute('aria-pressed',a===b));
  break;
 case 'pick':toggle(b.dataset.slug);break;
 case 'clear':chosen=[];changed();break;
 case 'pair':chosen=['koiso-cao','wang-zhu'];changed();break;
 case 'json':{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify({title,author:'Wen-Qi Li',languages:['en','zh-Hans'],entries:data},null,2)],{type:'application/json'}));
  link.download='ricci-solitons.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);break;
 }
 }
});
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>route());
route();
})();
