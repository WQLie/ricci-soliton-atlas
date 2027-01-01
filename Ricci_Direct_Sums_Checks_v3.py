"""Companion checks for Hamiltonian two-forms and Ricci curvature of
Kaehler-Ricci shrinkers on direct sum bundles. Python 3.10+, standard library.

All comparisons use integers or fractions. The separated tests use rational
nodes, not necessarily integral bundle data. The crossed tests use actual
integral degrees. These checks illustrate the identities in the proofs.
They neither solve the real Monge-Ampere equation numerically nor establish
an existence theorem from finite data.
"""
from fractions import Fraction as F
from math import prod, factorial, comb
from collections import Counter, defaultdict
from itertools import product
from functools import lru_cache

if not __debug__:
    raise RuntimeError("Run without -O. The separated checks use assertions.")


def multiply(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in zip(*b)]
            for row in a]


def matrix_polynomial(coefficients, a):
    out = [[F(0) for _ in row] for row in a]
    for c in reversed(coefficients):
        out = multiply(a, out)
        for i in range(len(a)):
            out[i][i] += c
    return out


def determinant(a):
    if not a:
        return F(1)
    return sum((-1)**i * x * determinant([r[:i] + r[i+1:] for r in a[1:]])
               for i, x in enumerate(a[0]))


def matrix_check(z, u, x, gamma, W, poly):
    """Check the Hessian formula using rational matrices only."""
    indices = range(len(z))
    s = [-prod(t-h for h in x) / (u[i]*prod(t-a for a in z if a != t))
         for i, t in enumerate(z)]
    assert all(a > 0 for a in s)
    L = [sum(b*c/(h-t)**2 for b, c, t in zip(u, s, z)) for h in x]
    A = [[z[i]*(i == j) + u[i]*s[j] for j in indices] for i in indices]
    H = [[sum(u[i]*u[j]/((h-z[i])*(h-z[j])*W(h)*ell)
              for h, ell in zip(x, L)) for j in indices] for i in indices]
    assert determinant(H) == prod(b/c for b, c in zip(u, s)) / prod(W(h) for h in x)
    AH = multiply(A, H)
    assert AH == [list(row) for row in zip(*AH)]
    R = [F(1)]
    for b in gamma:
        R = [r0 - b*r1 for r0, r1 in zip([0]+R, R+[0])]
    # A=T^{-1} C T, so G(A) H = R_*(A) diag(u_j/s_j).
    right = matrix_polynomial(R, A)
    for row in right:
        for i in indices:
            row[i] *= u[i]/s[i]
    assert multiply(matrix_polynomial(poly, A), H) == right
    # Matrix determinant lemma computes u^T H^{-1} u.
    Hplus = [[H[i][j] + u[i]*u[j] for j in indices] for i in indices]
    assert determinant(Hplus)/determinant(H) - 1 == sum(W(h)/ell for h, ell in zip(x, L))

