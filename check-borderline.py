"""Directed integer bounds for the two-factor borderline oscillation.
No solution sampling. The tested coefficients concern the limiting equations.
"""
from math import isqrt
from itertools import product

S = 10**28

class I:
    def __init__(self, a, b=None):
        if b is None:
            if isinstance(a, I):
                self.l,self.u = a.l,a.u
            else:
                assert type(a)==int
                self.l=self.u=a*S
        else:
            self.l,self.u=a,b
    def __add__(self,y):
        if not isinstance(y,(int,I)): return NotImplemented
        y=I(y)
        return I(self.l+y.l,self.u+y.u)
    __radd__=__add__
    def __neg__(self): return I(-self.u,-self.l)
    def __sub__(self,y): return self+-y
    def __rsub__(self,y): return -self+y
    def __mul__(self,y):
        if not isinstance(y,(int,I)): return NotImplemented
        y=I(y)
        v=[a*b for a,b in product([self.l,self.u],[y.l,y.u])]
        return I(min(v)//S,-(-max(v)//S))
    __rmul__=__mul__
    def inv(self):
        assert self.l*self.u>0
        return I(S*S//self.u,-(-S*S//self.l))
    def __truediv__(self,y): return self*I(y).inv()
    def __rtruediv__(self,y): return I(y)*self.inv()
    def sqrt(self): return I(isqrt(self.l*S),isqrt(self.u*S)+1)
    def sign(self):
        assert self.l*self.u>0 and self.u-self.l<S//10**12
        return 1 if self.l>0 else -1
    def __str__(self): return '%.7g'%((self.l+self.u)/(2*S))

class C:
    def __init__(self,x,y=0):
        self.x,self.y=(x.x,x.y) if isinstance(x,C) else (I(x),I(y))
    def __add__(self,z):
        z=C(z)
        return C(self.x+z.x,self.y+z.y)
    __radd__=__add__
    def __neg__(self): return C(-self.x,-self.y)
    def __sub__(self,z): return self+-z
    def __rsub__(self,z): return -self+z
    def conj(self): return C(self.x,-self.y)
    def __mul__(self,z):
        z=C(z)
        return C(self.x*z.x-self.y*z.y,self.x*z.y+self.y*z.x)
    __rmul__=__mul__
    def __truediv__(self,z):
        z=C(z)
        return self*z.conj()*(z.x*z.x+z.y*z.y).inv()

# Fourier coefficients indexed by all signed harmonics.
def plus(*args):
    return {j:sum((f.get(j,C(0)) for f in args),C(0)) for j in set().union(*args)}
def mul(*args):
    d={0:C(1)}
    for f in args:
        h={}
        if not isinstance(f,dict): f={0:C(f)}
        for i,p in d.items():
            for j,q in f.items():
                h[i+j]=h.get(i+j,C(0))+p*q
        d=h
    return d

def case(p,k,sgn):
    m=p+k
    beta=I(2)/m
    g=I(m-1)/(2*m)
    c=2*g
    w=(I((m-1)*(9-m))).sqrt()/(2*m)
    d=1+I(1)/m
    om=(beta*beta+4*w*w).sqrt()
    z=I(p*k)/4*(1-sgn*beta/om)
    # e^(2i theta_0) = -sgn (beta + 2i w)/om
    e=C(((1-sgn*beta/om)/2).sqrt(),-sgn*((1+sgn*beta/om)/2).sqrt())
    def value(f,der=0):
        v=C(0)
        for j,t in f.items():
            for _ in range(abs(j)): t=t*(e if j>=0 else e.conj())
            for _ in range(der): t=t*C(0,j)
            v+=t
        assert v.y.l<=0<=v.y.u
        return v.x
    def solve(n,f,b):
        return {j:t/C(b-n*g,j*w) for j,t in f.items()}
    def plane(n,f,b):
        x,y={},{}
        for j in set(f)|set(b):
            L=C(-n*g,j*w)
            h=f.get(j,C(0))
            s=b.get(j,C(0))
            det=L*(L+c)+beta*c
            x[j]=(L*h+c*s)/det
            y[j]=((L+c)*s-beta*h)/det
        return x,y
    x={1:C(1)/2,-1:C(1)/2}
    y={j:t*C(g,j*w)/c for j,t in x.items()}
    a2=plus(mul(-2*z/m),mul(I(p*k)/m,x,x))
    x2,y2=plane(2,{},mul(beta*(p-k),x,y))
    x3,_=plane(3,mul(a2,plus(x,mul(-1,y))),
               plus(mul(beta*(p-k),x,y2),mul(beta*(p-k),x2,y),mul(beta*p*k,x,y,y)))
    z4=solve(4,mul(z,a2),c)
    f2=solve(2,mul(I(m)/2,a2),d)
    f3=solve(3,mul(p*k,x,x2),d)
    f4=solve(4,plus(mul((m+1)*z*z/2),mul(-1,z4),mul(I(p*k)/2,x2,x2),
                    mul(p*k,x,x3),mul(-1,a2,f2)),d)
    for i in (0,1):
        zero=value(f2,i)
        assert zero.l<=0<=zero.u
    curv=value(f2,2)
    assert curv.sign()==sgn
    cubic=value(f3)
    residual=value(f4)-value(f3,1)*value(f3,1)/(2*curv)
    if p!=k:
        assert cubic.sign()==sgn*(1 if p<k else -1)
        if m==5: assert cubic.l>S or cubic.u<-S
    else: assert cubic.l==cubic.u==0
    if p==k or m==5: assert residual.sign()==-1
    return cubic,residual

for m in range(4,9):
    for p in range(2,m-1):
        for sgn in (-1,1):
            cubic,r=case(p,m-p,sgn)
            print(m,p,sgn,str(cubic),str(r),r.sign() if p==m-p or m==5 else '')
