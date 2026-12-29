"""Check the Calabi profile calculations in ode-kahler.js.

Run with Python 3, SymPy and mpmath. No network access or input files.
The polynomial and tensor tests are exact. Numerical checks of particular
solutions supplement the analytic inequalities and do not prove them.
"""

from itertools import combinations

import sympy as s
from mpmath import mp

mp.dps = 70
if not __debug__:
    raise RuntimeError("Run without -O to enable assertions.")


def zero(*values):
    for value in values:
        residual = s.cancel(s.expand(value))
        assert residual == 0, residual


def close(actual, target, tol="1e-55"):
    assert abs(actual - target) <= mp.mpf(tol) * (1 + abs(target)), (actual, target)


x, m, alpha, lam, Y = s.symbols("x m alpha lambda Y")
A, B, C, u, v, h = s.symbols("A B C u v h")
ell = m - 1
K = A*u**2 + 3*B*u*v + B*(1-u**2-h**2)/2 + C*(h**2+3*v**2)/4


def common():
    # Use the ODE and its first derivative to contract the tensor.
    dy = m - 2*lam*x + (alpha-ell/x)*Y
    ddy = dy.diff(x) + dy.diff(Y)*dy
    a, b, c = -ddy/2, (Y-x*dy)/(2*x**2), (x-Y)/x**2
    zero(a+ell*b-lam+alpha*dy/2, b+m*c/2-lam+alpha*Y/(2*x),
         m*ell+2*ell+ell**2-1+2-m*(2*m-1),
         2*(2*ell*B+(ell**2-1)*C/2+A+m*C/2) - (2*A+4*ell*B+m*ell*C))
    # The real-plane lower bound for B < 0 and upper bound at a Cao tip.
    zero(K-B/2-(C/4-B/2)*(h**2-v**2)
         - ((A-B/2)*u**2+3*B*u*v+(C-B/2)*v**2),
         (A-B/2)*(C-B/2)-9*B**2/4 - (A*C-B**2-B*(A+C+2*B)/2),
         K.subs({A:C, B:C/2})-C*(1+3*(u+v)**2)/4)


def tensor(d):
    # Assemble the real operator on e_i wedge e_j, including the J action.
    n = 2*d
    pairs = list(combinations(range(n), 2))
    radial = s.Matrix([int(i == 0 and j == 1) for i, j in pairs])
    horiz = s.Matrix([int(i >= 2 and i % 2 == 0 and j == i+1) for i, j in pairs])
    op = A*radial*radial.T + B*(radial*horiz.T+horiz*radial.T) + C*horiz*horiz.T/2
    for col, (i,j) in enumerate(pairs):
        if j < 2:
            continue
        a,b = i ^ 1, j ^ 1
        coeff = C/4 if i >= 2 else B/2
        op[col,col] += coeff
        op[pairs.index(tuple(sorted((a,b)))),col] += coeff*(-1)**(i+j+int(a>b))
    assert op == op.T
    for i,j,k,l in combinations(range(n),4):
        zero(op[pairs.index((i,j)), pairs.index((k,l))]
             - op[pairs.index((i,k)), pairs.index((j,l))]
             + op[pairs.index((i,l)), pairs.index((j,k))])
    zero(sum(val**2 for val in op) - A**2 - 4*(d-1)*B**2 - d*(d-1)*C**2/2)
    z = s.Symbol("z")
    zero(op.charpoly(z).as_expr() - z**(d*(d-1))*(z-B)**(2*d-2)
         *(z-C/2)**((d-1)**2-1)*((z-A)*(z-d*C/2)-(d-1)*B**2))
    X, Z = s.symbols("X:"+str(n)), s.symbols("Z:"+str(n))
    W = s.Matrix([X[i]*Z[j]-Z[i]*X[j] for i,j in pairs])
    H2 = sum(w*w for w,(i,j) in zip(W,pairs) if i >= 2)
    predicted = K.subs(h**2,H2).subs({u:W[0],v:W.dot(horiz)})
    zero(W.dot(op*W)-predicted-B*(W.dot(W)-1)/2)


