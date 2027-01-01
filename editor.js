// Used by both the static build and the online revision log. Compare the mathematical
// data, not the HTML, bibliography, attribution, formatting or revision number.
window.atlasContent=function(b){
 const clean=s=>String(s??'').replace(/\\(?:[,;:! ]|(?:q?quad|left|right|displaystyle)\b)|\s+/g,'').replaceAll('−','-');
 const fields=b.fields||{},keys=Object.keys(fields).sort();
 const signs=Object.entries(b.signs||{}).filter(([,v])=>v!=='unlisted').sort();
 const facts=['type','dim','fits','spaceTex','compact','kahler','gradient','symmetry','formula','avr','ric','end','mode'].map(k=>clean(b[k]));
 facts.push(b.status==='candidate',signs,keys);
 let size=0;
 for(const pair of [b.summary,b.metric,...keys.map(k=>fields[k])]){
  // The third part of a statement contains only citation numbers.
  for(const line of (pair||[]).slice(0,2)){
   const s=String(line).replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g,'');
   const tokens=s.match(/\$[^$]*\$|[-−+]?\d+(?:\.\d+)?|[=<>≤≥≠∞]|\b(?:nonpositive|nonnegative|positive|negative|zero|flat|compact|noncompact|stable|unstable|rigid|unknown|not|unique)\b|非正|非负|正定|负定|为正|为负|为零|不存在|不稳定|未知|唯一/gi)||[];
   facts.push(tokens.map(x=>/^[a-z]+$/i.test(x)?x.toLowerCase():clean(x)));
   size+=clean(s).length;
  }
 }
 return {facts:JSON.stringify(facts),size};
};
window.atlasChanged=(a,b)=>a.facts!==b.facts||Math.abs(a.size-b.size)>=24;

