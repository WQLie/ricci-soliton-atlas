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

def higher_circle():
    # Taylor coefficients on CP^l x D. A,B denote free projected amplitudes.
    l,r,t=S.symbols('l r t',positive=True)
    A,B,x,p=S.symbols('A B x p')
    d=2*r+1
    alpha=1/(l-1)
    kappa=alpha*l/4-S.Rational(1,2)
    b=S.Symbol('b',positive=True)
    moment=lambda j:sum(comb(j,i)*(-b)**(j-i)*(l+1)**i*S.rf(b,i)/S.rf(l+1,i) for i in range(j+1))
    mu=2*(l+1-2*b)/(l+3)
    assert S.cancel(moment(1))==0 and S.cancel(moment(3)-mu*moment(2))==0
    s=l/(4*d)+B*x
    w=-l*r/(4*(r+1))
    u=s-w/d
    v=s+2*r*w/d
    phi=-l/4+A*x
    f=(A+d*B)*x
    M=2*B-alpha*A
    J1=l*(2*v-alpha*phi-2*kappa)-2*M*x
    assert S.cancel(J1.diff(x)-(l-2)*M)==0
    assert S.cancel(J1.subs(l,2)-(3-r)/(r+1))==0
    # Scalar curvature forcing in the metric equation is constant times H.
    assert S.cancel(-alpha*(-2*A*x+2*phi)/2-S.Rational(1,2)-kappa)==0
    def E(y):return 1+p*y+p**2*y**2/2
    def lap(y):return -2*p*x*y.diff(x)*(1-p*kappa)
    L=lap(f)+2*p*E(alpha*phi)*f
    U=-lap(u)+(1+1/r)*E(alpha*phi-2*u)-E(alpha*phi+2*v-4*u)/r-E(alpha*phi)
    V=-lap(v)+E(alpha*phi+2*v-4*u)-E(alpha*phi)+p*(l+p*J1)/2
    W=(2*r*U+V)/d
    for eq in [U,V,L]:
        assert S.cancel(eq.subs(p,0))==0 and S.cancel(eq.diff(p).subs(p,0))==0
    def project(eq):
        q=S.Poly(S.cancel(eq.diff(p,2).subs(p,0)/2),x)
        assert q.degree()<=2
        return S.cancel(q.nth(1)+mu*q.nth(2))
    R=S.Matrix([f.diff(x)*(-1+2*alpha*mu*A),
        B+(2*(l-1)*B-A)/d+2*mu*B*(B-alpha*A)])
    assert S.cancel(project(L)-R[0])==S.cancel(project(W)-R[1])==0
    # Substitute t=l-1 and use an independent nonzero projection coefficient.
    m=S.Symbol('mu',nonzero=True)
    R=R.subs(mu,m).subs(l,t+1)
    a=t/(2*m)
    for sign in (-1,1):
        sol={A:a,B:a*(-1+sign*S.sqrt(1+d/t))/d}
        assert R.subs(sol).applyfunc(S.simplify)==S.zeros(2,1)
        assert S.simplify(R.jacobian([A,B]).det().subs(sol)-2*(t+d)/d)==0
    # Check the weighted shape block and Gysin reduction for two independent twists.
    g,h,d1,d2,v1,v2,v0,q,j=S.symbols('g h d1 d2 v1 v2 v0 q j')
    z=S.Matrix([v1,v2,v0])
    L=S.Matrix([[g,0,-g],[0,h,-h],[-d1*g,-d2*h,d1*g+d2*h]])
    T=S.diag(d1,d2,1)
    assert T*L==L.T*T and L*S.ones(3,1)==S.zeros(3,1)
    assert S.expand((z.T*T*L*z)[0]-d1*g*(v1-v0)**2-d2*h*(v2-v0)**2)==0
    assert S.Matrix([[1,0,0],[j,1,0],[q*j,0,1],[0,q*j,j]]).T*S.Matrix([2*q*j*j,-q*j,-j,1])==S.zeros(3,1)
    print('Projective blocks, first variations, projected equations, roots and twists passed.')

def moments_new(m):
    k=m-1
    @lru_cache(None)
    def L(a,p):
        return sum(comb(p,i)*m**(p-i)*k**i*comb(k,j)*m**(k-j)*(-k)**j*F(2,a+i+j+1)
                   for i in range(p+1) for j in range(k+1) if (a+i+j)%2==0)
    @lru_cache(None)
    def M(a,b):
        return sum(comb(b,h)*(-1)**(b-h)*F(fac(h+i)*fac(m-2),fac(h+i+m-1))*L(a,h+i+m-1)
                  for h in range(b+1) for i in (0,1))
    return M

