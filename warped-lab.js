/* Numerical profiles with constant-curvature factors. No shooting solution is presupposed. */
window.WarpedLab=(()=>{
const presets={
 'positive-warped-expander':[2,2,1,1],
 'ricci-flat-link-expander':[2,2,0,1],
 'negative-warped-expander':[2,2,-1,1],
 's1-r3-expander':[2,1,0,0.8],
 's2-r2-expander':[1,2,1,1.3],
 'ivey-dancer-wang':[2,2,1,1/3],
 'bdgw-steady':[1,2,1,0.5]
};
function solve({d,u,factors,steady,L},fine=1){
 const l=steady?0:-.5, dims=[d,...factors.map(x=>x[0])],b=[0,...factors.map(x=>x[1])],mu=[d-1,...factors.map(([m,r,k])=>(m-1)*k)];
 const N=dims.length,n=1+dims.reduce((a,b)=>a+b,0);
 const sum=f=>dims.reduce((a,m,i)=>a+m*f(i),0);
 const sg=b.map((v,i)=>i?(mu[i]/(v*v)-l)/(d+1):0);
 const k=(l+u+sum(i=>sg[i]))/d;
 const scale=Math.max(1,Math.abs(k),...sg.map(Math.abs));
 let s=(scale>1000 ? .006 : .003)/(fine*Math.sqrt(scale));
 const c=u*(-d*k/3-sum(i=>sg[i])-u-l)/(6+2*d);
 // Cubic coefficients of H_i, then fourth and fifth order radius terms.
 const e=-l+2*d*k/3;
 const gamma=sg.map((x,i)=>i?-x*(mu[i]/b[i]**2+e)/(d+3):0);
 const omega=-(d*k*k/9+sum(i=>sg[i]**2+3*gamma[i])+3*c)/(5*d);
 const a4=sg.map((x,i)=>(gamma[i]+x*x/2)/4),a5=(omega+k*k/18)/4;
 let y=[...b.map((v,i)=>i?v*(1+sg[i]*s*s/2+a4[i]*s**4):s-k*s**3/6+a5*s**5),
  ...sg.map((x,i)=>i?b[i]*(x*s+4*a4[i]*s**3):1-k*s*s/2+5*a5*s**4),u*s+c*s**3,u+3*c*s*s];
 // Evolve a,a',v,v' directly. This avoids subtracting two O(1/s) terms for v at the bolt.
 function rhs(z){
  const H=dims.map((_,i)=>z[N+i]/z[i]),v=z[2*N],w=z[2*N+1],xi=sum(i=>H[i])+v;
  const dw=dims.map((m,i)=>((i?mu[i]-(m-1)*z[N+i]**2:(m-1)*(1-z[N])*(1+z[N]))/z[i])-l*z[i]-(sum(j=>i===j?0:H[j])+v)*z[N+i]);
  return [...z.slice(N,2*N),...dw,w,(sum(i=>H[i]**2)-l)*v-xi*w];
 }
 function step(z,h){
  const plus=(a,m)=>z.map((v,i)=>v+a[i]*m),p=rhs(z),q=rhs(plus(p,h/2)),r=rhs(plus(q,h/2)),t=rhs(plus(r,h));
  return z.map((v,i)=>v+h/6*(p[i]+2*q[i]+2*r[i]+t[i]));
 }
 const results={},bands={};
 let last,drift=0,traceErr=0,steps=0;
 function sample(r,z){
  const zp=rhs(z),H=dims.map((_,i)=>z[N+i]/z[i]),v=z[2*N],U=H.map((h,i)=>r?-zp[N+i]/z[i]:i?-sg[i]:k);
  // Use v′ for radial Ricci. The independent sectional sum loses digits near the singular orbit.
  const rho=H.map((h,i)=>l+(r?v*h:i?0:u)),rs=l+(r?z[2*N+1]:u),rsK=sum(i=>U[i]),R=rs+sum(i=>rho[i]);
  const slopes={'Ric s':r?sum(i=>H[i]*(rho[i]-rs))-v*rs:0};
  const row={R,'Ric s':rs};let tr=2*rsK;
  for(let i=0;i<N;i++){
   const m=dims[i],a=i+1;
   row['Ric '+a]=rho[i];slopes['Ric '+a]=r?H[i]*(rs-rho[i])-v*U[i]:0;row['U'+a]=U[i];
   if(m>1){
    const V=r?(mu[i]/(m-1)-z[N+i]**2)/z[i]**2:i?mu[i]/((m-1)*b[i]**2):k;
    row['V'+a]=V;tr+=m*(m-1)*V;
   }
   for(let j=0;j<i;j++){
    const W=r?-H[i]*H[j]:j?0:-sg[i];
    row['W'+(j+1)+a]=W;tr+=2*m*dims[j]*W;
   }
  }
  if(r){
   traceErr=Math.max(traceErr,Math.abs(tr-R),Math.abs(rs-rsK));
   if(steady)drift=Math.max(drift,Math.abs(R+v*v-(d+1)*u));
  }
  const K=Object.entries(row).filter(([a])=>/^[UVW]/.test(a)).map(([,x])=>x);
  const mult=Object.entries(row).filter(([a])=>a.startsWith('Ric')).map(([,x])=>x);
  row['K min']=Math.min(...K);row['K max']=Math.max(...K);
  row['Ric min']=Math.min(...mult);row['Ric max']=Math.max(...mult);
  if(!Object.values(row).every(Number.isFinite))throw Error();
  for(const [key,val] of Object.entries(row)){
   let obj=results[key]??={lo:val,hi:val,atLo:r,atHi:r,initial:val,zeros:[]};
   if(val<obj.lo){obj.lo=val;obj.atLo=r}
   if(val>obj.hi){obj.hi=val;obj.atHi=r}
   // A change through an exact sampled zero needs two nonzero neighbors.
   if(val){
    if(obj.prev*val<0)obj.zeros.push([obj.prevR,r]);
    obj.prev=val;obj.prevR=r;
   }
   if(Object.hasOwn(slopes,key)){
    const cur=bands[key]??={turns:[]},dv=slopes[key];
    if(!steady && key==='Ric s' && Number.isFinite(obj.end)){
     // Piecewise-linear Stieltjes sums, independent of derivative interpolation.
     const v=cur.variation??={P:0,N:0,M:0,B:0,drops:0,dir:0};
     const delta=val-obj.end;
     if(delta>0){v.P+=delta;v.dir=1}
     if(delta<0){
      if(v.dir!==-1)v.drops++;
      v.dir=-1;v.N-=delta;v.M-=delta*v.P;v.B-=delta*v.P*v.P;
     }
    }
    if(Math.abs(dv)>1e-10*(1+Math.abs(val))){
     if(cur.dv*dv<0){
      const dt=r-cur.r,t=cur.dv/(cur.dv-dv);
      cur.turns.push({min:dv>0,left:cur.r,right:r,at:cur.r+dt*t,value:cur.val+.5*dt*t*cur.dv});
     }
     cur.r=r;cur.val=val;cur.dv=dv;
    }
   }
   obj.end=val;
  }
  last={r,slope:zp.slice(0,N)};
 }
 sample(0,y);sample(s,y);
 while(s<L){
  if(++steps>140000)throw Error();
  const h=Math.min(L-s,Math.min((scale>1000 ? .008 : .036)*s,.034,.5/(1+Math.abs(y[2*N])+sum(i=>Math.abs(y[N+i]/y[i]))))/fine);
  y=step(y,h);s+=h;sample(s,y);
 }
 const A=steady?null:sum(i=>mu[i]/last.slope[i]**2-(n-2));
 let depth=null;
 const radial=bands['Ric s'],v=radial?.variation,turns=radial?.turns;
 if(v&&u>.5&&v.dir===1&&v.drops===2&&v.B>0&&v.M>0&&turns.length===3&&
     turns[0].min&&!turns[1].min&&turns[2].min&&turns[0].value<0&&turns[2].value<0){
  const base=results['Ric s'].initial-v.N;
  const first=base+v.M*v.M/v.B,last=base+v.B/v.M;
  if(first<0&&last<0)depth={first,last,diff:last-first,err:Math.max(Math.abs(first-turns[0].value),Math.abs(last-turns[2].value))};
 }
 return {results,bands,A,k,sg,drift,traceErr,scale,steps,depth,slopes:last.slope};
}
const fmt=x=>x===0?'0':Number(x.toPrecision(6)).toString();
const has=slug=>Object.hasOwn(presets,slug);
function mount(node,slug,zh){
 const tr=(a,b)=>zh?b:a,[d,e,K,u]=presets[slug],steady=slug.endsWith('steady')||slug==='ivey-dancer-wang';
 const fixed=slug.startsWith('s1-')||slug.startsWith('s2-'),lock=fixed||slug==='bdgw-steady';
 const radial=slug==='ricci-flat-link-expander'||slug==='ivey-dancer-wang'?2:1;
 const input=(k,label,x,min,max,step='any',ro=false)=>`<label>${label}<input type="number" name="${k}" value="${x}" min="${min}" max="${max}" step="${step}" required ${ro?'readonly':''}></label>`;
 const factor=i=>`<div class="w-grid factor">${input('m',tr('Dimension ','维数 ')+i,e,K===0?1:2,12,1,fixed)}${input('b','b'+i+'(0)',2,steady ? .25 : .001,10)}${input('theta','K'+i,K,K<0?-3:K===0?0:.01,K<0?-.01:K===0?0:3,'any',fixed||K===0)}</div>`;
 node.innerHTML=`<form class="w-lab"><p>${tr('The first factor is a collapsing unit sphere of dimension d. Enter u = −f″(0), the final radius L and the dimension, initial radius and intrinsic sectional curvature of each remaining space form.','首因子为塌缩的 d 维单位球面。输入 u = −f″(0)、截断距离 L 及其余每个空间形式的维数、初始半径、内蕴截面曲率。')}</p>
 ${slug==='positive-warped-expander'||slug==='s2-r2-expander'?`<div class="actions">${tr('Examples','示例')} <button type="button" data-sample="1">d = 1, u = 4/5</button><button type="button" data-sample="3">d = 1, u = 9/10</button>${fixed?'':'<button type="button" data-sample="2">d = 2, u = 5/6</button>'}</div>`:''}
 <div class="w-grid">${input('d','d',d,radial,12,1,lock)}${input('u','u',u,.01,8)}${input('L','L',25,1,100)}</div>
 <div class="factors">${factor(2)}</div>
 <div class="actions">${fixed?'':`<button type="button" data-add>${tr('Add factor','增加因子')}</button><button type="button" data-remove disabled>${tr('Remove last','移除末项')}</button>`}
 <button type="submit" class="primary">${tr('Compute','计算')}</button></div>
 <p class="note">${tr('Fourth-order Runge–Kutta with a second run at half step. Global bounds use the analytic formulas. The tables sample [0,L] and may miss zeros or interior extrema.','四阶 Runge–Kutta 积分，并将步长减半复算。全局界由解析公式给出。表格仅列出 [0,L] 上的采样结果，可能遗漏零点和内部极值。')}</p>
 <div class="w-answer" role="status"></div></form>`;
 const form=node.querySelector('form'),out=form.querySelector('.w-answer'),box=form.querySelector('.factors');
 const reset=()=>out.replaceChildren();
 form.oninput=reset;
 form.querySelectorAll('[data-sample]').forEach(button=>button.onclick=()=>{
  const mode=Number(button.dataset.sample);
  box.innerHTML=factor(2);
  if(!fixed){
   form.querySelector('[data-add]').disabled=false;
   form.querySelector('[data-remove]').disabled=true;
  }
  for(const [field,x] of Object.entries({d:mode===2?2:1,u:mode===2?5/6:mode===3 ? .9 : .8,L:10,m:2,b:mode===2 ? .001 : .01,theta:1})){
   form.querySelector('[name="'+field+'"]').value=x;
  }
  form.requestSubmit();
 });
 if(!fixed){
  const add=form.querySelector('[data-add]'),rm=form.querySelector('[data-remove]');
  const refresh=()=>{reset();rm.disabled=box.childElementCount<=1;add.disabled=box.childElementCount>=5};
  add.onclick=()=>{box.insertAdjacentHTML('beforeend',factor(box.childElementCount+2));refresh()};
  rm.onclick=()=>{box.lastElementChild.remove();refresh()};
 }
 form.onsubmit=ev=>{
  ev.preventDefault();reset();
  const val=(k,root=form)=>+root.querySelector('[name="'+k+'"]').value;
  const factors=[...box.children].map(x=>['m','b','theta'].map(k=>val(k,x)));
  if(factors.some(([m,r,k])=>(m-1)*k/r**2<= (steady?0:-.5))){
   out.textContent=tr('Each remaining factor must satisfy (m−1)K/b² > λ.','其余各因子需满足 (m−1)K/b² > λ。');return;
  }
  try{
   const opt={d:val('d'),u:val('u'),L:val('L'),factors,steady},coarse=solve(opt),fine=solve(opt,2),rows=fine.results;
   const delta=Math.max(...Object.keys(rows).map(k=>Math.abs(rows[k].end-coarse.results[k].end)));
   if(!(delta<1e-3&&fine.traceErr<1e-4))throw Error();
   const headers=tr(['Quantity','Initial','Min @ s','Max @ s','Final','Sign brackets'],['分支','初值','最小值 @ s','最大值 @ s','末值','变号区间']);
   const tbl=keys=>`<div class="w-table"><table><thead><tr>${headers.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${keys.map(k=>{
    const a=rows[k];
    return `<tr><th>${k}</th><td>${fmt(a.initial)}</td><td>${fmt(a.lo)} @ ${fmt(a.atLo)}</td><td>${fmt(a.hi)} @ ${fmt(a.atHi)}</td><td>${fmt(a.end)}</td><td>${a.zeros.map(([x,y])=>'['+fmt(x)+', '+fmt(y)+']').join(' ')||'—'}</td></tr>`;
   }).join('')}</tbody></table></div>`;
   const example=opt.factors.length!==1?null:slug==='positive-warped-expander'&&opt.d>1?['odeSpiral',tr('Oscillating family','振荡族')]:['s2-r2-expander','positive-warped-expander'].includes(slug)?['odeThree',tr('A three-crossing example','径向三次变号示例')]:null;
   const analysisLinks=steady?'':'<p><a href="#'+slug+'/odeTurns">'+tr('Derivative equations','导数方程')+'</a> · <a href="#'+slug+'/odeCounts">'+tr('End signs','末端符号')+'</a>'+(example?' · <a href="#'+slug+'/'+example[0]+'">'+example[1]+'</a>':'')+'</p>';
   const cols=tr(['Branch','Sign changes','Turning points','Derivative sign bracket','Value @ s (approx.)'],['分量','变号次数','极值类型','导数变号区间','近似值 @ s']);
   let agrees=true;
   const bandBody=Object.entries(fine.bands).map(([name,{turns}])=>{
    const a=coarse.bands[name].turns;
    const zs=rows[name].zeros,low=coarse.results[name].zeros;
    const stable=zs.length===low.length&&zs.every(([x,y],i)=>x<=low[i][1]&&y>=low[i][0])&&turns.length===a.length&&turns.every((x,i)=>x.min===a[i].min&&x.left<=a[i].right&&x.right>=a[i].left);
    if(!stable)agrees=false;
    const td=(render)=>turns.map(render).join('<br>')||'—';
    return `<tr><th>${name}${stable?'':' *'}</th><td>${zs.length}</td><td>${td(t=>t.min?tr('min','极小'):tr('max','极大'))}</td><td>${td(t=>'['+fmt(t.left)+', '+fmt(t.right)+']')}</td><td>${td(t=>fmt(t.value)+' @ '+fmt(t.at))}</td></tr>`;
   }).join('');
   let comparison='';
   if(fine.depth&&['positive-warped-expander','s2-r2-expander'].includes(slug)){
    const {first,last,diff,err}=fine.depth,other=coarse.depth;
    const margin=other?Math.max(1e-7,err,other.err,Math.abs(first-other.first),Math.abs(last-other.last)):Infinity;
    const label=agrees&&Math.abs(diff)>8*margin
      ?diff>0?tr('The first is lower.','首个较低。'):tr('The last is lower.','末个较低。')
      :tr('The ordering is unresolved at this precision.','当前精度不能判定次序。');
    comparison=`<p class="depth"><a href="#${slug}/odeDepth">${tr('Radial minima by integration','积分法比较径向极小值')}</a> · ${tr('first','首个')} ≈ ${fmt(first)} · ${tr('last','末个')} ≈ ${fmt(last)}<br>${tr('Last minus first','末个减首个')} ≈ ${fmt(diff)}${tr(". ","。")}${label}${tr(" ","")}${tr('Numerical estimate on [0,L] only.','仅为 [0,L] 上的数值估计。')}</p>`;
   }
   const bands=`<p><b>${tr('Ricci eigenvalues on the sampled interval','采样区间内的 Ricci 特征值')}</b></p>
    <div class="w-table w-turns"><table><thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${bandBody}</tbody></table></div>
    <p class="note">${tr('Ric s is radial. Ric 1 is the collapsing sphere. Rows count sampled sign changes only. Turning points use derivative signs and linear interpolation of the derivative. Tangencies and closely spaced events can be missed.','Ric s 为径向，Ric 1 为塌缩球面方向。只统计采样变号。极值位置由导数变号区间和导数线性插值估计，可能遗漏相切零点或间距很小的零点和极值。')} ${agrees?tr('Both step sizes give matching brackets.','两种步长所得区间逐一相交。'):tr('* The two step sizes disagree. Treat marked rows as unresolved.','* 两种步长的结果不一致，带星号的分量尚不能判定。')}</p>`;
   out.innerHTML=`<p><b>${tr('Initial data','初始数据')}</b> · R(0) = ${fmt(rows.R.initial)} · κ = ${fmt(fine.k)} · σ = (${fine.sg.slice(1).map(fmt).join(', ')})</p>
   <p><b>${tr('Sharp global Ricci bounds','Ricci 曲率全局精确界')}</b> · <a href="#${slug}/${slug==='bdgw-steady'?'odeRicciSigns':'odeEnvelope'}">${tr('Derivation','推导')}</a><br>min = ${steady?'0':'−1/2'} · ${steady||opt.u>=.5?'max':'sup'} = ${fmt(steady?opt.u:Math.max(0,opt.u-.5))}<br>${!steady&&opt.u<.5?tr('Ricci is negative. The minimum occurs on tangents to the singular orbit. The supremum is approached at infinity.','Ricci 负定。最小值在奇异轨道切向取到，上确界仅在无穷远处逼近。'):tr('The minimum and maximum occur on tangents and normals to the singular orbit, respectively.','最小值和最大值分别在奇异轨道的切向与法向取到。')}</p>
   <p><b>${tr('Sharp global bounds for K and the curvature operator','截面曲率与曲率算子全局精确界')}</b><br>inf = ${fmt(Math.min(0,rows['K min'].initial))} · sup = ${fmt(Math.max(0,rows['K max'].initial))} · ${tr('rounded from the analytic formula','由解析公式代入，数值已取舍')}</p>
   <hr><p><b>${tr('Sampled extrema','采样极值')}</b> · 0 ≤ s ≤ ${opt.L}</p>${tbl(['R','Ric min','Ric max','K min','K max'])}
   ${bands}${comparison}${analysisLinks}
   <details><summary>${tr('All curvature eigenvalues','全部曲率特征值')}</summary>${tbl(Object.keys(rows).filter(k=>/^(Ric (s|\d)|[UVW])/.test(k)))}</details>
   <p class="note">${steady?tr('Maximum drift of R + |∇f|²','R + |∇f|² 最大漂移')+' ≈ '+fmt(fine.drift):tr('Using a′(L) in place of the limiting slopes gives 𝒜 ≈ ','用 a′(L) 代替极限斜率得 𝒜 ≈ ')+fmt(fine.A)+tr('. This cannot decide the threshold.','。此近似不能判定临界等号。')} ${tr('Largest endpoint difference after step halving','步长减半后的最大末值差')} ≈ ${fmt(delta)} · ${tr('Trace residual','迹残差')} ≈ ${fmt(fine.traceErr)}.</p>`;
  }catch{out.textContent=tr('Profile failed numerical checks. Try a shorter interval or different initial values.','数值核查未通过。请缩短区间或调整初值。')}
 };
}
return {has,solve,mount,presets};
})();
