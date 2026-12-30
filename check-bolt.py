"""Symbolic identities and independent profile tests for the three bolt families.
Run with Python, SymPy and mpmath. The sign arguments in the entries are analytic.
"""
from itertools import product
import sympy as s
import mpmath as mp

m,z,A,B,C,x,Y,P,a,lam,u,q = s.symbols('m z A B C x Y P a lam u q')
l=m-1
def check(t):
    assert s.cancel(t)==0, t

# P=Y'. Differentiate the first order ODE before eliminating Y'.
rhs=m-2*lam*x-(l/x+a)*Y
dx=lambda t:s.diff(t,x)+P*s.diff(t,Y)+dxP*s.diff(t,P)
dxP= -2*lam+l*Y/x**2-(l/x+a)*P
aa,bb,cc=-dxP/2,(Y-x*P)/(2*x**2),(x-Y)/x**2
check(x*dx(aa)+(l+a*x)*aa-2*l*bb)
check(x*dx(bb)-aa+2*bb)
check(x*dx(cc)+cc-2*bb)
check((aa-m*cc/2-(2-m-a*x)*bb).subs(P,rhs))
d,g=A-2*B,C-2*B
dot=lambda t: sum(s.diff(t,k)*r for k,r in
                   [(A,-(l+z)*A+2*l*B),(B,d),(C,-g),(z,z)])
check(dot(dot(A)).subs(B,(l+z)*A/(2*l))+3*z*A)
H=A*u**2+4*B*u*(1-u)+C*(1-u)**2
check((dot(H)-d*u*(3-(m+2)*u)+z*A*u**2).subs(C,2*B+d*u/(1-u)))
check(H.subs(u,g/(d+g))-(A*C-4*B**2)/(A+C-4*B))
J=A*u**2-2*B*u*(1-u)+C*(1-u)**2
check(J.subs(u,(C+B)/(A+C+2*B))-(A*C-B**2)/(A+C+2*B))
check((dot(B/C)-m/2-(1-m-z)*B/C+2*(B/C)**2).subs(A,m*C/2+(2-m-z)*B))
e=l/q
check((2*m/(2*e)-(m-1+z)-e-(1/e-1)).subs(z,q-e-m+2))
check((1/e-1-z/(q+e)-(1-e)**2*q/(e*(q+e))).subs(z,q-e-m+2))

mp.mp.dps=62
ex=mp.exp
def test(m,k,p,kind):
    a=mp.mpf(m-k if kind=='K' else k-m if kind=='E' else p)
    la=mp.mpf(dict(K=1,E=-1,C=0)[kind])/2
    if kind=='K':
        b=m+k
        def moment(t):return mp.quad(lambda x:(m-x)*x**(m-1)*ex(-t*x),[a,b])
        al=mp.findroot(moment,(mp.mpf(m-1)/m,1))
        assert (m-1)/mp.mpf(m)<al<m*(m-1)/(a*b)
    else: al=-1/mp.mpf(p if kind=='E' else m)
    A0,C0,D0=la+k*((m-1)/a-al)/2,1/a,k/(2*a)
    M=m*C0/2
    upper=(A0+M+mp.sqrt((A0-M)**2+4*(m-1)*D0**2))/2
    low=min(-D0/2,(A0*C0-4*D0**2)/(A0+C0+4*D0))
    high=max(A0,C0) if D0<=max(A0,C0) else (D0**2-A0*C0)/(2*D0-A0-C0)
    tol=mp.mpf('1e-35')
    if kind!='E' or p<=1:assert low==-D0/2
    if (m,k,p,kind)==(2,4,8,'E'):
        assert abs(low+mp.mpf(29)/42)<tol and abs(high-mp.mpf(5)/6)<tol
    # Exact antiderivative polynomial of (m-2 lambda x)x^(m-1) exp(-alpha x)
    h=[mp.mpf(0)]*(m+2)
    for j in reversed(range(m+1)):
        h[j]=((j+1)*h[j+1]+(2*la if j==m else -m if j==m-1 else 0))/al
    poly=lambda x:mp.polyval(h[::-1],x)
    def vals(x):
        Y=(poly(x)-ex(al*(x-a))*poly(a))/x**(m-1)
        P=m-2*la*x-((m-1)/x-al)*Y
        A=la+(((m-1)/x-al)*P-(m-1)*Y/x**2)/2
        B=(Y/x-P)/(2*x)
        C=(1-Y/x)/x
        M=m*C/2
        spread=mp.sqrt((A-M)**2+4*(m-1)*B**2)
        l1,l2=(A+M-spread)/2,(A+M+spread)/2
        assert -D0-tol<=min(B,C/2,l1) and max(B,C/2,l2)<=upper+tol,(m,k,p,x,A,B,C)
        if kind!='E' or p<=1:assert l1>=-tol
        else:assert B<0
        if kind=='E':
            assert P>0
            for rho in [(P/p-1)/2,(Y/x/p-1)/2]:
                assert -mp.mpf('.5')-tol<=rho<=max(0,(mp.mpf(k)/p-1)/2)+tol
        # Test the angular edges including their interior vertices
        for t in (4*B,-2*B) if B<=0 else (2*B,-4*B):
            pts=[0,1]
            if A+C!=t:pts+=[(C-t/2)/(A+C-t)]
            for v in pts:
                if 0<=v<=1:
                    K=A*v*v+t*v*(1-v)+C*(1-v)**2
                    assert low-tol<=K<=high+tol,(m,k,p,K)
        return l1,l2
    if kind=='K': radii=[a+2*k*mp.mpf(i)/48 for i in range(49)]
    else:radii=[a]+[a+mp.mpf(2)**(mp.mpf(i)/3) for i in range(-20,54)]
    spectra=[vals(x) for x in radii]
    if kind=='E' and p>1:
        for branch in zip(*spectra):
            signs=[v>0 for v in branch if abs(v)>tol]
            assert signs==sorted(signs,reverse=True) and not signs[-1]
    return len(radii)
samples=[(2,4,8,'E')]+[(m,k,0,'K') for m in range(2,9) for k in range(1,m)]
samples+=[(m,m,a,'C') for m,a in product([2,3,6],[.125,1,20])]
samples+=[(m,m+h,p,'E') for m,h,p in product([2,3,4,7],[1,4,19],[.1,.8,1,1.01,2,20,1000])]
print('Bolt checks:',len(samples),'profiles,',sum(test(*s) for s in samples),'radii. Symbolic identities passed.')