def check_separated(z, r, gamma):
    z = tuple(map(F, z))
    gamma = tuple(map(F, gamma))
    n, l = len(gamma), len(z)
    assert max(gamma) < min(z)
    # G(t) before normalizing is E prod_a ((t-gamma_a) B_a + T).
    # Variables in keys are t, Y_1,...,Y_l,T.
    data = {(0,)*(l+2): F(1)}
    for b in gamma:
        part = defaultdict(F)
        for indices, value in data.items():
            for h in range(l+2):
                for power in ([0] if h==l+1 else [0,1]):
                    a = list(indices)
                    a[0] += power
                    if h:
                        a[h] += 1
                    y = F(1) if h in (0,l+1) else 1/(z[h-1]-b)
                    part[tuple(a)] += value*y*(1 if power or h==l+1 else -b)
        data = part
    poly = [F(0)]*(n+1)
    for k, v in data.items():
        poly[k[0]] += v*prod(F(factorial(m+i-1),factorial(m-1))
                            for m, i in zip((*r,1),k[1:]))
    poly = tuple(v/poly[n] for v in poly)
    @lru_cache(None)
    def G(t): return sum(a*t**i for i,a in enumerate(poly))
    def D(t): return prod(t-x for x in z)
    def R(t): return prod(t-x for x in gamma)
    def W(t): return G(t)/R(t)
    def H(t): return D(t)*W(t)
    u = tuple(W(a) for a in z)
    A = poly[-2] + sum(gamma)
    assert A == n+sum(r)-sum(m*w for m,w in zip(r,u))
    def B(t):
        return 1+sum(m*w/(a-t) for a,m,w in zip(z,r,u))
    for i in range(n+sum(r)+1):
        t = z[-1]+1+i
        dg = sum(h*poly[h]*t**(h-1) for h in range(1,n+1))
        assert dg+G(t)*(sum(m/(t-a) for m,a in zip(r,z))-1) == -R(t)*B(t)
    # Residues including high order poles via local Taylor division.
    # Each rational kernel consists of factors (y-t)^(-1).
    @lru_cache(None)
    def L(kernel):
        val = F(0)
        for b, m in Counter(gamma).items():
            def mul(seq, a, c):
                return [a*v+(c*seq[i-1] if i else 0) for i,v in enumerate(seq)]
            def div(seq, a, c):
                out = []
                for v in seq:
                    out.append((v-(c*out[-1] if out else 0))/a)
                return out
            seq = [F(0)]*m
            for cf in reversed(poly):
                seq = mul(seq,b,1)
                seq[0] += cf
            for a in z: seq = mul(seq,a-b,-1)
            for a in gamma:
                if a != b: seq = div(seq,b-a,1)
            for a in kernel: seq = div(seq,a-b,-1)
            val += seq[-1]
        assert val>0
        return val
    assert L(z)==A
    count=0
    # Exact interior checks, including the mixed norm identity and optimal bounds.
    for frac in product((F(1,7),F(2,3)),repeat=l):
        x=tuple(a+(b-a)*v for a,b,v in zip(z[:-1],z[1:],frac))+(z[-1]+frac[-1]/(1-frac[-1]),)
        delta=[prod(a-b for j,b in enumerate(x) if i!=j) for i,a in enumerate(x)]
        V=[H(a)/d for a,d in zip(x,delta)]
        matrix_check(z, u, x, gamma, W, poly)
        v=[]
        for i,t in enumerate(x):
            hp=-B(t)*D(t)+(1-sum(1/(t-b) for b in gamma)
                    -sum((m-1)/(t-a) for m,a in zip(r,z)))*H(t)
            dS=hp/delta[i] - sum((V[i]+V[h])/(t-a)
                                  for h,a in enumerate(x) if h!=i)
            v.append(1-dS)
            assert v[-1]==-L(x+(t,))
        assert v==sorted(v) and all(q<0 for q in v)
        assert L(x)==sum(x)-sum(z)+A-sum(V)
        assert L(x)<A
        vals=v[:]
        for a,m in zip(z,r):
            y=1-sum(w/(t-a) for w,t in zip(V,x))
            assert y==-L(x+(a,))
            vals += [y]*(m-1)
        for b in gamma:
            p=prod((t-b)/(a-b) for t,a in zip(x,z))
            y=1-sum(w/(t-b) for w,t in zip(V,x))
            def bound(a): return 1-(1-1/p)*W(b+(a-b)*p)
            assert bound(z[0]) <= y <= bound(z[-1])
            vals.append(y)
        assert sum(vals)==L(x)
        def LB(xs):
            return L(xs)+sum(m*w*L(xs+(a,)) for m,w,a in zip(r,u,z))
        norm=sum(vv**2 for vv in vals)
        rhs=LB(x)-sum(D(a)/d*LB(x+(a,))+2*w*L(x+(a,a)) for a,d,w in zip(x,delta,V))
        assert norm==rhs<LB(z)
        count+=1
    print('OK',tuple(map(str,z)),tuple(r),tuple(map(str,gamma)),count,'samples, R0 =',A)
    return count

if __name__=='__main__':
    total = 0
    total += check_separated([2,4],[1,2],[-3,0,0])
    total += check_separated([1,2,5],[2,1,1],[-5,-2,0])
    total += check_separated([F(1,3),F(3,2),7],[2,2,1],[-4,-4,-3,0,0,0])
    total += check_separated([F(1,5),3],[1,1],[-5,-5,-5,-2,0])
    total += check_separated([1,3,4,6],[1,2,1,2],[-3,-2,-2,0])
    total += check_separated([1,2,4],[1,1,2],[0,0,0,0])
    total += check_separated([F(1,5)],[2],[-5,-5,0,0])
    assert total == 50
    print("Separated node checks:", total)

