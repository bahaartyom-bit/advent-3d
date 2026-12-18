{
const { DAYS, SECTIONS, PROBLEMS, EXAM } = window.CONTENT;
const { drawMarket, fmt } = window.Graph;
const main = document.getElementById('main');

// ── storage (safe) ──
const KEY = 'mankiw-ch6-v1';
let store = { done: {}, ok: {}, timer: {} };
try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const secsOf = d => SECTIONS.filter(s => s.day === d);
const dayMin = d => secsOf(d).reduce((t, s) => t + s.min, 0);
const dayPct = d => { const s = secsOf(d); return Math.round(100 * s.filter(x => store.done[x.id]).length / s.length); };
const hm = sec => { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };

// ── problems ──
function problemHTML(id, p) {
  const inputs = p.kind === 'num' ? `<div class="fields">${p.fields.map((f, i) => `<label><span>${f.l}</span><input id="in-${id}-${i}" inputmode="decimal" autocomplete="off"><i class="mark"></i></label>`).join('')}</div>`
    : p.kind === 'mcq' ? `<div class="opts">${p.opts.map((o, i) => `<label class="opt"><input type="radio" name="r-${id}" id="in-${id}-${i}" value="${i}"> <span>${String.fromCharCode(97 + i)}) ${o}</span></label>`).join('')}</div>`
    : `<textarea id="in-${id}-t" rows="4" placeholder="Write your answer here, then compare with the model answer."></textarea>`;
  const steps = (p.steps || []).map((s, i) => `<li class="st" data-i="${i}">${s}</li>`).join('');
  return `<div class="ph"><h4>${p.title}</h4>${store.ok[id] ? '<span class="badge">solved</span>' : ''}</div>
    <div class="pq">${p.q}</div>${inputs}
    <div class="pbtn">${p.kind !== 'open' ? '<button type="button" class="pri" data-a="check">Check</button>' : ''}
    ${p.hint ? '<button type="button" data-a="hint">Hint</button>' : ''}
    ${p.kind === 'open' ? '<button type="button" class="pri" data-a="model">Show model answer</button><button type="button" data-a="self">I got it right</button>' : '<button type="button" data-a="step">Next step</button><button type="button" data-a="all">Full solution</button>'}</div>
    <p class="fb" aria-live="polite"></p>
    ${p.hint ? `<p class="hint" hidden><b>Hint:</b> ${p.hint}</p>` : ''}
    ${p.kind === 'open' ? `<div class="model" hidden><b>Model answer:</b> ${p.model}</div>` : `<ol class="sol" hidden>${steps}</ol>`}`;
}

function parseNum(v) {
  const t = String(v).replace(/[\s$,]/g, '').replace('−', '-');
  if (t === '') return NaN;
  return Number(t);
}

function mountProblem(box, id, p, onSolved) {
  box.innerHTML = problemHTML(id, p);
  box.querySelectorAll('figure.g').forEach(drawFig);
  let shown = 0;
  const steps = [...box.querySelectorAll('.st')];
  const sol = box.querySelector('.sol');
  const fb = box.querySelector('.fb');
  const solved = () => {
    store.ok[id] = 1; save();
    if (!box.querySelector('.badge')) box.querySelector('.ph').insertAdjacentHTML('beforeend', '<span class="badge">solved</span>');
    onSolved && onSolved();
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'hint') box.querySelector('.hint').hidden = false;
    if (a === 'step' || a === 'all') {
      sol.hidden = false;
      shown = a === 'all' ? steps.length : Math.min(steps.length, shown + 1);
      steps.forEach((s, i) => s.classList.toggle('vis', i < shown));
      if (shown >= steps.length) b.parentElement.querySelector('[data-a="step"]')?.setAttribute('disabled', '');
    }
    if (a === 'model') box.querySelector('.model').hidden = false;
    if (a === 'self') { solved(); fb.textContent = 'Marked as done.'; fb.className = 'fb good'; }
    if (a === 'check') {
      if (p.kind === 'num') {
        let right = 0;
        p.fields.forEach((f, i) => {
          const inp = box.querySelector(`#in-${id}-${i}`);
          const x = parseNum(inp.value);
          const tol = f.tol != null ? f.tol : Math.max(0.011, Math.abs(f.ans) * 0.005);
          const ok = Math.abs(x - f.ans) <= tol;
          if (ok) right++;
          const mk = inp.nextElementSibling;
          mk.textContent = inp.value.trim() === '' ? '' : ok ? '✓' : '✗';
          mk.className = 'mark ' + (ok ? 'good' : 'bad');
        });
        if (right === p.fields.length) { fb.textContent = 'All correct. Open the full solution to compare your method.'; fb.className = 'fb good'; solved(); }
        else { fb.textContent = `${right} of ${p.fields.length} correct. Fix the ✗ fields, or take a hint.`; fb.className = 'fb bad'; }
      } else {
        const sel = box.querySelector(`input[name="r-${id}"]:checked`);
        box.querySelectorAll('.opt').forEach(o => o.classList.remove('good', 'bad'));
        if (!sel) { fb.textContent = 'Pick an option first.'; fb.className = 'fb'; return; }
        const ok = +sel.value === p.ans;
        sel.closest('.opt').classList.add(ok ? 'good' : 'bad');
        if (ok) { fb.textContent = 'Correct.'; fb.className = 'fb good'; solved(); sol.hidden = false; shown = steps.length; steps.forEach(s => s.classList.add('vis')); }
        else { fb.textContent = 'Not quite. Try again or open the solution.'; fb.className = 'fb bad'; }
      }
    }
  });
}

