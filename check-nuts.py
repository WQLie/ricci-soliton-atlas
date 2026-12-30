"""Independent radial, horizontal and Hodge-block checks for ode-nuts.js."""
from sympy import symbols, cancel, diff, limit, oo, sqrt, Rational as rat
r,N,M,b,x,p = symbols('r N M b x p',positive=True)
def check(expr,target):
    assert cancel(expr-target)==0, (expr,target)
D=r*r-N*N
V=(r*r-2*M*r+N*N+b*(r**4-6*N*N*r*r-3*N**4))/D
Q=N*(1-4*b*N*N)
A=(M-Q)/(r-N)**3
B=(M+Q)/(r+N)**3
V1=diff(V,r)
K03=-diff(V,r,2)/2
K01=N*N*V/D**2-r*V1/(2*D)
K12=1/D-(3*N*N+r*r)*V/D**2
C=N*(V1/D-2*r*V/D**2)
check(K03,K12)
check(K03+2*K01,-3*b)
check(K03+C,-b+2*A)
check(K03-C,-b+2*B)
check(K01-C/2,-b-A)
check(K01+C/2,-b-B)
check(4*((K03+C)**2+(K03-C)**2+2*(K01+C/2)**2+2*(K01-C/2)**2),24*(b*b+A*A+B*B))
check(limit(B.subs(M,Q),r,N),1/(4*N*N)-b)
check(limit(V1.subs(M,Q),r,N),1/(2*N))
Dx=x*x-N*N
mx=(x*x+N*N+b*(x**4-6*N*N*x*x-3*N**4))/(2*x)
px=2*N*(1+3*b*Dx)/x
check(V.subs({M:mx,r:x}),0)
check(V1.subs({M:mx,r:x}),px/(2*N))
check(A.subs({M:mx,r:x}),b/2+(px+2)/(4*Dx))
check(B.subs({M:mx,r:x}),b/2+(2-px)/(4*Dx))
check(mx.subs({x:2*N,b:0}),5*N/4)
for sign in (-1,1):
    root=(p+sign*sqrt(p*p-8*N*N+4*N**4))/(2*N)
    check(2*N*(1+(root**2-N**2)/2)-p*root,0)
for F in A,B:
    check(limit(r**3*F,r,oo),M-Q if F==A else M+Q)
print("NUT and bolt checks passed: Einstein, orbit curvature, two Hodge blocks, norm, roots, limits.")