def check(value):
    if not value:
        raise ArithmeticError("failed exact comparison")


def check_crossed():
    # p(x) = x * integral_0^1 (1+x*(1+z))^3 (1+x*(2-z))^3 dz
    c = [F(0)] * 8
    for a in range(4):
        for b in range(4):
            j = 1 + a + b
            for i in range(a + 1):
                for k in range(b + 1):
                    num = (comb(3, a) * comb(3, b) * comb(a, i)
                           * comb(b, k) * 2**(b-k) * (-1)**k)
                    c[j] += F(factorial(j) * num, i + k + 1)
    check(c == [0, 1, 18, 201, 1584, 8712, 30456, 51444])


    def moment(u):
        return sum(c[j] * (2*u-j-1)*u**(7-j) for j in range(1, 8))


    lo, hi = F(3145025584215, 10**12), F(3145025584216, 10**12)
    check(moment(lo) < 0 < moment(hi))
    # Strict linear inequalities u/2 < A0 < 2u/3 on the entire enclosure.
    check(hi/2 < 8-2*hi and 8-2*lo < 2*lo/3)
    print("j! p_j =", [int(z) for z in c[1:]])
    print("u in", lo, hi)
    print("A0-u/2 >", 8-5*hi/2, " 2-3*A0/u >", 8-24/lo)

    # f=u*x. For the j-th coefficient ratio of p(x) Rbar(x) to p(x),
    # d_j = (8-2u) - sum_{k>=j} (k+1-2u) c[k]/c[j] u**(j-k).
    # Bounds account for both signs. At j=1,7 use exact endpoint identities.
    intervals = [(8-2*hi, 8-2*lo)]
    for j in range(2, 7):
        low, high = 8-2*hi, 8-2*lo
        for k in range(j, 8):
            products = [c[k]/c[j]*(k+1-2*v)*w**(j-k)
                        for v in (lo, hi) for w in (lo, hi)]
            low -= max(products)
            high -= min(products)
        intervals.append((low, high))
    intervals.append((F(0), F(0)))
    for (left, right), (nextleft, nextright) in zip(intervals, intervals[1:]):
        check(left > nextright and left <= right and nextleft <= nextright)
    for j, (left, right) in enumerate(intervals, 1):
        # Print outward rounded decimal enclosures, based on rationals.
        lower = (left*10**9).__floor__()
        upper = (right*10**9).__ceil__()
        print("d_%d in [%d, %d] / 10^9" % (j, lower, upper))
    # Extra cross-checks for the crossed degree lemma on projective spaces.
    # Expand P in s1,s2 and integrate monomials on s1+s2=x; this
    # independent computation returns the factorial-scaled coefficients.
    def cross_coefficients(n, a, b):
        d = n + 1 - a - b
        polynomial = {(0, 0): 1}
        for ka, kb in [(a, b), (b, a)]:
            for _ in range(n):
                new = {}
                for (i, j), weight in polynomial.items():
                    for ij, val in [((i, j), d), ((i+1, j), ka), ((i, j+1), kb)]:
                        new[ij] = new.get(ij, 0) + val*weight
                polynomial = new
        out = [0]*(2*n+2)
        for (i, j), value in polynomial.items():
            out[i+j+1] += value*factorial(i)*factorial(j)
        return out


    def moment_numerator(v, coefficients):
        # sign of 2-E_v(s1+s2); monotonically increasing after normalization
        return sum(cj*(2*v-j-1)*v**(len(coefficients)-1-j)
                   for j, cj in enumerate(coefficients) if cj)


    check(cross_coefficients(3, 2, 1) == c)
    count = 0
    for n in range(3, 13):
        for a in range(2, n):
            for b in range(1, min(a, n+1-a)):
                coefficients = cross_coefficients(n, a, b)
                # K < u < 2a(n+1)/(n+1+a-b) is the strict chain with p=n+1.
                left = F(a+b)
                right = F(2*a*(n+1), n+1+a-b)
                check(moment_numerator(left, coefficients) < 0)
                check(moment_numerator(right, coefficients) > 0)
                count += 1
    check(count == 125)
    check([int(l*10**6) for l,r in intervals[1:-1]] == [960375,572212,341971,190027,81623])
    check(all(int(l*10**6)==int(r*10**6) for l,r in intervals[1:-1]))
    print("Extra projective cross checks (3 <= n <= 12):", count)

