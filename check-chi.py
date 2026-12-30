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

# Steady radial Ricci barrier: the excess over the threshold has negative derivative.
p,v,C,j,X=symbols("p v C j X",positive=True)
check(((C-v-p**2)**2/j-(C-v)*v).subs(C,(j+1)*v-X),
      (-(j*v-X)*X-p**2*(2*(j*v-X)-p**2))/j)
# The bound on the sum of squares only uses the minimum multiplicity.
g,k=symbols("g k",nonnegative=True)
check(((j+g)*h+(j+k)*r)**2-j*((j+g)*h**2+(j+k)*r**2),
      (j+g)*g*h**2+(j+k)*k*r**2+2*(j+g)*(j+k)*h*r)

# Isometric Thompson branch: sum squares using tr D=tau and tr D^2=a*tau.
t,tau=symbols("t tau",positive=True)
V=1-(tau-q)*t
norm=tau**2*(a-q)**2*t**2+(n-1)*a**2-2*a*tau*V+a*tau*V**2
check(norm,-a*(tau-(n-1)*a)+t**2*(tau**2*(a-q)**2+a*tau*(tau-q)**2))
check(norm.subs({q:0,t:1/tau}),n*a**2)
check(norm.subs(t,0),-a*(tau-(n-1)*a))
check((tau*t)*(-g**2/tau)+t*q*g,t*g*(q-g))
check((r-g*k/tau)+(1-tau*t)*g*k/tau,r-t*g*k)

# Stenzel: work in r, using u=csch(2r), v=coth(2r), A=(log y)'/2.
d,u,A,B=symbols("d u A B",positive=True)
Ar=2*A*((d-1)*v-d*A)
vr=-2*u**2
ur=-2*u*v
Br=2*(1-(d+1)*v*B+d*B**2)
check((vr-Ar).subs(A,v-B).subs(u**2,v**2-1),Br)
for sign in [-1,1]:
    h=A+sign*u
    rad=-(Ar+sign*ur)-h*h+(d-1)*(v-A)*h
    check((rad.subs(A,v-B)-Br/2-sign*(d+1)*u*B).subs(u**2,v**2-1),0)
R=2/(d+2)
T=-8*(d*d+2)/(3*(d+4)*(d+2)**2)
check((d+4)*T,2*d*R**2-4*(d+1)*R/3)
W=(d+1)*v-2*d*B
# At B''=0, 2(d+1)u^2 B = W B'.
check(-2*v*W+2*(d+1)*(v**2-1)+d*Br,-2-2*d*(d-1)*v*B+2*d**2*B**2)
J,T=symbols("J T",positive=True)
check((2*Br).subs({B:T/2,v:(1+T**2)/(2*T)})-(1-T**2),2-d)
Jr=2*(d+1)*u+2*J*(v+d*B-1/B)
check((Jr-2*(d+1-J**2)*u-2*d*J*(2*B-v)).subs(J,Br/(2*u*B)),0)
Brr=4*(d+1)*u**2*B-2*W*Br
kar=Brr/2-(d+1)*(ur*B+u*Br)-2*(d-1)*B*(Br/2-(d+1)*u*B)
check(kar/(d+1),2*u*B*(v+u+(d-1)*B)-(u+v-B)*Br)
from sympy import cosh,sinh,simplify
for radius,scale in ((cosh(s)**Rational(1,2),-Rational(1,2)),
                     (sinh(s)/cosh(s)**Rational(1,2),1)):
    K=-(diff(radius,s,2)-diff(radius,s)*sinh(s)/(2*cosh(s)))/(radius*cosh(s))
    assert simplify(K*cosh(s)**3-scale)==0
print("Steady radial barrier, Thompson norm and compression, Stenzel signs and d=2 OK")