def fik(d):
    # Exact coefficient and moment checks in 1/x = q.
    q,p,t = s.symbols("q p t")
    delta = 1-p
    S = sum(s.ff(d,j)*(p*q)**j for j in range(d+1))
    y = (1-delta*S)/q
    dx = lambda f: -q**2*f.diff(q)
    a,b,c = -dx(dx(y))/2, -dx(q*y)/2, q*delta*S
    zero(dx(y)+((d-1)*q-1/p)*y-d+1/q)
    for j in range(d+1):
        val = delta*s.ff(d,j)*p**j
        entries = (a,b,a+(d-1)*b,b+d*c/2,2*a+4*(d-1)*b+d*(d-1)*c)
        mult = (j*(j-1),-j,j*(j-d),d-j,2*(d-j)*(d-1-j))
        for entry, coef in zip(entries,mult):
            zero(2*s.expand(entry).coeff(q,j+1)-coef*val)
    t0 = p*q*t
    def moment(poly,shift):
        return sum(coef*s.factorial(j+shift) for (j,),coef in s.Poly(poly,t).terms())
    for expr, prod in zip((a,b,d*c/2), ((d-1)*t0**2,-t0*(1+t0),(1+t0)**2)):
        kernel = d*delta*(1+t0)**(d-2)*prod/2
        zero(expr-q*moment(kernel,0), expr.diff(q)-moment(kernel,1))
    det = a*d*c/2-(d-1)*b**2
    zero(s.expand(det).coeff(q,4)-d**2*(d-1)*delta**2*p**2/4)
    if d == 2:
        root = 1/s.sqrt(2)
        zero(y.subs(p,root)-(1/q-1)*(1+(s.sqrt(2)-1)*q)/s.sqrt(2))
    for k in range(1,d):
        bolt = d-k
        def equation(P):
            return (1-P)*sum(mp.factorial(d)/mp.factorial(d-j)*(P/bolt)**j
                             for j in range(d+1))-1
        P = mp.findroot(equation,(mp.mpf(k)/d,mp.mpf(1)),solver="bisect",
                        maxsteps=250,tol=mp.mpf("1e-64"))
        assert mp.mpf(k)/d < P < 1
        ev = s.lambdify((p,q),(y,dx(y),a,b,c),"mpmath")
        vals = ev(P,mp.mpf(1)/bolt)
        for z,w in zip(vals,(0,k,(1+mp.mpf(d-1)*k/bolt-k/P)/2,
                             -mp.mpf(k)/(2*bolt),mp.mpf(1)/bolt)):
            close(z,w)
        if d == 2:
            close(P,mp.sqrt(mp.mpf("0.5")))


def cao(d):
    # Exact finite Laplace integrals with E tracking exp(-T), T=Lx.
    T,E,t = s.symbols("T E t")
    def moment(poly):
        return sum(coef*s.factorial(j)/T**(j+1)*
                   (1-E*sum(T**i/s.factorial(i) for i in range(j+1)))
                   for (j,),coef in s.Poly(poly,t).terms())
    dt = lambda f: f.diff(T)-E*f.diff(E)
    F = moment(d*(1-t)**(d-1))
    a,b,c = -dt(dt(T*F))/2,-dt(F)/2,(1-F)/T  # Divide curvatures by D.
    zero(T*dt(F)+(d+T)*F-d)
    for val,prod,tip,slope,end,power in zip(
        (a,b,d*c/2),((d-1)*t**2,t*(1-t),(1-t)**2),
        (2,1,d),(3,2,1),(2*d*(d-1),d,d), (3,2,1)):
        kernel = d*(1-t)**(d-2)*prod/2
        zero(val-moment(kernel),
             2*(d+1)*s.integrate(kernel,(t,0,1))-tip,
             2*(d+1)*(d+2)*s.integrate(t*kernel,(t,0,1))-tip*slope,
             2*s.expand(val.subs(E,0)).coeff(T,-power)-end)
    det = a*d*c/2-(d-1)*b**2
    zero(4*s.expand(det.subs(E,0)).coeff(T,-4)-d**2*(d-1))


