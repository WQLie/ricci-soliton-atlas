"""Checks for ode-bundles.js. A numerical sample does not prove global extrema."""
import sympy as sy
import mpmath as mp

def zero(x):
    assert sy.factor(x)==0, x

# Operator traces and bisectional contractions in the parallel case.
F,H,r,x,lam,c=sy.symbols("F H r x lam c")
for dims in [(1,), (2,3), (1,1,4), (1,1,2,3)]:
    h=sy.symbols("h:"+str(len(dims)))
    m=1+sum(dims)
    H=sum(d*q for d,q in zip(dims,h))
    Q=sum(d*q*q for d,q in zip(dims,h))
    F1=r-lam*x+(c-H)*F
    F2=-lam+(c-H)*F1+Q*F
    A=-F2
    B=[-F1*t+F*t*t for t in h]
    zero(A+sum(d*b for d,b in zip(dims,B))-(lam-c*F1))
    trace=A
    for i,(d,t) in enumerate(zip(dims,h)):
        intrinsic=lam+t*(r-lam*x)
        M=intrinsic-(d+1)*F*t*t
        pair=-F*t*(H-d*t)
        zero(B[i]+M+pair-(lam-c*F*t))
        # For a KE metric the intrinsic total operator trace equals d*p.
        trace+=M+(d-1)*intrinsic-(d*d-1)*F*t*t+2*d*B[i]+d*pair
    zero(trace-(m*lam-c*(r-lam*x+c*F)))
    assert m*(m-1)+sum(d*d-1 for d in dims)+1+len(dims)+2*sum(dims)+sum(
        d*(m-1-d) for d in dims)==m*(2*m-1)
    # The two differential identities used in the concavity argument.
    T=sum(d*t**3 for d,t in zip(dims,h))/Q
    def diff(z):
        return z.diff(x)+z.diff(F)*F1-sum(z.diff(t)*t*t for t in h)
    w=F1/F
    zero(diff(F2)-(c-H)*F2-2*F*Q*(w-T))
    zero(diff(w-T)+(w+T)*(w-T)-F2/F-3*(sum(d*t**4 for d,t in zip(dims,h))/Q-T*T))
print('Trace, dimension and concavity identities checked.')

mp.mp.dps=40
half=mp.mpf('0.5')
# Compact Dancer--Wang data. Direct quadrature from the left endpoint.
for m,a,ts,guess,expected in [
    (5,1,[-8,-8,1,1],'.3','4.21263240'),
    (7,1,[2]*6,'1.5','2.82386919'),
    (7,2,[0,-8]+[2]*4,'.7','4.11216326')]:
    X=4*a
    P=lambda x: mp.fprod([x+j for j in ts])
    moment=lambda u:mp.quad(lambda x:(a-x/2)*mp.exp(-u*x)*P(x),[0,X])
    alpha=mp.findroot(moment,mp.mpf(guess))
    assert mp.sign(moment(half)*P(1))==mp.sign(half-alpha)
    def profile(x):
        f=mp.quad(lambda v:(a-v/2)*mp.exp(-alpha*v)*P(v),[0,x])*mp.exp(alpha*x)/P(x)
        u=sum(1/(x+t) for t in ts)
        q=sum(1/(x+t)**2 for t in ts)
        y=a-x/2-(u-alpha)*f
        z=-half-(u-alpha)*y+q*f
        return f,y,z
    for j in range(1,20):
        f,y,z=profile(mp.mpf(j)*X/20)
        assert f>0 and abs(y)<1 and z<0
    if alpha>half:
        v=mp.findroot(lambda x:half-alpha*profile(x)[1],(.3,1))
        lo=m-2*a*alpha+alpha*v-2*alpha**2*profile(v)[0]
    else:
        v,lo=0,m-2*a*alpha
    assert abs(lo-mp.mpf(expected))<mp.mpf('5e-9')
    print('Compact lower endpoint at',mp.nstr(v,11),'range',mp.nstr(lo,11),mp.nstr(m+2*a*alpha,11))

