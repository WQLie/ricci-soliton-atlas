"""Exact checks of the supplementary axis signs in three atlas records.

Use only the weighted moment equations. In rank two the expectation of each
coordinate is increasing in the other rate by negative conditional covariance.
Opposite face signs therefore follow from the two diagonal corners.
"""
from fractions import Fraction as Q
from math import factorial
from collections import defaultdict


def verify(name, rows, integers, floors, expected):
    c = {(0, 0): 1}
    for n, b, a, d in rows:
        for _ in range(n):
            z = defaultdict(int)
            for (i, j), w in c.items():
                z[i, j] += b*w
                z[i+1, j] += a*w
                z[i, j+1] += d*w
            c = z

    def moment_floors(x, y):
        hx = hy = Q(0)
        for (i, j), value in c.items():
            w = value*factorial(i)*factorial(j)/(x**i*y**j)
            hx += w*(i+1-x)
            hy += w*(j+1-y)
        return hx//1, hy//1

    lo = [Q(i, 100) for i in integers]
    hi = [t + Q(1, 100) for t in lo]
    assert (moment_floors(*lo), moment_floors(*hi)) == floors
    for x in (lo[0], hi[0]):
        for y in (lo[1], hi[1]):
            f, g = moment_floors(x, y)
            assert (f > 0 if x == lo[0] else f < 0)
            assert (g > 0 if y == lo[1] else g < 0)
    m = sum(n for n, *_ in rows) + 2
    low, high = m-sum(hi), m-sum(lo)
    signs = []
    for a in range(2):
        s = ''
        for row in rows:
            k = Q(row[1], row[2+a])
            s += '+' if k*lo[a] > high else '-' if k*hi[a] < low else '?'
        signs.append(s)
    assert signs == expected
    print(name, 'A0 in', (low, high), 'horizontal signs on distant axes', signs)


if __name__ == '__main__':
    verify('li-quadrics-20', [(5,1,2,1), (3,1,1,2)], [410,366],
           ((9,2), (-10,-19)), ['-+', '+-'])
    verify('li-vertical-32', [(6,2,4,1), (8,1,3,5)], [698,616],
           ((1146671,4717141), (-10795872,-7584356)), ['+-', '+-'])
    verify('li-quadrics-34', [(8,2,4,1), (7,1,3,4)], [803,554],
           ((8018761,623591), (-6643888,-24826257)), ['+-', '+-'])
