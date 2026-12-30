"""Symbolic checks for the Riemannian Kottler entries. Run with SymPy."""
import sympy as s

d = s.symbols("d", positive=True, integer=True)
r, beta, b, r0 = s.symbols("r beta b r_0", positive=True)
k, theta, mu = s.symbols("k theta mu", real=True)

def check(x):
    assert s.factor(s.simplify(x)) == 0, s.simplify(x)

V = k+beta*r**2-mu*r**(1-d)
A, B, C = -V.diff(r,2)/2, -V.diff(r)/(2*r), (theta-V)/r**2
w = mu/r**(d+1)
check(A+beta-d*(d-1)*w/2)
check(B+beta+(d-1)*w/2)
check(C+beta-(theta-k)/r**2-w)
check((r**2*C).diff(r)-2*r*B)
lam = -(d+1)*beta
check(A+d*B-lam)
check(2*B+(d-1)*C.subs(theta,k)-lam)
bolt = {mu:(k+b)*r0**(d-1), beta:b/r0**2,r:r0}
check(V.subs(bolt))
check(r0*V.diff(r).subs(bolt)-(d-1)*k-(d+1)*b)
ext = {k:-1,b:(d-1)/(d+1),r0:s.sqrt(2*(d-1))}
for X, value in [(A,-s.Rational(1,2)),(B,0),(C.subs(theta,-1),-1/(2*(d-1)))]:
    check(s.simplify(X.subs(bolt)).subs(ext)-value)
# Spherical and general positive links. Evaluate Q by integrating the
# three powers in its density, using x=r/r0. Set r0=1 by homothety.
u = r**(-d-2)
v = -2*u/d
check(2*u+d*v)
check(u.diff(r)+d*(u-v)/r)
grad = V*(2*u.diff(r)**2+d*v.diff(r)**2+2*d*(u-v)**2/r**2)
curv = 2*A*u**2+4*d*B*u*v+d*(d-1)*C.subs(theta,k)*v**2
check(curv-lam*(2*u*u+d*v*v)+2*d*B*(u-v)**2)
norm = 2*(d+2)**2/d
integrand = (grad-2*curv)/(norm*u*u)
check(integrand-(d+3)*V/r**2+2*lam/(d+2)-2*B)
density = r**d*u**2*integrand.subs({k:1,beta:b,mu:1+b})
terms = [(d+3,d+6), ((d+1)*(d+4)*b/(d+2),d+4),(-2*(d+1)*(1+b),2*d+5)]
check(density-sum(c/r**a for c,a in terms))
Q = sum(c/(a-1) for c,a in terms)
check(Q-((1-d)/(d+5)+(d+1)*b/(d+3))/(d+2))
check(Q.subs(b,(d-1)*(d+3)/((d+1)*(d+5))))
print("Kottler blocks, cylindrical cusp, TT trial field and integrated energy verified.")
