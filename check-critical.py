"""Algebra and rational enclosures for the d=1 small-radius branches.
Use Python 3 and SymPy. No trajectory sampling or floating point cutoffs.
"""
from fractions import Fraction as R
import sympy as s

def check(expr):
    assert s.cancel(expr) == 0, expr

m, u, P, M, I, A, J = s.symbols('m u P M I A J', positive=True)
eta = s.Rational(1, 2)
# D = y*d/dy at delta = 0. J denotes the weighted integral of I.
a = eta - 2*u/m
d = 1-m+2*u/P-2*M
der = {M: -M*(m-1+2*M), P: 2*u-(m+1)*P, I: A, A: A*d, J: I-(m+1)*J}
def D(f):
    return sum(f.diff(x)*v for x, v in der.items())

q = P + D(P) - P*M
B_over_F = a*A/(2*u) + 2*M*I/m
C = ((D(P)+2*P)*I-P*A)/m + 2*a*J
check(D(B_over_F)+(m-1+2*M)*B_over_F - A/P*(a+2*P*M/m))
check(D(C)+(m+1)*C-I+2*(u-P*M)*A/m)
Q = (1-M)*C+D(C)-P*D(B_over_F)/2
gamma, L = 4*u-m, eta+m/(8*u)
check(m*Q-((2*q+D(q))*I-gamma*(I-(m+M)*J)+P*A*(1-L*d)))
# K = 0. Linear coefficients in the joint limit h,t -> 0.
h,t,ell,j,V = s.symbols('h t ell j V')
sig = eta/(m+1)
U = m*sig
p = U
p1 = U*((m-1)*h/2+sig*t)
W = p/(1-h)*((m+1)*U+U*t/2-t*U**2-2*p1)/m
W0 = U*eta+2*U*sig*h-U**2*sig*t/m
def linear(f):
    return sum(x*f.diff(x).subs({h:0,t:0}) for x in (h,t))+f.subs({h:0,t:0})
check(linear(W)-W0)
check(linear(p/(1-h))-2*W0+(m-1)*h*W0.diff(h)-2*t*W0.diff(t)
      -U*(1+2*sig*(m-3))*h-4*U**2*sig*t/m)
nu = -sig*eta/(m+3)
check((4+2*(m-1))*(-nu/(m+1))+2*nu)
print('First variations of F, P and q, and the K=0 balances passed.')

def cert(n):
    def poly(z):
        return -(n-1)**2+2*n*(n+1)*z**2-2*n*(n+3)*z**(n+1)+(n+1)**2*z**(2*n)
    def mu(z):
        return (n-1)*z**(n-1)/(2*(1-z**(n-1)))
    lo,hi = R(0),R(3,4)
    assert poly(lo)<0<poly(hi)
    for _ in range(36):
        z = (lo+hi)/2
        if poly(z)>0:
            hi = z
        else:
            lo = z
    assert 0<lo<hi<1 and poly(lo)<=0<=poly(hi)
    ml,mh = mu(lo),mu(hi)
    zl,zh = lo**(n+1),hi**(n+1)
    gl = (2+2*n*zl-2*mh*(1-zl))/(n+1)
    gh = (2+2*n*zh-2*ml*(1-zh))/(n+1)
    assert 0<gl<=gh and 0<ml<=mh<1
    ul,uh = 1/(2*gh),1/(2*gl)
    ga = 4*ul-n
    assert 1<ga<=4*uh-n<2
    Lmin = R(1,2)+n/(8*uh)
    dmin = 2+(n+1)*zl/(1-zl)-2*mh
    Pmin = 2*ul*(1-zh)/(n+1)
    Hmax = 1-ga*(1-mh)/(n+1)
    imax = 1-lo
    if n==2:
        y,Y = 1/hi,1/lo
        imax = ((Y**2-1)/2+Y-1+(Y-1/Y)/2)/(y*y+y+1)
    assert Hmax>0 and Pmin>0 and Lmin*dmin>1
    bound = Hmax*imax-ga*(n+ml)*(1-hi**(n+3))/((n+1)*(n+3))+Pmin*(1-Lmin*dmin)
    assert bound < -R(1,100), (n, bound)
    return bound