function drawFig(f) {
  try { drawMarket(f.querySelector('svg'), JSON.parse(f.dataset.g)); } catch (e) { console.error(e); }
}

function mountAll(root) {
  root.querySelectorAll('figure.g').forEach(drawFig);
  window.mountLabs(root);
  root.querySelectorAll('.prob[data-p]').forEach(box => {
    const id = box.dataset.p, p = PROBLEMS[id];
    if (p) mountProblem(box, id, p, () => { if (box.closest('.exam')) examScore(); });
  });
}

// ── timer ──
let tick = null;
function timerHTML(d) {
  const t = store.timer[d] || 0;
  return `<div class="timer"><div><span class="tl">Study time today</span><b id="tm">${hm(t)}</b><span class="tl"> of 2:00:00</span></div>
  <div class="bar"><i id="tb" style="width:${Math.min(100, t / 72)}%"></i></div>
  <button type="button" id="tgo" class="pri">${tick ? 'Pause' : 'Start timer'}</button><button type="button" id="trs">Reset</button></div>`;
}
function bindTimer(d) {
  const upd = () => { const t = store.timer[d] || 0; const m = document.getElementById('tm'); if (!m) return; m.textContent = hm(t); document.getElementById('tb').style.width = Math.min(100, t / 72) + '%'; };
  document.getElementById('tgo').onclick = e => {
    if (tick) { clearInterval(tick); tick = null; e.target.textContent = 'Resume'; return; }
    tick = setInterval(() => { store.timer[d] = (store.timer[d] || 0) + 1; if (store.timer[d] % 10 === 0) save(); upd(); }, 1000);
    e.target.textContent = 'Pause';
  };
  document.getElementById('trs').onclick = () => { store.timer[d] = 0; save(); upd(); };
}
function stopTimer() { if (tick) { clearInterval(tick); tick = null; save(); } }

// ── views ──
function home() {
  return `<section class="hero"><div class="hero-t">
    <p class="kicker">Mankiw, Principles of Economics, 9th edition · Chapter 6</p>
    <h1>Supply, Demand, and Government Policies</h1>
    <p class="lede">Price ceilings, price floors and taxes, learned in three 2-hour sessions: clear explanations, live graphs you can drag, and about 45 problems with step-by-step solutions.</p>
    <div class="cta"><a class="btn pri" href="#day1">Start Day 1</a><a class="btn" href="#exam">Final exam</a></div></div>
    ${`<figure class="g hero-g" data-g="${esc(JSON.stringify({ a: 200, b: 100 / 3, c: -50, d: 50, tax: 0.5, taxOn: 'sellers', showRev: true, pmax: 6, qmax: 160, xLabel: 'Ice-cream cones', yLabel: 'Price per cone' }))}"><svg></svg><figcaption>A $0.50 tax on sellers: buyers pay $0.30 more, sellers keep $0.20 less.</figcaption></figure>`}</section>
  <section class="days">${DAYS.map(d => `<a class="day d${d.n}" href="#day${d.n}"><span class="dn">Day ${d.n}</span><h3>${d.title}</h3><p>${d.sub}</p>
    <div class="dm"><span>${secsOf(d.n).length} sections · ${dayMin(d.n)} min</span><span>${dayPct(d.n)}% done</span></div><div class="bar"><i style="width:${dayPct(d.n)}%"></i></div></a>`).join('')}</section>
  <section class="more"><a href="#labs"><h3>All graph labs</h3><p>Seven interactive diagrams in one place.</p></a><a href="#drill"><h3>Unlimited drill</h3><p>Fresh numeric problems with full solutions.</p></a><a href="#cheat"><h3>Cheat sheet</h3><p>Formulas, decision rules, mistakes and flashcards.</p></a></section>`;
}

