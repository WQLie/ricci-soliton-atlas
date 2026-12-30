"""Symbolic checks for ode-warped.js and warped-refinement.js.

Run with Python 3 and SymPy. These tests check identities and formal
coefficients, not comparison arguments, convergence, or numerical extrema.
"""
import sympy as sy


def check(expr):
    if sy.cancel(expr) != 0:
        raise ArithmeticError(sy.factor(expr))


# h,g are two logarithmic derivatives, t,z the corresponding Einstein terms.
# H = sum d_i h_i, S = sum d_i h_i^2, T = sum d_i t_i, M = sum d_i h_i t_i.
n, lam, h, g, t, z, theta, H, S, T, M, v, J = sy.symbols(
    "n lambda h g t z theta H S T M v J"
)
half = sy.Rational(1, 2)
xi = H + v
dH = T - (n - 1)*lam - xi*H
dv = -lam - S - dH
flow = {
    h: t - lam - xi*h, g: z - lam - xi*g, t: -2*h*t, z: -2*g*z,
    theta: -2*h*theta,  # theta denotes the rescaled intrinsic eigenvalue
    H: dH, S: 2*M - 2*lam*H - 2*xi*S, T: -2*M, v: dv, J: H*J,
}


def deriv(expr):
    return sum(expr.diff(x)*dx for x, dx in flow.items())


U, Uj = -deriv(h) - h**2, -deriv(g) - g**2
V, Wij = theta - h**2, -h*g
rs, ri = lam + dv, lam + v*h
R = rs + (n - 1)*lam + v*H
ric2 = rs**2 + (n-1)*lam**2 + 2*lam*v*H + S*v**2
check(deriv(xi) + lam + S)
check(deriv(U) + (xi-h)*U - h*(t+h**2-S))
check(deriv(V) - 2*h*(U-V))
check(deriv(Wij) - (g*U+h*Uj-(h+g)*Wij))
check(rs + dH + S)
check(deriv(ri) - (rs-lam)*h + v*(U+h**2))
check(deriv(rs) + xi*rs - lam*H - v*S)
check(U - (lam-t+(xi-h)*h))
check(deriv(R) + 2*v*rs)
check(R - (2*rs+T+S-H**2))
check(deriv(dv) + xi*dv - (S-lam)*v)
check(deriv(-2*v*rs) - xi*2*v*rs - 2*lam*R + 2*ric2)
print("Orbit, curvature, potential and scalar equations checked.")

# Ricci estimates, with the singular integrating factor at the bolt.
x = dv/v
P0 = H - x
check(deriv(P0) + (xi+H+x)*P0 - (T-(n-2)*lam+H**2-S))
check(deriv(ri) + (xi-x)*ri - (v*t + lam*P0))
d, s, u, r = sy.symbols("d s u r")
pole = (xi+H+sy.Symbol("X")).subs({H:d/s, v:u*s, sy.Symbol("X"):1/s})
check(sy.limit(s*pole, s, 0) - (2*d+1))
r0 = n*lam + (d+1)*u
check(r0.subs(lam, -half) - ((d+1)*u - n/2))
check((-2*u*(lam+u)).subs(lam,0) + 2*u**2)
check((-2*u*(lam+u)).subs(lam,-half) + 2*u*(u-half))
# For a decreasing radius a, w = -a', w' = a U.
a, mu, w = sy.symbols("a mu w")
check((a*U).subs({h:-w/a,t:mu/a**2,lam:-half})
      - ((-mu-a**2/2-w**2)/a-xi*w))
print("Individual Ricci and negative Einstein factor identities checked.")

# Divergence inequality and the zero cone coefficient barrier.
JP = J*(-2*v*rs + v*R)
check((deriv(JP) - J*((R+n/2-1)*R-2*ric2)).subs(lam,-half))
check((r+n/2-1)*r - 2*r**2/n - (n-2)*r*(r+n/2)/n)
k, kp, q, qp, b, L, C, Q = sy.symbols("k kp q qp b L C Q")
Y, W = J*q, J*(qp+v*q)
Z = W+k*Y
dZ = J*((n/2-1-q)*q+2*ric2) + kp*Y + k*J*(qp+H*q)
check(dZ-k*Z - (n/2-1-q+kp-k*(v-H)-k**2)*Y - 2*J*ric2)
k_tail = (n-2)/s-L/s**2
bracket = n/2-1-Q/s**2+k_tail.diff(s)-k_tail*(s/2+b-C/s)-k_tail**2
check(sy.limit(s*bracket,s,sy.oo) - (L/2-(n-2)*b))
print("Scalar divergence and critical barrier coefficients checked.")

