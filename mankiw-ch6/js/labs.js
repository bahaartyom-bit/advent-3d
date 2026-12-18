// Interactive labs. Each lab = controls + live graph + live numbers.
{
const { drawMarket, fmt, money } = window.Graph;

function makeLab(host, def) {
  const key = host.dataset.lab;
  const uid = key + '-' + (host.dataset.inst || '0');
  const v = {};
  host.classList.add('lab');
  const ctrls = (def.controls || []).map(c => {
    v[c.id] = c.val;
    return `<label class="ctl"><span>${c.label} <b id="${uid}-${c.id}-v"></b></span>
      <input type="range" id="${uid}-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}"></label>`;
  }).join('');
  const toggles = (def.toggles || []).map(t => {
    v[t.id] = t.val;
    return `<div class="seg" role="group" aria-label="${t.label}">${t.options.map(([val, lab]) =>
      `<button type="button" data-t="${t.id}" data-v="${val}" class="${val === t.val ? 'on' : ''}">${lab}</button>`).join('')}</div>`;
  }).join('');
  const checks = (def.checks || []).map(c => {
    v[c.id] = c.val;
    return `<label class="chk"><input type="checkbox" id="${uid}-${c.id}" ${c.val ? 'checked' : ''}> ${c.label}</label>`;
  }).join('');
  const presets = def.presets ? `<div class="presets"><span>Try:</span>${def.presets.map((p, i) => `<button type="button" data-p="${i}">${p.name}</button>`).join('')}</div>` : '';
  host.innerHTML = `<div class="lab-head"><h4>${def.title}</h4>${def.intro ? `<p>${def.intro}</p>` : ''}</div>
    <div class="lab-body"><div class="lab-graph"><svg></svg></div>
    <div class="lab-side">${presets}${toggles}${ctrls}${checks}<div class="readout"></div></div></div>`;
  const svg = host.querySelector('svg');
  const out = host.querySelector('.readout');
  function update() {
    (def.controls || []).forEach(c => {
      host.querySelector(`#${uid}-${c.id}-v`).textContent = c.show ? c.show(v[c.id], v) : v[c.id];
    });
    const s = def.spec(v);
    const r = drawMarket(svg, s);
    out.innerHTML = def.read(r, v, s);
  }
  host.addEventListener('input', e => {
    const c = (def.controls || []).find(c => e.target.id === `${uid}-${c.id}`);
    if (c) { v[c.id] = parseFloat(e.target.value); update(); }
    const k = (def.checks || []).find(c => e.target.id === `${uid}-${c.id}`);
    if (k) { v[k.id] = e.target.checked; update(); }
  });
  host.addEventListener('change', e => {
    const k = (def.checks || []).find(c => e.target.id === `${uid}-${c.id}`);
    if (k) { v[k.id] = e.target.checked; update(); }
  });
  host.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.t) {
      v[b.dataset.t] = b.dataset.v;
      b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      update();
    }
    if (b.dataset.p != null) {
      const p = def.presets[+b.dataset.p];
      Object.assign(v, p.vals);
      (def.controls || []).forEach(c => { host.querySelector(`#${uid}-${c.id}`).value = v[c.id]; });
      (def.checks || []).forEach(c => { host.querySelector(`#${uid}-${c.id}`).checked = !!v[c.id]; });
      (def.toggles || []).forEach(t => host.querySelectorAll(`[data-t="${t.id}"]`).forEach(x => x.classList.toggle('on', x.dataset.v === v[t.id])));
      update();
    }
  });
  update();
}

const row = (k, val, cls = '') => `<div class="ro ${cls}"><span>${k}</span><b>${val}</b></div>`;
const verdict = (ok, yes, no) => `<p class="verdict ${ok ? 'bind' : 'free'}">${ok ? yes : no}</p>`;

// Ice-cream market used for ceilings and floors: Qd = 175 − 25P, Qs = 25 + 25P (P* = $3, Q* = 100)
const ICE = { a: 175, b: 25, c: 25, d: 25, pmax: 6, qmax: 200, xLabel: 'Ice-cream cones', yLabel: 'Price per cone' };