function day(n) {
  const d = DAYS[n - 1], ss = secsOf(n);
  return `<header class="dayhead"><p class="kicker">Day ${n} of 3 · about ${dayMin(n)} minutes</p><h1>${d.title}</h1>${timerHTML(n)}
    <nav class="scroll seclinks">${ss.map((s, i) => `<button type="button" data-go="${s.id}" class="${store.done[s.id] ? 'ok' : ''}">${n}.${i + 1} ${s.title.split(':')[0]}</button>`).join('')}</nav></header>
    ${ss.map((s, i) => `<section class="lesson" id="sec-${s.id}"><div class="lh"><span class="num">${n}.${i + 1}</span><h2>${s.title}</h2><span class="min">${s.min} min</span></div>
      ${s.html}<div class="done-row"><button type="button" class="donebtn ${store.done[s.id] ? 'on' : ''}" data-done="${s.id}">${store.done[s.id] ? '✓ Done' : 'Mark section done'}</button></div></section>`).join('')}
    <div class="next">${n < 3 ? `<a class="btn pri" href="#day${n + 1}">Go to Day ${n + 1}</a>` : '<a class="btn pri" href="#exam">Take the final exam</a>'}</div>`;
}

function labs() {
  return `<header class="dayhead"><h1>Graph labs</h1><p class="lede">Every diagram from the chapter, live. Move a slider, predict, then look.</p></header>
  ${['equilibrium', 'ceiling', 'gas', 'rent', 'floor', 'wage', 'tax'].map(k => `<div data-lab="${k}"></div>`).join('')}`;
}

