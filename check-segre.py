"""Exact moment checks for TSG01. Run with standard Python 3."""
from fractions import Fraction as Q
from math import factorial as fac, comb

def terms(p,q):
    # Expand I(P) into powers of 1/a and 1/b. Each entry already includes
    # the x^i y^j Laplace moment i! j! and the two simplex volumes.
    for i in range(p+1):
        for j in range(p+1-i):
            h=p-i-j
            for k in range(q+1):
                c=Q((p-1)**h*q**(q-k)*comb(j+k,j),fac(h)*fac(q-k))
                yield i,j+k,c

def check_volume(p,q):
    a,b=Q(3,2),Q(2)
    from_expansion=sum(c/a**(1+i)/b**(1+j) for i,j,c in terms(p,q))
    # Independently use (x+y)^l and y^k, before the Laplace transform.
    direct=Q(0)
    for l in range(p+1):
        for k in range(q+1):
            for i in range(l+1):
                direct+=Q(comb(p,l)*comb(l,i)*comb(q,k)*(p-1)**(p-l)*q**(q-k)
                          *fac(i)*fac(l-i+k),fac(p)*fac(q))/a**(i+1)/b**(l-i+k+1)
    assert from_expansion==direct
    # Integral of x^i y^j over ax+by<1 is its Laplace moment divided by (i+j+2)!.
    top=sum(c/a**(1+i)/b**(1+j) for i,j,c in terms(p,q) if i+j==p+q)
    assert top==sum(comb(j+q,q)/a**(p-j+1)/b**(j+q+1) for j in range(p+1))

for p,q in [(2,1),(3,1),(2,2),(5,4)]:
    check_volume(p,q)

P=list(terms(2,1))
a,b=Q('1.6083316020603'),Q('2.0465390977007')
h=Q(1,10**12)
def integral(a,b,top=False):
    return sum(c/a**(i+1)/b**(j+1) for i,j,c in P if not top or i+j==3)

def moment_sign(axis,side):
    # Bound the corresponding centred first moment on a whole box face.
    # On the face, c * ((i+1)/a-1) or c * ((j+1)/b-1) has fixed sign.
    lo=hi=Q(0)
    for i,j,c in P:
        rate=(a,b)[axis]+side*h
        coeff=c*(((i,j)[axis]+1)/rate-1)
        values=[coeff/rate**((i,j)[axis]+1)/((b,a)[axis]+t*h)**((j,i)[axis]+1)
                for t in (-1,1)]
        lo+=min(values)
        hi+=max(values)
    return lo,hi

for axis in [0,1]:
    assert moment_sign(axis,-1)[0]>0
    assert moment_sign(axis,1)[1]<0
# These inward signs force the strictly convex weighted volume to attain
# its minimum inside the box. Use rational alternating series for exp(-R_B).
def exp_neg(r,n):
    return sum((-r)**i/fac(i) for i in range(n+1))
def rounded(value,lo,hi):
    assert Q(value)-Q(1,200000000)<lo<=hi<Q(value)+Q(1,200000000)
r=5-a-b
rounded('1.60833160',a-h,a+h)
rounded('2.04653910',b-h,b+h)
rounded('1.34512930',r-2*h,r+2*h)
rounded('0.25392447',integral(a+h,b+h,True),integral(a-h,b-h,True))
rounded('0.34831540',integral(a+h,b+h)*exp_neg(r+2*h,25),
        integral(a-h,b-h)*exp_neg(r-2*h,26))
print('Segre moments, zero-section scalar, normalized weighted volume and AVR checked.')