// GitHub holds the authoritative record. Only published data can change the public site.
window.makeEditor=function({creditsHTML,citeConstruction,handbook,baseBriefs,previewSections,signKeys,signNames,scales,data,record,terms,groupsOf,kindName,types,familyOf,ricLabels,endLabels,stabilityLabels,get,tr,t,esc,math,textMath,repo,exportFile,shortTitle,dimension}){
const $=id=>document.getElementById(id), languages=['en','zh'], seq={}, reserved=['atlas','notes','admin','compare','fano','compute','undefined','constructor'];
const forbidden=s=>!/^([a-z0-9]+-)*[a-z0-9]+$/.test(s)||s.length>90||reserved.includes(s);
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const paired=(a,b)=>[a||b,b||a];
const safeRef=u=>{try{return ['https:','http:'].includes(new URL(u).protocol)}catch{return false}};
function extract(d){
 if(!d)return {name:['',''],type:'shrinking',family:'classic',dim:'',fits:'',spaceTex:'',compact:false,kahler:null,gradient:true,symmetry:'',year:'',authors:'',extensionBy:'',recordedBy:'',submittedBy:'',creditDate:'',review:'',permission:'',status:'',keywords:'',summary:['',''],metric:['',''],formula:'',avr:'',ric:'unlisted',end:'other',mode:'unlisted',signs:{},fields:{},briefs:{},sources:[]};
 const r=record.get(d.id);
 // A few legacy statements supplied each citation in its own array.
 const fields=Object.fromEntries(Object.entries(r.fields).map(([k,x])=>[k,x.length>3?[x[0],x[1],[...new Set(x.slice(2).flat())]]:x]));
 return {name:d.name,type:d.type,family:familyOf(d),dim:d.dim,fits:d.fits||'',spaceTex:d.spaceTex,compact:d.compact??null,kahler:d.kahler??null,gradient:d.gradient!==false,symmetry:d.symmetry||'',year:d.year||'',authors:d.authors||'',extensionBy:d.extensionBy||'',recordedBy:d.recordedBy||'',submittedBy:d.submittedBy||'',creditDate:d.creditDate||'',review:d.review||'',permission:d.permission||'',status:d.status||'',keywords:d.keywords||'',summary:d.summary,metric:d.metric,formula:d.formula||'',avr:d.avr||'',ric:r.ric,end:r.end,mode:r.mode,signs:r.signs||{},fields,briefs:r.briefs||{},sources:r.sources};
}
function validate(slug,b,preview=false){
 const check=(v,a,z)=>{if(!v)throw Error(tr(a,z))};
 check(!forbidden(slug),'Choose a unique link name using lowercase letters, numbers and hyphens.','链接名需为小写字母、数字和连字符组成的唯一名称。');
 check(types.slice(1).includes(b.type)&&Object.hasOwn(groupsOf(b.type),b.family),'Choose a family.','请选择构造族。');
 check(Object.hasOwn(ricLabels,b.ric)&&Object.hasOwn(endLabels,b.end)&&Object.hasOwn(stabilityLabels,b.mode),'Check the property filters.','请检查性质分类。');
 for(const [k,v] of Object.entries(b.signs))check(signKeys.includes(k)&&Object.hasOwn(scales[k],v),'Invalid curvature label','曲率分类值无效');
 check(b.name[0]&&b.dim&&b.spaceTex&&b.summary[0],'Supply a name, real dimension, manifold and short description.','请填写名称、实维数、流形与简介。');
 check(!b.fits||/^[1-9]\d*(?:(?:,[1-9]\d*)*|\+(?:even|odd|four|4|2mod4|3mod4)?)$/.test(b.fits),'Use a dimension rule such as 4, 4,6 or 4+even.','筛选维数可填 4、4,6 或 4+even 等。');
 check(b.extensionBy==null||typeof b.extensionBy==='string','Check the extension credit.','请核对推广者署名。');
 check(b.recordedBy==null||typeof b.recordedBy==='string','Check the name of the person entering the calculations.','请核对计算结果录入者的姓名。');
 const shared=b.status==='unpublished'||b.submittedBy||b.creditDate||b.review||b.permission;
 if(shared){
  check(typeof b.authors==='string'&&b.authors.trim()&&b.authors!=='—','Give the construction credit agreed with the authors.','请按约定填写构造者署名。');
  check(!b.creditDate||(/^\d{4}-\d{2}-\d{2}$/.test(b.creditDate)&&Number.isFinite(Date.parse(b.creditDate))&&new Date(b.creditDate).toISOString().slice(0,10)===b.creditDate),'Check the date of communication.','请检查来稿日期。');
  check(['','checked'].includes(b.review)&&typeof b.submittedBy==='string','Check verification and contributor details.','请检查核验和投稿信息。');
  check(preview||b.permission==='authorized','Confirm permission to publish this entry and the displayed names. Until then, use local preview or save a draft.','请确认已获准公开条目内容和署名。确认前可本地预览或保存草稿。');
 }
 check(b.status==='unpublished'||b.sources.length,'Please add a reference.','请添加一条参考文献。');
 for(const s of b.sources)check(s.label&&safeRef(s.url),'Check each reference title and HTTP(S) URL.','请检查每条文献的标题和 HTTP(S) 链接。');
 const inline=(str,label)=>{
  try{if(str.split('$').length%2!==1)throw Error(tr('Unpaired dollar signs','美元符号未配对'));textMath(str)}catch(e){throw Error(label+' · '+e.message)}
 };
 const formula=(str,label)=>{try{if(str)math(str)}catch(e){throw Error(label+' · '+e.message)}};
 for(const key of ['name','summary','metric'])for(const x of b[key])inline(x,({name:tr('Name','名称'),summary:tr('Description','简介'),metric:tr('Metric','度量')})[key]);
 inline(b.symmetry,tr('Symmetry','对称群'));
 for(const [key,x] of Object.entries(b.fields)){
  check(Object.hasOwn(terms,key),'Invalid property','性质无效');
  for(const y of x.slice(0,2))inline(y,t(terms[key]));
  check(x[2].every(n=>Number.isInteger(n)&&n>=1&&n<=b.sources.length),'Check citations in '+terms[key][0],'请核对“'+terms[key][1]+'”的文献序号。');
 }
 for(const [key,x] of Object.entries(b.briefs)){
  check(Object.hasOwn(terms,key),'Invalid short result','简短结论的性质无效');
  if(x===null)continue;
  check(b.fields[key]&&Array.isArray(x)&&x.length===2&&x.every(s=>typeof s==='string'&&s.trim()),'Check the short result for '+terms[key][0],'请核对“'+terms[key][1]+'”的简短结论。');
  for(const y of x)inline(y,t(terms[key])+' · '+tr('Short result','简短结论'));
 }
 formula(b.formula,tr('Formula','公式'));formula(b.spaceTex,tr('Manifold','流形'));formula(dimension(b),tr('Dimension','维数'));formula(b.avr,'AVR');
 return b;
}
const updates=new Map();
function note(slug,at,added){
 const time=Date.parse(at);
 if(Number.isFinite(time)&&(!updates.has(slug)||time>updates.get(slug).time))updates.set(slug,{slug,time,added});
}
for(const [slug,row] of Object.entries(window.ATLAS_HISTORY||{})){
 if(row.at)note(slug,row.at,row.added);
}
function recent(){
 return [...updates.values()].filter(x=>get(x.slug)).sort((a,b)=>b.time-a.time||a.slug.localeCompare(b.slug)).slice(0,5);
}
function revisionDate(key){
 const m=/^r(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d{3})-/.exec(key);
 if(!m)return;
 const iso=`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}.${m[7]}Z`;
 if(Number.isFinite(Date.parse(iso))&&new Date(iso).toISOString()===iso)return iso;
}
// Each revision contains a delta against the immediately preceding version.
// A stale revision is skipped rather than silently overwriting a concurrent edit.
function apply(log){
 if(!log)return 0;
 let n=0;
 for(const key of Object.keys(log).sort()){
  try{
   const {schema,slug,base,change,highlight}=log[key],d=get(slug);
   if(schema!==1||forbidden(slug)||base!==(seq[slug]||(d?'original':'new')))throw Error('Conflicting revision');
   const b=extract(d),previous=b.fields,before=d&&window.atlasContent(b);
   b.briefs={...b.briefs};
   for(const [k,v] of Object.entries(change)){
    if(!Object.hasOwn(b,k))throw Error('Unrecognized attribute');
    if(k==='fields'||k==='briefs'){
     b[k]={...b[k]};
     for(const [field,item] of Object.entries(v)){
      if(!Object.hasOwn(terms,field))throw Error('Unrecognized field');
      if(k==='fields'&&item===null)delete b.fields[field];else b[k][field]=item;
     }
    }else b[k]=v;
   }
   // A saved revision numbers its own sources. Fields absent from its delta
   // may have been added later to the built-in catalogue. Preserve their
   // cited URLs when the replacement source array reuses those numbers.
   if(d&&Array.isArray(change.sources)){
    const oldRefs=record.get(d.id).sources;
    b.sources=b.sources.slice();
    for(const [k,row] of Object.entries(previous)){
     if(Object.hasOwn(change.fields||{},k))continue;
     const mapped=row[2].map(i=>{
      const ref=oldRefs[i-1];
      if(!ref||b.sources[i-1]?.url===ref.url)return i;
      const same=b.sources.findIndex(x=>x.url===ref.url);
      return same<0?b.sources.push(ref):same+1;
     });
     if(mapped.some((id,i)=>id!==row[2][i]))b.fields[k]=[row[0],row[1],mapped];
    }
   }
   // A short answer belongs to its statement. A null override suppresses
   // even the built-in answer after an edit from an older editor.
   for(const [k,x] of Object.entries(change.fields||{})){
    if(d&&!Object.hasOwn(change.briefs||{},k)&&!equal(previous[k]?.slice(0,2),x?.slice(0,2)))b.briefs[k]=null;
   }
   validate(slug,b);
   const {fields,briefs,sources,ric,mode,end,signs,...main}=b;
   const id=d?.id||'web-'+slug;
   const entry={refs:[],...d,...main,slug,id,space:b.spaceTex,group:b.type==='shrinking'?b.family:b.type};
   if(d)Object.assign(d,entry);else data.push(entry);
   const updated={id,fields,briefs,sources,ric,mode,end,signs};
   if(!d&&slug==='cigar-product')Curvature.cigar(updated);
   if(d)Object.assign(record.get(id),updated);else{record.set(id,updated);window.ATLAS_FACTS.push(updated)}
   seq[slug]=key;n++;
   if(!d||highlight===true||(highlight!==false&&window.atlasChanged(before,window.atlasContent(b)))){
    note(slug,revisionDate(key),!d);
   }
  }catch(e){console.warn('Skipped atlas revision',key,e)}
 }
 return n;
}
const choices=obj=>Object.entries(obj).map(([k,l])=>[k,t(l)]);
const option=(k,l,v)=>`<option value="${esc(k)}" ${String(k)===String(v)?'selected':''}>${esc(l)}</option>`;
const select=(k,l,v,opts)=>`<label>${l}<select id="ed-${k}" name="${k}">${opts.map(([x,y])=>option(x,y,v)).join('')}</select></label>`;
const inp=(k,l,v='',sample='',attr='')=>`<label>${l}<input name="${k}" placeholder="${esc(sample)}" value="${esc(v)}" ${attr}></label>`;
const area=(k,l,v='',sample='',code=false)=>`<label>${l}<textarea rows="2" name="${k}" class="${code?'code':''}" placeholder="${esc(sample)}">${esc(v)}</textarea></label>`;
const line=(k,label,val=['',''],small=false)=>`<div class="pair">${languages.map((lang,i)=>(small?inp:area)(k+'-'+lang,label+' · '+(i?'中文':'English'),val[i]||'')).join('')}</div>`;
const tri=v=>v==null?'any':v?'yes':'no';
const yesNo=[['yes',['Yes','是']],['no',['No','否']],['any',['Varies / unspecified','依参数或未注明']]];
const triVal=v=>v==='any'?null:v==='yes';
const refRow=(i,r={})=>`<div class="sourceRow"><span>[${i+1}]</span>${inp('label'+i,tr('Citation','文献标题'),r.label||'',tr('Authors, title, theorem','作者、题目、定理编号'))}${inp('url'+i,tr('Link or arXiv ID','链接或 arXiv 编号'),r.url||'','0908.2006')}</div>`;
const urlFor=x=>/^(?:arxiv:\s*)?(?:\d{4}\.\d{4,5}|[a-z-]+\/\d{7})(?:v\d+)?$/i.test(x)?'https://arxiv.org/abs/'+x.replace(/^arxiv:\s*/i,''):/^10\.\d{4,9}\/.+/.test(x)?'https://doi.org/'+x:x;
const slugify=x=>x.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,85).replace(/-$/,'');
function open(target){
 const d=get(target),old=extract(d),key='ars-edit-v1-'+(d?.slug||'new'),base=window.AtlasPages?.meta.get(d?.slug)?.base||seq[d?.slug]||(d?'original':'new');
 let cached;
 try{cached=JSON.parse(localStorage.getItem(key));}catch{}
 const restored=cached?.base===base&&(!cached.slug||d||!get(cached.slug));
 const draft=restored?cached:null;
 const b=old;
 const editorLang=tr('Entry editor','录入后台');
 const choiceYesNo=yesNo.map(([v,x])=>[v,t(x)]);
 const simple=(k,l,p,attr)=>inp(k,l,b[k],p,attr);
 const dims=tr('Real dimension','实维数');
 const sections=handbook(d||b);
 const labels={...(d?baseBriefs(d):{}),...b.briefs};
 const property=k=>{
  const label=labels[k];
  const name=k==='volume'?tr('Volume or volume growth','体积或体积增长'):t(terms[k]);
  return `<div class="prop" data-prop="${k}">${line(k,name,b.fields[k])}
  ${inp('cite-'+k,tr('References for this property','本项文献序号'),b.fields[k]?.[2]?.join(', ')||'','1, 2')}
  <details class="brief"><summary>${tr('Short result','简短结论')} · <span>${label?textMath(t(label)):tr('optional','选填')}</span></summary>
  ${line('brief-'+k,tr('Short result','简短结论'),label||['',''],true)}</details></div>`;
 };
 const fam=type=>choices(groupsOf(type));
 let citations=Math.max(b.sources.length,draft?.n||0,1);
 const geometry=`${line('name',tr('Name','名称'),b.name,true)}
 <div class="editgrid">
 ${select('type',tr('Type','类型'),b.type,types.slice(1).map(x=>[x,kindName(x)]))}
 ${select('family',tr('Family','构造族'),b.family,fam(b.type))}
 ${simple('dim',dims,'4')}
 ${simple('spaceTex',tr('Manifold · LaTeX','流形 · LaTeX'),'\\mathbb{R}^4','class="code"')}
 ${select('compact',tr('Compact','紧致'),tri(b.compact),choiceYesNo)}
 ${select('kahler','Kähler',tri(b.kahler),choiceYesNo)}
 ${simple('authors',tr('Constructed by','构造者'),'')}
 ${simple('year',tr('Year','年份'),'')}
 ${select('gradient',tr('Soliton field','向量场'),tri(b.gradient),[['yes',tr('Gradient','梯度')],['no',tr('General vector field','一般向量场')]])}
 ${inp('slug',tr('Link name','链接名'),d?.slug||'',tr('From the English name','由英文名生成，也可手填'),d?'readonly':'')}
 </div>
 ${line('summary',tr('Short description','简介'),b.summary)}
 ${line('metric',tr('Metric and potential','度量与势函数'),b.metric)}
 ${area('formula',tr('Displayed formula · LaTeX without $','独立公式 · LaTeX，无需美元符号'),b.formula,'g=\\dots',true)}
 <div class="editgrid">
 ${simple('symmetry',tr('Symmetry','对称性'),'SO(3)')}
 ${select('status',tr('Status','状态'),b.status,[['',tr('Standard entry','一般条目')],['preprint',tr('Preprint','预印本')],['candidate',tr('Candidate','待核验')],['unpublished',tr('Unpublished construction','未发表构造')]])}
 ${simple('fits',tr('Dimension filter','维数筛选规则'),'4,6 / 4+ / 4+even')}
 ${simple('keywords',tr('Keywords','关键词'),'')}
 </div>
 <details id="ed-credits" class="brief"><summary>${tr('Submission and attribution','投稿与署名')}</summary>
 <p class="note">${tr('For an unpublished example choose Unpublished construction above. List all constructors in their agreed order. A reference link is optional for these entries. Omit private correspondence and contact details.','未发表的例子请在上方状态中选择“未发表构造”，构造者按约定顺序填写。此类条目可不填论文链接。请勿录入私人通信或联系方式。')} <a href="#notes/credits">${tr('Credit policy','署名说明')}</a></p>
 <div class="editgrid">
 ${simple('submittedBy',tr('Submitted by · optional','投稿人 · 选填'),'')}
 ${simple('creditDate',tr('Date communicated · optional','来稿日期 · 选填'),'','type="date"')}
 ${select('review',tr('Verification','核验状态'),b.review,[['',tr('No independent check recorded','未记录独立核验')],['checked',tr('Independently checked','已经独立核验')]])}
 ${select('permission',tr('Public disclosure','公开授权'),'',[['',tr('Local draft','仅限本机草稿')],['authorized',tr('Content and names authorized','条目内容和署名已获授权')]])}
 </div><p class="note">${tr('Confirm disclosure last. Editing the draft resets confirmation. All submitted GitHub files are public.','请最后确认授权。修改草稿后需重新确认。提交到 GitHub 的文件均公开。')}</p></details>`;
 const before={
  geometry,
  curvature:`<p class="note">${tr('Use global labels only for conclusions on the whole model. Give pointwise or conditional results below.','全局标签只填适用于整个模型的结论。点态结果和带条件结论请填在下方。')} <a href="#notes/curvature">${tr('Conventions','约定')}</a></p>
 <div class="editgrid">${select('ric',tr('Ricci sign','Ricci 符号'),b.ric,choices(ricLabels))}${signKeys.map(k=>select('sign-'+k,t(signNames[k]),b.signs[k]||'unlisted',choices(scales[k]))).join('')}</div>`,
  asymptotics:`<div class="editgrid">${select('end',tr('End','无穷远几何'),b.end,choices(endLabels))}${simple('avr',tr('Asymptotic volume ratio · LaTeX','渐近体积比 · LaTeX'),'','class="code"')}</div>`,
  limits:`<p class="note">${tr('Specify time direction, rescaling, basepoints, measures, noncollapsing and the status of uniqueness.','请说明时间方向、缩放方式、基点、测度、非塌缩条件与唯一性。')} <a href="#notes/limits">${tr('Definitions','定义')}</a></p>`,
  spectrum:`<p class="note">${tr('Specify the operator, sign, domain and weighted measure.','请注明算子、符号约定、定义域与加权测度。')}</p>`,
  stability:`${select('mode',tr('Stability filter','稳定性检索标签'),b.mode,choices(stabilityLabels))}
  <p class="note">${tr('Specify the perturbations and admissible slice.','请注明扰动类型和所用切片。')} <a href="#notes/index">${tr('Index conventions','指标约定')}</a></p>`,
  deformations:`<p class="note">${tr('Separate formal obstructions from local rigidity and global uniqueness.','请区分形式障碍、局部刚性和整体唯一性。')} <a href="#notes/index">${tr('Definitions','定义')}</a></p>`,
  sources:`<div id="ed-sources">${Array.from({length:citations},(_,i)=>refRow(i,b.sources[i])).join('')}</div>
 <div class="actions"><button type="button" id="add-source">${tr('Add reference','添加文献')}</button><span class="note">${tr('Clear both boxes to omit a reference.','清空该行两栏即可移除文献。')}</span></div>`
 };
 $('main').innerHTML=`<article class="editor"><h1>${editorLang}</h1>
 <p class="note intro">${tr('Drafts stay in this browser. Changes appear on the public site after a repository writer confirms the commit on GitHub.','草稿保存在当前浏览器。拥有仓库写入权限的人在 GitHub 确认提交后，修改才会公开。')}</p>
 <div class="load">
 <input type="search" id="lookup" placeholder="${tr('Find an entry to edit','查找已有条目')}" aria-label="${tr('Find an entry','查找条目')}">
 <select id="entrypick" aria-label="${tr('Choose an entry','选择条目')}"></select>
 ${d?`<a href="#admin">${tr('New entry','新增条目')}</a><a href="#${d.slug}">${tr('View entry','查看原条目')}</a>`:''}</div>
 <form id="catalogue-editor" autocomplete="off">
 <h2>${d?tr('Edit','编辑')+' · '+esc(shortTitle(d)):tr('New entry','新增条目')}</h2>
 <p class="note">${tr('One language is enough. Use $…$ for inline formulas. Add references in the last section and cite them by number.','中英文任选一种填写，行内公式用 $…$ 包围。请在末栏添加文献，在各项下填写文献序号。')}</p>
 <p class="note">${tr('A short result appears above the expandable statement. When you revise a statement, update the short result too or it will be cleared.','简短结论显示在可展开的陈述上方。修改陈述后请一并更新简短结论，未更新的旧结论会自动清除。')}</p>
 ${sections.map(({id,title,keys})=>`<details id="ed-section-${id}" class="block"${!d&&id==='geometry'?' open':''}>
 <summary>${esc(title)}</summary>${before[id]||''}${keys.filter(k=>!AtlasODE.keys.includes(k)).map(property).join('')}
 ${id==='curvature'?`<details class="ode" id="ed-ode"><summary>${tr('Curvature from the ODE','由 ODE 计算曲率')}</summary>
 <p class="note">${tr('Give the published inputs and references in Literature. Use the remaining fields for the atlas calculation. Include the scale and distinguish exact bounds from approximations.','把已有结论及文献序号填在“文献已有”中。其余各栏为本站推导，请注明尺度，区分精确界与近似值。')}</p>
 ${simple('extensionBy',tr('Extension by · optional','同法推广者 · 选填'),'')}
 ${simple('recordedBy',tr('Calculations entered by · optional','计算结果录入者 · 选填'),'')}
 ${AtlasODE.keys.map(property).join('')}</details>`:''}</details>`).join('')}
 ${d?select('highlight',tr('Recent updates','最近更新'),'',[
  ['',tr('Automatic','自动判断')],['yes',tr('Show as a substantive update','标为实质更新')],['no',tr('Exclude this edit','本次不列入')]
 ]):''}
 <div class="submit"><div class="actions">
 <button type="button" id="publish-link" class="primary">${tr('Review on GitHub','前往 GitHub 确认')}</button>
 <button type="submit">${tr('Preview','预览')}</button>
 <button type="button" id="save">${tr('Save draft','保存草稿')}</button>
 <button type="button" id="extra">${tr('Export JSON','导出 JSON')}</button>
 <button type="button" id="discard">${tr('Discard draft','放弃草稿')}</button></div>
 <div id="local" role="status">${restored?tr('Draft restored.','已恢复本机草稿。'):''}</div>
 <div id="check" role="alert" class="error"></div><div id="publish"></div></div>
 </form><section id="article" class="prose"></section></article>`;

 const form=$('catalogue-editor'),el=k=>form.elements.namedItem(k),read=k=>el(k).value.trim();
 const pair=k=>paired(read(k+'-en'),read(k+'-zh'));
 function shortResult(k){
  const previous=labels[k],brief=pair('brief-'+k);
  if(!equal(brief,previous||['','']))return brief[0]?brief:null;
  if(previous&&!equal(pair(k),old.fields[k]?.slice(0,2)))return null;
  return previous;
 }
 function showBrief(prop){
  const k=prop.dataset.prop,x=shortResult(k),sample=prop.querySelector('.brief summary span');
  if(!x){
   sample.textContent=labels[k]?tr('will be cleared','将清除原结论'):tr('optional','选填');
   return;
  }
  try{sample.innerHTML=textMath(t(x))}catch{sample.textContent=t(x)}
 }
 const setFamily=(ty,k)=>{el('family').innerHTML=fam(ty).map(([x,y])=>option(x,y,k)).join('')};
 function placeVolume(){
  const compact=read('compact')==='yes',volume=form.querySelector('[data-prop="volume"]');
  const block=$(compact?'ed-section-geometry':'ed-section-asymptotics');
  if(volume.parentElement!==block)block.append(volume);
  el('avr').closest('.editgrid').hidden=compact;
 }
 function list(){
  const q=$('lookup').value.toLowerCase();
  $('entrypick').innerHTML=option('',tr('New entry','新增条目'),d?.slug||'')+data.filter(z=>[...z.name,z.slug,z.authors,z.extensionBy,z.submittedBy,z.recordedBy].join(' ').toLowerCase().includes(q)).sort((x,y)=>shortTitle(x).localeCompare(shortTitle(y))).map(z=>option(z.slug,kindName(z.type)+' · '+shortTitle(z),d?.slug)).join('');
  if(q)$('entrypick').selectedIndex=0;
 }
 list();$('lookup').oninput=list;
 $('entrypick').onchange=e=>location.hash='admin'+(e.target.value?'/'+e.target.value:'');
 if(d)el('type').disabled=true;
 if(draft){
  if(!d)setFamily(draft.values.type,draft.values.family);
  for(const [k,v] of Object.entries(draft.values))if(el(k)&&k!=='permission')el(k).value=v;
  form.querySelectorAll('.prop').forEach(showBrief);
 }
 const credits=()=>$('ed-credits').open=!!(read('status')==='unpublished'||read('submittedBy')||read('creditDate')||read('review')||old.permission);
 credits();
 placeVolume();
 let auto=!d&&(!read('slug')||read('slug')===slugify(read('name-en')));
 function save(){
  try{
   const values=Object.fromEntries([...form.elements].filter(x=>x.name&&x.name!=='permission').map(x=>[x.name,x.value]));
   localStorage.setItem(key,JSON.stringify({base,values,n:citations,slug:values.slug}));
   $('local').textContent=tr('Saved in this browser.','草稿已保存到当前浏览器。');
  }catch{$('local').textContent=tr('Storage unavailable. Export a copy before leaving.','当前浏览器无法保存草稿。离开前请导出副本。')}
 }
 function changed(){
  $('publish').replaceChildren();$('article').replaceChildren();$('check').textContent='';save()
 }
 $('add-source').onclick=()=>{$('ed-sources').insertAdjacentHTML('beforeend',refRow(citations++));changed()};
 $('save').onclick=save;
 $('discard').onclick=()=>{
  if(!confirm(tr('Discard local edits to this entry?','放弃此条目的本机草稿？')))return;
  try{localStorage.removeItem(key)}catch{}
  open(target)
 };
 form.oninput=e=>{
  if(e.target!==el('permission'))el('permission').value='';
  if(e.target===el('status'))credits();
  if(e.target===el('slug'))auto=false;
  if(auto&&e.target===el('name-en'))el('slug').value=slugify(read('name-en'));
  if(e.target===el('type'))setFamily(read('type'),'classic');
  if(e.target===el('compact'))placeVolume();
  const prop=e.target.closest('.prop');
  if(prop)showBrief(prop);
  changed();
 };
 function compose(preview){
  const slug=read('slug');
  if(!d&&get(slug))throw Error(tr('This link already exists. Choose another or edit the existing entry.','链接名已使用。请更换名称或直接编辑已有条目。'));
  const next={...old,fields:{},briefs:{...old.briefs},sources:[],signs:{}};
  for(const k of signKeys){
   const v=read('sign-'+k);
   if(v!=='unlisted')next.signs[k]=v;
  }
  for(const k of ['name','summary','metric'])next[k]=pair(k);
  for(const k of ['type','family','year','authors','extensionBy','recordedBy','submittedBy','creditDate','review','permission','symmetry','keywords','status','dim','fits','spaceTex','formula','avr','ric','end','mode'])next[k]=read(k);
  for(const k of ['compact','kahler','gradient'])next[k]=triVal(read(k));
  if(next.type==='shrinking'){
   if(next.status==='candidate')next.family='pending';
   if(next.family==='pending'&&next.status==='unpublished')throw Error(tr('Choose the mathematical family for an unpublished construction.','请为未发表构造选择实际所属的构造族。'));
   if(next.family==='pending')next.status='candidate';
  }
  if(next.compact)next.end='compact';else if(old.compact&&next.end==='compact')next.end='other';
  if(!next.fits&&!d){
   const dim=next.dim.replace(/\s/g,'');
   if(/^\d+$/.test(dim))next.fits=dim;
   else if(/^n(≥|>=)\d+$/.test(dim))next.fits=dim.match(/\d+$/)[0]+'+';
   else if(/^2m,m(≥|>=)\d+$/.test(dim))next.fits=(2*Number(dim.match(/\d+$/)[0]))+'+even';
   else throw Error(tr('For variable dimensions set the dimension filter under Geometry.','一般维数请在“几何”里补充维数筛选规则。'))
  }
  if(!next.fits&&d&&d.dim!==next.dim)throw Error(tr('Update the dimension filter as well.','改动维数后请在几何栏一并更新维数筛选规则。'));
  const lookup={};
  for(let i=0;i<citations;i++){
   const url=urlFor(read('url'+i)),label=read('label'+i)||url;
   if(!label)continue;
   lookup[i+1]=next.sources.push({label,url});
  }
  for(const {keys} of sections)for(const k of keys){
   const val=pair(k),refs=read('cite-'+k),brief=shortResult(k);
   if(!equal(brief,labels[k]))next.briefs[k]=brief;
   if(!val[0]&&!refs&&!next.briefs[k])continue;
   if(!val[0])throw Error(t(terms[k])+tr(' needs a statement.','缺少陈述。'));
   next.fields[k]=[...val,refs?refs.split(/[\s,，]+/).map(x=>lookup[x]):[]];
  }
  if(old.permission&&!preview&&next.permission!=='authorized')throw Error(tr('Reconfirm permission for this revision.','请重新确认本次修订已获授权。'));
  validate(slug,next,preview);
  const change={};
  for(const [k,x] of Object.entries(next)){
   if(typeof x==='string'&&typeof old[k]==='string'&&old[k].trim()===x)continue;
   if(k==='signs'&&signKeys.every(name=>(old.signs[name]||'unlisted')===(x[name]||'unlisted')))continue;
   if(equal(old[k],x))continue;
   if(k==='fields'||k==='briefs'){
    const delta={};
    for(const name of Object.keys(terms))if(!equal(old[k][name],x[name]))delta[name]=x[name]??null;
    if(Object.keys(delta).length)change[k]=delta;
   }else change[k]=x;
  }
  const payload={schema:1,slug,base,change};
  if(d&&read('highlight'))payload.highlight=read('highlight')==='yes';
  return {next,payload};
 }
 function preview(b){
  const layout=handbook(b);
  $('article').innerHTML=`<h2>${textMath(t(b.name))}</h2>
  <p>${kindName(b.type)} · ${t(groupsOf(b.type)[b.family])} · ${math(b.spaceTex)} · ${math(dimension(b))}</p>
  ${creditsHTML({...d,...b})}
  <p>${textMath(t(b.summary))}</p>
  <div class="handbook"><h2>${esc(layout.find(s=>s.id==='geometry').title)}</h2>
  <p>${[b.compact==null?'':b.compact?tr('Compact','紧致'):tr('Noncompact','非紧致'),b.gradient?tr('Gradient','梯度'):tr('General vector field','一般向量场'),b.kahler==null?'':b.kahler?'Kähler':tr('Non-Kähler','非 Kähler'),textMath(b.symmetry)].filter(Boolean).join(' · ')}</p>
  ${t(b.metric)?`<p>${textMath(t(b.metric))}</p>`:''}${b.formula?`<div class="eq">${math(b.formula,true)}</div>`:''}
  ${previewSections(b,d)}
  <h2>${esc(layout.find(s=>s.id==='sources').title)}</h2>
  ${citeConstruction({...d,...b,slug:read("slug")})}<ol class="refs">${b.sources.map(x=>`<li><a target="_blank" rel="noopener noreferrer" href="${esc(x.url)}">${esc(x.label)}</a></li>`).join('')}</ol></div>`;
 }
 function act(task){
  $('check').textContent='';$('publish').replaceChildren();
  try{
   const {next,payload}=compose(task==='preview');preview(next);
   if(task==='preview'){$('article').scrollIntoView({block:'start'});return}
   if(!Object.keys(payload.change).length)throw Error(tr('No changes to publish.','没有可发布的更改。'));
   const file='r'+new Date().toISOString().replace(/\D/g,'')+'-'+payload.slug+'.json';
   if(task==='json'){exportFile(file,payload);return}
   const path='_data/atlas/'+file;
   const prefix=repo+'/new/main?filename='+encodeURIComponent(path),value=JSON.stringify(payload);
   const full=prefix+'&value='+encodeURIComponent(value),fits=full.length<7500;
   const dest=fits?full:prefix;
   $('publish').innerHTML=`<p>${fits?tr('Check the prefilled JSON, then choose “Commit changes” on GitHub.','请在 GitHub 核对预填内容，点击 Commit changes 确认提交。'):tr('This entry is long. Paste the copied JSON into the GitHub editor and choose “Commit changes”.','此条较长。请在 GitHub 编辑区粘贴已复制的 JSON，再点击 Commit changes 确认提交。')}</p>
   <p><a href="${esc(dest)}" target="_blank" rel="noopener noreferrer">${tr('Reopen GitHub','重新打开 GitHub')}</a> · <button type="button" id="copy">${tr('Copy JSON','复制 JSON')}</button> · <a href="#${payload.slug}">${tr('Entry after deployment','发布后的条目')}</a></p>
   <details class="proof"><summary>${tr('If the editor is blank, paste this text','如编辑区为空，粘贴以下内容')}</summary><p class="note">${path}</p><textarea readonly class="code" rows="5" id="jsonbody">${esc(value)}</textarea></details>
   <div id="copy-state" role="status"></div>`;
   const copy=async()=>{
    try{await navigator.clipboard.writeText(value);$('copy-state').textContent=tr('JSON copied.','已复制 JSON。')}
    catch{$('jsonbody').parentElement.open=true;$('jsonbody').select();$('copy-state').textContent=tr('Copy the selected text and paste it in GitHub.','请手动复制选中文字并粘贴至 GitHub。')}
   };
   $('copy').onclick=copy;
   if(!fits)copy();
   window.open(dest,'_blank','noopener,noreferrer');
  }catch(e){$('check').textContent=e.message;$('check').scrollIntoView({block:'center'})}
 }
 form.onsubmit=e=>{e.preventDefault();act('preview')};
 $('publish-link').onclick=()=>act('publish');
 $('extra').onclick=()=>act('json');
}
return {open,apply,recent,base:slug=>seq[slug]};
};