function cheat() {
  const gl = [['Price ceiling', 'A legal maximum on the price at which a good can be sold.'], ['Price floor', 'A legal minimum on the price at which a good can be sold.'], ['Binding constraint', 'A control that actually changes the market outcome: a ceiling below P* or a floor above P*.'],
    ['Shortage', 'Quantity demanded exceeds quantity supplied at the going price.'], ['Surplus', 'Quantity supplied exceeds quantity demanded at the going price.'], ['Rationing', 'How scarce goods are allocated when price cannot do it: lines, seller bias, bribes.'],
    ['Tax incidence', 'The manner in which the burden of a tax is shared among participants in a market.'], ['Tax wedge', 'The gap between the price buyers pay and the price sellers receive; equals the tax.'],
    ['Payroll tax', 'A tax on the wages firms pay workers (FICA in the US, 15.3% in 2018).'], ['Rent subsidy', 'The government pays part of poor families’ rent; no shortage results.'], ['EITC', 'Earned Income Tax Credit: a wage subsidy that tops up the income of low-wage workers.'], ['Luxury tax', '1990 US tax on yachts, planes, furs; burden fell on builders because yacht demand is elastic.']];
  return `<header class="dayhead"><h1>Cheat sheet</h1><p class="lede">Everything you need for the exam on one page.</p></header>
  <section class="lesson"><h2>Decision rules</h2>
  <table class="cmp"><thead><tr><th>Policy</th><th>Binding if</th><th>Price</th><th>Quantity traded</th><th>Gap</th></tr></thead><tbody>
  <tr><td>Ceiling P<sub>c</sub></td><td>P<sub>c</sub> &lt; P*</td><td>P<sub>c</sub></td><td>Q<sub>S</sub>(P<sub>c</sub>)</td><td>Shortage = Q<sub>D</sub> − Q<sub>S</sub></td></tr>
  <tr><td>Floor P<sub>f</sub></td><td>P<sub>f</sub> &gt; P*</td><td>P<sub>f</sub></td><td>Q<sub>D</sub>(P<sub>f</sub>)</td><td>Surplus = Q<sub>S</sub> − Q<sub>D</sub></td></tr>
  <tr><td>Tax t</td><td>always (t &gt; 0)</td><td>P<sub>B</sub> − P<sub>S</sub> = t</td><td>Q<sub>t</sub> &lt; Q*</td><td>None: market clears</td></tr></tbody></table>
  <h2>Formulas (Q<sub>D</sub> = a − bP, Q<sub>S</sub> = c + dP)</h2>
  <div class="formula">P* = (a − c)/(b + d) &nbsp;&nbsp; Q* = a − bP*</div>
  <div class="formula">Tax on sellers: Q<sub>S</sub> = c + d(P − t) &nbsp;&nbsp; Tax on buyers: Q<sub>D</sub> = a − b(P + t)</div>
  <div class="formula">P<sub>B</sub> = P* + t·d/(b + d) &nbsp; P<sub>S</sub> = P* − t·b/(b + d) &nbsp; Q<sub>t</sub> = Q* − t·bd/(b + d)</div>
  <div class="formula">Buyers’ share = E<sub>S</sub>/(E<sub>S</sub> + E<sub>D</sub>) &nbsp;&nbsp; E<sub>D</sub> = b·P/Q, E<sub>S</sub> = d·P/Q</div>
  <div class="formula">Revenue = t × Q<sub>t</sub> &nbsp;&nbsp; Deadweight loss = ½ × t × (Q* − Q<sub>t</sub>)</div>
  <h2>Five-step recipe for any problem</h2>
  <ol class="method"><li>Find the free-market equilibrium P*, Q*.</li><li>Identify the policy: ceiling, floor or tax.</li><li>For a control: compare with P*. Not binding → answer is P*, Q*. Binding → plug the legal price into both equations.</li><li>For a tax: rewrite the taxed side with P − t (sellers) or P + t (buyers), solve, then P<sub>B</sub> and P<sub>S</sub> differ by t.</li><li>Draw the graph and label every number. Check: quantity traded is the short side; burdens add up to t.</li></ol>
  <h2>Common mistakes</h2>
  <ul><li>Drawing a binding ceiling above P* or a binding floor below it.</li><li>Saying a price control shifts a curve. It does not: it moves us along both curves.</li><li>Reporting Q<sub>D</sub> as the quantity sold under a ceiling (it is Q<sub>S</sub>).</li><li>Shifting supply down for a tax on sellers (it shifts up by t).</li><li>Thinking the law decides who bears a tax. Elasticities decide.</li><li>Saying a tax creates a shortage or surplus. It does not: the market still clears.</li><li>Thinking buyers’ price can rise by more than the tax. It cannot.</li></ul></section>
  <section class="lesson"><h2>Flashcards</h2><p class="small">Click a card to see the definition.</p><div class="cards">${gl.map(([t, d]) => `<button type="button" class="fc"><b>${t}</b><span>${d}</span></button>`).join('')}</div></section>`;
}

function exam() {
  return `<header class="dayhead"><h1>Final exam</h1><p class="lede">16 questions from all three days. About 20 minutes. Work on paper, then check each answer.</p>
  <div class="score"><b id="xs"></b><button type="button" id="xr">Reset exam</button></div></header>
  <div class="exam">${EXAM.map(id => `<div class="prob" data-p="${id}"></div>`).join('')}</div>`;
}
function examScore() {
  const n = EXAM.filter(id => store.ok[id]).length;
  const el = document.getElementById('xs');
  if (el) el.textContent = `Score: ${n} / ${EXAM.length}` + (n === EXAM.length ? ' · chapter mastered' : '');
}

