"""Check oblique planes on the three A2 extensions. Run with Python and SymPy."""
from functools import lru_cache
from itertools import product
import sympy as S

a, b, c, s, t = S.symbols("a b c s t", real=True)


def mul(i, j, n):
    """Signed Cayley-Dickson basis product using (p,q)(x,y)=(px-y* q,yp+qx*)."""
    if n == 1:
        return (0, 1)
    d = n // 2
    if i < d and j < d:
        return mul(i, j, d)
    if i < d:
        k, v = mul(j-d, i, d)
        return k+d, v
    if j < d:
        k, v = mul(i-d, j, d)
        return k+d, v if not j else -v
    k, v = mul(j-d, i-d, d)
    return k, -v if j == d else v


def check(ell):
    # 0=T; then X, Y and Z, each of real dimension ell.
    n = 3*ell + 1
    X, Y, Z = 1, 1+ell, 1+2*ell
    C = {}
    def bracket(i, j, k, v):
        C[i, j, k], C[j, i, k] = v, -v

    for i in range(ell):
        for block, w in [(X, a), (Y, b), (Z, c)]:
            bracket(0, block+i, block+i, w)
        for j in range(ell):
            k, v = mul(i, j, ell)
            bracket(X+i, Y+j, Z+k, s*v)

    def B(i, j, k):
        return C.get((i, j, k), S.S.Zero)

    @lru_cache(None)
    def koszul(i, j, k):
        return (B(i, j, k)-B(j, k, i)+B(k, i, j))/2

    def R(i, j, k, l):
        return sum(koszul(j, k, p)*koszul(i, p, l)
                   -koszul(i, k, p)*koszul(j, p, l)
                   -B(i, j, p)*koszul(p, k, l) for p in range(n))

    for U, w in [(X, a), (Y, b)]:
        first, second = [(U, 1), (Z, t)], [(U+1, 1), (Z+1, -t)]
        numer = sum(vi*vj*vk*vl*R(i, j, k, l)
                    for (i, vi), (j, vj), (k, vk), (l, vl)
                    in product(first, second, second, first))
        assert S.expand(numer-2*s**2*t**2+(w+c*t**2)**2) == 0
        assert S.expand(R(0, U, U, 0)+w**2) == 0
        assert S.simplify(numer.subs(t, S.sqrt((s**2-w*c)/c**2))
                          - s**2*(s**2-2*w*c)/c**2) == 0
        assert S.expand(numer.subs(c, 0)-2*s**2*t**2+w**2) == 0

    # For c=a+b and s^2=2(a^2+b^2+c^2)/3 the strict gap follows from a!=b.
    assert S.expand((2*(a*a+b*b+c*c)-3*c*c-(a-b)**2).subs(c, a+b)) == 0
    print(f"Verified both oblique plane formulas and sign tests for ell={ell}.")


if __name__ == "__main__":
    for ell in (2, 4, 8):
        check(ell)
