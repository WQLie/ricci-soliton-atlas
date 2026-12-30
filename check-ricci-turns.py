"""Algebra checks for ricci-turns.js, using exact arithmetic.
The comparison, dependence on initial data and limiting arguments are in the atlas.
"""
import sympy as sy

def check(x):
    assert sy.cancel(x) == 0, sy.factor(x)

v, q, e = sy.symbols('v q eta', positive=True)
for n in [2, 3]:
    d = sy.symbols('d:'+str(n))
    h = sy.symbols('h:'+str(n))
    T = sy.symbols('t:'+str(n))
    H = sum(m*z for m,z in zip(d,h))
    S = sum(m*z**2 for m,z in zip(d,h))
    xi, k, w = H+v, q/v, q-e
    J = S-k**2
    ode = {v:q, q:v*(S+e)-xi*q}
    for z,t in zip(h,T):
        ode[z] = t+e-xi*z
        ode[t] = -2*z*t
    def der(x):
        return sum(sy.diff(x,t)*dt for t,dt in ode.items())
    # The radial constraint gives xi' = eta-S.
    residual = der(xi)-(e-S)
    p = [v*z for z in h]
    R = w+sum(m*(y-e) for m,y in zip(d,p))
    B = v**2*J-e*(v*H-q)
    check(B-e*(R-2*w)-sum(m*(y-e)**2 for m,y in zip(d,p))+w*w)
    check(der(J)+2*(xi+k)*J-2*(sum(m*z*(t+e) for m,z,t in zip(d,h,T))-e*k))
    check(der(ode[q])+xi*ode[q]-2*sum(m*z*der(y) for m,z,y in zip(d,h,p))+q*residual)
    # Substitute the trace derivative into the q-equation and conjugate by exp(f).
    wprime=ode[q]
    trace_error=der(R)+2*v*w
    check(trace_error-residual*v)
    radial_gaps=sum(m*(h[0]-z)*der(y) for m,z,y in zip(d,h,p))
    check(der(der(w))+(xi+2*h[0])*wprime+4*v*h[0]*w+2*radial_gaps+(q-2*v*h[0])*residual)
    check(v**2-q-(xi+2*h[0])*v+4*v*h[0]+q+v*(H-2*h[0]))
    # Negative radial minima with nonpositive surviving Einstein constants.
    X,Y=h[:2]
    E=T[1]+e
    P=xi-k
    zeta=k-ode[Y]/Y
    Z=der(v*Y)/v
    check(der(P)-k*P+2*J-residual)
    check(der(zeta)-2*E+(xi+2*k)*zeta-zeta**2-residual)
    check(Z-Y*(2*k-zeta))
    check(der(Z)-Y*(2*wprime/v-2*E+P*zeta)+Y*residual)
    G=sum(m*(1-z/X)*der(y)/v for m,z,y in zip(d,h,p))
    M=sum(m*(1-z/X)*z for m,z in zip(d,h))
    Bmin=w+G/2+wprime/v
    check(M-H+S/X)
    # Identity before replacing G'/2 by its strict upper bound M*w'/v.
    check(der(Bmin)+4*X*Bmin-(2*X-k-S/X)*wprime/v-der(G)/2+M*wprime/v
          +(q/v-2*X)*residual)
    for y,t,z in zip(p,T,h):
        check(der(der(y))+(xi-2*k)*der(y)-2*y*(J-t)+y*residual)
        check(der(der(y))+(xi+2*(z-k))*der(y)+2*y*(xi-k)*(y-e)/v-2*y*B/v**2+y*residual)

d,m,u,r,delta = sy.symbols('d m u r delta', positive=True)
a,b,f,g,V,Q = sy.symbols('a b f g V Q')
C=d*a+m*b+delta*r**2*V
rhs=sy.Matrix([a+f+delta*r*r/2-C*a,b+g+delta*r*r/2-C*b,2*(1-a)*f,
               2*(1-b)*g,Q-V,(d*a*a+m*b*b+delta*r*r/2)*V-C*Q])
