"""Algebraic checks for ode-global.js. Differential inequalities require the text proofs."""
import sympy as sy
S=sy.symbols
def check(expr):
    assert sy.factor(expr)==0, sy.factor(expr)

u,x,y,t,B,v,p,k,d,h,C,T,H,Q,N,m,L,eta,r= S("u X Y t B v p k d h C T H Q N m L eta r")
xi=x+2*y+v
rx=2*t**2
ry=4*B-2*t**2
rhs={x:rx-xi*x,y:ry-xi*y,t:t*(x-2*y),B:-2*y*B,v:p,p:(x**2+2*y**2)*v-xi*p}
def dt(z):
    return sum(sy.diff(z,i)*w for i,w in rhs.items())
V=t**2-x*y
D=t*(x-y)
A=v*x-2*V
W=4*B-3*t**2-y**2
U=-dt(y)-y**2
check(A+dt(x)+x*x)
check(dt(D)+(4*y+v)*D-4*t*(t**2-B))
check(dt(x*y)-2*t**2*y-ry*x+2*xi*x*y)
check(dt(U).subs(p,A+2*U)+(xi-y)*U-y*(4*B-6*t**2-x**2-y**2)-4*t**2*x)
check(dt(W)-(-2*y*W-6*t**2*(x-y)+2*y*U))
check(dt(W).subs(B,(3*t*t+y*y)/4)-2*(v*y**2+x*(y*y-3*t*t)+2*y*t*t))
check(dt(p-v*x)+(xi+x)*(p-v*x)-2*v*(y**2-t**2))
check(dt(U).subs(p,A+2*U).subs(B,(x*y+y*y+v*y+2*t*t+2)/4)-
      (x*(2-x*y+4*t*t)+2*v+y*(4-4*t*t+x*y+v*y)))
Z=(y-t)/B
E=4-t/B*(xi+x)
constraint=A+2*U-p
check(dt(Z)-(-v-x+2*t)*Z-E)
check(dt(E)-2*t*(y+t)*Z-t/B*constraint)
tip=sy.diag(sy.Matrix([[4+u,2*k],[2*k,4]]),*[sy.Matrix([[-2,k],[k,-2]])]*2)
z=sy.Symbol("z")
check(tip.charpoly(z).as_expr()-((z-4-u)*(z-4)-4*k*k)*((z+2)**2-k*k)**2)
check(sy.trace(tip*tip)-((4+u)**2+32+12*k*k))
check(2*sy.trace(tip)-2*u)
print('Degree-one and higher-degree identities, core spectrum and coupling checks passed.')

q,rest,Rc,Rb,w= S("q rest Rc Rb w")
# v is the potential speed, p its derivative, q the collapsing orbit Ricci eigenvalue.
check(v*((x*x+2*y*y)*v-xi*p) - (v*x*(v*x-p)+2*v*y*(v*y-p)-p*v*v))
C0=p+d*q+k*v*y+v**2
Tv=(C0-p)**2-d*q*q-k*v*v*y*y-C0*v*v
check(Tv-k*v*v*Rc-d*(C0-2*p)*q-
      (d*q*(C0-(d+1)*q)+v*v*(k*((k-1)*y*y-Rc)+2*k*v*y+v*v-C0)))
b0=rest+v**2
check(((C-p)**2-q*q-w-C*v*v).subs({p:2*u-q-b0,C:2*u})-
      (2*q*rest+b0*b0-w+2*(q-u)*v*v))
# The parameters k=4m span all m>=1. Nonnegative polynomial coefficients
# after k=4+j certify the inequalities without a finite parameter cutoff.
j=sy.Symbol("j")
for d0,k0,e,mu,h0 in [(3,4+j,2,12+j,6),(2,4+j,4,12+j,4),(7,8,6,28,14)]:
    for test in [2*d0*mu-h0*(k0+d0-1),
                 (mu-h0)*k0*k0*(d0-1)-2*(k0-1)*(e+k0)]:
        assert min(sy.Poly(test,j).all_coeffs())>=0
print('Circle, two-radius and dimension comparisons passed.')

# Scalar drift and the finite-radius tail enclosure for lambda=-1/2.
S2,Y,M= S("S2 Y M")
Q=p+v*H-N/2
rp=p-sy.Rational(1,2)
norm=rp**2+v**2*S2-v*H+(N-1)/4
pp=(S2+sy.Rational(1,2))*v-(H+v)*p
Qp=-2*v*rp
check(pp+p*H+v*(sy.Rational(1,2)-S2-p)-Qp)
check(-2*p*rp-2*v*pp+(H+v)*Qp+Q+2*norm)
check(Qp+2*v*p-v)
check(Q*(p+v*H-1)-2*Q**2/N-(N-2)*Q*(Q+N/2)/N)
Hi=(Y+1)/L
check(Hi+L*(r/L**2+sy.Rational(1,2)-(L/2+eta)*Hi)
      +(L/2+eta-1/L)*Y+eta-(1+r)/L)
a=(N-2)/L-M/L**2
check(sy.limit(L*(N/2-1+sy.diff(a,L)-a*(L/2+eta)-a**2),L,sy.oo)
      -(M/2-(N-2)*eta))
print('Expanding scalar, critical link and tail identities passed.')

