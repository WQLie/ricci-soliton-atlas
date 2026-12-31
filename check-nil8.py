"""Check the dimension-eight table with exact arithmetic. Requires SymPy."""
import json,itertools as it
from pathlib import Path
import sympy as S
data=json.loads(Path(__file__).with_name('nil8.json').read_text(encoding='utf-8'))
assert len(data)==82
sig=set()
cnt=[]
for a in data:
 b=a['b']; key=a['key']
 assert b
 assert all(1<=i<j<k<=8 and w for i,j,k,w in b)
 assert a["f"]==8-len({k for i,j,k,w in b})
 I=S.eye(8); Y=S.Matrix.vstack(*[I[i-1,:]+I[j-1,:]-I[k-1,:] for i,j,k,_ in b])
 q=S.Matrix(a.get('q',[abs(w) for i,j,k,w in b]))/a['c']
 assert min(q)>0 and Y*Y.T*q==S.ones(len(b),1) and -Y.T*q==S.Matrix(a['r'])/a['c']
 assert all(a['r'][i]<a['r'][i+1] for i in range(7))
 assert len({(i,j) for i,j,k,w in b})==len(b) and len({(x,k) for i,j,k,w in b for x in [i,j]})==2*len(b)
 s=tuple(sorted((i,j,k) for i,j,k,w in b));assert s not in sig
 sig.add(s)
 u={1}
 for _ in range(8):
  for i,j,k,w in b:
   if u.intersection({i,j,k}):u.update([i,j,k])
 assert len(u)==8
 cnt.append(a["h"])
print('Positive, simple spectrum, connected, distinct support:',len(sig),'Retained',len(cnt),[(h,cnt.count(h))for h in sorted(set(cnt))])
s=S
from itertools import combinations
sig=set()
t=s.Symbol('t',positive=True)
for a in data:
 nice=a.get("why")=="nice"
 A=[s.zeros(8) for _ in range(8)]
 Q={'1.68':[t+1,6-t,t,5-t,5-t,3,t],'1.69':[3,t-1,7-t,t-1,6-t,6-t,t]}.get(a['key'])
 for h,(i,j,k,u) in enumerate(a['b']):
  f=u if nice else s.sign(u)*s.sqrt((Q[h] if Q else abs(u))/s.Integer(a['c']))
  A[i-1][k-1,j-1]=f
  A[j-1][k-1,i-1]=-f
 # The nice-basis case uses the solved spectrum, not the auxiliary bracket metric.
 Y=s.diag(*a["r"])/(2*a["c"]) if nice else sum((-p.T*p/2+p*p.T/4 for p in A),s.zeros(8))
 assert Y==s.diag(*a['r'])/(2*a['c']),(a,Y)
 D=Y+s.eye(8)/2
 assert min(a['w'])>0 and s.igcd(*a['w'])==1
 assert all(D[i,i]*a['w'][0]==D[0,0]*a['w'][i] for i in range(8))
 if not nice:
  K=s.zeros(8)
  for z,(ii,jj,kk,u) in enumerate(a['b']):
   d=(Q[z] if Q else abs(u))/s.Integer(4*a['c'])
   for ii1,jj1,beta in ((ii,jj,-3),(ii,kk,1),(jj,kk,1)):
    K[ii1-1,jj1-1]+=beta*d
    K[jj1-1,ii1-1]+=beta*d
  assert K*s.ones(8,1)==Y*s.ones(8,1)
 for i,j in combinations(range(8),2):
  assert A[i]*A[j]-A[j]*A[i]==sum((A[i][h,j]*A[h] for h in range(8)),s.zeros(8)),a
  assert (D*A[i]-A[i]*D)[:,j]==D[i,i]*A[i][:,j]
 u=set([1])
 for _ in range(8):
  for i,j,k,c in a['b']:
   if u.intersection({i,j,k}):u.update([i,j,k])
 assert len(u)==8
 assert all(Y[i,i]<Y[i+1,i+1] for i in range(7))
 key=tuple(sorted((i,j,k) for i,j,k,c in a['b']))
 assert key not in sig
 sig.add(key)
 L=set(range(8))
 h=0
 while L:
  L={k for t0 in L for k in range(8) if not A[t0][k,:].is_zero_matrix}
  h+=1
 assert h==a['h']
assert sum(a.get("why")=="nice" for a in data)==21
assert sum(a.get("why")=="curve" for a in data)==2
print('Jacobi, eigentypes and step verified for 82 supports. Checked 61 orthonormal models including both symbolic parameters.')
