"""Exact Koszul and Jacobi checks. Entries of c are for bracket scale one."""
from fractions import Fraction as F
from collections import defaultdict
from itertools import combinations,product
def mult(i,j):
    if i==0 or j==0:return i+j,1
    if i==j:return 0,-1
    for a,b,c in [(1,2,3),(1,4,5),(2,4,6),(3,4,7),(1,7,6),(2,5,7),(3,6,5)]:
        for p,q,r in [(a,b,c),(b,c,a),(c,a,b)]:
            if (p,q)==(i,j):return r,1
            if (p,q)==(j,i):return r,-1
    raise ValueError
def audit(kind,d):
    c=defaultdict(dict)
    def add(i,j,k,v=1):
        c[i,j][k]=v
        c[j,i][k]=-v
    if kind=='A2':
        n=3*d-1
        for i,j in product(range(1,d),range(d)):
            k,v=mult(i,j)
            add(i-1,d-1+j,2*d-1+k,v)
        ric2=[-d]*(d-1)+[1-d]*d+[d-1]*d
        factor=3*d-2
    if kind=='B2':
        n=2*d+2
        for i in range(1,d+1):
            add(0,i,d+i)
            add(i,d+i,n-1)
        ric2=[-d]+[-2]*d+[0]*d+[d]
        factor=d+2
    if kind=='A3':
        n=6*d-1
        # The real part of the difference of the outside simple roots
        # is the first basis vector. Its squared length is two.
        mid=2*d-1
        a,b,z=mid+d,mid+2*d,mid+3*d
        for i,j in product(range(d),repeat=2):
            k,v=mult(i,j)
            add(i,mid+j,a+k,v)
            add(i,b+j,z+k,v)
            t=d-1+j if j else 0
            add(mid+i,t,b+k,v if j else -v)
            add(a+i,t,z+k,v if j else -v)
        ric2=[-2*d]*(2*d-1)+[1-2*d]*d+[0]*(2*d)+[2*d-1]*d
        factor=4*d-1
    I=range(n)
    g=[1]*n
    if kind=='A3':g[0]=2
    gamma=defaultdict(dict)
    for i,j,k in product(I,repeat=3):
        v=F(c[i,j].get(k,0)*g[k]-c[j,k].get(i,0)*g[i]+c[k,i].get(j,0)*g[j],2*g[k])
        if v:gamma[i,j][k]=v
    for i,j,k in combinations(I,3):
        jac=defaultdict(int)
        for u,v,w in [(i,j,k),(j,k,i),(k,i,j)]:
            for h,t in c[u,v].items():
                for l,b in c[h,w].items(): jac[l]+=b*t
        assert not any(jac.values())
    for (i,j),terms in c.items():
        for k in terms:assert ric2[i]+ric2[j]+factor==ric2[k]
    R=defaultdict(int)
    norm=0
    ric=defaultdict(int)
    for i,j,k in product(I,repeat=3):
        work=defaultdict(int)
        for X,Y,p,q,r,s in [(gamma,gamma,j,k,i,1),(gamma,gamma,i,k,j,-1),(c,gamma,i,j,k,-1)]:
            for h,t in X[p,q].items():
                for l,b in (Y[r,h] if X is gamma else Y[h,r]).items():work[l]+=s*t*b
        for l,y in work.items():
            if not y:continue
            if i==l:ric[j,k]+=y
            norm+=y*y*F(g[l],g[i]*g[j]*g[k])
            R[i,j,l,k]=y*g[l]
    for i,j in product(I,repeat=2):assert ric[i,j]==(F(ric2[i]*g[i],2) if i==j else 0),(i,j,ric[i,j])
    K=[F(R[i,j,i,j],g[i]*g[j]) for i,j in combinations(I,2)]
    assert sum(ric2)*factor==-sum(v*v for v in ric2)
    print(kind,d,'|Rm|^2/s^4',norm,'coordinate K/s^2',min(K),max(K))
    if kind=='A2':
        assert norm=={4:93,8:938}[d] and R[0,d-1,0,d-1]==-F(3,4)
        a,b={0:1,2*d-1:1},{1:1,2*d+2:-1}
        assert sum(R[i,j,k,l]*a[i]*b[j]*a[k]*b[l] for i,j,k,l in product(a,b,a,b))/4==F(1,2)
    elif kind=='B2':
        assert norm==2*d*d+3*d
        assert R[0,1,0,1]==-F(3,4) and R[1,n-1,1,n-1]==F(1,4)
    else:
        assert norm=={2:66,4:644}[d]
        assert R[1,mid,1,mid]==-F(3,4) and R[1,z,1,z]==F(1,4)
    # Corollary 2.12 via Cauchy-Schwarz
    margin=n*F(factor,4)+F(sum(ric2),4)-F(max(ric2),2)
    if kind!='A2':assert margin>0 and margin**2>norm,(margin**2,norm)
for kind,dims in [('A2',[4,8]),('A3',[2,4]),('B2',range(2,10))]:
    for d in dims:audit(kind,d)
# Independent diagonal Ricci check for a shared generator and multiple chains.
for lengths in [(2,3),(3,3),(2,2,4),(5,8),(8,10,12)]:
    C=sum(F(m*(m*m-1),12) for m in lengths)
    eig=[-C]
    for m in lengths:
        sq=[j*(m-j) for j in range(m+1)]
        block=[F(sq[j-1]-sq[j],2) for j in range(1,m+1)]
        assert all(b-a==1 for a,b in zip(block,block[1:]))
        assert sum(r**4 for r in block)==F(m*(m*m-1)*(3*m*m-7),240)
        eig.extend(block)
    assert sum(eig)==-C and sum(r*r for r in eig)==C*(C+1)
    assert max(eig)/(2*(C+1))<=F(1,6)
print('Jordan chain traces and soliton derivations passed.')
