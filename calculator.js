/* Local calculations for Atlas of Ricci Solitons. No network or storage required. */
(function () {
  'use strict';

  const toric = ['koiso-cao', 'wang-zhu'];
  const profiles = ['hamilton-cigar', 'fik', 'round-cylinder'];
  let serial = 0;

  const number = (v, places = 6) => (Math.abs(v) < 0.5 * 10 ** -places ? 0 : v)
    .toFixed(places).replace('-', '−');
  const values = rows => rows.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  function save(name, result) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(result, null, 2) + '\n'],
      { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function polygon(root, data, t) {
    const { vertices, c } = data;
    const id = 'moment-ramp-' + ++serial;
    const sums = vertices.map(([x, y]) => x + y);
    const min = Math.min(...sums), max = Math.max(...sums);
    const end = Math.max(...vertices.flat());
    const scale = 192 / (end + 1);
    const X = x => 44 + scale * (x + 1);
    const Y = y => 212 - scale * (y + 1);
    // In the Euclidean chart the gradient of x + y lies along the diagonal.
    // Use that diagonal as the gradient vector, reversing it when c < 0.
    const [a, b] = c > 0 ? [min, max] : [max, min];
    const grid = [];
    for (let i = -1; i <= end; i++) {
      grid.push(`<path d="M${X(i)} 14V218 M38 ${Y(i)}H242" stroke="${i ? '#bccbc3' : '#698077'}"/>
        <text x="${X(i)}" y="234">${i}</text><text x="28" y="${Y(i)+4}">${i}</text>`);
    }
    root.innerHTML = `<svg class="calc-map" viewBox="0 0 280 246" role="img"
        aria-label="${t('Moment polygon with potential increasing from pine to gold', '矩多边形，势函数由松绿向金黄递增')}">
      <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse"
        x1="${X(a/2)}" y1="${Y(a/2)}" x2="${X(b/2)}" y2="${Y(b/2)}">
        <stop stop-color="#176455"/><stop offset=".5" stop-color="#95b998"/>
        <stop offset="1" stop-color="#edc16c"/></linearGradient></defs>
      <polygon points="${vertices.map(([x,y]) => X(x)+','+Y(y)).join(' ')}"
        fill="url(#${id})" stroke="#1b493e" stroke-width="1.6"/>
      <g stroke-width=".75" opacity=".75">${grid.join('')}</g>
      <text x="255" y="${Y(0)+4}">x</text><text x="${X(0)}" y="11">y</text>
      ${vertices.map(([x,y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3" fill="#183c34"/>`).join('')}
      <circle class="calc-pin" r="5" fill="#15382e" stroke="white" stroke-width="2"/>
      </svg>
      <div class="calc-ramp"><span>${number(a*c,3)}</span><i></i><span>${number(b*c,3)}</span></div>
      <output class="calc-position"></output>
      <div class="calc-points">${[[0, 0], ...vertices].map(([x,y]) =>
        `<button type="button" data-xy="${x},${y}">(${x}, ${y})</button>`).join('')}</div>
      <p>${t('Point inside the polygon or select a vertex to evaluate f.', '在多边形内移动指针或选择顶点，查看势函数值。')}</p>`;
    const svg = root.querySelector('svg');
    function inspect(x, y) {
      const pin = svg.querySelector('.calc-pin');
      pin.setAttribute('cx', X(x));
      pin.setAttribute('cy', Y(y));
      root.querySelector('output').textContent =
        `f(${number(x,2)}, ${number(y,2)}) = ${number(c * (x + y), 5)}`;
    }
    function probe(event) {
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const x = (p.x - 44) / scale - 1, y = (212 - p.y) / scale - 1;
      // Both polygons are the square [-1,end]^2 intersected with min <= x+y <= max.
      if (x >= -1 && x <= end && y >= -1 && y <= end && x + y >= min && x + y <= max) inspect(x, y);
    }
    svg.addEventListener('pointermove', probe);
    svg.addEventListener('pointerdown', probe);
    root.querySelectorAll('button').forEach(button => {
      button.onclick = () => inspect(...button.dataset.xy.split(',').map(Number));
    });
    inspect(0, 0);
  }

  function surface(root, slug, t) {
    const koiso = slug === 'koiso-cao';
    root.innerHTML = `<div class="calc-head">
      <h3>${t('Moment polygon', '矩多边形')}</h3>
      <button class="calc-export" type="button">↓ ${t('Export JSON', '导出 JSON')}</button></div>
      <div class="calc-layout">
        <div class="calc-figure"></div>
        <div class="calc-data">
          <div class="calc-controls">
            <label>${t('Simpson panels per interval', '每个积分区间的 Simpson 面板数')}
              <select>${[4, 8, 32, 100, 400, 1600].map(n =>
                `<option ${n === 400 ? 'selected' : ''}>${n}</option>`).join('')}</select>
            </label>
          </div>
          <dl aria-live="polite"></dl>
        </div>
      </div>
      <details><summary>${t('Calculation and normalization', '计算方法与归一化')}</summary>
        <p>${t('Use Hall’s anticanonical polygon P. Doubling the metric gives Ric + Hess f = g/2 while preserving these reference coordinates. Write s = x + y and f = cs. The average Eᶠ uses the weight exp(−f).',
                '取 Hall 的反典范矩多边形 P。将度量放大到原来的两倍，使 Ric + Hess f = g/2，保留原多边形坐标。令 s = x + y，f = cs。Eᶠ 表示以 exp(−f) 为权的平均值。')}</p>
        <p>${koiso ? t('The slice width is 2 + s on [−1, 1].', '在 [−1, 1] 上，截面宽为 2 + s。')
                : t('The slice width is 2 − |s| on [−2, 1]. Split the integral at 0.', '在 [−2, 1] 上，截面宽为 2 − |s|，积分在 0 处分段。')}
        ${t('Each Simpson panel spans two subintervals. Newton iteration with bisection solves Eᶠ[s] = 0. The residual |Eᶠ[s]| measures the discrete equation only. Increase the panel count to check quadrature convergence.',
             '每个 Simpson 面板含两个小区间。用牛顿法结合二分法求解 Eᶠ[s] = 0。残差 |Eᶠ[s]| 只反映离散方程的求解精度，可增加面板数检查积分收敛性。')}</p>
        <p>${t('The density is e⁻² ∫ₚ exp(−f) dx dy. Since Eᶠ[f] = 0, the soliton identities give R + |∇f|² = 2 + f. Equality R = 2 + max f holds at a maximum of f. Integration by parts gives Eᶠ[|∇f|²] = Eᶠ[f²].',
               '密度为 e⁻² ∫ₚ exp(−f) dx dy。由 Eᶠ[f] = 0 和孤立子恒等式得 R + |∇f|² = 2 + f。在 f 的最大值点，R = 2 + max f。分部积分给出 Eᶠ[|∇f|²] = Eᶠ[f²]。')}</p>
        <a target="_blank" rel="noopener" href="https://arxiv.org/pdf/0902.2805#page=7">Hall, §3</a>
        · <a target="_blank" rel="noopener" href="https://arxiv.org/pdf/2105.10744#page=5">${t('Soliton identities', '孤立子恒等式')} (2.3)–(2.4)</a>
      </details>`;
    const select = root.querySelector('select');
    function update() {
      const data = window.Toric.compute(slug, Number(select.value));
      polygon(root.querySelector('.calc-figure'), data, t);
      root.querySelector('dl').innerHTML = values([
        [t('Area of P', '多边形面积'), data.area],
        [t('Coefficient c', '系数 c'), number(data.c, 10)],
        [t('Density e<sup>ν</sup>', '密度 e<sup>ν</sup>'), number(data.density, 10)],
        [t('Entropy ν', '熵 ν'), number(data.nu, 10)],
        [t('Maximum R', '最大标量曲率 R'), number(data.rMax, 10)],
        [t('Weighted mean R', '加权平均标量曲率 R'), number(data.meanR, 10)],
        [t('Weighted mean |∇f|²', '加权平均 |∇f|²'), number(data.energy, 10)],
        [t('Residual', '残差'), data.residual.toExponential(2)]
      ]);
      root.querySelector('.calc-export').onclick = () => save(slug, {
        slug, lambda: 0.5, potential: 'f = c(x+y)', coordinates: 'anticanonical',
        method: 'Simpson, n panels per smooth interval', residualDefinition: '|E_f[x+y]|',
        ...data
      });
    }
    select.onchange = update;
    update();
  }

  function profile(root, entry, t) {
    const cigar = entry.slug === 'hamilton-cigar', cylinder = entry.slug === 'round-cylinder';
    const [symbol, start, end, step, initial, parameter, equation] = cigar
      ? ['s', 0, 5, 0.01, 1, t('Distance from tip', '距顶点的测地距离'), 'R = 4 sech² s']
      : cylinder ? ['k', 2, 20, 1, 3, t('Sphere dimension', '球面维数'), 'K = 1 / [2(k − 1)]']
      : ['r', 1, 5, 0.01, 1.5, t('Radial coordinate', '径向坐标'), 'R = (2 − √2) / r²'];
    function quantities(x) {
      if (cigar) return {
        R: 4 / Math.cosh(x) ** 2, f: -2 * Math.log(Math.cosh(x)),
        gradientSquared: 4 * Math.tanh(x) ** 2, circumference: 2 * Math.PI * Math.tanh(x)
      };
      if (cylinder) return {
        K: 1 / (2 * (x - 1)), R: x / 2, radius: Math.sqrt(2 * (x - 1)), ricciSquared: x / 4
      };
      const F = (x*x - 1) * (x*x + Math.SQRT2 - 1) / (Math.SQRT2 * x**4);
      return { R: (2 - Math.SQRT2) / (x*x), f: Math.SQRT2 * x*x, gradientSquared: 2*x*x*F, F };
    }
    const labels = {
      R: t('Scalar curvature R', '标量曲率 R'), f: t('Potential f', '势函数 f'),
      gradientSquared: '|∇f|²', circumference: t('Circumference', '测地圆周长'),
      K: t('Spherical curvature K', '球面截面曲率 K'), radius: t('Sphere radius', '球面半径'),
      ricciSquared: '|Ric|²', F: 'F(r)'
    };
    const ref = entry.refs[cylinder || cigar ? 0 : 1];
    const key = cylinder ? 'K' : 'R';
    const high = quantities(start)[key];
    const X = x => 38 + (x - start) * 222 / (end - start);
    const Y = x => 148 - 125 * quantities(x)[key] / high;
    const count = cylinder ? end - start : 200;
    const points = Array.from({length: count + 1}, (_,i) => start + i * (end-start)/count);
    const marks = cylinder
      ? points.map(x => `<circle cx="${X(x)}" cy="${Y(x)}" r="2.4" fill="#176455"/>`).join('')
      : `<polyline points="${points.map(x => X(x)+','+Y(x)).join(' ')}" stroke="#176455" fill="none" stroke-width="2"/>`;
    root.innerHTML = `<div class="calc-head"><h3>${t('Curvature profile', '曲率变化')}</h3>
      <button class="calc-export" type="button">↓ ${t('Export JSON', '导出 JSON')}</button></div>
      <div class="calc-layout"><div class="calc-figure">
        <svg viewBox="0 0 280 178" role="img" aria-label="${equation}">
        <path d="M38 23H260 M38 85.5H260" stroke="#d3dbd5"/>
        <path d="M38 16V148H265" stroke="#8da39b" fill="none"/>
        <text x="18" y="27">${Number(high.toFixed(2))}</text><text x="18" y="152">0</text>
        <text x="38" y="165">${start}</text><text x="260" y="165">${end}</text>
        <text x="149" y="165">${symbol}</text>${marks}
        <line stroke="#976521" stroke-dasharray="3 3" y2="148"/>
        <circle class="calc-pin" r="5.5" stroke="white" stroke-width="1.5" fill="#c9822d"/>
        </svg><div class="calc-equation">${equation}</div>
      </div><div class="calc-data">
        <label class="calc-slider">${parameter} <output></output>
          <input type="range" min="${start}" max="${end}" step="${step}" value="${initial}">
        </label><dl aria-live="polite"></dl>
      </div></div>
      <p class="calc-note">${cylinder ? t('Take any ambient dimension n > k.', '可取任意环境维数 n > k。')
           : cigar ? t('At every distance, R + |∇f|² = 4.', '在任意距离处，R + |∇f|² = 4。')
           : t('The zero section lies at r = 1. Here r denotes the coordinate in the metric formula.', '零截面位于 r = 1。这里的 r 是度量公式中的坐标。')}
        <a href="${ref.url}" target="_blank" rel="noopener">${t('Reference', '参考文献')} ↗</a></p>`;
    const input = root.querySelector('input');
    function update() {
      const x = Number(input.value), result = quantities(x);
      root.querySelector('output').textContent = `${symbol} = ${number(x, cylinder ? 0 : 2)}`;
      root.querySelector('dl').innerHTML = values(Object.entries(result).map(([key,val]) => [labels[key], number(val)]));
      const line = root.querySelector('line'), dot = root.querySelector('.calc-pin');
      line.setAttribute('x1', X(x));
      line.setAttribute('x2', X(x));
      line.setAttribute('y1', Y(x));
      dot.setAttribute('cx', X(x));
      dot.setAttribute('cy', Y(x));
      root.querySelector('.calc-export').onclick = () => save(entry.slug, {
        slug: entry.slug, lambda: cigar ? 0 : 0.5, [symbol]: x, ...result
      });
    }
    input.oninput = update;
    update();
  }

  const has = slug => toric.includes(slug) || profiles.includes(slug);
  function mount(el, entry, zh = false) {
    if (!has(entry.slug)) { el.innerHTML = ''; return; }
    const t = (en, cn) => zh ? cn : en;
    el.innerHTML = '<section class="calc"></section>';
    if (toric.includes(entry.slug)) surface(el.firstElementChild, entry.slug, t);
    else profile(el.firstElementChild, entry, t);
  }
  window.Calculator = Object.freeze({ has, mount });
})();