# Formal radial expansions for expanding conical trajectories.
# y=1/s and b is the additive offset of a_i/c_i at infinity.
y, D, xi0, A = sy.symbols("y D xi0 A")
profile = 1/y+b-D*y
h_end = sy.series(-y**2*profile.diff(y)/profile,y,0,4).removeO()
check(h_end-y+b*y**2-(b**2+2*D)*y**3)
eq_end = -y**2*h_end.diff(y) + (1/(2*y)+xi0)*h_end
check(sy.expand(eq_end).coeff(y,1) - (xi0-b/2))
check(sy.series((D+n-2)/profile.subs(b,0)**2,y,0,5).removeO()
      - (D+n-2)*(y**2+2*D*y**4))
# Recenter by 2 xi0. Here A=sum d_i D_i and Q=sum d_i D_i^2.
H_end = (n-1)*y+2*A*y**3
S_end = (n-1)*y**2+4*A*y**4
T_end = (A+(n-1)*(n-2))*y**2+2*(Q+(n-2)*A)*y**4
R_end = 4*A*y**4+T_end+S_end-H_end**2
check(sy.expand(R_end).coeff(y,2)-A)
check(sy.expand(R_end).coeff(y,4)-2*Q-(8-2*n)*A)
print("Recentered cone expansion through inverse fourth order checked.")

# Invariant interval for U, V, W, including a one-dimensional factor.
a,b,m,x=sy.symbols('a b m x')
H3=a*h+b*g+m*x
S3=a*h*h+b*g*g+m*x*x
projection=(a-1)*h*(t/(a-1)-h*h-U)+b*g*(Wij-U)+m*x*(-h*x-U)-v*U
rhs=h*(t+h*h-S3)-(H3+v-h)*U
check(projection-rhs)
check((b*g*(Wij-U)+m*x*(-h*x-U)-v*U).subs(t,0)-rhs.subs({a:1,t:0}))
print("Invariant interval identities checked.")


# Dissipation of Q=|Rm|^2/4. Work pairwise so internal eigenvalues
# (including multiplicities) do not need to coincide.
a_i, a_j, u_i, u_j, v_i, w_ij = sy.symbols("a_i a_j U_i U_j V_i W_ij")
# For each internal eigenvalue the radial coefficient is 2*h
# since d_i(d_i-1)/binom(d_i,2) = 2. There is no such term if d_i=1.
check(2*h*u_i*(v_i-u_i) + 2*h*v_i*(u_i-v_i) + 2*h*(u_i-v_i)**2)
check(a_i*a_j*(g*u_i*(w_ij-u_i) + h*u_j*(w_ij-u_j)
               + w_ij*(g*(u_i-w_ij)+h*(u_j-w_ij))
               + g*(u_i-w_ij)**2+h*(u_j-w_ij)**2))
kappa, sigma = sy.symbols("kappa sigma")
# Radial, collapsing internal, spectator radial, and mixed contributions.
norm_tip = 4*(d*kappa**2+d*(d-1)*kappa**2/2+a_j*sigma**2+d*a_j*sigma**2)
check(norm_tip-2*d*(d+1)*kappa**2-4*(d+1)*a_j*sigma**2)
check(norm_tip.subs({d:2,a_j:1,kappa:(u-sy.Rational(1,3))/2,sigma:sy.Rational(1,6)})
      -3*(u-sy.Rational(1,3))**2-sy.Rational(1,3))
check(norm_tip.subs({d:1,a_j:2})-4*kappa**2-16*sigma**2)
print("Curvature norm dissipation pairings and singular orbit multiplicities checked.")

# A steady Ricci barrier obtained by omitting one factor i of dimension e.
e = sy.Symbol("e")
other_H, other_S, other_T = H-e*h, S-e*h*h, T-e*t
Bi = other_T - other_H**2 + other_S
check((deriv(Bi)+2*other_H*Bi
       -2*(xi-other_H)*(other_H**2-other_S)).subs(lam,0))
q_i = v*h
w0 = dv.subs(lam,0)
energy = w0+v*H+v**2
check(deriv(energy).subs(lam,0))
check((e*v*deriv(q_i)).subs(lam,0)
      -e*q_i*(energy-(e+1)*q_i)
      -v**2*(energy-2*w0-2*e*q_i-v**2-Bi))
# At the bolt B_total=(d-1)u. Removing a surviving block uses
# T_i(0)=(d+1)*sigma and H*H_i -> d*sigma.
check((d-1)*u-e*(d+1)*sigma+2*d*e*sigma-(d-1)*(u+e*sigma))
check(C-2*w-2*e*C/(e+1)-v**2- b
      -((1-e)*C/(1+e)-2*w-v**2-b))
# Radial Ricci is driven by the tangential Ricci eigenvalues.
check(deriv(rs)+xi*rs-(lam*H+v*S))
check(deriv(ri)-h*(rs-ri)+v*U)
print("Steady Ricci barrier, initial values and radial comparison identities checked.")

