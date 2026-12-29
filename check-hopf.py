"""SymPy checks for the real circle bundle, Page and SU(2) profiles."""
import sympy as sp


def zero(q):
    assert sp.cancel(q) == 0, q


# Page metric. The quartic implies (3+6v^2-v^4)/(2(3+v^2))=2v.
x, v = sp.symbols('x v')
S = 6*(1+v**2)
B = 1-v**2*x**2
A = (3-v**2-v**2*(1+v**2)*x**2)*(1-x**2)/B
U = -A.diff(x, 2)/(2*S)
V = -(2*A*B.diff(x, 2)/B-A*(B.diff(x)/B)**2 + A.diff(x)*B.diff(x)/B)/(4*S)
D = v*(A*B.diff(x)/B-A.diff(x))/(2*B*S)
zero(U + 2*V-sp.Rational(1, 2))
for sign in [1,-1]:
    c = (1-v**2)**2/(3*(1+v**2))
    zero(U + sign*2*D - sp.Rational(1,6) - c/(1-sign*v*x)**3)
zero(sp.cancel(A.diff(x)).subs(x,1)+2*(3+v**2))

# Orbit terms of a connection metric, including the trace on horizontal forms.
d, H, F, t, mu, b = sp.symbols('d H F t mu b')
n = d/2
z = t*(H-F)
zero(-t*(F-2*H)-H*t-z)
zero(-t*(F-2*H)-F*t-2*z)
primitive = n**2-1
anti = n*(n-1)
zero(primitive + anti + 1-d*(d-1)/2)
# Trace of horizontal curvature on one twisted factor, excluding the shape term.
trace = n*mu/b**2 - primitive*t**2 + anti*t**2 - t**2 - 2*n*t**2
zero(2*trace+d*t**2 - d*(mu/b**2-2*t**2))
a, e, f, i, j, k = sp.symbols("a e f i j k")
# Here a,e,f are Milnor bracket coefficients and i,j,k are the orbit speeds.
def C(a,e,f,i,j,k):
    return (a*(2*i-j-k)+(e-f)*(k-j))/2
zero(C(a,e,f,i,j,k)+C(e,f,a,j,k,i)+C(f,a,e,k,i,j))
gamma=(f-a+e)/2
deriv=(f*(k-i-j)-a*(i-j-k)+e*(j-i-k))/2
zero(C(a,e,f,i,j,k)+deriv+i*gamma)

# SU(2) line bundle at a bolt. The coefficient u may be nonzero only for n=4.
n, u, v, w, r = sp.symbols("n u v w r")
p = [n*r, b*(1+u*r+v*r**2), b*(1-u*r+w*r**2)]
X = [sp.series(2*y*y/sp.prod(p),r,0,2).removeO() for y in p]
L = [sp.series(y.diff(r)/y,r,0,2).removeO() for y in p]
C0 = 2*n/b**2-8*u**2/n
expected = [C0,-C0/2+2*(v-w)/n,-C0/2-2*(v-w)/n]
for i,j,k in [(0,1,2),(1,2,0),(2,0,1)]:
    q=sp.expand(C(X[i],X[j],X[k],L[i],L[j],L[k]))
    zero(q.coeff(r,0)-expected[i])
    zero(q.coeff(r,-1).subs(n,4))
    zero(q.coeff(r,-1).subs(u,0))
P=X[0]*(X[1]+X[2])/2-3*X[0]**2/4+(X[1]-X[2])**2/4-L[1]*L[2]
zero(sp.expand(P).coeff(r,0)-4/b**2-(1+16/n**2)*u**2)
print("Circle connection traces, Page spectra and triaxial bolt checks passed.")

