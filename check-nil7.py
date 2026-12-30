"""Recompute the seven-dimensional catalogue from its signed squared constants.

Run python check-nil7.py to verify every value, or pass --rebuild after
editing the input constants (code, brackets). SymPy and Python 3.10+.
A triple ijk with rational a means [e_i,e_j]^k = sign(a)*sqrt(abs(a)).
Inputs use the scalar -1/4 scale of arXiv:1311.4214v1, Theorem 3.1.
The other fields use lambda = -1/2. All tests use exact arithmetic.
"""
from itertools import combinations, product
from math import lcm
from pathlib import Path
import json
import sys
import sympy as sp

indices = range(7)
pairs = list(combinations(indices, 2))
x = sp.Symbol("x")
Q = sp.Rational

def fraction(t):
    return str(Q(t))

def check(row):
    constants = row["brackets"]
    ad = [sp.zeros(7) for _ in indices]
    for key, val in constants:
        i, j, k = (int(c)-1 for c in key)
        assert 0 <= i < j < 7 and k in indices and not ad[i][k,j]
        sq = Q(val)
        assert sq
        ad[i][k,j] = sp.sign(sq)*sp.sqrt(abs(sq))
        ad[j][k,i] = -ad[i][k,j]

    def adjoint(v):
        return sum((v[k]*ad[k] for k in indices if v[k]), sp.zeros(7))

    for i,j in pairs:
        assert ad[i]*ad[j]-ad[j]*ad[i] == adjoint(ad[i][:,j])
    series = sp.eye(7).columnspace()
    layers = []
    while series:
        assert len(layers) < 7
        cols = [M*v for M in ad for v in series if any(M*v)]
        nxt = sp.Matrix.hstack(*cols).columnspace() if cols else []
        assert len(nxt) < len(series)
        layers.append(len(series)-len(nxt))
        series = nxt

    # Koszul formula. Columns of A_i are the coefficients of nabla_i e_j.
    A = [sp.zeros(7) for _ in indices]
    for i,j,k in product(indices,repeat=3):
        A[i][k,j] = (ad[i][k,j]-ad[j][i,k]+ad[k][j,i])/2
    cur = {}
    for i,j in pairs:
        cur[i,j] = A[i]*A[j]-A[j]*A[i]-sum(
            (ad[i][k,j]*A[k] for k in indices if ad[i][k,j]),sp.zeros(7))
        cur[j,i] = -cur[i,j]
    ric = sp.Matrix(7,7,lambda i,j: sum(cur[k,i][k,j] for k in indices if k!=i))
    assert ric.is_diagonal() and ric.trace() == -Q(1,4)
    assert ric == sum((M*M.T-2*M.T*M for M in ad), sp.zeros(7))/4
    lam = (ric*ric).trace()/ric.trace()
    scale = -1/(2*lam)
    ric *= scale
    D = ric+sp.eye(7)/2
    assert min(D.diagonal()) > 0
    assert min(ric.diagonal()) < 0 < max(ric.diagonal())
    for i in indices:
        assert D*ad[i]-ad[i]*D == adjoint(D[:,i])

    op = sp.Matrix([[cur[i,j][k,l]*scale for k,l in pairs] for i,j in pairs])
    assert op == op.T and 2*op.trace() == ric.trace()
    assert all(sum(op[u,u] for u,pair in enumerate(pairs) if i in pair) == ric[i,i] for i in indices)
    assert min(op.diagonal()) < 0 < max(op.diagonal())
    norm = (4*sum(c*c for c in op)).expand()
    # Jablonski-Petersen-Williams, Prop. 1.5, via Cauchy-Schwarz.
    gap = D.trace()/2-max(ric.diagonal())
    assert gap>0 and norm<gap**2, (row["code"],norm,gap)
    # A positive integral scale keeps the coefficients small. Polynomial factors
    # are stored in descending order with the exact exponent of each factor.
    multiplier = lcm(*(int(Q(y).q) for y in op.diagonal()))

    # Conjugate on each connected block by a diagonal matrix to reduce
    # the coefficient field. All matrix entries are carried exactly.
    weights={}
    for a in range(21):
        if a in weights: continue
        weights[a] = sp.Integer(1)
        queue = [a]
        while queue:
            i = queue.pop()
            for k in range(21):
                if k in weights or not op[i,k]: continue
                weights[k] = weights[i]*op[i,k]
                queue.append(k)
    mat = sp.Matrix(21,21,lambda i,j:sp.radsimp(multiplier*op[i,j]*weights[j]/weights[i]).expand())
    if all(z.is_Rational for z in mat):
        poly = sp.Poly(mat.charpoly(x).as_expr(),x,domain='QQ')
    else:
        # 1357P and 1357P1. Compute Newton sums in Q(sqrt(10)).
        r = sp.sqrt(10)
        B = mat.applyfunc(lambda z: Q(z.coeff(r)))
        A = (mat-r*B).applyfunc(lambda z: Q(z.expand()))
        U,V = sp.eye(21),sp.zeros(21)
        coeffs,traces = [sp.Integer(1)],[None]
        for k in range(1,22):
            U,V = A*U+10*B*V, A*V+B*U
            traces.append(U.trace()+r*V.trace())
            coeffs.append((-sum(coeffs[k-i]*traces[i] for i in range(1,k+1))/k).expand())
        poly = sp.Poly.from_list(coeffs,gens=x,extension=r)
    factors = []
    inertia = [0,0,0]
    for factor,n in poly.factor_list()[1]:
        c = factor.all_coeffs()
        den = lcm(*(int(t.as_coeff_Mul()[0].q) for v in c for t in sp.Add.make_args(v)))
        f = [(v*den).expand() for v in c]
        factors.append([n,[str(v).replace('*sqrt(10)','r').replace('sqrt(10)','r').replace(' ','') for v in f]])
        # Every root is real by self-adjointness. Descartes is exact here.
        a = [int(sp.sign(v)) for v in f if v]
        pos = sum(v*w<0 for v,w in zip(a,a[1:]))
        null = int(f[-1]==0)
        counts = (factor.degree()-pos-null,null,pos)
        inertia = [i+n*k for i,k in zip(inertia,counts)]
    assert sum(n*(len(c)-1) for n,c in factors)==21
    assert all(all(k in "0123456789r+-" for k in c) for _,a in factors for c in a)
    assert sum(inertia)==21 and min(inertia[0],inertia[2])>0
    return dict(code=row["code"],brackets=constants,scale=fraction(scale),
                layers=layers,ric=[fraction(i) for i in ric.diagonal()],
                scalar=fraction(ric.trace()),norm=fraction(norm),gap=fraction(gap),
                planes=[fraction(i) for i in op.diagonal()],inertia=inertia,
                multiplier=multiplier,factors=factors)

def main():
    path = Path(__file__).with_name('nil7.json')
    rows = json.loads(path.read_text(encoding='utf8'))
    assert len(rows) == len(set(r['code'] for r in rows)) == 99
    result = []
    for row in rows:
        try:
            a = check(row)
            if '--rebuild' not in sys.argv:
                assert a == row
            result.append(a)
        except Exception:
            print('Check failed on',row['code'])
            raise
    if '--rebuild' in sys.argv:
        path.write_text('[\n'+',\n'.join(json.dumps(row,separators=(',',':')) for row in result)+'\n]\n',encoding='utf8',newline='\n')
    print('Verified',len(rows),'brackets, Ricci and operator spectra, sectional samples and strict stability bounds.')

if __name__=='__main__':
    main()