bounds = [cert(n) for n in range(2,20)]
print('Rational upper bound for m Q/A < -1/100 verified for m = 2,...,19.')
# For n>=20, the inequalities at 20 improve with n. For the bound on
# (n+2)M, the successive ratio is less than (n+3)n*3/(4(n+2)(n-1)).
n = 20
r = R(3,4)
assert 2*n*(n+1)*R(13,20)**2 < (n-1)**2
assert 2*(n+3)*r**(n+1)/n < R(1,8)
Mupper = (n-1)*r**(n-1)/(2*(1-r**(n-1)))
assert (n+2)*Mupper<1 and Mupper<R(41,1000)
assert R((n+3)*n,(n+2)*(n-1))*r<1
assert (1-r**(n+1))/2>R(498,1000)
assert (R(1,2)+R(n,2*(n+2)))>R(954,1000)
assert R(498,1000)*(R(954,1000)*R(1918,1000)-1)>R(41,100)>R(7,20)
print('Large-dimension comparison constants passed.')

# Unequal factors, d_1=1. Normalize by the full orbit mean curvature H.
p,k,z,X,Y,W=s.symbols('p k z X Y W', positive=True)
m=p+k
x2=(1-z+k*X)/m
x3=(1-z-p*X)/m
a=z*z+p*x2**2+k*x3**2
check(a-z*z-((1-z)**2+p*k*X**2)/m)
b2=(1+k*Y)/m
b3=(1-p*Y)/m
f2=-2*b2*(x2-p*b2*x2-k*b3*x3)
f3=-2*b3*(x3-p*b2*x2-k*b3*x3)
check(f2-f3+2*(1+k*Y)*(1-p*Y)*X/m)
check(p*(2*a-2*x2)+k*(2*a-2*x3)-2*((m+1)*z*z-z+p*k*X**2))
check(-(m+1)/2+(1+a)*(m/2-W)+(1+a)*W-((m+1)*z*z-2*z+p*k*X**2)/2)
g=(m-1)/(2*m)
w2=(m-1)*(9-m)/(4*m**2)
check(2*(m-1)/m**2-g*g-w2)
check(1+1/m-2*g-2/m)
beta,omega,c0,z0,C2,S2=s.symbols('beta omega c0 z0 C2 S2', positive=True)
harmonic=(c0-z0)/beta+c0*(beta*C2+2*omega*S2)/(beta**2+4*omega**2)
check(beta*harmonic+2*omega*(C2*harmonic.diff(S2)-S2*harmonic.diff(C2))
      -(c0-z0+c0*C2))
print("Normalized equations, focus frequency and the radial harmonic response passed.")

# Full normalized evolution used to transfer counts on logarithmic intervals.
# E = b^2/H^2, D = V H, F = h/H, P = tau/H^2.
F,P,D0,E0,Q0,h0,a0=s.symbols('F P D0 E0 Q0 h0 a0', positive=True)
del0=E0*h0**2
hprime=-h0**2*(a0+E0*(Q0-eta))
fprime=P*h0**2+eta*del0-(h0+del0*D0/h0)*F*h0
check((fprime-F*hprime)/h0**2-(P+eta*E0-F*(1+E0*D0-a0-E0*(Q0-eta))))
check((Q0*h0+D0/h0*hprime)/h0-(Q0-D0*(a0+E0*(Q0-eta))))
check(((a0*h0**2+eta*del0)*D0/h0-(h0+del0*D0/h0)*Q0)/h0
      -(D0*(a0+eta*E0)-(1+E0*D0)*Q0))
check(-2*del0*hprime/h0**4-2*E0*(a0+E0*(Q0-eta)))
check(1/m*2/(2/m+2*g)-2/(m+1))
check(1/(2*m)*2/(2/m+g)-2/(m+3))
print("Full normalized evolution and logarithmic factors passed.")