def finite_new():
    # Coefficients c,b in units of 10^-12, tested on balls of radius 10^-10.
    pairs=[(-2378510371,445262582404),(-487215730,438043792031),
           (-78532720,433872819254),(-10338264,431017286633)]
    Q=10**12
    for m,(p,q) in enumerate(pairs,4):
        M=moments_new(m)
        degree=fac(2*m)*M(0,0)/fac(m-2)/fac(m-1)
        assert degree.denominator==1
        if m==4:assert degree==11045248
        assert abs(p)+q<Q//2 and abs(p)+12*q<6*Q
        def ev(i,j):
            s=F()
            for k in range(49):
                s+=sum(comb(k,h)*(-p)**h*(-q)**(k-h)*M(i+h,j+k-h)
                       for h in range(k+1))/(fac(k)*Q**k)
            return s/M(0,0)
        u,v,w,x,y=[ev(i,j) for i,j in [(1,0),(0,1),(2,0),(1,1),(0,2)]]
        err=F(2*6**49*12**2,fac(49))
        assert (abs(u)+err)**2+(abs(v)+err)**2<F(1,Q)**2
        a,d=w-err-F(1,16),y-err-F(1,16)
        assert a>0 and a*d>(abs(x)+err)**2
        assert (1-F(13,10**10))*F(1,16*10**10)>F(1,Q)
        assert q+abs(p)+200<Q//2 and p+(m-1)*q-100*m>Q
        if m==4:
            assert 8*Q+p-q-200>Q*75523//10000
            assert (Q-p-3*q+400)*10000<-3334*Q
        print('Unequal blocks',m,'degree',degree,'certified radius 1e-10')

def uniform_new():
    # Tests with the full conditional Beta law and the omitted two tails.
    y=S.Symbol('y')
    L=16+y
    def T(a,p,c):
        return sum((-c)**k*(1 if not a else (k+1)*(k+2))*L**(k+a)
                   *prod(L+i for i in range(k+a,15)) for k in range(p+1))
    for c,p,q,sign in [(S.Rational(3,8),7,8,1),(S.Rational(9,20),12,11,-1)]:
        coef=S.Poly(sign*(T(2,p,c)-T(0,q,c)),y).all_coeffs()
        assert len(coef)==16 and min(coef)>0
    # Hessian bound using kappa<=2/L.
    for f in [S.Rational(3,10)*S.Rational(5,24)*L-S.Rational(1,4),
              S.Rational(3,10)*(3*L/2-S.Rational(5,12)*4)-L/4]:
        assert min(S.Poly(f,y).all_coeffs())>0
    assert 400*(115*8-99)*comb(16,8)<16**8
    assert F(3,8)-F(1,50)>F(1,3) and F(9,20)+F(2,50)<F(1,2)
    assert 3*(F(3,8)-F(1,50))-F(1,50)>1
    assert 2*sum(v*fac(i)*3**(i+1) for i,v in enumerate([3,4,1]))==198
    print('Unequal blocks m >= 8: Taylor signs, conditional Hessian and tail bounds passed.')

def vertices16():
    m,k=4,3
    t=S.eye(8)[0,:]
    x=list(S.eye(8)[i,:] for i in range(1,5))
    z=list(S.eye(8)[i,:] for i in range(5,8))
    s=x[0]+x[1]
    N=S.Matrix.vstack(t,-t,*x,k*t-sum(x,S.zeros(1,8)),*z,-k*t-sum(z,S.zeros(1,8)),s)
    V=set()
    for end,i,j,a in product((-1,1),(1,2),range(4),(None,0,3,4)):
        U=[0]*5
        Z=[0]*4
        U[i]=5+k*end if a is None else 1
        if a is not None:U[a]=4+k*end
        Z[j]=4-k*end
        y=S.Matrix([end]+[v-1 for v in U[1:]+Z[1:]])
        V.add(tuple(y))
        slack=N*y+S.ones(N.rows,1)
        active=[i for i,h in enumerate(slack) if h==0]
        assert min(slack)>=0 and len(active)==8
        A=N[active,:]
        assert abs(A.det())==1
        if end==-1 and i==1 and j==0 and a is None:
            assert sorted(zip(t*A.inv(),s*A.inv()))==[(0,-1)]*3+[(0,0)]*4+[(1,3)]
    assert len(V)==64
    print('All 64 vertices and marked edge weights in real dimension 16 passed.')

if __name__=='__main__':
    higher_circle()
    finite_new()
    uniform_new()
    vertices16()
    circle()
    uniform()
    for m in (4,5):
        moments(m)
        vertices(m)
