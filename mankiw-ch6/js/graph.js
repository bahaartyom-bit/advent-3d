// Market graph engine: draws linear supply-and-demand diagrams as SVG.
// Model (quantity as a function of price, like Mankiw's Problem 10):
//   Demand  Qd = a - b*P
//   Supply  Qs = c + d*P      (or a vertical supply at vertQ)
// Optional policies: ceiling, floor, tax (on sellers or buyers), a supply shift (shiftC).
const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

function fmt(x, digits = 2) {
  if (x == null || !isFinite(x)) return '—';
  const r = Math.round(x * 100) / 100;
  if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
  return r.toFixed(digits);
}

function money(x, cur = '$') {
  if (x == null || !isFinite(x)) return '—';
  const a = Math.abs(x), r = Math.round(a * 100) / 100;
  const body = Number.isInteger(r) ? r.toLocaleString('en-US') : r.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (x < 0 ? '−' : '') + cur + body;
}

function solveMarket(s) {
  const r = {};
  const vert = s.vertQ != null;
  const Qd = P => s.a - s.b * P;
  const supC = s.shiftC != null ? s.shiftC : s.c;
  const Qs0 = P => (vert ? s.vertQ : s.c + s.d * P);
  const Qs = P => (vert ? s.vertQ : supC + s.d * P);
  r.Qd = Qd; r.Qs = Qs;
  if (vert) { r.P = (s.a - s.vertQ) / s.b; r.Q = s.vertQ; }
  else { r.P = (s.a - s.c) / (s.b + s.d); r.Q = Qd(r.P); }
  if (s.shiftC != null) { r.P2 = (s.a - s.shiftC) / (s.b + s.d); r.Q2 = Qd(r.P2); }
  r.Peq = s.shiftC != null ? r.P2 : r.P;
  r.Qeq = s.shiftC != null ? r.Q2 : r.Q;
  if (s.ceiling != null) {
    r.cBind = s.ceiling < r.Peq - 1e-9;
    r.cQd = Math.max(0, Qd(s.ceiling)); r.cQs = Math.max(0, Qs(s.ceiling));
    r.cShort = r.cBind ? r.cQd - r.cQs : 0;
    r.cTraded = r.cBind ? r.cQs : r.Qeq;
    r.cPrice = r.cBind ? s.ceiling : r.Peq;
    // highest price a buyer would pay for the last unit actually supplied
    r.cBlack = r.cBind ? (s.a - r.cQs) / s.b : r.Peq;
  }
  if (s.floor != null) {
    r.fBind = s.floor > r.Peq + 1e-9;
    r.fQd = Math.max(0, Qd(s.floor)); r.fQs = Math.max(0, Qs(s.floor));
    r.fSurplus = r.fBind ? r.fQs - r.fQd : 0;
    r.fTraded = r.fBind ? r.fQd : r.Qeq;
    r.fPrice = r.fBind ? s.floor : r.Peq;
  }
  if (s.tax) {
    const t = s.tax;
    if (vert) { r.Pb = r.P; r.Ps = r.P - t; r.Qt = s.vertQ; }
    else { r.Pb = (s.a - s.c + s.d * t) / (s.b + s.d); r.Ps = r.Pb - t; r.Qt = Qd(r.Pb); }
    r.rev = t * r.Qt;
    r.dwl = 0.5 * t * (r.Q - r.Qt);
    r.buyerBurden = r.Pb - r.P;
    r.sellerBurden = r.P - r.Ps;
    r.buyerShare = t ? r.buyerBurden / t : 0;
  }
  r.Ed = s.b * r.P / r.Q;
  r.Es = vert ? 0 : s.d * r.P / r.Q;
  r.Qs0 = Qs0;
  return r;
}