// ── drill ──
function genDrill(type) {
  const r = n => Math.floor(Math.random() * n);
  const b = 1 + r(5), d = 1 + r(5), P = 6 + r(25), Q = (b + d) * (4 + r(16));
  const a = Q + b * P, c = Q - d * P;
  const kinds = type === 'mixed' ? ['ceiling', 'floor', 'tax'][r(3)] : type;
  const sup = c === 0 ? `${d}P` : c > 0 ? `${c} + ${d}P` : `${d}P − ${-c}`;
  const base = `Q<sub>D</sub> = ${a} − ${b}P, Q<sub>S</sub> = ${sup}.`;
  const eqStep = `${a} − ${b}P = ${sup} → ${a - c} = ${b + d}P → <b>P* = ${P}</b>, Q* = ${a} − ${b}·${P} = <b>${Q}</b>`;
  const spec = { a, b, c, d, pmax: Math.ceil(a / b * 1.08), qmax: Math.ceil(Math.max(a, Q) * 1.1) };
  if (kinds === 'ceiling') {
    const bind = Math.random() < 0.75;
    const k = 1 + r(Math.max(1, Math.min(P - 2, Math.floor((Q - 1) / d), 8)));
    const pc = bind ? P - k : P + k;
    const qd = bind ? a - b * pc : Q, qs = bind ? c + d * pc : Q;
    return { title: 'Drill: price ceiling', kind: 'num', q: `${base} The government sets a price ceiling of ${pc}. Find P*, Q*, the price paid, the quantity sold and the shortage (0 if none).`,
      fields: [{ l: 'P*', ans: P }, { l: 'Q*', ans: Q }, { l: 'Price paid', ans: bind ? pc : P }, { l: 'Quantity sold', ans: bind ? qs : Q }, { l: 'Shortage', ans: bind ? qd - qs : 0 }],
      steps: [eqStep, bind ? `${pc} &lt; ${P} → <b>binding</b>; price = ${pc}.` : `${pc} &gt; ${P} → <b>not binding</b>: the market stays at P* and Q*.`,
        ...(bind ? [`Q<sub>D</sub> = ${a} − ${b}·${pc} = ${qd}; Q<sub>S</sub> = ${c} + ${d}·${pc} = ${qs}`, `Shortage = ${qd} − ${qs} = <b>${qd - qs}</b>; quantity sold = Q<sub>S</sub> = <b>${qs}</b>`] : []),
        `<figure class="g" data-g="${esc(JSON.stringify({ ...spec, ceiling: pc }))}"><svg></svg></figure>`] };
  }
  if (kinds === 'floor') {
    const bind = Math.random() < 0.75;
    const k = 1 + r(Math.max(1, Math.min(Math.floor((Q - 1) / b), 8)));
    const pf = bind ? P + k : Math.max(1, P - k);
    const qd = bind ? a - b * pf : Q, qs = bind ? c + d * pf : Q;
    return { title: 'Drill: price floor', kind: 'num', q: `${base} The government sets a price floor of ${pf}. Find P*, Q*, the price, the quantity sold and the surplus (0 if none).`,
      fields: [{ l: 'P*', ans: P }, { l: 'Q*', ans: Q }, { l: 'Price', ans: bind ? pf : P }, { l: 'Quantity sold', ans: bind ? qd : Q }, { l: 'Surplus', ans: bind ? qs - qd : 0 }],
      steps: [eqStep, bind ? `${pf} &gt; ${P} → <b>binding</b>; price = ${pf}.` : `${pf} &lt; ${P} → <b>not binding</b>: the market stays at P* and Q*.`,
        ...(bind ? [`Q<sub>D</sub> = ${a} − ${b}·${pf} = ${qd}; Q<sub>S</sub> = ${c} + ${d}·${pf} = ${qs}`, `Surplus = ${qs} − ${qd} = <b>${qs - qd}</b>; quantity sold = Q<sub>D</sub> = <b>${qd}</b>`] : []),
        `<figure class="g" data-g="${esc(JSON.stringify({ ...spec, floor: pf }))}"><svg></svg></figure>`] };
  }
  let m = 1 + r(3);
  while (m > 1 && (P - m * b <= 0 || Q - m * b * d <= 0)) m--;
  const t = m * (b + d), Pb = P + m * d, Ps = P - m * b, Qt = Q - m * b * d;
  const on = Math.random() < 0.5 ? 'sellers' : 'buyers';
  const shifted = on === 'sellers' ? `Q<sub>S</sub> = ${c} + ${d}(P − ${t})` : `Q<sub>D</sub> = ${a} − ${b}(P + ${t})`;
  return { title: 'Drill: tax incidence', kind: 'num', q: `${base} A tax of ${t} per unit is levied on <b>${on}</b>. Find P*, Q*, the price buyers pay, the price sellers keep, the new quantity and the tax revenue.`,
    fields: [{ l: 'P*', ans: P }, { l: 'Q*', ans: Q }, { l: 'P<sub>B</sub>', ans: Pb }, { l: 'P<sub>S</sub>', ans: Ps }, { l: 'Q with tax', ans: Qt }, { l: 'Revenue', ans: t * Qt }],
    steps: [eqStep, `Rewrite the taxed side: ${shifted}.`, on === 'sellers' ? `Solve with demand: market price = what buyers pay = <b>${Pb}</b>; sellers keep ${Pb} − ${t} = <b>${Ps}</b>.` : `Solve with supply: market price = what sellers keep = <b>${Ps}</b>; buyers pay ${Ps} + ${t} = <b>${Pb}</b>.`,
      `Quantity: ${a} − ${b}·${Pb} = <b>${Qt}</b>. Revenue = ${t} × ${Qt} = <b>${t * Qt}</b>.`,
      `Shortcut check: P<sub>B</sub> = P* + t·d/(b + d) = ${P} + ${t}·${d}/${b + d} = ${Pb} ✓. Buyers bear ${Pb - P}, sellers ${P - Ps}.`,
      `<figure class="g" data-g="${esc(JSON.stringify({ ...spec, tax: t, taxOn: on, showRev: true, pmax: Math.ceil(Math.max(a / b, Pb) * 1.08) }))}"><svg></svg></figure>`] };
}
let drillN = 0;
function drill() {
  return `<header class="dayhead"><h1>Unlimited drill</h1><p class="lede">Each press makes a new market with whole-number answers. Aim for five in a row without the solution.</p>
  <div class="seg big" role="group" aria-label="Problem type">${[['ceiling', 'Ceilings'], ['floor', 'Floors'], ['tax', 'Taxes'], ['mixed', 'Mixed']].map(([v, l], i) => `<button type="button" data-dt="${v}" class="${i === 3 ? 'on' : ''}">${l}</button>`).join('')}</div>
  <button type="button" class="btn pri" id="dnew">New problem</button> <span class="small" id="dcount"></span></header><div id="dbox"></div>`;
}
function bindDrill() {
  let type = 'mixed', solvedCount = 0;
  const fresh = () => {
    const p = genDrill(type), id = 'drill' + (++drillN);
    const box = document.createElement('div'); box.className = 'prob';
    const host = document.getElementById('dbox'); host.innerHTML = ''; host.appendChild(box);
    mountProblem(box, id, p, () => { solvedCount++; document.getElementById('dcount').textContent = `Solved this session: ${solvedCount}`; delete store.ok[id]; save(); });
  };
  document.querySelectorAll('[data-dt]').forEach(b => b.onclick = () => { type = b.dataset.dt; document.querySelectorAll('[data-dt]').forEach(x => x.classList.toggle('on', x === b)); fresh(); });
  document.getElementById('dnew').onclick = fresh;
  fresh();
}