core={a:1,b:0,f:d-1,g:0,V:u,Q:u,r:0}
assert rhs.subs(core)==sy.zeros(6,1)
mat=rhs.jacobian([a,b,f,g,V,Q]).subs(core)
x=sy.Symbol('x')
check(mat.charpoly(x).as_expr()-sy.prod(x-z for z in [-1,2-2*d,1-d,2,0,-d-1]))
assert (mat-2*sy.eye(6))[3,:]==sy.zeros(1,6)
# Fourth and fifth order terms used to start the numerical profiles.
T,K = sy.symbols('T K')
sg=(T+e)/(d+1)
u0=d*K+e-m*sg
c=-2*u0*d*K/(3*(d+3))
gamma=-sg*(T+e+2*d*K/3)/(d+3)
omega=-(d*K**2/9+m*(sg**2+3*gamma)+3*c)/(5*d)
check(3*(d*omega+m*gamma+c)+d*(K**2/9+2*omega)+m*sg**2)
check((d+3)*gamma+sg*(T-d*K/3+u0+m*sg))
check((6+2*d)*c-u0*(-d*K/3-m*sg-u0+e))
# Spiral system in the Ricci-flat limit. X,Y are shape and intrinsic differences.
X,Y,A=sy.symbols('X Y A')
D=d+m
h1,h2=(1+m*X)/D,(1-d*X)/D
a=d*h1*h1+m*h2*h2
check(a-(1+d*m*X**2)/D)
t1,t2=(1-a)*(1+m*Y)/D,(1-a)*(1-d*Y)/D
check(t1-t2-X+a*X-(1-a)*(Y-X))
check((-2*h1*t1+2*h2*t2+2*Y*(d*h1*t1+m*h2*t2))/(1-a)+2*X*(1+m*Y)*(1-d*Y)/D)
check(-((D+1)/2-(1+a)*A)-(-(1+a)*(D/2-A)+d*m*X*X/2))
check(((D-1)/D)**2-8*(D-1)/D**2+(D-1)*(9-D)/D**2)
y=sy.symbols('y', positive=True)
yp=sy.sqrt(1-1/y)
h1=1/(2*y*y*yp)
h2=yp/y
H=h1+2*h2
check(sy.diff(h1,y)*yp+H*h1)
check(sy.diff(h2,y)*yp+H*h2-y**(-2))
V=2*u*(y**3-1)/(3*y**2*yp)
check(sy.diff(V,y)*yp+H*V-2*u)
radial=u*(2-1/y-1/y**2+3/y**3)/3
check(sy.diff(V,y)*yp-radial)
assert [sy.simplify(radial.subs({u:sy.Rational(4,5),y:i})-sy.Rational(1,2)) for i in [1,2,10]]==[sy.Rational(3,10),-sy.Rational(1,15),sy.Rational(3,625)]
# Circle core and a shrinking initial round factor of dimension m.
# In the rescaled limit z=1/y and h=z^(m-1).
z,h=sy.symbols('z h',positive=True)
def dz(expr):
    return z*expr.diff(z)+(m-1)*h*expr.diff(h)
def dr(expr):
    return -z*sy.sqrt(1-h)*dz(expr)
x1=(m-1)*h*z/(2*sy.sqrt(1-h))
x2=z*sy.sqrt(1-h)
H=x1+m*x2
check(dr(x1)+H*x1)
check(dr(x2)+H*x2-(m-1)*z**2)
V=2*u*(1-h*z**2)/((m+1)*x2)
g=(2+2*m*h*z**2-(m-1)*h*(1-h*z**2)/(1-h))/(m+1)
check(dr(V)+H*V-2*u)
check(dr(V)-u*g)
pol=-(m-1)**2+2*m*(m+1)*z**2-2*m*(m+3)*h*z**2+(m+1)**2*h**2*z**2
check((m+1)*(1-h)**2*dz(g)/h-pol)
for degree in [0,1,2]:
    check(pol.subs({z:1,h:1})-(2*m*(m+1)*(m-1)**2 if degree==2 else 0))
    pol=dz(pol)
