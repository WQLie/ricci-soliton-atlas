"""Compact horospherical examples. Exact moment tests and numerical scalar ranges."""
import mpmath as m
import sympy as S

t=S.symbols("t")
examples=[
 ("B(n), n=3",3,2,9,(2-t)*(3+t)**2*(8+t)**3,0.386543),
 ("B3",3,4,9,(3+t)**2*(4-t)**3*(10+t),0.100090),
 ("C(n), n=k=2",2,2,5,(2+t)*(2-t)*(6-t),-0.169395),
 ("F4",3,3,23,(9-t*t)**2*(9+t)**7*(15+t)**2*(21+t)**2,1.016468),
 ("G2",2,2,7,(4-t*t)*(4-t)*(10-t)*(6-t),-0.529383)]
m.mp.dps=40
for label,a,b,N,D,seed in examples:
    assert S.degree(D,t)<=N-1
    # Sign of integral at c = +/- 1 using rational Taylor bounds on exp(a+b).
    def sign(c):
        P=S.Poly(t*D,t)
        Q=-sum((P.diff((t,i)).as_expr()/c**(i+1) for i in range(P.degree()+1)),S.S.Zero)
        assert S.expand(Q.diff(t)-c*Q-t*D)==0
        h=a+b
        lo=sum(S.Rational(h**i,S.factorial(i)) for i in range(91))
        hi=lo+2*S.Rational(h**91,S.factorial(91))
        u,v=Q.subs(t,-a),Q.subs(t,b)
        values=[v-u*z if c==1 else v*z-u for z in (lo,hi)]
        assert values[0]*values[1]>0
        return S.sign(values[0])
    assert sign(-1)>0 and sign(1)==(1 if label=='F4' else -1)
    f=S.lambdify(t,D,'mpmath')
    def integral(x,c):
        return m.quad(lambda y:y*f(y)*m.exp(-c*y),[-a,x])
    c=m.findroot(lambda z:integral(b,z),seed)
    assert abs(c-seed)<0.00000051
    F=lambda x:-integral(x,c)*m.exp(c*x)/f(x)
    ends=[N-a*c,N+b*c]
    if c>1:
        x=m.findroot(lambda x:m.diff(F,x)-1/c,(-2.99,-2.8))
        assert -a<x<b
        print("interior minimum at",m.nstr(x,12))
        ends.append(N+c*x-c*c*F(x))
    print(label, *(m.nstr(v,13) for v in [c,min(ends),max(ends)]))
