"""Check exact comparison identities for the multiply warped profiles.
Run with python check-warped-envelope.py (SymPy). The first-contact and
endpoint arguments, including the hypotheses, are in the two ODE entries.
"""
import sympy as sy
def check(expr):
    assert sy.factor(expr) == 0, sy.factor(expr)

# Derive the scaled equations directly from the original ODE. Sample
# lengths test indexing. The sums in the proof have no length restriction.
v, vp, eta, B = sy.symbols('v vp eta B', positive=True)
for n in [2, 3]:
    H = sy.symbols('H:'+str(n))
    T = sy.symbols('T:'+str(n))
    d = sy.symbols('d:'+str(n))
    xi = v + sum(di*Hi for di, Hi in zip(d,H))
    rhs = {v:vp, vp:(eta+sum(di*Hi**2 for di,Hi in zip(d,H)))*v-xi*vp}
    for Hi,Ti in zip(H,T):
        rhs[Hi]=Ti+eta-xi*Hi
        rhs[Ti]=-2*Hi*Ti
    def dot(expr):
        return sum(sy.diff(expr,x)*y for x,y in rhs.items())*v/B
    q=vp/B
    h=v**2/(2*B)
    p=[v*Hi/B for Hi in H]
    M=sum(di*pi for di,pi in zip(d,p))
    C=M+q+2*h
    # xi = v+sum d_i H_i must ALSO solve the radial equation.
    radial=eta-sum(di*(Hi**2+rhs[Hi]) for di,Hi in zip(d,H))
    check((dot(C)-4*eta*h/B).subs(vp,radial))
    check(dot(h)-2*q*h)
    wsum=0
    for pi,Ti,di in zip(p,T,d):
        Li=2*h*(Ti+eta)/(B*pi)
        zi=(C-Li)/2
        bi=pi-zi
        wsum+=di*pi*bi
        check(dot(pi)-2*pi*(q-zi))
        check((dot(zi)-Li*bi).subs(vp,radial))
        check((dot(bi)-((4*pi-C)*bi-2*bi**2+2*pi*(q-pi))).subs(vp,radial))
    check((dot(q)-2*wsum).subs(vp,radial))
    check(dot(1-q)-sum(di*pi*(1-pi) for di,pi in zip(d,p))-2*h*(1-eta/B)+(M+2*h)*(1-q))

A, E, m, h, w, t, F, D, Y, g, P, S = sy.symbols('A E m h w t F D Y g P S')
p=1-E
q=1-A
C=2*p+q+m+2*h
b=A-F
K=1+2*E
da=2*p*E+w-(2*p+m+2*h)*A
db=(4*p-C)*b-2*b**2+2*p*(E-A)
check((2*(S-(C-q)*A)/3-db).subs(F,A/3)-
      (2*(S-3*p*E)/3+2*A*(E+A/3)/3))
de=2*p*(F-E)
df=da-db
check(df-(w+(2*E-q)*A-(C-4*p+4*A)*F+2*F**2))
# Differentiate sum_* p_j E_j by splitting (1-2p_j)=-1+2E_j.
delta=w-t
dw=-4*A*h+2*(1+q)*delta+4*p*(E-F)-da+4*D-4*A*t
dg=df+2*q*h*E+h*de
check(dg.subs(F,-h*E).subs(w,Y+A+h*E)-
      (Y+A**2+(h+2)*A*E+4*h*(h+1)*E**2+h*m*E))
face=(A-w-h*E)/2
dy=(dw+2*df-da+2*q*h*E+h*de).subs(F,face)
U=A-w-h*E
check(dy-((1+m)*(A+w+h*E)-h*K*U+w**2-3*A*w+E*h*w+2*h*E**2+4*D+2*(2+A)*delta))
balance=(2*h+m)*A-(1+2*p)*w-2*p*(1+h)*E-2*P
check((da+4*p*b+2*P).subs(F,face)+balance)
Y0=A+m*A/2+(m-3*A-sy.Rational(1,2))*t+t**2
# Substitute the balance and keep the exact discarded remainders.
lift=dy+K*balance/2
bracket=E*((1+2*h-A)*m+(h-2+2*E)*t)
check(lift-(Y0+bracket+K*(m*A+h*t-P)+
    E*(1+h)*(K*(h-p)-m)+4*D+
    delta*(w+t+1+m-3*A+E*h-K*(1+2*p)/2+K*h+2*(2+A))))
check(K*(h-p)-m-(K*h-1-m-E*(1-2*E)))
check(Y0-(A-(2*A+sy.Rational(1,2))*t+3*t*t)-(m-2*t)*(A/2+t))
check(bracket-E*t*(3*h+2*E-1-A)-E*(1+2*h-A)*(m-t))
check((K*(m*A+h*t-m+t)/2-K*A*t-(m-g-2*E)*t/2)-
      (K*(1-A)*(2*t-m)+(K*h-1-m+g)*t)/2)
check(Y0.subs(m,t)+E*t*(3*h+2*E-1-A)+K*A*t+(t-2*E)*t/2-
      (A-(3*A+1)*t/2+5*t*t/2+E*t*(3*h+2*E-2+A)))
x=sy.symbols('x')
check(1-5*x/2+3*x*x-3*(x-sy.Rational(5,12))**2-sy.Rational(23,48))
check(1-2*x+5*x*x/2-5*(x-sy.Rational(2,5))**2/2-sy.Rational(3,5))
assert sy.Rational(23,48)>max(sy.Rational(3,8),sy.Rational(3,484)+sy.Rational(15,176)+sy.Rational(1,4))
print("Scaled ODE, both contact faces, remainder identities and rational margins passed.")
