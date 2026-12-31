/* Fixed-point exclusion for the smooth toric Fano census, complex dimension 7.
   Use an empty scratch directory. Run python /path/to/ou7-data.py, then
   node /path/to/check-ou7.cjs. Source: Paffenholz's smooth reflexive
   polytopes (https://polymake.org/polytopes/paffenholz/www/fano.html).
   No archive data are redistributed. This calculation assumes that census.

   P is given by a_i.y >= -1. The anticanonical moment coordinates use
   soliton constant 1 before scaling g by 2. If b defines the potential
   7 + b.y, then M(b)=0 for M(z)=int y exp(-z.y)/int exp(-z.y).
   R <= F forces b in (1/2) conv(a_i) under the strict cylindrical bound.
   A negative Ricci direction at a fixed point requires b.e > 1 along
   some oriented primitive edge e.

   setup starts at the all-ones vertex. Its active normals are -e_i.
   Given a known vertex j and the neighbor i across a ridge R of active
   normals, the new slack has the form L - w_k + sum c_a w_a, a in R.
   Here w_k is the dropped slack, L=w_k(i), and unimodularity gives the
   coefficient -1. Restricting to each two-face R minus {a} makes c_a
   the maximum of (w_k-L)/w_a over its vertices with w_a > 0.
   Rays have equal divisor classes exactly when they have equal labels
   modulo the image of the normals matrix. Such a transposition acts by
   an integral linear symmetry of P: if Au=e_i-e_j, use the reflection
   y -> y - ((a_i-a_j).y)u. Uniqueness makes b invariant, so average
   each class of normals. Only edges with some class average >2 matter.

   Convexity gives (z-b).M(z) <= 0. Thus every test z and u >= 0 must
   satisfy z.M(z)+u <= max_i a_i.(M(z)+u e)/2 if b.e>1. With u=0 the
   test excludes the scalar bound itself. Floating computations generate
   tests only. exactMargin runs the actual sign test with BigInt.

   For x=max_P z.y-z.y and T=sum_{k<N} x^k/k!, we use
   0 <= exp(x)-T <= exp(x) max(x)^N/N!. The exact integrated margin
   for T is compared against the resulting uniform integral error.
   Pull each face from its first vertex. The normalized lattice volume
   multiplies by the height of each cone. On a d-simplex of normalized
   volume D, int x^k/k! = D h_k(x(v_0),...,x(v_d))/(k+d)!, with h the
   complete homogeneous polynomial. Differentiate h_{k+1} in the
   direction of the vertex coordinates for first moments. The recurrence
   adds each cone vertex by multiplying its generating series by
   1/(1-x(v)t). Cache each face. Common powers of two and factorials
   clear all denominators. The census check makes no claim about Ricci
   away from fixed points.
*/
const fs=require('fs');
const d=7;
const ix=m=>31-Math.clz32(m),dot=(x,y)=>x[0]*y[0]+x[1]*y[1]+x[2]*y[2]+x[3]*y[3]+x[4]*y[4]+x[5]*y[5]+x[6]*y[6];
function setup(V){
const n=V.length,M=new Int32Array(n),Q=new Int8Array(n),W=[],A=[];
function append(a){
 check(A.length<25 && a.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=32),'normal');
 const m=A.length,bit=1<<m,c=new Int16Array(n);A.push(a);W.push(c)
 for(let i=0;i<n;i++){
  const h=c[i]=1+dot(a,V[i]);
  if(h<0 || h%1)throw Error('height');
  if(h===0){M[i]|=bit;Q[i]++}
 }
}
for(let i=0;i<d;i++)append(Array.from({length:d},(_,j)=>-Number(i===j)))
let pending=true;
while(pending){
 pending=false;let done=true;
 for(let i=0;i<n;i++){
 if(Q[i]===d)continue;
 done=false;
 if(Q[i]!==d-1)continue;
 const R=M[i];
 let j=0;
 while(j<n&&!(Q[j]===d&&(M[j]&R)===R))j++;
 if(j===n)continue;
 const k=ix(M[j]^R),c=W[k],L=c[i],B=A[k].map(z=>-z);
 for(let m=R;m;m&=m-1){
  const a=ix(m&-m),r=R^(1<<a),w=W[a],P=A[a];
  let f=-Infinity
  for(let y=0;y<n;y++)if((M[y]&r)===r && w[y]!==0)f=Math.max(f,(c[y]-L)/w[y]);
  if(!Number.isInteger(f))throw Error('f')
  if(f)for(let t=0;t<d;t++)B[t]+=f*P[t]
 }
 append(B);
 if(Q[i]!==d)throw Error('incident')
 pending=true
 }
 if(!done&&!pending)throw Error('stuck')
}
let N=A.length,K=[],label=[];
for(let i=0;i<N;i++)label.push(Array.from({length:N-d},(_,j)=>i<d?A[d+j][i]:Number(i===j+d)).join(','));
for(let i=0;i<N;i++)K.push(label.map((l,j)=>l===label[i]?j:-1).filter(j=>j>=0));
// Each vertex must have seven independent integral dual directions.
if(new Set(M).size!==n)throw Error('repeated active mask');
let h=new Map(),E=[],pairs=0;
for(let i=0;i<n;i++)for(let m=M[i];m;m&=m-1){
 const k=ix(m&-m),mask=M[i]^(1<<k),j=h.get(mask);
 if(j===undefined){h.set(mask,i); continue}
 if(j<0)throw Error('three vertices on one edge');
 h.set(mask,-1);pairs++;
 const other=ix(M[j]^mask);
 let L=W[k][j],hit=false;
 if(!(L>0 && L===W[other][i]))throw Error('inconsistent length');
 for(let a=0;a<d;a++)if((V[j][a]-V[i][a])%L)throw Error('nonintegral edge');
 for(let b=0;b<N;b++)if(Math.abs(W[b][j]-W[b][i])>2*L){
  let sum=0;
  for(let p of K[b])sum+=W[p][j]-W[p][i]
  if(Math.abs(sum)>2*K[b].length*L){hit=true;break}
 }
 if(hit)E.push(V[i].map((x,t)=>(V[j][t]-x)/L))
}
if(2*pairs!==n*d)throw Error('unpaired ridge')
return {A,M,K,E,W}
}
function *iter(file){
 const stream=fs.readFileSync(file+'.bin');
 for(let offset=0;offset<stream.length;){
  let id=stream.readUInt32LE(offset),n=stream.readUInt32LE(offset+4); offset+=8;
  let V=[];
  for(let i=0;i<n;i++){
   let p=[];for(let j=0;j<7;j++)p.push(stream[offset++]-64)
   V.push(p)
  }
  yield [id,V]
 }
}
function moments(V,M,W,t){
 const n=V.length,cache=new Map()
 function rec(r,side,indices){
  if(cache.has(side))return cache.get(side);
  let v=indices[0],m=M[v],p=V[v],P=new Float64Array(57);
  if(!r){
   P[0]=1;
   for(let i=0;i<d;i++){P[i+1]=p[i];for(let j=0;j<d;j++)P[8+i*d+j]=2*p[i]*p[j]}
  }else{
   for(let k=0;k<W.length;k++)if(!((1<<k)&m)){
    let R=indices.filter(i=>M[i]&(1<<k));if(!R.length)continue;
    let z=rec(r-1,side|(1<<k),R),h=W[k][v];
    for(let i=0;i<57;i++)P[i]+=z[i]*h;
   }
   for(let i=0;i<d;i++)P[i+1]+=p[i]*P[0]
   for(let i=0;i<d;i++)for(let j=0;j<d;j++)P[8+i*d+j]+=p[i]*P[j+1]+p[j]*P[i+1]
  }
  cache.set(side,P);return P
 }
 let R=rec(d,0,V.map((_,i)=>i))
 let Q=Array.from({length:d},(_,i)=>Array.from({length:8},(_,j)=>j===7?9*R[1+i]:R[8+d*i+j]))
 for(let i=0;i<d;i++){
  let h=Q[i][i];for(let s=i;s<=d;s++)Q[i][s]/=h
  for(let k=0;k<d;k++)if(k!==i){let l=Q[k][i];for(let s=i;s<=d;s++)Q[k][s]-=l*Q[i][s]}
 }
 let b=Q.map(row=>row[d]);return [b,R]
}function integrator(V,M,W,N){
 const n=V.length,cache=new Map(),parts=[],scl=new Float64Array(8*N);
 for(let i=0;i<N;i++){
  let r=1;for(let j=1;j<=i+8;j++)r/=j;
  scl[i]=r
 }
 function rec(r,side,indices){
  if(cache.has(side))return cache.get(side);
  let v=indices[0],m=M[v],p=V[v],P=new Float64Array(8*N),kids=[];
  if(r>0)for(let k=0;k<W.length;k++)if(!((1<<k)&m)){
    let R=indices.filter(i=>M[i]&(1<<k));if(!R.length)continue;
    kids.push(rec(r-1,side|(1<<k),R),W[k][v]);
  }
  cache.set(side,P);parts.push([v,kids,P]);return P
 }
 const final=rec(d,0,V.map((_,i)=>i)), t=V.map(()=>0);
 return b=>{
  let offset=Infinity;
  for(let i=0;i<n;i++)offset=Math.min(offset,t[i]=-dot(b,V[i]));
  for(let i=0;i<n;i++)t[i]+=1-offset;
  for(let a=0;a<parts.length;a++){
   const node=parts[a],v=node[0],kids=node[1],P=node[2],z=t[v],p=V[v];
   P.fill(0);
   if(kids.length===0)P[0]=1;
   for(let l=0;l<kids.length;l+=2){
    const H=kids[l],u=kids[l+1]
    for(let i=0;i<N*8;i++)P[i]+=u*H[i]
   }
   for(let i=1;i<N;i++)P[i]+=z*P[i-1]
   for(let j=0;j<7;j++){
    let h=p[j],o=(j+1)*N;
    P[o]+=h*P[0]
    for(let i=1;i<N;i++)P[o+i]+=z*P[o+i-1]+h*P[i]
   }
  }
  const R=[]
  for(let k=0;k<8;k++){
   let s=0;
   for(let i=0;i<N;i++)s+=scl[i]*final[k*N+i]*(k===0?8+i:1)
   R.push(s)
  }
  return R.slice(1).map(x=>x/R[0])
 }
}
function inv(X){
 let a=Array.from({length:7},(_,i)=>Array.from({length:14},(_,j)=>j<7?X[i][j]:Number(i===j-7)));
 for(let i=0;i<7;i++){
   let p=a[i][i];
   for(let j=i;j<14;j++)a[i][j]/=p
   for(let k=0;k<7;k++)if(k!==i){let l=a[k][i];for(let j=i;j<14;j++)a[k][j]-=l*a[i][j]}
 }
 return a.map(r=>r.slice(7))
}
function seek(V,A,E,N,limit){
 const {M,W}=setup(V),F=integrator(V,M,W,N),[b0,R]=moments(V,M,W);
 let b=Array(7).fill(0),m=b.map((_,i)=>R[i+1]/8/R[0]);
 let C=m.map((v,i)=>m.map((w,j)=>R[8+i*7+j]/72/R[0]-v*w)),alpha=Array(A.length).fill(1/A.length);
 for(let t=0;t<18;t++){
  let p=m.slice();
  for(let step=0;step<180;step++){
   let i=0,j=0,vmax=-Infinity,vmin=Infinity;
   for(let g=0;g<A.length;g++){
    let h=dot(A[g],p);
    if(h>vmax){i=g;vmax=h}
    if(alpha[g]>1e-14&&h<vmin){j=g;vmin=h}
   }
   if(vmax-vmin<1e-9)break;
   let e=A[i].map((x,k)=>x-A[j][k]),Y=C.map(r=>dot(r,e)),f=Math.min(alpha[j],(vmax-vmin)/dot(e,Y)/limit);
   if(!(f>0))break;
   alpha[i]+=f;alpha[j]-=f;for(let k=0;k<7;k++)p[k]-=f*limit*Y[k];
  }
  let y=b.map((_,k)=>A.reduce((s,row,i)=>s+limit*alpha[i]*row[k],0));
  let h=F(y),z=m.map((x,i)=>x-h[i]),d=y.map((x,i)=>x-b[i]),q=dot(z,d);
  const diff=dot(y,h)-.5*Math.max(...A.map(a=>dot(a,h)))
  if(diff>1e-6)return [true,y,diff,t]
  if(q<=1e-20)break;
  let Y=C.map(r=>dot(r,d)),P=dot(Y,d);
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)C[i][j]+=z[i]*z[j]/q-Y[i]*Y[j]/P;
  b=y;m=h;
 }
 return [false,b]
}function exceptional(V,A,E,M,W){
  let F=integrator(V,M,W,38),proof=[];
  let center=[0,0,0,-.24717838559719163,.2499316357491475,0,0];
  let J=center.map((h,i)=>{
   let u=center.slice();u[i]+=.0001;
   return F(u).map(y=>-10000*y)
  })
  let H=inv(J)
  for(let q of E)for(let sig of [1,-1]){
   const e=q.map(x=>x*sig);
   if(Math.max(...A.map(a=>dot(e,a)))<=2)continue;
   const delta=H.map(r=>dot(r,e)),u=.05/dot(e,delta);
   let z=center.map((x,i)=>x+u*delta[i])
   let g=F(z),margin=dot(g,z)+u-.5*Math.max(...A.map(a=>dot(a,g.map((h,i)=>h+u*e[i]))));
   proof.push([z,u,e,margin])
  }
  return proof
}// Taylor polynomial with integral coefficients. z and u are dyadic.
// t=(max z·v - z·y) ranges from zero to H. All signs below are exact.
function exactMargin(V,A,M,W,z,u,e){
 const X=z.map(x=>BigInt(Math.round(x*bound))),U=BigInt(Math.round(u*bound)),Q=BigInt(bound);
 const vec=V.map(v=>v.map(BigInt)),nor=A.map(v=>v.map(BigInt)),E=e.map(BigInt)
 const R=vec.map(v=>dot(X,v)),max=R.reduce((a,b)=>a>b?a:b),t=R.map(r=>max-r);
 const H=t.reduce((a,b)=>a>b?a:b);
 let err=1n,den=1n,N=0;
 while(den<=1000000000000n*err){N++;err*=H;den*=Q*BigInt(N)}
 const cache=new Map(),n=V.length
 function rec(r,side,indices){
  if(cache.has(side))return cache.get(side)
  const i=indices[0],p=vec[i],h=t[i],P=Array(8*N).fill(0n);
  if(!r)P[0]=1n;
  else for(let k=0;k<W.length;k++)if(!((1<<k)&M[i])){
    let S=indices.filter(j=>M[j]&(1<<k));if(!S.length)continue;
    const a=rec(r-1,side|(1<<k),S),w=BigInt(W[k][i]);
    if(w===1n){for(let j=0;j<8*N;j++)P[j]+=a[j]}
    else {for(let j=0;j<8*N;j++)P[j]+=w*a[j]}
  }
  for(let k=1;k<N;k++)P[k]+=h*P[k-1];
  for(let j=0;j<7;j++){
   let g=p[j],o=(j+1)*N;
   P[o]+=g*P[0]
   for(let k=1;k<N;k++)P[o+k]+=h*P[o+k-1]+g*P[k]
  }
  cache.set(side,P);return P
 }
 const final=rec(d,0,V.map((_,i)=>i)),S=Array(8).fill(0n)
 let factor=1n
 for(let k=N-1;k>=0;k--){
  S[0]+=factor*BigInt(8+k)*final[k];
  for(let i=1;i<8;i++)S[i]+=factor*final[i*N+k]
  factor*=BigInt(8+k)*Q;
 }
 const G=S.slice(1),Z=S[0]
 return Z>0n&&nor.every(a=>{
   const q=X.map((x,i)=>2n*x-Q*a[i]),c=U*(2n-dot(a,E));
   const v=dot(q,G)+c*Z;
   let B=0n
   for(let p of vec){const l=dot(q,p)+c;if(l>B)B=l;if(-l>B)B=-l}
   return v*(den-err)>B*Z*err
 })
}const bound=2**24, rnd=x=>Math.round(x*bound)/bound;
const check=(p,msg)=>{if(!p)throw Error(msg)};
let minMargin=Infinity;
function verify(z,u,e,A,V,F){
 z=z.map(rnd);u=rnd(u);
 check(z.every(x=>Math.abs(x)<=3)&&u>=0&&u<=1,'test point');
 const R=V.map(q=>dot(q,z));
 check(Math.max(...R)-Math.min(...R)<=9,'exponential range');
 const g=F(z),margin=dot(g,z)+u-.5*Math.max(...A.map(a=>dot(a,g.map((h,i)=>h+u*e[i]))));
 if(margin<=1e-7)return false;
 minMargin=Math.min(margin,minMargin);
 const {M,W}=setup(V);return exactMargin(V,A,M,W,z,u,e);
}
let total=0,cand=0,special=0,failed=[],seen=new Set()
for(let i=0;i<8;i++){
 const start=Date.now();let count=0;
 for(let [id,V] of iter(i)){
  check(!seen.has(id)&&id>=0&&id<72256,'duplicate');seen.add(id);total++
  check(V.some(v=>v.every(x=>x===1))&&V.every(v=>v.every(x=>Math.abs(x)<=64&&x<=1)),'vertices')
  let {A,M,W,E}=setup(V)
  check(A.length<=25&&A.every(a=>a.every(x=>Number.isInteger(x)&&Math.abs(x)<=32)),'fan');
  if(!E.length)continue;
  cand++;count++;
  const F=integrator(V,M,W,56);
  if(id===21185){
   for(let [z,u,e] of exceptional(V,A,E,M,W)){
    if(!verify(z,u,e,A,V,F))failed.push(id)
    special++;
   }
  }else{
   let ok=false;
   for(let [N,L]of [[18,.65],[24,.51],[32,.60],[36,.55],[42,.7],[40,.58]]){
    let [yes,z]=seek(V,A,E,N,L)
    if(yes&&verify(z,0,z.map(x=>0),A,V,F)){ok=true;break}
   }
   if(!ok)failed.push(id)
  }
 }
 console.log(i,count,failed.length,minMargin,Date.now()-start)
}
console.log({total,cand,special,heuristicMargin:minMargin,failed:failed.slice(0,40)})
check(total===72256&&cand===3074&&special===6&&failed.length===0,'incomplete')
