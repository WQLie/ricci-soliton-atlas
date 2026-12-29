"""Additional cohomogeneity-one checks. Run with SymPy and mpmath.
The high precision samples test the formulas, not the proofs of global extrema.
"""
import sympy as s
import mpmath as mp

def zero(q):
    assert s.factor(q) == 0, q

# Explicit steady metric. Differentiate in h=1/s, t=csch(s), D=coth(s)-h.
h,t,D=s.symbols("h t D")
E=h*h-t*t
def deriv(q):
    return -h*h*q.diff(h)-t*(h+D)*q.diff(t)+E*q.diff(D)
U,V,W=[],E/4+h*D/2,-E/4
for sign in (1,-1):
    H=(h+sign*t)/2
    inv=h*(D+h+sign*t)/2
    u=E/4+sign*t*D/2
    U.append(u)
    zero(deriv(H)+H**2+u)
    zero(deriv(H)+(2*h+D)*H-inv)
    zero(inv-H**2-V)
    zero(u+V+2*W-D*H)
zero(2*sum(U)-E)
zero(E+2*h*D-(1-D**2)-((h+D)**2-t*t-1))
z=s.Symbol("z")
for expr,a,b in zip([*U,V,W,E,D*(h+t)/2,D*(h-t)/2],
                    [4,-12,4,-12,3,3,0],[-18,45,-36,60,-15,-20,36]):
    actual=expr.subs({h:1/z,t:1/s.sinh(z),D:s.coth(z)-1/z})
    zero(s.series(actual,z,0,4).removeO()-(s.S(1)/a if a else 0)-z**2/b)
r,m=s.symbols("r m",positive=True)
pot=1-2*m/r
a=s.sqrt(pot)
zero(a*a.diff(r)-m/r**2)
zero(-(a*a.diff(r)).diff(r)-2*m/r**3)
zero(4*(2*(2*m/r**3)**2+4*(m/r**3)**2)-48*m**2/r**6)

# A general orbit with Einstein factors. Check both traces in the ODE.
for dims in [(2,2),(1,2),(2,3,4),(3,4,1,5)]:
    n=len(dims)
    H=s.symbols("H:"+str(n))
    T=s.symbols("T:"+str(n))  # Einstein constants divided by squared radii
    f,lam=s.symbols("f lam")
    xi=sum(d*q for d,q in zip(dims,H))-f
    radial=[lam+xi*q-v-q*q for q,v in zip(H,T)]
    scalar=sum(d*u for d,u in zip(dims,radial))
    twice=2*scalar
    for i,d in enumerate(dims):
        same=T[i]-(d-1)*H[i]**2
        cross=-H[i]*sum(dims[j]*H[j] for j in range(n) if j!=i)
        zero(radial[i]+same+cross-(lam-f*H[i]))
        scalar+=d*(lam-f*H[i])
        twice+=d*(same+cross)
    zero(twice-scalar)

# Kähler bundle profiles via the actual integral rather than the series.
mp.mp.dps=43
def profile(x,a,m,alpha,lam):
    y=mp.quad(lambda u:(m-2*lam*u)*(u/x)**(m-1)*mp.exp(alpha*(x-u)),[a,x])
    v=m-2*lam*x+(alpha-(m-1)/x)*y
    w=-2*lam+(alpha-(m-1)/x)*v+(m-1)*y/x**2
    A,B,C=-w/2,(y/x-v)/(2*x),(1-y/x)/x
    rho=lam-alpha*v/2
    other=lam-alpha*y/(2*x)
    R=2*(rho+(m-1)*other)
    assert abs(A+(m-1)*B-rho)+abs(B+m*C/2-other)<mp.mpf("1e-34")
    return y,v,w,rho,other,R
def changes(data):
    signs=[mp.sign(z) for z in data if abs(z)>mp.mpf('1e-32')]
    return sum(a!=b for a,b in zip(signs,signs[1:]))
for m,k in [(2,3),(3,5),(5,6)]:
    a=mp.mpf(k-m)
    for p in map(mp.mpf,['0.5','1','1.2',str(k),str(2*k)]):
        xs=[a+q*p for q in [0,mp.mpf('.01'),mp.mpf('.2'),1,3,8,20,60]]
        row=[profile(x,a,m,-1/p,mp.mpf('-.5')) for x in xs]
        assert changes(z[3] for z in row)==int(1<p<k)
        assert changes(z[4] for z in row)==int(p<1)
        assert abs(row[0][5]-(k/p-m))<mp.mpf('1e-34')
        if p==1:
            for x,z in zip(xs,row):
                assert abs(z[5]-x*(a/x)**m*mp.exp(a-x))<mp.mpf('1e-34')
    steady=[profile(a+q*m,a,m,-mp.mpf(1)/m,0) for q in [0,1,3,9,40]]
    assert all(v>0 and w<0 and rho>0 and other>=0 for y,v,w,rho,other,R in steady)
for m,k in [(3,1),(3,2),(5,4)]:
    a,b=mp.mpf(m-k),mp.mpf(m+k)
    alpha=mp.findroot(lambda u:mp.quad(lambda x:(m-x)*x**(m-1)*mp.exp(-u*x),[a,b]),(.5,1))
    assert (m-1)/b<alpha<1
    row=[profile(a+(b-a)*i/36,a,m,alpha,mp.mpf('.5')) for i in range(37)]
    assert all(z[2]<0 and z[4]>0 for z in row)
    assert abs(row[-1][1]+k)<mp.mpf('1e-34')
    assert changes(z[3] for z in row)==int(alpha*k>1)
print('Explicit, multiply warped and bundle profile checks passed.')

# Radial eigenvalue equation used to gain two powers at a conical end.
H,xi,S,L,T=s.symbols('H xi S L T')
du=T-L-xi*H
U=-du-H**2
Up=(-L-S)*H+(xi-2*H)*du+2*H*T
zero(Up+(xi-H)*U-H*(T+H**2-S))
# Ricci-flat Calabi specialization, Fubini-Study base.
q,m=s.symbols("q m")
A,B,C=m*(m-1)*q/2,-m*q/2,q
zero(A+(m-1)*B)
zero(B+m*C/2)
zero(A*m*C/2-(m-1)*B**2)
print("Radial derivative and Calabi specialization passed.")
