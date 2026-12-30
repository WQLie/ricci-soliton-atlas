"""Symbolic checks for the degree comparison, triaxial sign change and bolt jets.
The existence and barrier arguments are given in the corresponding atlas records.
"""
import sympy as sy
def zero(z):
    assert sy.factor(z)==0, sy.factor(z)

X,Y,t,B,v,k=sy.symbols('X Y t B v k', positive=True)
xi=X+2*Y+v
A=(2*Y+v)*X-2*t**2
U=(xi-Y)*Y-4*B+2*t**2
vel={X:2*t**2-xi*X,Y:4*B-2*t**2-xi*Y,t:t*(X-2*Y),B:-2*Y*B,v:A+2*U}
def dt(f):
    return sum(sy.diff(f,y)*dy for y,dy in vel.items())

x=t**2/B
j=t*(X-Y)/(k*B)
w=Y/(k*t)
L=(2*Y+v)/(k*t)
e=1/k**2
Z=2*j+x*L
zero(dt(x)-2*k*t*j)
zero(dt(j)+dt(x)*(L/2+2*e*(1-x)/j))
zero(dt(L)-dt(x)*(w*(L-w)-e)/j)
zero(2*x*j*dt(w)-dt(x)*(e*(4-2*x)-Z*w))
zero(dt(Z)/dt(x)+4*e*(1-x)/j-x*(w*(L-w)-e)/j)
zero(A+2-B*(k**2*L*j+2-2*x)-(2-2*B+(2*Y+v)*Y))
x,e=sy.symbols('x e')
c=sy.Rational(1,2)+2*e
alpha=2*e+(c+(1-4*e)/(1-2*e))/2
zero(sy.diff(alpha,e)-3+1/(1-2*e)**2)
zero(alpha.subs(e,sy.Rational(1,9))-sy.Rational(79,84))
J=1-3*x/4
zero((6-4*x)*(3*J/2-e*x/2)-9*J**2-x*(3*J/4-e*(3-2*x)))
print('High-degree ODE, comparison constants and determinant checked.')

a,b,c,X,Y,Z,v=sy.symbols('a b c X Y Z v')
xi=X+Y+Z+v
r1,r2,r3=[(i**2-(h-l)**2)/2 for i,h,l in ((a,b,c),(b,c,a),(c,a,b))]
vel={a:a*(X-Y-Z),b:b*(Y-X-Z),c:c*(Z-X-Y),X:r1-xi*X,Y:r2-xi*Y,Z:r3-xi*Z}
F=(b-a)/c
m=(Y-Z)/(b-c)
k=(X-Y)/(b-a)
G=Y-Z-a*k
zero(2*(r2+r3-r1)-((b-c)**2+2*(b+c)*a-3*a**2))
zero(dt(F)-2*F*G)
zero(dt(m)-(b+c-a)+(Y+Z+v)*m+(b+c)*m**2)
zero(dt(k)+(b+a-c)+(X+Y+v)*k-(b+a)*k**2)
zero(dt(G)-(a**2+b**2-c**2-2*a*b*k**2)+xi*G)
zero(dt(k).subs(X,Y+(b-a))-(c-(b-a)-2*Y-v))
print('Triaxial orbit identities and all three boundary derivatives checked.')

s,w,u,b=sy.symbols('s w u b')
P=4/b**2+2*w**2
coef=u*(w**2-4/b**2-u)/2
p=u+coef*s**2
v=u*s+coef*s**3/3
X=1/s-(P+u)*s/3
Y=w+2*s/b**2
Z=-w+2*s/b**2
def jet(f):
    return sy.series(f,s,0,3).removeO()
zero(jet(p+v*(X+Y+Z+v)-2*u))
zero(jet(p**2+v**2*(X**2+Y**2+Z**2))-2*u**2-4*u*coef*s**2)
zero(jet(v*Z).subs(s,b**2*w/4)+u*b**2*w**2/8)
print('Triaxial Ricci and squared norm jets checked.')

