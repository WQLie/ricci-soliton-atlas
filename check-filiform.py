"""Exact checks for the five filiform entries. Requires SymPy."""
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

# The simple rank-one gradings of Nikolayevsky, Tables 2 and 3. One-based keys.
from sympy import factor, cancel, Poly
a=Symbol('a')
u=2*a+5
v=2*(a*a+4*a+3)
A={(1,i):Q(1) for i in range(2,11)}
for k,row in enumerate([[a+2],[a+2],[a+1,1],[a,1],
                        [(2*a*a+3*a-2)/u,(2*a+2)/u,3/u],
                        [(2*a*a+a-1)/u,(2*a-1)/u,3/u],
                        [(2*a**3+2*a*a+3)/v,(4*a**3+8*a*a-8*a-21)/(u*v),
                         3*(2*a*a+4*a+5)/(u*v),3*(4*a+1)/(u*v)]],5):
    for i,w in enumerate(row,2):
        A[i,k-i]=Q(1)*w

def bracket(i,j):
    return (1 if i<j else -1)*A.get(tuple(sorted((i,j))),0)

for i,j,k in combinations(range(1,12),3):
    if i+j+k<=11:
        assert cancel(bracket(i,j)*bracket(i+j,k)+bracket(j,k)*bracket(j+k,i)
                      +bracket(k,i)*bracket(k+i,j))==0

def check_support(P,triples):
    # Find a strictly positive witness via exact phase I feasibility.
    # Drop the last equation, implied by orthogonality to P.
    n=len(P)
    w=Matrix(P)
    d=w*Q(sum(P),w.dot(w))-Matrix.ones(n,1)
    M=zeros(n,len(triples))
    for e,(i,j,k) in enumerate(triples):
        assert P[i-1]+P[j-1]==P[k-1]
        M[i-1,e]=M[j-1,e]=-1
        M[k-1,e]=1
    assert M.rank()==n-1
    eps=Matrix.ones(M.cols,1)/10000
    b=(d-M*eps)[:-1,:]
    V=M[:-1,:].row_join(diag(*(1 if v>=0 else -1 for v in b)))
    cost=Matrix([0]*M.cols+[1]*(n-1))
    basis=list(range(M.cols,V.cols))
    for _ in range(200):
        inv=V[:,basis].inv()
        sol=inv*b
        assert min(sol)>=0
        reduced=cost.T-cost[basis,:].T*inv*V
        candidates=[i for i,s in enumerate(reduced) if s<0]
        if not candidates:
            break
        col=candidates[0]
        pivot=inv*V[:,col]
        i=min((i for i,t in enumerate(pivot) if t>0),key=lambda i:(sol[i]/pivot[i],basis[i]))
        basis[i]=col
    x=eps.copy()
    for i,j in enumerate(basis):
        if j<M.cols:
            x[j]+=sol[i]
    assert min(x)>0 and M*x==d,(P,triples)
    assert 2*sum((v/2)**2 for v in d)==-sum(d)/2

def supports(n):
    # Factor the table exactly. For each irreducible factor the pattern of
    # zero entries is constant at every root where the bracket is defined.
    coeff={(i,j,i+j):factor(w) for (i,j),w in A.items() if i+j<=n}
    def divisors(w):
        return {g.monic() for g,k in Poly(w,a).factor_list()[1]}
    roots={k:divisors(w.as_numer_denom()[0]) for k,w in coeff.items()}
    poles=set().union(*(divisors(w.as_numer_denom()[1]) for w in coeff.values()))
    assert poles==({Poly(a+Q(5,2),a).monic()} if n>=9 else set()) | (
                   {Poly(a+1,a).monic(),Poly(a+3,a).monic()} if n==11 else set())
    omit={8:[-2],9:[-2],10:[-2,-1,Q(1,2)],11:[]}[n]
    excluded=poles | {Poly(a-r,a).monic() for r in omit}
    for g in (set().union(*roots.values())-excluded)|{None}:
        check_support(list(range(1,n+1)),[e for e,h in roots.items() if g not in h])
    for (i,j,k),w in coeff.items():
        # a=8 gives the Witt algebra in the chain basis.
        from math import factorial
        scale=lambda h:1 if h==1 else 60*factorial(h-2)
        assert w.subs(a,8)*scale(k)==(j-i)*scale(i)*scale(j)

