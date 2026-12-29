"""Symbolic checks for ode-chi.js. Run with Python 3 and SymPy."""
from sympy import symbols, cancel, diff, Rational, limit, oo
a,b,c,m,z,w = symbols("a b c m z w",positive=True)
def check(x,y):
    assert cancel(x-y)==0, (x,y)

ra=2*a**2/b**4+4*m*a**2/c**4
rb=4/b**2-2*a**2/b**4+4*m*b**2/c**4
rc=(4*m+8)/c**2-(2*a**2+4*b**2)/c**4
kab=a**2/b**4
kbb=4/b**2-3*kab
kac=a**2/c**4
kbc=b**2/c**4
check(ra,2*kab+4*m*kac)
check(rb,kab+kbb+4*m*kbc)
check(rc,kac+2*kbc+(4*m-1)/c**2+9/c**2-3*(kac+2*kbc))
check(ra-rb,4*(a**2-b**2)*(b**-4+m/c**4))
def scale(x):
    return x.subs(a,b*w**Rational(1,2)).subs(b,c*z**Rational(1,2))
check(scale(rb-rc),(z-1)*((4*m+4+2*w)*z-4+2*w)/(z*c**2))
for W,Z in ((0,1/(m+1)),(1,1/(2*m+3))):
    check(scale(rb-rc).subs({w:W,z:Z}),0)
vb=6/b**2+8*b**2/c**4
vc=28/c**2-14*b**2/c**4
check(vc,7*kbc+7*(4/c**2-3*kbc))
check(scale(vb-vc),(z-1)*(22*z-6)/(z*c**2))
check(scale(vb-vc).subs(z,Rational(3,11)),0)
h,r,rp,xi,q,lam=symbols('H r rp xi q lambda')
hp=r-lam-xi*h
U=-hp-h**2
Up=diff(U,h)*hp+diff(U,r)*rp+diff(U,xi)*(-lam-q)
check(Up+(xi-h)*U,h*(h**2-q-r)-rp)
s,n,L,P=symbols('s n L P',positive=True)
check((s**3*(h*(h**2-q-r/s**2)+2*r/s**3)).subs({q:(n-1)/s**2,h:1/s}),r-(n-2))
for p,H in ((1,Rational(1,2)),(2,P)):
    check(limit((p*H*s**(-p-1)-H**2*s**(-2*p))*s**(p+1),s,oo),
          Rational(1,4) if p==1 else 2*P)
print("Hopf Ricci contractions, ratio signs, Einstein ratios and end coefficients OK")

