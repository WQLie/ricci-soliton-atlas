"""Compute toric weights from exact polynomial integrals and numerical root finding.
Requires mpmath. Numerical values are illustrations. The inequalities use integration
by parts in the catalogue. All coordinates refer to the moment image for g/2.
"""
import mpmath as mp
from math import factorial as fac, comb
mp.mp.dps=48
def term(i,r,L,U):
    """Integral of s^i exp(-r*s) from L to U, including negative rates on bounded intervals."""
    if not r:
        return (mp.mpf(U)**(i+1)-mp.mpf(L)**(i+1))/(i+1)
    def tail(x):
        if x==mp.inf:return 0
        return mp.exp(-r*x)*sum(fac(i)*mp.mpf(x)**j/r**(i-j+1)/fac(j) for j in range(i+1))
    return tail(L)-tail(U)

def mixed(p,q,a,b):
    # O(-a,-b) plus O(-b,-a)
    def poly(n,aa,bb,l):
        return {(i,j):mp.mpf(l)**(n-i-j)*aa**i*bb**j/(fac(i)*fac(j)*fac(n-i-j))
                for i in range(n+1) for j in range(n+1-i)}
    P=poly(p,a,b,p+1-a-b)
    Q=poly(q,b,a,q+1-a-b)
    W={}
    for (i,j),c in P.items():
        for (h,k),e in Q.items():
            W[i+h,j+k]=W.get((i+h,j+k),0)+c*e
    def I(r,t):
        return sum(c*fac(i)*fac(j)/r**(i+1)/t**(j+1) for (i,j),c in W.items())
    return I

def projective(d,k,c):
    def I(r,t):
        return sum(mp.mpf(d+1-k)**(d-i-j)*k**i*c**j*term(i,r,0,mp.inf)*term(j,t,-1,1)
                   /(fac(i)*fac(j)*fac(d-i-j)) for i in range(d+1) for j in range(d+1-i))
    return I

def blowup(d,a,q,k):
    c=d-a
    h=c+q-1
    D=d+1-k*q
    assert D>h
    def I(r,t):
        def edge(l,b,L,U):
            val=0
            # z-integration evaluated at z=l+b*s
            for i in range(a+1):
                m=c-1+i
                for u in range(a-i+1):
                    f=mp.mpf((-1)**i*comb(a,i)*comb(a-i,u)*D**(a-i-u)*k**u*fac(m))
                    for j in range(m+1):
                        for v in range(j+1):
                            val+=f*comb(j,v)*l**(j-v)*b**v*term(q-1+u+v,t+r*b,L,U)/(fac(j)*r**(m-j+1))
            return val*mp.exp(-r*l)
        return (edge(h,-1,0,h)+edge(0,0,h,mp.inf)-edge(D,k,0,mp.inf))/(fac(c-1)*fac(a)*fac(q-1))
    return I

def calc(name,n,I,x,y,init,kind='blow'):
    def Z(r,t):return I(r,t)*mp.exp(x*r+y*t)
    def eq(r,t):return mp.diff(lambda h:Z(h,t),r),mp.diff(lambda h:Z(r,h),t)
    r,t=mp.findroot(eq,init,tol=mp.mpf('1e-35'))
    assert max(map(abs,eq(r,t)))<mp.mpf('1e-31')
    H=lambda h:Z(r*h,t*h)
    density=mp.exp(-n)*H(1)
    avg=n-mp.diff(H,1,2)/H(1)
    assert 0<density<1 and avg>0
    if kind=='blow':
        d,a,q,k=name
        c=d-a
        assert t>1 and t>r>0
        fixed=[n+r*(a+1-k*q)-q*t,n+(q-1)*r-q*t,n-c*r+(c-1)*t]
        assert fixed[1]<min(fixed[0],fixed[2])
        if not k:
            leading=(d+1)**d/mp.mpf(fac(d)*fac(q)*1)/t**q
        else:leading=k**d/(t**(d+1)*(1+k*r/t)**c)
        if d==q==1:
            assert abs(t-2*r)<1e-30 and abs(2*mp.exp(r)*(1-r)-(2-r))<1e-30
            assert abs(density-mp.exp(r-2)*mp.expm1(r)/r**2)<1e-30
            # In g the angular speed on the base is t/2 and the limiting
            # orbit speed at cone radius one is 1/2.
            assert abs(mp.pi/r-mp.mpf('4.87978')) < mp.mpf('5e-6')
            assert abs(2*mp.pi/t-mp.pi/r)<mp.mpf('1e-30')
        if q==1 and k==0:
            # Independent centring and stellar subdivision in the dual chart.
            # Critical components exchange A <-> C and B stays fixed.
            rr=t-r
            I2=blowup(d,c-1,1,0)
            Z2=lambda u,v:I2(u,v)*mp.exp((a+1)*u+v)
            assert abs(Z2(rr,t)-Z(r,t))<mp.mpf('1e-28')
            assert abs(mp.diff(lambda u:Z2(u,t),rr))<mp.mpf('1e-28')
            assert abs(mp.diff(lambda v:Z2(rr,v),t))<mp.mpf('1e-28')
            other=[n+c*rr-t,n-t,n-(a+1)*rr+a*t]
            assert all(abs(u-v)<mp.mpf('1e-28') for u,v in zip(fixed,reversed(other)))
    if kind=='proj':
        d,k,c=name
        assert r>1 and t>0
        fixed=[n-r-t,n-r+t]
        leading=2*k**d/(fac(d+1)*r**(d+1))
        # Direct integration of the sublevel polynomial for large cutoff T.
        # Check both leading coefficients against the coarea expansion.
        ell=d+1
        def integral(T):
            def by_t(v):
                cap=1+(T-n-t*v)/r
                L=d+1-k+c*v
                return ((L+k*cap)**ell-L**ell)/(k*fac(ell))
            return mp.quad(by_t,[-1,1])
        vals=[integral(T) for T in range(20,21+ell)]
        while len(vals)>2:
            vals=[v-u for u,v in zip(vals,vals[1:])]
        v0=(vals[1]-vals[0])/fac(ell)
        v1=vals[0]/fac(ell-1)-ell*(20+mp.mpf(ell-1)/2)*v0
        assert abs(v0-leading)<mp.mpf('1e-28')
        assert abs(v1/v0+ell-ell**2*(r/k-1))<mp.mpf('1e-26')
    if kind=='vec':
        assert r>1 and t>1
        fixed=[n-r-t]
        # top homogeneous term of the Laplace integral
        leading=I(r*mp.mpf('1e-30'),t*mp.mpf('1e-30'))*mp.mpf('1e-30')**n
    assert min(fixed)>0
    print(kind,name,*(mp.nstr(v,12) for v in [r,t,*fixed,density,avg,leading]),flush=True)

if __name__=='__main__':
    for args in [(1,0,1,0),(2,0,1,0),(2,1,1,0),(2,1,2,0),(2,1,1,1)]:
        d,a,q,k=args
        calc(args,d+q,blowup(*args),d-a,q,(.65,1.5+k))
    for args in [(2,1,1),(3,1,2)]:
        calc(args,args[0]+2,projective(*args),1,0,(1.6,.9*args[2]),'proj')
    for args in [(3,3,2,1),(3,4,2,1)]:
        calc(args,sum(args[:2])+2,mixed(*args),1,1,(3,3),'vec')

