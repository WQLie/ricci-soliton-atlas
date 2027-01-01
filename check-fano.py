"""Verify the atlas's Fano shrinker moments using rationals, Python 3.9+.

Run python check-fano.py beside fano-moments.json (or --emit to print the data).
Only scalar integrals and their indicated consequences are enclosed. This does not
certify existence, K-stability, the geometric inputs, or a proof in a source.
All polynomial coefficients are in ascending order except the displayed root
polynomial for the open bundles. Measure is dVol_g/(4 pi)^m, lambda=1/2.
"""
from fractions import Fraction as Q
from math import comb, factorial as fac, gcd, ceil
from pathlib import Path
import json
import sys

N = 62
if not __debug__:
    raise RuntimeError("Run without -O to enable the interval checks.")


def bracket(s):
    return Q(s), Q(s) + Q(1, 10 ** len(s.split('.')[1]))


def show(pair):
    # Outward rounding, including negative bounds.
    a, b = pair
    assert 0 <= b-a < Q(1, 10**9), (float(a), float(b))
    scale = 10**13
    def dec(n):
        return ('-' if n < 0 else '') + '%d.%013d' % divmod(abs(n), scale)
    return [dec(a*scale//1), dec(ceil(b*scale))]


def times(p, q):
    out = [0]*(len(p)+len(q)-1)
    for j, a in enumerate(p):
        for k, b in enumerate(q):
            out[j+k] += a*b
    return out


def affine(a, b, n):
    return [comb(n, j)*a**(n-j)*b**j for j in range(n+1)]


def error(x):
    # e^|x| <= 3^ceil(|x|) in Taylor's remainder.
    return 3**ceil(abs(x))*abs(Q(x))**(N+1)/fac(N+1)


def exp_bounds(x):
    term = total = Q(1)
    for j in range(1, N+1):
        term *= Q(x)/j
        total += term
    err = error(x)
    assert total > err
    return total-err, total+err


def moments(p, a, b, count):
    powers = [(Q(b)**i-Q(a)**i)/i for i in range(1, count+len(p))]
    return [sum(z*powers[j+k] for j,z in enumerate(p)) for k in range(count)]


def integral(p, a, b, c, order):
    # All input D >= 0 on each piece, directly from the factorizations below.
    mass = moments(p, a, b, N+2)
    term, total = Q(1), mass[order]
    for i in range(1, N+1):
        term *= -c/i
        total += term*mass[i+order]
    M = max(abs(a), abs(b))
    bound = error(c*M)*mass[0]*M**order
    return total-bound, total+bound


def compact(m, factor, pieces, volume, approx, coord, t0=None):
    left, right = pieces[0][0], pieces[-1][1]
    lo, hi = bracket(approx)
    assert factor*sum(moments(p,l,r,1)[0] for l,r,p in pieces) == volume
    def ev(c, order, side):
        return sum(integral(p,l,r,c,order)[side] for l,r,p in pieces)
    # Derivative is minus the strictly positive weighted second moment.
    assert ev(lo,1,0) > 0 > ev(hi,1,1)
    eps = (hi-lo)*max(-left,right)
    density = show((factor*exp_bounds(-m-eps)[0]*ev(lo,0,0),
                    factor*exp_bounds(-m+eps)[1]*ev(lo,0,1)))
    def scalar(t):
        return show(sorted([m+t*lo, m+t*hi]))
    result = dict(moment_coordinate=coord, weight="exp(-coefficient * coordinate)",
                  coefficient=show((lo,hi)), scaled_volume=str(volume),
                  exp_nu=density, scalar_left=scalar(left), scalar_right=scalar(right),
                  scalar_max=scalar(right if lo>0 else left))
    if coord == 't' and not t0:  # SGr(2,5), see the entry's concavity argument.
        assert -1 < lo < hi < 0
        result.update(scalar_min=scalar(right))
    if t0:
        # D is increasing on the negative half in these two DW profiles.
        p = pieces[0][2]
        a, b = bracket(t0)
        assert left < a < b < 0 and 1 < lo
        def D(x):
            return sum(z*x**i for i,z in enumerate(p))
        def profile(l, r):
            low = -integral(p,left,l,lo,1)[1]
            high = -integral(p,left,r,hi,1)[0]
            assert low > 0
            return (2*exp_bounds(hi*l)[0]*low/D(r),
                    2*exp_bounds(lo*r)[1]*high/D(l))
        def derivative(t):
            log_d = sum(i*z*t**(i-1) for i,z in enumerate(p) if i)/D(t)
            # F'_x - 1/c, x=2(t-left). See odeProof for strict concavity.
            products = [(c-log_d)*F/2 for c in (lo,hi) for F in profile(t,t)]
            return -t + min(products)-1/lo, -t + max(products)-1/hi
        assert derivative(a)[0] > 0 > derivative(b)[1]
        low, high = profile(a,b)
        result.update(t_at_scalar_min=show((a,b)),
                      scalar_min=show((m+hi*a-hi**2*high/2, m+lo*b-lo**2*low/2)))
    return result


def bundle(n, p, degree, r, k, approx):
    m = n+r
    A = 2*(p-r*k)
    assert k>0 and A>0
    z = [comb(n,j)*A**(n-j)*k**j*fac(r+j-1) for j in range(n+1)]
    poly = [0]*(n+2)
    for j, v in enumerate(z):
        poly[j] += 2*r*v
        poly[j+1] -= (r+j)*v
    poly = [v//gcd(*poly) for v in poly]
    a,b = bracket(approx)
    def val(t):
        return sum(v*t**(n+1-j) for j,v in enumerate(poly))
    assert Q(1,2) < a < b < Q(m,2*r) and val(a)<0<val(b)
    def mass(t):
        return Q(degree,2**m*fac(r-1)*fac(n))*sum(v/t**(r+j) for j,v in enumerate(z))
    def avr(t):
        return comb(m-1,n)*degree*k**n/(2*t)**m
    return dict(base_dimension=n,index=p,degree=degree,rank=r,twist=k,
                polynomial_descending=poly,mu=show((a,b)),
                scalar_zero_section=show((m-2*r*b,m-2*r*a)),
                avr=show((avr(b),avr(a))),
                exp_nu=show((mass(b)*exp_bounds(-m+2*r*a)[0],
                             mass(a)*exp_bounds(-m+2*r*b)[1])))


def hilbert_check(m, pieces, factor):
    """Independent finite checks via the five Plücker Pfaffians and syzygies.

    Weights on C^5 are (0,0,0,1,1) or (0,0,0,0,1). Remove two mixed
    linear forms for M4 or one weight-zero form for M5. For each power
    j of the centered weight, extract the top coefficient in degree k
    by (m+j) finite differences (equivariant Hilbert polynomial).
    """
    if m==4:
        counts = (3,4,1)
        numerator = [(0,0,1),(2,1,-2),(2,2,-3),(3,2,3),(3,3,2),(5,4,-1)]
    else:
        counts = (5,4,0)
        numerator = [(0,0,1),(2,0,-1),(2,1,-4),(3,1,4),(3,2,1),(5,2,-1)]
    polar = m-1
    def multiplicities(k):
        weights = [0]*(2*k+1)
        for a,b,c in numerator:
            for h in range((k-a+1) if counts[2] else int(k>=a)):
                for j in range(k-a-h+1):
                    i = k-a-h-j
                    weights[b+j+2*h] += c*comb(i+counts[0]-1,i)*comb(j+counts[1]-1,j)
        assert min(weights)>=0
        return weights
    samples = [(k,multiplicities(k)) for k in range(m+6)]
    for j in range(6):
        v = [sum(t*(polar*l-2*k)**j for l,t in enumerate(row)) for k,row in samples]
        for _ in range(m+j):
            v = [y-x for x,y in zip(v,v[1:])]
        integral_j = factor*sum(moments(p,l,r,j+1)[j] for l,r,p in pieces)
        assert len(set(v))==1 and Q(v[0]*polar**m,fac(m+j))==integral_j


def compute():
    # Quintic fourfold. On u <= 1, V=5-6u^2+2u^4, then V=(2-u)^4.
    # With s=3u-2 the density is 1/6 times the polynomials below.
    first = [54,27,0,0]
    first = [a-2*b for a,b in zip(first,affine(2,1,3))]
    second = affine(4,-1,3)
    hilbert_check(4,[(-2,1,first),(1,4,second)],Q(1,6))
    hilbert_check(5,[(-2,2,times([4,0,-1],[6,-1]))],Q(2,3))
    assert sum(first)==sum(second)==27
    assert sum(moments(p,l,r,2)[1] for l,r,p in [(-2,1,first),(1,4,second)]) == Q(81,5)
    return {
        'liu-wang-quintic-fourfold': compact(4,Q(1,6),[(-2,1,first),(1,4,second)],
                                            Q(405,24),'0.16838679677609','s'),
        'pasquier-cn': dict(n=2,k=2,**compact(5,Q(2,3),[(-2,2,times([4,0,-1],[6,-1]))],
                                             Q(128,3),'-0.16939451222625','t')),
        'dw-compact-3-33': compact(7,Q(1,4),[(-1,1,affine(2,1,6))],
                                   Q(1093,14),'3.15044677931461','t','-0.56700402111'),
        'dw-compact-3-34': compact(7,Q(1,8),[(-2,2,times([4,0,-1],affine(3,1,4)))],
                                   Q(1172,7),'1.41887730245188','t','-1.80736169724'),
        'mm-2-28': compact(3,Q(1,2),[(-1,0,affine(3,2,2)),(0,3,affine(3,-1,2))],
                           Q(40,6),'0.93778155954253','w'),
        'mm-3-14': compact(3,Q(1,2),[(-1,0,affine(3,2,2)),(0,1,affine(3,-1,2))],
                           Q(32,6),'0.52652555506405','w'),
        'ke-root-lines': {'samples':[bundle(3,2,3,1,1,'1.14471424255333'),
                                    bundle(4,2,4,1,1,'1.37161582797940')]},
        'li-equal-sums': {'samples':[bundle(4,3,3,2,1,'1.12378348013267'),
                                    bundle(6,4,10,3,1,'1.22580914891220')]}
    }


if __name__ == '__main__':
    data = compute()
    if sys.argv[1:] == ['--emit']:
        print(json.dumps(data,indent=2))
    else:
        expected = json.loads(Path(__file__).with_name('fano-moments.json').read_text('utf-8'))
        assert data == expected
        print('Verified 6 compact profiles and 4 bundle examples.')
