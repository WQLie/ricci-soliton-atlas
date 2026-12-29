/* Smooth reflexive polytopes. Rays are INWARD normals with support -1.
   The moment coordinates here are for g/2. No quadrature library is needed.
   Input and output conventions are described in the toric Fano table. */
(function(host){
'use strict';
const dot=(u,v)=>{let z=0;for(let i=0;i<u.length;i++)z+=u[i]*v[i];return z};
function elimination(A,b) {
 const n=A.length,C=A.map((v,i)=>v.concat(b?b[i]:0));let det=1;
 for(let i=0;i<n;i++){
   let p=i;
   for(let j=i+1;j<n;j++)if(Math.abs(C[j][i])>Math.abs(C[p][i]))p=j;
   if(Math.abs(C[p][i])<1e-11)return [0,[]];
   if(p!==i){[C[p],C[i]]=[C[i],C[p]];det=-det}
   let h=C[i][i];det*=h;
   for(let j=i;j<=n;j++)C[i][j]/=h;
   for(let j=0;j<n;j++) if(j!==i){
     let z=C[j][i];if(z)for(let k=i;k<=n;k++)C[j][k]-=z*C[i][k];
   }
 }
 return [det,C.map(w=>w[n])];
}
function vertices(rays){
 const d=rays[0].length, vs=[],A=[],rhs=Array(d).fill(-1);
 function walk(i){
   if(A.length===d){
    const [det,w]=elimination(A,rhs);
    if(!det||rays.some(r=>dot(r,w)<-1-1e-8))return;
    if(Math.abs(Math.abs(det)-1)>1e-8||rays.filter(r=>Math.abs(dot(r,w)+1)<1e-8).length!==d)throw Error('Expected a smooth fan');
    vs.push(w.map(x=>Math.round(x)));
    return;
   }
   for(let j=i;j<=rays.length-(d-A.length);j++){A.push(rays[j]);walk(j+1);A.pop()}
 }
 walk(0);return vs;
}
// Pulling triangulation. Cone each face from its first vertex to the facets missing it.
function triangulate(rays,V){
 const cells=[],d=rays[0].length,B=Array(d).fill(0);let D=0;
 const masks=V.map(v=>rays.reduce((b,r,i)=>dot(r,v)===-1?b|(1<<i):b,0));
 if(!V.length||rays.length>30)throw Error('Unsupported moment polytope');
 function rec(part,remain){
  const i=remain[0], s=part.concat([V[i]]);
  if(s.length===d+1) {
   const a=Math.round(Math.abs(elimination(s.slice(1).map(v=>v.map((t,j)=>t-s[0][j])))[0]));
   if(!a)throw Error('Degenerate simplex');
   D+=a;
   for(const v of s)for(let j=0;j<d;j++)B[j]+=a*v[j];
   cells.push([a,s]);return;
  }
  for(let j=0;j<rays.length;j++)if(!(masks[i]&(1<<j))){
    const face=remain.filter(k=>masks[k]&(1<<j));
    if(face.length>=d+1-s.length)rec(s,face);
  }
 }
 rec([],V.map((_,i)=>i));return {D,B,cells};
}
function compute(rays,N=40,V=vertices(rays)){
 const d=rays[0].length, {D,B,cells}=triangulate(rays,V);
 const zero=()=>Array(d).fill(0);
 const fac=[1];for(let j=1;j<=d+N+2;j++)fac[j]=fac[j-1]*j;
 const w=new Float64Array(N+1),h=new Float64Array(N+1);
 for(let k=0;k<=N;k++)w[k]=1/fac[d+k];
 // The exponential integral on a simplex of lattice volume a is
 // a exp(s) sum h_k(t_0,...,t_d)/(d+k)!, where h_k is complete homogeneous
 // and t_i = -c.v_i-s. Differentiate in all vertex values holding s fixed.
 function moments(c){
   const M=zero(), H=zero().map(zero),T=new Float64Array(d+1),G=new Float64Array(d+1),A=new Float64Array(d+1);
   let Z=0;
   for(const [a,vs] of cells){
    let s=Infinity;
    for(let i=0;i<=d;i++){T[i]=-dot(c,vs[i]);s=Math.min(s,T[i])}
    h.fill(0);h[0]=1;G.fill(0);
    for(let i=0;i<=d;i++){
     T[i]-=s;
     for(let k=1;k<=N;k++)h[k]+=T[i]*h[k-1];
    }
    const e=a*Math.exp(s);let z=0;
    for(let k=0;k<=N;k++)z+=w[k]*h[k];Z+=z*e;
    for(let i=0;i<=d;i++){
      let g=0;A.fill(0);const t=T[i],v=vs[i];
      for(let k=1;k<=N;k++){
        g=h[k-1]+t*g;G[i]+=g*w[k];
        if(k<N)for(let j=0;j<=i;j++)A[j]=g+T[j]*A[j];
        if(k<N)for(let j=0;j<=i;j++){
          const coef=(i===j?2:1)*A[j]*w[k+1];
          // Keep the triangular entries in a separate accumulated buffer.
          acc[i][j]+=coef;
        }
      }
      for(let l=0;l<d;l++)M[l]+=e*G[i]*v[l];
      for(let j=0;j<=i;j++){
        const coef=e*acc[i][j],u=vs[j];acc[i][j]=0;
        for(let l=0;l<d;l++)for(let m=0;m<=l;m++)
          H[l][m]+=coef*(v[l]*u[m]+(i===j?0:u[l]*v[m]));
      }
    }
   }
   for(let j=0;j<d;j++)for(let l=0;l<j;l++)H[l][j]=H[j][l];
   return {Z,M,H};
 }
 const acc=Array.from({length:d+1},()=>new Float64Array(d+1));
 const ke=B.every(x=>x===0);let c=zero(),m=moments(c),res=0;
 for(let k=0;k<30;k++){
    res=Math.hypot(...m.M)/m.Z;
    if(ke||res<5e-13)break;
    const step=elimination(m.H,m.M)[1];
    if(!step.length)throw Error('Degenerate moment matrix');
    let t=1,x,next;
    do{x=c.map((v,i)=>v+t*step[i]);next=moments(x);t*=.5}while(next.Z>m.Z*(1+1e-13)&&t>1e-5);
    c=x;m=next;
 }
 if(!(res<1e-9))throw Error('Weighted barycentre failed to converge');
 const values=V.map(v=>dot(c,v)),density=Math.exp(-d)*m.Z;
 const energy=dot(c,m.H.map(row=>dot(row,c)))/m.Z;
 return {d,rho:rays.length-d,D,chi:V.length,ke,c,res,volume:D/fac[d]*(4*Math.PI)**d,density,nu:Math.log(density),rMax:d+Math.max(...values),rFixedMin:d+Math.min(...values),meanR:d-energy,energy,vertices:V};
}
// At a smooth vertex the outgoing primitive edge vectors are the basis
// dual to the m incident normals. Lexicographic order is a generic height
// on the finite vertex set, so the number of lower edges gives half the
// Morse index of that height (unrelated to the soliton index).
function fixedPoints(A,v){
 const {d,c,vertices:V}=v,bettiEven=Array(d+1).fill(0);
 let roots=0,ricMin=Infinity,ricMax=-Infinity;
 const fixed=V.map((p,k)=>{
   const H=A.filter(a=>dot(a,p)===-1);
   if(H.length!==d)throw Error('Expected a simple vertex');
   const U=H.map((_,j)=>elimination(H,H.map((_,i)=>+(i===j)))[1].map(Math.round));
   const down=U.filter(u=>u.find(x=>x!==0)<0).length;
   bettiEven[down]++;
   const ric=U.map(u=>(1-dot(c,u))/2).sort((a,b)=>a-b);
   ricMin=Math.min(ricMin,ric[0]);ricMax=Math.max(ricMax,ric[d-1]);
   const R=d+dot(c,p);
   if(Math.abs(2*ric.reduce((s,x)=>s+x,0)-R)>1e-8)throw Error('Trace mismatch');
   // Semisimple roots have evaluations +1, -1, 0, ..., 0 on the rays.
   // Evaluate their candidate coordinates in a single unimodular cone.
   if(!k&&v.ke)for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
     const I=H.indexOf(A[i]),J=H.indexOf(A[j]);
     const root=p.map((_,l)=>(U[I]?.[l]||0)-(U[J]?.[l]||0));
     if(A.every((a,l)=>dot(a,root)===(l===i?1:l===j?-1:0)))roots+=2;
   }
   return {R,ric};
 });
 if(bettiEven[1]!==v.rho||bettiEven.some((x,i)=>x!==bettiEven[d-i]))throw Error('Inconsistent Betti numbers');
 return {bettiEven,ricMin,ricMax,fixed,meanRicNorm2:v.meanR/2,meanHessNorm2:v.energy/2,
         ...(v.ke?{roots,nullityLower:d+roots}:{})};
}
host.Polytope={compute,vertices,fixedPoints};
})(typeof window==='undefined'?module.exports:window);