function drawMarket(svg, s) {
  const W = 560, H = 400, m = { l: 62, r: 26, t: 20, b: 50 };
  const cur = s.cur || '$';
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.innerHTML = '';
  const X = q => m.l + (q / s.qmax) * (W - m.l - m.r);
  const Y = p => H - m.b - (p / s.pmax) * (H - m.t - m.b);
  const r = solveMarket(s);
  const gShade = svgEl('g', {}, svg);
  const gAxes = svgEl('g', { class: 'axes' }, svg);
  const gGuide = svgEl('g', { class: 'guide' }, svg);
  const gCurve = svgEl('g', {}, svg);
  const gMark = svgEl('g', {}, svg);
  const yTicks = [], xTicks = [];

  // axes
  svgEl('line', { x1: m.l, y1: H - m.b, x2: W - m.r + 6, y2: H - m.b, class: 'axis' }, gAxes);
  svgEl('line', { x1: m.l, y1: H - m.b, x2: m.l, y2: m.t - 6, class: 'axis' }, gAxes);
  const xl = svgEl('text', { x: W - m.r, y: H - 12, class: 'axlab', 'text-anchor': 'end' }, gAxes);
  xl.textContent = s.xLabel || 'Quantity';
  const yl = svgEl('text', { x: m.l + 6, y: m.t + 4, class: 'axlab' }, gAxes);
  yl.textContent = s.yLabel || 'Price';
  const o = svgEl('text', { x: m.l - 8, y: H - m.b + 16, class: 'tick', 'text-anchor': 'end' }, gAxes);
  o.textContent = '0';

  function curve(fnQ, cls, label, labelEnd) {
    const pts = [];
    for (let i = 0; i <= 400; i++) {
      const P = (s.pmax * i) / 400;
      const Q = fnQ(P);
      if (Q >= -1e-9 && Q <= s.qmax + 1e-9 && P <= s.pmax) pts.push([X(Q), Y(P)]);
    }
    if (pts.length < 2) return;
    svgEl('polyline', { points: pts.map(p => p.join(',')).join(' '), class: cls }, gCurve);
    if (label) {
      const p = labelEnd === 'low' ? pts[0] : pts[pts.length - 1];
      const t = svgEl('text', { x: p[0] - (labelEnd === 'low' ? 12 : 8), y: p[1] + (labelEnd === 'low' ? -12 : (p[1] < m.t + 20 ? 22 : -8)), class: 'clab ' + cls, 'text-anchor': 'end' }, gCurve);
      t.textContent = label;
    }
  }
  function vline(q, cls, label) {
    svgEl('line', { x1: X(q), y1: Y(0), x2: X(q), y2: Y(s.pmax), class: cls }, gCurve);
    if (label) { const t = svgEl('text', { x: X(q) + 6, y: Y(s.pmax) + 14, class: 'clab ' + cls }, gCurve); t.textContent = label; }
  }
  function guide(q, p, labP, labQ, prio = 1) {
    if (q < 0 || p < 0 || q > s.qmax || p > s.pmax) return;
    svgEl('line', { x1: m.l, y1: Y(p), x2: X(q), y2: Y(p), class: 'dash' }, gGuide);
    svgEl('line', { x1: X(q), y1: Y(p), x2: X(q), y2: H - m.b, class: 'dash' }, gGuide);
    if (labP !== false) yTicks.push([p, labP || cur + fmt(p), prio]);
    if (labQ !== false) xTicks.push([q, labQ || fmt(q), prio]);
  }
  function dot(q, p, cls = 'dot') {
    if (q < 0 || p < 0 || q > s.qmax || p > s.pmax) return;
    svgEl('circle', { cx: X(q), cy: Y(p), r: 5, class: cls }, gMark);
  }
  function note(x, y, text, cls = 'note', anchor = 'start') {
    const t = svgEl('text', { x, y, class: cls, 'text-anchor': anchor }, gMark);
    t.textContent = text;
  }
  function hband(q1, q2, p, text, cls) {
    const y = Y(p) - 12;
    const a = X(Math.min(q1, q2)), b = X(Math.max(q1, q2));
    svgEl('line', { x1: a, y1: y, x2: b, y2: y, class: cls }, gMark);
    svgEl('line', { x1: a, y1: y - 5, x2: a, y2: y + 5, class: cls }, gMark);
    svgEl('line', { x1: b, y1: y - 5, x2: b, y2: y + 5, class: cls }, gMark);
    note((a + b) / 2, y - 7, text, 'note strong', 'middle');
  }

  // shading first
  if (s.tax && s.showRev) {
    svgEl('rect', { x: m.l, y: Y(r.Pb), width: X(r.Qt) - m.l, height: Y(r.Ps) - Y(r.Pb), class: 'shade-rev' }, gShade);
    const hgt = Y(r.Ps) - Y(r.Pb);
    if (hgt > 24) note(m.l + (X(r.Qt) - m.l) / 2 - 20, (Y(r.Pb) + Y(r.Ps)) / 2 + 4, 'Tax revenue', 'note inv', 'middle');
    else note(m.l + 8, Y(r.Ps) + 18, 'Tax revenue (shaded)', 'note inv');
  }
  if (s.tax && s.showDWL && r.Q > r.Qt) {
    svgEl('polygon', { points: [[X(r.Qt), Y(r.Pb)], [X(r.Qt), Y(r.Ps)], [X(r.Q), Y(r.P)]].map(p => p.join(',')).join(' '), class: 'shade-dwl' }, gShade);
  }
  if (s.showBill) {
    const w = s.floor != null && r.fBind ? s.floor : r.Peq;
    const L = s.floor != null && r.fBind ? r.fQd : r.Qeq;
    svgEl('rect', { x: m.l, y: Y(w), width: X(L) - m.l, height: Y(0) - Y(w), class: 'shade-rev' }, gShade);
    note(m.l + 8, Y(0) - 12, s.billLabel || 'Total wage bill', 'note inv');
  }
  if (s.govBuy && s.floor != null && r.fBind) {
    svgEl('rect', { x: X(r.fQd), y: Y(s.floor), width: X(r.fQs) - X(r.fQd), height: Y(0) - Y(s.floor), class: 'shade-dwl' }, gShade);
    note((X(r.fQd) + X(r.fQs)) / 2, (Y(s.floor) + Y(0)) / 2 + 4, 'Taxpayers pay', 'note strong', 'middle');
  }

  // curves
  const lab = s.labels || {};
  if (s.vertQ != null) vline(s.vertQ, 'sup', lab.S || 'Supply');
  else if (s.shiftC != null) {
    curve(P => s.c + s.d * P, 'sup faded', lab.S1 || 'S₁', 'high');
    curve(P => s.shiftC + s.d * P, 'sup', lab.S2 || 'S₂', 'high');
  } else curve(P => s.c + s.d * P, 'sup', lab.S || 'Supply', 'high');
  curve(P => s.a - s.b * P, 'dem', lab.D || 'Demand', 'low');

  if (s.tax) {
    if (s.taxOn === 'buyers') curve(P => s.a - s.b * (P + s.tax), 'dem shifted', lab.D2 || 'D₂ (D − tax)', 'low');
    else if (s.vertQ == null) curve(P => s.c + s.d * (P - s.tax), 'sup shifted', lab.S2 || 'S₂ (S + tax)', 'high');
  }

  // equilibrium guides and policy markings
  const showEq = s.showEq !== false;
  if (s.tax) {
    guide(r.Q, r.P, cur + fmt(r.P), fmt(r.Q), 2);
    dot(r.Q, r.P, 'dot hollow');
    guide(r.Qt, r.Pb, cur + fmt(r.Pb), fmt(r.Qt));
    guide(r.Qt, r.Ps, cur + fmt(r.Ps), false);
    dot(r.Qt, r.Pb); dot(r.Qt, r.Ps);
    // wedge bracket
    const x = X(r.Qt) - 14;
    if (r.Pb - r.Ps > 0) {
      svgEl('line', { x1: x, y1: Y(r.Pb), x2: x, y2: Y(r.Ps), class: 'wedge' }, gMark);
      note(x - 6, (Y(r.Pb) + Y(r.Ps)) / 2 + 4, 'tax ' + cur + fmt(s.tax), 'note strong', 'end');
    }
    note(X(r.Qt) + 8, Y(r.Pb) - 6, 'Buyers pay', 'note');
    note(X(r.Qt) + 8, Y(r.Ps) + 16, 'Sellers get', 'note');
  } else if (s.shiftC != null && showEq) {
    guide(r.Q, r.P, cur + fmt(r.P), fmt(r.Q)); dot(r.Q, r.P, 'dot hollow');
    if (s.ceiling == null || !r.cBind) { guide(r.Q2, r.P2); dot(r.Q2, r.P2); }
    else { guide(r.Q2, r.P2, cur + fmt(r.P2), false); dot(r.Q2, r.P2, 'dot hollow'); }
  } else if (showEq && !(s.ceiling != null && r.cBind) && !(s.floor != null && r.fBind)) {
    guide(r.Q, r.P); dot(r.Q, r.P);
  } else if (showEq) {
    guide(r.Q, r.P, cur + fmt(r.P), false, 2); dot(r.Q, r.P, 'dot hollow');
  }

  function control(price, kind) {
    if (price > s.pmax) return;
    svgEl('line', { x1: m.l, y1: Y(price), x2: W - m.r, y2: Y(price), class: kind === 'ceiling' ? 'ctrl ceil' : 'ctrl floor' }, gMark);
    const nm = s.controlName || (kind === 'ceiling' ? 'Price ceiling' : 'Price floor');
    note(W - m.r, Y(price) + (kind === 'ceiling' ? 16 : -6), nm + ' ' + cur + fmt(price), 'note ' + (kind === 'ceiling' ? 'ceil' : 'floor'), 'end');
    yTicks.push([price, cur + fmt(price), 0]);
  }
  if (s.ceiling != null) {
    control(s.ceiling, 'ceiling');
    if (r.cBind) {
      guide(r.cQs, s.ceiling, false, fmt(r.cQs)); guide(r.cQd, s.ceiling, false, fmt(r.cQd));
      dot(r.cQs, s.ceiling); dot(r.cQd, s.ceiling);
      hband(r.cQs, r.cQd, s.ceiling, s.gapName || 'Shortage ' + fmt(r.cShort), 'gap');
    }
  }
  if (s.floor != null) {
    control(s.floor, 'floor');
    if (r.fBind) {
      guide(r.fQd, s.floor, false, fmt(r.fQd)); guide(r.fQs, s.floor, false, fmt(r.fQs));
      dot(r.fQd, s.floor); dot(r.fQs, s.floor);
      hband(r.fQd, r.fQs, s.floor, (s.gapName || 'Surplus') + ' ' + fmt(r.fSurplus), 'gap');
    }
  }

  // ticks with simple collision avoidance
  const placed = [];
  yTicks.sort((a, b) => (a[2] ?? 1) - (b[2] ?? 1)).forEach(([p, t]) => {
    let y = Y(p) + 4;
    if (placed.some(v => Math.abs(v - y) < 11)) return;
    placed.push(y);
    const e = svgEl('text', { x: m.l - 8, y, class: 'tick', 'text-anchor': 'end' }, gAxes);
    e.textContent = t;
  });
  const placedX = [];
  xTicks.sort((a, b) => (a[2] ?? 1) - (b[2] ?? 1)).forEach(([q, t]) => {
    const x = X(q);
    if (placedX.some(v => Math.abs(v - x) < 10 + 3.5 * t.length)) return;
    placedX.push(x);
    const e = svgEl('text', { x, y: H - m.b + 18, class: 'tick', 'text-anchor': 'middle' }, gAxes);
    e.textContent = t;
  });
  return r;
}

window.Graph = { drawMarket, solveMarket, fmt, money };
