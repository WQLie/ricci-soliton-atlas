"""Exact Koszul checks for the three filiform series. Requires SymPy."""
from itertools import combinations
from collections import defaultdict
from sympy import Matrix, Rational as Q, sqrt, eye, zeros, diag, expand, Symbol
z=Symbol('z')

def check(n,edges,rho):
    c=defaultdict(int)
    for i,j,h,w in edges:
        c[i,j,h]=w
        c[j,i,h]=-w
        assert rho[h]==rho[i]+rho[j]+Q(1,2)
    pairs=list(combinations(range(n),2))
    B=[Matrix(n,n,lambda k,j:(c[i,j,k]-c[j,k,i]+c[k,i,j])/Q(2)) for i in range(n)]
    op=zeros(len(pairs))
    ric=zeros(n)
    for row,(i,j) in enumerate(pairs):
        R=B[i]*B[j]-B[j]*B[i]
        for k in range(n):
            if c[i,j,k]:R-=c[i,j,k]*B[k]
        for col,(k,l) in enumerate(pairs):
            op[row,col]=R[k,l]
        ric[j,:]+=R[i,:]
        ric[i,:]-=R[j,:]
    assert op==op.T and ric==diag(*rho)
    assert 2*sum(x*x for x in rho)==-sum(rho)==-2*op.trace()
    for i,j,k in combinations(range(n),3):
        for h in range(n):
            assert expand(sum(c[a,b,u]*c[u,d,h] for u in range(n)
                              for a,b,d in [(i,j,k),(j,k,i),(k,i,j)]))==0
    return op,pairs

def wedge(S):
    pairs=list(combinations(range(S.rows),2))
    return Matrix([[S[i,k]*S[j,l]-S[i,l]*S[j,k] for k,l in pairs] for i,j in pairs])

def filiform(m,q):
    n=m+1+int(q)
    C=Q(m*(m*m-1),12)
    s=sqrt(1/(2*(C+1)))
    b=sqrt(Q(2,m+4)) if q else Q(0)
    weights=[s*sqrt(i*(m-i)) for i in range(m+1)]
    edges=[(0,i,i+1,weights[i]) for i in range(1,m)]
    rho=[-C*s**2]+[s**2*(i-Q(m+1,2))-b**2/2 for i in range(1,m+1)]
    if q:
        rho.append(m*b*b/4)
        edges.extend((i,m+1-i,n-1,(-1)**(i+1)*b) for i in range(1,m//2+1))
    op,pairs=check(n,edges,rho)
    C4=C*(3*m*m-7)/20
    a=s**2
    t=b**2/4
    F=a*a*((C**2+C4)/2+C)-a*t*C+(3*m*m+5*m)*t*t/2
    assert (op*op).trace()==F
    if m>=6:
        assert max(rho)+2*sqrt(F)<Q(n,4)+sum(rho)/2
    A=zeros(m)
    for i in range(1,m):A[i,i-1]=weights[i]
    S,H=(A+A.T)/2,(A-A.T)/2
    M=-S**2-S*H+H*S
    vals=[s*(i-Q(m+1,2)) for i in range(1,m+1)]
    assert S.charpoly()==diag(*vals).charpoly()
    for i in range(m):
        assert M[i,i]==(weights[i]**2-3*weights[i+1]**2)/4
    if not q:
        assert op==diag(M,-wedge(S))
        return
    J=zeros(m)
    for i in range(m):J[m-1-i,i]=(-1)**i
    assert J*S==-S*J and J*H==H*J
    beta=b/2
    omega=Matrix([J[j,i] for i,j in combinations(range(m),2)])
    V=-wedge(S)-beta**2*(wedge(J)+2*omega*omega.T)
    T=M.row_join(beta*J*S).col_join((beta*J*S).row_join(beta**2*eye(m)))
    idx=[pairs.index((0,i)) for i in range(1,m+1)]
    idx.extend(pairs.index((i,n-1)) for i in range(1,m+1))
    idx.extend(pairs.index(p) for p in combinations(range(1,m+1),2))
    idx.append(pairs.index((0,n-1)))
    assert op.extract(idx,idx)==diag(T,V,0)
    assert expand(T.charpoly(z).as_expr()-((z-beta**2)*(z*eye(m)-M)-beta**2*S**2).det(method='berkowitz'))==0
    p=vals[m//2:]
    G=diag(*(i**2-beta**2 for i in p))-2*beta**2*Matrix.ones(len(p))
    d=G.charpoly(z).as_expr()
    for pi,pj in combinations(p,2):
        for a in [-1,1]:
            for h in [-1,1]:d*=z+a*pi*pj+h*beta**2
    assert expand(V.charpoly(z).as_expr()-d)==0

for m in range(4,9):filiform(m,False)
for m in [4,6,8]:filiform(m,True)
print('Filiform L and Q: Ricci, operator blocks, spectra and sectional identities passed.')

for n in range(5,32):
    m=n//2
    vec=zeros(n,1)
    for i in range(1,n):
        for j in range(i+1,n+1-i):
            v=2+int(i==1 and j==m)+int(j==i+2 and i<=m-1)
            vec[i+j-1]+=v
            vec[i-1]-=v
            vec[j-1]-=v
    assert vec==Matrix([3*i-(2*n+1) for i in range(1,n+1)])
    rho=list(vec/(2*(2*n+1)))
    assert sum(rho)==-Q(n*(n-1),4*(2*n+1))
    if n==5:
        a,b=sqrt(Q(3,11)),sqrt(Q(2,11))
        edges=[(0,1,2,a),(0,2,3,a),(0,3,4,b),(1,2,4,b)]
        op,pairs=check(n,edges,rho)
        coeff=defaultdict(int,{(i,j):w for i,j,k,w in edges})
        coeff.update({(j,i):-w for i,j,k,w in edges})
        for idx,(i,j) in enumerate(pairs):
            assert 4*op[idx,idx]==coeff[i,j-i-1]**2-3*coeff[i,j]**2
        cp=(z-2)**2*(z**3+4*z**2-40*z-112)*(z**5+10*z**4-68*z**3-560*z**2+616*z+1792)
        assert expand((44*op).charpoly(z).as_expr()-cp)==0
print('Truncated Witt: positive weight sum and the five-dimensional curvature polynomial passed.')

