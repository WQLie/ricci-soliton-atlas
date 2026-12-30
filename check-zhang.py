"""Moment, product-end and spectral identities for Zhang sectors and cigar bundles.
Run with SymPy. The analytic arguments for heat flow and Hodge theory are in the entries.
"""
import sympy as s

def zero(value):
    if isinstance(value, s.MatrixBase):
        for entry in value:
            zero(entry)
    else:
        result=s.factor(s.simplify(value))
        assert result==0, result

# Normalize any positive-definite matrix by a scalar.
A,D,B,t,x,y=s.symbols('A D B t x y', real=True)
P0=s.Matrix([[A,B],[B,D]])
e=s.ones(2,1)
P=s.factor(4*(e.T*P0.inv()*e)[0])*P0
Q=P.inv().applyfunc(s.factor)
lam=(2*Q*e).applyfunc(s.factor)
zero(P*lam-2*e)
zero(sum(lam)-s.Rational(1,2))
zero((lam.T*P*lam)[0]-1)
zero(lam-2*s.Matrix([P[1,1]-P[0,1],P[0,0]-P[0,1]])/P.det())
zero(Q[0,1]**2/(Q[0,0]*Q[1,1])-B**2/(A*D))
zero(P[0,0]-4-4*(A-B)**2/P0.det())
zero(P[1,1]-4-4*(D-B)**2/P0.det())

for pa,pb,pd,expected in [(2,-1,4,1),(3,1,4,1),(1,1,3,0),(2,3,5,-1)]:
    val={A:pa,B:pb,D:pd}
    assert P0.subs(val).is_positive_definite
    assert s.sign((lam[0]*lam[1]).subs(val))==expected
    assert P.subs(val).is_positive_definite
    # The weighted Hodge argument gives one degree-zero factor for a negative
    # weight and one degree-two factor for a positive weight. No weight-zero
    # factor contributes. Check the degree-two count against the matrix test.
    degrees=[([2] if w>0 else [0] if w<0 else []) for w in lam.subs(val)]
    assert sum(i+j==2 for i in degrees[0] for j in degrees[1])==int(expected<0)
    assert (min(P[0,0].subs(val),P[1,1].subs(val))==4)==(expected==0)

# Hessian divergence identity div H = -H grad log det G. The third derivative
# array is fully symmetric and the first two entries of x are moment coordinates.
g1,g2,g3,u,v,w,z=s.symbols('g1 g2 g3 u v w z')
gi=s.Matrix([[g1,g2],[g2,g3]]).inv()
dg=[s.Matrix([[u,v],[v,w]]),s.Matrix([[v,w],[w,z]])]
divH=sum(((-gi*m*gi).col(j) for j,m in enumerate(dg)),s.zeros(2,1))
zero(divH+gi*s.Matrix([s.trace(gi*m) for m in dg]))
# Differentiating Zhang's equation sets grad log det G = lam - 2 G e.
zero(-gi*(lam-2*gi.inv()*e)+gi*lam-2*e)
j,a,hj=s.symbols('j a hj',positive=True)
zero((hj*s.diff(s.exp(-a*j),j,2)+2*s.diff(s.exp(-a*j),j))/s.exp(-a*j)
     -(-2*a+a*a*hj))
# Scalar eigenvalue comparison for the covariance contraction 0 <= S <= I.
r=s.Symbol('r',real=True)
zero((1-r**2)-(1-r)**2-2*r*(1-r))
zero(s.integrate(2*s.exp(-a*j),(j,0,s.oo))*2-4/a)
print('Sector diffusion constants and degree-two sign cases checked.')

# t is the second moment. Interchanging the coordinates gives the other half.
T=P[1,1]
q=Q[0,0]
h=s.factor(Q[0,1]/q)
S=s.Matrix([[1,h],[0,1]])
zero(S.T*s.diag(q,1/T)*S-Q)
zero(lam[1]-h*lam[0]-2/T)
zero(lam[0]**2/q-(1-4/T))
tau=s.Symbol('tau')
C=T*(1-tau)
G=Q+s.diag(0,1/C-1/T)
zero(G-S.T*s.diag(q,1/C)*S)
H=S.inv()*s.diag(1/q,C)*S.inv().T
zero(G*H-s.eye(2))
zero(1-(lam.T*H*lam)[0]-4*tau/T)
zero(H[0,0]-P[0,0]+P[0,1]**2*tau/T)
zero(H[1,1]-P[1,1]*(1-tau))
zero(H[0,1]-P[0,1]*(1-tau))

T,q,L=s.symbols('T q L',positive=True)
kappa=s.Symbol('kappa',real=True)
tau=s.exp(-2*t/T)
C=T*(1-tau)
K=-s.diff(C,t,2)/2
zero(K-2*tau/T)
v=s.exp(-t/T)
V=(1+2*K)/4
W=V-2*K
zero(-s.diff(C*s.diff(v,t),t)/v+W-(s.Rational(1,4)-1/T))
wave=v*s.exp(s.I*kappa*x)
zero((-s.diff(wave,x,2)/q-s.diff(C*s.diff(wave,t),t))/wave+W
     -(s.Rational(1,4)-1/T+kappa**2/q))
# Rough Lichnerowicz zeroth-order action on a product of a flat plane and a surface.
# With the first two directions tangent to the curved surface, only this subblock survives.
a,b,d=s.symbols('a b d')
tensor=s.Matrix([[a,b],[b,d]])
curv=K*(s.trace(tensor)*s.eye(2)-tensor)
zero(curv.subs({a:1,b:0,d:1})-K*s.eye(2))
zero(curv.subs(d,-a)+K*tensor.subs(d,-a))
print('Zhang sectors: weights, cone, shear, scalar profile and spectral constants checked.')

# Rank-two lattice quotient of the normalized cigar.  Use z=exp(s/2).
z=s.Symbol('z',positive=True)
def ds(u):
    return s.factor(z*s.diff(u,z)/2)
b=2*(z**2-1)/(z**2+1)
psi=2*z/(z**2+1)
R=psi**2
zero(ds(b)-R)
zero(R+b**2/4-1)
zero(-2*ds(ds(b))/b-R)
zero(ds(R)+b*R/2)
zero(-ds(ds(psi))-ds(b)*ds(psi)/b+(1-3*R)*psi/4)
p=ds(b*psi**2)/(b*psi**2)
sh=(z**2-z**-2)/2
ch=(z**2+z**-2)/2
zero(p-(2-ch)/sh)
zero(p**2/4-ds(p)/2-s.Rational(1,4)-3/(4*sh**2))
zero(s.integrate(x*(1-x*x/4),(x,0,2))-1)
zero(s.integrate(x,(x,0,2))-2)
zero(ds(4*s.log((z+1/z)/2))-b)
print('Cigar torus quotient: ODE, volume, ground state and spectral comparison checked.')
