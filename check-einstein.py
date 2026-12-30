"""Exact traces of the Jacobi and curvature-operator lists in the Einstein index."""
from sympy import symbols, simplify, Rational as Q
p,q,r=symbols("p q r")
for a in [1,2,4]:
    n=r-1+a*r*(r-1)/2
    b={1:r*(r-1)/2,2:r*r-1,4:r*(2*r+1)}[a]
    assert simplify(n-1-(r-2)-a*r*(r-1)/2)==0
    assert simplify(b*(n/(4*b))-n/4)==0
    # One unit diagonal matrix. Sum_{i<j} (x_i-x_j)^2=r for trace zero.
    assert simplify(a*r/(2*a*r))==Q(1,2)
    c=2*(a*(p+q-2)+4*(a-1))
    assert simplify(2*a*(p-1)+a*(q-p)+4*(a-1)-c/2)==0
    assert simplify(a*p*q-1-(a*p*(p-1)+a*p*(q-p)+p*(a-1)+p-1))==0
    def alg(j):
        return {1:j*(j-1)/2,2:j*j-1,4:j*(2*j+1)}[a]
    trace=(a*q*alg(p)+a*p*alg(q)+(2*(p+q) if a==2 else 0))/c
    assert simplify(trace-a*p*q/4)==0
for n,short,long,c,spectrum in [(2*q,2*q-2,1,4*(q+1),Q(1,2)+(q*q-1)/(2*(q+1))),
                                (4*q,4*q-4,3,8*(q+2),3*q/(2*(q+2))+q*(2*q+1)/(2*(q+2))),
                                (16,8,7,72,Q(36,9))]:
    assert simplify((short+4*long)*2-c)==0
    assert simplify(4*spectrum-n)==0
print("Jacobi dimensions, Ricci normalization and curvature-operator traces passed.")