g2=g.subs({m:2,h:z})
check(g2-(2-z-z**2+3*z**3)/3)
zmin=(1+sy.sqrt(10))/9
check(g2.diff(z).subs(z,zmin))
check(1/(2*g2.subs(z,zmin))-729/(914-40*sy.sqrt(10)))
check(g.subs({m:3,h:sy.Rational(1,4),z:sy.Rational(1,2)})-sy.Rational(7,16))
# Overlap expansion in the area radius x, t=x^2, L=sqrt(1-h).
t,U,L=sy.symbols('t U L',positive=True)
eta=sy.Rational(1,2)
sg=eta/(m+1)
K=(U+sg-eta)/m
I,j,l,V=sy.symbols("I j l V")
vec=sy.Matrix([I,j,l,V])
F=sy.Matrix([t*V/l,-(m-1)*j+(eta*t-j**2-t*V*j)/l,
             ((m-1)*(1-l**2)+eta*t-(j+t*V)*l)/l,
             ((m+1)*U+I-t*V**2-j*V)/l-(m+1)*V])
base={I:0,j:0,l:1,V:U,t:0}
A=F.jacobian(vec).subs(base)
assert A.is_lower
assert list(A.diagonal())==[0,1-m,2-2*m,-1-m]
eq=sy.Matrix([U/2,sg,-K/2,-U*(m-1)*K/(2*(m+3))])
for item in (A-2*sy.eye(4))*eq+F.diff(t).subs(base):check(item)
Z0=sy.Matrix([0,(m-1)*(1-L**2)/(2*L),L,U*(1-(1-L**2)*z**2)/L])
q=(m+1)*U+I-t*V**2-(j+m*l)*V
for item in F.subs(dict(zip(vec,Z0))).subs(t,0)-(m-1)*(1-L**2)/(2*L)*Z0.diff(L)+z*Z0.diff(z):check(item)
check(q.subs(dict(zip(vec,Z0))).subs(t,0)-(m+1)*U/2*g.subs(h,1-L**2))
for var,coef in [(q,-2*m*U*K/(m+3)),(V*l,-U*(m+1)*K/(m+3)),(V*j,U*sg)]:
    check((var.diff(t)+(sy.Matrix([var]).jacobian(vec)*eq)[0]).subs(base)-coef)
nu=(eta*K/2-sg*(sg+U))/(m+3)
check(2*eq[3]/U-2*nu/sg-2*eta/(m+3))
check((m+3)*nu+sg*(sg+U)-eta*K/2)
# Cone expansion through order four. When both leading coefficients
# vanish the order-six balance in the inhomogeneous equation is -2*C=8*B2.
A,D,n,B2=sy.symbols('A D n B2')
h5=8*D+4*D**2-8*A/3
check(-6*D+h5/2+2*D*(n-1)+4*A/3-2*D*(n-2+D))
check(h5/2-2*A/3-(4*D+2*D**2-2*A))
check((1-3)*(-4*B2)-4*(2*B2))
# Collapsing sphere at a critical point. Y is the sum of y_i^2(1-y_i)+y_i B_i.
A,k,W,M,N,z,X,Y,t,d=sy.symbols("A k W M N z X Y t d")
F=N-z-2*A-A**2
Adot=z-N-(d-1+M+t)*A+2*A*(1+A)
Ndot=2*Y+2*A*N
zdot=2*A*(d-1+z)
check(Adot-(-F+A*(A-d+1-M-t)))
check((Ndot-zdot-2*(1+A)*Adot)/2-
      (Y+d*A**2+A*(1+A)*(M+t))-(1+2*A)*F)
check((zdot-Ndot).subs(z,N)/2-A*(d-1)+Y)
check((1+N-z)*X**2-k**2+(k+X*(1+A))*(k-X*(1+A))-X**2*F)
# Rank-one extension. Eliminate b from the normalization.
l,a,c=sy.symbols('l a c', positive=True)
b=c-a
x=l*c*c
constraint=l*(a*a+b*b+c*c)-sy.Rational(1,2)
p=sy.Rational(1,6)
X,Y,Z=-p-2*l*c*a,-p-2*l*c*b,p-2*x
check(X+Y+sy.Rational(1,2)-Z)
check((x+p)**2-x*(1-3*x)-4*(x-sy.Rational(1,12))**2)
check((X+p+x)**2-x*(1-3*x)-2*x*constraint)
check(X**2+Y**2+Z**2+(X+Y+Z)/2-4*x*constraint)
check(-1/(4*l)-a*b+c*c-constraint/(2*l))
print("Ricci derivative equations, core series, limiting orbits, intermediate scales, cone coefficients and extension identities passed.")
