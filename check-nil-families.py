"""Exact checks for the variable 147 and 1357 brackets. Python + SymPy."""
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


a,b,c,d,e,h,k,l = sp.symbols('a b c d e h k l')
def model(terms,red):
    ad=[sp.zeros(7) for _ in indices]
    for key,m in terms:
        i,j,r=[int(o)-1 for o in key]
        ad[i][r,j]=m
        ad[j][r,i]=-m
    A=[sp.zeros(7) for _ in indices]
    for i,j,r in product(indices,repeat=3):
        A[i][r,j]=(ad[i][r,j]-ad[j][i,r]+ad[r][j,i])/2
    cur={}
    for i,j in pairs:
        assert not any(red(z) for z in ad[i]*ad[j]-ad[j]*ad[i]-
                       sum((ad[i][r,j]*ad[r] for r in indices),sp.zeros(7)))
        cur[i,j] = A[i]*A[j]-A[j]*A[i]-sum((ad[i][r,j]*A[r] for r in indices),sp.zeros(7))
        cur[j,i] = -cur[i,j]
    op=sp.Matrix([[cur[i,j][r,l] for r,l in pairs] for i,j in pairs])
    ric=sp.Matrix(7,7,lambda i,j:sum(cur[s,i][s,j] for s in indices if s!=i))
    return op,ric

def norm(o):
    return sp.expand(4*sum(z*z for z in o))

def characteristic(o,m,red):
    out=1
    for block in o.connected_components():
        cp=(m*o.extract(block,block)).charpoly(x)
        out*=sp.Poly.from_list([red(co) for co in cp.all_coeffs()],gens=x).as_expr()
    return out

# 147E. Here p^2=1-t, q^2=t.
p,q,t=sp.symbols('p q t')
def red(y):
    return sp.rem(sp.rem(sp.expand(y),p**2-1+t,p),q**2-t,q)
o,r=model([('124',p/2),('136',-q/2),('157',-Q(1,2)),('235',Q(1,2)),('267',q/2),('347',p/2)],red)
diag=sp.diag(-1,-1,-1,0,0,0,1)
assert r.applyfunc(red)==diag/4
assert red(norm(o)-(t**2-t+7)/8)==0
def F(u):return x**2+2*u*x-4*u**2
P=x**3+2*x**2-(4+8*t*(1-t))*x-16*t*(1-t)
prod=x**9*(x-2)**3*(x+2)*(x+4)*F(t)*F(1-t)*P
assert sp.expand(characteristic(o,16,red)-prod)==0
assert [sp.expand(P.subs(x,v)) for v in (-4,-2,0,2)]==[sp.expand(y) for y in (-16+16*t*(1-t),8,-16*t*(1-t),8-32*t*(1-t))]

# 147E1. Divide all brackets by a before computing. p=b/a and q=sin(theta).
def red(y):
    return sp.rem(sp.rem(sp.expand(y),p**2-2*c,p),q**2+c**2-1,q)
o,r=model([('124',p),('136',-1),('235',1),('157',c),('167',-q),('257',q),('267',c),('347',-p)],red)
assert r.applyfunc(red)==diag*(1+c)
assert red(norm(o)-2*(8*c**2+12*c+7))==0
P=x**3+4*c*x**2-(20*c*c+4)*x+8*c*(1+c)*(1-3*c)
G=x**3+2*x**2+(8*c*c-8*c-4)*x+8*c**3-8*c
prod=x**7*(x-2*c-2)**2*(x+4*c+4)*(x**2-8*c*(c+1))*P*G**2
assert sp.expand(characteristic(o,4,red)-prod)==0
# At both outer endpoints check sign by c=y/(1+y), y>0.
y=sp.Symbol('y')
for f in [P,G]:
    for direction,bound in [(1,2*(1+c)),(-1,-4*(1+c))]:
        expr=(1+y)**3*direction*f.subs(x,bound+direction*x).subs(c,y/(1+y))
        assert all(z>0 for z in sp.Poly(sp.cancel(expr),x,y).coeffs())
        assert sp.cancel(expr.subs(x,0))!=0

# 1357. These displayed brackets omit the common factor 1/sqrt(11).
u,v,w=sp.symbols('u v w')
diag=sp.diag(-7,-7,-3,-3,1,1,5)/2
for eps in [-1,1]:
    def red(z):
        return sp.expand(z).subs(a*d,e*h-eps*c*k).expand()
    o,r=model([('123',a),('135',b),('236',b),('146',eps*c),('245',e),('347',d),('157',h),('267',k)],red)
    sub={a**2:1+u,b**2:2,c**2:v-1,d**2:u,e**2:4-u-v,h**2:5-u-v,k**2:v}
    assert not any(z.expand().subs(sub).expand() for z in r-diag)
    N=norm(o).subs({a*c*d*k:c*k*(e*h-eps*c*k),a*d*e*h:e*h*(e*h-eps*c*k)},simultaneous=True).expand()
    N=N.subs(c*e*h*k,eps*(e**2*h**2+c**2*k**2-d**2*a**2)/2).expand().subs(c*e,w)
    N=N.subs(sub).expand().subs(w**2,(v-1)*(4-u-v))
    expected=2*u**2-9*u+Q(489,4)-2*(v-1)*(4-u-v)+2*eps*w
    assert sp.expand(N-expected)==0
    assert (o[0,0]+3*a*a/4).expand()==(o[5,5]-h*h/4).expand()==0

def red(z):
    return sp.expand(z).subs(a*d,2*c*l).expand()
o,r=model([('123',a),('135',b),('236',b),('145',-c),('246',c),('347',d),('157',h),('167',l),('257',l),('267',-h)],red)
sub={a**2:4-2*u,b**2:2,c**2:u,d**2:3-2*u,h**2:1+u-l**2}
assert not any(z.expand().subs(sub).expand() for z in r-diag)
N=norm(o).subs(a*c*d*l,2*c**2*l**2).expand().subs(sub).expand().subs(l**2,(4-2*u)*(3-2*u)/(4*u))
assert sp.expand(N-(24*u**2-16*u+453)/4)==0
print('147E, 147E1, 1357QRS1, 1357S. Jacobi, spectra and norm checks passed.')
