/* Static catalog. URL fragments work on GitHub Pages and on disk. */
(() => {
'use strict';
const web=window.AtlasPages, scholar=window.AtlasScholar;
const $=s=>document.querySelector(s), data=window.ATLAS_DATA;
const home='https://wqlie.github.io/', repo='https://github.com/WQLie/ricci-soliton-atlas';
function pref(k,v){try{if(v!==undefined)localStorage.setItem('ars-'+k,v);return localStorage.getItem('ars-'+k);}catch{}}
let zh=pref('lang')==='zh', filtersVisible=false;
const tr=(a,b)=>zh?b:a, t=pair=>pair[+zh];
const types=['all','shrinking','steady','expanding'];
const labels=()=>[tr('All','全部'),tr('Shrinking','收缩型'),tr('Steady','稳态'),tr('Expanding','膨胀型')];
const title='Atlas of Ricci Solitons';
// Both projections of this graph give the same threefold.
const canonicalSlug=s=>s==='chtx-plane-line'?'chtx-plane-point':s;
const selection=s=>[...new Set(s.split(',').map(canonicalSlug).filter(get))].slice(0,3);
const get=slug=>web?web.lookups.get(slug):data.find(d=>d.slug===slug);
const math=(s,b=false)=>web&&!web.mathReady
 ?'<span data-atlas-tex="'+(b?'block':'inline')+'">'+esc(s)+'</span>'
 :katex.renderToString(s,{displayMode:b,throwOnError:true,output:typeof window.collectAtlas==="function"?"mathml":"htmlAndMathml"});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let chosen=web?(pref('compare')||'').split(',').filter(id=>/^[a-z0-9-]+$/.test(id)).slice(0,3):selection(pref('compare')||'');
const empty=()=>({...Object.fromEntries(signKeys.map(k=>[k,''])),scope:'',evidence:'',group:'',branch:'',gradient:'',topic:'',list:false,page:1,ric:'',end:'',mode:'',type:'all',q:'',dim:'',compact:'',kahler:'',calc:''});
const {curvKeys,decayKeys,flowKeys,signKeys,scales,signValue,signNames,extraTerms}=window.Curvature;

let f=empty(), lastScroll=0, lastPage='', timer;

const icon=k=>({open:'',arrow:'',back:'',plus:'',close:'×',down:'',filter:''})[k]||'';
const catalog=()=>tr('Catalogue','目录'), compare=()=>tr('Compare','比较'), methods=()=>tr('Conventions','约定');
function curvatureMatch(d){
 return scholar.match({...facts(d),kahler:d.kahler,compact:d.compact},f);
}
function memberRange(c){
 const rule=c.dims?'n ∈ {'+c.dims.join(', ')+'}':c.step?'n = '+c.min+' + '+c.step+'j, j ≥ 0':
    c.min&&c.min===c.max?'n = '+c.min:c.min&&c.max?c.min+' ≤ n ≤ '+c.max:c.min?'n ≥ '+c.min:c.max?'n ≤ '+c.max:'';
 return textMath(t(c.label))+(rule?' <small>('+esc(rule)+')</small>':'');
}
function memberLabel(d){
 const hit=curvatureMatch(d);
 if(hit?.scope!=='member')return '';
 return `<small class="matched-case">${tr('Matching members','符合条件的成员')} · ${hit.cases.map(memberRange).join(' / ')}</small>`;
}
function paperLink(ref){
 return `<a class="usage" href="#references/${scholar.source(ref.url).id}">${tr('All uses','本站引用')}</a>`;
}
function caseTable(d,target){
 const review=facts(d).review;
 if(!review)return '';
 const jump=k=>`<a href="#${d.slug}/${k}">${t(terms[k])}</a>`;
 const display=c=>[...Object.entries(c.signs).map(label),...(c.kahler==null?[]:['Kähler '+yesno(c.kahler)]),...(c.compact==null?[]:[compact(c)])].join(' · ');
 const label=([key,val])=>esc(tagName(key))+' '+esc(t((key==='ric'?ricLabels:scales[key])[val]));
 return `<details class="parameter-note" id="field-parameters" ${target==='parameters'?'open':''}>
  <summary>${tr('Parameter ranges and evidence','参数范围与依据')}</summary>
  <p>${textMath(t(review.note))}</p>
  ${review.cases.map(c=>`<p><strong>${c.conditional?tr('Conditional · ','条件推论 · '):''}${memberRange(c)}</strong><br>${display(c)} </p>`).join('')}
  <p class="note">${tr('Basis','依据')} · ${[...new Set([...review.basis,...review.cases.flatMap(c=>c.basis||[])])].map(jump).join(' · ')} ${(review.refs||[]).map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a> ${paperLink(r)}`).join(' · ')}</p>
  ${d.slug==='a2-rank-one-extension'?`<a href="${repo}/blob/${window.ATLAS_SEED?.release?.length===40?window.ATLAS_SEED.release:'main'}/check-a2-planes.py">${tr('Symbolic check','符号计算核验')}</a>`:''}
  ${citeButton('parameters',false)}
 </details>`;
}
const citeButton=(k,preview)=>preview?'':`<button type="button" data-op="cite" data-key="${k}" class="cite-button" aria-expanded="false" aria-controls="cite-${k}">${tr('Cite','引用')}</button><div class="citation-box" id="cite-${k}" hidden></div>`;
function showCitation(b){
 const k=b.dataset.key,d=get(b.closest('.reader').dataset.slug),r=facts(d);
 const box=document.getElementById('cite-'+k);
 box.hidden=!box.hidden;
 b.setAttribute('aria-expanded',String(!box.hidden));
 if(box.hidden||box.innerHTML)return;
 const c=scholar.citation(d,r,k,k==='parameters'?'Parameter ranges':terms[k][0],window.ATLAS_SEED?.release);
 const origins={literature_input:['Literature input','文献输入'],cited_statement:['Cited statement','条目所引结论'],atlas_derivation:['Atlas derivation','本站推导'],atlas_calculation:['Atlas calculation','本站计算'],atlas_extension:['Extension','补充构造'],definition:['Definition','定义'],candidate:['Candidate','候选'],needs_verification:['Needs verification','待核实'],unclassified:['Unclassified','未分类']};
 const copy=(what,title)=>`<button type="button" data-op="copy-citation" data-copy="${what}">${title}</button>`;
 const ids=scholar.links(r,k),refs=sources(d);
 if(k==='parameters')for(const ref of r.review.refs||[])ids.inputs.push(refs.push(ref));
 const list=(a,h)=>a.length?`<div>${h} · ${a.map(i=>`<a href="${esc(refs[i-1].url)}" target="_blank" rel="noopener">${esc(refs[i-1].label)}</a> ${paperLink(refs[i-1])}`).join(' · ')}</div>`:'';
 const mail='mailto:51255500054@stu.ecnu.edu.cn?subject='+encodeURIComponent('Atlas · '+c.id)+'&body='+encodeURIComponent(c.url+'\n'+(c.revision||'')+'\n');
 box.innerHTML=`<div><a data-value="url" href="${c.url}">${c.id}</a> · ${t(origins[c.origin])}
  ${c.revision?` · <a href="${c.revisionUrl}">${c.revision.slice(0,10)}</a>`:''}</div>
  <div class="cite-actions">${copy('url',tr('Copy link','复制链接'))}${copy('bibtex',tr('Copy BibTeX','复制 BibTeX'))}${copy('latex',tr('Copy LaTeX','复制 LaTeX'))}<a href="${mail}">${tr('Report a correction','纠错')}</a></div>
  <details><summary>BibTeX / LaTeX</summary><pre data-value="bibtex">${esc(c.bibtex)}</pre><code data-value="latex">${esc(c.latex)}</code></details>
  <small>${tr('Cite the original work for its results and credit Atlas calculations separately.','文献结论请引用原作，本站计算请另行注明。')} ${d.recordedBy?tr('Recorded by ','录入者 ')+esc(d.recordedBy):''}</small>
  ${list(ids.primary,tr('References','所引文献'))}${list(ids.inputs,tr('Inputs','推导依据'))}
  <span role="status"></span>`;
}
async function copyCitation(b){
 const box=b.closest('.citation-box'),node=box.querySelector('[data-value="'+b.dataset.copy+'"]');
 const text=b.dataset.copy==='url'?node.href:node.textContent;
 const status=box.querySelector('[role=status]');
 try{await navigator.clipboard.writeText(text);status.textContent=tr('Copied','已复制')}
 catch{status.textContent=text}
}
let offlineRefs;
function bibliography(id){
 const papers=web?web.references:(offlineRefs??=scholar.bibliography(data.map(d=>({d,r:facts(d),refs:sources(d)}))));
 const ref=papers.find(p=>p.id===id);
 const roles={cited:tr('Cited for','所引结论'),input:tr('Input to','推导或计算依据'),context:tr('Related','相关性质'),review:tr('To verify','待核实'),parameters:tr('Parameter ranges','参数范围')};
 const url=r=>`<a href="${esc(r.url)}" rel="noopener" target="_blank">${esc(r.label)}</a>`;
 const params=new URLSearchParams(location.hash.split('?')[1]);
 const back=()=>`#references?${esc(params.toString())}`;
 const counts=r=>new Set(r.uses.map(x=>x.slug)).size;
 const uses=ref=>{
  const groups=new Map();
  for(const item of ref.uses){
   if(!groups.has(item.slug))groups.set(item.slug,[]);
   groups.get(item.slug).push(item);
  }
  return [...groups].map(([slug,items])=>`<section><h3><a href="#${slug}">${displayTitle(get(slug))}</a></h3>
    ${items.map(u=>`<p>${url(u)}${Object.keys(u.roles).length?'':' · '+tr('Entry reference','条目文献')}
    ${Object.entries(u.roles).map(([k,fields])=>`<br>${roles[k]} · ${fields.map(f=>`<a href="#${slug}/${f}">${f==='parameters'?roles.parameters:t(terms[f])}</a>`).join(' · ')}`).join('')}</p>`).join('')}</section>`).join('');
 };
 const intro=tr('Bibliography','参考文献');
 if(ref){
  $('#main').innerHTML=`<article class="papers"><a href="${back()}">‹ ${intro}</a><h2>${url(ref)}</h2>
   <p class="note">${tr('Entries','相关条目')} · ${counts(ref)} &ensp; ${tr('Sources used for calculations may not state the resulting claims.','推导所用的文献未必直接给出相应结论。')}</p>${uses(ref)}</article>`;
  return;
 }
 const query=params.get('q')||'';
 $('#main').innerHTML=`<article class="papers"><h2>${intro}</h2>
   <input type="search" id="paper-search" value="${esc(query)}" aria-label="${intro}" placeholder="${tr('Author, title, DOI or arXiv number','作者、标题、DOI 或 arXiv 编号')}">
   <p class="note" role="status" id="paper-count"></p><div id="paper-list"></div></article>`;
 const finder=$('#paper-search');
 function refresh(edit){
  if(edit){
   const q=finder.value.trim();
   if(q)params.set('q',q);else params.delete('q');
   params.delete('page');
   history.replaceState(null,'','#references'+(params.size?'?'+params:''));
  }
  const words=finder.value.trim().split(/\s+/).map(norm);
  const hits=papers.filter(p=>{
   const text=norm([p.id,p.url,p.label,...p.uses.flatMap(u=>[u.label,u.url])].join(' '));
   return words.every(w=>text.includes(w));
  });
  const pages=Math.max(1,Math.ceil(hits.length/30)),page=Math.max(1,Math.min(pages,parseInt(params.get('page'),10)||1));
  const go=(n,label)=>{
   if(n<1||n>pages)return '';
   const p=new URLSearchParams(params);p.set('page',n);
   return `<a href="#references?${esc(p.toString())}">${label}</a>`;
  };
  const pager=pages<2?'':`<div class="catalogue-pages">${go(page-1,tr('Previous','上一页'))}<span>${page} / ${pages}</span>${go(page+1,tr('Next','下一页'))}</div>`;
  $('#paper-count').textContent=tr(hits.length+' references and resources',hits.length+' 项文献与资料');
  $('#paper-list').innerHTML=pager+`<ol start="${(page-1)*30+1}">${hits.slice((page-1)*30,page*30).map(p=>`<li><a href="#references/${p.id}${params.size?'?'+esc(params.toString()):''}">${esc(p.label)}</a> <small>· ${tr('Entries','相关条目')} ${counts(p)}</small></li>`).join('')}</ol>`+pager;
 }
 finder.oninput=()=>refresh(true);
 refresh(false);
}
const guideNames={counterexamples:['Counterexamples','反例索引'],relations:['Construction relations','构造关系'],classification:['Classification and coverage','分类与收录']};
const guideKinds={counterexample:['Counterexample','反例'],specialization:['Special case','特例'],quotient:['Quotient','商空间'],product:['Product','直积'],limit:['Limit','极限'],same:['Same metric','相同度量'],distinct:['Distinct constructions','不同构造'],branches:['Branches','分支'],exists:['Examples known','已有构造'],classified:['Classification','已有分类'],excluded:['Nonexistence','不存在性定理'],open:['Open in the cited source','文献列为开放问题'],missing:['Atlas coverage gap','本站尚未收录']};
function guideLinks(section='',entry='',topics=Object.keys(guideNames)){
 const suffix=entry?'?entry='+encodeURIComponent(entry):'';
 return `<div class="guide-links">${topics.map(k=>`<a href="#guide/${k}${suffix}"${k===section?' aria-current="page"':''}>${t(guideNames[k])}</a>`).join('')}</div>`;
}
function guidePage(section,id){
 if(!Object.hasOwn(guideNames,section))section='counterexamples';
 const rows=web?web.guide:window.ATLAS_GUIDE;
 const params=new URLSearchParams(location.hash.split('?')[1]||'');
 const item=get(params.get('entry')||''),focus=item?.slug;
 const includes=(r,s)=>r.links.some(k=>k.split('/')[0]===s);
 const all=rows.filter(r=>r.section===section&&(!focus||includes(r,focus)));
 const types=[...new Set(all.map(r=>r.kind))];
 const field=k=>{const [s,x]=k.split('/'),d=get(s);
  return `<a href="#${k}">${displayTitle(d)}${x?' · '+(x==='parameters'?tr('Parameters','参数'):t(terms[x])):''}${statusName(d)?' · '+statusName(d):''}</a>`;
 };
 const render=r=>{
  const link='#guide/'+section+'/'+r.id;
  const source=r.source?`<a href="${esc(r.source.url)}" target="_blank" rel="noopener">${esc(r.source.label)} ↗</a>`:'';
  return `<article>
  <small>${t(guideKinds[r.kind])}${r.status==='preprint'?tr(' · Preprint',' · 预印本'):''}${r.asOf?' · '+r.asOf:''}</small>
  <h2><a href="${link}">${textMath(t(r.title))}</a></h2><p>${textMath(t(r.note))}</p>
  <div class="guide-evidence">${r.links.map(field).join(' · ')}${source?'<br>'+source:''}</div>
  </article>`;
 };
 const title=t(guideNames[section]);
 const intro={counterexamples:tr('Each question is answered in the negative. Follow the links for the metric, normalization and proof.','下列问题的答案均为否。点开相关性质可核对度量、归一化和依据。'),
  relations:tr('The same dimension or symmetry group need not identify the same metric.','相同维数或对称群不足以判定两个度量相同。'),
  classification:tr('Check the hypotheses and source date. An empty search or a gap in the catalogue does not imply nonexistence.','请留意适用条件和来源日期。检索无结果或本站未收录均不代表不存在。')};
 const one=id&&all.find(r=>r.id===id);
 $('#main').innerHTML=`<section class="research-guide">
  ${guideLinks(section)}
  ${item?`<p><a href="#${focus}">${displayTitle(item)}</a> · <a href="#guide/${section}">${tr('Clear entry filter','取消条目限定')}</a></p>`:''}
  <h1>${title}</h1><p class="note">${intro[section]}</p>
  ${id?`<a href="#guide/${section}">← ${tr('All records','全部记录')}</a>${one?render(one):tr('Record not found.','没有找到此记录。')}`:
   `<div class="guide-filter"><input type="search" id="guide-q" aria-label="${tr('Search this section','搜索本栏')}" placeholder="${tr('Keyword or entry','关键词或条目')}" value="${esc(params.get('q')||'')}">
    <select id="guide-kind" aria-label="${tr('Type','类型')}" ${types.length<2?'hidden':''}><option value="">${tr('All types','全部类型')}</option>${types.map(k=>`<option value="${k}" ${params.get('kind')===k?'selected':''}>${t(guideKinds[k])}</option>`).join('')}</select>
    <small id="guide-count" role="status"></small></div><div id="guide-list"></div>`}
 </section>`;
 if(id)return;
 const input=$('#guide-q'),select=$('#guide-kind');
 function update(change){
  const words=input.value.trim().split(/\s+/).map(norm);
  const items=all.filter(r=>{
   if(select.value&&select.value!==r.kind)return false;
   const text=norm([r.id,...r.title,...r.note,r.source?.label,...r.links.flatMap(k=>[k,...get(k.split('/')[0]).name])].join(' '));
   return words.every(w=>text.includes(w));
  });
  $('#guide-count').textContent=tr(items.length+' records',items.length+' 条');
  $('#guide-list').innerHTML=items.map(render).join('')||`<p>${tr('No record in this index.','本栏暂无匹配记录。')}</p>`;
  if(change){
   for(const [k,v] of [['q',input.value],['kind',select.value]])if(v)params.set(k,v);else params.delete(k);
   history.replaceState(null,'','#guide/'+section+(params.size?'?'+params:''));
  }
 }
 input.oninput=select.onchange=()=>update(true);
 update(false);
}
function nav(page){
 const items=[['atlas',catalog()],['atlas/properties',tr('By property','按性质查找')],
  ['compare',compare()+`<span id="count">${chosen.length?' ('+chosen.length+')':''}</span>`],
  ['atlas/tables',tr('Tables &amp; calculations','专题表与计算')],['references',tr('Bibliography','参考文献')],['notes',tr('About','关于本站')]];
 const active=page==='guide'?'atlas/properties':page==='entry'?'atlas':['fano','nil7','nil8'].includes(page)?'atlas/tables':
  page==='atlas'&&['#atlas/properties','#atlas/tables'].includes(location.hash)?location.hash.slice(1):page;
 $('#nav').innerHTML=`<div class="mast"><h1><a href="#atlas">${title}</a></h1>
 <div>by <a href="${home}">Wen-Qi Li</a></div></div>
 <nav aria-label="${tr('Main navigation','主导航')}">${items.map(([id,s])=>`<a href="#${id==='compare'&&chosen.length?'compare/'+chosen.join(','):id}" ${active===id?'aria-current="page"':''}>${s}</a>`).join('')}
 <button data-op="lang" lang="${zh?'en':'zh-Hans'}">${tr('中文','English')}</button>
 </nav>`;
 $('#foot').innerHTML=`${page==='atlas'?submissionNotice():''}
 <a href="#notes/scope">${tr('Coverage','收录范围')}</a>
 <a href="#notes/normalization">${methods()}</a>
 <a href="#notes/credits">${tr('Submissions and attribution','投稿与署名')}</a>
 <a href="#notes/citation">${tr('Citation &amp; terms','引用与使用条款')} · 1.0</a>
 <button data-op="json">${tr('Download catalogue','下载目录')} (JSON)</button>
 <a href="api.html${zh?'?lang=zh':''}">${tr('Data &amp; AI','数据与 AI')}</a>
 <a href="${repo}" target="_blank" rel="noopener">GitHub</a>
 ${page==='entry'?`<a href="#admin/${get(location.hash.slice(1).split(/[/?]/)[0]).slug}">${tr('Edit this entry','编辑此条')}</a>`:''}
 <a class="editor-link" href="#admin">${tr('Entry editor','录入后台')}</a>`;
}
function button(op,name,ico,more=''){
 return `<button class="btn" data-op="${op}" ${more}>${ico?icon(ico):''}${name}</button>`;
}
function signChoices(k,obj){
 if(!['ric','operator','sectional','scalar'].includes(k))return choices(obj);
 const list=[];
 for(const [v,label] of choices(obj)){
  if(k==='ric'&&v==='semipositive')continue;
  const zero=tr(k==='operator'||k==='ric'?' with kernel':' with a zero',k==='operator'||k==='ric'?'且有核':'且可取零');
  if(v==='nonnegative'||v==='nonpositive'){
   const name=v==='nonnegative'?tr('Nonnegative','非负'):tr('Nonpositive','非正');
   list.push([v,name],[v+'_zero',name+zero]);
  }else list.push([v,label]);
 }
 return list;
}
function options(key,lab,pairs){
 return `<label>${lab}<select data-filter="${key}"><option value="">${tr('Any','不限')}</option>${pairs.map(([v,l])=>`<option value="${v}" ${f[key]===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
}
function filterCount(){return [...signKeys,'scope','evidence','gradient','topic','dim','kahler','compact','calc','ric','end','mode'].filter(k=>f[k]).length;}
const compact=d=>d.compact==null?tr('Varies','依参数而定'):d.compact?tr('Compact','紧致'):tr('Noncompact','非紧');
const yesno=v=>v?tr('Yes','是'):tr('No','否');
const kahler=d=>d.kahler==null?tr('Varies or not recorded','依参数而定或未标注'):yesno(d.kahler);
const category=d=>`<span class="kind ${d.type}"><i></i>${labels()[types.indexOf(d.type)]}</span>`;
const sections={
 classic:['Gaussian and round cylinders','高斯与圆柱'],
 closed:['Compact Kähler shrinkers','紧致 Kähler 收缩子'],
 open:['Noncompact Kähler shrinkers','非紧 Kähler 收缩子'],
 real:['Non-Kähler constructions','非 Kähler 构造'],
 einstein:['Positive Einstein · constant potential','正 Einstein · 常势函数'],
 operations:['Products and quotients','直积与商空间'],
 pending:['Proposed examples','待核验例子'],
 steady:['Steady Ricci solitons','稳态 Ricci 孤立子'],
 expanding:['Expanding Ricci solitons','膨胀型 Ricci 孤立子']
};
const fits=(d,n)=>scholar.dimension(scholar.dimensionRule(d),n);
const displayTitle=d=>textMath(t(d.name));
const compactNum=d=>d.compact==null?tr('Varies','不定'):yesno(d.compact);
function manuscriptLink(m){
 if(!/^https:\/\/github\.com\/WQLie\/ricci-soliton-manuscripts\/blob\/[a-f0-9]{40}\/[A-Za-z0-9_]+\.pdf$/.test(m?.url||''))return '';
 return ' · <a href="'+esc(m.url)+'" target="_blank" rel="noopener">'+tr('Manuscript','原稿')+' PDF'+(m.version?' '+esc(m.version):'')+'</a>';
}
function creditsHTML(d){
 if(d.manuscript&&d.authors===d.manuscript.name){
  const m=d.manuscript;
  return `<p class="credit">${m.version?tr('Manuscript by','文稿作者'):tr('Discovered by','发现者')} <a href="${esc(m.profile)}">${esc(t(m.discoverer))}</a> · ${esc(t(m.affiliation))}${manuscriptLink(m)}</p>`;
 }
 const who=d.authors==='Classical'?tr('Classical','经典例子'):d.authors&&d.authors!=='—'?((d.status==='unpublished'||d.permission||d.submittedBy||d.creditDate||d.review||!/(·|Various authors|Product construction|Atlas specialization)/.test(d.authors))?tr('Constructed by ','构造者 '):'')+esc(d.authors):'';
 const primary=[who,esc(d.year||'')].filter(x=>x&&x!=='—').join(' · ');
 const sub=[d.submittedBy&&tr('Submitted by ','投稿人 ')+esc(d.submittedBy),d.creditDate&&tr('Communicated ','来稿日期 ')+esc(d.creditDate)];
 if(d.status==='unpublished'||d.submittedBy||d.creditDate||d.review||d.permission){
  if(d.status==='unpublished')sub.push(d.permission==='authorized'?tr('Unpublished · included with permission','未发表 · 获授权收录'):tr('Unpublished · local preview','未发表 · 本地预览'));
  sub.push(d.review==='checked'?tr('Independently checked','已经独立核验'):tr('No independent check recorded','未记录独立核验'));
 }
 const detail=sub.filter(Boolean).join(' · ');
 return `<p class="credit">${primary}</p>${detail?`<p class="note attribution">${detail} · <a href="#notes/credits">${tr('Attribution','署名说明')}</a></p>`:''}`;
}
function citeConstruction(d){
 if(d.manuscript&&d.authors===d.manuscript.name&&d.status==='unpublished')return `<p class="attribution">${d.manuscript.version?tr('Source manuscript','来源文稿'):tr('Original construction','原始构造')} · ${esc(t(d.manuscript.discoverer))} · <i>${esc(t(d.manuscript.title))}</i>${tr(' (unpublished manuscript)','（未发表原稿）')}${manuscriptLink(d.manuscript)} · <a href="#notes/credits">${tr('Attribution','署名说明')}</a></p>`;
 if(d.status!=='unpublished')return '';
 return `<p class="attribution">${tr('Suggested citation','建议引用')} · ${esc(d.authors)}${d.year?' ('+esc(d.year)+')':''}. <i>${textMath(t(d.name))}</i>. ${tr('Unpublished construction communicated to','未发表构造，收录于')} <a href="https://wqlie.github.io/ricci-soliton-atlas/#${esc(d.slug)}">Atlas of Ricci Solitons</a>${d.creditDate?', '+esc(d.creditDate):''}.</p>`;
}
const statusName=d=>d.status==='unpublished'?tr('Unpublished construction','未发表构造'):d.status==='candidate'?tr('Public draft · unverified','公开工作稿 · 待核验'):d.status==='preprint'?tr('Preprint','预印本'):'';
const dimension=d=>(['iwasawa-division','iwasawa-outer'].includes(d.slug)?tr('11\\text{ or }23','11\\text{ 或 }23'):d.dim).replaceAll('≤','\\le ').replaceAll('≥','\\ge ').replaceAll('−','-').replaceAll('–','\\text{–}').replaceAll('ℓ','\\ell ').replaceAll('Σ','\\sum ').replaceAll('ᵢ','_i');
const labSlugs=['sphere','spherical-space-form','complex-projective','sphere-product','fik-p2-1','fik-p2-2','fik-higher','koiso-cao-projective','twisted-cylinder','general-cylinder','toric-einstein-four','cigar-product','steady-cigar-line','lai-noncollapsed','real-hyperbolic-expander','heisenberg-expander'];
const hasCalc=d=>web?web.meta.get(d.slug).calculator:Calculator.has(d.slug)||WarpedLab.has(d.slug)||['EX01','SH01'].includes(d.id)||labSlugs.includes(d.slug);

const record=new Map(window.ATLAS_FACTS.map(r=>[r.id,r]));
if(web)web.onIndex=()=>{
 for(const row of window.ATLAS_FACTS)record.set(row.id,row);
 chosen=selection(chosen.join(','));
};
const facts=d=>record.get(d.id);
const mode=(...args)=>window.ShrinkerValues.mode(...args);
const values=(id,k)=>window.ShrinkerValues.values(id,k)||data.find(o=>o.id===id)?.values||null;
const textMath=s=>s.split('$').map((v,i)=>i%2?math(v):esc(v)).join('');
// A common order for the catalogue, the editor, deep links and comparisons.
const terms={
 ricciVertical:['Vertical Ricci curvature','竖直 Ricci 曲率'],ricciHorizontal:['Horizontal Ricci curvature','水平 Ricci 曲率'],
 hamiltonian:['Hamiltonian two-forms','Hamilton 二形式'],isometryCount:['Isometry classes','等距类计数'],scalarMean:['Mean scalar curvature on levels','等势面标量曲率均值'],
 extensionLow:["Lower dimension","降维构造"],
 extensionVertices:["Geometry","几何验证"],
 extensionFinite:["Finite cases","有限维核验"],
 extensionUniform:["Uniform estimate","统一估计"],
 extensionBranches:["Branch count","分支计数"],
 extensionGauge:["Gauge equations","规范方程"],
 extensionLinear:["Linearization","线性化"],
 extensionJets:["Variations","一阶变分"],
 extensionFactors:["Further bundles","其他圆丛"],
 extensionCensus:["Lower dimensions","低维检验"],
 extensionFamily:['Parameters and result','参数与结论'],extensionModel:['Construction','构造'],extensionProof:['Proof','证明'],extensionCheck:['Verification','核查'],extensionTopology:['Topology','拓扑'],
 ...extraTerms,...AtlasODE.terms,
 infinity:['Asymptotic model','无穷远几何'], volume:['Volume growth','体积增长'],
 entropy:['Entropy and density','熵与密度'],density:['Gaussian density','高斯密度'],weightedVolume:['Weighted volume','加权体积'],
 spectrum:['Spectral data','谱数据'],functionSpectrum:['Function spectrum','函数谱'],tensorSpectrum:['Tensor spectrum','张量谱'],gap:['Spectral gap','谱隙'],
 stability:['Stability result','稳定性结论'],linear:['Linear stability','线性稳定性'],dynamical:['Dynamical stability','动力学稳定性'],
 index:['Morse index','Morse 指标'],fullIndex:['Unreduced index','未约化指标'],
 nullity:['Nullity','零度'],fullNullity:['Unreduced nullity','未约化零度'],
 integrability:['Integrability','无穷小变形可积性'],infinitesimal:['Infinitesimal rigidity','无穷小刚性'],obstruction:['Obstructions','高阶障碍'],
 rigidity:['Rigidity and uniqueness','刚性与唯一性'],uniqueness:['Uniqueness','唯一性'],use:['Application','研究应用']
};
function handbook(d){
 return [
  ['geometry',tr('Geometry','几何'),[]],
  ['curvature',tr('Curvature','曲率'),[...curvKeys,'ricciHorizontal','ricciVertical','scalarMean',...AtlasODE.keys]],
  ['asymptotics',tr('Asymptotic Geometry','渐近几何'),['infinity','cone',...decayKeys,'volume']],
  ['limits',tr('Tangent Flows','无穷远切流'),flowKeys],
  ['entropy',tr('Entropy','熵'),['entropy','density','weightedVolume']],
  ['spectrum',tr('Spectrum','谱'),['functionSpectrum','spectrum','tensorSpectrum','gap']],
  ['stability',tr('Stability','稳定性'),['stability','linear','dynamical','index','fullIndex']],
  ['deformations',tr('Deformations and Rigidity','变形与刚性'),['nullity','fullNullity','infinitesimal','integrability','obstruction','rigidity','uniqueness','hamiltonian','isometryCount']],
  ['applications',tr('Applications','应用'),['use']],
  ['extensions',tr('Extensions of this construction','同法推广'),["extensionLow","extensionVertices","extensionFinite","extensionUniform","extensionFamily","extensionModel","extensionBranches","extensionGauge","extensionLinear","extensionProof","extensionJets","extensionCheck","extensionFactors","extensionTopology","extensionCensus"]],
  ['sources',tr('References','参考文献'),[]]
 ].map(([id,title,keys])=>({id,title,keys,anchor:keys.includes(id)?'section-'+id:id}));
}
const baseBriefs=d=>d&&Object.hasOwn(window.AtlasBriefs,d.slug)?window.AtlasBriefs[d.slug]:{};
const mergedBriefs=(d,r)=>({...baseBriefs(d),...r.briefs});
const endLabels={flat:['Euclidean','欧氏空间'],cone:['Asymptotically conical','渐近锥'],cylinder:['Cylindrical without rescaling','不缩放的圆柱极限'],other:['Other asymptotics','其他渐近行为'],compact:['Compact','紧致']};
const ricLabels={negative:['Negative definite','负定'],nonpositive:['Nonpositive with kernel','非正且有核'],positive:['Positive definite','正定'],nonnegative:['Nonnegative with kernel','非负且有核'],semipositive:['Nonnegative','非负'],changing:['Changes sign between points','随点变号'],mixed:['Both signs at a point','同一点有正负特征值'],flat:['Identically zero','恒为零'],other:['Parameter dependent','依赖参数'],unlisted:['Global sign not recorded','未收录全局符号']};
const stabilityLabels={unlisted:['No overall label','未标注整体结论'],strict:['Strict linear stability','严格线性稳定'],linear:['Linear stability','线性稳定'],unstable:['Linear instability','线性不稳定'],dynamic:['Dynamical convergence','动力学收敛'],partial:['Individual modes','部分模态']};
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
  for(const field of Object.values(r.fields))if(field.length>3)field.splice(2,field.length-2,[...new Set(field.slice(2).flat())]);
  if(Object.hasOwn(window.AtlasSupplements,d.slug))Object.assign(r.fields,window.AtlasSupplements[d.slug]);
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
 return s.concat(r.additional||[]);
}
function attachEvidence(){
 const ledger=window.ATLAS_EVIDENCE;
 if(!ledger)return;
 for(const d of data){
  const r=facts(d);
  const review=window.ATLAS_REVIEWS?.[d.slug];
  if(review){
   r.review=review;
   for(const [k,v] of Object.entries(review.universal||{})){
    if(k==='ric')r.ric=v;else r.signs[k]=v;
   }
  }
  const row=ledger[d.slug];if(!row)continue;
  r.evidence={};r.additional=row.additional;
  for(const [k,{fix,...a}] of Object.entries(row.output)){
   if(!r.fields[k])continue;
   r.evidence[k]=a;
   if(fix){
    r.fields[k]=[...fix,r.fields[k][2]];
    (r.briefs??={})[k]=null;
    if(d.slug==='ac-steady-nut'&&k==='range')r.signs.scalar='nonnegative';
   }
  }
 }
 for(const d of data)Object.assign(facts(d),scholar.profile(d,facts(d)));
 for(const a of window.ATLAS_GUIDE||[])for(const k of a.links){
  const d=get(k.split('/')[0]);if(!d)continue;
  const topics=facts(d).guideTopics??=[];
  if(!topics.includes(a.section))topics.push(a.section);
 }
}
const evidenceNames={reference:['Source','原文'],derived:['Derivation','推导'],definition:['Definition','定义'],calculation:['Calculation','计算'],review:['Needs verification','待核实']};
function evidenceNote(d,k){
 const r=facts(d),a=r.evidence?.[k];if(!a)return '';
 const refs=sources(d);
 const literature=a.refs.map(i=>`<a href="${esc(refs[i-1].url)}" title="${esc(refs[i-1].label)}" target="_blank" rel="noopener">[${i}]</a>`);
 const inputs=a.basis.map(key=>`<a href="#${d.slug}/${key}">${esc(t(terms[key]))}</a>`);
 if(!inputs.length&&a.kind!=='reference')inputs.push(`<a href="#${d.slug}/metric">${tr('Metric and assumptions','度量与假设')}</a>`);
 if(a.check==='fano-moments'){
  const version=window.ATLAS_SEED?.release;
  const root=version?.length===40?version:'main';
  inputs.push(`<a href="${repo}/blob/${root}/check-fano.py" target="_blank" rel="noopener">${tr('Verify moment bounds','复核矩积分区间')}</a>`);
 }
 const label=t(evidenceNames[a.kind]);
 return `<details class="basis${a.kind==='review'?' pending-check':''}"><summary>${label}</summary><div>${textMath(t(a.note))} ${inputs.concat(literature).join(' · ')}</div></details>`;
}
function refLink(d,i,r=facts(d)){
  const src=r.sources[i-1];
 return `<a target="_blank" rel="noopener" title="${esc(src.label)}" aria-label="${esc(src.label)}" href="${esc(src.url)}">[${i}]</a>`;
}
function statement(d,key,inline=false){
 const field=facts(d).fields[key];
 if(!field)return '—';
 const cite=field[2].map(n=>refLink(d,n)).join(' ');
 return textMath(t(field))+(cite?` <span class="citations">${cite}</span>`:'');
}
const tagName=k=>k==='ric'?tr('Ricci sign','Ricci 符号'):t(signNames[k]);
const tagValue=(d,k)=>k==='ric'?facts(d).ric:signValue(facts(d),k);
const tagText=(d,k)=>t((k==='ric'?ricLabels:scales[k])[tagValue(d,k)]);
function flagsFor(r,k,links){
 const keys=k==='pic'?['pic','pic1','pic2']:k==='ricci'?['ric']:k==='range'?['precision']:signKeys.includes(k)?[k]:[];
 return keys.map(key=>{
  const val=key==='ric'?r.ric:signValue(r,key);
  if(!val||val==='unlisted')return '';
  const s=(k==='pic'?key.toUpperCase()+' ':'')+t((key==='ric'?ricLabels:scales[key])[val]);
  return links?`<a class="sign" href="#atlas?${key}=${val}" title="${tr('Find entries with this label','查找同类条目')}">${s}</a>`:s;
 }).filter(Boolean).join(' · ');
}
// Split prose only between sentences outside inline mathematics.
function leadSentence(s){
 const pieces=s.split('$');
 for(let i=0;i<pieces.length;i+=2){
  for(const m of pieces[i].matchAll(/。|[.!?](?=\s+[A-Z$])/g)){
   const head=pieces.slice(0,i).concat(pieces[i].slice(0,m.index+1)).join('$');
   if(/(?:e\.g|i\.e|Thm|Fig|Prop|Dr|Prof|[A-Z])\.$/.test(head)||head.length<5)continue;
   const rest=s.slice(head.length).trim();
   if(!rest||/^(?:But |However|Unless|Except|但|然而|除非)/.test(rest))return;
   return [head,rest];
  }
 }
}
// Keep blank-line paragraphs from the editor. Give long equations their own line.
function argumentHTML(raw){
 const blocks=raw.trim().split(/\n\s*\n/);
 if(blocks.length===1&&raw.length<125)return textMath(raw);
 return blocks.map(block=>{
  const parts=block.split('$');
  return '<span class="argument">'+parts.map((v,i)=>{
   if(i%2===0)return esc(v);
   if(v.length<94&&!(parts.length===3&&!parts[0].trim()&&!parts[2].trim()))return math(v);
   const punctuation=parts[i+1]?.match(/^[.,。，]/)?.[0]||'';
   if(punctuation)parts[i+1]=parts[i+1].slice(1);
   return '<span class="formula-line">'+math(v)+punctuation+'</span>';
  }).join('')+'</span>';
 }).join('');
}
function derivationGroups(){
 return [
  [tr('Equations and curvature bounds','方程与曲率界'),'odeSystem odeRicci odeOperator odePlanes odeNorm odeBounds odeBarrier odeAttain odeParameters odeSigns odeRicciSigns odeEnvelope odeTwo odeSmall odeRadial odeExpansion odeExtrema odeThreshold odeTail odeRange odeProof odeTip odeEnd'],
  [tr('Zeros and critical points','零点与驻点'),'odeTurns odeSphere odeCrossing odeMinimum odeCircle odeCounts odeFast odeExplicit odeOpen'],
  [tr('Small singular orbits','小奇异轨道'),'odeZoom odeThree odeCoreCount odeCritical odeBoundary odeBridge odeEquality odeOuter odeOuterSphere odeLower'],
  [tr('Radial minima','径向极小值'),'odeValues odeSwitch odeDepth'],
  [tr('Oscillation and its critical amplitude','振荡与临界振幅'),'odeUnequal odeRadialWave odeBorder odeCoefficient odeContact odeTransfer odeMany odeMultiBorder odeMultiContact odeRate odeSpiral']
 ];
}
function calculations(d,r,preview,subset){
 const all=AtlasODE.keys.filter(k=>k!=='odeSource'&&r.fields[k]&&(!subset||subset.includes(k)));
 if(all.length<12)return fieldRows(d,r,all,preview);
 const sections=derivationGroups();
 const pending=new Set(all);
 const rows=sections.map(([label,group])=>{
  const keys=group.split(' ').filter(k=>pending.delete(k));
  if(!keys.length)return '';
  const body=keys.map(k=>{
   const title=propertyLabel(d,r,k),field=r.fields[k],links=field[2].map(i=>refLink(d,i,r)).join(' ');
   const link=preview?'&sect;':`<a href="#${d.slug}/${k}" title="${tr('Link to this section','本节链接')}" aria-label="${esc(title)}">&sect;</a>`;
   return `<div id="field-${k}"><dt>${link}</dt><dd><details class="answer"><summary>${title}</summary><div class="explanation">${argumentHTML(t(field))}${links?' <span class="citations">'+links+'</span>':''}</div></details>${citeButton(k,preview)}</dd></div>`;
  }).join('');
  return `<h4>${label}</h4><dl class="research entries derivations">${body}</dl>`;
 }).join('');
 return rows+fieldRows(d,r,[...pending],preview);
}
function answer(d,r,k,brief,preview){
 const field=r.fields[k],label=flagsFor(r,k,false),signs=flagsFor(r,k,!preview);
 if(!field)return signs;
 const raw=t(field),cites=field[2].map(i=>refLink(d,i,r)).join(' ');
 const note=cites?` <span class="citations">${cites}</span>`:'';
 const expand=(lead,body)=>`<details class="answer"><summary>${lead}</summary><div class="explanation">${body}${note}</div></details>`;
 const more=(signs?signs+' &ensp; ':'')+argumentHTML(raw);
 if(brief&&t(brief)&&t(brief)!==raw)return expand(textMath(t(brief)),more);
 if(label&&k!=='range'){
  if(raw===label||raw===label+'.'||raw===label+'。')return signs+note;
  return expand(label,(preview?'':signs+' &ensp; ')+argumentHTML(raw));
 }
 const pair=leadSentence(raw);
 if(pair&&raw.length>(zh?32:70))return expand((signs?signs+' &ensp; ':'')+textMath(pair[0]),argumentHTML(pair[1]));
 return more+note;
}
function propertyLabel(d,r,k){
 if(k==='stability'&&!r.fields.linear&&!r.fields.dynamical&&d.slug!=='complex-projective'){
  if(['strict','unstable','linear'].includes(r.mode))return t(terms.linear);
  if(r.mode==='dynamic')return t(terms.dynamical);
 }
 if(k==='spectrum'&&d.id==='SH05'&&!r.fields.tensorSpectrum)return t(terms.tensorSpectrum);
 if(k==='spectrum'&&!r.fields.functionSpectrum&&['SH03','SH04','SH06'].includes(d.id))return t(terms.functionSpectrum);
 if(k==='rigidity'&&r.fields.uniqueness)return tr('Rigidity','刚性');
 if(k==='entropy'&&r.fields.density)return tr('Entropy','熵');
 return titleFor(d,k);
}
function fieldRows(d,r,keys,preview){
 const brief=mergedBriefs(d,r);
 const rows=keys.map(k=>{
  const val=answer(d,r,k,brief[k],preview);
  if(!val)return '';
  const title=propertyLabel(d,r,k);
  const name=preview?title:`<a href="#${d.slug}/${k}" title="${tr('Link to this property','此性质的链接')}">${title}</a>`;
  const review=!preview&&r.review&&['pic','scalar','sectional','operator','ricci','range'].includes(k)?
    `<a class="usage" href="#${d.slug}/parameters">${tr('Parameters','参数范围')}</a>`:'';
  return `<div id="field-${k}"><dt>${name}</dt><dd>${val}${review}${preview?'':evidenceNote(d,k)}${r.fields[k]?citeButton(k,preview):''}</dd></div>`;
 }).join('');
 return rows?`<dl class="research entries">${rows}</dl>`:'';
}
function sectionTitle(section,extra=''){
 return `<h2 id="field-${section.anchor}" class="chapter">${section.title}${extra}</h2>`;
}
function propertySections(d,r,preview=false,chapter=null){
 const list=[];
 const notes=(slug,text=methods())=>preview?'':` <a class="how" href="#notes/${slug}">${text}</a>`;
 for(const sec of handbook(d)){
  const {id,keys}=sec;
  if(id==='sources'||id==='geometry'||chapter&&chapter.id!==id)continue;
  let body=chapter?.ode?'':fieldRows(d,r,keys.filter(k=>!AtlasODE.keys.includes(k)&&(k!=='volume'||!d.compact)),preview),extra='';
  if(id==='curvature'){
   extra=notes('curvature');
   if(AtlasRadialSet.has(d.slug))extra+=notes('radial',tr('Scalar bounds and proof','标量曲率界与证明'));
   const source=fieldRows(d,r,['odeSource'],preview);
   const calculation=calculations(d,r,preview,chapter?.subset);
   if(!calculation&&body&&d.recordedBy)body+=`<p class="note">${tr('Entered by ','录入者 ')}${esc(d.recordedBy)}</p>`;
   if(source||calculation){
    if(!preview&&WarpedLab.has(d.slug))extra+=' <a class="how" href="#'+d.slug+'/calculator">'+tr('Calculator','计算器')+'</a>';
    if(!preview&&r.fields.odeSystem)extra+=` <a class="how" href="#${d.slug}/odeSystem">${tr('ODE','常微分方程')}</a>`;
    body+=`<div class="ode"><h3>${tr('Curvature from the ODE','从常微分方程计算曲率')}</h3>${source}`;
    if(calculation)body+=`<p class="note"><strong>${tr('Atlas derivation','本站推导')}</strong>${d.recordedBy?' · '+tr('Entered by ','录入者 ')+esc(d.recordedBy):''}</p>${calculation}`;
    body+='</div>';
   }
   if(!preview&&!chapter?.ode){
    body+=weightedAverage(d);
    if(Calculator.has(d.slug)||WarpedLab.has(d.slug)||labSlugs.includes(d.slug))body+=`<details class="proof tool" id="field-calculator"><summary>${tr('Interactive calculations','交互计算')}</summary><div id="compute"></div></details>`;
   }
  }
  if(id==='asymptotics'&&!d.compact){
   if(r.end==='cone')extra=notes('cone',tr('Cone formulas','锥端公式'));
   const avr=d.avr||volumeRatio[d.id];
   if(avr&&(!r.fields.volume||d.avr))body+=`<dl class="research entries"><div id="field-avr"><dt>${tr('Asymptotic volume ratio','渐近体积比')}</dt><dd>${math(avr)}</dd></div></dl>`;
  }
  if(id==='limits')extra=notes('limits',tr('𝔽-limits','𝔽 极限约定'));
  if(id==='entropy'&&!preview)body+=densityNote(d);
  if(id==='spectrum'&&!preview)body+=spectralTool(d);
  if(id==='stability'&&d.type==='shrinking'&&(r.fields.index||r.fields.fullIndex))extra=notes('index',tr('Index conventions','指标约定'));
  if(id==='deformations'&&d.type==='shrinking'&&(r.fields.nullity||r.fields.fullNullity))extra=notes('index',tr('Conventions','约定'));
  if(id==='extensions'&&body&&d.extensionBy){
   body=`<p class="credit">${tr('Extension by','推广者')} ${esc(d.extensionBy)} · ${tr('based on','基于')} ${esc(d.manuscript&&d.authors===d.manuscript.name?t(d.manuscript.discoverer):d.authors)}${tr('’s construction','的构造')}</p>`+body;
  }
  if(body)list.push({...sec,html:sectionTitle(chapter?.ode?chapter:sec,extra)+body});
 }
 return list;
}
function previewSections(b,d){
 const model={...d,...b};
 return (model.compact?fieldRows(model,b,['volume'],true):'')+propertySections(model,b,true).map(s=>s.html).join('');
}
function contents(slug,sections){
 return `<div class="contents" role="navigation" aria-label="${tr('On this page','本页目录')}">
 ${sections.map(s=>`<a href="#${slug}/${s.anchor}">${s.title}</a>`).join('')}
 <button type="button" data-op="unfold" aria-expanded="false">${tr('Expand all','全部展开')}</button></div>`;
}
const related={
 SH01:['gaussian-expander','round-cylinder'], SH02:['gaussian-shrinker','bryant'],SH03:['wang-zhu','page'], SH04:['koiso-cao','clw','li-two-point-blowup'],
 SH05:['bccd','fik-p2-1'],SH06:['fik'],ST01:['bryant'],ST02:['hamilton-cigar','cao-steady'],ST03:['bryant'],
 EX01:['gaussian-shrinker'], EX02:['bryant'],EX03:['fik']
};
function also(d){
 const links=d.related||related[d.id]||[];
 if(!links.length)return '';
 return `<p class="also">${tr('Compare with','对比')} &nbsp;${links.filter(get).map(slug=>`<a href="#compare/${d.slug},${slug}">${displayTitle(get(slug))}</a>`).join(' &nbsp; · &nbsp; ')}</p>`;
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
 if(!/^SH0[1-6]$/.test(d.id))return '';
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

const kindName=k=>({einstein:tr('Einstein metrics','Einstein 度量'),shrinking:tr('Shrinkers','收缩型'),steady:tr('Steady solitons','稳态'),expanding:tr('Expanders','膨胀型')})[k];
const families={
 classic:['Basic models and products','基本模型与乘积'],
 rotational:['Surfaces and rotational symmetry','曲面与旋转对称'],
 kahler:['Kähler constructions','Kähler 构造'],
 cohom:['Bundles and cohomogeneity one','纤维丛与余齐性一'],
 cone:['Smoothing cones','锥的光滑化'],
 homogeneous:['Homogeneous spaces','齐性空间'],
 asymmetric:['Other constructions','其他构造']
};
const familyOf=d=>d.type==='shrinking'?d.group:d.family||({ST01:'rotational',ST02:'rotational',ST03:'kahler',EX01:'classic',EX02:'rotational',EX03:'kahler'}[d.id]||'asymmetric');
const groupsOf=type=>type==='shrinking'?Object.fromEntries(Object.entries(sections).filter(([k])=>!['steady','expanding'].includes(k))):type==='steady'?{...families,ricciflat:['Ricci-flat · constant potential','Ricci 平坦 · 常势函数'],asymmetric:['Flying wings and lower symmetry','飞翼与低对称构造']}:{...families,einstein:['Negative Einstein · constant potential','负 Einstein · 常势函数']};
// Navigation categories are disjoint. The soliton equation and editor still use its three signs.
const shelves=[...types,'einstein'];
const shelf=window.atlasShelf, trivial=d=>shelf(d)==='einstein';
const shelfGroup=d=>trivial(d)?({shrinking:'positive',steady:'zero',expanding:'negative'})[d.type]:familyOf(d);
const shelfGroups=type=>type==='einstein'?{positive:['Positive Einstein','正 Einstein'],zero:['Ricci-flat','Ricci 平坦'],negative:['Negative Einstein','负 Einstein']}:Object.fromEntries(Object.entries(groupsOf(type)).filter(([k])=>k!=='einstein'&&k!=='ricciflat'));
const familyName=d=>t(shelfGroups(shelf(d))[shelfGroup(d)]);
const classLink=(type,fam)=>'#atlas/'+type+(fam?'/'+fam:'');
const modelLink=d=>classLink(shelf(d),shelfGroup(d));
const shortTitle=d=>t(d.name).replaceAll('$','');
const crumbs=d=>`<span class="path"><a href="#atlas">${catalog()}</a> / <a href="#atlas/${shelf(d)}">${kindName(shelf(d))}</a> / <a href="${modelLink(d)}">${familyName(d)}</a>${d.branch?` / <a href="${modelLink(d)}/${d.branch}">${esc(t(branchAt(shelf(d),shelfGroup(d),d.branch).name))}</a>`:''}</span>`;
let directoryURL='#atlas', returnedFrom='', resultList=[];
const pageSize=40;
let queryTimer;
const filterKeys=['type','q','group','dim','compact','kahler','gradient','calc','ric','end','mode','topic','scope','evidence',...signKeys];
function encodeSearch(page=f.page){
 let path=f.type==='all'?'#atlas':classLink(f.type,f.group)+(f.branch?'/'+f.branch:'');
 let q=new URLSearchParams();
 for(const k of filterKeys.slice(2))if(k!=='group'&&f[k])q.set(k,f[k]);
 if(f.q)q.set('q',f.q);
 if(f.list)q.set('list','1');
 if(page>1)q.set('page',page);
 return path+(q.size?'?'+q.toString():'');
}
function fromAddress(){
 const [part,q]=location.hash.slice(1).split('?'),[,kind,fam,branch]=part.split('/');
 const p=new URLSearchParams(q||'');
 f=empty();f.type=shelves.includes(kind)?kind:'all';
 if(kind==='shrinking'&&fam==='einstein'){f.type='einstein';f.group='positive'}
 if(kind==='steady'&&fam==='ricciflat'){f.type='einstein';f.group='zero'}
 if(kind==='expanding'&&fam==='einstein'){f.type='einstein';f.group='negative'}
 if(f.type!=='all'&&fam&&Object.hasOwn(shelfGroups(f.type),fam))f.group=fam;
 if(branch&&branchAt(f.type,f.group,branch))f.branch=branch;
 for(const k of filterKeys.slice(2))if(k!=='group')f[k]=p.get(k)||'';
 if(f.ric==='semipositive')f.ric='nonnegative';
 f.q=p.get('q')||'';f.list=p.get('list')==='1';
 const page=Number(p.get('page'));
 if(Number.isSafeInteger(page)&&page>1)f.page=page;
 // A direct subject link should put the results on the first screen.
 filtersVisible=filterCount()!==0&&!subjectLabel();
}
function subjectLabel(){
 if(filterCount()!==1)return '';
 if(f.calc==='1')return tr('Interactive calculators','交互计算');
 if(f.compact==='true'||f.compact==='false')return compact({compact:f.compact==='true'});
 if(f.topic==='odeSystem')return tr('Curvature from ODEs','由常微分方程计算曲率');
 if(Object.hasOwn(terms,f.topic))return tr('Recorded property · ','已收录性质 · ')+t(terms[f.topic]);
 return '';
}
function submissionNotice(){
 const email='51255500054@stu.ecnu.edu.cn';
 return `<p class="submission">${tr('To suggest an example, email me at','如有希望收录的例子，欢迎来信至')} <a href="mailto:${email}" style="overflow-wrap:anywhere">${email}</a>${zh?'。':'.'}</p>`;
}
const countText=n=>n.toLocaleString('en-US');
function propertyIndex(){
 const field=(key,en,cn)=>['#atlas?topic='+key,en,cn];
 const groups=[
  ['Curvature and positivity','曲率与正性',[
   field('ricci','Ricci','Ricci 曲率'),field('sectional','Sectional','截面曲率'),field('operator','Operator','曲率算子'),field('pic','PIC','PIC')]],
  ['Spectra','谱与特征值',[
   field('spectrum','Spectral data','谱数据'),field('functionSpectrum','Functions','函数谱'),field('tensorSpectrum','Tensors','张量谱'),field('gap','Gap','谱隙')]],
  ['Stability and index','稳定性与指标',[
   field('stability','Stability results','稳定性结论'),field('index','Morse index','Morse 指标')]],
  ['Deformations and rigidity','变形与刚性',[
   field('nullity','Nullity','零度'),field('integrability','Integrability','可积性'),field('rigidity','Rigidity','刚性')]],
  ['Geometry at infinity','无穷远几何',[
   field('cone','Tangent cones','切锥'),field('tangent','Tangent flows','切流'),field('flim','𝔽-limits','𝔽 极限')]],
  ['Topology and symmetry','拓扑与对称性',[
   ['#atlas?compact=true','Compact','紧致'],['#atlas?compact=false','Noncompact','非紧'],
   ['#atlas/expanding/homogeneous','Homogeneous expanders','齐性膨胀子']]]
 ];
 return `<section class="home-section" aria-labelledby="properties"><h2 id="properties" tabindex="-1">${tr('Browse by property','按性质查找')}</h2>
 ${guideLinks()}<dl class="property-links">${groups.map(([en,cn,links])=>`<div><dt>${tr(en,cn)}</dt><dd>${links.map(([url,a,b])=>`<a href="${url}">${tr(a,b)}</a>`).join(' · ')}</dd></div>`).join('')}</dl></section>`;
}
function tablesIndex(){
 const odeCount=countText(data.filter(d=>facts(d).fields.odeSystem).length);
 const calcCount=countText(data.filter(hasCalc).length);
 const tables=[
  ['#fano','Toric Kähler–Ricci solitons','环面 Kähler–Ricci 孤立子','Complex dimensions 2–6, density, entropy and curvature','复维数 2 至 6，密度、熵与曲率'],
  ['#nil7','Seven-dimensional nilsolitons','七维幂零孤立子','Lie brackets, Ricci spectra and curvature operators','Lie 括号、Ricci 谱与曲率算子'],
  ['#nil8','Eight-dimensional nilsolitons','八维幂零孤立子','Lie brackets, Ricci spectra and coordinate curvatures','Lie 括号、Ricci 谱与坐标截面曲率'],
  ['#atlas?topic=odeSystem','Curvature from ODEs','由常微分方程计算曲率',odeCount+' entries with ODEs, including extrema and bounds',odeCount+' 个条目列有方程，部分给出极值与曲率界'],
  ['#atlas?calc=1','Interactive calculators','交互计算','Vary parameters and compute geometric quantities in '+calcCount+' entries',calcCount+' 个条目支持调整参数、计算几何量']
 ];
 return `<section class="home-section" aria-labelledby="tables"><h2 id="tables" tabindex="-1">${tr('Tables and calculations','专题表与计算')}</h2>
 <dl class="table-links">${tables.map(([url,en,cn,a,b])=>`<div><dt><a href="${url}">${tr(en,cn)}</a></dt><dd>${tr(a,b)}</dd></div>`).join('')}</dl></section>`;
}
function selectedComparisons(){
 const examples=[
  ['fik,bccd/stability','FIK &amp; BCCD','FIK 与 BCCD','Linear stability in real dimension four','实四维的线性稳定性'],
  ['bryant,hamilton-cigar,schafer-k3/limits','Bryant, Hamilton &amp; Schäfer','Bryant、Hamilton 与 Schäfer','Different tangent flows for the same tangent cone','同一切锥对应的不同切流'],
  ['complex-projective,sphere-product/deformation','Complex projective spaces and products of spheres','复射影空间与球面直积','Index, nullity and deformations','指标、零度与变形']
 ];
 return `<section class="home-section" aria-labelledby="selected"><h2 id="selected">${tr('Selected comparisons','比较示例')}</h2>
 <ul class="comparison-links">${examples.map(([path,en,cn,a,b])=>`<li><a href="#compare/${path}">${tr(en,cn)}</a><span>${tr(a,b)}</span></li>`).join('')}</ul></section>`;
}
function recentUpdates(){
 const entries=editor.recent();
 if(!entries.length)return '';
 return `<section class="home-section recent-updates" aria-labelledby="recent"><h2 id="recent">${tr('Recent updates','最近更新')}</h2>
 <ul>${entries.map(({slug,time,added})=>{
  const d=get(slug),day=new Date(time+8*3600000).toISOString().slice(0,10);
  const status=d.status==='candidate'||d.status==='unpublished'?` <small>· ${d.status==='candidate'?tr('unverified','待核验'):tr('unpublished','未发表')}</small>`:'';
  return `<li><time datetime="${day}" title="${tr('Beijing time','北京时间')} (UTC+8)">${day}</time><span>${added?tr('Added','新增'):tr('Updated','更新')}</span><div><a href="#${slug}">${displayTitle(d)}</a>${status}</div></li>`;
 }).join('')}</ul></section>`;
}
// Keep the title as a link. Each adjacent button controls only its own list.
let folded=new Set((pref('folded')||'').split(',').filter(k=>shelves.slice(1).includes(k)));
function updateShelves(){
 const all=document.getElementById('shelves-toggle');
 if(!all)return;
 const shut=shelves.slice(1).every(k=>folded.has(k));
 all.textContent=shut?tr('Expand all','全部展开'):tr('Collapse all','全部收起');
 for(const type of shelves.slice(1)){
  const panel=document.getElementById('shelf-'+type),button=document.getElementById('toggle-'+type);
  if(!panel||!button)continue;
  panel.hidden=folded.has(type);
  const label=(panel.hidden?tr('Expand ','展开'):tr('Collapse ','收起'))+kindName(type);
  button.setAttribute('aria-expanded',String(!panel.hidden));
  button.setAttribute('aria-label',label);
  button.title=label;
 }
}
function directory(){
 if(web)return web.home[+zh];
 return `<div class="directory">
 <div class="totals">
 <a href="#atlas?list=1"><strong>${countText(data.length)}</strong> ${tr('catalogue entries','主目录条目')}</a>
 <a href="#fano"><strong>${countText(window.FANO?.length??window.ATLAS_FANO_COUNT)}</strong> ${tr('toric Fano manifolds','环面 Fano 流形')}</a>
 <a href="#nil7"><strong>${countText(NilSeven.rows.length)}</strong> ${tr('7D nilsolitons','七维幂零孤立子')}</a>
 <button type="button" id="shelves-toggle" data-op="shelves" aria-controls="shelf-shrinking shelf-steady shelf-expanding shelf-einstein">${tr('Collapse all','全部收起')}</button>
 </div>
 <div class="shelves">${shelves.slice(1).map(type=>{
 const set=data.filter(d=>shelf(d)===type);
 const pending=set.filter(d=>shelfGroup(d)==='pending').length;
 return `<section><h2><a href="${classLink(type)}">${kindName(type)}</a><small>${set.length}</small>
 <button type="button" id="toggle-${type}" data-op="shelf" data-value="${type}" aria-expanded="true" aria-controls="shelf-${type}" aria-label="${tr('Collapse ','收起')+kindName(type)}"></button></h2>
 <div id="shelf-${type}">
 <ul>${Object.entries(shelfGroups(type)).filter(([key])=>key!=='pending').map(([key,name])=>{
  const n=set.filter(d=>shelfGroup(d)===key).length;
  return n?`<li><a href="${classLink(type,key)}">${t(name)}</a><span>${n}</span></li>`:'';
 }).join('')}</ul>${pending?`<p class="pending"><a href="${classLink(type,'pending')}">${tr('Awaiting verification','待核验例子')} (${pending})</a></p>`:''}</div></section>`
 }).join('')}</div>
 ${propertyIndex()}${tablesIndex()}${selectedComparisons()}${recentUpdates()}</div>`;
}
function branchAt(type,group,key){
 return web?.tree[type]?.groups[group]?.branches.find(b=>b.key===key);
}
function cataloguePath(){
 if(f.type==='all')return '';
 const link=(path,name)=>`<a href="${path}">${name}</a>`;
 const path=[link('#atlas',catalog())];
 const branch=branchAt(f.type,f.group,f.branch);
 const group=f.group&&t(shelfGroups(f.type)[f.group]);
 const index=web?.tree[f.type]?.groups[f.group]?.branches.length;
 const isList=f.list||filterCount()||f.q.trim();
 path.push(f.group||isList?link(classLink(f.type),kindName(f.type)):kindName(f.type));
 if(group)path.push(branch||index&&isList?link(classLink(f.type,f.group),group):group);
 if(branch)path.push(esc(t(branch.name)));
 return `<div class="listtitle">${path.join(' / ')}</div>`;
}
function browseFamilies(){
 const root=web?.tree[f.type];
 if(!root||f.branch||f.q.trim()||f.list||filterCount())return '';
 const family=root.groups[f.group],total=(family||root).count;
 if(family&&!family.branches.length)return '';
 const base=classLink(f.type,f.group);
 const title=f.type==='expanding'&&f.group==='homogeneous'?tr('Homogeneous expanders','齐性膨胀子'):family?t(shelfGroups(f.type)[f.group]):kindName(f.type);
 const rows=family?family.branches:Object.entries(shelfGroups(f.type)).filter(([k])=>root.groups[k]).map(([key,name])=>({key,name,...root.groups[key]}));
 const list=rows.map(({key,name,count,examples,branches})=>{
  const link=base+'/'+key;
  const children=branches?.length?branches.map(b=>`<a href="${link}/${b.key}">${esc(t(b.name))} <small>${b.count}</small></a>`):
   examples.map(([slug,pair,status])=>`<a href="#${slug}">${esc(t(pair))}${status==='candidate'?tr(' (unverified)','（待核验）'):status==='unpublished'?tr(' (unpublished)','（未发表）'):''}</a>`);
  return `<section class="family-row"><h3><a href="${link}">${esc(t(name))}</a> <small>${count}</small></h3><p>${children.join('<span aria-hidden="true"> · </span>')}</p></section>`;
 }).join('');
 let related='';
 if(f.type==='expanding'&&(!f.group||f.group==='homogeneous'))related=`<a href="#nil7">${tr('7D nilsolitons','七维幂零孤立子')}</a> · <a href="#nil8">${tr('8D nilsolitons','八维幂零孤立子')}</a>`;
 if(f.type==='shrinking'&&(!f.group||f.group==='closed'))related=`<a href="#fano">${tr('Toric Fano manifolds','环面 Fano 流形')}</a>`;
 return `<section class="browse-index" aria-labelledby="browse-title">
  <div class="browse-title"><h2 id="browse-title">${title}</h2><a href="${base}?list=1">${tr('View all '+total+' entries','列出全部 '+total+' 条')}</a></div>
  ${list}${related?`<p class="browse-related">${tr('Supplementary tables','相关附表')} &ensp; ${related}</p>`:''}
 </section>`;
}
function facets(rows){
 if(f.type!=='all'||rows.length<=pageSize)return '';
 const counts=new Map();
 for(const d of rows)counts.set(shelf(d),(counts.get(shelf(d))||0)+1);
 const query=new URLSearchParams(encodeSearch(1).split('?')[1]);
 query.set('list','1');
 const items=shelves.slice(1).filter(k=>counts.has(k)).map(k=>`<a href="#atlas/${k}?${esc(query.toString())}">${kindName(k)} <small>${counts.get(k)}</small></a>`);
 return items.length>=2?`<div class="browse-facets">${tr('By type','按类型')} &ensp; ${items.join(' &ensp; ')}</div>`:'';
}
function catalogue(replace=false){
 const head=cataloguePath();
 const einsteinNote=f.type==='einstein'?'<p class="einstein-note">'+tr('These entries have constant potential. The three groups are distinguished by the sign of the Einstein constant.','本栏只收录势函数为常数的平凡孤立子，按 Einstein 常数的符号分组。')+(f.group&&f.group!=='positive'?'':' <a href="#fano/ke">'+tr('Toric Kähler–Einstein table','环面 Kähler–Einstein 附表')+'</a>')+'</p>':'';
 $('#main').innerHTML=`${head}${einsteinNote}<div class="bar">
 <label class="search"><input type="search" id="find" value="${esc(f.q)}" placeholder="${f.type!=='all'?tr('Search this list','在本表中检索'):tr('Search by name, author or property','检索名称、作者或性质')}" aria-label="${tr('Search','检索')}"></label>
 ${button('filter',tr('Advanced filters','高级筛选')+'<span id="fc"></span>','','aria-controls="filters" aria-expanded="'+filtersVisible+'"')}
 <a id="showall" href="#atlas?list=1">${tr('All entries','全部条目')}</a>
 <span id="status" role="status"></span></div>
 <div id="filters" ${filtersVisible?'':'hidden'}>
 ${options('type',tr('Type','类型'),shelves.slice(1).map(k=>[k,kindName(k)]))}
 ${f.type==='all'?'':options('group',tr('Family','构造族'),Object.entries(shelfGroups(f.type)).filter(([k])=>web?web.tree[f.type]?.groups[k]:data.some(d=>shelf(d)===f.type&&shelfGroup(d)===k)).map(([k,p])=>[k,t(p)]))}
 <label>${tr('Real dimension','实维数')}<input data-filter="dim" id="real-dim" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${tr('Any','不限')}" value="${esc(f.dim)}"></label>
 ${options('compact',tr('Compactness','紧致性'),[true,false].map(v=>[String(v),compact({compact:v})]))}
 ${options('kahler','Kähler',[true,false,null].map(v=>[String(v),kahler({kahler:v})]))}
 ${options('gradient',tr('Soliton field','孤立子向量场'),[['yes',tr('Gradient','梯度')],['no',tr('General vector field','一般向量场')]])}
 <label>${tr('Curvature filters','曲率筛选范围')}<select data-filter="scope"><option value="">${tr('Include matching members','含满足条件的成员')}</option><option value="family" ${f.scope==='family'?'selected':''}>${tr('Whole family only','仅整族成立')}</option></select></label>
 ${options('evidence',tr('Source status','资料状态'),[['screened',tr('Exclude candidates, unpublished and flagged entries','排除候选、未发表和待核项')],['preprint',tr('Preprints','预印本')],['unpublished',tr('Unpublished','未发表')],['candidate',tr('Candidates','候选')]])}
 ${options('ric',tr('Ricci curvature','Ricci 曲率'),signChoices('ric',ricLabels))}
 ${signKeys.map(k=>options(k,t(signNames[k]),(k.startsWith('pic')?[[ 'atleast',tr('Weak or strict','满足弱条件（含严格）')]]:[]).concat(signChoices(k,scales[k])))).join('')}
 ${options('end',tr('Geometry at infinity','无穷远几何'),choices(endLabels))}
 ${options('mode',tr('Stability result','稳定性结论'),choices(stabilityLabels))}
 ${options('topic',tr('Recorded property','已有性质'),handbook().flatMap(s=>s.keys.map(k=>[k,(AtlasODE.keys.includes(k)?'ODE · ':'')+t(terms[k])])))}
 ${options('calc',tr('Interactive calculation','交互计算'),[['1',tr('Available','可计算')]])}
 <button data-op="reset">${tr('Reset all','全部重置')}</button></div>
 <p id="subject-label" hidden></p>
 <div id="results"></div><div id="tray"></div>`;
 const find=$('#find');
 if(web)find.onfocus=()=>{
  // Start the index and formula assets while typing. Wait for a query before retrieving full text.
  web.index().catch(()=>{}); web.typeset();
 };
 let composing=false;
 const search=()=>{
   ++revision;
   clearTimeout(queryTimer);
   queryTimer=setTimeout(()=>{
     f.q=find.value;f.page=1;
     results(true);
   },110);
 };
 find.oncompositionstart=()=>{++revision;composing=true;clearTimeout(queryTimer)};
 find.oncompositionend=()=>{composing=false;search()};
 find.oninput=e=>{if(!composing&&!e.isComposing)search()};
 document.querySelectorAll('[data-filter]').forEach(el=>el.onchange=()=>{
   f.q=find.value;f.page=1;
   const k=el.dataset.filter;f[k]=k==='dim'?el.value.trim():el.value;
   if(k==='type'||k==='group'){f.branch='';f.list=true;if(k==='type'){if(!f.type)f.type='all';f.group=''}catalogue(true)}
   else results(true);
 });
 const dim=$('#real-dim');
 dim.oninput=()=>{clearTimeout(queryTimer);queryTimer=setTimeout(()=>{f.dim=dim.value.trim();f.page=1;results(true)},180)};
 dim.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();dim.onchange()}};
 results(replace);tray();
}
function pick(d,full=false){
 return `<label class="pick"><input type="checkbox" data-op="pick" data-slug="${d.slug}" ${chosen.includes(d.slug)?'checked':''} aria-label="${compare()} · ${esc(shortTitle(d))}">${full?'<span>'+compare()+'</span>':''}</label>`;
}
function section(type,key,set,offset) {
 if(!set.length)return '';
 const name=t(branchAt(type,key,f.branch)?.name||shelfGroups(type)[key]);
 const label=f.type==='all'?kindName(type)+' · '+name:name;
 return `<section class="group">
 <div class="row head"><h2>${f.group?name:`<a href="${classLink(type,key)}">${label}</a>`}</h2><span>${tr('Manifold','流形')}</span><span>${tr('Dimension','实维数')}</span><span>${tr('Compact','紧致')}</span><span>${compare()}</span></div>
 <ol start="${offset+1}" style="counter-reset:idx ${offset}">${set.map(d=>`<li class="row item"><a href="#${d.slug}${curvatureMatch(d)?.scope==='member'?'/parameters':''}">${displayTitle(d)}${d.status==='candidate'?' *':d.status==='unpublished'?tr(' · unpublished',' · 未发表'):''}${d.status==='preprint'?tr(' · preprint',' · 预印本'):''}${facts(d).needsVerification?.length?tr(' · verification pending',' · 有性质待核实'):''}${memberLabel(d)}</a><span class="space">${math(d.spaceTex.split(/,\\q+uad/)[0].replace(/\\operatorname\{Tot\}/g,'').replace(/\\longrightarrow/g,'\\to'))}</span><span class="dim">${math(dimension(d).split(',')[0])}</span><span class="compact"><span>${compactNum(d)}</span><span>${compact(d)}</span></span>${pick(d)}</li>`).join('')}</ol></section>`;
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2010-\u2015\s·_-]/g,'');
function searchText(d){
 if(web){
  return web.meta.get(d.slug).summary;
 }
 return norm([d.id,d.slug,...d.name,d.space,d.authors,d.extensionBy,d.submittedBy,d.recordedBy,d.creditDate,d.status,statusName(d),d.keywords,trivial(d)?'Einstein constant potential 常势函数':'',d.symmetry,d.type,...d.summary,...d.metric,...shelfGroups(shelf(d))[shelfGroup(d)],...Object.values(facts(d).fields).flat(),...Object.values(mergedBriefs(d,facts(d))).flat(),...facts(d).sources.map(s=>s.label),...Object.keys(facts(d).fields).flatMap(k=>terms[k]||[]),...ricLabels[facts(d).ric],...signKeys.flatMap(k=>signValue(facts(d),k)==='unlisted'?[]:[...signNames[k],...scales[k][signValue(facts(d),k)]]),facts(d).fields.scalar?'数量曲率':'',...tags(d).flatMap(k=>stabilityLabels[k])].join(' '));
}
function pagination(page,pages){
 if(pages<2)return '';
 const link=(to,label)=>to===page||to<1||to>pages
  ?`<span aria-disabled="true">${label}</span>`
  :`<a href="${esc(encodeSearch(to))}">${label}</a>`;
 return `<div class="catalogue-pages" role="navigation" aria-label="${tr('Result pages','检索结果分页')}">
  ${link(1,tr('First','首页'))}${link(page-1,tr('Previous','上一页'))}
  <span aria-current="page">${tr('Page '+page+' of '+pages,'第 '+page+' / '+pages+' 页')}</span>
  ${link(page+1,tr('Next','下一页'))}${link(pages,tr('Last','末页'))}</div>`;
}
function results(replace=false){
 const stamp=++revision;
 clearTimeout(queryTimer);
 if(web)$('#notice').textContent='';
 const address=encodeSearch();
 if(replace){
  const onSection=['#atlas/properties','#atlas/tables'].includes(location.hash);
  history.replaceState(null,'',address);
  if(onSection)nav('atlas');
 }
 directoryURL=address;
 const subject=subjectLabel();
 $('#subject-label').hidden=!subject;
 $('#subject-label').textContent=subject;
 if(f.dim&&(!/^[0-9]+$/.test(f.dim)||!/[1-9]/.test(f.dim))){
  resultList=[];$('#results').innerHTML='';$('#status').hidden=false;$('#status').textContent=tr('Enter a positive integer.','请输入正整数维数。');return;
 }
 const list=f.list||!!filterCount()||f.q.trim()||f.type!=='all';
 $('#fc').textContent=filterCount()?' ('+filterCount()+')':'';
 $('#showall').hidden=!!list;
 $('#status').hidden=!list;
 if(!list){resultList=[];$('#results').innerHTML=directory();updateShelves();return}
 const browse=browseFamilies();
 if(browse){resultList=[];$('#status').hidden=true;$('#results').innerHTML=browse;return}
 const needsTable=web&&/^(?:[\d(]|Gong\s*[\d(]|nil8\s*\d|Kad[ıi]o[gğ]lu\s*\d)/i.test(f.q.trim())&&typeof NilEight==='undefined';
 if(web)web.typeset();
 if(web&&(!web.indexReady||needsTable)){
  $('#status').textContent=tr('Loading catalogue…','正在载入目录…');
  const loading=[web.index()];
  if(needsTable)loading.push(web.tables());
  Promise.all(loading).then(()=>{
   if(stamp!==revision)return;
   results();
  }).catch(e=>{if(stamp===revision)loadError(e,'#results')});
  return;
 }
 const parts=f.q.trim().split(/\s+/).map(norm);
 const searchKey=JSON.stringify([zh,parts]);
 const matches=web?.lastSearch?.key===searchKey?web.lastSearch.matches:null;
 const searching=web&&f.q.trim()&&!matches;
 if(searching)web.search(parts,+zh).then(found=>{
  if(stamp!==revision)return;
  web.lastSearch={key:searchKey,matches:found};
  results();
 }).catch(e=>{
  if(stamp!==revision)return;
  $('#status').innerHTML=tr('Quick matches only. ','仅显示快速匹配。')+button('retry-search',tr('Retry full text','重试全文检索'));
  console.warn(e);
  if(web)web.recover();
 });
 let partial=false;
 const dimensionFits=d=>{
  const hit=fits(d,f.dim);
  if(hit===null)partial=true;
  return hit;
 };
 const rows=data.filter(d=>(f.type==='all'||shelf(d)===f.type)&&(!f.group||shelfGroup(d)===f.group)&&(!f.branch||d.branch===f.branch)&&(!f.dim||dimensionFits(d))&&
   (!f.calc||hasCalc(d))&&(!f.gradient||f.gradient===(d.gradient===false?'no':'yes'))&&(!f.topic||Object.hasOwn(facts(d).fields,f.topic)||!!flagsFor(facts(d),f.topic,false))&&
   curvatureMatch(d)&&(!f.end||facts(d).end===f.end)&&(!f.mode||tags(d).includes(f.mode))&&
   (!f.q.trim()||(matches?matches.has(d.slug):parts.every(q=>searchText(d).includes(q)))));
 const query=norm(f.q),rank=new Map();
 if(query){
  for(const d of rows){
   const names=d.name.map(norm);
   rank.set(d,norm(d.slug)===query?0:names.includes(query)?1:
     norm([d.slug,...d.name].join(' ')).includes(query)?2:3);
  }
  rows.sort((a,b)=>rank.get(a)-rank.get(b));
 }
 $('#status').innerHTML=(searching?tr('Searching full text…','正在检索全文…'):tr(rows.length+' entries',rows.length+' 个条目'))+' &nbsp; '+button('reset',tr('Reset','重置'));
 if(partial)$('#status').innerHTML+=' · '+tr('Partial results. Some factor tests for this large dimension are inconclusive.','结果不全，部分例族在该大维数下的因子判定未完成。');
 // Keep the complete ordering for the previous and next links in each entry.
 const pages=Math.max(1,Math.ceil(rows.length/pageSize)),page=Math.min(f.page,pages);
 const pager=pagination(page,pages),start=(page-1)*pageSize,end=start+pageSize;
 const groups=new Map();
 for(const d of rows){
  const id=shelf(d)+'/'+shelfGroup(d);
  if(!groups.has(id))groups.set(id,[]);
  groups.get(id).push(d);
 }
 // Rank entire families by their best match so an exact slug always opens on page one.
 const ordered=[];
 for(const type of shelves.slice(1))for(const key of Object.keys(shelfGroups(type))){
  const set=groups.get(type+'/'+key);
  if(set)ordered.push({type,key,set});
 }
 if(query)ordered.sort((a,b)=>rank.get(a.set[0])-rank.get(b.set[0]));
 resultList=[];
 let content='';
 for(const {type,key,set} of ordered){
  const base=resultList.length,offset=Math.max(0,start-base);
  if(base<end&&base+set.length>start)content+=section(type,key,set.slice(offset,end-base),offset);
  resultList.push(...set);
 }
 if(resultList.slice(start,end).some(d=>d.status==='candidate'))content+=`<p class="note">* ${tr('Proposed example, unverified.','候选例子，尚待核验。')}</p>`;
 $('#results').innerHTML=rows.length?facets(rows)+pager+content+pager:searching?'':`<div class="empty"><h2>${tr('No recorded match','暂无匹配记录')}</h2><p>${tr('A missing record does not imply nonexistence.','没有匹配记录不能推出不存在。')}</p>${button('reset',tr('Reset search and filters','清除搜索与筛选'))}</div>`;
 if((f.type==='expanding'||f.type==='all')&&!f.branch&&(!f.group||f.group==='homogeneous')&&!f.compact&&!f.kahler&&!f.evidence&&!f.gradient&&!f.topic&&!f.mode&&!f.ric&&!f.end&&!f.calc&&(!f.dim||+f.dim===7)&&!signKeys.some(k=>f[k])){
  const q=f.q.trim(),raw=q.replace(/^[\s(]*Gong\s*/i,'');
  const hits=/^[\d(][A-Za-z0-9()= −-]+$/.test(raw)?NilSeven.rows.filter(r=>NilSeven.match(raw,r)):[];
  if(hits.length||(!q&&f.type==='expanding'&&f.group==='homogeneous')){
   const more=hits.length&&hits.length<=9?hits.map(r=>`<a href="${NilSeven.slug(r)}">${NilSeven.tag(r)}</a>`).join(' · '):'';
   const entry=`<p class="nil-link"><a href="#nil7">${tr('Seven-dimensional nilsolitons','七维幂零孤立子')}</a>${more?' &ensp; '+more:''}</p>`;
   if(hits.length&&!rows.length){$('#results').innerHTML=entry;$('#status').innerHTML=tr('Supplementary table','附表')+' &nbsp; '+button('reset',tr('Reset','重置'))}
   else $('#results').insertAdjacentHTML('afterbegin',entry);
  }
 }
 if((f.type==='expanding'||f.type==='all')&&!f.branch&&(!f.group||f.group==='homogeneous')&&!f.compact&&!f.kahler&&!f.evidence&&!f.gradient&&!f.topic&&!f.mode&&!f.ric&&!f.end&&!f.calc&&(!f.dim||+f.dim===8)&&!signKeys.some(k=>f[k])){
  const q=f.q.trim(),key=q.replace(/^(?:nil8|Kadıoğlu|Kadioglu)\s*/i,'');
  const hits=/^\d+\.\d+$/.test(key)?NilEight.rows.filter(r=>r.key===key):[];
  const table=/^(?:nil8|Kadıoğlu|Kadioglu|8d nilsolitons?|eight-dimensional nilsolitons?|八维幂零孤立子?)$/i.test(q);
  if(table||hits.length||(!q&&f.type==='expanding'&&f.group==='homogeneous')){
   const more=hits.length&&hits.length<=9?hits.map(r=>`<a href="#nil8/${r.key}">${r.key}</a>`).join(' · '):'';
   const entry=`<p class="nil-link"><a href="#nil8">${tr('Eight-dimensional nilsolitons','八维幂零孤立子')}</a>${more?' &ensp; '+more:''}</p>`;
   if((hits.length||table)&&!rows.length){$('#results').innerHTML=entry;$('#status').innerHTML=tr('Supplementary table','附表')+' &nbsp; '+button('reset',tr('Reset','重置'))}
   else $('#results').insertAdjacentHTML('afterbegin',entry);
  }
 }
}
function tray(){
 if(!$('#tray'))return;
 $('#tray').hidden=!chosen.length;
 $('#tray').innerHTML=`<span>${tr('Selected','已选')} ${chosen.length} / 3</span>
 <button data-op="clear">${tr('Clear','清空')}</button><a href="#compare/${chosen.join(',')}">${compare()} </a>`;
}
const back=()=>`<a class="back" href="${esc(directoryURL)}">${directoryURL==='#atlas'?catalog():tr('Back to results','返回检索结果')}</a>`;
const eq=d=>({shrinking:'1/2',steady:'0',expanding:'−1/2'})[d.type];
const properties=()=>[
 [tr('Manifold','流形'),d=>math(d.spaceTex)],
 [tr('Real dimension','实维数'),d=>d.originalDim?math(d.originalDim)+' &ensp; '+tr('with extensions','含推广')+' '+math(dimension(d)):math(dimension(d))],
 [tr('Symmetry','对称群'),d=>d.symmetry==='Left translations'?tr('Left translations','左平移群'):textMath(d.symmetry)],
 [tr('Compact','紧致'),d=>compactNum(d)],
 ['Kähler',kahler],['λ',eq],[tr('Field','向量场'),d=>d.gradient===false?(d.family==='homogeneous'&&facts(d)?.ric==='mixed'?tr('Non-gradient','非梯度'):tr('General','一般')):tr('Gradient','梯度')]
];
function caption(d){
 switch(d.id) {
 case 'SH01':case 'EX01':return tr('Graph of the potential in dimension two','二维势函数图像');
 case 'SH03':case 'SH04':return tr('Affine potential above the moment polygon','矩多边形上的仿射势函数');
 case 'ST01':return tr('Surface of revolution of the cigar metric','雪茄度量的旋转曲面');
 default:return tr('Schematic illustration','几何示意图');
 }
}
function nilTables(d){
 const link={'closed-g2-n4':['nil7/257A','257A'],'closed-g2-n12':['gong-147e1','147E1 (t = 2)'],'gong-147e1':['closed-g2-n12','N₁₂ (t = 2)'],'nil-seven-qrs':['nil7/1357QRS1-m1','1357QRS1 (t = −1)']}[d.slug];
 if(!link&&!['gong-1357s','gong-147e'].includes(d.slug))return '';
 return `<p class="nil-link"><a href="#nil7">${tr('Seven-dimensional nilsolitons','七维幂零孤立子')}</a>${link?' · <a href="#'+link[0]+'">'+link[1]+'</a>':''}</p>`;
}
// Split long articles before rendering mathematics. The original field anchors
// still open the relevant chapter; unknown legacy anchors use the full reader.
const chaptered=new WeakMap();
function longArticle(d){
 if(!chaptered.has(d))chaptered.set(d,new TextEncoder().encode(JSON.stringify([d,facts(d)])).length>=30000);
 return chaptered.get(d);
}
function articlePlan(d,sections,target){
 const r=facts(d),chapters=[],derivations=[];
 const overview={...sections[0],title:tr('Overview','概览'),anchor:'',keys:['geometry','metric',...(d.compact?['volume']:[])]};
 chapters.push(overview);
 const pending=new Set(AtlasODE.keys.filter(k=>k!=='odeSource'&&r.fields[k]));
 if(pending.size>=12){
  const labels=['bounds','turns','orbits','minima','oscillation'];
  derivationGroups().forEach(([title,group],i)=>{
   const subset=group.split(' ').filter(k=>pending.delete(k));
   if(subset.length)derivations.push({id:'curvature',title,ode:true,anchor:'ode-'+labels[i],keys:subset,subset});
  });
 }
 for(const sec of sections.slice(1,-1)){
  const keys=sec.keys.filter(k=>(k!=='volume'||!d.compact)&&(!AtlasODE.keys.includes(k)||k==='odeSource'||pending.has(k))&&(r.fields[k]||flagsFor(r,k,false)));
  if(sec.id==='curvature'){
   if(Calculator.has(d.slug)||WarpedLab.has(d.slug)||labSlugs.includes(d.slug))keys.push('calculator');
   if(/^SH0[3-6]$/.test(d.id))keys.push('mean');
  }
  if(sec.id==='asymptotics'&&!d.compact&&(d.avr||volumeRatio[d.id]))keys.push('avr');
  if(sec.id==='entropy'&&/^SH0[1-6]$/.test(d.id))keys.push('density');
  if(sec.id==='spectrum'&&['SH01','SH02','EX01'].includes(d.id))keys.push('spectrum');
  if(keys.length)chapters.push({...sec,keys,subset:[...pending]});
 }
 const last=sections.at(-1);
 chapters.push(last);
 const all={title:tr('Full article','全文'),anchor:'full',keys:[]};
 chapters.push(all);
 const active=!target||target==='parameters'?overview:[...chapters,...derivations].find(c=>c.anchor===target||c.keys.includes(target))||all;
 const link=c=>`<a href="#${d.slug}${c.anchor?'/'+c.anchor:''}"${active===c?' aria-current="page"':''}>${c.title}</a>`;
 const html=`<div class="contents article-contents" role="navigation" aria-label="${tr('Article sections','条目目录')}">
 ${chapters.map(link).join('')}
 <button type="button" data-op="unfold" aria-expanded="false">${tr('Expand all','全部展开')}</button>
 ${derivations.length?`<div class="ode-topics"><span>${tr('ODE analysis','ODE 分析')}</span>${derivations.map(link).join('')}</div>`:''}
 </div>`;
 return {chapter:active===all?null:active,html,limits:chapters.some(c=>c.id==='limits')};
}
function detail(d,target){
 const set=resultList.includes(d)?resultList:data.filter(x=>shelf(x)===shelf(d)&&shelfGroup(x)===shelfGroup(d)&&(!d.branch||x.branch===d.branch));
 const next=set[set.indexOf(d)+1],prev=set[set.indexOf(d)-1],picture=/^(SH0[1-6]|ST0[1-3]|EX0[1-3])$/.test(d.id);
 const sections=handbook(d),first=sections[0],last=sections.at(-1);
 const plan=longArticle(d)?articlePlan(d,sections,target):null;
 const chapter=plan?.chapter;
 const geometry=!chapter||chapter.id==='geometry';
 const pages=propertySections(d,facts(d),false,chapter);
 const backList=resultList.includes(d)&&directoryURL!=='#atlas'?`<a href="${esc(directoryURL)}">${tr('Back to results','返回检索结果')}</a>`:crumbs(d);
 $('#main').innerHTML=`<div class="reader" data-slug="${d.slug}"${plan?' data-chapters="true"':''}>
 <div class="breadcrumb">${backList}${pick(d,true)}</div>
 <section class="heading ${d.type} ${picture?'':'nofigure'}"><div><div class="key">${category(d)} ${trivial(d)?tr(' · constant potential',' · 常势函数'):''} ${statusName(d)?' · '+statusName(d):''}</div>
 <h1>${displayTitle(d)}</h1>${creditsHTML(d)}
 <p>${textMath(t(d.summary))}</p></div>
 ${picture?`<figure><canvas id="drawing" aria-hidden="true"></canvas><figcaption>${caption(d)}</figcaption></figure>`:''}</section>
 <section class="text handbook">
 ${plan?.html||contents(d.slug,[first,...pages,last])}
 ${facts(d).guideTopics?.length?guideLinks('',d.slug,facts(d).guideTopics):''}
 ${caseTable(d,target)}
 ${geometry?`${sectionTitle(first,d.type==='shrinking'&&!(plan?.limits??pages.some(p=>p.id==='limits'))?` <a class="how" href="#notes/limits">${tr('Tangent flow','无穷远切流')}</a>`:'')}
 <dl class="facts">${properties().map(([k,v])=>`<div><dt>${k}</dt><dd>${v(d)}</dd></div>`).join('')}</dl>
 <div id="field-metric"><p>${argumentHTML(t(d.metric))}</p>${d.formula&&!t(d.metric).includes("$"+d.formula+"$")?`<div class="eq">${math(d.formula,true)}</div>`:''}</div>
 ${d.compact?fieldRows(d,facts(d),['volume'],false):''}`:''}
 ${pages.map(s=>s.html).join('')}
 ${geometry?nilTables(d)+also(d):''}
 ${!chapter||chapter.id==='sources'?`${sectionTitle(last)}${citeConstruction(d)}
 <ol class="refs">${sources(d).map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a> ${paperLink(r)}</li>`).join('')}</ol>`:''}
 ${plan&&chapter?.id!=='geometry'?`<p class="article-return"><a href="#${d.slug}">${tr('Back to overview','返回概览')}</a></p>`:''}</section>
 <div class="breadcrumb neighbours">${prev?`<a href="#${prev.slug}">‹ ${displayTitle(prev)}</a>`:'<span></span>'}${next?`<a href="#${next.slug}">${displayTitle(next)} ›</a>`:''}</div></div>`;
 
 if(picture)Figures.draw($('#drawing'),d.id,d.type);
 if($('#compute')){
  if(Calculator.has(d.slug)) Calculator.mount($('#compute'),d,zh);
  if(WarpedLab.has(d.slug))WarpedLab.mount($('#compute'),d.slug,zh);
  if(labSlugs.includes(d.slug))renderLab(d);
 }
 connectNumbers(d);
  refreshUnfold();
}

function comparison(){
 const rows=chosen.map(get);
 const k=3;
 const metrics=[
  [tr('Type','类型'),category],...properties(),
  ['AVR',d=>d.avr?math(d.avr):volumeRatio[d.id]?math(volumeRatio[d.id]):'—']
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
 const parts=handbook(),keysOf=id=>parts.find(s=>s.id===id).keys;
 const topics={
  all:[tr('All properties','全部性质'),parts.flatMap(s=>s.keys)],
  ode:[tr('Curvature calculations via ODEs','由常微分方程计算曲率'),AtlasODE.keys],
  curvature:[tr('Curvature','曲率'),[...curvKeys,...decayKeys]],
  asymptotics:[tr('Asymptotic Geometry','渐近几何'),keysOf('asymptotics')],
  limits:[tr('Tangent flows and 𝔽-limits','无穷远切流与 𝔽 极限'),['cone',...flowKeys]],
  entropy:[tr('Entropy','熵'),keysOf('entropy')],
  spectrum:[tr('Spectrum','谱'),keysOf('spectrum')],
  stability:[tr('Stability','稳定性'),keysOf('stability')],
  deformation:[tr('Index, deformations and rigidity','指标、变形与刚性'),['index','fullIndex',...keysOf('deformations')]],
  extensions:[tr('Extensions of this construction','同法推广'),keysOf('extensions')],
  applications:[tr('Applications','应用'),['use']]
 };
 if(!rows.some(d=>keysOf('extensions').some(k=>facts(d).fields[k])))delete topics.extensions;
 const current=Object.hasOwn(topics,compareTopic)?compareTopic:'all';
 const keys=topics[current][1].filter(key=>rows.some(d=>facts(d).fields[key]));
 const head=current==='all'?metrics:current==='asymptotics'?metrics.filter((_,i)=>[2,6,8].includes(i)):current==='entropy'?metrics.filter(([name],i)=>[2,6].includes(i)||name===math('\\Theta')||name===math('\\nu')):current==='curvature'?metrics.filter(([name],i)=>[2,6].includes(i)||name===math('R_{\\max}')||name===math('\\langle R\\rangle_f')):metrics.filter((_,i)=>i===0||i===2||i===6);
 const flags=current==='all'||current==='curvature'?['ric',...signKeys].filter(k=>rows.some(d=>tagValue(d,k)!=='unlisted')).map(k=>[tagName(k),d=>tagText(d,k)]):[];
 const attribution=keys.some(k=>keysOf('extensions').includes(k))?[
  [tr('Original construction','原始构造'),d=>esc(d.manuscript&&d.authors===d.manuscript.name?t(d.manuscript.discoverer):(d.authors||'—'))],
  [tr('Extension by','推广者'),d=>esc(d.extensionBy||'—')]
 ]:[];
 const fields=[...head,...attribution,...flags,...keys.map(key=>[key==='volume'?tr('Volume','体积'):((AtlasODE.keys.includes(key)&&key!=='odeSource')?tr('Atlas derivation · ','本站推导 · '):'')+t(terms[key]),d=>statement(d,key,true)+evidenceNote(d,key)])];
 const preset=(ids,label)=>`<a href="#compare/${ids}">${label}</a>`;
 $('#main').innerHTML=`<div class="comparison">${back()}<h1>${compare()}</h1>
 <div class="comparebar">${rows.length<3?`<label><select id="add" aria-label="${tr('Add a soliton','添加孤立子')}"><option value="">＋ ${tr('Add a soliton','添加孤立子')}</option>${data.filter(d=>!chosen.includes(d.slug)).map(d=>`<option value="${d.slug}">${esc(shortTitle(d))}</option>`).join('')}</select></label>`:''}
 ${rows.length?`<select id="topic" aria-label="${tr('Property','性质')}">${Object.entries(topics).map(([v,[label]])=>`<option value="${v}" ${current===v?'selected':''}>${label}</option>`).join('')}</select>${button('clear',tr('Clear','清空'))}`:''}</div>
 ${!rows.length?`<section class="examples"><h2>${tr('Choose up to three solitons','最多可选择三个孤立子')}</h2>
 <ul>
 <li><a href="#compare/bryant,hamilton-cigar,schafer-k3/limits">Bryant, Hamilton &amp; Schäfer</a> &nbsp;${tr('Which tangent flows can share the same spatial cone?','相同空间切锥可以对应哪些不同切流？')}</li>
 <li><a href="#compare/koiso-cao,complex-projective,sphere-product/curvature">Koiso–Cao, ℂP² &amp; S² × S²</a> &nbsp;${tr('How do curvature conditions differ among these four-dimensional examples?','这些四维例子的曲率条件有何差异？')}</li>
 <li>${preset('fik,bccd','FIK &amp; BCCD')} &nbsp; ${tr('How do two noncompact Kähler surfaces differ at infinity?','两个非紧 Kähler 曲面在无穷远处有什么区别？')}</li>
 <li>${preset('koiso-cao,wang-zhu','Koiso–Cao &amp; Wang–Zhu')} &nbsp; ${tr('Which curvature averages and entropy values can be computed from the polygon?','从矩多边形能算出哪些曲率平均值和熵？')}</li>
 <li>${preset('hamilton-cigar,bryant,cao-steady','Hamilton, Bryant &amp; Cao')} &nbsp; ${tr('How does volume grow in the three steady models?','三种稳态模型的体积增长有何不同？')}</li>
 <li>${preset('cigar-product,steady-cigar-line',tr('Two products with a cigar factor','两个含雪茄因子的直积'))} &nbsp; ${tr('Compare their Ricci eigenvalues and growth rates.','比较 Ricci 特征值和体积增长阶。')}</li>
 <li>${preset('heisenberg-expander,sol-three-expander',tr('Heisenberg and Sol','Heisenberg 与 Sol'))} &nbsp; ${tr('Compare two homogeneous expanders in dimension three (m = 1).','比较两个三维齐性膨胀子，取 m = 1。')}</li>
 <li>${preset('gaussian-shrinker,gaussian-expander',tr('The two Gaussian solitons','两种高斯孤立子'))} &nbsp; ${tr('How does changing the sign of the potential affect the spectrum?','势函数变号后谱如何改变？')}</li>
 </ul></section>`:`
 <p class="note">${tr('A dash means not listed or not applicable. References are numbered separately for each column.','横线表示本表未列出或该项不适用。每一列的文献独立编号。')} ${rows.some(d=>d.id==='SH02')?tr('Cylinder density and curvature values use k = 3.','圆柱的密度与曲率数值采用 k = 3。'):''} <a href="#notes">${methods()}</a></p>
 <div class="scroll" tabindex="0"><table><thead><tr><th></th>${rows.map(d=>`<th scope="col"><a href="#${d.slug}">${displayTitle(d)}</a>
 <button data-op="pick" data-slug="${d.slug}" aria-label="${tr('Remove','移除')} ${esc(shortTitle(d))}">×</button></th>`).join('')}</tr></thead>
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
 $('#main').innerHTML=`<div class="reader prose">${back()}<h1>${tr('About the atlas','关于本站')}</h1>
 <p>Atlas of Ricci Solitons · ${tr('Version 1.0 · maintained by Wen-Qi Li','1.0 版 · Wen-Qi Li 维护')}</p>
 <p class="note"><a href="#notes/scope">${tr('Coverage','收录范围')}</a> · <a href="#notes/normalization">${tr('Normalization','归一化')}</a> · <a href="#notes/curvature">${tr('Curvature','曲率')}</a> · <a href="#notes/limits">${tr('Limits at infinity','无穷远极限')}</a> · <a href="#notes/index">${tr('Index and nullity','指标与零度')}</a> · <a href="#notes/citation">${tr('How to cite','引用方式')}</a> · <a href="#notes/terms">${tr('Terms of use','使用条款')}</a> · <a href="#notes/credits">${tr('Submissions','投稿')}</a></p>
 ${scopeText()}
 <h2 id="field-citation">${tr('How to cite','引用方式')}</h2>
 <p>Wen-Qi Li, <cite>Atlas of Ricci Solitons</cite>, ${tr('version 1.0','1.0 版')}, <a href="${home}ricci-soliton-atlas/">${home}ricci-soliton-atlas/</a>.</p>
 <p>${tr('Give the entry, property, direct link and access date. Cite the original sources for constructions and theorems. Identify atlas derivations separately.','请注明条目、性质、直达链接及访问日期。构造与定理请引用原始文献，本站推导请单独说明。')} <a href="${repo}/blob/main/CITATION.cff">CITATION.cff</a></p>
 ${web&&/^[a-f0-9]{40}$/.test(window.ATLAS_SEED.release)?`<p>${tr('Current revision','当前修订')} <a href="${repo}/tree/${window.ATLAS_SEED.release}">${window.ATLAS_SEED.release.slice(0,10)}</a></p>`:''}
 <h2 id="field-terms">${tr('Terms of use','使用条款')}</h2>
 <p>${tr('You may cite individual data with attribution for noncommercial research and teaching. Commercial use requires prior written permission. Copying the site framework, mirroring the site or redistributing the catalogue without permission is prohibited. Third-party rights and rights under applicable law and platform terms are unaffected.','允许在非商业研究和教学中注明出处引用单项数据。商业用途须事先取得书面许可。未经许可，禁止照搬网站框架、克隆或镜像网站、搬运或再分发图谱。第三方权利以及法律和平台条款赋予的权利不受影响。')} <a href="${repo}/blob/main/LICENSE.txt">${tr('Full terms','完整条款')}</a></p>
 <p>${tr('For corrections include the link, the statement in question and a source or calculation. For commercial use describe your project.','勘误请附直达链接、需更正的结论及文献或计算依据。商业使用请说明项目和用途。')} <a href="mailto:51255500054@stu.ecnu.edu.cn">51255500054@stu.ecnu.edu.cn</a></p>
 <h2 id="field-credits">${tr('Submissions and attribution','投稿与署名')}</h2>
 ${submissionNotice()}
 <p>${tr('Send the maintainer the agreed names of the constructors in order, a public description, a normalization, and the argument for existence and completeness. Specify which parts may appear online. The submitter can be credited separately. “Entered by” credits the person who recorded the calculations. Atlas derivations are presented without any claim of priority.','请将构造者的约定署名及次序、可公开的描述、归一化，以及存在性和完备性依据交给维护者，并指明哪些部分可以上网。投稿人可另行署名。“录入者”指将计算结果整理入库的人。本站推导不主张首创。')}</p>
 <p><a href="https://github.com/WQLie/ricci-soliton-manuscripts" target="_blank" rel="noopener">${tr('Public manuscript archive','未发表文稿公开库')}</a> · ${tr('References link to the exact PDF revision used in each entry.','条目引用指向所据 PDF 的具体版本。')}</p>
 <p>${tr('An unpublished construction can be listed with permission and cited by its entry link. The date records communication to the atlas. The verification label records whether an independent check has been reported. Neither establishes priority or peer review.','未发表的构造经授权可收录，并可引用条目链接。来稿日期记录向本站提供材料的时间，核验标签记录是否已有独立检查。两者均不裁定优先权，也不代表同行评审。')}</p>
 <p>${tr('Use private correspondence for confidential material. The repository and its history are public. Editor drafts are stored locally in the current browser.','保密材料请通过私人通信交给维护者。仓库及其历史公开，录入草稿保存在当前浏览器。')} <a href="https://wqlie.github.io/">Wen-Qi Li</a> · <a href="#admin">${tr('Entry editor','录入后台')}</a></p>
 <h2 id="field-normalization">${tr('Normalization','归一化')}</h2>
 <div class="eq">${math(String.raw`\operatorname{Ric}_g+\tfrac12\mathcal L_X g=\lambda g.`,true)}</div>
 <p>${tr('The label “Vector field” records a general presentation. It does not rule out a gradient presentation of the same metric. For a gradient soliton take X = ∇f.','“一般向量场”指文中采用的表示，同一度量也可能存在梯度表示。梯度孤立子取 X = ∇f。')} <a href="https://arxiv.org/pdf/0908.2006#page=1">Cao, §1</a></p>
 <div class="eq">${math(String.raw`\operatorname{Ric}_g+\nabla^2_g f=\lambda g,\qquad R+\Delta_g f=n\lambda`,true)}</div>
 <p>${tr('The dimension n is real. We use λ = 1/2 for shrinkers, 0 for steady solitons, and −1/2 for expanders. Each steady entry specifies its own scale. The potential is defined up to an additive constant. R is scalar curvature, with R = 2K on a surface.','n 表示实维数。收缩型、稳态、膨胀型分别取 λ = 1/2、0、−1/2。稳态的尺度在各条目中给出。势函数允许相差加法常数。R 为标量曲率，在曲面上 R = 2K。')}</p>
 <div class="eq">${math(String.raw`\Delta_f R=2\lambda R-2|\operatorname{Ric}|^2,\qquad R+|\nabla f|^2-2\lambda f=\mathrm{const}.`,true)}</div>
 <p>${tr('On a compact gradient shrinker the unweighted average of R is n/2. The Ricci tensor is at least g/2 at a maximum of f and at most g/2 at a minimum. For a nonconstant normalized shrinker potential F, the centered potential is an eigenfunction.','紧梯度收缩子的标量曲率按体积平均为 n/2。在势函数最大值点有 Ric ≥ g/2，在最小值点有 Ric ≤ g/2。收缩子的归一化势 F 非常数时，中心化后给出特征函数。')}</p>
 <div class="eq">${math(String.raw`u=F-n/2,\qquad -\Delta_f u=u,\qquad F=R+|\nabla f|^2.`,true)}</div>
 <p>${tr('For a general soliton, R + div X = nλ. If the associated expanding flow is complete for all positive times, the scalar estimate from time ε to time 1 gives R ≥ −n/2 as ε tends to zero.','一般孤立子满足 R + div X = nλ。若膨胀流在所有正时间上完备，从 ε 到时刻 1 使用标量曲率下界并令 ε 趋于零，得 R ≥ −n/2。')} <a href="https://arxiv.org/abs/0706.3081">B.-L. Chen</a></p>
 <p>${tr('Symmetry denotes a group preserving the example. The Kähler column refers to the indicated metric and dimension. For the round cylinders, the sphere factor must be two-dimensional and the Euclidean factor even-dimensional to give a Kähler product.','对称群列出保持该例子的一组对称变换。Kähler 一项针对给定度量与维数。圆柱的球面因子为二维且欧氏因子为偶数维时，乘积度量为 Kähler 度量。')}</p>
 ${Curvature.notes(tr,math,textMath)}
 ${AtlasRadialNotes(tr,math,textMath)}
 <h2 id="field-density">${tr('Volume and density','体积与密度')}</h2>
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
 ${indexNotes()}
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
 if(lastPage==='compare'){updateCompareAddress();if(web)route(true);else comparison();}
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
let revision=0;
function loadError(error,where='#main'){
 console.warn('Atlas reader',error);
 if(web)web.recover();
 $(where).innerHTML='<p class="reader-message" role="alert">'+tr('Unable to load this section. ','这部分内容未能载入。')+
  '<a href="" onclick="location.reload();return false">'+tr('Reload','重新加载')+'</a> · <a href="lite.html">'+tr('Lightweight catalogue','轻量目录')+'</a> · <a href="#atlas">'+catalog()+'</a></p>';
}
async function route(keep=false){
 const stamp=++revision;
 clearTimeout(queryTimer);
 const oldPath=location.hash.split('?')[0];
 const newPath=oldPath.replace(/(^#|[\/,])chtx-plane-line(?=$|[\/,])/g,'$1chtx-plane-point');
 if(newPath!==oldPath)history.replaceState(null,'',newPath+location.hash.slice(oldPath.length));
 const [slug,target,topic]=location.hash.slice(1).split('?')[0].split('/');
 if(web&&slug&&slug!=='atlas'){
  const before=location.hash;
  const message=setTimeout(()=>{
   if(stamp===revision)$('#notice').textContent=tr('Loading…','正在载入…');
  },180);
  try{
   await web.prepare(slug,target,slug==='compare'&&target?target.split(','):chosen);
  }catch(e){
   if(stamp===revision)loadError(e);
   return;
  }finally{
   clearTimeout(message);
   if(stamp===revision)$('#notice').textContent='';
  }
  if(stamp!==revision||before!==location.hash)return;
 }else if(web)$('#notice').textContent='';
 const d=get(slug);
 if(slug==='compare'&&!keep){
  compareTopic=topic||'all';
  if(target){chosen=selection(target);pref('compare',chosen.join(','));}
 }
 const page=['compare','guide','references','notes','fano','nil7','nil8','admin'].includes(slug)?slug:d?'entry':'atlas';
 if(lastPage==='atlas'&&!keep){lastScroll=window.scrollY;returnedFrom=directoryURL}
 if(page==='atlas'&&!keep){fromAddress();if(returnedFrom!==encodeSearch())lastScroll=0;}
 const scroll=keep?window.scrollY:page==='atlas'?lastScroll:0;
 lastPage=page;
 document.documentElement.lang=zh?'zh-Hans':'en';
 document.title=(d?t(d.name)+' · ':page==='compare'?compare()+' · ':page==='guide'?tr('Research guide · ','研究索引 · '):page==='references'?tr('Bibliography · ','参考文献 · '):page==='notes'?methods()+' · ':page==='nil8'?tr('Eight-dimensional nilsolitons · ','八维幂零孤立子 · '):page==='nil7'?(NilSeven.rows.find(r=>r.code===target)?.code||tr('Seven-dimensional nilsolitons','七维幂零孤立子'))+' · ':page==='fano'?'Toric Fano · ':page==='admin'?tr('Editor · ','录入后台 · '):page==='atlas'&&f.type!=='all'?kindName(f.type)+' · ':'')+title;
 nav(page);
 if(page==='guide')guidePage(target,topic);else if(page==='references')bibliography(target);else if(page==='admin')(editor??=makeEditor()).open(target);else if(page==='entry'){
   const same=$('.reader[data-slug]')?.dataset.slug===slug;
   if(!same||keep||longArticle(d))detail(d,target);
  }else if(page==='nil8')NilEight.render({target,tr,math,esc,exportFile});else if(page==='nil7')NilSeven.render({target,tr,math,esc,exportFile});else if(page==='compare')comparison();else if(page==='notes')notes();else if(page==='fano'){
   if(!window.FANO){
    $('#main').innerHTML='<p class="note" role="status">'+tr('Loading the toric Fano table…','正在载入环面 Fano 表…')+' <a href="#atlas">'+catalog()+'</a></p>';
    return;
   }
   if(keep||!target||$('.handbook[data-row]')?.dataset.row!==target)fanopage(target);
   if(topic&&$('.handbook[data-row]')){if(topic==='limits')location.hash='notes/limits';else jumpTo(topic);return}
  }else catalogue();
 const section=page==='atlas'&&slug==='atlas'&&['properties','tables'].includes(target)&&document.getElementById(target);
 if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start'})}
 else window.scrollTo(0,scroll);
 if((d||page==='notes')&&target){
     jumpTo(target,d);
  }
}
function jumpTo(key,d){
 const field=k=>document.getElementById('field-'+k);
 if(d&&key==='growth')key=field('volume')?'volume':'section-entropy';
 if(d&&key==='deformations'&&!field(key))key=field('section-stability')?'section-stability':field('section-spectrum')?'section-spectrum':'applications';
 if(d&&!field(key)&&!field('section-'+key)){
  const related={scalar:['range','odeRicci','odeRange'],range:['odeRange','odeBounds'],ricci:['odeEnvelope','odeRicci','odeRicciSigns'],operator:['odeOperator'],volume:['avr'],spectrum:['tensorSpectrum','functionSpectrum'],functionSpectrum:['spectrum']};
  const next=Object.hasOwn(related,key)&&related[key].find(field);
  if(next)key=next;
  else {
   const note=d.type==='shrinking'&&['tangent','flim','limitMeasure','uniqueLimit','limits'].includes(key)?'limits':
    facts(d).end==='cone'&&['cone','scalarEnd','sectionalEnd','ricciEnd','operatorEnd'].includes(key)?'cone':
    d.type==='shrinking'&&['entropy','volume','density'].includes(key)?'density':
    ['scalar','ricci','range','functionSpectrum'].includes(key)?'normalization':'';
   if(note){location.hash='notes/'+note;return}
  }
 }
 const node=field(key)||field('section-'+key);
 if(!node)return;
 const disclosure=node.matches('details')?node:node.querySelector('dd>details.answer');
 if(disclosure)disclosure.open=true;
 const start=d&&field('section-'+key)||node;
 start.scrollIntoView({block:'start'});
}
function refreshUnfold(){
 const b=$('[data-op="unfold"]');
 if(!b)return;
 b.hidden=!$('.handbook details');
 const all=!$('.handbook details:not([open])');
 b.setAttribute('aria-expanded',all);
 b.textContent=all?tr('Collapse all','全部收起'):tr('Expand all','全部展开');
}
// Expand explanations for printing, then restore the individual choices.
let forPrint=[];
window.addEventListener('beforeprint',()=>{
 forPrint=[...document.querySelectorAll('.reader .answer:not([open])')];
 for(const el of forPrint)el.open=true;
});
window.addEventListener('afterprint',()=>{for(const el of forPrint)el.open=false;forPrint=[]});
document.addEventListener('toggle',e=>{
 if(e.target.matches('.handbook details'))refreshUnfold();
},true);
function scopeText(){
 return `<h2 id="field-scope">${tr('Coverage','收录范围')}</h2>
 <p>${tr('The catalogue covers shrinking, steady and expanding Ricci solitons, including gradient and general vector field presentations. Einstein metrics with constant potential are grouped by the sign of the Einstein constant. A nonconstant potential stays with its soliton type.','图谱收录收缩型、稳态及膨胀型 Ricci 孤立子，涵盖梯度和一般向量场表示。常势函数的 Einstein 度量按 Einstein 常数的正、零、负单列。势函数非常数的例子保留在对应孤立子类型中。')}</p>
 <p>${tr('An entry can describe one metric or a family. Different constructions may overlap. Counts refer to entries, not isometry classes. See each entry for its hypotheses, parameters and normalization. Coverage is ongoing.','一个条目可以是一种度量，也可以是一个例族。不同构造可能重叠，条目数不代表等距类数。适用条件、参数范围和归一化见各条目，收录仍在继续。')}</p>
 <p>${tr('The supplementary tables are counted separately.','以下专题表单独计数。')} <a href="#fano">${tr('Toric Fano manifolds','环面 Fano 流形')}</a> · <a href="#nil7">${tr('7D nilsolitons','七维幂零孤立子')}</a> · <a href="#nil8">${tr('8D nilsolitons','八维幂零孤立子')}</a></p>
 <p>${tr('Open the note beside a property to see the supporting formula, calculation or source when available. A reference may supply only the inputs. Results marked “Needs verification” have an unresolved step. Preprints, unpublished contributions and proposed examples retain their status.','展开性质旁的说明可查看已有的公式依据、计算或原始出处。文献有时仅提供推导所需的输入。“待核实”表示仍有环节无法确认。预印本、未发表构造及候选例子均保留相应标记。')}</p>
 <h3>${tr('Scope of the shrinker catalogue','收缩子目录范围')}</h3>
 <p>${tr('This section considers smooth, connected, complete gradient shrinkers without boundary, up to scaling, pullback and an additive shift of the potential. Singular cones, orbifolds and incomplete metrics are excluded as entries here. Proposed examples are separate. Dimension filters are subject to each construction’s parameter restrictions.','本节讨论光滑、连通、完备、无边界的梯度收缩子，模去缩放、微分同胚拉回及势函数的加法常数。奇异锥、轨形及不完备度量不作为本节条目。候选例子单列，维数筛选仍须结合各构造的参数限制。')}</p>
 <ul class="scope">
 <li>${tr('In dimensions one through three the universal covers are Euclidean spaces, round spheres, and in dimension three the round cylinder.','一至三维的万有覆盖只有欧氏空间、圆球面以及三维的圆柱。')} <a href="https://arxiv.org/pdf/2105.10744">Cheng–Zhou</a></li>
 <li>${tr('In complex dimension two, compact examples are the del Pezzo metrics. The four noncompact models are the Gaussian, the Kähler cylinder, FIK and BCCD.','复二维紧致情形是 del Pezzo 曲面上的度量。非紧情形为高斯、Kähler 圆柱、FIK 与 BCCD。')} <a href="https://arxiv.org/pdf/2301.09784">Li–Wang</a> · <a href="https://arxiv.org/abs/2612.32896">Deng–Wang (${tr('cohomogeneity one','余齐性一')})</a></li>
 <li>${tr('In complex dimension three the six smooth asymptotically conical Kähler models are','复三维光滑渐近锥 Kähler 类的六个模型为')} ${['gaussian-shrinker','fik-p2-1','fik-p2-2','dw-conifold','chtx-double-blowup-three','ccd-cubic'].map(slug=>`<a href="#${slug}">${displayTitle(get(slug))}</a>`).join(' · ')}. <a href="https://arxiv.org/pdf/2612.15696#page=4">CCD, Thm. C</a></li>
 <li>${tr('The compact list includes non-Einstein members of 24 Mori–Mukai families. One example does not imply existence for every complex structure. The Ilten–Süß erratum removes 3.8 from the original list.','紧致复三维名单中，24 个 Mori–Mukai 编号各有非 Einstein 成员。某个成员存在不能推出所有复结构上均存在。依据勘误，已从原表剔除 3.8。')} <a href="https://ems.press/content/serial-article-files/26447">Erratum</a> · <a href="https://arxiv.org/pdf/1705.02920">Cable–Süß</a> · <a href="https://arxiv.org/pdf/2309.14212">Miao–Wang</a></li>
 <li><a href="#fano">${tr('Compact toric Fano tables','紧致环面 Fano 表')}</a> · ${tr('The tables are individual through complex dimension six, starting at two. In dimensions seven, eight and nine the known lists have 72,256, 749,892 and 8,229,721 classes. These and higher dimensions are covered by the general existence theorem here.','复二维至六维逐个列出。复七、八、九维的已有分类表分别含 72,256、749,892 和 8,229,721 个同构类。这些维数及更高维数在本站按一般存在定理收录。')} <a href="#wang-zhu-toric-fano">Wang–Zhu</a> · <a href="https://www.sci.kumamoto-u.ac.jp/~kjm/BKI/kjmpdf/KJM-34/34-1-sato.pdf#page=5">${tr('Counts','分类计数')}</a> · <a href="https://polymake.org/polytopes/paffenholz/www/fano.html">${tr('Data files','原始数据')}</a></li>
 <li><a href="#positive-einstein">${tr('All positive Einstein metrics','所有正 Einstein 度量')}</a> ${tr('are included as a class, with selected constructions listed separately. No exhaustive classification of these metrics is assumed.','作为一个完整分支收录，另列若干构造。未假定已有正 Einstein 度量的完整分类。')}</li>
 </ul>
 <p>${tr('Sources include original papers, preprints, published corrections, Fanography and the Øbro–Paffenholz polytope files. Numerical observations, deductions and proposed metrics are distinguished from the original existence results. A blank field describes the coverage of this catalogue only.','来源包括原始论文、预印本、勘误、Fanography 和 Øbro–Paffenholz 多面体数据。数值、本站推导和候选度量与文献中的存在性结论分开列出。留空只表示未收录。')}</p>`;
}
function indexNotes(){
 return `<h2 id="field-index">${tr('Morse index, nullity and infinitesimal deformations','Morse 指标、零度与无穷小变形')}</h2>
 <p>${tr('For shrinkers take the weighted space of symmetric two-tensors with measure exp(−f) dV. The reduced slice removes Lie derivatives and the Ricci direction. In the Gaussian case the latter is zero.','对收缩子，在测度 exp(−f) dV 下考察对称二阶张量。约化空间剔除 Lie 导数和 Ricci 方向。高斯情形的 Ricci 方向本来就是零。')}</p>
 <div class="eq">${math(String.raw`\mathcal S=\{h:\operatorname{div}_f h=0,\ \langle h,\operatorname{Ric}\rangle_{L^2_f}=0\},\quad L_f=\Delta_f+2\mathrm{Rm}.`,true)}</div>
 <p>${tr('The reduced index is the maximal dimension on which the following form is positive. The nullity is the dimension of its bilinear kernel on this slice. On a compact shrinker the sign agrees with the second variation of ν. On a noncompact shrinker we count weighted operator modes on the stated domain, without asserting a nonlinear stability theorem.','约化指标指下式正定子空间的最大维数，零度指其极化双线性型在约化空间上的核维数。紧致时符号与 ν 二次变分一致。非紧时计算所述定义域内的加权算子模态，不据此断言非线性稳定。')}</p>
 <div class="eq">${math(String.raw`Q(h)=\int_M (2\langle\mathrm{Rm}(h),h\rangle-|\nabla h|^2)e^{-f}\,dV.`,true)}</div>
 <p>${tr('For the full tensor index omit both restrictions. For example, the four-dimensional FIK operator has five positive directions and four zero directions before reduction, all removed on the slice. Integrability asks whether a kernel vector is tangent to a curve of genuine shrinkers modulo gauge. An obstruction at third order can occur even if the second-order test vanishes.','全张量计数不施加这两项约束。例如四维 FIK 的未约化算子有五个正方向与四个零方向，约化后均被剔除。可积性问核向量能否成为真实收缩子族在模规范意义下的切向量。通过二阶检验的方向仍可能在三阶受阻。')}</p>
 <p><a href="#compare/fik,bccd/deformation">FIK / BCCD</a> · <a href="#compare/complex-projective,sphere-product/deformation">${tr('Projective spaces and products','射影空间与乘积')}</a> · <a href="https://arxiv.org/pdf/2509.05470#page=7">Naff–Ozuch</a> · <a href="https://arxiv.org/pdf/2108.02326">Sun–Zhu</a> · <a href="https://doi.org/10.1007/s12220-025-01999-1">Yudowitz</a></p>`;
}

window.addEventListener('atlas-fano-ready',()=>{
 if(location.hash.split(/[/?]/)[0]==='#fano')route();
},{once:true});
for(const entry of data){
 if(entry.slug.startsWith('fik-p2-')){entry.values=bundleValues(3,Number(entry.slug.at(-1)),true);entry.avr=entry.values.AVR.toFixed(8)}
 if(entry.group==='einstein'&&/^\d+$/.test(entry.dim)&&!entry.values)entry.values={rMax:+entry.dim/2,meanR:+entry.dim/2};
}
let tabD='',tabSearch='',tabKE='',tabRic='',tabSort='default',tabPage=0;
const num=(x,k=8)=>typeof x==='number'&&isFinite(x)?Number(x.toPrecision(k)).toString():String(x);
function exportFile(name,value){
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
 link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}
function resultsDL(rows){
 return `<dl class="research values">${rows.map(([key,val])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>`
}
const fkey=row=>row[0].replaceAll(' ','-');
function toricPanel(v,fx,slug){
 const cp=v.rho===1, double=slug==='sphere-product', known=cp||double, n=v.d;
 const ric=v.ke?math(String.raw`\mathrm{Ric}=g/2`):fx.ricMin < -1e-6?
 tr('Numerical evidence of mixed Ricci curvature at a fixed point.','不动点数值给出 Ricci 曲率正负兼有的证据。'):
 tr('The fixed-point data below do not determine the global sign.','下方不动点数据不足以判定全局符号。');
 const sec=cp?tr('Positive','正'):double?tr('Nonnegative, mixed planes flat','非负，混合平面平坦'):!v.ke?tr('Both signs','正负兼有'):tr('No global sign recorded','未收录全局符号');
 const op=known?tr('Nonnegative with kernel','非负且有核'):!v.ke?tr('Both signs, with kernel','正负兼有且有核'):tr('Real anti-invariant forms lie in the kernel.','实反不变二形式属于核。');
 const pic=known?tr('Weak PIC2. Strict PIC fails.','满足弱 PIC2，严格 PIC 不成立。'):!v.ke?tr('Even weak PIC fails by Li–Ni.','由 Li–Ni 定理，弱 PIC 已不成立。'):tr('A unitary frame rules out strict PIC.','酉标架排除严格 PIC。');
 const range=v.ke?math('R(M)=\\{'+n+'\\}'):math('0<R_{\\min}\\le\\min_v R(v)\\approx'+num(v.rFixedMin,8))+', '+math('R_{\\max}\\approx '+num(v.rMax,8));
 const detail=v.ke?'':`<p class="note">${tr('The minimum over vertices is an upper bound on the global minimum. Weak PIC would imply nonnegative orthogonal bisectional curvature, forcing this compact shrinker to be Einstein.','顶点最小值仅给出全局最小值的上界。若有弱 PIC，则正交双截曲率非负，迫使该紧收缩子为 Einstein。')} <a href="https://arxiv.org/pdf/1903.02615#page=2">Li–Ni, Thm. 1.2</a></p>`;
 return `<dl class="research entries">${[['ricci',ric],['sectional',sec],['operator',op],['range',range],['pic',pic]].map(([k,x])=>`<div><dt>${t(terms[k])}</dt><dd>${x}</dd></div>`).join('')}</dl>${detail}`;
}
function fanopage(target){
 const FANO=window.FANO;
 if(target==='ke'){tabKE='1';tabSearch=tabD=tabRic='';tabPage=0;target='';}
 else if(!target&&tabKE==='1'&&!document.getElementById('tor-ke')){tabKE='';tabPage=0;}
 const row=target?FANO.find(x=>fkey(x)===target):null;
 const comma=n=>n.toLocaleString('en-US'), dims=[...new Set(FANO.map(x=>x[1][0].length))];
 const label=tr('Smooth toric Fano manifolds','光滑环面 Fano 流形');
 const sources=`<p class="note">${tr('Moment data','矩多面体数据')} · <a href="https://fanography.info/toric/">Fanography / GRDB</a> · <a href="https://polymake.org/polytopes/paffenholz/www/fano.html">Øbro / Paffenholz</a> · <a href="https://arxiv.org/pdf/0704.0049">Øbro</a> · <a href="https://maths-people.anu.edu.au/~wang/publications/2-AdvMath2004.pdf">Wang–Zhu</a> · <a href="https://arxiv.org/pdf/0902.2805">Hall</a> · <a href="https://arxiv.org/pdf/1008.1023">Hall–Murphy</a></p>`;
 const method=`<details class="proof full"><summary>${tr('Formulas and numerical method','公式与数值方法')}</summary>
 <p>${tr('Each row is one smooth toric Fano variety up to isomorphism. Use the anticanonical moment polytope for g/2. Its inward primitive normals are the rows of A. Find the unique minimum of the exponential integral. The ordinary centroid vanishes precisely in the Kähler–Einstein case.','每行对应一个光滑环面 Fano 同构类。取 g/2 的反典范矩多面体，矩阵 A 的行是本原内法向量。求指数积分的唯一极小点。普通重心为零恰好对应 Kähler–Einstein 情形。')}</p>
 <div class="eq">${math(String.raw`P=\{x:Ax\ge-\mathbf 1\},\quad Z(c)=\int_P e^{-c\cdot x}dx,\quad\nabla Z(c_*)=0.`,true)}</div>
 <div class="eq">${math(String.raw`F=m+c_*\cdot x,\quad\Theta=e^{-m}Z(c_*),\quad R_{\max}=m+\max_{v\in P} c_*\cdot v.`,true)}</div>
 <p>${tr('At a torus fixed point the gradient of the potential vanishes. Hence the largest vertex value gives the global maximum of R. The smallest vertex value only bounds its global minimum from above.','环面不动点处势函数梯度为零，因此顶点最大值给出全局最大标量曲率。顶点最小值只给出全局最小值的上界。')}</p>
 <div class="eq">${math(String.raw`\langle R\rangle_f=m-c_*^T\nabla^2\log Z(c_*)c_*,\quad\operatorname{Vol}_g=(4\pi)^mD/m!.`,true)}</div>
 <p>${tr('A pulling triangulation gives the integer degree D and the first moment. Integrate the exponential simplex by simplex using complete homogeneous polynomials and solve by damped Newton iteration. The barycentre residual and the change from order 55 to 72 are diagnostics, not certified bounds. The index lower bound uses Picard rank ρ and the weighted harmonic forms.','采用拉式三角剖分计算整数次数 D 与一阶矩。对每个单形用完全齐次对称多项式积分，阻尼 Newton 迭代求解。重心残差与展开从 55 阶到 72 阶的差值用于检验数值一致性，不构成严格误差界。指标下界由 Picard 数 ρ 及加权调和形式给出。')}</p>
 <p>${tr('At a vertex v, let uᵢ be the primitive outgoing edges, dual to the incident facet normals. The i-th component of the moment map in these coordinates changes by the squared radius divided by four to second order, since the polytope is for g/2. The soliton equation gives','在顶点 v 处，令 uᵢ 为本原出边向量，和相交各面的法向量对偶。矩多面体对应 g/2，故在 g 的正交坐标中，各出边方向上的矩映射增量二次项为对应平面半径平方的四分之一。由收缩子方程得到')}</p>
 <div class="eq">${math(String.raw`\lambda_i(\mathrm{Ric}_v)=\tfrac12(1-c_*\cdot u_i),\quad 2\sum_i\lambda_i=R(v).`,true)}</div>
 <p>${tr('A generic moment height is perfect Morse. Counting the vertices with j downward edges gives b₂ⱼ. The code orders vertices lexicographically.','一般的矩映射高度函数是完美 Morse 函数。具有 j 条下降边的顶点数即为第 2j 个 Betti 数。程序按字典序比较顶点高度。')} <a href="https://ammann.app.uni-regensburg.de/lehre/2017w_symplectic/cieliebak_symplectic-geometry-b.pdf#page=57">Cieliebak</a></p>
 <p>${tr('Integration of the drift Laplacian of R and expansion of the squared soliton equation give','对 R 的漂移 Laplace 方程加权积分，再对收缩子方程取模平方，得到')}</p>
 <div class="eq">${math(String.raw`2\langle |\mathrm{Ric}|^2\rangle_f=\langle R\rangle_f,\quad 2\langle |\nabla^2 f|^2\rangle_f=m-\langle R\rangle_f.`,true)}</div></details>`;
 if(row){
  const [id,A]=row,v=Polytope.compute(A,55),w=Polytope.compute(A,72,v.vertices);
  const diff=Math.max(...['density','meanR','rMax','rFixedMin'].map(k=>Math.abs(v[k]-w[k])));
  const names={'P2':'complex-projective','P1xP1':'sphere-product','dP8':'koiso-cao','dP7':'wang-zhu','dP6':'del-pezzo-6'};
  const tFix=Polytope.fixedPoints(A,v), cp=v.rho===1, exact=cp||id==='P1xP1';
  const slug=names[id]||(cp?'complex-projective':v.ke?'fano-ke':v.d===3?'mm-toric-threefolds':'wang-zhu-toric-fano');
  const previous=FANO.indexOf(row);
  const linkKey=i=>FANO[(previous+i+FANO.length)%FANO.length];
  const link=i=>`<a href="#fano/${fkey(linkKey(i))}">${linkKey(i)[0]}</a>`;
  const groups=handbook().filter(s=>['geometry','curvature','entropy','stability','sources'].includes(s.id)||s.id==='deformations'&&v.ke);
  const chapter=(key,note)=>sectionTitle(groups.find(s=>s.id===key),note?` <a class="how" href="#notes/${note}">${methods()}</a>`:'');
  $('#main').innerHTML=`<article class="reader prose handbook" data-row="${fkey(row)}"><div class="breadcrumb"><a href="#fano">${label}</a><button id="raw">JSON</button></div>
  <h1>${id}</h1><p><a href="#${slug}">${displayTitle(get(slug))}</a> · ${v.ke?'Kähler–Einstein':tr('Non-Einstein shrinker','非 Einstein 收缩子')}</p>
  ${contents('fano/'+fkey(row),groups)}
  ${sectionTitle(groups.find(s=>s.id==='geometry'),` <a class="how" href="#notes/limits">${tr('Tangent flow','无穷远切流')}</a>`)}
  ${resultsDL([[tr('Complex dimension','复维数'),v.d],[tr('Picard rank','Picard 数'),v.rho],[tr('Euler characteristic','Euler 示性数'),v.chi],[tr('Degree','反典范次数')+' D',v.D],[tr('Volume','体积'),num(v.volume,11)],[tr('Potential vector','势函数系数向量'),'('+v.c.map(x=>Math.abs(x)<1e-12?'0':num(x,10)).join(', ')+')'],[tr('Even Betti numbers','偶数阶 Betti 数'),tFix.bettiEven.join(', ')],[tr('Odd Betti numbers','奇数阶 Betti 数'),'0']])}
  <details class="proof full"><summary>${tr('Facet normals and vertices','面法向量与顶点')}</summary><pre>A\n${A.map(v=>v.join('  ')).join('\n')}\n\nP\n${v.vertices.map(v=>v.join('  ')).join('\n')}</pre></details>
  ${chapter('curvature','curvature')}
  ${toricPanel(v,tFix,slug)}
  ${resultsDL([[math('R_{\\max}'),num(v.rMax,11)],[tr('Min. R at vertices','顶点处最小 R'),num(v.rFixedMin,11)],[math('\\langle R\\rangle_f'),num(v.meanR,11)],[math('\\langle |\\nabla f|^2\\rangle_f'),num(v.energy,11)],[math('\\langle |\\mathrm{Ric}|^2\\rangle_f'),num(tFix.meanRicNorm2,11)],[math('\\langle |\\nabla^2 f|^2\\rangle_f'),num(tFix.meanHessNorm2,11)],[tr('Smallest Ricci eigenvalue at fixed points','不动点处最小 Ricci 特征值'),num(tFix.ricMin,10)],[tr('Largest Ricci eigenvalue at fixed points','不动点处最大 Ricci 特征值'),num(tFix.ricMax,10)]])}
  <details class="proof full"><summary>${tr('Ricci eigenvalues at each fixed point','逐个不动点的 Ricci 特征值')}</summary>
  <p>${tr('Each eigenvalue in the last column occurs twice in the real tangent space. A negative value detects a negative direction. Positivity at all vertices does not decide the global sign.','末列每个特征值按实维数计有两重。负值可以检出负方向。全部顶点均为正仍不足以断言整体正性。')}</p>
  <div class="gridwrap"><table class="poly"><thead><tr><th>${tr('Vertex','顶点')}</th><th>R</th><th>${tr('Ricci eigenvalues','Ricci 特征值')}</th></tr></thead><tbody>${tFix.fixed.map((f,i)=>`<tr><th>(${v.vertices[i].join(', ')})</th><td>${num(f.R,9)}</td><td>${f.ric.map(x=>num(x,9)).join(', ')}</td></tr>`).join('')}</tbody></table></div></details>
  
  ${chapter('entropy')}
  ${resultsDL([['Θ',num(v.density,11)],['ν',num(v.nu,11)]])}
  ${chapter('stability','index')}
  ${resultsDL([[tr('Morse index','Morse 指标'),(exact?'':'≥ ')+(v.rho-1)]])}
  ${v.ke?chapter('deformations','index')+resultsDL([[tr('Nullity','零度'),(exact?'':'≥ ')+tFix.nullityLower]]):''}
  ${v.ke?`<p class="note">${tr('Killing potentials give','Killing 势函数给出')} ${v.d} + ${tFix.roots} = ${tFix.nullityLower} ${tr('independent reduced zero modes. Here the second term counts Demazure roots. At zero barycentre every root occurs with its negative, so its ray evaluations are 1, −1 and zeros.','个独立的约化零模。第二项是 Demazure 根的个数。重心为零时，根成相反数对出现，因此与射线配对得到 1、−1 和若干个 0。')} <a href="https://arxiv.org/pdf/math/0407491#page=5">Nill</a> · <a href="#positive-einstein/nullity">${methods()}</a></p>`:''}
  ${exact?`<p>${tr('Integrability','无穷小变形的可积性')} · <a href="#${slug}/integrability">${cp?tr('All nonzero essential directions are obstructed','所有非零本质方向都受阻'):tr('Third-order obstruction','三阶障碍')}</a></p>`:''}
  ${chapter('sources')}
  ${sources}
  ${method}
  ${resultsDL([[tr('Barycentre residual','重心残差'),v.res.toExponential(2)],[tr('Change at order 72','提至 72 阶的变化'),diff.toExponential(2)]])}
  <div class="breadcrumb">${link(-1)}${link(1)}</div></article>`;
  refreshUnfold();
  $('#raw').onclick=()=>exportFile(fkey(row)+'.json',{id,inwardNormals:A,...v,...tFix,indexExact:exact?v.rho-1:null,nullityExact:exact?tFix.nullityLower:null,orderChange:diff,indexLower:v.rho-1});return;
 }
 const options=(o,val)=>o.map(([k,l])=>`<option value="${k}" ${k===val?'selected':''}>${l}</option>`).join('');
 const count=FANO.filter(x=>x[4]).length;
 $('#main').innerHTML=`<article class="reader prose"><div class="breadcrumb">${back()}<button id="raw">${tr('Download selection','导出筛选结果')} (JSON)</button></div><h1>${label}</h1>
 <p>${tr('Complex dimensions','复维数')} 2–${dims.at(-1)} · ${comma(FANO.length)} ${tr('isomorphism classes','个同构类')} · ${count} Kähler–Einstein · ${comma(FANO.length-count)} ${tr('non-Einstein','个非 Einstein 例子')}</p>
 <div class="comparebar fbar"><input type="search" aria-label="ID" id="tor-id" placeholder="MM 2.35, F.4D.0001" value="${esc(tabSearch)}">
 <select id="tor-d" aria-label="m">${options([['',tr('All dimensions','全部维数')],...dims.map(n=>[String(n),'m = '+n+' ('+FANO.filter(x=>x[1][0].length===n).length+')'])],tabD)}</select>
 <select id="tor-ke" aria-label="Einstein">${options([['',tr('All metrics','全部度量')],['1','Kähler–Einstein'],['0','Non-Einstein']],tabKE)}</select>
 <select id="tor-ric" aria-label="Ricci">${options([['',tr('Ricci at fixed points','不动点 Ricci')],['neg',tr('Negative direction','存在负方向')],['pos',tr('Positive at all fixed points','各不动点均正')]],tabRic)}</select>
 <select id="tor-sort" aria-label="Sort">${options([['default',tr('Catalogue order','目录顺序')],['5','Θ ↓'],['6','R max ↓'],['7',tr('Weighted R ↓','加权 R ↓')],['2','D ↓'],['3','χ ↓'],['index',tr('Index bound ↓','指标下界 ↓')],['min','min Ric ↑'],['9','max Ric ↓']],tabSort)}</select></div>
 <p class="note">${tr('Here m is the complex dimension, ρ the Picard rank and D the anticanonical degree. The Ricci columns give extreme eigenvalues over fixed points only. The sign filter uses a numerical threshold of 10⁻⁶. Open an ID for calculations and error checks.','m 为复维数，ρ 为 Picard 数，D 为反典范次数。Ricci 两列只取不动点处的极端特征值。符号筛选用 10⁻⁶ 的数值阈值。点击编号查看计算及数值检验。')}</p>
 <div id="fanbody"></div>${method}${sources}</article>`;
 function refresh(){
  const sub=FANO.filter(([id,A,D,X,ke,z,r,u,lo])=>(!tabRic||(tabRic==='neg'?lo< -1e-6:lo>1e-6))&&(!tabD||A[0].length===+tabD)&&(!tabKE||ke===+tabKE)&&norm(id).includes(norm(tabSearch)));
  const val=x=>tabSort==='min'?-x[8]:tabSort==='index'?x[1].length-x[1][0].length:x[+tabSort];
  if(tabSort!=='default')sub.sort((a,b)=>val(b)-val(a));
  const pages=Math.max(1,Math.ceil(sub.length/25));tabPage=Math.max(0,Math.min(tabPage,pages-1));
  const start=tabPage*25;
  $('#fanbody').innerHTML=`<div class="breadcrumb"><span>${sub.length?start+1:0}–${Math.min(start+25,sub.length)} / ${sub.length}</span>
  <span><button id="prev" ${tabPage?'':'disabled'}>${tr('Previous','上一页')}</button> &nbsp; ${tabPage+1} / ${pages} &nbsp; <button id="next" ${tabPage+1<pages?'':'disabled'}>${tr('Next','下一页')}</button></span></div>
  <div class="gridwrap"><table class="poly"><thead><tr><th>ID</th><th>m</th><th>ρ</th><th>D</th><th>χ</th><th>KE</th><th>Θ</th><th>${math('R_{\\max}')}</th><th>${math('\\langle R\\rangle_f')}</th><th>min Ric</th><th>max Ric</th><th>${tr('Index','指标')}</th></tr></thead>
  <tbody>${sub.slice(start,start+25).map(row=>{const [id,A,D,X,ke,z,r,u]=row,m=A[0].length;return `<tr><th><a href="#fano/${fkey(row)}">${id}</a></th><td>${m}</td><td>${A.length-m}</td><td>${D}</td><td>${X}</td><td>${yesno(ke)}</td><td>${z.toFixed(7)}</td><td>${r.toFixed(6)}</td><td>${u.toFixed(6)}</td><td>${row[8].toFixed(5)}</td><td>${row[9].toFixed(5)}</td><td>${A.length===m+1||id==='P1xP1'?'':'≥ '}${A.length-m-1}</td></tr>`}).join('')}</tbody></table></div>`;
  $('#prev').onclick=()=>{tabPage--;refresh()};$('#next').onclick=()=>{tabPage++;refresh()};
  $('#raw').onclick=()=>exportFile('toric-fano.json',sub.map(([id,A,D,chi,ke,z,r,u,ricMin,ricMax,bettiEven,nullityLower])=>({id,inwardNormals:A,ricMinAtFixedPoints:ricMin,ricMaxAtFixedPoints:ricMax,bettiEven,nullityLower,meanRicNorm2:u/2,meanHessNorm2:(A[0].length-u)/2,volume:D*(4*Math.PI)**A[0].length/[1,1,2,6,24,120,720][A[0].length],m:A[0].length,D,chi,rho:A.length-A[0].length,KE:Boolean(ke),density:z,nu:Math.log(z),rMax:r,meanR:u,indexLower:A.length-A[0].length-1})));
 }
 for(const el of document.querySelectorAll('.fbar input,.fbar select'))el.oninput=()=>{tabD=$('#tor-d').value;tabSearch=$('#tor-id').value;tabKE=$('#tor-ke').value;tabRic=$('#tor-ric').value;tabSort=$('#tor-sort').value;tabPage=0;refresh()};
 refresh();
}

// Picard rank one radial bundles and the classical products.
function bundleValues(m,k,open){
 const fact=n=>{let v=1;for(let j=1;j<=n;j++)v*=j;return v};
 let density,meanR,rMax,arr={};
 if(open){
  // The equation E(phi)=2m reduces to ratios of incomplete gamma functions.
  const b=2*(m-k);
  const series=x=>{let sum=1,term=1;for(let i=1;i<m;i++){term*=x/i;sum+=term}return {sum,term}};
  const ratio=a=>{const {sum,term}=series(a*b);return m/a+b*term/sum};
  let low=.5,high=2;
  while(ratio(high)>2*m)high*=2;
  for(let i=0;i<65;i++){const a=(low+high)/2;if(ratio(a)>2*m)low=a;else high=a}
  let mu=(low+high)/2,p=1/(2*mu);
  rMax=m-2*k*mu;
  meanR=m-2*m*mu*(k+1-2*k*mu);
  density=p**m/k*Math.exp(2*k*mu-m)*series(mu*b).sum;
  arr={mu,AVR:p**m/k,ricciNormal:.5-k*mu,ricciTangent:.5,residual:Math.abs(ratio(mu)-2*m)};
 }else{
  const S=1024;
  function moments(c){
   let m0=0,m1=0,m2=0;
   for(let i=0;i<=S;i++){
    const x=2*i/S-1;
    const w=(i===0||i===S?1:i%2?4:2)*Math.exp((m-1)*Math.log(m+k*x)-c*x);
    m0+=w;m1+=w*x;m2+=w*x*x;
   }
   return [2*m0/(3*S),m1/m0,m2/m0];
  }
  let lo=0,hi=m*2;
  for(let i=0;i<60;i++){const a=(lo+hi)/2;if(moments(a)[1]>0)lo=a;else hi=a}
  const c=(lo+hi)/2,[z,first,second]=moments(c);
  meanR=m-c*c*(second-first**2);density=Math.exp(-m)*z/fact(m-1);rMax=m+c;
  arr={c,volume:(4*Math.PI)**m*((m+k)**m-(m-k)**m)/(k*fact(m)),residual:Math.abs(first)};
 }
 return {...arr,density,nu:Math.log(density),rMax,meanR,energy:m-meanR};
}
function renderLab(d){
 const s=d.slug,cp=s==='complex-projective',fik=s.startsWith('fik-'),kc=s==='koiso-cao-projective',prod=s==='sphere-product',twist=s==='twisted-cylinder',cyl=twist||s==='general-cylinder',tor=s==='toric-einstein-four';
 const ctl=(k,min,max,v)=>`<label>${k} <input type="number" step="1" min="${min}" max="${max}" name="${k}" value="${v}"></label>`;
 const real=(k,min,max,val)=>`<label>${k} <input type="number" step="any" min="${min}" max="${max}" name="${k}" value="${val}"></label>`;
 const fields=s==='steady-cigar-line'?ctl('q',1,40,1)+real('s',0,50,1):s==='cigar-product'?real('s₁',0,50,1)+real('s₂',0,50,2):s==='lai-noncollapsed'?ctl('n',4,40,4)+real('a',0.000001,0.999999,0.4):s==='heisenberg-expander'?ctl('m',1,40,1):tor?ctl('a',0,100,3)+ctl('b',0,100,7):prod?ctl('p',2,40,2)+ctl('q',2,40,2):cyl?ctl('p',2,40,3)+ctl('q',1,40,2):cp?ctl('m',2,40,2):fik||kc?s.startsWith('fik-p2')?'':ctl('m',kc?3:4,40,4)+ctl('k',1,39,1):ctl('n',2,40,4);
 const label=tor?tr('Connected sum of a projective planes and b oppositely oriented copies','a 个复射影平面与 b 个反向复射影平面的连通和'):prod?tr('Two round factors','两个圆球面因子'):twist?tr('Simultaneous antipodal inversion','圆球与欧氏空间同时取反'):cyl?tr('Round cross-section','圆球面截面'):s==='spherical-space-form'?tr('Real projective space','实射影空间'):kc?tr('Twisted projective line bundle','射影直线丛'):fik?'FIK':s==='lai-noncollapsed'?tr('Tip eigenvalues for R = 1','顶点 R = 1 时的特征值'):displayTitle(d);
 const dest=$('#compute');dest.innerHTML=`<section class="lab"><div class="breadcrumb"><b>${label}</b><button id="oneJSON">JSON</button></div><div class="labform">${fields}</div><div aria-live="polite" id="liveNumbers"></div></section>`;
 const area=$('#liveNumbers'),download=$('#oneJSON');
 function update(){
   const inputs=[...dest.querySelectorAll('input')],params=Object.fromEntries(inputs.map(el=>[el.name,+el.value]));
   let {m,k,p,q,n,a,b}=params,o={},rows=[];
   if(s.startsWith('fik-p2')){m=3;k=Number(s.at(-1));params.m=m;params.k=k}
   const fail=inputs.find(el=>!el.value||!el.checkValidity());
   if(fail||((fik||kc)&&k>=m)){
     area.textContent=fail?fail.name+' ∈ ['+fail.min+', '+fail.max+']':tr('Use 1 ≤ k < m.','须满足 1 ≤ k < m。');download.disabled=true;return;
   }
   download.disabled=false;
   if(s==='cigar-product'||s==='steady-cigar-line'){
    const radial=s==='cigar-product'?[params['s₁'],params['s₂']]:[params.s];
    const ev=radial.map(x=>2/Math.cosh(x)**2),R=2*ev.reduce((s,e)=>s+e,0);
    o={R,ricci2:2*ev.reduce((s,e)=>s+e**2,0),potential:-2*radial.reduce((s,x)=>s+Math.log(Math.cosh(x)),0),grad2:4*radial.reduce((s,x)=>s+Math.tanh(x)**2,0),Kmax:Math.max(...ev),Kmin:0,volumeExponent:q?q+1:2};
   }else if(s==='lai-noncollapsed'){
    const z=a+n-1;
    o={axis:a/z,transverse:1/z,ricci2:(a*a+n-1)/(z*z),R:1};
   }else if(s==='real-hyperbolic-expander'){
    o={K:-1/(2*(n-1)),R:-n/2,ricci2:n/4,rm2:n/(2*(n-1)),radius:Math.sqrt(2*(n-1))};
   }else if(s==='heisenberg-expander'){
    o={horizontal:-1/(2*m+4),central:m/(2*m+4),R:-m/(2*m+4),ricci2:m/(4*(m+2)),volumeExponent:2*m+2};
   }else if(fik||kc)o=bundleValues(m,k,fik);
   else if(tor){
    const chi=2+a+b,tau=a-b;
    o={chi,tau,criterion:chi>=3*Math.abs(tau)?tr('Satisfied','满足'):tr('Not satisfied','不满足')};
    if(chi>=3*Math.abs(tau))o.RmEnergy=32*Math.PI**2*chi;
   }else{
    const projective=s==='spherical-space-form';
    n=prod||cyl?p+q:cp?2*m:n;
    const sphere=i=>values('SH02',i).density;
    let density;
    if(prod){
       density=sphere(p)*sphere(q);
       o={index:1+(p>2?p+1:0)+(q>2?q+1:0),nullity:(p===2?3:0)+(q===2?3:0)};
    }else if(cyl){
       density=sphere(p)/(twist?2:1);o={index:twist?0:q,nullity:q*(q+1)/2,AVR:0};
    }else if(cp){
       density=((m+1)/Math.E)**m;for(let j=2;j<=m;j++)density/=j;
       o={index:0,nullity:m*(m+2),Kmin:1/(4*(m+1)),Kmax:1/(m+1)};
    }else{
       density=sphere(n)/(projective?2:1);
       o={index:0,nullity:0,K:1/(2*(n-1)),diameter:Math.PI*Math.sqrt(2*(n-1))/(projective?2:1)};
    }
    const u=cyl?p:n;
    o={R:u/2,ricci2:u/4,density,nu:Math.log(density),...o};
    if(!cyl)o.volume=density*(4*Math.PI*Math.E)**(n/2);
   }
   const dict={potential:'f',grad2:'|∇f|²',volumeExponent:tr('Volume growth exponent','体积增长阶'),axis:tr('Axial Ricci','轴向 Ricci'),transverse:tr('Transverse Ricci','横向 Ricci'),rm2:'|Rm|²',radius:'L',horizontal:tr('Horizontal Ricci','水平 Ricci'),central:tr('Central Ricci','中心 Ricci'),R:'R',ricci2:'|Ric|²',mu:'μ',c:'c',density:'Θ',nu:'ν',volume:tr('Volume','体积'),rMax:'max R',meanR:'⟨R⟩f',energy:'⟨|∇f|²⟩f',index:tr('Reduced index','约化指标'),nullity:tr('Reduced nullity','约化零度'),ricciTangent:tr('Ricci on zero section (tangent)','零截面切向 Ricci'),ricciNormal:tr('Ricci on zero section (normal)','零截面法向 Ricci'),diameter:tr('Diameter','直径'),chi:'χ',tau:'τ',criterion:'χ ≥ 3|τ|',RmEnergy:'∫ |Rm|² dV',residual:tr('Moment residual','矩方程残差')};
   area.innerHTML=resultsDL(Object.entries(o).map(([k,v])=>[dict[k]||k,num(v,10)]));
   download.onclick=()=>exportFile(s+'.json',{slug:s,model:label,params,values:o});
 }
 dest.oninput=update;update();
}
document.addEventListener('click',e=>{
 const menu=e.target.closest('nav a[href^="#atlas/"]');
 if(menu&&menu.hash===location.hash&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
  const section=document.getElementById(menu.hash.split('/')[1]);
  if(section){e.preventDefault();section.focus({preventScroll:true});section.scrollIntoView({block:'start'});return}
 }
 const a=e.target.closest('.handbook a[href^="#"]');
  if(a&&a.hash===location.hash&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
   const [slug,target,topic]=a.hash.slice(1).split('/');
   if(target){e.preventDefault();jumpTo(slug==='fano'?topic:target,get(slug));return}
  }
  const b=e.target.closest('[data-op]'); if(!b)return;
 const op=b.dataset.op;
 switch(op){
 case 'cite':showCitation(b);break;
 case 'copy-citation':copyCitation(b);break;
 case 'shelf':
 case 'shelves':{
  const key=b.dataset.value;
  if(op==='shelves')folded=new Set(shelves.slice(1).every(k=>folded.has(k))?[]:shelves.slice(1));
  else if(folded.has(key))folded.delete(key);else folded.add(key);
  pref('folded',[...folded].join(','));
  updateShelves();break;
 }
 case 'unfold':{
  const list=[...document.querySelectorAll('.handbook details')],open=list.some(n=>!n.open);
  for(const n of list)n.open=open;
  refreshUnfold();break;
 }
 case 'lang':zh=!zh;pref('lang',zh?'zh':'en');route(true);break;
 case 'type':f.type=b.dataset.value;f.page=1;results(true);break;
 case 'reset':filtersVisible=false;f=empty();history.replaceState(null,'','#atlas');catalogue();window.scrollTo(0,0);break;
 case 'filter':filtersVisible=!filtersVisible;$('#filters').hidden=!filtersVisible;b.setAttribute('aria-expanded',filtersVisible);break;
 case 'retry-search':results();break;
 case 'pick':toggle(b.dataset.slug);break;
 case 'clear':chosen=[];changed();break;
 
 case 'json':{
  const link=document.createElement('a');
  if(web)link.href=web.download;
  else link.href=URL.createObjectURL(new Blob([JSON.stringify(downloadData(),null,2)],{type:'application/json'}));
  link.download='ricci-solitons.json';link.click();if(!web)setTimeout(()=>URL.revokeObjectURL(link.href),3000);break;
 }
 }
});
const downloadData=()=>({title,version:'1.0',terms:'https://wqlie.github.io/ricci-soliton-atlas/#notes/terms',author:'Wen-Qi Li',languages:['en','zh-Hans'],normalization:{shrinking:0.5,steady:0,expanding:-0.5},fieldFormat:['en','zh-Hans','one-based source indices'],entries:data.map(d=>({...d,research:{...facts(d),evidenceSources:sources(d),briefs:mergedBriefs(d,facts(d)),stabilityResults:tags(d),avrTex:d.avr||volumeRatio[d.id]||null,computed:values(d.id,3)}}))});
let editor;
const makeEditor=()=>window.makeEditor({creditsHTML,citeConstruction,handbook,baseBriefs,previewSections,signKeys,signNames,scales,data,record,terms,groupsOf,kindName,types,familyOf,ricLabels,endLabels,stabilityLabels,get,tr,t,esc,math,textMath,repo,exportFile,shortTitle,dimension});
 if(!web)editor=makeEditor();
 // The Pages build uses exactly the same source supplements, editor and grouping
 // rules as the reader. No network requests or HTML scraping are needed.
 if(typeof window.collectAtlas==='function'){
  const applied=editor.apply(window.ATLAS_SNAPSHOT);
  if(applied!==Object.keys(window.ATLAS_SNAPSHOT).length)throw Error('Resolve conflicting revisions before publishing');
  attachEvidence();
  const bilingual=(language,produce)=>{
   const old=zh;zh=language;
   try{return produce()}finally{zh=old}
  };
  const view={fits,calculator:hasCalc,base:editor.base,download:downloadData,
   summary:d=>norm([d.id,d.slug,...d.name,d.space,d.authors,d.extensionBy,d.submittedBy,d.recordedBy,d.keywords,d.type,...shelfGroups(shelf(d))[shelfGroup(d)],...Object.keys(facts(d).fields).flatMap(k=>terms[k]||[])].join(' ')),
   home:language=>bilingual(language,directory),
   search:(d,language)=>bilingual(language,()=>searchText(d))
  };
  window.collectAtlas({terms,view,nil8:NilEight.rows.map(NilEight.pack),entries:data.map(d=>({
   d,r:facts(d),refs:sources(d),briefs:mergedBriefs(d,facts(d)),shelf:shelf(d),
   group:shelfGroup(d),stability:tags(d),avr:d.avr||volumeRatio[d.id]||null,
   computed:values(d.id,3)
  }))});
  return;
 }
 history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>route());
function start(){
 if(web){route();return}
 if(location.protocol==='file:'){editor.apply(window.ATLAS_SNAPSHOT);attachEvidence();chosen=selection(pref('compare')||'');route();return}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
 const task=fetch(new URL('changes.json',location.href),{signal:controller.signal,cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
 const target=location.hash.slice(1).split('/')[0];
 const first=target!=='admin'&&(!target||['atlas','compare','fano','nil7','nil8','notes','references','guide'].includes(target)||get(target));
 if(first)route();
 task.then(log=>{
  clearTimeout(timer);
  const count=editor.apply(log);
  if(count)chosen=selection(pref('compare')||'');
  if(!first)route();
  else if(count&&lastPage==='atlas'){
    const focus=document.activeElement===$('#find'),at=focus?$('#find').selectionStart:0;
    catalogue();
    if(focus){$('#find').focus({preventScroll:true});$('#find').setSelectionRange(at,at)}
  }else if(count&&lastPage==='compare')route();
  else if(count&&lastPage!=='fano'&&Object.values(log).some(x=>x?.slug===location.hash.slice(1).split('/')[0]))route(true);
 }).catch(e=>{
  clearTimeout(timer);console.warn('Catalogue updates',e);
  if(editor.apply(window.ATLAS_SNAPSHOT)||!first)route(first);
  const hint=document.createElement('p');hint.className='note';hint.textContent=tr('Could not load recent edits. Showing the bundled catalogue.','近期修改未加载，当前显示内置目录。');$('#foot').append(hint);
 });
}
start();
})();
