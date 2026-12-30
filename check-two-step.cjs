/* Algebra and finite sampling checks. The sign proof is in the entry and check-critical.py. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const source=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const window={};
const ATLAS_DATA=[],ATLAS_FACTS=[],AtlasBriefs={};
eval(source('census-two-step.js'));
assert.equal(ATLAS_DATA.length,7);
assert.equal(ATLAS_FACTS.length,7);
const readEdges=()=>{
 const t=String.raw;
 const groups=eval(source('census-two-step.js').replace('triples.forEach','return triples;triples.forEach'));
 return groups.map(([slug,,params,edges])=>{
  const strings=edges.replaceAll('\\,','').replaceAll('-t^2','-T').replaceAll('a^{-1}','b').replace(/t_(\d)/g,'t$1').replaceAll('\\ ',' ').slice(2,-2).split('), (');
  return [slug,strings.map(g=>g.split(',').map(x=>x.replace(/^(-?)(.*)(\d\d)$/,'$1$3$2')).join(' ')).join(' | ')]
 });
};
const testQuartics=()=>{
 const triples=readEdges();
 const I=Array.from({length:8},(_,i)=>i),L=Array.from({length:11},(_,i)=>i);
 const check=(bool,e)=>{if(!bool)throw Error(String(e))},near=(x,y)=>check(Math.abs(x-y)<1e-9,[x,y]);
 let out=[];
 for(let it=0;it<3;it++){
 const raw=triples[it][1], E=raw.split(" | ").flatMap((l,k)=>l.split(" ").map(a=>{let [,s,i,j,c]=a.match(/^(-?)(.)(.)(.*)$/);return [i-1,j-1,8+k,(s?-1:1)*({t1:.8,t2:.5,t3:Math.sqrt(.11),T:4,a:it===1?-2:(9+Math.sqrt(17))/8,b:it===1?-.5:8/(9+Math.sqrt(17))}[c]||1)]}))
 const G=()=>L.map(i=>L.map(j=>L.map(k=>0)));
 let B=G();
 for(let [i,j,k,v]of E){B[j][i][k]=v;B[i][j][k]=-v}
 const Pf=(p,x,y,z)=>!p.length?1:p.slice(1).reduce((t,j,k)=>t+(-1)**k*(x*B[j][p[0]][8]+y*B[j][p[0]][9]+z*B[j][p[0]][10])*Pf(p.slice(1).filter(l=>l!==j),x,y,z),0)
 for(let x=0;x<=4;x++)for(let y=0;y<=4;y++)for(let z=0;z<=4;z++){
 let r=Pf(I,x,y,z),expected=[(x*x+y*y+z*z)*(.8*x*x+.5*y*y+Math.sqrt(.11)*z*z),-(x**4+y**4+z**4+2.5*x*x*y*y),(4*x*x+y*y+z*z)**2+x*x*z*z][it];
 near(r,expected)
 }
 for(let s=0;s<250;s++)for(const i of L){let col=E.filter(([x,y,k])=>[x,y,k].includes(i)),factor=Math.sqrt((i<8?.3:.4)/col.reduce((t,e)=>t+e[3]**2,0));for(let e of col)e[3]*=factor}
 for(let [i,j,k,v] of E){B[j][i][k]=v;B[i][j][k]=-v}
 let D=G(),Rm=0,rec=L.map(i=>L.map(j=>0));
 for(let i of L)for(let j of L)for(let k of L)D[i][j][k]=(B[i][j][k]-B[j][k][i]+B[k][i][j])/2
 for(let i of L)for(let j of L)for(let k of L)for(let l of L){
 let v=0;for(let a of L)v+=D[j][k][a]*D[i][a][l]-D[i][k][a]*D[j][a][l]-B[i][j][a]*D[a][k][l]
 Rm+=v*v;if(i===l)rec[j][k]+=v
 }
 for(let i of L)for(let j of L)near(rec[i][j],i===j?(i<8?-.15:.2):0)
 let trace=0;for(let i of I)for(let j of I)for(let k of I)for(let l of I)for(let a=8;a<=10;a++)for(let b=8;b<=10;b++)trace+=B[i][j][a]*B[j][k][b]*B[k][l][a]*B[l][i][b]
 near(Rm*8,3*64*.09/3+4*8*.09+trace);out.push([triples[it][0],Rm])
 }
 return out;
};
console.log('Pfaffian grids and Koszul contractions',testQuartics());
eval(source('warped-lab.js'));
const solve=window.WarpedLab.solve;
const critical=(m,a0=null)=>{let p=z=>-((m-1)**2)+2*m*(m+1)*z*z-2*m*(m+3)*z**(m+1)+(m+1)**2*z**(2*m);let g=z=>(2+2*m*z**(m+1)-(m-1)*z**(m-1)*(1-z**(m+1))/(1-z**(m-1)))/(m+1);let a=0,b=.999;for(let k=0;k<46;k++){let z=(a+b)/2;if(p(z)>0)b=z;else a=z}a=a0||a;let u=1/(2*g(a)),U=2*u/(m+1),K=.5-2*u/m,y=1/a,A=r=>U*(r*r+(r===1?2/(m-1):(r*r-1)/(r**(m-1)-1))),I=0,B=0;for(let j=0;j<3000;j++){let r=1+(y-1)*(j+.5)/3000;I+=A(r)/r*(y-1)/3000;B+=A(r)*(r/y)**m*(y-1)/y/3000}let P=U*(1-a**(m+1)),M=(m-1)*a**(m-1)/(2*(1-a**(m-1))),D=(1-m+2*u/P-2*M),C=I/m+P*A(y)/m+2*K*(I-(m+M)*(I-B)/(m+1))+(K-1)*P*A(y)*D/(4*u); return {m,a,u,K,I,A:A(y),B,C,U,M,P,D}};
const lower=(m,b,solve,fine=2)=>{const u=(m+1)/4,K=.5/m/(m+1),a=((m-1)**2*(m+3)/(8*m*K))**(1/(m+1)),c=((m+3)/2/K)**(1/(m+3)),cs=(m-1)*a**(1-m)/2+2*m*K*a*a/(m+3),cn=c**(-m-1)+(m+1)*K*c*c/(m+3),ts=u*cs*b**(2*(m-1)/(m+1)),tn=u*cn*b**(2*(m+1)/(m+3)),p=solve({d:1,u:u+(ts+tn)/2,factors:[[m,b,1]],L:5,steady:false},fine);return [m,b,fine,ts,tn,...["Ric s","Ric 2"].map(k=>[p.results[k].zeros.length,p.bands[k].turns.filter(t=>!t.min)[0]?.value])]};
for (const m of [2,3,4,7]){
 const {u,C}=critical(m);
 for(const fine of [2,4]){
  const b=.01;
  const r=solve({d:1,u,factors:[[m,b,1]],L:.15,steady:false},fine);
  assert.equal(r.results['Ric s'].zeros.length,2);
  assert.ok(Math.abs(r.bands['Ric s'].turns[0].value/(b*b)-C)<.00025);
 }
 const between=lower(m,.002,solve);
 assert.equal(between[5][0],1);
 assert.equal(between[6][0],2);
 const sample=u=>solve({d:1,u,factors:[[m,.01,1]],L:17,steady:false},2);
 assert.equal(sample(u).results['Ric s'].zeros.length,3);
 assert.equal(sample((m+1)/4).results['Ric s'].zeros.length,1);
 if(m>=3){
  const at=sample(m/4);
  assert.equal(at.bands['Ric s'].turns.length,1);
  assert.equal(at.bands['Ric 2'].turns.length,0);
 }
}
for (const d of [1,2]){
 const sample=solve({d,u:d===1?.75:.9,factors:[[2,200,1],[4,400,1]],L:22,steady:false},2);
 for(const key of ['Ric s','Ric 1','Ric 2','Ric 3']){
  const count=key==='Ric s'||key==='Ric 1'?1:0;
  assert.equal(sample.results[key].zeros.length,count);
  assert.equal(sample.bands[key].turns.length,count);
 }
}
for(const [u,counts] of [[1.25,[1,1,0,0]],[critical(4).u,[3,1,2,2]]]){
 const sample=solve({d:1,u,factors:[[2,.01/Math.sqrt(3),1],[2,.0100001/Math.sqrt(3),1]],L:22,steady:false},2);
 ['Ric s','Ric 1','Ric 2','Ric 3'].forEach((key,i)=>assert.equal(sample.results[key].zeros.length,counts[i]));
}
console.log('Finite samples at the lower and upper thresholds passed.');

// Independent numerical check of the limiting system.
// These are approximate starting data near the core, not rigorous ratio bounds.
const normalized=(p,k,alpha,h=.008,total=72)=>{
 const m=p+k,c=(m-1)/m,g=c/2,w=Math.sqrt((m-1)*(9-m))/(2*m),t=1e-5,y=(1-alpha)/(p+k*alpha)
 let v=[1-t,t*y,y,m/2]
 const f=([z,X,Y,W])=>{
 let a=z*z+((1-z)**2+p*k*X*X)/m
 return [-(1-a)*z,(1-a)*(Y-X),-2*(1+k*Y)*(1-p*Y)*X/m,-(1+a)*W+((m+1)*z*z-2*z+p*k*X*X)/2]
 }
 let min=Infinity,max=-Infinity
 for(let j=0;j*h<total;j++){let s=(v,a,y)=>v.map((x,k)=>x+a*y[k]),a=f(v),b=f(s(v,h/2,a)),e=f(s(v,h/2,b)),d=f(s(v,h,e));v=v.map((x,i)=>x+h/6*(a[i]+2*b[i]+2*e[i]+d[i]));if(j*h>total-15){min=Math.min(min,v[3]/v[0]);max=Math.max(max,v[3]/v[0])}}
 let [z,X,Y,W]=v,l=X*X+((g*X-c*Y)/w)**2
 return [p*k*l/4/z,min,max];
};
for(const [m,alpha] of [[4,.07256],[5,.1148],[6,.157],[7,.20358],[8,.26534]]){
 const a=normalized(2,m-2,alpha,.01),b=normalized(2,m-2,alpha,.005);
 assert.ok(Math.abs(a[0]-b[0])<1e-6 && Math.abs(a[0]-1)<.002);
 assert.ok(a[1]<-.8 && a[2]>.8 && b[1]<-.8 && b[2]>.8);
}
console.log('Independent limiting system samples passed.');
