"""Exact sample checks of the fans and fixed-point formulas. Python 3."""
from fractions import Fraction as F
from itertools import product, combinations
from math import gcd

def determinant(columns):
    a = [list(map(F,x)) for x in columns]
    det = 1
    for i in range(len(a)):
        j = next((j for j in range(i,len(a)) if a[j][i]),None)
        if j is None:
            return 0
        if j != i:
            a[i],a[j] = a[j],a[i]
            det = -det
        det *= a[i][i]
        for j in range(i+1,len(a)):
            ratio = a[j][i]/a[i][i]
            if ratio:
                a[j] = [v-ratio*w for v,w in zip(a[j],a[i])]
    return det

def lin(w,V):
    return tuple(sum(c*x for c,x in zip(w,coord)) for coord in zip(*V))

def fan(d,bs):
    p,q = 1,0
    for b in reversed(bs):
        p,q = b*p-q,p
    assert gcd(p,q)==1
    u,h = [0,1],[p,q]
    for b in bs:
        u.append(b*u[-1]-u[-2])
        h.append(b*h[-1]-h[-2])
    assert (u[-1],h[-1],h[-2])==(p,0,1)
    e = [tuple(int(i==j) for j in range(d+1)) for i in range(d)]
    v = [(F(x,p),)*d+(F(y,p),) for x,y in zip(u,h)]
    charts, traces = [],[]
    for j in range(len(bs)):
        assert h[j]*u[j+1]-h[j+1]*u[j]==p
        weights = (u[j+1]-h[j+1],h[j]-u[j])+(0,)*(d-1)
        for i in range(d):
            V = v[j:j+2]+e[:i]+e[i+1:]
            assert abs(determinant(V))*p==1 and lin(weights,V)==(1,)*(d+1)
            charts.append(set(V))
        traces.append(sum(weights))
    V = [v[-2]]+e
    w = (p,)+(1-u[-2],)*d
    assert abs(determinant(V))*p==1 and lin(w,V)==(1,)*(d+1)
    charts.append(set(V))
    walls = 0
    for a,b in combinations(charts,2):
        if len(a & b) != d:
            continue
        walls += 1
        rays=list(a & b)
        x,y=list(a ^ b)
        # Relation x + y + sum_i c_i ray_i = 0. Solve by Cramer's rule.
        z=tuple(-i-j for i,j in zip(x,y))
        c=[determinant(rays[:i]+[z]+rays[i+1:]+[x])/determinant(rays+[x]) for i in range(d)]
        assert lin(c,rays)==z and -sum(c)-2>0
    assert walls==len(bs)*d*(d+1)//2
    return p,q,traces+[sum(w)]

assert fan(2,[3,4])==(11,4,[8,5,7])
assert fan(1,[3,3])==(8,3,[6,4,6])
count=0
for d in range(1,6):
    for l in (2,3,4):
        for bs in product((3,5),repeat=l-1):
            fan(d,list(bs)+[d+2])
            count+=1
for p in range(7,120):
    for a in range(2,(p-1)//2):
        b=p-1-a
        if gcd(a*b,p)>1:
            continue
        V=[(F(1,p),F(a,p),F(b,p)),(0,1,0),(0,0,1)]
        assert determinant(V)==F(1,p)
        weights=(p,1-a,1-b)
        assert lin(weights,V)==(1,1,1) and 4*sum(weights)==12
for k in range(2,64):
    v=[(F(k-i,k),F(i,k)) for i in range(k+1)]
    for i in range(k):
        assert lin([i+1,-i],v[i:i+2])==(1,0)
        assert k*determinant(v[i:i+2])==1
print(count,"expanding fans checked, including all interior walls in each sample.")
print("Crepant and cylindrical chart weights passed.")