// ── router ──
function route() {
  stopTimer();
  const h = (location.hash || '#home').slice(1);
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (h === '' && a.getAttribute('href') === '#home')));
  let html;
  if (/^day[123]$/.test(h)) html = day(+h[3]);
  else if (h === 'labs') html = labs();
  else if (h === 'drill') html = drill();
  else if (h === 'exam') html = exam();
  else if (h === 'cheat') html = cheat();
  else html = home();
  main.innerHTML = html;
  mountAll(main);
  if (/^day[123]$/.test(h)) bindTimer(+h[3]);
  if (h === 'drill') bindDrill();
  if (h === 'exam') {
    examScore();
    document.getElementById('xr').onclick = () => { EXAM.forEach(id => delete store.ok[id]); save(); route(); };
  }
  window.scrollTo(0, 0);
}
main.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) document.getElementById('sec-' + go.dataset.go)?.scrollIntoView({ behavior: 'smooth' });
  const dn = e.target.closest('[data-done]');
  if (dn) {
    const id = dn.dataset.done;
    store.done[id] = store.done[id] ? 0 : 1; save();
    dn.classList.toggle('on', !!store.done[id]);
    dn.textContent = store.done[id] ? '✓ Done' : 'Mark section done';
    document.querySelector(`[data-go="${id}"]`)?.classList.toggle('ok', !!store.done[id]);
  }
  const fc = e.target.closest('.fc');
  if (fc) fc.classList.toggle('open');
});
addEventListener('hashchange', route);
addEventListener('claude:export', e => e.detail?.setRows?.('#main', SECTIONS.map(s => ({ Day: String(s.day), Section: s.title, Minutes: String(s.min), Done: store.done[s.id] ? 'yes' : 'no' }))));
route();
}