def koiso():
    z,w,r,c = s.symbols("z w r c")
    # x B'=A-2B, x C'=2B-C, A=C+cxB. Here r-1/r=z=cx.
    da = r**2/(1+r**2)
    W = r-1+(r+1)*r/(1+r**2)
    derivative = (2*w-1)+r*(1+(z-2)*w)+z*da*w
    zero(derivative.subs(z,r-1/r)-(r-1)*(1+w*W),
         ((C+r*B-C-z*B)*r*B-B**2).subs(z,r-1/r),
         W.diff(r)-(r**4+r**2+2*r+2)/(1+r**2)**2,
         1+(z-2)*w-w*(2*w-1)-(1+(z-1)*w-2*w**2))
    assert W.subs(r,-1) == -2 and W.subs(r,s.Rational(5,3)) < 2
    y = x/c + 2*(1-c)/c**2 + (2*(1-c)-(2-c**2)*s.exp(c*(x-1)))/(c**3*x)
    a,b,g = -y.diff(x,2)/2,-(y/x).diff(x)/2,(x-y)/x**2
    zero(y.diff(x)+(1/x-c)*y-2+x,y.subs(x,1),
         3*c**3*y.subs(x,3) + (2-c**2)*s.exp(2*c)-3*c**2-4*c-2,
         a-g-c*x*b,x*b.diff(x)-a+2*b,x*g.diff(x)-2*b+g,
         (g+b).diff(x)-c*b,(2*a+4*b+2*g).diff(x)-2*c*(a+b))
    # Sign bracket using the Taylor sum and geometric tail of exp(2c).
    for val,sign in ((s.Rational(52,100),1),(s.Rational(53,100),-1)):
        partial = sum((2*val)**j/s.factorial(j) for j in range(21))
        tail = (2*val)**21/s.factorial(21)/(1-2*val/22)
        for e in (partial,partial+tail):
            assert sign*((2-val**2)*e-3*val**2-4*val-2) > 0
    C0 = mp.findroot(lambda t:(2-t*t)*mp.exp(2*t)-3*t*t-4*t-2,mp.mpf(".53"))
    ev = s.lambdify((x,c),(a,b,g),"mpmath")
    star = mp.findroot(lambda X:ev(X,C0)[1],mp.mpf("1.73"))
    cs = ev(star,C0)[2]
    close(star,mp.mpf("1.7282957107"),"1e-10")
    close(cs,mp.mpf("0.4341263725"),"1e-10")
    close(ev(star,C0)[1],0)
    close(ev(star,C0)[0],cs)
    # Test the branch ordering at both ends and the changes of sign.
    small,large = [],[]
    for X in (mp.mpf(1),mp.mpf(3)):
        aa,bb,cc = ev(X,C0)
        close(bb,(X-2)/(2*X))
        close(cc,1/X)
        close(aa,1/X+C0*(X-2)/2)
        close(aa+bb,(1+C0*(X-2))/2)
        close(bb+cc,mp.mpf("0.5"))
        gap = mp.sqrt((aa-cc)**2+4*bb**2)
        small.append((aa+cc-gap)/2)
        large.append((aa+cc+gap)/2)
    assert 0 < small[1] < small[0] < cs < large[1] < large[0]
    assert ev(mp.mpf(2),C0)[1] > 0
    previous = None
    for i in range(201):
        X = 1+mp.mpf(i)/100
        aa,bb,cc = ev(X,C0)
        zz = C0*X
        plus,minus = [cc+bb*(zz+sig*mp.sqrt(4+zz**2))/2 for sig in (1,-1)]
        assert aa*cc>bb**2 and min(plus,minus)>0
        if previous:
            assert plus>previous[0] and minus<previous[1] and bb>previous[2]
        previous = plus,minus,bb
    print("Koiso-Cao: c =",mp.nstr(C0,17),"x* =",mp.nstr(star,17),"C* =",mp.nstr(cs,17))


if __name__ == "__main__":
    common()
    for d in (2,3,4):
        tensor(d)
    for d in (2,3,4,7):
        fik(d)
        cao(d)
    koiso()
    print("Calabi profile checks passed.")
