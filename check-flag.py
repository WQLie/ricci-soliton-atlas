"""Symbolic checks of the flag profiles and small-constant comparison.
The entries give the inequalities and geometric extension arguments.
"""
from sympy import symbols, Rational as Q, diff, simplify, expand, factor
import mpmath as mp
def check(e):
    assert factor(e)==0, factor(e)
r,d,a,x,b,F,F1,al,la,Q2,Q3,Q4,H=symbols('r d a x b F F1 al la Q2 Q3 Q4 H')
m=r*(d+1)
# The determinant and Chern class in the three isotropy blocks.
for hr,h1 in [(0,1),(1,0),(1,1)]:
    theta=h1+a*hr
    check(r*h1+(r+d-1)*hr-((r+d-1-a*r)*hr+r*theta))
check(r-1+d+(r-1)*d+1-m)
check(m-(r+d)-(r-1)*d)
rhs=r-la*x-(H-al)*F
D=lambda f:diff(f,x)+F1*diff(f,F)+F2*diff(f,F1)-Q2*diff(f,H)-2*Q3*diff(f,Q2)-3*Q4*diff(f,Q3)
F2=-la+Q2*F-(H-al)*F1
check(D(rhs)-F2)
W=F1/F
T=Q3/Q2
check(D(F2)-(al-H)*F2-2*F*Q2*(W-T))
check(D(W-T)+(W+T)*(W-T)-F2/F-3*(Q4/Q2-T**2))
# Expand ODE to order two at infinity using y=1/x.
y,L,C,E,G,j,J,J2=symbols('y L C E G j J J2')
poly=L/y+C+E*y+G*y*y
expr=expand(-y*y*diff(poly,y)+(j*y-J*y**2+J2*y**3-al)*poly-r+la/y)
check(expr.coeff(y,-1).subs(la,al*L))
check(expr.coeff(y,0).subs(C,((j+1)*L-r)/al))
check(expr.coeff(y,1).subs(E,(j*C-L*J)/al))
check(expr.coeff(y,2).subs({C:L*J/j,E:0,G:L*(J2-J**2/j)/al}))
# Exact comparison identities for arbitrary sample block counts.
for n in [2,3,5]:
    hs=symbols('h:'+str(n))
    us=symbols('u:'+str(n))
    ds=symbols('d:'+str(n))
    X=hs[0]
    Z=sum(di*h*h for di,h in zip(ds[1:],hs[1:]))
    V=symbols('V')
    P=(ds[0]-1)*V-Z
    der=diff(P,V)*2*X*(us[0]-V)-sum(diff(P,h)*(u+h*h) for h,u in zip(hs,us))
    check(der+2*X*P-2*(ds[0]-1)*X*us[0]-2*sum(di*h*(u-(X-h)*h) for h,u,di in zip(hs[1:],us[1:],ds[1:])))
    check(us[0]+P-sum(di*h*(X-h) for di,h in zip(ds[1:],hs[1:]))-(us[0]+(ds[0]-1)*V-X*sum(di*h for di,h in zip(ds[1:],hs[1:]))))
