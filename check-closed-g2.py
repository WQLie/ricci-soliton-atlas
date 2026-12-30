"""Exact left-invariant checks for N4 and N12 (SymPy)."""
from itertools import combinations, product
from sympy import eye, zeros, Rational as Q, sqrt, symbols, simplify

J = range(7)
pairs = list(combinations(J, 2))
def form(seq):
    if len(set(seq)) < len(seq):
        return 0, ()
    return (-1)**sum(i>j for i,j in combinations(seq,2)),tuple(sorted(seq))

def wedge(*args):
    out={}
    for terms in product(*(a.items() for a in args)):
        inds=sum((t[0] for t in terms),())
        c,idx=form(inds)
        if not c: continue
        for _,v in terms: c*=v
        out[idx]=out.get(idx,0)+c
    return {k:simplify(c) for k,c in out.items() if simplify(c)!=0}

def check(n,eq,scale,rho,degree):
    bracket=[zeros(7) for _ in J]
    de=[{} for _ in J]
    for k,a,b,v in eq:
        i,j,k=a-1,b-1,k-1
        de[k][i,j]=scale*v
        bracket[i][k,j]=-scale*v
        bracket[j][k,i]=scale*v
    phi={tuple(int(x)-1 for x in str(abs(a))):1 if a>0 else -1 for a in [-124,135,167,-236,257,347,-456]}
    def deriv(t):
        v={}
        for indices,c in t.items():
            for j,i in enumerate(indices):
                for l,s in wedge(de[i],{indices[:j]+indices[j+1:]:c*(-1)**j}).items():
                    v[l]=v.get(l,0)+s
        return {k:simplify(c) for k,c in v.items() if simplify(c)!=0}
    assert all(not deriv(t) for t in de)
    assert not deriv(phi)
    def inner(i):
        return {k[:k.index(i)]+k[k.index(i)+1:]:c*(-1)**k.index(i) for k,c in phi.items() if i in k}
    b=zeros(7)
    for i,j in product(J,repeat=2):
        b[i,j]=wedge(inner(i),inner(j),phi).get(tuple(J),0)
    assert b==6*eye(7) or b==-6*eye(7)
    def layer(B):
        return set(k-1 for k,a,b,v in eq if (a-1 in B or b-1 in B))
    A=layer(set(J));C=layer(A)
    assert not layer(C) and 7+len(A)+len(C)==degree
    # Koszul, R_ij = [nabla_i,nabla_j] - nabla_[i,j].
    conn=[zeros(7) for i in J]
    for i,j,k in product(J,repeat=3):
        conn[i][k,j]=(bracket[i][k,j]-bracket[j][i,k]+bracket[k][j,i])/2
    cur={(i,j):conn[i]*conn[j]-conn[j]*conn[i]-sum((bracket[i][k,j]*conn[k] for k in J),zeros(7)) for i,j in product(J,repeat=2)}
    ric=zeros(7)
    for i,j in product(J,repeat=2):
        ric[i,j]=sum(cur[k,i][k,j] for k in J)
    assert ric==eye(7).diag(*rho)
    D=ric+eye(7)/2
    for i in J: assert D*bracket[i]-bracket[i]*D==D[i,i]*bracket[i]
    op=zeros(21)
    for a,(i,j) in enumerate(pairs):
        for c,(k,l) in enumerate(pairs): op[a,c]=cur[i,j][k,l]
    assert op==op.T
    print('N',n,'Ric',ric.diagonal(),'R',ric.trace(),'Ric^2',(ric*ric).trace(),'Rm^2',4*(op*op).trace(),'trD/2',D.trace()/2)
    print('K',[(str(i+1)+str(j+1),op[l,l]) for l,(i,j) in enumerate(pairs) if op[l,l]])
    x=symbols('x')
    # Scaled spectrum polynomials. Match up to their leading constants.
    if n==4:
        y=20*x
        f=y**5*(y-2)*(y-1)**4*(y+3)*(y**2-2)**2*(y**2-2*y-2)*(y**2+4*y+2)*(y**2+5*y+2)
    else:
        y=24*x
        f=y**7*(y+6)*(y-3)**2*(y**2-6)*(y**3+2*y**2-9*y-3)*(y**3+2*y**2-6*y-3)**2
    assert (f/f.as_poly(x).LC()-op.charpoly(x).as_expr()).expand()==0
    norm=4*(op*op).trace()
    assert norm==(Q(33,50) if n==4 else Q(5,6))
    assert sqrt(norm)+max(rho)<D.trace()/2
    # Stability form on all symmetric two-tensors, unnormalized basis.
    pair2=[(i,i) for i in J]+pairs
    def eval_entry(i,j,a,b):
        return cur[i,a][j,b]+(rho[i]+rho[j])*Q(int(i==a and j==b),2)
    T=zeros(28); G=zeros(28)
    for i,(a,b) in enumerate(pair2):
        G[i,i]=1 if a==b else 2
        for j,(c,d) in enumerate(pair2):
            T[i,j]=sum(eval_entry(x,y,l,m) for x,y in {(a,b),(b,a)} for l,m in {(c,d),(d,c)})
    assert T==T.T
    assert all(sum(T[a,b] for b in J)==2*rho[a] for a in J)
    L,U=(G*D.trace()/2-T).LDLdecomposition(hermitian=False)
    assert all(i>0 for i in U.diagonal())
    print('LDL positive, min pivot',min(U.diagonal()))

A=sqrt(3)/12
B=Q(1,4)
check(4,[(3,1,2,1),(6,1,3,1),(6,2,4,1),(7,1,5,1)],1/sqrt(5),[Q(i,10) for i in [-3,-2,0,-1,-1,2,1]],11)
check(12,[(4,1,2,2*A),(5,2,3,-B),(5,1,3,A),(6,2,3,-A),(6,1,3,-B),
          (7,3,4,-2*A),(7,2,5,A),(7,2,6,B),(7,1,6,A),(7,1,5,-B)],sqrt(2),[Q(i,4) for i in [-1,-1,-1,0,0,0,1]],12)
