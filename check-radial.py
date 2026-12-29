"""Exact algebra checks for ode-rotational.js and ode-surfaces.js.

Run with Python 3 and SymPy. These checks test the printed formulas and
formal coefficients, not global existence, inequalities or remainder bounds.
"""

from sympy import S, cancel, diff, exp, integrate, log, sqrt, symbols, tanh


def zero(*residuals):
    for residual in residuals:
        value = cancel(residual)
        if value != 0:
            raise AssertionError(value)


def order(variable, power, *residuals):
    """Each residual must vanish through power - 1 at zero."""
    for residual in residuals:
        zero(residual.series(variable, 0, power).removeO())


def flow(rates):
    return lambda expr: sum(diff(expr, x) * rate for x, rate in rates.items())


def scalar_check(d, R, F, orbit_trace, lam, ric2):
    zero(d(d(R)) + (orbit_trace - F)*d(R) - 2*lam*R + 2*ric2)


def bryant():
    k, q, h, F, U, V, lam = symbols("k q h F U V lambda")
    m, n = k + 1, k + 2
    radial, tangent = m*U, U + k*V
    R = m*(2*U + k*V)
    ric2 = radial**2 + m*tangent**2
    rm2 = 4*m*U**2 + 2*m*k*V**2
    kernel = n*q + q*(q-1)/2
    zero(1 + m + q - (n + q), m + m*k/2 + kernel - (n+q)*(n+q-1)/2,
         radial + m*tangent - R, 2*(m*U + m*k*V/2) - R,
         rm2 - 4*(m*U**2 + m*k*V**2/2),
         rm2 - 4*ric2/k + 2*R**2/(m*k))  # Weyl tensor of the curved factor.

    d = flow({h: -U-h**2, F: lam-radial, U: F*U-k*h*(U-V), V: 2*h*(U-V)})
    constraint = h*F + tangent - lam
    zero(d(constraint) + h*constraint, d(R) - 2*radial*F,
         d(U-V) + n*h*(U-V) - F*U,
         d(d(U)).subs(V, U-F*U/(k*h)) - U*(d(F)+(3*h+U/h)*F))
    # Restrict the scalar identity to the tangential soliton equation.
    Fc = (lam - tangent)/h
    scalar_check(flow({h: d(h), U: d(U).subs(F, Fc), V: d(V)}),
                 R, Fc, m*h, lam, ric2)

    # t = a^2, y = (a')^2, z = dy/dt, j = d^2y/dt^2.
    t, y, z, j = symbols("t y z j")
    ODE = 2*y*j - z**2 - (lam-k/t)*z + k*y*(1-y)/t**2
    ds_U = d(U).subs(F, Fc).subs({U: -z, V: (1-y)/t})
    zero((h*(2*t*h*j + ds_U)).expand().subs(h**2, y/t) - ODE,
         2*j + (k/t-lam-z)*z/y + k*(1-y)/t**2 - ODE/y)
    dt = flow({t: 1, y: z, z: j})
    w = 1/t + z/y
    zero(2*dt(w) + (k/(t*y)+w-2/t)*w - (k-3)/t**2 - ODE.subs(lam, 0)/y**2)

    # Smooth pole and distance conversion.
    K, s = symbols("kappa s")
    P = -K*(lam-m*K)/(n+2)
    Q = (lam-k*K)*P/(n+4)
    Y = 1 - K*t + P*t**2 + Q*t**3
    u, v = -diff(Y, t), (1-Y)/t
    zero(u - (K-2*P*t-3*Q*t**2), v - (K-P*t-Q*t**2),
         2*u + k*v - (n*K-(n+2)*P*t-(n+4)*Q*t**2),
         ric2.subs({U: K, V: K}) - n*m**2*K**2,
         rm2.subs({U: K, V: K}) - 2*n*m*K**2)
    order(t, 4, (t**2*ODE).subs({y: Y, z: -u, j: -diff(u, t)}))
    T = s**2 - K*s**4/3
    order(s, 6, diff(T, s)**2 - 4*T*Y.subs(t, T))

    # End coordinate x = 1/t. Check each derivative before contracting.
    x, C = symbols("x C")
    A = k**2
    B = (3-k)*A**2/k
    D = (6-k)*A*B/k
    p = 2*k*C*(1-C)
    q2 = 2*(2-k)*C*p
    for L, c, a, b, e, power in [(0, 0, A, B, D, 6), (-S.Half, C, p, q2, 0, 4)]:
        Y = c + a*x + b*x**2 + e*x**3
        u, v = x**2*diff(Y, x), x*(1-Y)
        zero(u - (a*x**2+2*b*x**3+3*e*x**4), v - ((1-c)*x-a*x**2-b*x**3-e*x**4))
        order(x, power, ODE.subs({t: 1/x, y: Y, z: -u, j: x**2*diff(u, x), lam: L}))
        order(x, 3, u + k*v - k*(1-c)*x - (1-k)*a*x**2,
              2*u + k*v - k*(1-c)*x - (2-k)*a*x**2)
    # At the steady end dt/ds = 2k + (B/k)x + O(x^2), x ~ 1/(2ks).
    order(x, 2, (2*k+B*x/k)**2 - 4*(A+B*x+D*x**2))
    zero(B/k/(2*k) - B/(2*A), k*(1-C)/C - k*(1/C-1))


