/*
 * Atlas of Ricci Solitons — compact toric surfaces
 *
 * Browser: Toric.compute('wang-zhu', 400)
 * Node:    const { compute } = require('./toric.js')
 * CLI:     node toric.js
 *
 * P is the anticanonical moment polygon in Hall's coordinates, with
 * primitive facet constants -1. Its weighted barycentre vanishes at the
 * soliton coefficient. See S. J. Hall, §3, especially Corollary 3.2:
 * https://arxiv.org/pdf/0902.2805#page=7
 *
 * We report curvature for Ric + Hess f = g/2. This doubles Hall's metric
 * (Ric + Hess f = g) while retaining the same potential, polygon coordinates
 * and scale-invariant entropy. Take E_f[f] = 0, where E_f denotes expectation
 * for the probability measure proportional to exp(-f) dV.
 *
 * Results are floating-point approximations. The residual below only
 * measures cancellation in the discretized weighted barycentre condition.
 */
(function () {
  'use strict';

  // With s = x + y, the change from (x,y) to (x,s) has unit Jacobian.
  // At fixed s the x interval has width 2+s for Koiso–Cao and 2-|s|
  // for Wang–Zhu. Split at the corner s = 0 to keep each integrand smooth.
  const surfaces = {
    'koiso-cao': {
      vertices: [[0, -1], [2, -1], [-1, 2], [-1, 0]],
      breaks: [-1, 1],
      width: s => 2 + s
    },
    'wang-zhu': {
      vertices: [[-1, -1], [1, -1], [1, 0], [0, 1], [-1, 1]],
      breaks: [-2, 0, 1],
      width: s => 2 - Math.abs(s)
    }
  };

  // M_j = integral_P s^j exp(-cs) dx dy, j = 0,1,2.
  // Composite Simpson quadrature with n panels (2n subintervals) on
  // each smooth piece. Compensated sums help near the zero of M_1.
  function moments({ breaks, width }, c, n) {
    const sums = [0, 0, 0];
    const correction = [0, 0, 0];
    for (let k = 1; k < breaks.length; k++) {
      const a = breaks[k - 1], b = breaks[k], h = (b - a) / (2 * n);
      for (let i = 0; i <= 2 * n; i++) {
        const s = i === 2 * n ? b : a + h * i;
        const w = (i === 0 || i === 2 * n) ? 1 : (i % 2 ? 4 : 2);
        let term = h * w / 3 * width(s) * Math.exp(-c * s);
        for (let j = 0; j < 3; j++) {
          const adjusted = term - correction[j];
          const next = sums[j] + adjusted;
          correction[j] = (next - sums[j]) - adjusted;
          sums[j] = next;
          term *= s;
        }
      }
    }
    return sums;
  }

  function compute(slug, n = 400) {
    if (typeof slug !== 'string' || !Object.prototype.hasOwnProperty.call(surfaces, slug)) {
      throw new RangeError('Expected koiso-cao or wang-zhu');
    }
    if (!Number.isInteger(n) || n < 2 || n > 1000000) {
      throw new RangeError('Use an integer from 2 to 1000000 for the panel count');
    }

    const model = surfaces[slug];
    let c = 0, lo = -2, hi = 2;
    let [m0, m1, m2] = moments(model, c, n);
    // Shoelace formula. Both polygons have counterclockwise lattice vertices.
    const area = model.vertices.reduce((sum, [x, y], i, vertices) => {
      const [u, v] = vertices[(i + 1) % vertices.length];
      return sum + x * v - y * u;
    }, 0) / 2;

    // Symmetry gives f = cs. The equation M_1(c) = 0 has a unique
    // root since M_1' = -M_2 < 0. Both roots lie in (-2,2).
    for (let step = 0; Math.abs(m1) > 8 * Number.EPSILON * m0; step++) {
      if (step >= 60) throw new Error('Weighted barycentre solve did not converge');
      if (m1 > 0) lo = c;
      else hi = c;
      const candidate = c + m1 / m2;
      c = candidate > lo && candidate < hi ? candidate : (lo + hi) / 2;
      [m0, m1, m2] = moments(model, c, n);
    }

    // In real dimension four the trace and Hamilton identities give
    // R + Δf = 2 and R + |∇f|² = 2 + f for the above centering.
    // See https://arxiv.org/pdf/2105.10744#page=5, equations (2.3)–(2.4).
    // Thus Δ_f f = -f and E_f[|∇f|²] = E_f[f²] by integration by parts.
    // R attains 2 + max f at a maximum of f, where the gradient vanishes.
    const energy = c * c * m2 / m0;
    const maxF = Math.max(...model.vertices.map(([x, y]) => c * (x + y)));
    const nu = Math.log(m0) - 2;
    return {
      c, density: Math.exp(nu), nu, rMax: 2 + maxF, meanR: 2 - energy,
      energy, residual: Math.abs(m1) / m0, area,
      vertices: model.vertices.map(point => point.slice()), n
    };
  }

  const Toric = Object.freeze({ compute });
  if (typeof window !== 'undefined') window.Toric = Toric;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Toric;
    if (typeof require === 'function' && require.main === module) {
      const output = {};
      for (const slug of Object.keys(surfaces)) output[slug] = compute(slug);
      console.log(JSON.stringify(output, null, 2));
    }
  }
})();