const LABS = {
  equilibrium: {
    title: 'Equilibrium solver',
    intro: 'Set the two equations and watch the algebra and the graph agree. The start values are Mankiw’s Problem 10 (Qd = 300 − P, Qs = 2P).',
    controls: [
      { id: 'a', label: 'Demand intercept a', min: 100, max: 400, step: 10, val: 300 },
      { id: 'b', label: 'Demand slope b', min: 0.5, max: 5, step: 0.5, val: 1 },
      { id: 'c', label: 'Supply intercept c', min: -100, max: 100, step: 10, val: 0 },
      { id: 'd', label: 'Supply slope d', min: 0.5, max: 5, step: 0.5, val: 2 }
    ],
    spec: v => ({ a: v.a, b: v.b, c: v.c, d: v.d, pmax: Math.ceil((v.a / v.b) * 1.05 / 10) * 10, qmax: Math.ceil(v.a * 1.05 / 10) * 10 }),
    read: (r, v) => {
      const valid = r.P > 0 && r.Q > 0;
      return `<div class="algebra">
        <div>Q<sub>D</sub> = ${v.a} − ${v.b}P</div>
        <div>Q<sub>S</sub> = ${v.c < 0 ? '−' + Math.abs(v.c) + ' + ' : v.c ? v.c + ' + ' : ''}${v.d}P</div>
        <div class="step">Set Q<sub>D</sub> = Q<sub>S</sub>: ${v.a} − ${v.b}P = ${v.c} + ${v.d}P</div>
        <div class="step">${v.a} − (${v.c}) = (${v.b} + ${v.d})P → ${fmt(v.a - v.c)} = ${fmt(v.b + v.d)}P</div>
        <div class="step"><b>P* = ${fmt(r.P)}</b>, then Q* = ${v.a} − ${v.b}·${fmt(r.P)} = <b>${fmt(r.Q)}</b></div></div>
        ${valid ? '' : '<p class="verdict bind">No positive equilibrium: supply starts above the demand intercept.</p>'}
        ${row('Price elasticity of demand at E', fmt(r.Ed))}${row('Price elasticity of supply at E', fmt(r.Es))}`;
    }
  },

  ceiling: {
    title: 'Price ceiling lab',
    intro: 'Ice-cream market: Qd = 175 − 25P, Qs = 25 + 25P, so the equilibrium is $3 and 100 cones. Drag the ceiling below and above $3.',
    controls: [{ id: 'pc', label: 'Price ceiling', min: 0.5, max: 5.5, step: 0.1, val: 2, show: x => money(x) }],
    checks: [{ id: 'black', label: 'Show the most a buyer would pay for the last cone', val: false }],
    spec: v => ({ ...ICE, ceiling: v.pc }),
    read: (r, v) => verdict(r.cBind, `Binding: $${fmt(v.pc)} is below the $3 equilibrium, so the price is stuck at the ceiling and a shortage appears.`, `Not binding: $${fmt(v.pc)} is above the $3 equilibrium, so the market just sits at $3 and 100 cones.`) +
      row('Price paid', money(r.cPrice)) + row('Quantity demanded', fmt(r.cBind ? r.cQd : r.Q)) + row('Quantity supplied', fmt(r.cBind ? r.cQs : r.Q)) +
      row('Shortage', fmt(r.cShort), r.cBind ? 'hot' : '') + row('Cones actually sold', fmt(r.cTraded) + ' (the short side wins)') +
      (v.black && r.cBind ? row('Max a buyer would pay for cone #' + fmt(r.cTraded), money(r.cBlack), 'hot') + '<p class="small">That gap (' + money(r.cBlack - v.pc) + ') is what people “pay” in waiting time, bribes or black-market mark-ups.</p>' : '')
  },

  gas: {
    title: 'Gas-line lab (1973)',
    intro: 'Gasoline: Qd = 100 − 10P, original supply Qs = 10P − 20 (P = $6, Q = 40). A crude-oil shock shifts supply left. The ceiling was harmless… until it wasn’t.',
    controls: [
      { id: 'shock', label: 'Crude-oil shock (supply shifts left by)', min: 0, max: 50, step: 5, val: 40, show: x => x + ' units' },
      { id: 'pc', label: 'Price ceiling', min: 5, max: 10, step: 0.5, val: 7, show: x => money(x) }
    ],
    spec: v => ({ a: 100, b: 10, c: -20, d: 10, shiftC: -20 - v.shock, ceiling: v.pc, pmax: 12, qmax: 100, xLabel: 'Gallons of gasoline', yLabel: 'Price per gallon', labels: { S1: 'S₁ before', S2: 'S₂ after shock' } }),
    read: (r, v) => verdict(r.cBind, `The free-market price would rise to ${money(r.P2)}, but the ceiling holds it at ${money(v.pc)}: shortage = ${fmt(r.cShort)}. Those are the lines at the pump.`, `Free-market price after the shock is ${money(r.P2)}, still under the ceiling, so no shortage.`) +
      row('Equilibrium before shock', money(r.P) + ', Q = ' + fmt(r.Q)) + row('Equilibrium the market wants now', money(r.P2) + ', Q = ' + fmt(r.Q2)) +
      row('At the ceiling: Q supplied', fmt(r.cBind ? r.cQs : r.Q2)) + row('At the ceiling: Q demanded', fmt(r.cBind ? r.cQd : r.Q2)) + row('Shortage', fmt(r.cShort), r.cBind ? 'hot' : '')
  },

  rent: {
    title: 'Rent control: short run vs long run',
    intro: 'Same equilibrium in both cases ($1,000 rent, 10,000 apartments). Short run: Qd = 12,000 − 2R, Qs = 8,000 + 2R. Long run: Qd = 20,000 − 10R, Qs = 10R.',
    toggles: [{ id: 'run', label: 'Time horizon', options: [['sr', 'Short run (inelastic)'], ['lr', 'Long run (elastic)']], val: 'sr' }],
    controls: [{ id: 'pc', label: 'Controlled rent', min: 600, max: 1100, step: 50, val: 800, show: x => money(x) }],
    spec: v => ({ ...(v.run === 'sr' ? { a: 12000, b: 2, c: 8000, d: 2 } : { a: 20000, b: 10, c: 0, d: 10 }), ceiling: v.pc, pmax: 2000, qmax: 20000, xLabel: 'Apartments', yLabel: 'Monthly rent', controlName: 'Controlled rent' }),
    read: (r, v) => verdict(r.cBind, `${v.run === 'sr' ? 'Short run' : 'Long run'}: shortage of ${fmt(r.cShort)} apartments.`, 'The controlled rent is above the market rent, so nothing happens.') +
      row('Apartments supplied', fmt(r.cBind ? r.cQs : r.Q)) + row('Apartments demanded', fmt(r.cBind ? r.cQd : r.Q)) + row('Shortage', fmt(r.cShort), r.cBind ? 'hot' : '') +
      `<p class="small">Switch the horizon with the same rent: the long-run shortage is ${v.pc < 1000 ? fmt(((1000 - v.pc) * 20) / ((1000 - v.pc) * 4)) + '×' : 'much'} bigger, because both curves are flatter (more elastic).</p>`
  },

  floor: {
    title: 'Price floor lab',
    intro: 'Same ice-cream market (equilibrium $3, 100 cones). A floor only bites when it is above $3.',
    controls: [{ id: 'pf', label: 'Price floor', min: 0.5, max: 5.5, step: 0.1, val: 4, show: x => money(x) }],
    checks: [{ id: 'gov', label: 'Government buys the surplus at the floor (Problem 2c)', val: false }],
    spec: v => ({ ...ICE, floor: v.pf, govBuy: v.gov }),
    read: (r, v) => {
      const before = r.P * r.Q;
      const after = r.fBind ? v.pf * (v.gov ? r.fQs : r.fQd) : before;
      return verdict(r.fBind, `Binding: $${fmt(v.pf)} is above the $3 equilibrium, so sellers want to sell more than buyers want: a surplus.`, `Not binding: $${fmt(v.pf)} is below $3, the market stays at $3 and 100 cones.`) +
        row('Price', money(r.fPrice)) + row('Quantity demanded', fmt(r.fBind ? r.fQd : r.Q)) + row('Quantity supplied', fmt(r.fBind ? r.fQs : r.Q)) + row('Surplus', fmt(r.fSurplus), r.fBind ? 'hot' : '') +
        row('Sellers’ revenue without floor', money(before)) + row('Sellers’ revenue with floor' + (v.gov ? ' + purchases' : ''), money(after), after < before ? 'hot' : '') +
        (v.gov && r.fBind ? row('Cost to taxpayers', money(v.pf * r.fSurplus), 'hot') : '') +
        `<p class="small">${r.fBind ? (after < before ? 'Revenue fell: in this range demand is elastic, so the lost sales outweigh the higher price.' : 'Revenue rose: the higher price outweighs the lost sales.') : ''}</p>`;
    }
  },

  wage: {
    title: 'Minimum-wage lab',
    intro: 'Labor supply Ls = 100W − 500. Labor demand passes through the same free-market point ($10, 500 workers); you choose how elastic it is.',
    controls: [
      { id: 'mw', label: 'Minimum wage', min: 6, max: 16, step: 0.5, val: 12, show: x => money(x) },
      { id: 'b', label: 'Labor demand slope (workers lost per $1)', min: 10, max: 100, step: 5, val: 50 }
    ],
    checks: [{ id: 'bill', label: 'Shade total wage payments', val: true }],
    presets: [{ name: 'Elastic demand', vals: { b: 80 } }, { name: 'Inelastic demand', vals: { b: 15 } }],
    spec: v => ({ a: 500 + 10 * v.b, b: v.b, c: -500, d: 100, floor: v.mw, pmax: 20, qmax: 1500, showBill: v.bill, xLabel: 'Workers', yLabel: 'Wage per hour', controlName: 'Minimum wage', gapName: 'Unemployment', labels: { S: 'Labor supply', D: 'Labor demand' } }),
    read: (r, v) => {
      const L1 = r.fBind ? r.fQd : r.Q, W1 = r.fBind ? v.mw : r.P;
      const bill0 = r.P * r.Q, bill1 = W1 * L1;
      const e = r.fBind ? Math.abs(((L1 - r.Q) / ((L1 + r.Q) / 2)) / ((W1 - r.P) / ((W1 + r.P) / 2))) : null;
      return verdict(r.fBind, `Binding: ${fmt(r.fSurplus)} people want a job at ${money(v.mw)} but cannot find one.`, 'Not binding: the minimum is below the market wage, so it changes nothing.') +
        row('Employment', fmt(L1)) + row('People looking for work', fmt(r.fBind ? r.fQs : r.Q)) + row('Unemployment', fmt(r.fSurplus), r.fBind ? 'hot' : '') +
        row('Wage bill before', money(bill0)) + row('Wage bill now', money(bill1), bill1 < bill0 ? 'hot' : '') +
        (e != null ? row('Midpoint elasticity of labor demand', fmt(e)) + `<p class="small">${e > 1 ? 'Elastic (> 1): the % fall in jobs beats the % rise in the wage, so total pay to workers falls.' : 'Inelastic (< 1): the % rise in the wage beats the % fall in jobs, so total pay to workers rises.'}</p>` : '');
    }
  },

  tax: {
    title: 'Tax incidence lab',
    intro: 'Start: the book’s ice-cream tax ($0.50, price $3 → buyers pay $3.30, sellers keep $2.80, 100 → 90 cones). Change elasticities and see who pays.',
    toggles: [{ id: 'on', label: 'Who sends the tax to the government?', options: [['sellers', 'Tax on sellers'], ['buyers', 'Tax on buyers']], val: 'sellers' }],
    controls: [
      { id: 't', label: 'Tax per unit', min: 0, max: 2, step: 0.05, val: 0.5, show: x => money(x) },
      { id: 'b', label: 'Demand slope (cones lost per $1)', min: 5, max: 200, step: 5, val: 100 / 3, show: x => fmt(x) },
      { id: 'd', label: 'Supply slope (cones added per $1)', min: 5, max: 200, step: 5, val: 50, show: x => fmt(x) }
    ],
    checks: [
      { id: 'vert', label: 'Perfectly inelastic supply (fixed seats)', val: false },
      { id: 'rev', label: 'Shade tax revenue', val: true },
      { id: 'dwl', label: 'Shade deadweight loss (preview of Ch. 8)', val: false }
    ],
    presets: [
      { name: 'Book example', vals: { t: 0.5, b: 100 / 3, d: 50, vert: false } },
      { name: 'Elastic S, inelastic D', vals: { b: 10, d: 150, vert: false } },
      { name: 'Inelastic S, elastic D', vals: { b: 150, d: 10, vert: false } },
      { name: 'Stadium seats', vals: { b: 40, vert: true, t: 1 } }
    ],
    spec: v => ({ a: 100 + 3 * v.b, b: v.b, c: 100 - 3 * v.d, d: v.d, vertQ: v.vert ? 100 : null, tax: v.t, taxOn: v.on, showRev: v.rev, showDWL: v.dwl, pmax: 6, qmax: 180, xLabel: 'Quantity', yLabel: 'Price' }),
    read: (r, v) => {
      const bs = v.t ? r.buyerBurden / v.t : 0;
      return `<div class="share"><div style="width:${(bs * 100).toFixed(1)}%" class="sb">Buyers ${Math.round(bs * 100)}%</div><div class="ss">Sellers ${Math.round((1 - bs) * 100)}%</div></div>` +
        row('Price buyers pay', money(r.Pb)) + row('Price sellers keep', money(r.Ps)) + row('Quantity', fmt(r.Q) + ' → ' + fmt(r.Qt)) +
        row('Buyers’ burden', money(r.buyerBurden)) + row('Sellers’ burden', money(r.sellerBurden)) +
        row('E<sub>D</sub> / E<sub>S</sub> at the old equilibrium', fmt(r.Ed) + ' / ' + (v.vert ? '0' : fmt(r.Es))) +
        row('Formula: buyers’ share = E<sub>S</sub> ÷ (E<sub>S</sub> + E<sub>D</sub>)', fmt(v.vert ? 0 : r.Es / (r.Es + r.Ed))) +
        row('Tax revenue', money(r.rev)) + (v.dwl ? row('Deadweight loss', money(r.dwl)) : '') +
        `<p class="small">Flip “sellers / buyers”: the curve that moves changes, but the three numbers buyers pay, sellers keep and quantity do not.</p>`;
    }
  }
};

window.mountLabs = function (root) {
  root.querySelectorAll('[data-lab]').forEach((h, i) => {
    if (h.dataset.mounted) return;
    h.dataset.mounted = 1;
    h.dataset.inst = h.dataset.inst || String(i);
    const def = LABS[h.dataset.lab];
    if (def) makeLab(h, def);
  });
};
window.LABS = LABS;
}