for n in [8,9,10,11]:
    supports(n)
for n,params in [(6,[-1]),(8,[Q(-5,2)]),(10,[-1,-3]),(12,[-2+sqrt(10)/2,-2-sqrt(10)/2])]:
    for r in params:
        for i,j,k in combinations(range(1,n),3):
            if i+j+k==n+1:
                # The cocycle on (1,u,v) has no term involving [u,v] with u+v=n.
                def term(x,y,h):
                    return bracket(x,y)*(-1)**h if h!=1 else 0
                jac=term(i,j,k)+term(j,k,i)+term(k,i,j)
                assert cancel(jac.subs(a,r))==0
        triples=[(i,j,i+j) for (i,j),w in A.items() if i+j<n and cancel(w.subs(a,r))!=0]
        triples+=[(i,n+1-i,n) for i in range(2,n//2+1)]
        check_support(list(range(1,n))+[n+1],triples)
print('A2 and B2: symbolic Jacobi, positive rational witnesses and the Witt overlap passed.')

# Strict stability: check the polynomial for n >= 7 and the exceptional gradings.
from sympy import symbols
m=symbols('m',positive=True)
N=m+7
S=N*(N-1)/(2*(2*N+1))
zmax=3*N/(2*N+1)-1
delta=3*(N-1)/(2*N+1)-1
L=(N-S)/4-zmax/2
F=S/2+5*zmax*zmax/4+(S-zmax)*(3*S+7*delta)/8
gap=9*m**4+186*m**3+1463*m**2+5166*m+6912
assert cancel(L-(3*m*m+41*m+144)/(16*m+120))==0
assert cancel(L**2-3*F/4-gap/(128*(2*m+15)**2))==0
for n,value,margin in zip([6,8,10,12],[-Q(35,52),-Q(399,442),-Q(33,29),-Q(1859,1350)],
                           [None,Q(75469,781456),Q(12047,26912),Q(1711087,1822500)]):
    P=list(range(1,n))+[n+1]
    d=[i*Q(sum(P),sum(x*x for x in P))-1 for i in P]
    zmax=d[-1]
    S=-sum(d)
    assert -S/2==value
    L=(n-S)/4-zmax/2
    F=S/2+5*zmax*zmax/4+(S-zmax)*max((3*S+7*d[-3])/8,(3*zmax+5*d[-2])/4)
    if n>=8:
        assert L>0 and L**2-3*F/4==margin>0
print('Strict stability: polynomial identity and exceptional margins passed.')

# Independently compare the norm formula with Koszul on non-normalized metrics.
# The unsimplified identity uses |Z-U|^2/2 in place of S/2.
def norm_check(n,terms):
    U,Z=[0]*n,[0]*n
    c=defaultdict(int)
    W=0
    for i,j,k,v in terms:
        i,j,k=i-1,j-1,k-1
        U[i]+=v*v
        U[j]+=v*v
        Z[k]+=v*v
        c[i,j,k]=v
        c[j,i,k]=-v
        W+=v**4
    B=[Matrix(n,n,lambda k,j:(c[i,j,k]-c[j,k,i]+c[k,i,j])/Q(2)) for i in range(n)]
    sq=0
    for i,j in combinations(range(n),2):
        R=B[i]*B[j]-B[j]*B[i]
        for k in range(n):
            if c[i,j,k]:
                R-=c[i,j,k]*B[k]
        sq+=2*sum(v*v for v in R)
    assert cancel(4*sq-W-2*sum((z-u)**2+z*(2*z-u) for z,u in zip(Z,U)))==0

for v in [-2,Q(7,3),8]:
    norm_check(11,[(i,j,i+j,w.subs(a,v)) for (i,j),w in A.items()])
for n,v in [(6,-1),(8,Q(-5,2)),(10,-3),(10,-1)]:
    terms=[(i,j,i+j,w.subs(a,v)) for (i,j),w in A.items() if i+j<n]
    terms+=[(i,n+1-i,n,(-1)**i) for i in range(2,n//2+1)]
    norm_check(n,terms)
print('Curvature norm formula matches direct Koszul computations on sample A2 and B2 metrics.')


