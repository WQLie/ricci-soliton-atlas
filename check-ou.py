"""Reproduce the two families in the atlas. Run with Python 3 and SymPy.
The checks concern algebra, moment bounds and vertices, not nonlinear PDE existence.
"""
from fractions import Fraction as F
from math import comb, factorial as fac, prod
from functools import lru_cache
from itertools import product
import sympy as S

def circle():
    # r = complex dimension of the second factor, d = 2r+1.
    p,x,A,B,r = S.symbols('p x A B r', positive=True)
    d = 2*r+1
    mu = F(2,5)
    # Normalized x distribution on CP^2.
    assert [S.integrate(x**i*2*(2-x)/9,(x,-1,2)) for i in range(4)]==[1,0,F(1,2),F(1,5)]
    u0,v0 = S.symbols('u0 v0')
    Ulin=(-2+2/r)*u0-2*v0/r
    Vlin=2*v0-4*u0+p
    assert S.cancel(Vlin-Ulin-(2+2/r)*(v0-u0)-p)==0
    assert S.cancel(2*r*Ulin+Vlin+2*(2*r*u0+v0)-p)==0
    s=1/(2*d)+B*x
    w=-r/(2*r+2)
    u=s-w/d
    v=s+2*r*w/d
    phi=-F(1,2)+A*x
    f=phi+d*s
    assert S.cancel(f-(A+d*B)*x)==0
    assert S.cancel(u-1/(2*r+2)-B*x)==0
    assert S.cancel(v-(1-r)/(2*r+2)-B*x)==0
    # First-order Maxwell correction, <omega,d zeta_1> = -(2B-A)x.
    J1=S.cancel(2*(2*v-phi)-2*(2*B-A)*x)
    assert S.cancel(J1-(3-r)/(r+1))==0 and J1.subs(r,1)==1
    # E(a) is the quadratic Taylor jet of exp(pa).
    E=lambda a:1+p*a+p**2*a**2/2
    W=(2*(r+1)*E(phi-2*u)-E(phi+2*v-4*u))/d-E(phi)+p*(2+p*J1)/(2*d)
    def project(z):
        a=S.Poly(S.cancel(S.expand(z).coeff(p,2)),x)
        assert a.degree()<=2
        return S.factor(a.nth(1)+mu*a.nth(2))
    R=S.Matrix([project(2*p*E(phi)*f), project(W)])
    assert S.cancel(R[0]-(A+d*B)*(-1+2*mu*A))==0
    assert S.cancel(R[1]-((d+2)*B-A)/d-2*mu*(B*B-A*B))==0
    for sign in (-1,1):
        b=F(5,4)*(-1+sign*S.sqrt(d+1))/d
        sol={A:F(5,4),B:b}
        assert R.subs(sol).applyfunc(S.simplify)==S.zeros(2,1)
        assert S.simplify(R.jacobian([A,B]).det().subs(sol)-2*(d+1)/d)==0
        assert S.simplify(f.subs(sol)-sign*F(5,4)*S.sqrt(d+1)*x)==0
        assert b.subs(r,1)==(F(5,12) if sign==1 else -F(5,4))
    # Gysin relations in degree four for Chern pair (a,j).
    a,j=S.symbols('a j',integer=True)
    assert S.Matrix([[a,0],[j,a]]).det()==a**2
    assert S.Matrix([[1,0],[j,1],[0,j]]).T*S.Matrix([j*j,-j,1])==S.zeros(2,1)
    print('Circle bundle: both projected equations, simple roots, d=3 and Gysin checks passed.')

def vertices(m):
    # All vertices by supports. Check every slack, unimodularity and edge weight.
    n=2*m+1
    k=m-1
    t=S.eye(n)[0,:]
    def group(offset,h):
        vec=[S.eye(n)[offset+i,:] for i in range(m)]
        return [h*t-sum(vec,S.zeros(1,n))]+vec
    X,Z=group(1,k),group(m+1,-k)
    slope=X[1]+Z[1]
    normals=S.Matrix.vstack(t,-t,*X,*Z,slope)
    counts={}
    used=set()
    for end in (-1,1):
        A=m+1+k*end
        C=m+1-k*end
        for i,j in product(range(m+1),repeat=2):
            for side in ([0] if 1 in (i,j) else [1,2]):
                U,V=[0]*(m+1),[0]*(m+1)
                U[i],V[j]=A,C
                if side==1: U[1],U[i]=1,A-1
                if side==2: V[1],V[j]=1,C-1
                y=S.Matrix([end]+[h-1 for h in U[1:]+V[1:]])
                assert tuple(y) not in used
                used.add(tuple(y))
                slack=normals*y+S.ones(normals.rows,1)
                assert min(slack)>=0
                active=[l for l,h in enumerate(slack) if h==0]
                assert len(active)==n
                M=normals[active,:]
                assert abs(M.det(method='domain-ge'))==1
                s=(slope*y)[0]
                wt=list(slope*M.inv())
                assert sum(wt)==-s
                counts[s]=counts.get(s,0)+1
                expected={-1:[1]+[0]*(2*m),0:[k]+[-1]*m+[1]+[0]*(m-1),
                          2*k:[-k]+[-1]*m+[1]+[0]*(m-1),2*m:[0]+[-1]*(2*m)}
                assert sorted(wt)==sorted(expected[s])
    assert counts=={-1:4*m*m,0:2*m,2*k:2*m,2*m:2}
    print('m =',m,'vertex count by s:',counts)

