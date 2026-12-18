// Lessons and problems for Mankiw, Principles of Economics 9e, Chapter 6.
// Explanations are written for this app; textbook problems are referenced by their number.
{
const enc = o => JSON.stringify(o).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const fig = (spec, cap) => `<figure class="g" data-g="${enc(spec)}"><svg></svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const lab = name => `<div data-lab="${name}"></div>`;
const prob = id => `<div class="prob" data-p="${id}"></div>`;
const key = (t, h) => `<div class="key"><h4>${t}</h4>${h}</div>`;
const warn = h => `<div class="warn"><h4>Common mistake</h4>${h}</div>`;
const ICE = { a: 175, b: 25, c: 25, d: 25, pmax: 6, qmax: 200, xLabel: 'Ice-cream cones', yLabel: 'Price per cone' };
const BOOKTAX = { a: 200, b: 100 / 3, c: -50, d: 50, pmax: 6, qmax: 160, xLabel: 'Ice-cream cones', yLabel: 'Price per cone' };

const DAYS = [
  { n: 1, title: 'Price ceilings', sub: 'Toolkit refresher, binding and non-binding ceilings, gas lines, rent control', color: 'prussian' },
  { n: 2, title: 'Price floors and judging price controls', sub: 'Surpluses, the minimum wage, total revenue, better alternatives', color: 'carmine' },
  { n: 3, title: 'Taxes and tax incidence', sub: 'Taxes on sellers vs buyers, the tax wedge, elasticity decides who pays', color: 'ink' }
];

const SECTIONS = [
// ───────────────────────── DAY 1 ─────────────────────────
{ id: 'd1s1', day: 1, min: 10, title: 'Roadmap: what Chapter 6 is about', html: `
<p>Economists have two jobs. As <b>scientists</b> they explain how the world works. As <b>policy advisers</b> they use those explanations to judge what the government should do. Chapters 4 and 5 were science: supply, demand, equilibrium and elasticity. Chapter 6 is the first policy chapter. It uses only those tools to study two families of government policy:</p>
<div class="two">
  <div class="card"><h4>1. Price controls</h4><p>The government sets the price by law.</p><ul><li><b>Price ceiling</b>: a legal <i>maximum</i> price (rent control).</li><li><b>Price floor</b>: a legal <i>minimum</i> price (minimum wage).</li></ul></div>
  <div class="card"><h4>2. Taxes</h4><p>The government takes a fixed amount per unit sold.</p><ul><li>Who really pays it: buyers or sellers? That is <b>tax incidence</b>.</li><li>The answer depends on <b>elasticities</b>, not on the law.</li></ul></div>
</div>
${key('The big lesson of the chapter', '<p>Policies often have effects their authors did not intend. A ceiling meant to help buyers creates a <b>shortage</b>; a floor meant to help sellers creates a <b>surplus</b>; a tax “on sellers” is partly paid by buyers, and the reverse.</p>')}
<h3>How to study with this app</h3>
<ol><li>Each day is about 2 hours. Start the day timer at the top of the page and work through the sections in order.</li>
<li>Read the explanation, then <b>play with every lab</b>: move the sliders until you can predict what the graph will do.</li>
<li>Try each problem <b>before</b> opening the hint or the step-by-step solution. Type your numbers and press Check.</li>
<li>Tick “Done” at the end of a section. Your progress stays in this browser.</li>
<li>Day 3 ends with a scored final exam; the Drill page makes unlimited new numeric problems.</li></ol>
<h3>Vocabulary you must know by the end</h3>
<p class="tags"><span>price ceiling</span><span>price floor</span><span>binding constraint</span><span>shortage</span><span>surplus</span><span>rationing</span><span>rent control</span><span>minimum wage</span><span>tax incidence</span><span>tax wedge</span><span>payroll tax</span><span>elasticity</span></p>` },

{ id: 'd1s2', day: 1, min: 25, title: 'Toolkit refresher: equilibrium and elasticity in equations', html: `
<p>Every problem in this chapter is solved with the same small toolkit. Exams usually give you <b>linear</b> demand and supply in this form:</p>
<div class="formula">Demand: Q<sub>D</sub> = a − bP &nbsp;&nbsp;&nbsp; Supply: Q<sub>S</sub> = c + dP</div>
<p><i>a</i> is how much people buy at a zero price, <i>b</i> is how many units of demand you lose per $1 of price, <i>c</i> is the supply intercept (often 0 or negative), <i>d</i> is how many extra units sellers offer per $1.</p>
<h3>Recipe: finding the equilibrium</h3>
<ol class="method"><li>Set quantity demanded equal to quantity supplied: a − bP = c + dP.</li>
<li>Collect the P terms on one side: a − c = (b + d)P.</li>
<li>Solve: <b>P* = (a − c) / (b + d)</b>.</li>
<li>Put P* back into <i>either</i> equation to get Q*. Use the other one to check.</li></ol>
${key('Worked example 1.1', `<p>Q<sub>D</sub> = 120 − 2P and Q<sub>S</sub> = −30 + 3P.</p><p>120 − 2P = −30 + 3P → 150 = 5P → <b>P* = 30</b>. Then Q<sub>D</sub> = 120 − 2·30 = 60 and Q<sub>S</sub> = −30 + 90 = 60 ✓, so <b>Q* = 60</b>.</p>`)}
${lab('equilibrium')}
<h3>Elasticity in one minute (from Chapter 5)</h3>
<p>Elasticity measures how strongly quantity reacts to price. You need it on Days 2 and 3.</p>
<div class="formula">E = |%ΔQ| ÷ |%ΔP| &nbsp;&nbsp; Midpoint method: %ΔQ = (Q₂ − Q₁) ÷ [(Q₁ + Q₂)/2]</div>
<ul><li><b>E &gt; 1</b> elastic: a flat curve, people react a lot. <b>E &lt; 1</b> inelastic: a steep curve, people react little.</li>
<li>For a linear curve at a point: E<sub>D</sub> = b·P/Q and E<sub>S</sub> = d·P/Q.</li>
<li><b>Total revenue rule</b>: if demand is inelastic, a higher price raises P×Q; if demand is elastic, a higher price lowers P×Q.</li>
<li>Supply and demand are both <b>more elastic in the long run</b>: people and firms have time to adjust.</li></ul>
${prob('p1-eq')}` },

{ id: 'd1s3', day: 1, min: 25, title: 'Price ceilings: binding or not binding?', html: `
<p>A <b>price ceiling</b> is a legal maximum on the price at which a good can be sold. Buyers’ groups lobby for it because they want a lower price. Whether it does anything depends on one comparison:</p>
<div class="two">
  <div class="card"><h4>Ceiling above equilibrium</h4><p><b>Not binding.</b> The market price is already lower than the legal maximum, so the ceiling has no effect. Price and quantity stay at equilibrium.</p></div>
  <div class="card hot"><h4>Ceiling below equilibrium</h4><p><b>Binding.</b> The price wants to rise to equilibrium but legally cannot. The price sits at the ceiling, Q<sub>D</sub> &gt; Q<sub>S</sub>, and there is a <b>shortage</b> = Q<sub>D</sub> − Q<sub>S</sub>.</p></div>
</div>
<div class="two">${fig({ ...ICE, ceiling: 4 }, 'Ceiling of $4 above the $3 equilibrium: no effect.')}${fig({ ...ICE, ceiling: 2 }, 'Ceiling of $2 below $3: 125 demanded, 75 supplied, shortage of 50.')}</div>
<p>These match Figure 1 in the textbook: at a $2 ceiling buyers want 125 cones, sellers offer 75, so 50 cones are missing.</p>
${key('Rule for quantities under a binding ceiling', '<p>The amount actually bought and sold is the <b>smaller</b> of Q<sub>D</sub> and Q<sub>S</sub>. Under a ceiling that is <b>Q<sub>S</sub></b>: nobody can force sellers to sell more than they want. So a binding ceiling <b>lowers</b> the quantity traded, even though it was meant to help buyers.</p>')}
${lab('ceiling')}
<h3>Who gets the scarce goods? Rationing</h3>
<p>When the price cannot ration the good, something else does. Mankiw lists the mechanisms that appear:</p>
<ul><li><b>Long lines</b>: whoever is willing to wait gets the good. Inefficient, because time is wasted.</li>
<li><b>Sellers’ personal bias</b>: selling to friends, family or one ethnic group. Inefficient (the good may not go to whoever values it most) and often unfair.</li>
<li><b>Black markets and bribes</b>: these push the real total price back toward equilibrium.</li></ul>
<p>In a free market the price itself rations the good: anyone willing to pay the equilibrium price gets one. That mechanism is efficient and impersonal. <b>Free markets ration goods with prices.</b></p>
${warn('<p>“A price ceiling is a ceiling, so it must be drawn <i>above</i> the equilibrium to matter.” Wrong. A ceiling only matters when it is <b>below</b> the equilibrium price. Likewise, a floor only matters when it is <b>above</b> equilibrium. Think: the law forbids the price from going where the market wants to go.</p>')}
${prob('p1-ceil-basic')}
${prob('p1-ceil-mcq')}` },

{ id: 'd1s4', day: 1, min: 15, title: 'Case study: lines at the gas pump', html: `
<p>In 1973 OPEC cut crude-oil production. Crude oil is the main input to gasoline, so the <b>supply of gasoline shifted left</b>. The US had a ceiling on gasoline prices. Before the shock the ceiling was above the equilibrium and harmless. After the shock the equilibrium wanted to jump above the ceiling, so the ceiling became <b>binding</b> and created a shortage: hours-long lines at gas stations.</p>
${key('Why economists blamed the government, not OPEC', '<p>OPEC caused the higher equilibrium price. But a higher price alone does not create lines. The <b>ceiling</b> turned a price increase into a shortage. Once the price regulation was repealed, gasoline prices could adjust and the lines disappeared.</p>')}
${lab('gas')}
${key('Worked example 1.2: the gas market in numbers', `<p>Q<sub>D</sub> = 100 − 10P, S₁: Q<sub>S</sub> = 10P − 20, ceiling $7.</p>
<ol class="method"><li>Before: 100 − 10P = 10P − 20 → P = 6, Q = 40. Ceiling $7 &gt; $6 → not binding.</li>
<li>Shock: S₂: Q<sub>S</sub> = 10P − 60. Free-market equilibrium: 100 − 10P = 10P − 60 → P = 8, Q = 20.</li>
<li>$8 &gt; $7 ceiling → binding. At $7: Q<sub>D</sub> = 30, Q<sub>S</sub> = 10.</li>
<li><b>Shortage = 30 − 10 = 20</b>. Only 10 gallons are sold, fewer than the 20 the free market would deliver.</li></ol>`)}
${prob('p1-gas')}` },

{ id: 'd1s5', day: 1, min: 20, title: 'Case study: rent control in the short run and the long run', html: `
<p>Rent control is a ceiling on what landlords may charge. Its goal is to help poor tenants. Economists criticise it strongly (one called it “the best way to destroy a city, other than bombing”), and the IGM expert panel was 95% against the claim that it improved affordable housing. Why? The damage builds up over time because of elasticity.</p>
<div class="two">
  <div class="card"><h4>Short run</h4><p>Landlords have a fixed number of apartments; tenants cannot move quickly. Supply and demand are <b>inelastic</b> (steep). A rent ceiling causes only a <b>small shortage</b>. The main effect: lower rents.</p></div>
  <div class="card hot"><h4>Long run</h4><p>Landlords stop building and stop maintaining; more people leave roommates or parents, and more move to the city. Both curves are <b>elastic</b> (flat). The same ceiling causes a <b>large shortage</b>.</p></div>
</div>
${lab('rent')}
${key('Worked example 1.3: the same control, two horizons', `<p>Market rent $1,000, 10,000 apartments, controlled rent $800.</p>
<p><b>Short run</b> Q<sub>D</sub> = 12,000 − 2R, Q<sub>S</sub> = 8,000 + 2R → at $800: Q<sub>D</sub> = 10,400, Q<sub>S</sub> = 9,600, shortage <b>800</b>.</p>
<p><b>Long run</b> Q<sub>D</sub> = 20,000 − 10R, Q<sub>S</sub> = 10R → at $800: Q<sub>D</sub> = 12,000, Q<sub>S</sub> = 8,000, shortage <b>4,000</b>, five times larger.</p>`)}
<h3>People respond to incentives</h3>
<ul><li>With a waiting list, a landlord no longer needs to keep the building clean and safe to attract tenants. Tenants get lower rents <b>and</b> lower-quality housing.</li>
<li>Rationing appears: waiting lists, preference for tenants without children, discrimination, under-the-table payments to superintendents. The bribes bring the <b>total</b> price closer to equilibrium.</li>
<li>Governments respond with more rules (anti-discrimination, minimum quality), which are costly to enforce. Without rent control competition does that job.</li></ul>
${key('Worked example 1.4: the “real” price under a ceiling', `<p>Back to Q<sub>D</sub> = 120 − 2P, Q<sub>S</sub> = −30 + 3P (P* = 30). Ceiling at 25: Q<sub>S</sub> = 45, Q<sub>D</sub> = 70.</p>
<p>Only 45 units exist. What is the most someone would pay for the 45th unit? Read it off the demand curve: 45 = 120 − 2P → <b>P = 37.5</b>. The legal price is 25, but the marginal buyer values the good at 37.5, so up to 12.5 per unit can be “paid” in waiting time or bribes. Turn on that option in the ceiling lab to see it on the graph.</p>`)}
${prob('p1-rent-mcq')}` },

{ id: 'd1s6', day: 1, min: 25, title: 'Day 1 practice set', html: `
<p>Work these in order. Write the equations on paper and sketch the graph first; the solutions show the graph you should have drawn.</p>
${prob('p1-1')}${prob('p1-2')}${prob('p1-3')}${prob('p1-4')}${prob('p1-5')}${prob('p1-6')}
<p class="small">Finished early? Open the Drill page and do three “ceiling” problems.</p>` },

// ───────────────────────── DAY 2 ─────────────────────────
{ id: 'd2s1', day: 2, min: 25, title: 'Price floors: binding or not binding?', html: `
<p>A <b>price floor</b> is a legal minimum on the price. Sellers’ groups lobby for it. It is the mirror image of a ceiling:</p>
<div class="two">
  <div class="card"><h4>Floor below equilibrium</h4><p><b>Not binding.</b> The market price is already higher than the minimum, so nothing changes.</p></div>
  <div class="card hot"><h4>Floor above equilibrium</h4><p><b>Binding.</b> The price is stuck at the floor, Q<sub>S</sub> &gt; Q<sub>D</sub>, and there is a <b>surplus</b> = Q<sub>S</sub> − Q<sub>D</sub>. Quantity traded = Q<sub>D</sub> (buyers are the short side).</p></div>
</div>
<div class="two">${fig({ ...ICE, floor: 2 }, 'Floor of $2 below the $3 equilibrium: no effect.')}${fig({ ...ICE, floor: 4 }, 'Floor of $4 above $3: 125 supplied, 75 demanded, surplus of 50.')}</div>
<p class="small">The textbook’s Figure 4 uses slightly different curves (120 supplied, 80 demanded at $4); the logic is identical.</p>
${lab('floor')}
<h3>Ceilings vs floors side by side</h3>
<table class="cmp"><thead><tr><th></th><th>Price ceiling</th><th>Price floor</th></tr></thead><tbody>
<tr><td>Legal limit</td><td>Maximum</td><td>Minimum</td></tr>
<tr><td>Binding when</td><td>below P*</td><td>above P*</td></tr>
<tr><td>Result</td><td>Shortage (Q<sub>D</sub> &gt; Q<sub>S</sub>)</td><td>Surplus (Q<sub>S</sub> &gt; Q<sub>D</sub>)</td></tr>
<tr><td>Quantity traded</td><td>Q<sub>S</sub></td><td>Q<sub>D</sub></td></tr>
<tr><td>Who must be rationed</td><td>Buyers</td><td>Sellers</td></tr>
<tr><td>Example</td><td>Rent control, gasoline 1973</td><td>Minimum wage, farm price supports</td></tr></tbody></table>
${key('Worked example 2.1', `<p>Q<sub>D</sub> = 120 − 2P, Q<sub>S</sub> = −30 + 3P (P* = 30, Q* = 60). Floor at 36.</p><ol class="method"><li>36 &gt; 30 → binding.</li><li>Q<sub>D</sub> = 120 − 72 = 48; Q<sub>S</sub> = −30 + 108 = 78.</li><li>Surplus = 78 − 48 = <b>30</b>. Quantity sold = <b>48</b>.</li></ol>`)}
<h3>Can a floor reduce sellers’ revenue?</h3>
<p>Yes. Revenue = P × Q<sub>D</sub>. The floor raises P but lowers Q<sub>D</sub>. If demand is <b>elastic</b> in that range, the quantity effect wins and revenue falls. If demand is <b>inelastic</b>, revenue rises. This is the total revenue rule from Chapter 5 (Problem 2b).</p>
${prob('p2-floor-basic')}` },

{ id: 'd2s2', day: 2, min: 25, title: 'Case study: the minimum wage', html: `
<p>The minimum wage is a price floor in the <b>labor market</b>. Workers <i>supply</i> labor, firms <i>demand</i> it, and the price is the wage. (Federal minimum in 2018: $7.25; Seattle: $15.)</p>
${fig({ a: 1000, b: 50, c: -500, d: 100, floor: 12, pmax: 20, qmax: 1500, xLabel: 'Workers', yLabel: 'Wage per hour', controlName: 'Minimum wage', gapName: 'Unemployment', labels: { S: 'Labor supply', D: 'Labor demand' } }, 'A binding minimum wage: labor supplied exceeds labor demanded. The surplus of labor is unemployment.')}
<ul><li>A binding minimum wage raises pay for those who <b>keep</b> their jobs and removes income from those who <b>cannot find</b> one.</li>
<li>There is not one labor market but many. For skilled, experienced workers the equilibrium wage is far above the minimum, so it is <b>not binding</b>. It bites most in the market for <b>teenagers</b>, the least skilled and least experienced workers.</li>
<li>The typical study: a <b>10% increase</b> in the minimum wage reduces teen employment by <b>1–3%</b>. Long-run effects are probably larger because firms need time to reorganise.</li>
<li>It also changes labor <i>supply</i>: some teens drop out of school to take jobs and displace other workers.</li></ul>
${lab('wage')}
${key('Which elasticity matters for what? (Problem 8)', `<ul><li><b>Employment</b> = Q<sub>D</sub> at the minimum wage → depends only on the elasticity of <b>labor demand</b>.</li>
<li><b>Unemployment</b> = Q<sub>S</sub> − Q<sub>D</sub> → depends on <b>both</b> elasticities.</li>
<li><b>Total wage payments</b> = W × Q<sub>D</sub>. Raising W raises the total if labor demand is <b>inelastic</b>, lowers it if <b>elastic</b>. (QuickQuiz 4)</li></ul>`)}
${key('Worked example 2.2', `<p>L<sub>D</sub> = 1000 − 50W, L<sub>S</sub> = 100W − 500. Minimum wage $12.</p>
<ol class="method"><li>Equilibrium: 1000 − 50W = 100W − 500 → 1500 = 150W → W = 10, L = 500.</li>
<li>$12 &gt; $10 → binding. L<sub>D</sub> = 1000 − 600 = 400 (employment); L<sub>S</sub> = 1200 − 500 = 700.</li>
<li>Unemployment = 700 − 400 = <b>300</b>.</li>
<li>Wage bill: before 10 × 500 = $5,000; after 12 × 400 = $4,800 → it <b>fell</b>.</li>
<li>Check with elasticity (midpoint): %ΔL = (400 − 500)/450 = −22.2%; %ΔW = 2/11 = 18.2%; E = 1.22 &gt; 1, elastic → wage bill falls ✓.</li></ol>`)}
<h3>The debate</h3>
<div class="two"><div class="card"><h4>Supporters</h4><p>It raises the income of the working poor; two full-time minimum-wage earners made only about $30,160 a year in 2018. They believe the job losses are small.</p></div>
<div class="card"><h4>Opponents</h4><p>It causes unemployment, encourages teens to leave school, blocks on-the-job training, and is <b>poorly targeted</b>: fewer than a third of minimum-wage earners live in families below the poverty line.</p></div></div>
${prob('p2-wage-mcq')}` },

{ id: 'd2s3', day: 2, min: 15, title: 'Evaluating price controls and better alternatives', html: `
<p>Two of the Ten Principles collide here:</p>
<ul><li><b>Markets are usually a good way to organise economic activity.</b> Prices summarise millions of decisions and coordinate supply with demand. A legal price hides those signals.</li>
<li><b>Governments can sometimes improve market outcomes.</b> Controls are usually aimed at fairness, at helping the poor.</li></ul>
<p>The problem: price controls often hurt some of the people they are meant to help. Rent control makes housing hard to find and lowers its quality; the minimum wage helps some workers and leaves others unemployed.</p>
<table class="cmp"><thead><tr><th>Goal</th><th>Price control</th><th>Subsidy alternative</th><th>Why it is better</th></tr></thead><tbody>
<tr><td>Affordable housing</td><td>Rent control</td><td>Rent subsidy: the government pays part of the rent of poor families</td><td>Landlords still get the market rent, so supply does not fall and no shortage appears</td></tr>
<tr><td>Income for low-wage workers</td><td>Minimum wage</td><td>Wage subsidy, e.g. the Earned Income Tax Credit (EITC)</td><td>Firms still hire at the market wage; it targets low-income families</td></tr></tbody></table>
${key('But subsidies are not free', '<p>Subsidies cost the government money, so they require higher taxes, and taxes have costs of their own. That is exactly the topic of Day 3.</p>')}
<h3>In the news: should the minimum wage be $15?</h3>
<p>The chapter’s news article (economist David Neumark) argues that a $15 minimum is a blunt tool: of every $5 in higher wages, only about $1 goes to poor families; most poor families have no worker at all; and employers may replace the least-skilled workers with more skilled ones (“labor-labor substitution”). He prefers a more generous EITC paid for by taxes.</p>
${prob('p2-eval')}` },

{ id: 'd2s4', day: 2, min: 30, title: 'Textbook problems, fully worked', html: `
<p>These are the end-of-chapter Problems and Applications on price controls. Try each one, then open the solution.</p>
${prob('tb-3')}${prob('tb-10abc')}${prob('tb-2')}${prob('tb-1')}${prob('tb-8')}` },

{ id: 'd2s5', day: 2, min: 25, title: 'Day 2 practice set', html: `
${prob('p2-1')}${prob('p2-2')}${prob('p2-3')}${prob('p2-4')}${prob('p2-5')}
<p class="small">Then open the Drill page and do two “floor” problems.</p>` },

// ───────────────────────── DAY 3 ─────────────────────────
{ id: 'd3s1', day: 3, min: 20, title: 'A tax on sellers: the three-step method', html: `
<p>Governments tax goods to raise money and to change behaviour. <b>Tax incidence</b> is how the burden of a tax is shared among market participants. The book’s story: a town puts a <b>$0.50 tax</b> on every ice-cream cone to pay for a festival. Who really pays it?</p>
<p>Use the three steps from Chapter 4:</p>
<ol class="method"><li><b>Which curve moves?</b> The law requires sellers to send the money, so it hits <b>supply</b>. Demand does not change: buyers face the same price.</li>
<li><b>Which direction and how far?</b> At any price sellers keep $0.50 less, so they act as if the price were $0.50 lower. Supply shifts <b>up (left) by exactly the tax</b>, $0.50.</li>
<li><b>Compare equilibria.</b> Price rises from $3.00 to $3.30; quantity falls from 100 to 90.</li></ol>
${fig({ ...BOOKTAX, tax: 0.5, taxOn: 'sellers' }, 'Tax on sellers (textbook Figure 6): buyers now pay $3.30, sellers keep $3.30 − $0.50 = $2.80, and 90 cones are sold.')}
${key('Two lessons', '<ul><li><b>Taxes discourage market activity</b>: the quantity sold falls.</li><li><b>Buyers and sellers share the burden</b>: buyers pay $0.30 more, sellers keep $0.20 less, even though sellers send the full $0.50 to the government.</li></ul>')}
${key('Worked example 3.1: the algebra', `<p>Supply Q<sub>S</sub> = c + dP. With a tax t on sellers, they get P − t, so the new supply is <b>Q<sub>S</sub> = c + d(P − t)</b>.</p>
<p>Take Q<sub>D</sub> = 120 − 2P, Q<sub>S</sub> = −30 + 3P (P* = 30, Q* = 60) and t = 10.</p>
<ol class="method"><li>New supply: Q<sub>S</sub> = −30 + 3(P − 10) = 3P − 60.</li>
<li>120 − 2P = 3P − 60 → 180 = 5P → <b>P<sub>B</sub> = 36</b> (what buyers pay).</li>
<li>Sellers keep <b>P<sub>S</sub> = 36 − 10 = 26</b>. Quantity: Q = 120 − 72 = <b>48</b>.</li>
<li>Burden: buyers +6 (60%), sellers −4 (40%). Revenue = 10 × 48 = <b>480</b>.</li></ol>`)}
${warn('<p>Shifting supply “down” because of a tax. A tax on sellers is a <b>cost</b>: supply moves <b>up/left</b>. And the vertical distance between S₁ and S₂ is always the full tax, while the market price rises by <b>less</b> than the tax (unless demand is perfectly inelastic).</p>')}
${prob('p3-sellers')}` },

{ id: 'd3s2', day: 3, min: 15, title: 'A tax on buyers, and why it is the same thing', html: `
<p>Now the town makes <b>buyers</b> send $0.50 per cone.</p>
<ol class="method"><li><b>Which curve?</b> Demand: at any market price buyers’ total cost is $0.50 higher. Supply is unchanged.</li>
<li><b>Direction?</b> Demand shifts <b>down (left) by exactly $0.50</b>.</li>
<li><b>Result:</b> the market price falls to $2.80 (what sellers get); buyers pay $2.80 + $0.50 = $3.30 in total; quantity 90.</li></ol>
${fig({ ...BOOKTAX, tax: 0.5, taxOn: 'buyers' }, 'Tax on buyers (textbook Figure 7): exactly the same $3.30 / $2.80 / 90 cones.')}
${key('The surprising conclusion: taxes on sellers and taxes on buyers are equivalent', '<p>Both create a <b>tax wedge</b> between the price buyers pay and the price sellers receive, of exactly the size of the tax. The only difference is who physically sends the money to the government.</p><p>Mankiw’s picture: a bowl on the counter. Whether the buyer drops $0.50 in the bowl, or gives it to the seller who drops it in the bowl, makes no difference once the market settles.</p>')}
${key('Worked example 3.2', `<p>Same market, t = 10 on buyers. Buyers act as if the price were P + 10: Q<sub>D</sub> = 120 − 2(P + 10) = 100 − 2P.</p>
<p>100 − 2P = −30 + 3P → 130 = 5P → market price <b>P = 26</b> = what sellers get. Buyers pay 26 + 10 = <b>36</b>. Q = −30 + 78 = <b>48</b>. Identical to 3.1 ✓.</p>`)}
${lab('tax')}
${prob('p3-equiv')}` },

{ id: 'd3s3', day: 3, min: 10, title: 'Case study: can Congress split a payroll tax 50–50?', html: `
<p>FICA is a <b>payroll tax</b> (a tax on wages) that funds Social Security and Medicare: 15.3% of earnings in 2018. The law says half is paid by firms and half is deducted from workers’ paychecks.</p>
<p>Treat labor as the good and the wage as its price. The tax drives a wedge between the <b>wage firms pay</b> and the <b>wage workers receive</b>.</p>
${fig({ a: 1200, b: 40, c: 300, d: 20, tax: 6, taxOn: 'sellers', pmax: 30, qmax: 1200, xLabel: 'Quantity of labor', yLabel: 'Wage', labels: { S: 'Labor supply', D: 'Labor demand', S2: 'Supply + payroll tax' } }, 'A payroll tax places a wedge between the wage firms pay and the wage workers take home. Here labor supply is less elastic, so workers bear most of it.')}
${key('Lesson', '<p>Lawmakers decide whose <b>pocket</b> the tax comes out of, but they <b>cannot legislate the true burden</b>. Incidence is decided by supply and demand. The outcome would be the same if the law put 100% on firms or 100% on workers.</p><p>Most labor economists think labor supply is much less elastic than labor demand, so <b>workers bear most of the payroll tax</b>, far from 50–50.</p>')}
${prob('tb-5')}` },

{ id: 'd3s4', day: 3, min: 25, title: 'Elasticity decides who bears the tax', html: `
<p>Buyers and sellers share a tax, but almost never equally. The split depends on the <b>relative elasticities</b> of supply and demand.</p>
<div class="two">
${fig({ a: 140, b: 10, c: -350, d: 150, tax: 1, taxOn: 'sellers', pmax: 6, qmax: 200, labels: { S2: 'S + tax' } }, '(a) Elastic supply, inelastic demand: buyers’ price rises a lot, sellers’ price barely falls. Buyers bear most.')}
${fig({ a: 550, b: 150, c: 70, d: 10, tax: 1, taxOn: 'sellers', pmax: 6, qmax: 200, labels: { S2: 'S + tax' } }, '(b) Inelastic supply, elastic demand: sellers’ price falls a lot. Sellers bear most.')}
</div>
${key('The rule (textbook Figure 9)', '<p><b>A tax burden falls more heavily on the side of the market that is less elastic.</b></p><p>Why: elasticity measures willingness to <b>leave the market</b> when conditions get worse. The side with fewer good alternatives cannot escape, so it ends up paying.</p>')}
<h3>Formulas for exams</h3>
<div class="formula">Buyers’ share = E<sub>S</sub> ÷ (E<sub>S</sub> + E<sub>D</sub>) &nbsp;&nbsp;&nbsp; Sellers’ share = E<sub>D</sub> ÷ (E<sub>S</sub> + E<sub>D</sub>)</div>
<p>With linear curves Q<sub>D</sub> = a − bP and Q<sub>S</sub> = c + dP and a tax t:</p>
<div class="formula">P<sub>B</sub> = P* + t·d/(b + d) &nbsp;&nbsp; P<sub>S</sub> = P* − t·b/(b + d) &nbsp;&nbsp; Q<sub>t</sub> = Q* − t·bd/(b + d)</div>
<p>Check with 3.1: b = 2, d = 3, t = 10 → P<sub>B</sub> = 30 + 10·3/5 = 36 ✓, P<sub>S</sub> = 30 − 10·2/5 = 26 ✓, Q = 60 − 10·6/5 = 48 ✓.</p>
${key('Worked example 3.3: shares from elasticities', `<p>Elasticity of demand 0.5, elasticity of supply 2, tax $1.</p><p>Buyers’ share = 2 ÷ (2 + 0.5) = 0.8 → buyers pay <b>$0.80</b> more; sellers keep <b>$0.20</b> less. Demand is the inelastic side, so buyers bear most ✓.</p>
<p>And the book example: at $3 and 100 cones, E<sub>D</sub> = (100/3)·3/100 = 1, E<sub>S</sub> = 50·3/100 = 1.5 → buyers’ share = 1.5/2.5 = 60% = $0.30 of $0.50 ✓.</p>`)}
<h3>Extreme cases</h3>
<ul><li>Perfectly inelastic demand (vertical D) or perfectly elastic supply (flat S): <b>buyers pay 100%</b>.</li>
<li>Perfectly inelastic supply (vertical S) or perfectly elastic demand (flat D): <b>sellers pay 100%</b>.</li></ul>
<p>Go back to the tax lab above (Day 3, section 2) and press each preset. Predict the bar before you click.</p>
${prob('p3-shares')}${prob('p3-mcq-burden')}` },

{ id: 'd3s5', day: 3, min: 10, title: 'Case studies: the luxury tax and the stadium tax', html: `
<h3>Who paid the 1990 luxury tax?</h3>
<p>Congress taxed yachts, private planes, furs, jewellery and expensive cars to make the rich pay. But demand for yachts is very <b>elastic</b> (a millionaire can buy a bigger house or travel instead), while supply is <b>inelastic</b> in the short run (yacht factories and their workers cannot easily switch). So the burden fell mostly on <b>sellers</b>: the firms and middle-class workers who build yachts. Congress repealed most of the tax in 1993.</p>
<h3>Fenway Park (Problem 9)</h3>
<p>Seating is fixed at about 38,000, so ticket supply is <b>perfectly inelastic</b> (vertical). Boston levies a $5 tax per ticket on buyers.</p>
${fig({ a: 76000, b: 400, vertQ: 38000, tax: 5, taxOn: 'buyers', pmax: 160, qmax: 76000, xLabel: 'Tickets', yLabel: 'Ticket price', labels: { S: 'Supply (38,000 seats)', D2: 'D − $5' } }, 'Vertical supply: the price the team receives falls by the full $5; fans pay exactly what they paid before.')}
${key('Answer', '<p>Quantity cannot change, so the demand curve shifting down by $5 lowers the market price by the full $5. Fans’ total cost (price + tax) is unchanged. <b>The whole burden falls on the team’s owners.</b></p>')}
${prob('tb-6')}` },

{ id: 'd3s6', day: 3, min: 15, title: 'Textbook tax problems, fully worked', html: `${prob('tb-10d')}${prob('tb-4')}${prob('tb-7')}${prob('p3-qq7')}${prob('p3-qq8')}` },

{ id: 'd3s7', day: 3, min: 25, title: 'Chapter summary and final exam', html: `
<h3>Chapter in a nutshell</h3>
<ul><li>A <b>price ceiling</b> is a legal maximum (rent control). If it is below equilibrium it binds, Q<sub>D</sub> &gt; Q<sub>S</sub>, and the shortage forces sellers to ration among buyers.</li>
<li>A <b>price floor</b> is a legal minimum (minimum wage). If it is above equilibrium it binds, Q<sub>S</sub> &gt; Q<sub>D</sub>, and the surplus forces buyers’ demand to be rationed among sellers.</li>
<li>A <b>tax</b> shrinks the market: equilibrium quantity falls.</li>
<li>A tax puts a <b>wedge</b> between what buyers pay and what sellers receive. Both sides share the burden, and the split does <b>not</b> depend on who the law taxes.</li>
<li>The burden falls mostly on the <b>less elastic</b> side of the market.</li></ul>
<p>Now take the <a href="#exam">final exam</a> (about 20 minutes, 16 questions, scored). Then review any topic you missed on the <a href="#cheat">cheat sheet</a>.</p>` }
];

// ───────────────────────── PROBLEMS ─────────────────────────
// kind: num (fields with numeric answers), mcq (opts + ans index), open (model answer).
const P = {};
const add = (id, o) => { P[id] = o; };

add('p1-eq', { title: 'Find the equilibrium', kind: 'num',
  q: 'Q<sub>D</sub> = 200 − 4P and Q<sub>S</sub> = 20 + 2P. Find the equilibrium price and quantity.',
  fields: [{ l: 'P*', ans: 30 }, { l: 'Q*', ans: 80 }],
  hint: 'Set 200 − 4P = 20 + 2P and collect the P terms.',
  steps: ['200 − 4P = 20 + 2P', '200 − 20 = 4P + 2P → 180 = 6P', '<b>P* = 30</b>', 'Q<sub>D</sub> = 200 − 4·30 = 80; check Q<sub>S</sub> = 20 + 60 = 80 ✓ → <b>Q* = 80</b>',
    fig({ a: 200, b: 4, c: 20, d: 2, pmax: 55, qmax: 220 })] });

add('p1-ceil-basic', { title: 'A binding ceiling', kind: 'num',
  q: 'Same market: Q<sub>D</sub> = 200 − 4P, Q<sub>S</sub> = 20 + 2P (P* = 30). The government sets a price ceiling of 24. Find Q<sub>D</sub>, Q<sub>S</sub>, the shortage and the quantity actually sold.',
  fields: [{ l: 'Q<sub>D</sub>', ans: 104 }, { l: 'Q<sub>S</sub>', ans: 68 }, { l: 'Shortage', ans: 36 }, { l: 'Quantity sold', ans: 68 }],
  hint: '24 is below 30, so the ceiling binds and the price is 24. Plug 24 into both equations.',
  steps: ['Is it binding? 24 &lt; 30 → yes, price = 24.', 'Q<sub>D</sub> = 200 − 4·24 = 104', 'Q<sub>S</sub> = 20 + 2·24 = 68', 'Shortage = 104 − 68 = <b>36</b>', 'Quantity sold = the smaller of the two = Q<sub>S</sub> = <b>68</b>',
    fig({ a: 200, b: 4, c: 20, d: 2, ceiling: 24, pmax: 55, qmax: 220 })] });

add('p1-ceil-mcq', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'In a market with a binding price ceiling, the government <b>raises</b> the ceiling a little (it stays below equilibrium). What happens?',
  opts: ['The surplus grows', 'The shortage grows', 'The surplus shrinks', 'The shortage shrinks'], ans: 3,
  steps: ['A higher legal price moves the ceiling closer to equilibrium.', 'Q<sub>S</sub> rises and Q<sub>D</sub> falls, so the gap Q<sub>D</sub> − Q<sub>S</sub> gets smaller: <b>the shortage shrinks</b>.', 'There is no surplus under a ceiling at all, which rules out two options.'] });

add('p1-gas', { title: 'Supply shock under a ceiling', kind: 'num',
  q: 'Q<sub>D</sub> = 60 − 5P. Supply was Q<sub>S</sub> = 5P, and the ceiling is $7. A drought shifts supply to Q<sub>S</sub> = 5P − 20. Find the free-market price after the drought and the shortage at the ceiling.',
  fields: [{ l: 'Equilibrium P before', ans: 6 }, { l: 'Free-market P after', ans: 8 }, { l: 'Shortage at $7', ans: 10 }],
  hint: 'Solve twice: once with the old supply, once with the new. Then compare the new price with $7.',
  steps: ['Before: 60 − 5P = 5P → P = 6 (Q = 30). $7 &gt; $6 so the ceiling is not binding.', 'After: 60 − 5P = 5P − 20 → 80 = 10P → <b>P = 8</b> (Q = 20).', '$8 &gt; $7 → the ceiling now binds.', 'At $7: Q<sub>D</sub> = 60 − 35 = 25; Q<sub>S</sub> = 35 − 20 = 15 → <b>shortage = 10</b>.',
    fig({ a: 60, b: 5, c: 0, d: 5, shiftC: -20, ceiling: 7, pmax: 13, qmax: 65 })] });

add('p1-rent-mcq', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'Rent control causes larger shortages in the ______ run because over that horizon supply and demand are ______ elastic.',
  opts: ['long; more', 'long; less', 'short; more', 'short; less'], ans: 0,
  steps: ['Given time, landlords stop building and maintaining, and more people seek their own apartment.', 'Both curves become flatter (<b>more elastic</b>) in the <b>long</b> run, so the same rent gap opens a bigger shortage.'] });

add('p1-1', { title: 'Practice 1.1: ceiling above or below?', kind: 'num',
  q: 'Q<sub>D</sub> = 90 − 3P, Q<sub>S</sub> = 6P − 18. (a) Find P* and Q*. (b) A ceiling of 15 is imposed: what quantity is sold? (c) A ceiling of 10: what is the shortage?',
  fields: [{ l: 'P*', ans: 12 }, { l: 'Q*', ans: 54 }, { l: 'Q sold at ceiling 15', ans: 54 }, { l: 'Shortage at ceiling 10', ans: 18 }],
  hint: 'A ceiling above P* does nothing.',
  steps: ['90 − 3P = 6P − 18 → 108 = 9P → <b>P* = 12</b>, Q* = 90 − 36 = <b>54</b>.', 'Ceiling 15 &gt; 12 → not binding → <b>54</b> sold at P = 12.', 'Ceiling 10 &lt; 12 → binding. Q<sub>D</sub> = 90 − 30 = 60; Q<sub>S</sub> = 60 − 18 = 42.', 'Shortage = 60 − 42 = <b>18</b>.',
    fig({ a: 90, b: 3, c: -18, d: 6, ceiling: 10, pmax: 32, qmax: 100 })] });

add('p1-2', { title: 'Practice 1.2: the real price', kind: 'num',
  q: 'In Practice 1.1 with the ceiling at 10, only 42 units are supplied. What is the highest price a buyer would pay for the 42nd unit? How large is the gap between that value and the legal price?',
  fields: [{ l: 'Max price for unit 42', ans: 16 }, { l: 'Gap', ans: 6 }],
  hint: 'Read the demand curve at Q = 42: solve 42 = 90 − 3P.',
  steps: ['42 = 90 − 3P → 3P = 48 → <b>P = 16</b>.', 'Gap = 16 − 10 = <b>6</b> per unit: room for waiting costs, bribes or black-market mark-ups.'] });

add('p1-3', { title: 'Practice 1.3: concerts (Problem 1)', kind: 'mcq',
  q: 'Lovers of classical music persuade Congress to impose a $40 ceiling on concert tickets. If the ceiling is binding, do more or fewer people attend concerts?',
  opts: ['More, because tickets are cheaper', 'Fewer, or the same if the number of seats is fixed', 'Exactly the same in every case', 'More, because demand shifts right'], ans: 1,
  steps: ['A binding ceiling means price is held below equilibrium.', 'The quantity traded is the <b>quantity supplied</b> at $40, which is less than the equilibrium quantity (fewer concerts are staged).', 'If supply is perfectly inelastic (a fixed hall that always plays), attendance stays the same; only who gets the tickets changes.', 'If the ceiling is above equilibrium, nothing changes. Demand does not shift: a price change moves along the curve.'] });

add('p1-4', { title: 'Practice 1.4: rent control numbers', kind: 'num',
  q: 'Short run: Q<sub>D</sub> = 5,000 − R, Q<sub>S</sub> = 2,000 + 2R. Long run: Q<sub>D</sub> = 7,000 − 3R, Q<sub>S</sub> = 6R − 2,000. (a) Check both give R = 1,000. (b) Rent is capped at $800: find the shortage in each run.',
  fields: [{ l: 'Short-run shortage', ans: 600 }, { l: 'Long-run shortage', ans: 1800 }],
  hint: 'Plug R = 800 into all four equations.',
  steps: ['SR: 5,000 − R = 2,000 + 2R → R = 1,000 ✓. LR: 7,000 − 3R = 6R − 2,000 → R = 1,000 ✓ (Q = 4,000 both).', 'SR at 800: Q<sub>D</sub> = 4,200, Q<sub>S</sub> = 3,600 → shortage <b>600</b>.', 'LR at 800: Q<sub>D</sub> = 4,600, Q<sub>S</sub> = 2,800 → shortage <b>1,800</b>, three times larger: more elastic curves.'] });

add('p1-5', { title: 'Practice 1.5: graph reading', kind: 'mcq',
  q: 'A binding price ceiling is introduced. Which statement is TRUE?',
  opts: ['The supply curve shifts left', 'The quantity sold rises because more buyers can afford the good', 'The quantity sold falls to the quantity supplied at the ceiling', 'The demand curve shifts right'], ans: 2,
  steps: ['Price controls do not shift curves; they move us <b>along</b> both curves to the controlled price.', 'At a price below equilibrium Q<sub>S</sub> is lower than before, and you cannot buy what is not supplied.'] });

add('p1-6', { title: 'Practice 1.6: explain in words', kind: 'open',
  q: 'Explain, as you would in an exam, why economists blamed the 1973 gas lines on US price regulation rather than on OPEC. Use the words: supply, binding, shortage.',
  model: 'OPEC’s production cut raised the price of crude oil, a key input, so the <b>supply</b> of gasoline shifted left and the equilibrium price rose. Before the shock the price ceiling was above equilibrium and had no effect. After the shock the free-market price would have risen above the ceiling, so the ceiling became <b>binding</b>: at the legal price quantity demanded exceeded quantity supplied, creating a <b>shortage</b> that was rationed by long lines. Without the ceiling, the price would simply have risen and there would have been no lines; that is why the lines are blamed on the regulation.' });

// Day 2
add('p2-floor-basic', { title: 'A binding floor', kind: 'num',
  q: 'Q<sub>D</sub> = 90 − 3P, Q<sub>S</sub> = 6P − 18 (P* = 12, Q* = 54). A price floor of 15 is set. Find Q<sub>D</sub>, Q<sub>S</sub>, the surplus and quantity sold.',
  fields: [{ l: 'Q<sub>D</sub>', ans: 45 }, { l: 'Q<sub>S</sub>', ans: 72 }, { l: 'Surplus', ans: 27 }, { l: 'Quantity sold', ans: 45 }],
  hint: '15 &gt; 12, so it binds. Plug 15 in both.',
  steps: ['Q<sub>D</sub> = 90 − 45 = 45', 'Q<sub>S</sub> = 90 − 18 = 72', 'Surplus = 72 − 45 = <b>27</b>', 'Sold = Q<sub>D</sub> = <b>45</b> (buyers are the short side).', fig({ a: 90, b: 3, c: -18, d: 6, floor: 15, pmax: 32, qmax: 100 })] });

add('p2-wage-mcq', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'An increase in the minimum wage <b>reduces</b> the total amount paid to the affected workers if the price elasticity of ______ is ______ than one.',
  opts: ['supply; greater', 'supply; less', 'demand; greater', 'demand; less'], ans: 2,
  steps: ['Total wage payments = wage × employment, and employment is read off the labor <b>demand</b> curve.', 'If labor demand is elastic (&gt; 1), the % drop in jobs exceeds the % rise in the wage, so total payments fall.'] });

add('p2-eval', { title: 'Which policy?', kind: 'mcq',
  q: 'A city wants to make housing affordable without creating a housing shortage. Which policy fits best?',
  opts: ['A tighter rent control', 'A rent subsidy paid to low-income families', 'A price floor on rents', 'A tax on landlords'], ans: 1,
  steps: ['Rent control is a ceiling: it reduces quantity supplied and creates a shortage.', 'A rent subsidy lets landlords keep getting the market rent, so supply does not fall. Its cost is the taxes needed to pay for it.'] });

add('tb-3', { title: 'Textbook Problem 3: Frisbees', kind: 'num',
  q: `<table class="cmp sm"><thead><tr><th>Price</th><th>Q demanded (m)</th><th>Q supplied (m)</th></tr></thead><tbody>
  <tr><td>$11</td><td>1</td><td>15</td></tr><tr><td>10</td><td>2</td><td>12</td></tr><tr><td>9</td><td>4</td><td>9</td></tr><tr><td>8</td><td>6</td><td>6</td></tr><tr><td>7</td><td>8</td><td>3</td></tr><tr><td>6</td><td>10</td><td>1</td></tr></tbody></table>
  (a) Equilibrium price and quantity? (b) A price floor $2 above equilibrium: market price and Frisbees sold? (c) The floor is repealed and a ceiling $1 below the old floor is set: market price and quantity sold?`,
  fields: [{ l: '(a) P*', ans: 8 }, { l: '(a) Q* (millions)', ans: 6 }, { l: '(b) price', ans: 10 }, { l: '(b) sold (m)', ans: 2 }, { l: '(c) price', ans: 8 }, { l: '(c) sold (m)', ans: 6 }],
  hint: 'Equilibrium is the row where the two quantities match. Then decide whether each control binds.',
  steps: ['(a) At $8, Q<sub>D</sub> = Q<sub>S</sub> = 6 million → <b>P* = $8, Q* = 6 m</b>.', '(b) Floor = $10 &gt; $8 → binding. Price = $10; Q<sub>D</sub> = 2 m, Q<sub>S</sub> = 12 m. Sold = Q<sub>D</sub> = <b>2 million</b> (surplus 10 m).', '(c) Ceiling = $10 − $1 = $9. $9 &gt; $8 → <b>not binding</b>. The market returns to <b>$8 and 6 million</b>.'] });

add('tb-10abc', { title: 'Textbook Problem 10 (a)–(c)', kind: 'num',
  q: 'Q<sub>S</sub> = 2P, Q<sub>D</sub> = 300 − P. (a) Equilibrium? (b) A price ceiling of $90: quantity supplied, demanded, shortage? (c) A price floor of $90 instead: what happens?',
  fields: [{ l: '(a) P*', ans: 100 }, { l: '(a) Q*', ans: 200 }, { l: '(b) Q<sub>S</sub>', ans: 180 }, { l: '(b) Q<sub>D</sub>', ans: 210 }, { l: '(b) shortage', ans: 30 }, { l: '(c) price', ans: 100 }, { l: '(c) quantity', ans: 200 }],
  hint: 'For (c): is $90 above or below $100?',
  steps: ['(a) 2P = 300 − P → 3P = 300 → <b>P = 100</b>, Q = <b>200</b>.', '(b) $90 &lt; $100 → binding ceiling. Price $90; Q<sub>S</sub> = 180; Q<sub>D</sub> = 210 → <b>shortage 30</b>; 180 are sold.', fig({ a: 300, b: 1, c: 0, d: 2, ceiling: 90, pmax: 320, qmax: 320 }), '(c) A floor of $90 is <b>below</b> equilibrium → not binding: neither shortage nor surplus. Price <b>$100</b>, quantity <b>200</b>.'] });

add('tb-2', { title: 'Textbook Problem 2: cheese', kind: 'num',
  q: 'Let cheese demand be Q<sub>D</sub> = 100 − 5P and supply Q<sub>S</sub> = 10P − 50. (a) The government imposes a floor of $12: surplus? (b) Producers complain their total revenue fell. Compute revenue before and after. (c) The government buys all the surplus at $12. What does it cost taxpayers?',
  fields: [{ l: '(a) surplus', ans: 30 }, { l: '(b) revenue before', ans: 500 }, { l: '(b) revenue with floor', ans: 480 }, { l: '(c) cost to taxpayers', ans: 360 }],
  hint: 'Equilibrium first: 100 − 5P = 10P − 50.',
  steps: ['Equilibrium: 150 = 15P → P = 10, Q = 50. Floor $12 binds.', '(a) Q<sub>D</sub> = 100 − 60 = 40; Q<sub>S</sub> = 120 − 50 = 70 → <b>surplus 30</b>.', '(b) Before: 10 × 50 = <b>$500</b>. After: 12 × 40 = <b>$480</b>. Yes, revenue can fall: midpoint elasticity = (10/45)/(2/11) ≈ 1.22 &gt; 1, demand is elastic.', '(c) Government buys 30 × $12 = <b>$360</b>. Producers now sell 70 at $12 = $840 (they gain). Taxpayers lose $360. Consumers still pay $12 and buy 40, the same as under the basic floor.',
    fig({ a: 100, b: 5, c: -50, d: 10, floor: 12, govBuy: true, pmax: 22, qmax: 110, xLabel: 'Cheese', yLabel: 'Price' })] });

add('tb-1', { title: 'Textbook Problem 4-style: reading a wedge', kind: 'mcq',
  q: 'A $2 tax per case of beer is paid by <b>beer drinkers</b> (Problem 4). After the market settles, what is the difference between the price consumers pay (including tax) and the price producers receive?',
  opts: ['$0', 'Less than $2', 'Exactly $2', 'More than $2'], ans: 2,
  steps: ['Without the tax the two prices are the same: the difference is $0.', 'With the tax the wedge is always the full tax: <b>exactly $2</b>. The quantity of beer sold falls.', 'What is shared (and depends on elasticities) is how far each price moves from the old equilibrium, not the size of the wedge.'] });

add('tb-8', { title: 'Textbook Problem 8: minimum wage and elasticities', kind: 'mcq',
  q: 'The minimum wage, already binding, is raised further. The change in <b>employment</b> depends on ___ and the change in <b>unemployment</b> depends on ___.',
  opts: ['demand elasticity; demand elasticity only', 'demand elasticity; both elasticities', 'supply elasticity; both elasticities', 'both; supply elasticity only'], ans: 1,
  steps: ['Employment = quantity of labor demanded at the minimum wage → only labor <b>demand</b> matters.', 'Unemployment = Q<sub>S</sub> − Q<sub>D</sub>: the rise in people looking for work depends on supply, the fall in jobs on demand → <b>both</b>.', '(d) If labor demand is inelastic, total wage payments rise; if elastic, they fall.'] });

add('p2-1', { title: 'Practice 2.1: labor market', kind: 'num',
  q: 'L<sub>D</sub> = 600 − 20W, L<sub>S</sub> = 40W − 120. Minimum wage $15. Find the free-market wage, employment at $15, unemployment, and total wage payments before and after.',
  fields: [{ l: 'Market wage', ans: 12 }, { l: 'Employment at $15', ans: 300 }, { l: 'Unemployment', ans: 180 }, { l: 'Wage bill before', ans: 4320 }, { l: 'Wage bill after', ans: 4500 }],
  steps: ['600 − 20W = 40W − 120 → 720 = 60W → <b>W = 12</b>, L = 360.', 'At $15: L<sub>D</sub> = 600 − 300 = <b>300</b>; L<sub>S</sub> = 600 − 120 = 480.', 'Unemployment = 480 − 300 = <b>180</b>.', 'Before: 12 × 360 = <b>$4,320</b>. After: 15 × 300 = <b>$4,500</b>. It rose.', 'Why: midpoint %ΔL = −60/330 = −18.2%, %ΔW = 3/13.5 = 22.2% → E ≈ 0.82 &lt; 1, inelastic.',
    fig({ a: 600, b: 20, c: -120, d: 40, floor: 15, showBill: true, pmax: 30, qmax: 700, xLabel: 'Workers', yLabel: 'Wage', controlName: 'Minimum wage', gapName: 'Unemployment', labels: { S: 'Labor supply', D: 'Labor demand' } })] });

add('p2-2', { title: 'Practice 2.2', kind: 'mcq',
  q: 'When the government imposes a binding price floor, it causes:',
  opts: ['the supply curve to shift left', 'the demand curve to shift right', 'a shortage', 'a surplus'], ans: 3,
  steps: ['A binding floor holds the price above equilibrium: Q<sub>S</sub> &gt; Q<sub>D</sub> → <b>surplus</b>. No curve shifts.'] });

add('p2-3', { title: 'Practice 2.3', kind: 'num',
  q: 'Q<sub>D</sub> = 120 − 2P, Q<sub>S</sub> = −30 + 3P. A floor of 26 is set. What is the quantity sold and the surplus?',
  fields: [{ l: 'Quantity sold', ans: 60 }, { l: 'Surplus', ans: 0 }],
  hint: 'P* = 30. Is 26 above or below it?',
  steps: ['P* = 30, Q* = 60.', '26 &lt; 30 → the floor is <b>not binding</b>. Price stays 30; <b>60</b> are sold; surplus <b>0</b>.'] });

add('p2-4', { title: 'Practice 2.4: who wins, who loses', kind: 'mcq',
  q: 'Compared with a basic binding price floor on milk, the government also buys all unsold milk at the floor. Who gains from the purchase programme?',
  opts: ['Consumers, who now pay less', 'Producers, who sell everything they produce at the floor', 'Taxpayers', 'Nobody, it is neutral'], ans: 1,
  steps: ['Producers now sell Q<sub>S</sub> instead of Q<sub>D</sub> at the high price: they gain.', 'Consumers face the same floor price and buy the same amount.', 'Taxpayers pay floor × surplus.'] });

add('p2-5', { title: 'Practice 2.5: explain the alternative', kind: 'open',
  q: 'In 4–5 sentences, argue why an economist might prefer the Earned Income Tax Credit to a higher minimum wage, and name one drawback of the EITC.',
  model: 'A higher minimum wage is a binding price floor in the market for low-skilled labor: it raises pay for those who keep their jobs but reduces the quantity of labor demanded, causing unemployment, especially among teenagers. It is also poorly targeted, since many minimum-wage earners are not in poor families. The EITC instead supplements the earnings of low-income working families through the tax system, so firms still hire at the market wage and the help goes to the households that need it; it even encourages more people to work. Its drawback is that it costs the government money, which must be raised through taxes that have costs of their own.' });

// Day 3
add('p3-sellers', { title: 'Tax on sellers', kind: 'num',
  q: 'Q<sub>D</sub> = 200 − 4P, Q<sub>S</sub> = 20 + 2P (P* = 30, Q* = 80). A tax of $6 per unit is levied on sellers. Find the price buyers pay, the price sellers keep, the new quantity and the tax revenue.',
  fields: [{ l: 'P<sub>B</sub>', ans: 32 }, { l: 'P<sub>S</sub>', ans: 26 }, { l: 'Q', ans: 72 }, { l: 'Revenue', ans: 432 }],
  hint: 'New supply: Q<sub>S</sub> = 20 + 2(P − 6).',
  steps: ['New supply: Q<sub>S</sub> = 20 + 2(P − 6) = 8 + 2P.', '200 − 4P = 8 + 2P → 192 = 6P → <b>P<sub>B</sub> = 32</b>.', '<b>P<sub>S</sub> = 32 − 6 = 26</b>; Q = 200 − 128 = <b>72</b>.', 'Revenue = 6 × 72 = <b>432</b>. Buyers bear 2 (one third), sellers 4 (two thirds): supply is the less elastic side here (d = 2 &lt; b = 4).',
    fig({ a: 200, b: 4, c: 20, d: 2, tax: 6, taxOn: 'sellers', showRev: true, pmax: 55, qmax: 220 })] });

add('p3-equiv', { title: 'Same tax, on buyers', kind: 'num',
  q: 'Same market (Q<sub>D</sub> = 200 − 4P, Q<sub>S</sub> = 20 + 2P), but now the $6 tax is paid by buyers. Find the market price (received by sellers), the total price buyers pay, and the quantity.',
  fields: [{ l: 'Market price', ans: 26 }, { l: 'Buyers pay in total', ans: 32 }, { l: 'Q', ans: 72 }],
  steps: ['Buyers act as if the price were P + 6: Q<sub>D</sub> = 200 − 4(P + 6) = 176 − 4P.', '176 − 4P = 20 + 2P → 156 = 6P → <b>P = 26</b>.', 'Buyers pay 26 + 6 = <b>32</b>; Q = 20 + 52 = <b>72</b>. Identical outcome ✓.'] });

add('tb-5', { title: 'Textbook Problem 5: the senator’s plan', kind: 'mcq',
  q: 'A senator wants to raise revenue <b>and</b> make workers better off. An aide proposes raising the payroll tax paid by firms and using part of the revenue to cut the payroll tax paid by workers. Would it work?',
  opts: ['Yes: workers pay less tax directly', 'No: who sends the tax does not matter; a bigger total tax wedge leaves workers worse off', 'Yes, if labor supply is elastic', 'Only in the long run'], ans: 1,
  steps: ['Incidence depends only on the <b>total</b> wedge and on elasticities, not on which side writes the cheque.', 'If total payroll tax rises (to raise revenue), the wedge grows, and workers bear part of it. Since labor supply is relatively inelastic, they bear most of it.', 'So workers end up <b>worse off</b>, not better off.'] });

add('p3-shares', { title: 'Shares from elasticities', kind: 'num',
  q: 'A $2 tax is placed on a good. The price elasticity of demand is 0.6 and of supply is 1.4. How much does the price buyers pay rise, and how much does the price sellers keep fall?',
  fields: [{ l: 'Buyers pay more by', ans: 1.4 }, { l: 'Sellers keep less by', ans: 0.6 }],
  steps: ['Buyers’ share = E<sub>S</sub>/(E<sub>S</sub> + E<sub>D</sub>) = 1.4/2 = 0.7 → 0.7 × $2 = <b>$1.40</b>.', 'Sellers’ share = 0.6/2 = 0.3 → <b>$0.60</b>.', 'Check: 1.40 + 0.60 = 2 ✓. Demand is less elastic, so buyers bear more ✓.'] });

add('p3-mcq-burden', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'When a good is taxed, the burden falls <b>mainly on consumers</b> if:',
  opts: ['the tax is levied on consumers', 'the tax is levied on producers', 'supply is inelastic and demand is elastic', 'supply is elastic and demand is inelastic'], ans: 3,
  steps: ['Who is legally taxed does not matter.', 'The burden falls on the <b>less elastic</b> side. Consumers bear most when <b>demand is inelastic and supply is elastic</b>.'] });

add('tb-6', { title: 'Textbook Problem 6: luxury cars', kind: 'mcq',
  q: 'The government places a $500 tax on luxury cars. Will the price paid by consumers rise by more than $500, less than $500, or exactly $500?',
  opts: ['More than $500', 'Less than $500 (exactly $500 only if demand is perfectly inelastic or supply perfectly elastic)', 'Exactly $500 always', 'It will not rise'], ans: 1,
  steps: ['The wedge between buyer and seller prices is exactly $500.', 'Normally both sides share it, so consumers’ price rises by <b>less than $500</b>.', 'Only with perfectly inelastic demand or perfectly elastic supply do buyers bear all $500. It can never rise by more than the tax.'] });

add('tb-10d', { title: 'Textbook Problem 10(d): tax of $30', kind: 'num',
  q: 'Q<sub>D</sub> = 300 − P, Q<sub>S</sub> = 2P. A $30 tax on producers makes supply Q<sub>S</sub> = 2(P − 30). Find the price buyers pay, the price producers keep, quantity, and whether there is a shortage or surplus. Bonus: tax revenue.',
  fields: [{ l: 'Price buyers pay', ans: 120 }, { l: 'Price producers keep', ans: 90 }, { l: 'Quantity', ans: 180 }, { l: 'Shortage or surplus (0 if none)', ans: 0 }, { l: 'Tax revenue', ans: 5400 }],
  steps: ['300 − P = 2(P − 30) = 2P − 60 → 360 = 3P → <b>P = 120</b> (buyers pay).', 'Producers keep 120 − 30 = <b>90</b>. Q = 300 − 120 = <b>180</b>.', 'A tax is not a price control: the market clears at the new prices, so there is <b>neither shortage nor surplus</b>.', 'Burden: buyers +20 (two thirds), sellers −10 (one third). Revenue = 30 × 180 = <b>5,400</b>.',
    fig({ a: 300, b: 1, c: 0, d: 2, tax: 30, taxOn: 'sellers', showRev: true, pmax: 320, qmax: 320 })] });

add('tb-4', { title: 'Textbook Problem 4: beer tax with numbers', kind: 'num',
  q: 'Beer: Q<sub>D</sub> = 100 − 4P, Q<sub>S</sub> = 6P − 20 (thousand cases). A $2 tax per case is paid by drinkers. Find the price drinkers pay (with tax), the price brewers get, and the quantity.',
  fields: [{ l: 'Drinkers pay', ans: 13.2 }, { l: 'Brewers get', ans: 11.2 }, { l: 'Quantity', ans: 47.2 }],
  steps: ['No tax: 100 − 4P = 6P − 20 → P = 12, Q = 52. The difference between buyer and seller price is $0.', 'With the tax on buyers: Q<sub>D</sub> = 100 − 4(P + 2) = 92 − 4P.', '92 − 4P = 6P − 20 → 112 = 10P → P = <b>11.20</b> (brewers get).', 'Drinkers pay 11.20 + 2 = <b>13.20</b>; Q = 6·11.2 − 20 = <b>47.2</b>. The difference is exactly $2, and the quantity fell.'] });

add('tb-7', { title: 'Textbook Problem 7: gasoline tax', kind: 'open',
  q: 'A $0.50 tax per gallon is imposed to cut gasoline use. (a) Tax producers or consumers? (b) Is it more effective if demand is more elastic? (c) Are consumers helped or hurt? (d) Oil-industry workers?',
  model: '(a) It does not matter: either way the tax drives a $0.50 wedge between the price buyers pay and the price sellers receive, and the new quantity is the same. (b) <b>More effective</b>: with more elastic (flatter) demand, the same wedge produces a bigger fall in quantity. (c) Consumers are <b>hurt</b>: they pay a higher price and buy less. (d) Workers are <b>hurt</b>: producers receive a lower price and sell less, so less labor is demanded in the industry.' });

add('p3-qq7', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'Which of these <b>increases quantity supplied, decreases quantity demanded and increases the price consumers pay</b>?',
  opts: ['Passing a tax on the good', 'Repealing a tax on the good', 'Imposing a binding price floor', 'Removing a binding price floor'], ans: 2,
  steps: ['A tax lowers quantity supplied (sellers keep less), so it fails the first test.', 'A binding floor raises the price: sellers move up their supply curve (Q<sub>S</sub> up), buyers move up their demand curve (Q<sub>D</sub> down), consumers pay more. ✓'] });

add('p3-qq8', { title: 'QuickQuiz style', kind: 'mcq',
  q: 'Which of these <b>increases quantity supplied, increases quantity demanded and decreases the price consumers pay</b>?',
  opts: ['Passing a tax on the good', 'Repealing a tax on the good', 'Imposing a binding price floor', 'Removing a binding price floor'], ans: 1,
  steps: ['Removing a floor lowers the price paid but also lowers the price sellers get, so Q<sub>S</sub> falls.', 'Repealing a tax closes the wedge: buyers pay less (Q<sub>D</sub> up) and sellers keep more (Q<sub>S</sub> up). ✓'] });

// Final exam
add('x1', { title: 'Exam 1', kind: 'mcq', q: 'A price ceiling set <b>above</b> the equilibrium price will:', opts: ['create a shortage', 'create a surplus', 'have no effect', 'shift demand left'], ans: 2, steps: ['A ceiling binds only below equilibrium. Above it the market price is already legal.'] });
add('x2', { title: 'Exam 2', kind: 'num', q: 'Q<sub>D</sub> = 150 − 5P, Q<sub>S</sub> = 10P. Find P* and Q*.', fields: [{ l: 'P*', ans: 10 }, { l: 'Q*', ans: 100 }], steps: ['150 − 5P = 10P → 150 = 15P → P = 10; Q = 100.'] });
add('x3', { title: 'Exam 3', kind: 'num', q: 'Same market (Q<sub>D</sub> = 150 − 5P, Q<sub>S</sub> = 10P). Ceiling of 8: shortage?', fields: [{ l: 'Shortage', ans: 30 }], steps: ['Q<sub>D</sub> = 150 − 40 = 110; Q<sub>S</sub> = 80 → shortage 30.'] });
add('x4', { title: 'Exam 4', kind: 'num', q: 'Same market. Floor of 12: surplus and quantity sold?', fields: [{ l: 'Surplus', ans: 30 }, { l: 'Quantity sold', ans: 90 }], steps: ['Q<sub>D</sub> = 150 − 60 = 90; Q<sub>S</sub> = 120 → surplus 30; sold 90.'] });
add('x5', { title: 'Exam 5', kind: 'num', q: 'Same market. A $3 tax on sellers. Price buyers pay, price sellers keep, quantity?', fields: [{ l: 'P<sub>B</sub>', ans: 12 }, { l: 'P<sub>S</sub>', ans: 9 }, { l: 'Q', ans: 90 }], steps: ['Q<sub>S</sub> = 10(P − 3) = 10P − 30.', '150 − 5P = 10P − 30 → 180 = 15P → P<sub>B</sub> = 12; P<sub>S</sub> = 9; Q = 90.', 'Check with the formula: P<sub>B</sub> = 10 + 3·10/15 = 12 ✓.'] });
add('x6', { title: 'Exam 6', kind: 'mcq', q: 'In Exam 5, which side bears more of the tax and why?', opts: ['Buyers: demand is less elastic (b = 5 < d = 10)', 'Sellers: supply is less elastic', 'They split it 50–50 by law', 'Sellers, because they send the money'], ans: 0, steps: ['Buyers pay +2, sellers −1. Demand reacts less to price (b = 5 vs d = 10), so the less elastic side, buyers, bear two thirds.'] });
add('x7', { title: 'Exam 7', kind: 'mcq', q: 'A $1 per-unit tax on consumers is equivalent to:', opts: ['a $1 tax on producers', 'a $1 subsidy to producers', 'a price floor $1 higher', 'a price ceiling $1 higher'], ans: 0, steps: ['Both create the same $1 wedge and the same outcome.'] });
add('x8', { title: 'Exam 8', kind: 'mcq', q: 'Long-run effects of rent control compared with short-run:', opts: ['Smaller shortage, better quality', 'Larger shortage, lower quality', 'Same shortage', 'A surplus of apartments'], ans: 1, steps: ['Curves become more elastic over time: bigger shortage; landlords lose the incentive to maintain buildings.'] });
add('x9', { title: 'Exam 9', kind: 'mcq', q: 'Ticket supply at a stadium is fixed. A $5 per-ticket tax is placed on fans. Who bears it?', opts: ['Fans entirely', 'The team’s owners entirely', 'Split 50–50', 'Nobody'], ans: 1, steps: ['Perfectly inelastic supply: the price the team gets falls by the full $5; fans’ total cost does not change.'] });
add('x10', { title: 'Exam 10', kind: 'num', q: 'Labor: L<sub>D</sub> = 800 − 40W, L<sub>S</sub> = 60W − 200. Minimum wage $12. Employment and unemployment?', fields: [{ l: 'Employment', ans: 320 }, { l: 'Unemployment', ans: 200 }], steps: ['Equilibrium: 1000 = 100W → W = 10, L = 400. $12 binds.', 'L<sub>D</sub> = 800 − 480 = 320; L<sub>S</sub> = 720 − 200 = 520 → unemployment 200.'] });
add('x11', { title: 'Exam 11', kind: 'mcq', q: 'In Exam 10, did total wage payments rise or fall?', opts: ['Rose from $4,000 to $3,840', 'Fell from $4,000 to $3,840', 'Rose from $4,000 to $6,240', 'Unchanged'], ans: 1, steps: ['Before 10 × 400 = 4,000; after 12 × 320 = 3,840 → fell; labor demand is elastic in this range (E ≈ 1.22).'] });
add('x12', { title: 'Exam 12', kind: 'num', q: 'E<sub>D</sub> = 2, E<sub>S</sub> = 0.5, tax $5. How much more do buyers pay?', fields: [{ l: 'Buyers pay more by', ans: 1 }], steps: ['Buyers’ share = 0.5/(0.5 + 2) = 0.2 → 0.2 × 5 = $1. Sellers bear $4.'] });
add('x13', { title: 'Exam 13', kind: 'mcq', q: 'The 1990 luxury tax on yachts mostly hurt:', opts: ['Rich yacht buyers', 'Yacht builders and their workers', 'The government', 'Nobody'], ans: 1, steps: ['Elastic demand, inelastic supply → burden on sellers.'] });
add('x14', { title: 'Exam 14', kind: 'mcq', q: 'Which policy helps the working poor without discouraging firms from hiring them?', opts: ['A higher minimum wage', 'A wage subsidy such as the EITC', 'A price ceiling on wages', 'A payroll tax on firms'], ans: 1, steps: ['A wage subsidy leaves the market wage that firms pay unchanged.'] });
add('x15', { title: 'Exam 15', kind: 'num', q: 'Q<sub>D</sub> = 150 − 5P, Q<sub>S</sub> = 10P with a $3 tax (Exam 5). Tax revenue? Deadweight loss (½ × tax × fall in Q)?', fields: [{ l: 'Revenue', ans: 270 }, { l: 'Deadweight loss', ans: 15 }], steps: ['Revenue = 3 × 90 = 270.', 'DWL = ½ × 3 × (100 − 90) = 15 (this triangle is Chapter 8’s topic).'] });
add('x16', { title: 'Exam 16', kind: 'mcq', q: 'In a market with a binding price ceiling, which mechanism does NOT ration the good?', opts: ['Waiting lines', 'Sellers’ personal preferences', 'Bribes', 'The price rising to equilibrium'], ans: 3, steps: ['By law the price cannot rise: that is exactly why non-price rationing appears.'] });

window.CONTENT = { DAYS, SECTIONS, PROBLEMS: P, EXAM: ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8', 'x9', 'x10', 'x11', 'x12', 'x13', 'x14', 'x15', 'x16'] };
}
