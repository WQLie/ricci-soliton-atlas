"""Symbolic checks for warped-sharp.js. These supplement the comparison proofs."""
import sympy as sy

def check(expr):
    assert sy.factor(expr) == 0, sy.factor(expr)

X,Y,T,A,v,p,d,e,k,s,u,b,L,S,w,R,r=sy.symbols("X Y T A v p d e k s u b L S w R r")
half=sy.Rational(1,2)
# One remaining factor stands for the generic summand. Keep a further
# noncollapsing factor when checking the coupled sums.
Z,J,h=sy.symbols("Z J h")
L=d*X+e*Y+h*Z
S=d*X**2+e*Y**2+h*Z**2
xi=L+v
dX=T+half-xi*X
dY=A+half-xi*Y
dZ=J+half-xi*Z
U=-dX-X**2
V=-dY-Y**2
W=-dZ-Z**2
w=p-half
rho=v*X-half
dp=(S+half)*v-xi*p
rhs={X:dX,Y:dY,Z:dZ,T:-2*X*T,A:-2*Y*A,J:-2*Z*J,v:p,p:dp,R:-2*v*w}
def deriv(f):
    return sum(sy.diff(f,j)*q for j,q in rhs.items())

check(dp+xi*w-(v*S-half*L))
check(deriv(R-r-2*w)-2*(L*w-v*S+half*L))
check((R-r-2*w+(d+1)*u-half+w).subs(R,r+p+v*L-(d+1)*u)-v*L)
check(deriv(rho)-X*(w-rho)+v*U)
P=L-p/v
check(deriv(rho)+(P+v)*rho-v*T+half*P)
check(deriv(P)+(xi+L+p/v)*P-(d*T+e*A+h*J+(d+e+h-1)*half+L**2-S))
print('Scalar, Ricci and circle comparison identities checked.')

# Recover the coefficient in w near the smooth limiting orbit.
cubic=-2*d*k*u/(3*(d+3))
vv=u*s+cubic*s**3
jet=sy.diff(vv,s,2)+(d/s+(half+2*d*k/3)*s)*sy.diff(vv,s)-(d/s**2+half-2*d*k/3)*vv
check(sy.expand(jet).coeff(s,1))
check(sy.diff(vv,s)-u+2*d*k*u*s*s/(d+3))
F=T-(d-1)*X**2-e*Y**2-h*Z**2
check(deriv(F)+2*X*F-2*(d-1)*X*U-2*e*Y*(V-(X-Y)*Y)-2*h*Z*(W-(X-Z)*Z))
check(deriv(U).subs(p,d*U+e*V+h*W+half)+(xi-X)*U-X*F)
check(rho-U-F+e*Y*(X-Y)+h*Z*(X-Z))
print('Collapsing and spectator blocks, threshold coefficient checked.')

# Steady cover with two moving factors. The radial trace is p.
L=d*X+e*Y
xi=L+v
dX=T-xi*X
dY=A-xi*Y
p0=-d*(dX+X**2)-e*(dY+Y**2)
C=p0+v*xi
q=v*X
dq=p0*X+v*dX
B=e*(A-(e-1)*Y**2)
dB=e*(-2*Y*A-2*(e-1)*Y*dY)
check(dB+2*e*Y*B-2*e*(e-1)*Y**2*(xi-e*Y))
check(v*dq-v**2*T+(C-2*p0)*q)
check(d*v*dq-d*q*(C-(d+1)*q)-v**2*(C-2*p0-2*d*q-v**2-B))
threshold=((d+1)*u-2*p)/((d+1)*u-p-e*u)
check(threshold.subs(p,0)-(d+1)/(d+1-e))
check(threshold.subs(p,u)-(d-1)/(d-e))
print('Steady small-factor sufficient bounds checked.')

# Verify the ordered-slope argument for the quaternionic, octonionic and
# twistor orbit formulas. Set c=1 by homogeneity and a^2=y z, b^2=z.
m,y,z=sy.symbols('m y z')
ra=2*y/z+4*m*y*z
rb=4/z-2*y/z+4*m*z
rc=4*m+8-(2*y+4)*z
check(ra-rb-4*(y-1)*z*(z**-2+m))
check(rb-rc-(z-1)*((4*m+4+2*y)*z-4+2*y)/z)
check((rb-rc).subs(y,0)-(z-1)*((4*m+4)*z-4)/z)
check(6/z+8*z-28+14*z-(z-1)*(22*z-6)/z)
print('Ordered homogeneous orbit ratios checked.')

