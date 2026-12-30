"""Left-invariant curvature checks for the subgroup and two-step records."""
import sympy as s
from itertools import combinations
from collections import defaultdict
Q=s.Rational
def test(n,edges):
    c=defaultdict(int)
    for i,j,k,a in edges:
        c[i,j,k]=a
        c[j,i,k]=-a
    D=[s.SparseMatrix(n,n,lambda k,j:(c[i,j,k]-c[j,k,i]+c[k,i,j])*Q(1,2)) for i in range(n)]
    pairs=list(combinations(range(n),2))
    op=s.zeros(len(pairs))
    for row,(i,j) in enumerate(pairs):
        R=D[i]*D[j]-D[j]*D[i]
        for k in range(n):
            if c[i,j,k]: R-=c[i,j,k]*D[k]
        for col,(p,r) in enumerate(pairs):op[row,col]=R[p,r]
    assert op==op.T
    def sec(u,v):
        P=s.Matrix([u[i]*v[j]-v[i]*u[j] for i,j in pairs])
        return s.simplify((P.T*op*P)[0])
    return op,sec

for m,k in [(1,1),(2,1),(1,6),(1,7)]:
    n=2*m+k+2
    a=s.sqrt(Q(1,2*(n+2)))
    b=s.sqrt(Q(1,m+2))
    edges=[(0,i,i,2*a if i==n-1 else a) for i in range(1,n)]+[(1+2*i,2+2*i,n-1,b) for i in range(m)]
    op,sec=test(n,edges)
    big=s.Matrix([[-4*a*a,-s.sqrt(m)*a*b],[-s.sqrt(m)*a*b,-a*a-(2*m+1)*b*b/4]])
    small=s.Matrix([[-a*a,a*b/2],[a*b/2,b*b/4-2*a*a]])
    z=s.Symbol('z')
    cp=big.charpoly(z).as_expr()*small.charpoly(z).as_expr()**(2*m)
    cp*=(z+a*a+b*b/4)**(m*m-1)*(z+a*a-b*b/4)**(m*(m-1))
    cp*=(z+2*a*a)**k*(z+a*a)**(k*(2*m+1)+k*(k-1)//2)
    assert s.expand(cp-op.charpoly(z).as_expr())==0
    assert s.simplify(2*s.trace(op)+Q(1,2)+m*b*b/2+n*n*a*a)==0
    v=s.eye(n)
    assert sec(v[:,1],v[:,2])==-a*a-3*b*b/4
    assert sec(v[:,1],v[:,n-1])==-2*a*a+b*b/4
    u=(v[:,0]+v[:,1])/s.sqrt(2)
    vv=(v[:,n-1]+v[:,2])/s.sqrt(2)
    idx=list(combinations(range(n),2)).index
    assert op[idx((0,n-1)),idx((1,2))]==-a*b
    assert op[idx((0,1)),idx((2,n-1))]==a*b/2
    assert s.simplify(sec(u,vv)+a*a-(b*b/4-a*a)/4+3*(a/2+b/4)**2)==0

for t in [0,Q(3,5),Q(4,5),Q(12,13)]:
    m=2
    n=10
    h=s.sqrt(1-t*t)
    edges=[]
    for q,sig in [(0,1),(4,-1)]:
        p=s.sqrt(1+sig*t)
        l=s.sqrt(1-sig*t)
        edges.extend([(q,q+1,8,p),(q+2,q+3,8,p),(q,q+2,9,l),(q+1,q+3,9,-l)])
    op,sec=test(n,edges)
    cp=z**16*(z-Q(1,2))**9*(z+Q(1,2))**6*(z*z-h*h/4)**4
    cp*=(z*z-z/2-h*h)*(z*z+2*z-5*t*t/4)**2
    assert s.expand(cp-op.charpoly(z).as_expr())==0
    v=s.eye(n)
    assert sec(v[:,0],v[:,1])==-3*(1+t)/4 if t else sec(v[:,0],v[:,1])==Q(-3,4)
    if t<Q(4,5):
        x=(1+t/(3*h-1))/2
        target=(1+(3*h-1)/2+t*t/(2*(3*h-1)))/4
    else:
        x=1
        target=(1+t)/4
    u=s.sqrt(x)*v[:,0]+s.sqrt(1-x)*v[:,9]
    assert any(s.simplify(sec(u,s.sqrt(1-x)*v[:,3]+sign*s.sqrt(x)*v[:,8])-target)==0 for sign in [1,-1])
print('Subgroup and two-step operator spectra, scalar and extremal planes verified.')


# H-type structure constants in units b=1, including both Clifford modules in q=3.
for m,q in [(1,2),(2,2),(3,2),(2,3)]:
    n=4*m+q
    z0=4*m
    edges=[]
    for j in range(m):
        i=4*j
        sig=-1 if q==3 and j==1 else 1
        edges.extend([(i,i+1,z0,sig),(i+2,i+3,z0,sig),(i,i+2,z0+1,sig),(i+1,i+3,z0+1,-sig)])
        if q==3:edges.extend([(i,i+3,z0+2,sig),(i+1,i+2,z0+2,sig)])
    op,sec=test(n,edges)
    if q==2:
        cp=(z+Q(1,2))**(m*(2*m+1))*(z+m)**2*z**(2*m*(2*m-1)-2+4*m)
        cp*=(z-Q(1,2))**(m*(2*m-1)-1+4*m)*(z*z-z/2-Q(m,2))
        assert s.expand(cp-op.charpoly(z).as_expr())==0
    v=s.eye(n)
    a=v[:,0] if q==2 else (v[:,0]+v[:,4])/s.sqrt(2)
    b=v[:,3] if q==2 else (v[:,3]+v[:,7])/s.sqrt(2)
    assert sec((a+v[:,z0])/s.sqrt(2),(-b+v[:,z0+1])/s.sqrt(2))==Q(1,2)
    assert sec(v[:,0],v[:,1])==Q(-3,4)
print('Kaplan H-type spectra and mixed-plane witnesses verified.')

