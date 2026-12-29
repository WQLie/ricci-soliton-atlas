/* Static catalog. URL fragments work on GitHub Pages and on disk. */
(() => {
'use strict';
const $=s=>document.querySelector(s), data=window.ATLAS_DATA;
const home='https://wqlie.github.io/', repo='https://github.com/WQLie/ricci-soliton-atlas';
function pref(k,v){try{if(v!==undefined)localStorage.setItem('ars-'+k,v);return localStorage.getItem('ars-'+k);}catch{}}
let zh=pref('lang')==='zh', filtersVisible=false;
const tr=(a,b)=>zh?b:a, t=pair=>pair[+zh];
const types=['all','shrinking','steady','expanding'];
const labels=()=>[tr('All','全部'),tr('Shrinking','收缩型'),tr('Steady','稳态'),tr('Expanding','膨胀型')];
const title='Atlas of Ricci Solitons';
const get=slug=>data.find(d=>d.slug===slug);
const math=(s,b=false)=>katex.renderToString(s,{displayMode:b,throwOnError:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let chosen=(pref('compare')||'').split(',').filter(get).slice(0,3);
const empty=()=>({ric:'',end:'',mode:'',type:'all',q:'',dim:'',compact:'',kahler:'',calc:''});
let f=empty(), lastScroll=0, lastPage='', timer;

const icon=k=>({open:'',arrow:'',back:'',plus:'',close:'×',down:'',filter:''})[k]||'';
const catalog=()=>tr('Catalogue','目录'), compare=()=>tr('Compare','比较'), methods=()=>tr('Conventions','约定');
function nav(page){
 const items=[['atlas',catalog()],['compare',compare()+`<span id="count">${chosen.length?' ('+chosen.length+')':''}</span>`],['notes',methods()]];
 $('#nav').innerHTML=`<div class="mast"><h1><a href="#atlas">${title}</a></h1>
 <div>by <a href="${home}">Wen-Qi Li</a></div></div>
 <nav>${items.map(([id,s])=>`<a href="#${id==='compare'&&chosen.length?'compare/'+chosen.join(','):id}" ${page===id?'aria-current="page"':''}>${s}</a>`).join('')}
 <button data-op="lang" lang="${zh?'en':'zh-Hans'}">${tr('中文','English')}</button>
 <a href="${repo}" target="_blank" rel="noopener">GitHub</a></nav>`;
 $('#foot').innerHTML=`<button data-op="json">${tr('Download catalogue','下载目录')} (JSON)</button>`;
}
function button(op,name,ico,more=''){
 return `<button class="btn" data-op="${op}" ${more}>${ico?icon(ico):''}${name}</button>`;
}
function options(key,lab,pairs){
 return `<label>${lab}<select data-filter="${key}"><option value="">${tr('Any','不限')}</option>${pairs.map(([v,l])=>`<option value="${v}" ${f[key]===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
}
function filterCount(){return ['dim','kahler','compact','calc','ric','end','mode'].filter(k=>f[k]).length;}
const compact=d=>d.compact?tr('Compact','紧致'):tr('Noncompact','非紧');
const yesno=v=>v?tr('Yes','是'):tr('No','否');
const kahler=d=>d.kahler==null?tr('Varies with parameters','依参数而定'):yesno(d.kahler);
const category=d=>`<span class="kind ${d.type}"><i></i>${labels()[types.indexOf(d.type)]}</span>`;
const fits=(d,n)=>d.dim==='4'||d.dim==='2'? d.dim==n : d.dim.includes('2m')? n>=4&&n%2===0:n>=+d.dim.slice(-1);


const record=new Map(window.ATLAS_FACTS.map(r=>[r.id,r]));
const facts=d=>record.get(d.id);
const {values,mode}=window.ShrinkerValues;
const textMath=s=>s.split('$').map((v,i)=>i%2?math(v):esc(v)).join('');
const terms={
  scalar:['Scalar curvature','标量曲率'], ricci:['Ricci tensor','Ricci 张量'], sectional:['Sectional curvature','截面曲率'],
  infinity:['Asymptotic geometry','无穷远几何'], volume:['Volume growth','体积增长'], entropy:['Density and entropy','中心密度与熵'],
  spectrum:['Spectrum','谱'], stability:['Stability','稳定性'], rigidity:['Rigidity and uniqueness','刚性与唯一性'],use:['Application','研究应用']
};
const endLabels={flat:['Euclidean','欧氏空间'],cone:['Asymptotically conical','渐近锥'],cylinder:['Cylindrical without rescaling','不缩放的圆柱极限'],other:['Other asymptotics','其他渐近行为'],compact:['Compact','紧致']};
const ricLabels={positive:['Positive definite','正定'],nonnegative:['Semidefinite with kernel','非负且有核'],mixed:['Both signs at a point','同一点有正负特征值'],flat:['Identically zero','恒为零'],other:['Parameter dependent','依赖参数'],unlisted:['Global sign not recorded','未收录全局符号']};
const stabilityLabels={strict:['Strict linear stability','严格线性稳定'],linear:['Linear stability','线性稳定'],unstable:['Linear instability','线性不稳定'],dynamic:['Dynamical convergence','动力学收敛'],partial:['Individual modes','部分模态']};
function tags(d){
 // A single metric can satisfy several conclusions for different perturbations.
 const a=new Set([facts(d).mode]);
 if(['ST02','EX02'].includes(d.id))a.add('strict');
 if(a.has('strict'))a.add('linear');
 if(['ST01','ST03','EX03'].includes(d.id))a.add('dynamic');
 return [...a];
}
const choices=obj=>Object.entries(obj).map(([k,p])=>[k,t(p)]);
const volumeRatio={SH01:'1',SH02:'0',SH05:'1/2',SH06:'0',ST01:'0',ST02:'0',ST03:'0',EX01:'1',EX02:'c^{n-1}',EX03:'p^m/k'};
const titleFor=(d,key)=>key==='volume'&&d.compact?tr('Total volume','总体积'):t(terms[key]);
const chi={label:'Cao, Hamilton & Ilmanen · Gaussian densities and stability for some Ricci solitons · §§3–4',url:'https://arxiv.org/pdf/math/0404165#page=13'};
const noTable={label:'Naff & Ozuch · Linear stability and instability of Kähler Ricci solitons · Table 1 and Remark 16(v)',url:'https://arxiv.org/pdf/2511.15885#page=11'};
function prepareFacts(){
 for(const d of data){
  const r=facts(d);
  if(['SH03','SH04','SH05','SH06'].includes(d.id)){
   const eig=[
    String.raw`The centered potential $u=f-\langle f\rangle_f$ is a nonzero function eigenmode, $-\Delta_f u=u$. This follows from $R+\Delta f=2$ and $R+|\nabla f|^2=f+\mathrm{const}$.`,
    String.raw`将势函数中心化得 $u=f-\langle f\rangle_f$。由 $R+\Delta f=2$ 与 $R+|\nabla f|^2=f+\mathrm{const}$，可知它是满足 $-\Delta_f u=u$ 的非零函数特征模态。`
   ];
   const prev=r.fields.spectrum;
   r.fields.spectrum=[eig[0]+(prev?' '+prev[0]:''),eig[1]+(prev?prev[1]:''),prev?prev[2]:[]];
  }
  if(['SH01','SH02','SH05','SH06'].includes(d.id)){
    const n=r.sources.push(d.id==='SH06'?noTable:chi);
    if(d.id==='SH01')r.fields.entropy=[
      String.raw`$F=|x|^2/4$. Integrating the normalized Gaussian gives $\Theta=1$ and $\nu=0$ in every dimension.`,
      String.raw`取 $F=|x|^2/4$。由高斯积分，各维数均有 $\Theta=1$、$\nu=0$。`,[n]];
    else if(d.id==='SH02')r.fields.entropy=[
      String.raw`With $F=|z|^2/4+k/2$, only the spherical factor contributes to $\Theta$. For $k=2$ this gives $2/e$ and for $k=3$ it gives $2\sqrt{\pi/e^3}$.`,
      String.raw`取 $F=|z|^2/4+k/2$，欧氏因子对密度的贡献为 $1$。$k=2$ 时 $\Theta=2/e$，$k=3$ 时 $\Theta=2\sqrt{\pi/e^3}$。`,[n]];
    else r.fields.entropy[2].push(n);
  }
 }
}
prepareFacts();
function sources(d){
 const r=facts(d),s=[...r.sources];
 for(const ref of d.refs){
   const key=url=>url.replace('/pdf/','/abs/').split('#')[0];
   if(!s.some(x=>key(x.url)===key(ref.url)))s.push(ref);
 }
 return s;
}
function refLink(d,i){
 const src=facts(d).sources[i-1];
 return `<a target="_blank" rel="noopener" title="${esc(src.label)}" aria-label="${esc(src.label)}" href="${esc(src.url)}">[${i}]</a>`;
}
function statement(d,key,inline=false){
 const field=facts(d).fields[key];
 if(!field)return '—';
 const cite=field[2].map(n=>refLink(d,n)).join(' ');
 return textMath(t(field))+(cite?` <span class="citations">${cite}</span>`:'');
}
function geometry(d,keys){
 return `<dl class="research">${keys.filter(key=>facts(d).fields[key]).map(key=>`<div id="field-${key}"><dt><a href="#${d.slug}/${key}" title="${tr('Link to this property','此性质的链接')}">${titleFor(d,key)}</a></dt><dd>${statement(d,key)}</dd></div>`).join('')}</dl>`;
}
const related={
 SH01:['gaussian-expander','round-cylinder'], SH02:['gaussian-shrinker','bryant'],SH03:['wang-zhu'], SH04:['koiso-cao'],
 SH05:['bccd'],SH06:['fik'],ST01:['bryant'],ST02:['hamilton-cigar','cao-steady'],ST03:['bryant'],
 EX01:['gaussian-shrinker'], EX02:['bryant'],EX03:['fik']
};
function also(d){
 return `<p class="also">${tr('Compare with','对比')} &nbsp;${related[d.id].map(slug=>`<a href="#compare/${d.slug},${slug}">${t(get(slug).name)}</a>`).join(' &nbsp; · &nbsp; ')}</p>`;
}
function spectralTool(d){
 if(!['SH01','SH02','EX01'].includes(d.id))return '';
 const cyl=d.id==='SH02', exp=d.id==='EX01';
 const input=(key,low,high,v)=>`<label><i>${key}</i> <select data-param="${key}">${Array.from({length:high-low+1},(_,j)=>`<option ${v===j+low?'selected':''}>${j+low}</option>`).join('')}</select></label>`;
 return `<details class="proof"><summary>${tr('Compute a function eigenvalue','计算函数特征值')} ${math('-\\Delta_f')}</summary>
 <p>${tr('Choose the real dimension n and Hermite degree j.','选择实维数 n 与 Hermite 次数 j。')}${cyl?tr(' The spherical harmonic degree is ℓ. The sphere dimension k is linked to the curvature control.','球谐函数的次数为 ℓ。球面维数 k 与曲率计算的参数联动。'):''}</p>
 <div id="coeffs">${input('n',cyl?3:1,24,4)}${cyl?input('ℓ',0,10,0):''}${input('j',0,10,1)}</div>
 <p id="mode-result" aria-live="polite"></p></details>`;
}
function connectNumbers(d){
 const tools=$('#coeffs'), sphere=d.id==='SH02'?$('#compute input[type=range]'):null;
 if(!tools)return;
 function update(){
  const k=sphere?+sphere.value:0;
  const n=tools.querySelector('[data-param=n]');
  for(const opt of n.options)opt.disabled=+opt.value<=k;
  if(+n.value<=k)n.value=String(k+1);
  const ell=k?+tools.querySelector('[data-param="ℓ"]').value:0,j=+tools.querySelector('[data-param=j]').value;
  const result=mode(+n.value,k,ell,j);
  const eigen=result.eigenvalue+(d.id==='EX01'?Number(n.value)/2:0);
  $('#mode-result').innerHTML=(k?'k = '+k+' &nbsp; · &nbsp; ':'')+tr('Eigenvalue','特征值')+' = '+Number(eigen.toFixed(9))+' &nbsp; · &nbsp; '+(k?tr('Dimension of this (ℓ, j) block','该 (ℓ, j) 子空间维数'):tr('Multiplicity','重数'))+' = '+result.dimension;
  if(k){
    const v=values(d.id,k);
    $('#density-live').textContent='k = '+k+'     Θ ≈ '+v.density.toFixed(8)+'     ν ≈ '+v.nu.toFixed(8);
  }
 }
 tools.addEventListener('change',update);
 if(sphere)sphere.addEventListener('input',update);
 update();
}
function weightedAverage(d) {
 const row=values(d.id);
 if(!row||!['SH03','SH04','SH05','SH06'].includes(d.id))return '';
 const eq={
 SH03:String.raw`Z(c)=\int_{-1}^1(2+s)e^{-cs}\,ds`,
 SH04:String.raw`Z(c)=\int_{-2}^1(2-|s|)e^{-cs}\,ds`,
 SH05:String.raw`Z(q)=\int_1^\infty t e^{-qt}\,dt=\frac{1+q}{q^2}e^{-q},\quad q=\sqrt{2}`,
 SH06:String.raw`Z(a)=\frac{e^{2a}(1-e^{-a})}{a^2}`
 }[d.id];
 const param=d.id==='SH05'?'q':d.id==='SH06'?'a':'c';
 const exact=d.id==='SH05'?String.raw`=\frac{q^2}{(1+q)^2}`:d.id==='SH06'?String.raw`=\frac{a^2 e^a}{(e^a-1)^2}`:'';
 return `<details class="proof" id="field-mean"><summary>${tr('Weighted mean scalar curvature','加权平均标量曲率')} &nbsp; ${math(String.raw`\langle R\rangle_f \approx ${row.meanR.toFixed(8)}`)}</summary>
 <p>${tr('Write the potential as a parameter times a fixed function, up to a constant. The weighted volume integral, dropping constant factors, is','把势函数写成一个参数乘以固定函数，再加上常数。去掉常数因子后，相应的加权体积积分为')}</p>
 <div class="eq">${math(eq,true)}</div>
 <p>${tr('Twice differentiating the logarithm of this integral gives the variance of the fixed function. Integration by parts for the potential eigenfunction then gives','对积分的对数求两次导数得到该固定函数的方差。再对势函数的特征方程分部积分得到')}</p>
 <div class="eq">${math(String.raw`\langle R\rangle_f=2-${param}^2(\log Z)''(${param})${exact}`,true)}</div>
 <a href="#notes/mean">${tr('Derivation','推导')}</a></details>`;
}
function densityNote(d){
 if(d.type!=='shrinking')return '';
 const v=values(d.id),fmt=x=>x.toFixed(8);
 const snippets={
 SH01:String.raw`\Theta=(4\pi)^{-n/2}\int_{\mathbb R^n} e^{-|x|^2/4}\,dx=1`,
 SH02:String.raw`\Theta=|S^k(1)|\left(\frac{k-1}{2\pi e}\right)^{k/2}`,
 SH03:String.raw`\Theta=e^{-2}\int_{-1}^1(2+s)e^{-cs}\,ds`,
 SH04:String.raw`\Theta=e^{-2}\int_{-2}^1(2-|s|)e^{-cs}\,ds`,
 SH05:String.raw`\Theta=e^{2\sqrt2-2}\int_1^\infty t\,e^{-\sqrt2t}\,dt,\quad t=r^2`,
 SH06:String.raw`\Theta=\min_{a>0} e^{-2}\frac{e^{2a}(1-e^{-a})}{a^2}`};
 const note={
 SH02:tr('The Gaussian factor integrates to one. The sphere has radius √(2(k−1)).','欧氏因子的归一化高斯积分为 1，球面半径为 √(2(k−1))。'),
 SH05:tr('The volume of the unit three-sphere is 2π². Integrating over the orbits gives 32π² r³ dr.','单位三维球面体积为 2π²。对轨道积分，体积元化为 32π² r³ dr。'),
 SH06:tr('For fixed x in [−1, 1], integrate in y from max(−1, −1−x) to infinity, then integrate in x. The minimizer is the positive root of 2 exp(a)(1−a) = 2−a.','固定区间 [−1, 1] 内的 x，先对 y 从 max(−1, −1−x) 积到无穷远，再对 x 积分。极小点是 2 exp(a)(1−a) = 2−a 的正根。')
 }[d.id]||'';
 return `<details class="proof"><summary>${tr('Density calculation','密度计算')}</summary><p>${note}</p><div class="eq">${math(snippets[d.id],true)}</div><p id="density-live">${v?'Θ ≈ '+fmt(v.density)+'     ν ≈ '+fmt(v.nu):''}</p></details>`;
}

function catalogue(){
 $('#main').innerHTML=`<div class="bar">
 <label class="search"><input type="search" id="find" value="${esc(f.q)}" placeholder="${tr('Name, property or author','名称、性质或作者')}" aria-label="${tr('Search','搜索')}"></label>
 <select id="types" aria-label="${tr('Type','类型')}">${types.map((type,i)=>`<option value="${type}" ${type===f.type?'selected':''}>${i?labels()[i]:tr('All types','所有类型')}</option>`).join('')}</select>
 ${button('filter',tr('Filters','筛选')+'<span id="fc"></span>','','aria-controls="filters" aria-expanded="'+filtersVisible+'"')}
 <span id="status" role="status"></span></div>
 <div id="filters" ${filtersVisible?'':'hidden'}>
 ${options('dim',tr('Real dimension','实维数'),Array.from({length:12},(_,i)=>[String(i+1),i+1]))}
 ${options('compact',tr('Compactness','紧致性'),[true,false].map(v=>[String(v),compact({compact:v})]))}
 ${options('kahler','Kähler',[true,false,null].map(v=>[String(v),kahler({kahler:v})]))}
 ${options('ric',tr('Ricci curvature','Ricci 曲率'),choices(ricLabels))}
 ${options('end',tr('Geometry at infinity','无穷远几何'),choices(endLabels))}
 ${options('mode',tr('Stability result','稳定性结论'),choices(stabilityLabels))}
 ${options('calc',tr('Interactive calculation','交互计算'),[['1',tr('Available','可计算')]])}
 <button data-op="reset">${tr('Reset all','全部重置')}</button></div>
 <div id="results"></div>
 <div id="tray"></div>`;
 $('#types').onchange=e=>{f.type=e.target.value;results();};
 $('#find').oninput=e=>{f.q=e.target.value;results();};
 document.querySelectorAll('[data-filter]').forEach(el=>el.onchange=()=>{f[el.dataset.filter]=el.value;results();});
 results();tray();
}
function pick(d,full=false){
 const active=chosen.includes(d.slug);
 return `<label class="pick"><input type="checkbox" data-op="pick" data-slug="${d.slug}" ${active?'checked':''} aria-label="${compare()} · ${t(d.name)}">${full?'<span>'+compare()+'</span>':''}</label>`;
}
function section(group,rows) {
 const names=zh?['收缩型','稳态','膨胀型']:['Shrinking Ricci solitons','Steady Ricci solitons','Expanding Ricci solitons'];
 const set=rows.filter(d=>d.type===group);
 if(!set.length)return '';
 return `<section class="group">
 <div class="row head"><h2>${names[types.indexOf(group)-1]}</h2><span>${tr('Manifold','流形')}</span><span>${tr('Dimension','实维数')}</span><span>${tr('Compact','紧致')}</span><span>${compare()}</span></div>
 <ol>${set.map(d=>`<li class="row item"><a href="#${d.slug}">${t(d.name)}</a><span class="space">${math(d.spaceTex)}</span><span class="dim">${math(d.dim.replace('≥',String.raw`\geq `))}</span><span class="compact"><span>${yesno(d.compact)}</span><span>${compact(d)}</span></span>${pick(d)}</li>`).join('')}</ol>
 </section>`;
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2010-\u2015\s·_-]/g,'');
function results(){
 const rows=data.filter(d=>(!f.dim||fits(d,+f.dim))&&(!f.kahler||String(d.kahler)===f.kahler)&&
   (!f.compact||String(d.compact)===f.compact)&&(!f.calc||Calculator.has(d.slug)||['EX01','SH01'].includes(d.id))&&
   (!f.ric||facts(d).ric===f.ric)&&(!f.end||facts(d).end===f.end)&&(!f.mode||tags(d).includes(f.mode))&&
   f.q.trim().split(/\s+/).every(q=>norm([d.id,d.slug,...d.name,d.space,d.authors,d.keywords,d.symmetry,d.type,...d.summary,...Object.values(facts(d).fields).flat(),...facts(d).sources.map(s=>s.label),...Object.keys(facts(d).fields).flatMap(k=>terms[k]||[]),...ricLabels[facts(d).ric],...tags(d).flatMap(k=>stabilityLabels[k])].join(' ')).includes(norm(q))));
 const filtered=rows.filter(d=>f.type==='all'||f.type===d.type);
 if(f.q.trim()){
   const priority=d=>Number(!norm([d.slug,...d.name].join(' ')).includes(norm(f.q)));
   filtered.sort((a,b)=>priority(a)-priority(b));
 }
 $('#fc').textContent=filterCount()?' ('+filterCount()+')':'';
 $('#status').textContent=tr(filtered.length+' entries',filtered.length+' 个条目');
 $('#results').innerHTML=filtered.length?types.slice(1).map(type=>section(type,filtered)).join(''):`<div class="empty"><h2>${tr('No matching solitons','没有匹配的孤立子')}</h2>${button('reset',tr('Reset search and filters','清除搜索与筛选'))}</div>`;
}
function tray(){
 if(!$('#tray'))return;
 $('#tray').hidden=!chosen.length;
 $('#tray').innerHTML=`<span>${tr('Selected','已选')} ${chosen.length} / 3</span>
 <button data-op="clear">${tr('Clear','清空')}</button><a href="#compare/${chosen.join(',')}">${compare()} </a>`;
}
const back=()=>`<a class="back" href="#atlas"> ${catalog()}</a>`;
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
 <section class="heading ${d.type}"><div><div class="key">${category(d)}</div>
 <h1>${t(d.name)}</h1><p class="credit">${[d.authors==='Classical'?tr('Classical','经典例子'):d.authors,d.year].filter(s=>s!=='—').join(' · ')}</p>
 <p>${t(d.summary)}</p></div>
 <figure><canvas id="drawing" aria-hidden="true"></canvas><figcaption>${caption(d)}</figcaption></figure></section>
 <dl class="facts">${properties().map(([k,v])=>`<div><dt>${k}</dt><dd>${v(d)}</dd></div>`).join('')}</dl>
 <section class="text">
 <p class="contents">${[['metric',tr('Metric','度量')],['scalar',tr('Curvature','曲率')],['volume',tr('Volume','体积')],['stability',tr('Stability','稳定性')],['sources',tr('References','文献')]].map(([id,lab])=>`<a href="#${d.slug}/${id}">${lab}</a>`).join(' &nbsp; · &nbsp; ')}</p>
 <h2 id="field-metric">${tr('Metric and potential','度量与势函数')}</h2>
 <p>${t(d.metric)}</p><div class="eq">${math(d.formula,true)}</div>
 <h2>${tr('Curvature','曲率')}</h2>
 ${geometry(d,['scalar','ricci','sectional'])}
 <h2>${d.compact?tr('Volume and entropy','体积与熵'):tr('Geometry at infinity and volume','无穷远几何与体积')}</h2>
 ${geometry(d,['infinity','volume','entropy'])}
 ${densityNote(d)}
 ${weightedAverage(d)}
 <div id="compute"></div>
 <h2>${tr('Spectrum, stability and rigidity','谱、稳定性与刚性')}</h2>
 ${geometry(d,['spectrum'])}
 ${spectralTool(d)}
 ${geometry(d,['stability','rigidity','use'])}
 ${also(d)}
 <h2 id="field-sources">${tr('References','参考文献')}</h2>
 <ol class="refs">${sources(d).map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></li>`).join('')}</ol></section>
 <div class="breadcrumb"><a href="#notes">${methods()}</a><a href="#${next.slug}">${t(next.name)} </a></div></div>`;
 
 Figures.draw($('#drawing'),d.id,d.type);
 if(Calculator.has(d.slug)) Calculator.mount($('#compute'),d,zh);
 connectNumbers(d);
}

function comparison(){
 const rows=chosen.map(get);
 const k=3;
 const metrics=[
  [tr('Type','类型'),category],...properties(),
  ['AVR',d=>volumeRatio[d.id]?math(volumeRatio[d.id]):'—']
 ];
 if(rows.some(d=>d.type==='shrinking')){
   for(const [name,key] of [['\\Theta','density'],['\\nu','nu'],['R_{\\max}','rMax'],['\\langle R\\rangle_f','meanR']]){
    if(!rows.some(d=>values(d.id,k)?.[key]!=null))continue;
    metrics.push([math(name),d=>{
      const value=values(d.id,k)?.[key];
      if(value==null)return '—';
      const target=['density','nu'].includes(key)?'entropy':key==='meanR'&&['SH03','SH04','SH05','SH06'].includes(d.id)?'mean':'scalar';
      return `<a href="#${d.slug}/${target}">${Number.isInteger(value)?value:'≈ '+value.toFixed(8)}</a>`;
    }]);
   }
 }
 const topics={
  all:[tr('All properties','全部性质'),['scalar','ricci','sectional','infinity','volume','entropy','spectrum','stability','rigidity','use']],
  curvature:[tr('Curvature','曲率'),['scalar','ricci','sectional']],
  asymptotics:[tr('Geometry at infinity','无穷远几何'),['infinity','volume','entropy']],
  stability:[tr('Spectrum and stability','谱与稳定性'),['spectrum','stability','rigidity','use']]
 };
 const current=Object.hasOwn(topics,compareTopic)?compareTopic:'all';
 const keys=topics[current][1].filter(key=>rows.some(d=>facts(d).fields[key]));
 const head=current==='all'?metrics:current==='asymptotics'?metrics.filter((_,i)=>i===2||i===6||i===7||i===8||i===9):current==='curvature'?metrics.filter((_,i)=>i===2||i===6||i===10||i===11):metrics.filter((_,i)=>i===0||i===2||i===6);
 const fields=[...head,...keys.map(key=>[key==='volume'?tr('Volume','体积'):t(terms[key]),d=>statement(d,key,true)])];
 const preset=(ids,label)=>`<a href="#compare/${ids}">${label}</a>`;
 $('#main').innerHTML=`<div class="comparison">${back()}<h1>${compare()}</h1>
 <div class="comparebar">${rows.length<3?`<label><select id="add" aria-label="${tr('Add a soliton','添加孤立子')}"><option value="">＋ ${tr('Add a soliton','添加孤立子')}</option>${data.filter(d=>!chosen.includes(d.slug)).map(d=>`<option value="${d.slug}">${t(d.name)}</option>`).join('')}</select></label>`:''}
 ${rows.length?`<select id="topic" aria-label="${tr('Property','性质')}">${Object.entries(topics).map(([v,[label]])=>`<option value="${v}" ${current===v?'selected':''}>${label}</option>`).join('')}</select>${button('clear',tr('Clear','清空'))}`:''}</div>
 ${!rows.length?`<section class="examples"><h2>${tr('Choose up to three solitons','最多可选择三个孤立子')}</h2>
 <ul>
 <li>${preset('fik,bccd','FIK &amp; BCCD')} &nbsp; ${tr('How do two noncompact Kähler surfaces differ at infinity?','两个非紧 Kähler 曲面在无穷远处有什么区别？')}</li>
 <li>${preset('koiso-cao,wang-zhu','Koiso–Cao &amp; Wang–Zhu')} &nbsp; ${tr('Which curvature averages and entropy values can be computed from the polygon?','从矩多边形能算出哪些曲率平均值和熵？')}</li>
 <li>${preset('hamilton-cigar,bryant,cao-steady','Hamilton, Bryant &amp; Cao')} &nbsp; ${tr('How does volume grow in the three steady models?','三种稳态模型的体积增长有何不同？')}</li>
 <li>${preset('gaussian-shrinker,gaussian-expander',tr('The two Gaussian solitons','两种高斯孤立子'))} &nbsp; ${tr('How does changing the sign of the potential affect the spectrum?','势函数变号后谱如何改变？')}</li>
 </ul></section>`:`
 <p class="note">${tr('A dash means not listed or not applicable. References are numbered separately for each column.','横线表示本表未列出或该项不适用。每一列的文献独立编号。')} ${rows.some(d=>d.id==='SH02')?tr('Cylinder density and curvature values use k = 3.','圆柱的密度与曲率数值采用 k = 3。'):''} <a href="#notes">${methods()}</a></p>
 <div class="scroll" tabindex="0"><table><thead><tr><th></th>${rows.map(d=>`<th scope="col"><a href="#${d.slug}">${t(d.name)}</a>
 <button data-op="pick" data-slug="${d.slug}" aria-label="${tr('Remove','移除')} ${t(d.name)}">×</button></th>`).join('')}</tr></thead>
 <tbody>${fields.map(([key,fn])=>`<tr><th scope="row">${key}</th>${rows.map(d=>`<td>${fn(d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}</div>`;
 if($('#add'))$('#add').onchange=e=>toggle(e.target.value);
 if($('#topic'))$('#topic').onchange=e=>{compareTopic=e.target.value;updateCompareAddress();comparison()};
}
let compareTopic='all';
function updateCompareAddress(){
 const suffix=chosen.length?'/'+chosen.join(',')+(compareTopic==='all'?'':'/'+compareTopic):'';
 history.replaceState(null,'','#compare'+suffix);
}
function notes(){
 $('#main').innerHTML=`<div class="reader prose">${back()}<h1>${methods()}</h1>
 <p>${tr('This first selection comprises twelve examples and families of complete gradient Ricci solitons. An entry may cover several dimensions or a continuous family. The catalogue is incomplete.','目前选录 12 个完备梯度 Ricci 孤立子的例子或例子族。一个条目可能涵盖多个维数或一个连续族，目录将继续补充。')}</p>
 <h2>${tr('Normalization','归一化')}</h2>
 <div class="eq">${math(String.raw`\operatorname{Ric}_g+\nabla^2_g f=\lambda g,\qquad R+\Delta_g f=n\lambda`,true)}</div>
 <p>${tr('The dimension n is real. We use λ = 1/2 for shrinkers, 0 for steady solitons, and −1/2 for expanders. Each steady entry specifies its own scale. The potential is defined up to an additive constant. R is scalar curvature, with R = 2K on a surface.','n 表示实维数。收缩型、稳态、膨胀型分别取 λ = 1/2、0、−1/2。稳态的尺度在各条目中给出。势函数允许相差加法常数。R 为标量曲率，在曲面上 R = 2K。')}</p>
 <p>${tr('Symmetry denotes a group preserving the example. The Kähler column refers to the indicated metric and dimension. For the round cylinders, the sphere factor must be two-dimensional and the Euclidean factor even-dimensional to give a Kähler product.','对称群列出保持该例子的一组对称变换。Kähler 一项针对给定度量与维数。圆柱的球面因子为二维且欧氏因子为偶数维时，乘积度量为 Kähler 度量。')}</p>
 <h2>${tr('Volume and density','体积与密度')}</h2>
 <p>${tr('Write V(r) for the volume of a geodesic ball and ωₙ for the volume of the Euclidean unit ball. On a noncompact model we record the asymptotic volume ratio when the limit exists.','V(r) 表示测地球体积，ωₙ 表示欧氏单位球的体积。对非紧例子，在极限存在时列出渐近体积比。')}</p>
 <div class="eq">${math(String.raw`\mathrm{AVR}=\lim_{r\to\infty}\frac{V(r)}{\omega_n r^n}.`,true)}</div>
 <p>${tr('On a shrinker we fix the additive constant in the potential for the central density by taking F = R + |∇f|². This differs from the displayed f by a constant. The normalized weighted mean is unchanged by that shift. In the FIK metric formula, F instead denotes the radial metric coefficient.','计算收缩子的中心密度时，取 F = R + |∇f|² 固定势函数的加法常数。F 与条目中的 f 只相差常数，归一化加权平均值不受这一平移影响。FIK 度量公式中的 F 另指径向度量系数。')}</p>
 <div class="eq">${math(String.raw`\Theta=(4\pi)^{-n/2}\int_M e^{-F}\,dV_g,\qquad \nu=\log\Theta,\qquad\langle R\rangle_f=\frac{\int_M R e^{-f}\,dV_g}{\int_M e^{-f}\,dV_g}.`,true)}</div>
 <p>${tr('The density and volume ratio measure different features. On the four-dimensional FIK shrinker the former is about 0.672 and the latter is 1/2.','中心密度和渐近体积比度量不同的性质。四维 FIK 收缩子的前者约为 0.672，后者等于 1/2。')} <a href="#compare/fik,bccd/asymptotics">${tr('Compare FIK and BCCD','对比 FIK 和 BCCD')}</a></p>
 <h2 id="field-mean">${tr('Weighted mean scalar curvature','加权平均标量曲率')}</h2>
 <p>${tr('On a shrinker the trace equation and the normalized potential give the first identity below. Its integral gives the second.','对收缩子，取迹方程和归一化势函数给出以下第一式，加权积分后得到第二式。')}</p>
 <div class="eq">${math(String.raw`-\Delta_f F=F-\frac n2,\qquad\langle F\rangle_f=\frac n2.`,true)}</div>
 <p>${tr('Multiply by the centered potential and integrate by parts. On the noncompact examples here the Gaussian decay controls the boundary terms.','乘以中心化的势函数并分部积分。这里的非紧收缩子具有高斯衰减，边界项趋于零。')}</p>
 <div class="eq">${math(String.raw`\operatorname{Var}_f(f)=\langle|\nabla f|^2\rangle_f=\frac n2-\langle R\rangle_f.`,true)}</div>
 <p>${tr('In the four Kähler surface calculations, the metric and the integration variable stay fixed as the coefficient varies. The derivatives give moments at the soliton coefficient.','下述四个 Kähler 曲面的计算中，改变势函数系数时固定度量和积分变量，再将导数取在孤立子所对应的系数上。')} <a href="#compare/fik,bccd/curvature">FIK / BCCD</a> · <a href="#compare/koiso-cao,wang-zhu/curvature">Koiso–Cao / Wang–Zhu</a></p>
 <h2>${tr('Stability','稳定性')}</h2>
 <p>${tr('The sign of a weighted operator, the second variation of Perelman’s ν, rigidity and convergence under Ricci flow answer different questions. Each entry identifies the conclusion used. Consult the cited theorem for the gauge, decay at infinity and admissible perturbations.','加权算子的符号、Perelman ν 泛函的二阶变分、刚性、Ricci 流下的收敛性分别回答不同的问题。条目逐一注明结论类型，规范、无穷远衰减及扰动空间以所引定理为准。')}</p>
 <div class="eq">${math(String.raw`\Delta_f=\Delta-\nabla_{\nabla f},\qquad L_f h=\Delta_f h+2\operatorname{Rm}(h)`,true)}</div>
 <p>${tr('The drift Laplacian is symmetric for the measure exp(−f) dV. We use the curvature action with Rm(g) = Ric. A zero mode of this operator alone does not imply a family of solitons.','漂移 Laplace 算子关于测度 exp(−f) dV 对称。曲率作用取 Rm(g) = Ric 的符号约定。仅有线性化算子的零模不能推出孤立子族的存在。')}</p>
 <p>${tr('Function eigenvalues refer to −Δf unless explicitly labeled otherwise. The tensor operator Lf can have additional modes from scaling or Lie derivatives. A strict stability statement must specify the space of variations.','函数谱默认针对负漂移 Laplace 算子。张量算子的谱还可能含有尺度方向与 Lie 导数产生的模态。严格稳定性应结合各条记录的扰动空间理解。')}</p>
 <h2>${tr('How to read the entries','如何阅读条目')}</h2>
 <p>${tr('Numbered links lead to the source of the result or the formula used in its computation. Rows without a reference give consequences of the displayed metric. A global sign left unlisted is not a claim that the problem is open. A family may have several stability results under different hypotheses.','编号链接指向结论的出处或用于推导的原始公式。未列编号的性质由所示度量直接计算得出。“未收录全局符号”仅描述本图谱的收录情况。同一个例子在不同扰动假设下可以有多种稳定性结论。')}</p>
 <h2>${tr('Numerical values','数值计算')}</h2>
 <p>${tr('Calculations run locally. Displayed decimals are approximate, with no certified error bounds. The comparison table uses 400 Simpson panels per smooth segment for the two compact toric examples.','计算在本地完成。显示的小数是浮点近似，未给出严格误差界。两个紧致环面簇例子在比较表中的计算对每段光滑区间采用 400 个 Simpson 面板。')}</p>
 </div>`;
}
function changed(){
 pref('compare',chosen.join(',')); $('#count').parentElement.href=chosen.length?'#compare/'+chosen.join(','):'#compare'; $('#count').textContent=chosen.length?' ('+chosen.length+')':'';
 if(lastPage==='compare'){updateCompareAddress();comparison();}
 else {
  document.querySelectorAll('.pick input').forEach(el=>{el.checked=chosen.includes(el.dataset.slug);});
  tray();
 }
}
function toggle(slug){
 if(!get(slug))return;
 if(chosen.includes(slug))chosen=chosen.filter(s=>s!==slug);
 else if(chosen.length<3)chosen.push(slug);
 else{
  changed();clearTimeout(timer);
  $('#notice').textContent=tr('Select up to three solitons. Remove one to add another.','最多比较三个条目，请先取消一个选择。');
  timer=setTimeout(()=>$('#notice').textContent='',3200);
  return;
 }
 changed();
}
function route(keep=false){
 const [slug,target,topic]=location.hash.slice(1).split('/'), d=get(slug);
 if(slug==='compare'&&!keep){
  compareTopic=topic||'all';
  if(target){chosen=[...new Set(target.split(',').filter(get))].slice(0,3);pref('compare',chosen.join(','));}
 }
 const page=['compare','notes'].includes(slug)?slug:d?'entry':'atlas';
 if(lastPage==='atlas'&&!keep)lastScroll=window.scrollY;
 const scroll=keep?window.scrollY:page==='atlas'?lastScroll:0;
 lastPage=page;
 document.documentElement.lang=zh?'zh-Hans':'en';
 document.title=(d?t(d.name)+' · ':page==='compare'?compare()+' · ':page==='notes'?methods()+' · ':'')+title;
 nav(page==='entry'?'atlas':page);
 if(page==='entry')detail(d);else if(page==='compare')comparison();else if(page==='notes')notes();else catalogue();
 window.scrollTo(0,scroll);
 if((d||page==='notes')&&target){
  const section=document.getElementById('field-'+target);
  if(section?.tagName==='DETAILS')section.open=true;
  section?.scrollIntoView({block:'start'});
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-op]'); if(!b)return;
 const op=b.dataset.op;
 switch(op){
 case 'lang':zh=!zh;pref('lang',zh?'zh':'en');route(true);break;
 case 'type':f.type=b.dataset.value;results();break;
 case 'reset':f=empty();catalogue();break;
 case 'filter':filtersVisible=!filtersVisible;$('#filters').hidden=!filtersVisible;b.setAttribute('aria-expanded',filtersVisible);break;
 case 'pick':toggle(b.dataset.slug);break;
 case 'clear':chosen=[];changed();break;
 
 case 'json':{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify({title,author:'Wen-Qi Li',languages:['en','zh-Hans'],normalization:{shrinking:0.5,steady:0,expanding:-0.5},fieldFormat:['en','zh-Hans','one-based source indices'],entries:data.map(d=>({...d,research:{...facts(d),stabilityResults:tags(d),avrTex:volumeRatio[d.id]||null,computed:values(d.id,3)}}))},null,2)],{type:'application/json'}));
  link.download='ricci-solitons.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);break;
 }
 }
});
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>route());
route();
})();

