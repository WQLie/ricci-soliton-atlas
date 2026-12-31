"""Independent exact checks on the flag bundle moment and the four-dimensional extension.

Run with Python 3. The parameter notes contain the argument for general r,d.
These finite checks exercise the densities, including the exceptional OG(2,N) case.
"""
from fractions import Fraction as F


def mul_linear(p, b, c):
    q = [0] * (len(p)+1)
    for j, value in enumerate(p):
        q[j] += b*value
        q[j+1] += c*value
    return q


def primitive_at(p, x):
    # For T = sum of all derivatives of p, (-exp(-y)T)' = exp(-y)p.
    total = 0
    while p:
        total += sum(v*x**j for j, v in enumerate(p))
        p = [i*v for i, v in enumerate(p) if i]
    return total


def exp_bounds(x):
    term = lo = F(1)
    for k in range(1, 101):
        term *= F(x, k)
        lo += term
    return lo, lo + term*F(x, 101)/(1-F(x, 102))


def moment(r, d, e, a):
    # Gr, IG and OG correspond to e=0, +1 and -1. Substitute x=2y
    # and discard a common positive constant in the radial factor.
    index = r+d+e
    h = r*d + (r*(r+e)//2 if e else 0)
    b = 2*(index-1-a*r)
    assert b > 0
    high = d + int(e == 1)
    mid = r-1 if e else 0
    low = h-high-mid
    assert low >= 0
    p = [0]*(r-1) + [-r, 1]
    for slope, count in [(2*a+2, high), (2*a+1, mid), (2*a, low)]:
        for _ in range(count):
            p = mul_linear(p, b, slope)
    left, right = primitive_at(p, 0), primitive_at(p, r+1)
    differences = [left*v-right for v in exp_bounds(r+1)]
    assert (max(differences) < 0 if a == 0 else min(differences) > 0), (r,d,e,a)


if __name__ == "__main__":
    tests = 0
    for e in (0, 1, -1):
        for r in range(2, 6):
            for d in range(2, 7):
                if (e == 1 and d % 2) or (e == -1 and d < 3):
                    continue
                for a in range((r+d+e-2)//r + 1):
                    moment(r, d, e, a)
                    tests += 1
    for k in range(400):
        x = F(k, 1200)
        gap = (F(1, 6)+x)**2-x*(1-3*x)
        assert gap == (2*x-F(1, 6))**2
        assert (gap == 0) == (k == 100)
        assert (F(1, 6)-2*x > 0) == (k < 100)
    print("PASS", tests, "flag moments and 400 Heisenberg extension checks")