def moments(m):
    # The original integral uses dt du dv times (A-u)^(m-1) (B-v)^(m-1).
    @lru_cache(None)
    def L(p,q):
        return sum((-1)**j*comb(q,j)*(2*m+2)**(q-j)*F((2*m)**(p+j+1)-2**(p+j+1),(p+j+1)*(m-1)) for j in range(q+1))
    @lru_cache(None)
    def C(p,q):
        full=F(fac(p)*fac(q)*fac(m-1)**2,fac(p+m)*fac(q+m))*L(p+m,q+m)
        cut=sum((-1)**(i+j)*comb(m-1,i)*comb(m-1,j)*L(m-1-i,m-1-j)
                *F(fac(p+i)*fac(q+j),fac(p+q+i+j+2)) for i,j in product(range(m), repeat=2))
        return full-cut
    @lru_cache(None)
    def M(n):
        return sum(comb(n,p)*comb(n-p,q)*(-2)**(n-p-q)*C(p,q) for p in range(n+1) for q in range(n-p+1))
    def enclosure(c,n):
        assert n%2==0 and 0<c<1
        T=sum((-c)**k*M(k+1)/fac(k) for k in range(n+1))
        return T-c**(n+1)*M(n+2)/((1-c)*fac(n+1)),T
    assert enclosure(F(1,3),8)[0]>0 and enclosure(F(1,2),12)[1]<0
    degree=fac(2*m+1)*M(0)/fac(m-1)**2
    if m==4:
        assert degree==248903406
        assert [M(i) for i in range(6)]==[F(13827967,560),F(15334208,1575),F(2201560381,69300),F(149649967,2310),F(352891260367,1801800),F(43939668967,70070)]
        assert enclosure(F(439225289908,10**12),34)[0]>0
        assert enclosure(F(439225289909,10**12),34)[1]<0
    if m==5:
        assert enclosure(F(435303596928,10**12),40)[0]>0
        assert enclosure(F(435303596929,10**12),40)[1]<0
    # On s>=-1 the weight exp[-c(s+1)] is monotone in c.
    if m in (4,5):
        lo=F(439225289908 if m==4 else 435303596928,10**12)
        hi=lo+F(1,10**12)
        n=2*m+1
        def J(i,c,q):
            return sum((-c)**h/fac(h)*sum(comb(h,l)*M(l+i) for l in range(h+1)) for h in range(q+1))/fac(m-1)**2
        def weight(c,q):
            return sum(((c-n)/16)**h/fac(h) for h in range(q+1))**16
        a,b=J(0,hi,39),J(0,lo,40)
        v,w=J(2,hi,39),J(2,lo,40)
        assert 0<a<b and 0<v<w
        density=(a*weight(lo,19),b*weight(hi,20))
        mean=(n-hi**2*w/a,n-lo**2*v/b)
        def inside(I,k):
            assert F(k,10**9)<I[0]<I[1]<F(k+1,10**9)
        inside(density,78167361 if m==4 else 54506755)
        inside(mean,8865178084 if m==4 else 10862595078)
        print('Density and weighted mean certified at m =',m)
    print('m =',m,'anticanonical degree',degree,'root enclosure passed.')

def uniform():
    # L=2m+1. Extend A integration to [0,2m+2]. The normalized integral
    # becomes the expectation of (h^2-1) exp(-c h) for h=L*Beta(1,L-1).
    # Test polynomial signs on the entire ray L=13+y, y>=0, without sampling.
    y=S.Symbol('y')
    L=13+y
    def T(a,p,c):
        return sum((-c)**k*(1 if a==0 else (k+1)*(k+2))*L**(k+a)
                   *prod(L+i for i in range(k+a,15)) for k in range(p+1))
    D=prod(L+i for i in range(15))
    low=T(2,7,S.Rational(1,3))-T(0,8,S.Rational(1,3))
    high=T(2,12,S.Rational(1,2))-T(0,11,S.Rational(1,2))
    for z in (low-D/32,-high-D/32):
        poly=S.Poly(z,y)
        assert poly.degree()==15 and min(poly.all_coeffs())>0
    assert comb(12,6)*4<4**6
    assert F(112,169)**6/7 < F(1,80)
    print('All m >= 6: both polynomial certificates and truncation bound passed.')

if __name__=='__main__':
    circle()
    uniform()
    for m in (4,5):
        moments(m)
        vertices(m)