# Noncompact weighted moment, including unequal shifts and higher rank.
for ts in [[2,2],[2,2,2],[0,2,2],[0,0,1,4,8],[1,3,7]]:
    m=len(ts)+1
    rank=ts.count(0)+1
    P=lambda x:mp.fprod(x+t for t in ts)
    coefficients=[1]
    for t in ts:
        coefficients=[i*t+j for i,j in zip(coefficients+[0],[0]+coefficients)]
    def moment(c):
        return sum(z*mp.factorial(j)*(rank-(j+1)*half/c)/c**(j+1)
                   for j,z in enumerate(coefficients))
    alpha=mp.findroot(moment,(half,m*half/rank),solver='bisect',tol=mp.mpf('1e-32'),maxsteps=150)
    L=half/alpha
    C=(m*L-rank)/alpha
    assert 0<C<L*sum(ts)/len(ts)
    for x in map(mp.mpf,['.01','.25','1','5','20']):
        f=mp.quad(lambda t:(rank-half*t)*P(t)*mp.exp(alpha*(x-t)),[0,x])/P(x)
        v=rank-x/2+(alpha-sum(1/(x+t) for t in ts))*f
        assert 0<f-L*x<C and L<v<1
print('Noncompact moment samples checked.')

# Maschler--Ream negative operator from moments.
for d in [1,2,5]:
    for y in [mp.mpf('0.5'),mp.mpf('7')]:
        p=lambda x:x*x/2*mp.quad(lambda t:(1-t)**(d+1)*mp.exp(-t*x/2),[0,1])
        h=lambda j:mp.quad(lambda t:t**j*(1-t)**(d+1-j)*mp.exp(-t*y/2),[0,1])/2
        assert abs(mp.diff(p,y)-y/2+(d/y+half)*p(y))<mp.mpf('1e-34')
        assert abs(mp.diff(p,y,2)-d*(d+1)*h(2))<mp.mpf('1e-34')
        assert abs(mp.diff(lambda x:p(x)/x,y)-(d+1)*h(1))<mp.mpf('1e-34')
print('Heisenberg moment checks passed.')

# Expanding direct sums, including both critical cases D=0.
for k,h,v in [(1,2,1),(2,2,2),(3,3,5),(1,2,6)]:
    m=k+h
    kappa=k-mp.mpf(h*v)/(2*(m-1))
    critical=[] if kappa<=0 else [mp.mpf(m)/(2*kappa)]
    for u in [mp.mpf('.3'),half,mp.mpf('.9'),mp.mpf('2.5'),mp.mpf(6)]+critical:
        L=half/u
        C=(k-m*L)/u
        D=(m-1)*(m*L-kappa)/u**2
        signs=[[],[],[]]
        P=lambda t:t**(k-1)*(t+v)**h
        for x in map(mp.mpf,['.001','.25','1','3','8','25','90','250']):
            F=mp.quad(lambda t:(k+t/2)*mp.exp(-u*(x-t))*P(t),[0,x])/P(x)
            F1=k+x/2-(u+(k-1)/x+h/(x+v))*F
            for seq,val in zip(signs,[F1-L,F-L*(x+v),F-L*x]):
                if abs(val)>mp.mpf('1e-24'):seq.append(mp.sign(val))
            if abs(D)<mp.mpf('1e-30') and k==1:
                assert abs(F-L*x-L*v*(1-mp.exp(-u*x)*(v/(x+v))**h))<mp.mpf('1e-32')
        if D<mp.mpf('1e-30'):assert min(signs[0])>0
        if u<=half:assert max(signs[0])<0
        if C<=L*v:assert max(signs[1])<0
        for seq in signs:assert sum(i!=j for i,j in zip(seq,seq[1:]))<=1
print('Expanding branch samples checked.')