def check_axis_example(factors, lower, upper, low_floors, high_floors, bound):
    """Sections 9 and 11. Two independent expansions and four corner checks."""
    coeff = {(0, 0): 1}
    N = sum(f[0] for f in factors)
    for n, b, a, c in factors:
        for _ in range(n):
            new = defaultdict(int)
            for (i, j), val in coeff.items():
                new[i, j] += b*val
                new[i+1, j] += a*val
                new[i, j+1] += c*val
            coeff = dict(new)

    def expand(n, b, a, c):
        return {(i,j): comb(n,i)*comb(n-i,j)*a**i*c**j*b**(n-i-j)
                for i in range(n+1) for j in range(n-i+1)}

    check_poly = defaultdict(int)
    for (i,j), p in expand(*factors[0]).items():
        for (l,m), q in expand(*factors[1]).items():
            check_poly[i+l,j+m] += p*q
    assert coeff == dict(check_poly) and len(coeff) == comb(N+2,2)

    def sums(x, y):
        total = [F(0), F(0)]
        for (i,j), d in coeff.items():
            w = (d*factorial(i)*factorial(j))/(x**i*y**j)
            total[0] += w*(i+1-x)
            total[1] += w*(j+1-y)
        return tuple(v//1 for v in total)

    assert sums(*lower) == low_floors
    assert sums(*upper) == high_floors
    assert all(sums(lower[0],y)[0]>0>sums(upper[0],y)[0]
               for y in (lower[1],upper[1]))
    assert all(sums(x,lower[1])[1]>0>sums(x,upper[1])[1]
               for x in (lower[0],upper[0]))
    x,y = upper
    coeff_theta = sum(n*F(b,a) for n,b,a,c in factors)
    theta_upper = coeff_theta*x-N*(N+2-x-y)
    assert theta_upper == bound < 0
    print("Vertical counterexample: floor pairs",sums(*lower),sums(*upper))
    print("Theta_1 <", theta_upper)


def check_isometry_counts():
    for n, total, opposite in [(3,4,1),(8,214,78),(10,535,210),(20,9145,4095)]:
        rows = [(a,b) for a in range(1,n) for b in range(1,n+1-a)]
        orbits = set()
        for (a,b),(c,d) in product(rows,repeat=2):
            orbits.add(min((a,b,c,d),(c,d,a,b),(b,a,d,c),(d,c,b,a)))
        T,H = n*(n-1)//2, n//2
        D = (T-H)//2
        assert len(orbits) == total and 4*total == T*T+H*H+2*T
        assert sum((a-b)*(c-d)<0 for a,b,c,d in orbits) == opposite
        assert 2*opposite == D*(D+1)
        print(f"n={n}: {total} orbits, {opposite} with opposite orders")


def check_arbitrary_index():
    """A finite check using only the strict Jensen and integration bounds."""
    count = 0
    for r in range(2,13):
        for j in range(1,r):
            h,T = r-j, 10000
            p = h+1+j*T
            a = p//(h+3)
            n = p-1
            b1,b2 = p-h*a-j,p-h-j*T
            assert b1>0 and b2==1
            u_upper = F(n*(a+1),p)+r
            A_lower = F(n*(b1+b2),p)
            theta_upper = n*u_upper*(F(b1,a)+b2)-(2*n+h-1)*A_lower
            assert theta_upper<0
            count += 1
    print("Arbitrary-index family: negative upper bounds for",count,"rank/index pairs.")


if __name__ == "__main__":
    check_crossed()
    check_axis_example([(6,2,4,1),(8,1,3,5)], (F(698,100),F(616,100)),
                       (F(699,100),F(617,100)), (1146671,4717141),
                       (-10795872,-7584356), -F(3,20))
    check_axis_example([(8,2,4,1),(7,1,3,4)], (F(803,100),F(554,100)),
                       (F(804,100),F(555,100)), (8018761,623591),
                       (-6643888,-24826257), -F(23,100))
    check_isometry_counts()
    check_arbitrary_index()
    print("All exact checks passed.")