def surfaces():
    b, R, s, p, z, q = symbols("b R s p z q")
    K = R/2
    zero(2*K**2 - R**2/2, 4*K**2 - R**2,
         2*q + q*(q-1)/2 - ((q+2)*(q+1)/2-1))
    d = flow({b: 1+R, R: -b*R/2})
    F = -b/2
    zero(-d(d(b))/b - K, K+d(F)+S.Half, K+F*d(b)/b+S.Half,
         d(R*exp(R+b**2/4)))
    scalar_check(d, R, F, d(b)/b, -S.Half, 2*K**2)

    # Pole, cusp and conical end of the surface expanders.
    r = (p-1)*(1-p*s**2/4+p*(4*p-1)*s**4/96)
    radius = integrate(1+r, s)
    order(s, 5, radius - p*s + p*(p-1)*s**3/12, diff(r, s)+radius*r/2)
    u = b/sqrt(2) - b**2/6 + b**3/(72*sqrt(2))
    order(b, 5, b**2/4 + u + log(1-u))
    r = z-z**2+3*z**3/2
    order(z, 4, r*exp(r)-z)

    # Cigar and locally isometric products. Here z = exp(-2s).
    a = symbols("a")
    d = flow({a: 1-a**2})
    K, F = 2*(1-a**2), -2*a
    zero(-d(d(a))/a-K, K+d(F), K+F*d(a)/a, d(K)+2*a*K)
    scalar_check(d, 2*K, F, d(a)/a, 0, 2*K**2)
    order(s, 5, tanh(s)-s+s**3/3)
    order(s, 6, K.subs(a, tanh(s))-2+2*s**2-4*s**4/3)
    zero(K.subs(a, (1-z)/(1+z)) - 8*z/(1+z)**2)
    order(z, 4, 8*z/(1+z)**2 - 8*z + 16*z**2 - 24*z**3)


def ramos():
    H, F, y, z = symbols("H F y z")
    d = flow({H: H*F-2*H**2+S.Half, F: 2*H*F-2*H**2+S.Half})
    x = 4*H-2*F
    A, B = -d(H)-H**2, -H**2
    R = 4*A+2*B
    ric2, rm2 = 4*A**2+2*(A+B)**2, 4*(2*A**2+B**2)
    zero(2*d(H)-1+x*H, d(x)-1+4*H**2, 2*A+d(F)+S.Half, A+B+H*F+S.Half,
         rm2-4*ric2+R**2, d(R)-4*A*F, d(B)-2*H*(A-B), d(A)-A*F+H*(A-B),
         d(d(A)) - ((F-H)*d(A)+A*d(F)-d(H)*(A-B)+H*d(B)))
    scalar_check(d, R, F, 2*H, -S.Half, ric2)

    # Unstable eigenvector at the cusp, y' = mu*y.
    mu = (sqrt(5)-1)/2
    left = {H: S.Half-y, F: -2*(mu+2)*y}
    order(y, 2, d(H).subs(left)+mu*y, d(F).subs(left)+2*mu*(mu+2)*y,
          A.subs(left)+S.One/4-(1+mu)*y, B.subs(left)+S.One/4-y,
          R.subs(left)+3*S.Half-(6+4*mu)*y)

    # Wide end, z = 1/x. Use the ODE for H' in the curvature formulas.
    zero(d(H-1/x) + x*(H-1/x)/2 - d(x)/x**2)
    P = z+2*z**3+4*z**5
    right = {H: P, F: 2*P-1/(2*z)}
    order(z, 6, -z**2*(1-4*P**2)*diff(P, z) + P/(2*z) - S.Half,
          A.subs(right)+2*z**4, B.subs(right)+z**2+4*z**4,
          R.subs(right)+2*z**2+16*z**4)


if __name__ == "__main__":
    for check in (bryant, surfaces, ramos):
        check()
        print(f"OK  {check.__name__}: ODE, contractions and formal series")
