"""Enumerate positive coroots by reflection. Bound the four moment roots for each type."""
from collections import Counter
from fractions import Fraction as Q
from math import factorial
# Rows give pairings <alpha_i,alpha_j^vee>. In coroot coordinates
# s_i acts by subtracting row i times the vector in position i.
systems={'G2':([[2,-1],[-3,2]],0,1,2,5),'F4':([[2,-1,0,0],[-1,2,-2,0],[0,-1,2,-1],[0,0,-1,2]],1,2,3,20)}
def roots(matrix):
 n=len(matrix)
 found=set()
 todo=[tuple(int(i==j) for i in range(n)) for j in range(n)]
 while todo:
  v=todo.pop()
  if v in found:continue
  found.add(v)
  for i,row in enumerate(matrix):
   w=list(v)
   w[i]-=sum(a*b for a,b in zip(v,row))
   todo.append(tuple(w))
 assert all(min(v)>=0 or max(v)<=0 for v in found)
 return [v for v in found if min(v)>=0]
def polynomial(pairs,b):
 p=[1]
 for i,j in pairs:
  p=[i*b*u+j*v for u,v in zip(p+[0],[0]+p)]
 return p
def moment(p,r,compact,t):
 # Sign of integral (x-2r)P exp(-tx) dx by integration by parts.
 x=2*r+2
 pol=[u-2*r*v for u,v in zip([0]+p,p+[0])]
 C=sum(Q(a*factorial(j),t**(j+1)) for j,a in enumerate(pol))
 if not compact:return C
 # Enclose exp(x*t) by a Taylor sum with a geometric bound on the tail.
 W=sum(a*factorial(j)*sum(Q(x**k,factorial(k)*t**(j-k+1)) for k in range(j+1)) for j,a in enumerate(pol))
 z=t*x
 M=128
 assert 0<z<M
 S=sum(z**k/factorial(k) for k in range(M+1))
 up=S+z**(M+1)/factorial(M+1)/(1-z/(M+2))
 lo,hi=sorted([C*S-W,C*up-W])
 assert lo*hi>0
 return lo
if __name__=='__main__':
 for typ,(matrix,i,j,r,h) in systems.items():
  rr=roots(matrix)
  assert len(rr)==(6 if typ=='G2' else 24)
  pairs=[(v[i],v[j]) for v in rr if v[i]+v[j]]
  assert len(pairs)==h+r-1
  print(typ,sorted(Counter(pairs).items()),flush=True)
  assert Counter(pairs)==(Counter({(0,1):1,(1,0):1,(1,1):1,(1,2):1,(1,3):1,(2,3):1}) if typ=='G2' else
     Counter({(0,1):2,(1,0):2,(1,1):4,(2,1):6,(2,2):3,(3,2):2,(4,2):1,(4,3):2}))
  for part in [pairs,[(b,a) for a,b in pairs]]:
   assert part.count((0,1))==part.count((1,0))==r-1 and (1,1) in part
   assert sum(1 for a,b in part if not a)==r-1
   p=polynomial(part,2*r)
   assert len(p)==h+r and len([a for a in p if a])==h-r+2
   for compact in [False,True]:
    l,b=0,4000000
    while b-l>1:
     k=(l+b)//2
     if moment(p,r,compact,Q(k,1000000))>0:l=k
     else:b=k
    bounds={'G2':[[1087657,700222],[840043,392207]],'F4':[[1699010,1319025],[2203977,1886054]]}
    assert l==bounds[typ][int(part!=pairs)][int(compact)]
    assert moment(p,r,compact,Q(l,1000000))>0>moment(p,r,compact,Q(b,1000000))
    print('compact' if compact else 'open',l,b,flush=True)