check((3*d+2)/(6*d+4)-Q(1,2))
print('Block multiplicities, Chern identity, profile derivatives, tail and warped comparisons passed.')
mp.mp.dps=41
for N,r,a,kind in [(4,2,0,'incidence'),(4,2,1,'twisted'),(6,3,1,'twisted'),(4,2,0,'compact'),(4,2,1,'compact'),(5,2,2,'steady'),(4,2,2,'expander')]:
    d=N-r
    m=r*(d+1)
    compact=kind=='compact'
    b=2*abs(N-1-a*r) or 1
    P=lambda x:x**(r-1)*(b+(a+1)*x)**d*(b+a*x)**((r-1)*d)
    H=lambda x:(r-1)/x+d*(a+1)/(b+(a+1)*x)+(r-1)*d*a/(b+a*x)
    X=2*(r+1) if compact else mp.inf
    la=mp.mpf(dict(steady=0,expander=-1).get(kind,1))/2
    if la>0:
        def moment(z):
            fx=lambda x:P(x)*mp.exp(-z*x)
            return mp.quad(lambda x:(x-2*r)*fx(x),[0,X])/mp.quad(fx,[0,X])
        al=mp.findroot(moment,(mp.mpf('.5'),mp.mpf('.65')),tol=mp.mpf('1e-30'))
        assert al>0 and abs(moment(al))<mp.mpf('1e-24')
        if not compact:assert al>mp.mpf('.5')
    else:al=-1
    print(kind,N,r,a,'alpha',mp.nstr(al,14),'R(0)',mp.nstr(2*m*la-2*r*al,13))
    for i in range(1,16):
        x=mp.mpf(i)/16*(X if compact else 10)
        F=mp.exp(al*x)*mp.quad(lambda y:(r-la*y)*P(y)*mp.exp(-al*y),[0,x])/P(x)
        F1=r-la*x-(H(x)-al)*F
        assert F>0
        if la>=0:
            q=(r-1)/x**2+d*((a+1)/(b+(a+1)*x))**2+(r-1)*d*(a/(b+a*x))**2
            assert -la+q*F-(H(x)-al)*F1<0
        if not compact: assert F1>0
        assert abs(2*(la-al*F1)+2*((m-1)*la-al*F*H(x))-(2*m*la-2*al*(r-la*x+al*F)))<mp.mpf('1e-32')

# The expanding W identity and first-contact barrier on every shifted block.
x,r,H,u,F,Q2,t,Fu=symbols('x r H u F Q2 t Fu')
W=2*u*F-x
F1=r+x/2-(u+H)*F
check(2*u*F1-1+(H+u)*W-(2*u*r-1-x*H))
check(2*F1+2*u*(-F-(u+H)*Fu)+(H+u)*(2*F+2*u*Fu)-(2*r-W))
check(2*(x+t)*(u*F/(x+t)-Q(1,2))-(W-t))
contact=(x+t)/t+F/(x+t)
check((Q(1,2)+Q2*F-(H+u)*contact).subs({Q2:H/x,u:0})-
      (Q(1,2)-H*(x+t)/t+H*t*F/(x*(x+t))))
check((x+t)*contact-F-(x+t)**2/t)
print('Expanding slope identities and radial first-contact comparison passed.')
# A finite certificate of two Ricci crossings on Gr(2,6).
u=Q(571,200)
P=x*(2+4*x)**4*(2+3*x)**4
integrand=expand((2+x/2)*P)
G=sum((-1)**k*diff(integrand,x,k)/u**(k+1) for k in range(11))
check(diff(G,x)+u*G-integrand)
assert 4-10/u==Q(284,571)<Q(1,2)
for v in [0,1]:
    assert 2*u*(G.subs(x,4)-v*G.subs(x,0))/P.subs(x,4)-4>Q(251,500)
print('Gr(2,6): exact inequalities for the two sign changes passed.')
# Further checks for the two isotropic flag series.
for eps in [1,-1]:
    h=r*d+r*(r+eps)/2
    c=(1+eps)//2
    I=r+d+eps
    check(r-1+d+c+r-1+h-d-c-r+1+1-(r+h))
    check(r-1+d+c+r-1+1-(2*r+d-1+c))
    check(h-(r*(r+d)-r*(r-eps)/2))
    check(I-(2*r+d-(r-eps)))
for k,m,u,lim in [(3,9,Q(2999,1000),Q(2996,2999)),(4,11,Q(733,200),Q(732,733))]:
    P=x*(4+4*x)**k*(4+7*x/2)*(4+3*x)**k
    integrand=expand((2+x/2)*P)
    G=sum((-1)**i*diff(integrand,x,i)/u**(i+1) for i in range(m+1))
    check(diff(G,x)+u*G-integrand)
    assert 4-m/u==lim<1
    for v in [0,1]:
        assert 2*u*(G.subs(x,20)-v*G.subs(x,0))/P.subs(x,20)-20>Q(10001,10000)
print('IG(2,6) and OG(2,8): exact double-crossing certificates passed.')
