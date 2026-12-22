/* Spark question generators: endless practice with fresh numbers and full working.
   Each make() returns {q, a, unit, steps, p}. p holds the inputs so tests can re-check the answer independently. */
(function (S) {
  var f = S.fmt, R = S.R, PI2F = 2 * Math.PI * 50, R3 = Math.sqrt(3);
  function deg(x) { return x * 180 / Math.PI; }
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }

  /* ----- Module 0 ----- */
  g('prefix', 'm0t1', 'Unit prefixes', function () {
    var c = R.pick([
      ['transformer rating', 'kVA', 'MVA', 1e-3, function () { return R.pick([315, 500, 800, 1000, 1250, 1600, 2000, 2500]); }],
      ['fault current', 'A', 'kA', 1e-3, function () { return R.step(1500, 25000, 250); }],
      ['cable resistance', 'Ω', 'mΩ', 1e3, function () { return R.step(0.005, 0.95, 0.005); }],
      ['generator output', 'kW', 'MW', 1e-3, function () { return R.step(250, 9500, 50); }],
      ['RCD trip current', 'A', 'mA', 1e3, function () { return R.pick([0.01, 0.03, 0.1, 0.3, 0.5]); }],
      ['wind farm output', 'MW', 'GW', 1e-3, function () { return R.step(150, 3500, 50); }]]);
    var v = c[4](), a = v * c[3];
    return { q: 'A ' + c[0] + ' is ' + f(v, 4) + ' ' + c[1] + '. What is that in ' + c[2] + '?', a: a, unit: c[2], tol: 0.005,
      steps: [c[3] > 1 ? '1 ' + c[1] + ' = ' + f(c[3]) + ' ' + c[2] + ', so multiply by ' + f(c[3]) : '1 ' + c[2] + ' = ' + f(1 / c[3]) + ' ' + c[1] + ', so divide by ' + f(1 / c[3]), f(v, 4) + ' → ' + f(a, 4) + ' ' + c[2]], p: { v: v, k: c[3] } };
  });
  g('rect2polar', 'm0t1', 'Rectangular to polar', function () {
    var r = R.int(1, 20), x = R.int(1, 20), mag = Math.hypot(r, x), ang = deg(Math.atan2(x, r)), askMag = R.chance(0.5);
    return { q: 'Convert Z = ' + r + ' + j' + x + ' Ω to polar form. What is the ' + (askMag ? 'magnitude |Z|?' : 'angle θ in degrees?'), a: askMag ? mag : ang, unit: askMag ? 'Ω' : '°',
      steps: ['|Z| = √(' + r + '² + ' + x + '²) = √' + (r * r + x * x) + ' = ' + f(mag) + ' Ω', 'θ = tan⁻¹(' + x + ' ÷ ' + r + ') = ' + f(ang) + '°', 'Z = ' + f(mag) + ' ∠ ' + f(ang) + '° Ω'], p: { r: r, x: x, askMag: askMag } };
  });
  g('pythag', 'm0t1', 'Power triangle (Pythagoras)', function () {
    var P = R.step(10, 400, 5), Q = R.step(5, Math.min(300, P * 1.3), 5), S2 = Math.hypot(P, Q);
    if (R.chance(0.5)) return { q: 'A load uses ' + P + ' kW and ' + Q + ' kvar. What is its apparent power?', a: S2, unit: 'kVA', steps: ['S = √(P² + Q²)', '= √(' + P + '² + ' + Q + '²) = ' + f(S2) + ' kVA'], p: { P: P, Q: Q, ask: 'S' } };
    return { q: 'A load uses ' + P + ' kW and ' + Q + ' kvar. What is its power factor?', a: P / S2, unit: '', steps: ['S = √(' + P + '² + ' + Q + '²) = ' + f(S2) + ' kVA', 'pf = P ÷ S = ' + P + ' ÷ ' + f(S2) + ' = ' + f(P / S2)], p: { P: P, Q: Q, ask: 'pf' } };
  });
  g('ohm', 'm0t2', 'Ohm\u2019s law', function () {
    if (R.chance(0.5)) {
      var V = R.pick([230, 230, 400, 110, 24]), Rr = R.step(0.2, 60, 0.1), I = V / Rr;
      return { q: 'A ' + V + ' V supply is connected across a resistance of ' + f(Rr) + ' Ω. What current flows?', a: I, unit: 'A', steps: ['I = V ÷ R', '= ' + V + ' ÷ ' + f(Rr) + ' = ' + f(I) + ' A'], p: { V: V, R: Rr, ask: 'I' } };
    }
    var V2 = 230, I2 = R.step(80, 2000, 10), R2 = V2 / I2;
    return { q: 'In an earth fault on a 230 V circuit, ' + I2 + ' A flows. What is the total loop impedance? (Treat it as resistance.)', a: R2, unit: 'Ω', steps: ['R = V ÷ I', '= 230 ÷ ' + I2 + ' = ' + f(R2) + ' Ω'], p: { V: V2, I: I2, ask: 'R' } };
  });
  g('power1', 'm0t2', 'Current drawn by an appliance', function () {
    var c = R.pick([['electric shower', 7.5, 10.8, 0.1], ['kettle', 2.2, 3.0, 0.1], ['immersion heater', 2.5, 3.0, 0.5], ['EV charger', 3.6, 7.4, 0.2], ['oven', 2.0, 4.0, 0.1], ['storage heater', 1.5, 3.4, 0.1]]);
    var P = R.step(c[1], c[2], c[3]), I = P * 1000 / 230;
    return { q: 'A ' + f(P) + ' kW ' + c[0] + ' runs on 230 V (resistive, pf 1). What current does it draw?', a: I, unit: 'A', steps: ['I = P ÷ V', '= ' + f(P * 1000, 4) + ' ÷ 230 = ' + f(I) + ' A'], p: { P: P } };
  });
  g('energy', 'm0t2', 'Energy and running cost', function () {
    var P = R.step(0.5, 12, 0.5), h = R.step(1, 10, 0.5), p = R.int(18, 34), cost = P * h * p / 100;
    return { q: 'A ' + f(P) + ' kW load runs for ' + f(h) + ' hours. Electricity costs ' + p + 'p per kWh. What does it cost, in pounds?', a: cost, unit: '£', steps: ['Energy = ' + f(P) + ' kW × ' + f(h) + ' h = ' + f(P * h) + ' kWh', 'Cost = ' + f(P * h) + ' × £' + (p / 100).toFixed(2) + ' = £' + cost.toFixed(2)], p: { P: P, h: h, pence: p } };
  });
  g('eff', 'm0t2', 'Efficiency', function () {
    var out = R.pick([1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75]), e = R.step(0.82, 0.96, 0.01), inp = out / e;
    return { q: 'A motor delivers ' + out + ' kW at its shaft and is ' + Math.round(e * 100) + '% efficient. What electrical power does it draw?', a: inp, unit: 'kW', steps: ['Input = output ÷ efficiency', '= ' + out + ' ÷ ' + e.toFixed(2) + ' = ' + f(inp) + ' kW'], p: { out: out, e: e } };
  });
  g('parallel', 'm0t3', 'Resistances in parallel', function () {
    var a = R.step(0.02, 2, 0.01), b = R.step(0.02, 2, 0.01), r = a * b / (a + b);
    return { q: 'Two conductors of ' + f(a) + ' Ω and ' + f(b) + ' Ω are connected in parallel. What is the combined resistance?', a: r, unit: 'Ω', steps: ['R = R₁R₂ ÷ (R₁ + R₂)', '= (' + f(a) + ' × ' + f(b) + ') ÷ (' + f(a) + ' + ' + f(b) + ')', '= ' + f(a * b) + ' ÷ ' + f(a + b) + ' = ' + f(r) + ' Ω'], p: { a: a, b: b } };
  });
  g('vdropsimple', 'm0t3', 'Voltage at the load', function () {
    var I = R.step(5, 60, 1), Rc = R.step(0.05, 0.6, 0.01), d = I * Rc, Vl = 230 - d;
    return { q: 'A 230 V supply feeds a ' + I + ' A load through cable with a total (there and back) resistance of ' + f(Rc) + ' Ω. What voltage reaches the load?', a: Vl, unit: 'V', tol: 0.005,
      steps: ['Drop = I × R = ' + I + ' × ' + f(Rc) + ' = ' + f(d) + ' V', 'Load voltage = 230 − ' + f(d) + ' = ' + f(Vl, 4) + ' V', 'Percentage drop = ' + f(d / 230 * 100) + '%'], p: { I: I, R: Rc } };
  });

  /* ----- Module 1 ----- */
  g('xl', 'm1t2', 'Inductive reactance', function () {
    var L = R.step(1, 300, 1), X = PI2F * L / 1000;
    return { q: 'What is the reactance of a ' + L + ' mH inductor at 50 Hz?', a: X, unit: 'Ω', steps: ['X_L = 2πfL', '= 2π × 50 × ' + f(L / 1000) + ' = 314.16 × ' + f(L / 1000), '= ' + f(X) + ' Ω'], p: { L: L } };
  });
  g('xc', 'm1t2', 'Capacitive reactance', function () {
    var C = R.step(5, 1000, 5), X = 1 / (PI2F * C * 1e-6);
    return { q: 'What is the reactance of a ' + C + ' µF capacitor at 50 Hz?', a: X, unit: 'Ω', steps: ['X_C = 1 ÷ (2πfC)', '= 1 ÷ (314.16 × ' + C + ' × 10⁻⁶)', '= 1 ÷ ' + f(PI2F * C * 1e-6) + ' = ' + f(X) + ' Ω'], p: { C: C } };
  });
  g('rlcurrent', 'm1t2', 'Current in an R-L load', function () {
    var r = R.step(2, 40, 0.5), x = R.step(1, 30, 0.5), V = R.pick([230, 230, 400]), z = Math.hypot(r, x), I = V / z;
    return { q: 'A load with R = ' + f(r) + ' Ω and X_L = ' + f(x) + ' Ω is connected to ' + V + ' V, 50 Hz. What current flows?', a: I, unit: 'A', steps: ['|Z| = √(' + f(r) + '² + ' + f(x) + '²) = ' + f(z) + ' Ω', 'I = V ÷ |Z| = ' + V + ' ÷ ' + f(z) + ' = ' + f(I) + ' A', 'Current lags voltage by tan⁻¹(' + f(x) + ' ÷ ' + f(r) + ') = ' + f(deg(Math.atan2(x, r))) + '°'], p: { r: r, x: x, V: V } };
  });
  g('powertri', 'm1t3', 'P, Q and S from V, I and pf', function () {
    var V = 230, I = R.step(2, 60, 1), pf = R.step(0.6, 0.98, 0.01), S2 = V * I / 1000, P = S2 * pf, Q = S2 * Math.sqrt(1 - pf * pf), ask = R.pick(['P', 'Q', 'S']);
    var base = ['S = V × I = 230 × ' + I + ' = ' + f(S2 * 1000, 4) + ' VA = ' + f(S2) + ' kVA'];
    if (ask === 'S') return { q: 'A single-phase load draws ' + I + ' A at 230 V with power factor ' + pf.toFixed(2) + ' lagging. What is its apparent power?', a: S2, unit: 'kVA', steps: base, p: { I: I, pf: pf, ask: ask } };
    if (ask === 'P') return { q: 'A single-phase load draws ' + I + ' A at 230 V with power factor ' + pf.toFixed(2) + ' lagging. What real power does it use?', a: P, unit: 'kW', steps: base.concat(['P = S × pf = ' + f(S2) + ' × ' + pf.toFixed(2) + ' = ' + f(P) + ' kW']), p: { I: I, pf: pf, ask: ask } };
    return { q: 'A single-phase load draws ' + I + ' A at 230 V with power factor ' + pf.toFixed(2) + ' lagging. What reactive power does it draw?', a: Q, unit: 'kvar', steps: base.concat(['sin φ = √(1 − ' + pf.toFixed(2) + '²) = ' + f(Math.sqrt(1 - pf * pf)), 'Q = S × sin φ = ' + f(S2) + ' × ' + f(Math.sqrt(1 - pf * pf)) + ' = ' + f(Q) + ' kvar']), p: { I: I, pf: pf, ask: ask } };
  });
  g('pfcurrent', 'm1t3', 'Current at a given power factor', function () {
    var P = R.step(1, 20, 0.5), pf = R.step(0.6, 1, 0.05), I = P * 1000 / (230 * pf);
    return { q: 'A ' + f(P) + ' kW single-phase load on 230 V has a power factor of ' + pf.toFixed(2) + '. What current does it draw?', a: I, unit: 'A', steps: ['I = P ÷ (V × pf)', '= ' + f(P * 1000, 4) + ' ÷ (230 × ' + pf.toFixed(2) + ')', '= ' + f(P * 1000, 4) + ' ÷ ' + f(230 * pf) + ' = ' + f(I) + ' A'], p: { P: P, pf: pf } };
  });
  g('pfcorr', 'm1t4', 'Sizing power factor correction', function () {
    var P = R.step(20, 800, 10), p1 = R.step(0.65, 0.88, 0.01), p2 = R.pick([0.92, 0.95, 0.95, 0.97, 0.98]);
    var t1 = Math.tan(Math.acos(p1)), t2 = Math.tan(Math.acos(p2)), Qc = P * (t1 - t2);
    return { q: 'A site takes ' + P + ' kW at a power factor of ' + p1.toFixed(2) + ' lagging. How many kvar of capacitors raise it to ' + p2.toFixed(2) + '?', a: Qc, unit: 'kvar',
      steps: ['φ₁ = cos⁻¹(' + p1.toFixed(2) + ') = ' + f(deg(Math.acos(p1))) + '°, tan φ₁ = ' + f(t1), 'φ₂ = cos⁻¹(' + p2.toFixed(2) + ') = ' + f(deg(Math.acos(p2))) + '°, tan φ₂ = ' + f(t2), 'Q_c = P × (tan φ₁ − tan φ₂) = ' + P + ' × (' + f(t1) + ' − ' + f(t2) + ')', '= ' + f(Qc) + ' kvar'], p: { P: P, p1: p1, p2: p2 } };
  });
  g('pfcap', 'm1t4', 'Capacitance for a PFC bank', function () {
    var Q = R.pick([10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 100]), C = Q * 1000 / (3 * PI2F * 400 * 400) * 1e6;
    return { q: 'A ' + Q + ' kvar, 400 V three-phase capacitor bank is connected in delta. What capacitance is needed in each phase, in µF?', a: C, unit: 'µF',
      steps: ['Each delta capacitor sees the line voltage (400 V) and supplies a third of the kvar: ' + f(Q * 1000 / 3, 4) + ' var', 'C = Q_ph ÷ (2πf × V²) = ' + f(Q * 1000 / 3, 4) + ' ÷ (314.16 × 400²)', '= ' + f(C) + ' µF'], p: { Q: Q } };
  });
  g('threeI', 'm1t5', 'Three-phase motor current', function () {
    var out = R.pick([4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110]), e = R.step(0.86, 0.96, 0.01), pf = R.step(0.78, 0.9, 0.01), inp = out / e, I = inp * 1000 / (R3 * 400 * pf);
    return { q: 'A ' + out + ' kW motor (shaft output) runs on 400 V three-phase. Efficiency ' + Math.round(e * 100) + '%, power factor ' + pf.toFixed(2) + '. What is the line current?', a: I, unit: 'A',
      steps: ['Electrical input = ' + out + ' ÷ ' + e.toFixed(2) + ' = ' + f(inp) + ' kW', 'I = P ÷ (√3 × V_L × pf) = ' + f(inp * 1000, 4) + ' ÷ (1.732 × 400 × ' + pf.toFixed(2) + ')', '= ' + f(inp * 1000, 4) + ' ÷ ' + f(R3 * 400 * pf, 4) + ' = ' + f(I) + ' A'], p: { out: out, e: e, pf: pf } };
  });
  g('threeP', 'm1t5', 'Three-phase power', function () {
    var V = R.pick([400, 400, 400, 11000]), I = V === 400 ? R.step(10, 600, 5) : R.step(5, 150, 1), pf = R.step(0.75, 0.98, 0.01), P = R3 * V * I * pf / 1000;
    return { q: 'A balanced three-phase load draws ' + I + ' A per line at ' + (V === 400 ? '400 V' : '11 kV') + ' with power factor ' + pf.toFixed(2) + '. What real power does it use, in kW?', a: P, unit: 'kW',
      steps: ['P = √3 × V_L × I_L × pf', '= 1.732 × ' + V + ' × ' + I + ' × ' + pf.toFixed(2), '= ' + f(P * 1000, 4) + ' W = ' + f(P) + ' kW'], p: { V: V, I: I, pf: pf } };
  });
  g('stardelta', 'm1t5', 'Star and delta values', function () {
    var k = R.int(0, 3), v, a, q, st, u;
    if (k === 0) { v = R.pick([230, 240, 127, 6350, 63500]); a = v * R3; q = 'A star-connected supply has a phase (line-to-neutral) voltage of ' + f(v, 5) + ' V. What is the line voltage?'; st = ['Star: V_L = √3 × V_ph', '= 1.732 × ' + f(v, 5) + ' = ' + f(a) + ' V']; u = 'V'; }
    else if (k === 1) { v = R.pick([400, 690, 3300, 6600, 11000, 33000]); a = v / R3; q = 'A star-connected system has a line voltage of ' + f(v, 5) + ' V. What is the phase (line-to-neutral) voltage?'; st = ['Star: V_ph = V_L ÷ √3', '= ' + f(v, 5) + ' ÷ 1.732 = ' + f(a) + ' V']; u = 'V'; }
    else if (k === 2) { v = R.step(2, 200, 1); a = v * R3; q = 'Each winding of a delta-connected motor carries ' + v + ' A. What is the line current?'; st = ['Delta: I_L = √3 × I_ph', '= 1.732 × ' + v + ' = ' + f(a) + ' A']; u = 'A'; }
    else { v = R.step(2, 300, 1); a = v / R3; q = 'A delta-connected load draws ' + v + ' A in each line. What current flows in each phase winding?'; st = ['Delta: I_ph = I_L ÷ √3', '= ' + v + ' ÷ 1.732 = ' + f(a) + ' A']; u = 'A'; }
    return { q: q, a: a, unit: u, steps: st, p: { k: k, v: v } };
  });
  g('kva2amps', 'm1t5', 'Transformer full-load current', function () {
    var kva = R.pick([100, 200, 315, 500, 800, 1000, 1250, 1600, 2000]), V = R.pick([400, 400, 11000]), I = kva * 1000 / (R3 * V);
    return { q: 'What is the full-load current on the ' + (V === 400 ? '400 V' : '11 kV') + ' side of a ' + kva + ' kVA three-phase transformer?', a: I, unit: 'A',
      steps: ['I = S ÷ (√3 × V_L)', '= ' + f(kva * 1000, 7) + ' ÷ (1.732 × ' + V + ')', '= ' + f(I) + ' A'], p: { kva: kva, V: V } };
  });
})(SPARK);
/* ----- Module 2 ----- */
(function (S) {
  var f = S.fmt, R = S.R, R3 = Math.sqrt(3);
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('turns', 'm2t1', 'Transformer turns ratio', function () {
    var c = R.pick([[11000, 433], [11000, 400], [33000, 11000], [6600, 415], [400, 230], [230, 110], [132000, 33000]]), N1 = R.step(200, 3000, 20), r = c[0] / c[1], N2 = Math.round(N1 / r);
    if (N2 < 2) N2 = 2;
    if (R.chance(0.5)) { var V2 = c[0] * N2 / N1; return { q: 'A transformer has ' + N1 + ' primary turns and ' + N2 + ' secondary turns. The primary is fed at ' + f(c[0], 6) + ' V. What is the secondary voltage?', a: V2, unit: 'V', steps: ['V₂ = V₁ × N₂ ÷ N₁', '= ' + f(c[0], 6) + ' × ' + N2 + ' ÷ ' + N1 + ' = ' + f(V2) + ' V'], p: { V1: c[0], N1: N1, N2: N2, ask: 'V2' } }; }
    var I2 = R.step(50, 2000, 10), I1 = I2 * c[1] / c[0];
    return { q: 'A ' + f(c[0], 6) + ' V / ' + c[1] + ' V transformer supplies ' + I2 + ' A on its secondary. Ignoring losses, what current flows in the primary?', a: I1, unit: 'A', steps: ['I₁ = I₂ × V₂ ÷ V₁', '= ' + I2 + ' × ' + c[1] + ' ÷ ' + f(c[0], 6) + ' = ' + f(I1) + ' A'], p: { V1: c[0], V2: c[1], I2: I2, ask: 'I1' } };
  });
  g('txfault', 'm2t1', 'Transformer fault level', function () {
    var kva = R.pick([200, 315, 500, 800, 1000, 1250, 1600, 2000, 2500]), z = R.pick([4, 4.5, 4.75, 5, 5.5, 6, 6.25]), I = kva * 1000 / (R3 * 400), Isc = I * 100 / z / 1000;
    return { q: 'A ' + kva + ' kVA, 11 kV / 400 V transformer has an impedance of ' + z + '%. Assuming an infinite upstream source, what is the three-phase fault current at its LV terminals, in kA?', a: Isc, unit: 'kA',
      steps: ['I_FL = ' + f(kva * 1000, 7) + ' ÷ (√3 × 400) = ' + f(I) + ' A', 'I_sc = I_FL × 100 ÷ Z% = ' + f(I) + ' × 100 ÷ ' + z, '= ' + f(Isc * 1000, 4) + ' A = ' + f(Isc) + ' kA'], p: { kva: kva, z: z } };
  });
  g('txeff', 'm2t1', 'Transformer efficiency at part load', function () {
    var kva = R.pick([500, 800, 1000, 1600]), fe = +(kva * R.step(0.0008, 0.0016, 0.0001)).toFixed(2), cu = +(kva * R.step(0.007, 0.012, 0.0005)).toFixed(1), x = R.pick([0.25, 0.5, 0.75, 1]), pf = R.pick([1, 0.9, 0.85, 0.8]);
    var out = kva * x * pf, lc = x * x * cu, eta = out / (out + fe + lc) * 100;
    return { q: 'A ' + kva + ' kVA transformer has ' + fe + ' kW iron loss and ' + cu + ' kW full-load copper loss. What is its efficiency at ' + (x * 100) + '% load, power factor ' + pf + '? (in %)', a: eta, unit: '%', tol: 0.0005,
      steps: ['Output = ' + x + ' × ' + kva + ' × ' + pf + ' = ' + f(out, 4) + ' kW', 'Copper loss = ' + x + '² × ' + cu + ' = ' + f(lc) + ' kW', 'Total loss = ' + fe + ' + ' + f(lc) + ' = ' + f(fe + lc) + ' kW', 'η = ' + f(out, 4) + ' ÷ (' + f(out, 4) + ' + ' + f(fe + lc) + ') = ' + eta.toFixed(2) + '%'], p: { kva: kva, fe: fe, cu: cu, x: x, pf: pf }, sig: 4 };
  });
  g('syncspeed', 'm2t2', 'Synchronous speed', function () {
    var p = R.pick([2, 4, 6, 8, 10, 12]), fr = R.pick([50, 50, 50, 25, 30, 40, 60]), n = 120 * fr / p;
    return { q: 'What is the synchronous speed of a ' + p + '-pole induction motor fed at ' + fr + ' Hz' + (fr !== 50 ? ' (from a variable speed drive)' : '') + '?', a: n, unit: 'rpm', steps: ['n_s = 120 × f ÷ p', '= 120 × ' + fr + ' ÷ ' + p + ' = ' + f(n, 4) + ' rpm'], p: { p: p, f: fr } };
  });
  g('slip', 'm2t2', 'Motor slip', function () {
    var p = R.pick([2, 4, 6, 8]), ns = 6000 / p, s = R.step(0.01, 0.06, 0.005), n = Math.round(ns * (1 - s)), sl = (ns - n) / ns * 100;
    return { q: 'A ' + p + '-pole motor on 50 Hz runs at ' + n + ' rpm. What is its slip, in %?', a: sl, unit: '%', steps: ['n_s = 120 × 50 ÷ ' + p + ' = ' + ns + ' rpm', 's = (' + ns + ' − ' + n + ') ÷ ' + ns + ' = ' + f(sl / 100) + ' = ' + f(sl) + '%'], p: { p: p, n: n } };
  });
  g('motorstart', 'm2t2', 'Motor starting current', function () {
    var flc = R.step(8, 250, 1), m = R.pick([['DOL', 7, 1], ['DOL', 6, 1], ['DOL', 8, 1], ['star-delta', 7, 1 / 3], ['star-delta', 6, 1 / 3]]), I = flc * m[1] * m[2];
    return { q: 'A motor has a full-load current of ' + flc + ' A and draws ' + m[1] + ' × FLC when started direct-on-line. Estimate its starting current ' + (m[0] === 'DOL' ? 'when started DOL.' : 'if a star-delta starter is used instead.'), a: I, unit: 'A',
      steps: ['DOL starting current = ' + m[1] + ' × ' + flc + ' = ' + f(flc * m[1]) + ' A'].concat(m[0] === 'DOL' ? [] : ['Star-delta cuts line current to about 1/3 of DOL', f(flc * m[1]) + ' ÷ 3 = ' + f(I) + ' A']), p: { flc: flc, k: m[1], r: m[2] } };
  });
  g('genspeed', 'm2t3', 'Generator speed and frequency', function () {
    var p = R.pick([2, 4, 6, 8, 12, 16, 24, 40]);
    if (R.chance(0.5)) { var n = 6000 / p; return { q: 'At what speed must a ' + p + '-pole synchronous generator turn to produce 50 Hz?', a: n, unit: 'rpm', steps: ['n = 120 × f ÷ p', '= 120 × 50 ÷ ' + p + ' = ' + f(n, 4) + ' rpm'], p: { p: p, ask: 'n' } }; }
    var n2 = Math.round(6000 / p * R.step(0.97, 1.02, 0.005)), fr = p * n2 / 120;
    return { q: 'A ' + p + '-pole generator turns at ' + n2 + ' rpm. What frequency does it produce?', a: fr, unit: 'Hz', tol: 0.002, sig: 4, steps: ['f = p × n ÷ 120', '= ' + p + ' × ' + n2 + ' ÷ 120 = ' + f(fr, 4) + ' Hz'], p: { p: p, n: n2, ask: 'f' } };
  });
})(SPARK);
/* ----- Module 3 ----- */
(function (S) {
  var f = S.fmt, R = S.R, R3 = Math.sqrt(3);
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('lossratio', 'm3t1', 'Losses at different voltages', function () {
    var v = R.pick([[400, 11000], [11000, 33000], [400, 6600], [33000, 132000], [11000, 132000], [6600, 11000]]), ratio = Math.pow(v[1] / v[0], 2);
    return { q: 'The same power is sent over the same conductors at ' + f(v[0], 6) + ' V and then at ' + f(v[1], 6) + ' V (same power factor). How many times bigger are the I²R losses at ' + f(v[0], 6) + ' V?', a: ratio, unit: '×',
      steps: ['Current ∝ 1 ÷ V, so loss ∝ 1 ÷ V²', 'Ratio = (' + f(v[1], 6) + ' ÷ ' + f(v[0], 6) + ')² = ' + f(v[1] / v[0]) + '² = ' + f(ratio)], p: { a: v[0], b: v[1] } };
  });
  g('zbase', 'm3t2', 'Ohms to per-unit', function () {
    var V = R.pick([0.4, 3.3, 6.6, 11, 33, 132]), Sb = R.pick([1, 10, 100]), zb = V * V / Sb, Z = +(zb * R.step(0.02, 1.5, 0.01)).toPrecision(2), pu = Z / zb;
    return { q: 'A ' + V + ' kV circuit has an impedance of ' + f(Z) + ' Ω. What is that in per-unit on a ' + Sb + ' MVA base?', a: pu, unit: 'pu', steps: ['Z_base = V² ÷ S = ' + V + '² ÷ ' + Sb + ' = ' + f(zb, 4) + ' Ω', 'Z_pu = ' + f(Z) + ' ÷ ' + f(zb, 4) + ' = ' + f(pu) + ' pu'], p: { V: V, Sb: Sb, Z: Z } };
  });
  g('basechange', 'm3t2', 'Change of base', function () {
    var So = R.pick([0.5, 0.8, 1, 1.6, 2, 5, 10, 20, 40]), z = R.pick([4, 4.75, 5, 6, 6.25, 8, 10, 12.5]), Sn = R.pick([1, 10, 100]), zn = z / 100 * Sn / So;
    return { q: 'A ' + f(So) + ' MVA transformer has an impedance of ' + z + '% on its own rating. What is its impedance in per-unit on a ' + Sn + ' MVA base?', a: zn, unit: 'pu', steps: ['Z_old = ' + f(z / 100, 4) + ' pu on ' + f(So) + ' MVA', 'Z_new = Z_old × (S_new ÷ S_old) = ' + f(z / 100, 4) + ' × (' + Sn + ' ÷ ' + f(So) + ')', '= ' + f(zn) + ' pu'], p: { So: So, z: z, Sn: Sn } };
  });
  g('pufault', 'm3t2', 'Fault level with per-unit', function () {
    var src = R.pick([150, 200, 250, 300, 350, 500]), kva = R.pick([500, 800, 1000, 1250, 1600, 2000]), z = R.pick([4.75, 5, 5.5, 6]), Sb = kva / 1000;
    var zs = Sb / src, zt = z / 100, zt2 = zs + zt, Ib = kva * 1000 / (R3 * 400), If = Ib / zt2 / 1000;
    return { q: 'An 11 kV network with a fault level of ' + src + ' MVA feeds a ' + kva + ' kVA, 11/0.4 kV transformer with ' + z + '% impedance. Using a ' + f(Sb) + ' MVA base and adding impedances directly, what is the fault current at the 400 V terminals, in kA?', a: If, unit: 'kA',
      steps: ['Source: Z = ' + f(Sb) + ' ÷ ' + src + ' = ' + f(zs, 4) + ' pu', 'Transformer: Z = ' + f(zt, 4) + ' pu', 'Total = ' + f(zt2, 4) + ' pu', 'I_base at 400 V = ' + f(kva * 1000, 7) + ' ÷ (√3 × 400) = ' + f(Ib) + ' A', 'I_f = ' + f(Ib) + ' ÷ ' + f(zt2, 4) + ' = ' + f(If * 1000, 4) + ' A = ' + f(If) + ' kA'], p: { src: src, kva: kva, z: z } };
  });
  g('ttfault', 'm3t3', 'Earth fault current in a TT system', function () {
    var Ra = R.step(10, 200, 5), Ze = R.step(0.3, 1.5, 0.1), r12 = R.step(0.2, 1.2, 0.05), tot = Ra + Ze + r12, I = 230 / tot;
    return { q: 'In a TT installation the earth electrode resistance is ' + Ra + ' Ω. The rest of the loop (supply, line conductor and protective conductor) adds ' + f(Ze + r12) + ' Ω. What earth fault current flows at 230 V?', a: I, unit: 'A',
      steps: ['Total loop = ' + Ra + ' + ' + f(Ze + r12) + ' = ' + f(tot, 4) + ' Ω', 'I = 230 ÷ ' + f(tot, 4) + ' = ' + f(I) + ' A', 'Far too small to trip an MCB quickly, so an RCD is needed'], p: { t: tot } };
  });
})(SPARK);
/* ----- Module 4 ----- */
(function (S) {
  var f = S.fmt, R = S.R, R3 = Math.sqrt(3);
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('maxdemand', 'm4t2', 'Maximum demand with diversity', function () {
    var items = S.shuffle([['lighting', R.step(5, 40, 1), R.pick([0.9, 0.9, 1])], ['small power', R.step(10, 120, 5), R.pick([0.4, 0.5, 0.6])], ['HVAC', R.step(20, 200, 5), R.pick([0.7, 0.8, 0.9])], ['kitchen', R.step(10, 60, 5), R.pick([0.5, 0.6, 0.7])], ['lifts', R.step(10, 45, 5), R.pick([0.5, 0.6])]]).slice(0, R.int(3, 4));
    var tot = 0, st = []; items.forEach(function (x) { var v = x[1] * x[2]; tot += v; st.push(x[0] + ': ' + x[1] + ' × ' + x[2] + ' = ' + f(v) + ' kW'); });
    var pf = R.pick([0.85, 0.9, 0.95]), askI = R.chance(0.5), I = tot * 1000 / (R3 * 400 * pf);
    var desc = items.map(function (x) { return x[0] + ' ' + x[1] + ' kW (factor ' + x[2] + ')'; }).join(', ');
    st.push('Maximum demand = ' + f(tot, 4) + ' kW');
    if (!askI) return { q: 'A building has: ' + desc + '. What is the estimated maximum demand in kW?', a: tot, unit: 'kW', steps: st, p: { items: items, ask: 'kW' } };
    st.push('kVA = ' + f(tot, 4) + ' ÷ ' + pf + ' = ' + f(tot / pf) + ' kVA', 'I = ' + f(tot / pf * 1000, 4) + ' ÷ (√3 × 400) = ' + f(I) + ' A');
    return { q: 'A building has: ' + desc + '. At 400 V three-phase and power factor ' + pf + ', what is the maximum demand current per phase?', a: I, unit: 'A', steps: st, p: { items: items, pf: pf, ask: 'I' } };
  });
  g('derate', 'm4t3', 'Cable derating', function () {
    var In = R.pick([16, 20, 25, 32, 40, 50, 63, 80, 100, 125]), ca = R.pick([1, 0.94, 0.87, 0.79]), cg = R.pick([1, 0.8, 0.7, 0.65, 0.57, 0.5]), ci = R.pick([1, 1, 1, 0.5]), cc = R.pick([1, 1, 1, 0.9]), d = ca * cg * ci * cc, It = In / d;
    var parts = []; if (ca !== 1) parts.push('ambient C_a = ' + ca); if (cg !== 1) parts.push('grouping C_g = ' + cg); if (ci !== 1) parts.push('thermal insulation C_i = ' + ci); if (cc !== 1) parts.push('buried in ground C_c = ' + cc);
    if (!parts.length) { cg = 0.7; d = cg; It = In / d; parts.push('grouping C_g = 0.7'); }
    return { q: 'A circuit is protected by a ' + In + ' A MCB. Correction factors: ' + parts.join(', ') + '. What minimum tabulated current rating (I_t) must the cable have?', a: It, unit: 'A',
      steps: ['I_t ≥ I_n ÷ (product of factors)', 'Product = ' + parts.map(function (x) { return x.split('= ')[1]; }).join(' × ') + ' = ' + f(d, 4), 'I_t ≥ ' + In + ' ÷ ' + f(d, 4) + ' = ' + f(It) + ' A'], p: { In: In, d: d } };
  });
  g('adiabatic', 'm4t3', 'Adiabatic check (fault withstand)', function () {
    var I = R.step(300, 6000, 50), t = R.pick([0.01, 0.02, 0.04, 0.1, 0.2, 0.4, 1, 5]), k = R.pick([[115, 'copper / PVC'], [143, 'copper / XLPE'], [76, 'aluminium / PVC']]), Smin = Math.sqrt(I * I * t) / k[0];
    return { q: 'A conductor (' + k[1] + ', k = ' + k[0] + ') must carry a fault current of ' + I + ' A for ' + t + ' s. What is the minimum cross-sectional area?', a: Smin, unit: 'mm²',
      steps: ['S = √(I²t) ÷ k', 'I²t = ' + I + '² × ' + t + ' = ' + f(I * I * t, 4) + ' A²s', '√ = ' + f(Math.sqrt(I * I * t), 4), 'S = ' + f(Math.sqrt(I * I * t), 4) + ' ÷ ' + k[0] + ' = ' + f(Smin) + ' mm² (then pick the next standard size up)'], p: { I: I, t: t, k: k[0] } };
  });
  g('vdrop', 'm4t4', 'Voltage drop (single-phase)', function () {
    var c = R.pick([[1.5, 29], [2.5, 18], [4, 11], [6, 7.3], [10, 4.4], [16, 2.8]]), I = R.step(4, c[0] * 7, 1), L = R.step(5, 60, 1), vd = c[1] * I * L / 1000, pct = vd / 230 * 100, askPct = R.chance(0.4);
    var st = ['VD = mV/A/m × I × L ÷ 1000 = ' + c[1] + ' × ' + I + ' × ' + L + ' ÷ 1000 = ' + f(vd) + ' V', 'As a percentage: ' + f(vd) + ' ÷ 230 × 100 = ' + f(pct) + '% (' + (pct <= 3 ? 'within 3% and 5%' : pct <= 5 ? 'within 5% but over the 3% lighting guide' : 'over 5%: choose a bigger cable') + ')'];
    return { q: 'A ' + c[0] + ' mm² single-phase cable (' + c[1] + ' mV/A/m) carries ' + I + ' A over ' + L + ' m. What is the voltage drop' + (askPct ? ' as a percentage of 230 V?' : ', in volts?'), a: askPct ? pct : vd, unit: askPct ? '%' : 'V', steps: st, p: { m: c[1], I: I, L: L, pct: askPct } };
  });
  g('vdrop3', 'm4t4', 'Voltage drop (three-phase)', function () {
    var c = R.pick([[16, 2.4], [25, 1.5], [35, 1.1], [50, 0.81], [70, 0.57], [95, 0.42], [120, 0.35], [185, 0.25]]), I = R.step(20, c[0] * 3.2, 5), L = R.step(10, 150, 5), vd = c[1] * I * L / 1000, pct = vd / 400 * 100, askPct = R.chance(0.5);
    return { q: 'A three-phase sub-main (' + c[0] + ' mm², ' + c[1] + ' mV/A/m) carries ' + I + ' A over ' + L + ' m. What is the voltage drop' + (askPct ? ' as a percentage of 400 V?' : ', in volts?'), a: askPct ? pct : vd, unit: askPct ? '%' : 'V',
      steps: ['VD = ' + c[1] + ' × ' + I + ' × ' + L + ' ÷ 1000 = ' + f(vd) + ' V (line to line)', 'Percentage = ' + f(vd) + ' ÷ 400 × 100 = ' + f(pct) + '%'], p: { m: c[1], I: I, L: L, pct: askPct } };
  });
  g('mcbtrip', 'm4t5', 'MCB instant trip current', function () {
    var t = R.pick([['B', 5], ['C', 10], ['D', 20]]), In = R.pick([6, 10, 16, 20, 25, 32, 40, 50, 63]), Ia = t[1] * In;
    return { q: 'What fault current is needed to guarantee instant (magnetic) tripping of a ' + In + ' A Type ' + t[0] + ' MCB?', a: Ia, unit: 'A', steps: ['Type ' + t[0] + ' trips instantly at up to ' + t[1] + ' × I_n', t[1] + ' × ' + In + ' = ' + Ia + ' A'], p: { k: t[1], In: In } };
  });
  g('zsmax', 'm4t6', 'Maximum Zs for an MCB', function () {
    var t = R.pick([['B', 5], ['C', 10], ['D', 20]]), In = R.pick([6, 10, 16, 20, 25, 32, 40, 50, 63]), Ia = t[1] * In, z = 0.95 * 230 / Ia;
    return { q: 'Using Z_s(max) = C_min × U₀ ÷ I_a, what is the maximum earth fault loop impedance for a ' + In + ' A Type ' + t[0] + ' MCB on a 230 V TN system?', a: z, unit: 'Ω',
      steps: ['I_a = ' + t[1] + ' × ' + In + ' = ' + Ia + ' A', 'Z_s max = 0.95 × 230 ÷ ' + Ia + ' = ' + f(z) + ' Ω'], p: { Ia: Ia } };
  });
  g('zscalc', 'm4t6', 'Calculating Zs from cable data', function () {
    var c = R.pick([['1.5/1.0', 30.20], ['2.5/1.5', 19.51], ['4.0/1.5', 16.71], ['6.0/2.5', 10.49], ['10/4.0', 6.44]]), L = R.step(5, 45, 1), ze = R.pick([0.35, 0.35, 0.8, 0.2, 0.25, 0.5]), r = c[1] * L / 1000 * 1.2, zs = ze + r;
    return { q: 'A circuit uses ' + c[0] + ' mm² cable (R₁ + R₂ = ' + c[1].toFixed(2) + ' mΩ/m at 20 °C), ' + L + ' m long. Z_e = ' + ze + ' Ω. Using a 1.20 temperature factor, what is Z_s?', a: zs, unit: 'Ω',
      steps: ['R₁ + R₂ = ' + c[1].toFixed(2) + ' × ' + L + ' ÷ 1000 × 1.20 = ' + f(r) + ' Ω', 'Z_s = Z_e + (R₁ + R₂) = ' + ze + ' + ' + f(r) + ' = ' + f(zs) + ' Ω'], p: { m: c[1], L: L, ze: ze } };
  });
  g('faultcurrent', 'm4t6', 'Earth fault current from Zs', function () {
    var zs = R.step(0.1, 2.5, 0.01), I = 230 / zs;
    return { q: 'A circuit has an earth fault loop impedance of ' + f(zs) + ' Ω on a 230 V supply. What earth fault current flows?', a: I, unit: 'A', steps: ['I_f = U₀ ÷ Z_s', '= 230 ÷ ' + f(zs) + ' = ' + f(I) + ' A'], p: { zs: zs } };
  });
})(SPARK);
/* ----- Modules 5 and 6 ----- */
(function (S) {
  var f = S.fmt, R = S.R, R3 = Math.sqrt(3);
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('ik3', 'm5t1', 'Three-phase fault current (IEC 60909)', function () {
    var hv = R.chance(0.3), U = hv ? R.pick([11000, 33000]) : 400, c = 1.1, Z = hv ? R.step(0.3, 6, 0.05) : R.step(0.004, 0.08, 0.001), I = c * U / (R3 * Z) / 1000;
    return { q: 'The total impedance from the source to a fault on a ' + (hv ? f(U / 1000) + ' kV' : '400 V') + ' system is ' + f(Z) + ' Ω per phase. Using c = 1.1, what is the initial three-phase fault current, in kA?', a: I, unit: 'kA',
      steps: ['I″k = c × U_n ÷ (√3 × Z_k)', '= 1.1 × ' + U + ' ÷ (1.732 × ' + f(Z) + ')', '= ' + f(c * U, 5) + ' ÷ ' + f(R3 * Z) + ' = ' + f(I * 1000, 4) + ' A = ' + f(I) + ' kA'], p: { U: U, Z: Z } };
  });
  g('kappa', 'm5t1', 'Peak short-circuit current', function () {
    var Ik = R.step(5, 60, 0.5), xr = R.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), k = 1.02 + 0.98 * Math.exp(-3 / xr), ip = k * Math.SQRT2 * Ik;
    return { q: 'At a switchboard I″k = ' + f(Ik) + ' kA and X/R = ' + xr + '. Using κ = 1.02 + 0.98 e^(−3R/X), what is the peak current i_p, in kA?', a: ip, unit: 'kA',
      steps: ['R/X = 1 ÷ ' + xr + ' = ' + f(1 / xr) + '; e^(−3 × ' + f(1 / xr) + ') = ' + f(Math.exp(-3 / xr)), 'κ = 1.02 + 0.98 × ' + f(Math.exp(-3 / xr)) + ' = ' + f(k), 'i_p = κ × √2 × I″k = ' + f(k) + ' × 1.414 × ' + f(Ik) + ' = ' + f(ip) + ' kA'], p: { Ik: Ik, xr: xr } };
  });
  g('llfault', 'm5t1', 'Line-to-line fault current', function () {
    var I3 = R.step(2, 50, 0.5), Ill = I3 * R3 / 2;
    return { q: 'The three-phase fault current at a point is ' + f(I3) + ' kA. Assuming Z₂ = Z₁, roughly what is the line-to-line fault current there, in kA?', a: Ill, unit: 'kA', steps: ['I_LL = (√3 ÷ 2) × I_3ph', '= 0.866 × ' + f(I3) + ' = ' + f(Ill) + ' kA'], p: { I3: I3 } };
  });
  g('slg', 'm5t2', 'Earth fault with sequence impedances', function () {
    var z1 = R.step(0.02, 0.5, 0.01), z2 = R.chance(0.7) ? z1 : R.step(0.02, 0.5, 0.01), z0 = R.step(0.01, 1, 0.01), If = 3 / (z1 + z2 + z0);
    return { q: 'At a fault point (per-unit, E = 1.0): Z₁ = ' + f(z1) + ', Z₂ = ' + f(z2) + ', Z₀ = ' + f(z0) + ' pu. What is the single line-to-earth fault current in pu?', a: If, unit: 'pu',
      steps: ['I_f = 3E ÷ (Z₁ + Z₂ + Z₀)', '= 3 ÷ (' + f(z1) + ' + ' + f(z2) + ' + ' + f(z0) + ') = 3 ÷ ' + f(z1 + z2 + z0), '= ' + f(If) + ' pu', 'For comparison the three-phase fault would be 1 ÷ ' + f(z1) + ' = ' + f(1 / z1) + ' pu'], p: { s: z1 + z2 + z0 } };
  });
  g('ctsec', 'm6t1', 'CT secondary current', function () {
    var pri = R.pick([100, 150, 200, 300, 400, 600, 800, 1000, 1200, 1600, 2000, 2500, 3000]), sec = R.pick([1, 5]), I = R.step(pri * 0.1, pri * 1.2, pri / 40), Is = I * sec / pri;
    return { q: 'A ' + pri + '/' + sec + ' A CT has ' + f(I, 4) + ' A flowing in its primary. What is the secondary current?', a: Is, unit: 'A', steps: ['I_s = I_p × ' + sec + ' ÷ ' + pri, '= ' + f(I, 4) + ' × ' + sec + ' ÷ ' + pri + ' = ' + f(Is) + ' A'], p: { pri: pri, sec: sec, I: I } };
  });
  var CURVES = { SI: [0.14, 0.02, 'standard inverse'], VI: [13.5, 1, 'very inverse'], EI: [80, 2, 'extremely inverse'] };
  g('idmt', 'm6t2', 'IDMT relay operating time', function () {
    var c = R.pick(['SI', 'SI', 'VI', 'EI']), C = CURVES[c], Is = R.pick([50, 100, 150, 200, 300, 400, 600, 800]), M = R.step(2, 20, 0.5), I = Is * M, tms = R.step(0.05, 1, 0.025), base = C[0] / (Math.pow(M, C[1]) - 1), t = tms * base;
    return { q: 'An IEC ' + C[2] + ' relay (t = TMS × ' + C[0] + ' ÷ (M^' + C[1] + ' − 1)) has I_s = ' + Is + ' A and TMS = ' + tms + '. How long does it take to trip for a fault of ' + f(I, 5) + ' A?', a: t, unit: 's',
      steps: ['M = ' + f(I, 5) + ' ÷ ' + Is + ' = ' + f(M), 'M^' + C[1] + ' − 1 = ' + f(Math.pow(M, C[1]) - 1, 4), 'Time at TMS 1 = ' + C[0] + ' ÷ ' + f(Math.pow(M, C[1]) - 1, 4) + ' = ' + f(base) + ' s', 't = ' + tms + ' × ' + f(base) + ' = ' + f(t) + ' s'], p: { k: C[0], a: C[1], M: M, tms: tms } };
  });
  g('tms', 'm6t2', 'Choosing a TMS for grading', function () {
    var Is = R.pick([200, 300, 400, 600, 800, 1000]), If = Is * R.step(4, 20, 0.5), tdown = R.step(0.1, 0.6, 0.05), m = R.pick([0.3, 0.35, 0.4]), need = tdown + m, M = If / Is, base = 0.14 / (Math.pow(M, 0.02) - 1), tms = need / base;
    return { q: 'At the maximum fault current of ' + f(If, 5) + ' A, the downstream relay trips in ' + f(tdown) + ' s. The upstream standard inverse relay has I_s = ' + Is + ' A. With a ' + m + ' s grading margin, what TMS does it need (before rounding up)?', a: tms, unit: '',
      steps: ['Required time = ' + f(tdown) + ' + ' + m + ' = ' + f(need) + ' s', 'M = ' + f(If, 5) + ' ÷ ' + Is + ' = ' + f(M), 'Time at TMS 1 = 0.14 ÷ (' + f(M) + '^0.02 − 1) = ' + f(base) + ' s', 'TMS = ' + f(need) + ' ÷ ' + f(base) + ' = ' + f(tms) + ' (round up to the next available step)'], p: { need: need, M: M } };
  });
  g('zone1', 'm6t3', 'Distance relay Zone 1 reach', function () {
    var L = R.step(5, 120, 1), z = R.step(0.25, 0.45, 0.01), pc = R.pick([0.8, 0.8, 0.85]), Z1 = L * z * pc;
    return { q: 'A ' + L + ' km line has an impedance of ' + z + ' Ω/km. What is the Zone 1 reach (primary ohms) at ' + Math.round(pc * 100) + '%?', a: Z1, unit: 'Ω', steps: ['Line impedance = ' + L + ' × ' + z + ' = ' + f(L * z) + ' Ω', 'Zone 1 = ' + pc + ' × ' + f(L * z) + ' = ' + f(Z1) + ' Ω'], p: { L: L, z: z, pc: pc } };
  });
  g('zseen', 'm6t3', 'Impedance seen by a distance relay', function () {
    var V = R.pick([33, 66, 132]), dist = R.step(2, 60, 0.5), z = R.step(0.3, 0.45, 0.01), Zf = dist * z, I = V * 1000 / R3 / Zf;
    return { q: 'A distance relay on a ' + V + ' kV line measures ' + f(V * 1000 / R3 / 1000, 4) + ' kV (phase to neutral) and ' + f(I, 4) + ' A during a three-phase fault. Line impedance is ' + z + ' Ω/km. How far away is the fault, in km?', a: dist, unit: 'km',
      steps: ['Z = V ÷ I = ' + f(V * 1000 / R3, 5) + ' ÷ ' + f(I, 4) + ' = ' + f(Zf) + ' Ω', 'Distance = ' + f(Zf) + ' ÷ ' + z + ' = ' + f(dist) + ' km'], p: { dist: dist } };
  });
})(SPARK);
/* ----- Module 7 ----- */
(function (S) {
  var f = S.fmt, R = S.R;
  S.addGen('g98', { topic: 'm7t1', title: 'Inverter output current', make: function () {
    var three = R.chance(0.4), P = three ? R.step(5, 100, 1) : R.step(1, 8, 0.1), I = three ? P * 1000 / (Math.sqrt(3) * 400) : P * 1000 / 230;
    return { q: 'A ' + f(P) + ' kW ' + (three ? 'three-phase (400 V)' : 'single-phase (230 V)') + ' solar inverter exports at unity power factor. What current does it inject' + (three ? ' per phase' : '') + '?', a: I, unit: 'A',
      steps: [three ? 'I = P ÷ (√3 × 400) = ' + f(P * 1000, 5) + ' ÷ 692.8' : 'I = P ÷ 230 = ' + f(P * 1000, 5) + ' ÷ 230', '= ' + f(I) + ' A', I <= 16 ? 'That is within the G98 limit of 16 A per phase' : 'That is over 16 A per phase, so it needs a G99 application'], p: { P: P, three: three } };
  } });
})(SPARK);
(function (S) {
  var f = S.fmt, R = S.R;
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  /* ----- Module 9 (shown as Module 8): Renewables and storage ----- */
  g('pvvoc', 'm9t1', 'PV string voltage on a cold morning', function () {
    var N = R.int(8, 20), voc = R.step(37, 50, 0.1), beta = R.step(-0.35, -0.24, 0.01), T = R.pick([-10, -15]);
    var k = 1 + (beta / 100) * (T - 25), V = N * voc * k;
    return { q: 'A string has ' + N + ' panels, each with V_oc = ' + f(voc) + ' V at STC and a temperature coefficient of ' + f(beta) + ' %/°C. What is the string open-circuit voltage at a cell temperature of ' + T + ' °C?', a: V, unit: 'V',
      steps: ['Correction = 1 + (' + f(beta) + ' ÷ 100) × (' + T + ' − 25) = ' + f(k, 4), 'V_oc,string = ' + N + ' × ' + f(voc) + ' × ' + f(k, 4), '= ' + f(V) + ' V', 'Colder panels give a higher voltage, so this is the worst case for the inverter\u2019s maximum DC input'], p: { N: N, voc: voc, beta: beta, T: T } };
  });
  g('pvstring', 'm9t1', 'Most panels in a string', function () {
    var Vmax = R.pick([600, 800, 1000, 1100]), voc = R.step(37, 50, 0.1), beta = R.step(-0.35, -0.24, 0.01), T = -10;
    var vc = voc * (1 + (beta / 100) * (T - 25)), n = Math.floor(Vmax / vc);
    return { q: 'An inverter accepts up to ' + Vmax + ' V DC. Each panel has V_oc = ' + f(voc) + ' V at STC and a coefficient of ' + f(beta) + ' %/°C. Using a design minimum of −10 °C, what is the most panels you can put in one string?', a: n, unit: 'panels', tol: 0.001,
      steps: ['Cold V_oc per panel = ' + f(voc) + ' × (1 + (' + f(beta) + ' ÷ 100) × (−10 − 25)) = ' + f(vc, 4) + ' V', Vmax + ' ÷ ' + f(vc, 4) + ' = ' + f(Vmax / vc, 4), 'Round down: ' + n + ' panels'], p: { Vmax: Vmax, voc: voc, beta: beta } };
  });
  g('pvcf', 'm9t1', 'Capacity factor', function () {
    var solar = R.chance(0.6), P = solar ? R.step(3, 10, 0.5) : R.step(1, 6, 0.5), cf0 = solar ? R.step(0.085, 0.12, 0.001) : R.step(0.22, 0.45, 0.01);
    var E = Math.round(P * 8760 * cf0), cf = 100 * E / (P * 8760);
    return { q: solar ? 'A ' + f(P) + ' kWp rooftop solar system makes ' + f(E, 5) + ' kWh in a year. What is its capacity factor?' : 'A ' + f(P) + ' MW wind turbine makes ' + f(E, 6) + ' MWh in a year. What is its capacity factor?', a: cf, unit: '%',
      steps: [solar ? 'Maximum possible = ' + f(P) + ' kW × 8760 h = ' + f(P * 8760, 5) + ' kWh' : 'Maximum possible = ' + f(P) + ' MW × 8760 h = ' + f(P * 8760, 5) + ' MWh', 'Capacity factor = ' + f(E, 6) + ' ÷ ' + f(P * 8760, 5) + ' × 100 = ' + f(cf) + ' %'], p: { solar: solar, P: P, E: E } };
  });
  g('windp', 'm9t2', 'Wind turbine power', function () {
    var D = R.step(40, 160, 10), v = R.step(4, 13, 0.5), cp = R.step(0.35, 0.48, 0.01), A = Math.PI * D * D / 4, P = 0.5 * 1.225 * A * Math.pow(v, 3) * cp / 1000;
    return { q: 'A turbine has a rotor diameter of ' + D + ' m and a power coefficient C_p = ' + f(cp) + '. Air density is 1.225 kg/m³. What power does it make at a wind speed of ' + f(v) + ' m/s?', a: P, unit: 'kW',
      steps: ['Swept area A = π × ' + D + '² ÷ 4 = ' + f(A, 5) + ' m²', 'P = ½ × 1.225 × ' + f(A, 5) + ' × ' + f(v) + '³ × ' + f(cp), '= ' + f(P) + ' kW'], p: { D: D, v: v, cp: cp } };
  });
  g('battrun', 'm9t3', 'How long a battery lasts', function () {
    var E = R.pick([5, 5.2, 7.5, 9.5, 10, 13.5, 15, 20]), dod = R.step(0.8, 1, 0.05), eff = R.step(0.9, 0.97, 0.01), L = R.step(0.3, 3, 0.1), h = E * dod * eff / L;
    return { q: 'A ' + f(E) + ' kWh home battery can use ' + f(dod * 100) + '% of its capacity, and the inverter is ' + f(eff * 100) + '% efficient. How many hours can it supply a steady ' + f(L) + ' kW load?', a: h, unit: 'h',
      steps: ['Usable energy = ' + f(E) + ' × ' + f(dod) + ' = ' + f(E * dod, 4) + ' kWh', 'Delivered after the inverter = ' + f(E * dod, 4) + ' × ' + f(eff) + ' = ' + f(E * dod * eff, 4) + ' kWh', 'Time = ' + f(E * dod * eff, 4) + ' ÷ ' + f(L) + ' = ' + f(h) + ' h'], p: { E: E, dod: dod, eff: eff, L: L } };
  });
  g('vrise', 'm9t4', 'Voltage rise from exporting', function () {
    var c = R.pick([[4, 4.61], [6, 3.08], [10, 1.83], [16, 1.15], [25, 0.727]]), P = R.step(1, 3.6, 0.1), L = R.step(10, 60, 5);
    var I = P * 1000 / 230, Rl = 2 * L * c[1] / 1000, dV = I * Rl, pc = 100 * dV / 230;
    return { q: 'A ' + f(P) + ' kW single-phase inverter exports at unity power factor through ' + L + ' m of ' + c[0] + ' mm² copper cable (' + c[1] + ' mΩ per metre per conductor). What is the voltage rise in the cable, as a percentage of 230 V?', a: pc, unit: '%',
      steps: ['I = ' + f(P * 1000, 4) + ' ÷ 230 = ' + f(I) + ' A', 'Line + neutral resistance = 2 × ' + L + ' × ' + c[1] + ' ÷ 1000 = ' + f(Rl, 4) + ' Ω', 'Rise = ' + f(I) + ' × ' + f(Rl, 4) + ' = ' + f(dV) + ' V', '= ' + f(dV) + ' ÷ 230 × 100 = ' + f(pc) + ' %'], p: { P: P, L: L, r: c[1] } };
  });
})(SPARK);
(function (S) {
  var f = S.fmt, R = S.R;
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  /* ----- Module 10 (shown as Module 9): HV design and power quality ----- */
  g('mva2ka', 'm10t1', 'Fault level in MVA to kA', function () {
    var V = R.pick([6.6, 11, 33, 66, 132]), M = V <= 11 ? R.step(100, 350, 10) : V === 33 ? R.step(300, 1000, 50) : R.step(1000, 5000, 100), I = M / (Math.sqrt(3) * V);
    return { q: 'A ' + f(V) + ' kV busbar has a three-phase fault level of ' + f(M, 4) + ' MVA. What is the fault current?', a: I, unit: 'kA',
      steps: ['I = MVA ÷ (√3 × kV) = ' + f(M, 4) + ' ÷ (1.732 × ' + f(V) + ')', '= ' + f(M, 4) + ' ÷ ' + f(Math.sqrt(3) * V, 4), '= ' + f(I) + ' kA'], p: { V: V, M: M } };
  });
  g('epr', 'm10t2', 'Earth potential rise', function () {
    var I = R.step(200, 3000, 50), Re = R.step(0.1, 2, 0.05), E = I * Re;
    return { q: 'An HV earth fault drives ' + f(I, 4) + ' A into the ground through a substation earth of ' + f(Re) + ' Ω. What is the earth potential rise?', a: E, unit: 'V',
      steps: ['EPR = I_E × R_E = ' + f(I, 4) + ' × ' + f(Re), '= ' + f(E) + ' V', E > 430 ? 'Above 430 V: a telecoms "hot site", and HV and LV earths would usually be segregated' : 'At or below 430 V: the earths may be combinable, if the DNO\u2019s touch voltage check allows'], p: { I: I, Re: Re } };
  });
  g('rodres', 'm10t2', 'Earth rod resistance', function () {
    var rho = R.pick([20, 30, 50, 80, 100, 150, 200, 300, 500]), L = R.pick([1.2, 2.4, 3.6, 4.8, 6]), d = R.pick([0.0127, 0.016, 0.019]), k = Math.log(8 * L / d) - 1, Rr = rho / (2 * Math.PI * L) * k;
    return { q: 'An earth rod ' + f(L) + ' m long and ' + f(d * 1000) + ' mm in diameter is driven into soil of ' + rho + ' Ωm. Estimate its resistance using R = ρ ÷ (2πL) × (ln(8L ÷ d) − 1).', a: Rr, unit: 'Ω',
      steps: ['8L ÷ d = 8 × ' + f(L) + ' ÷ ' + d + ' = ' + f(8 * L / d, 4), 'ln(' + f(8 * L / d, 4) + ') − 1 = ' + f(k, 4), 'ρ ÷ (2πL) = ' + rho + ' ÷ ' + f(2 * Math.PI * L, 4) + ' = ' + f(rho / (2 * Math.PI * L), 4), 'R = ' + f(rho / (2 * Math.PI * L), 4) + ' × ' + f(k, 4) + ' = ' + f(Rr) + ' Ω'], p: { rho: rho, L: L, d: d } };
  });
  g('thd', 'm10t3', 'Current THD', function () {
    var I1 = R.step(20, 400, 5), h5 = R.step(0.1, 0.4, 0.01), h7 = R.step(0.05, 0.25, 0.01), h11 = R.step(0.02, 0.1, 0.01);
    var a5 = +(I1 * h5).toFixed(1), a7 = +(I1 * h7).toFixed(1), a11 = +(I1 * h11).toFixed(1), rss = Math.sqrt(a5 * a5 + a7 * a7 + a11 * a11), T = 100 * rss / I1;
    return { q: 'A drive draws ' + f(I1, 4) + ' A at 50 Hz, plus ' + a5 + ' A at the 5th, ' + a7 + ' A at the 7th and ' + a11 + ' A at the 11th harmonic. What is the current THD?', a: T, unit: '%',
      steps: ['√(' + a5 + '² + ' + a7 + '² + ' + a11 + '²) = ' + f(rss, 4) + ' A', 'THD = ' + f(rss, 4) + ' ÷ ' + f(I1, 4) + ' × 100 = ' + f(T) + ' %'], p: { I1: I1, a5: a5, a7: a7, a11: a11 } };
  });
  g('hres', 'm10t3', 'Capacitor resonance', function () {
    var Ssc = R.step(5, 60, 1), Qk = R.step(100, 1200, 50), h = Math.sqrt(Ssc / (Qk / 1000));
    return { q: 'A ' + Qk + ' kvar power factor correction bank is connected where the fault level is ' + Ssc + ' MVA. At what harmonic order does it resonate (h ≈ √(S_sc ÷ Q_c))?', a: h, unit: '',
      steps: ['Q_c = ' + Qk + ' kvar = ' + f(Qk / 1000) + ' Mvar', 'h = √(' + Ssc + ' ÷ ' + f(Qk / 1000) + ') = √' + f(Ssc / (Qk / 1000), 4), '= ' + f(h), Math.abs(h - Math.round(h)) < 0.4 && [5, 7, 11, 13].indexOf(Math.round(h)) >= 0 ? 'Dangerously close to a characteristic harmonic: use a detuned bank' : 'Check it is well away from the 5th, 7th, 11th and 13th'], p: { Ssc: Ssc, Qk: Qk } };
  });
  g('triplen', 'm10t3', 'Neutral current from triplen harmonics', function () {
    var I3 = R.step(2, 60, 0.5), In = 3 * I3;
    return { q: 'Each phase of a balanced three-phase supply to an office of LED lighting and PCs carries ' + f(I3) + ' A of 3rd harmonic current. What 3rd harmonic current flows in the neutral?', a: In, unit: 'A',
      steps: ['3rd harmonics from the three phases are in phase, so they add', 'I_N = 3 × ' + f(I3) + ' = ' + f(In) + ' A'], p: { I3: I3 } };
  });
  g('arct', 'm10t4', 'Arc flash: effect of trip time', function () {
    var E1 = R.step(2, 40, 0.5), t1 = R.step(0.2, 1.5, 0.05), t2 = R.step(0.02, 0.15, 0.01), E2 = E1 * t2 / t1;
    return { q: 'An arc flash study gives ' + f(E1) + ' cal/cm² with a clearance time of ' + f(t1) + ' s. Faster protection cuts the clearance time to ' + f(t2) + ' s. Estimate the new incident energy (assume energy is proportional to arcing time).', a: E2, unit: 'cal/cm²',
      steps: ['E₂ = E₁ × (t₂ ÷ t₁) = ' + f(E1) + ' × (' + f(t2) + ' ÷ ' + f(t1) + ')', '= ' + f(E2) + ' cal/cm²', E2 > 1.2 ? 'Still above 1.2 cal/cm², so arc-rated PPE is still needed' : 'Below 1.2 cal/cm²: below the burn threshold at this distance'], p: { E1: E1, t1: t1, t2: t2 } };
  });
})(SPARK);

/* Batch 3: specialist sectors (Module 10) */
(function (S) {
  var f = S.fmt, R = S.R;
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('nplus1', 'm11t1', 'Data centre: UPS modules for N+1', function () {
    var m = R.pick([200, 250, 300, 400, 500, 800]), L = R.step(300, 4000, 50), n = Math.ceil(L / m - 1e-9);
    return { q: 'A data centre IT load of ' + f(L) + ' kW is fed from ' + m + ' kW UPS modules. How many modules are needed for N+1 redundancy?', a: n + 1, unit: 'modules', tol: 0,
      steps: ['N = ' + f(L) + ' ÷ ' + m + ' = ' + f(L / m) + ', rounded up = ' + n, 'N+1 = ' + n + ' + 1 = ' + (n + 1) + ' modules'], p: { L: L, m: m } };
  });
  g('pue', 'm11t1', 'Data centre: PUE', function () {
    var it = R.step(2000, 60000, 500), pue0 = R.step(1.1, 1.9, 0.05), tot = Math.round(it * pue0 / 100) * 100, pue = tot / it;
    return { q: 'A data centre uses ' + f(tot) + ' MWh a year in total. Its IT equipment uses ' + f(it) + ' MWh. What is its PUE?', a: pue, unit: '',
      steps: ['PUE = total facility energy ÷ IT energy', '= ' + f(tot) + ' ÷ ' + f(it) + ' = ' + f(pue)], p: { tot: tot, it: it } };
  });
  g('affinity', 'm11t3', 'Fans and pumps: affinity law for power', function () {
    var P = R.step(5, 200, 0.5), k = R.step(50, 95, 5), P2 = P * Math.pow(k / 100, 3);
    return { q: 'A fan uses ' + f(P) + ' kW at full speed. A VSD slows it to ' + k + '% speed. Using the affinity laws, roughly what power does it use now?', a: P2, unit: 'kW',
      steps: ['Power ∝ speed³', 'P = ' + f(P) + ' × ' + f(k / 100) + '³ = ' + f(P) + ' × ' + f(Math.pow(k / 100, 3)), '= ' + f(P2) + ' kW'], p: { P: P, k: k } };
  });
  g('softtorque', 'm11t3', 'Soft starter: starting torque', function () {
    var v = R.step(30, 90, 5), T = R.step(150, 250, 10), t = T * Math.pow(v / 100, 2);
    return { q: 'A motor gives ' + T + '% of full-load torque when started direct-on-line. A soft starter starts it at ' + v + '% voltage. What starting torque does it give, as a % of full-load torque?', a: t, unit: '%',
      steps: ['Torque ∝ voltage²', 'T = ' + T + '% × ' + f(v / 100) + '² = ' + T + '% × ' + f(Math.pow(v / 100, 2)), '= ' + f(t) + '% of full-load torque'], p: { T: T, v: v } };
  });
  g('lumen', 'm11t5', 'Lighting: lumen method', function () {
    var w = R.int(5, 20), l = R.int(5, 20), phi = R.step(2000, 6000, 500), UF = R.step(0.4, 0.75, 0.05), MF = R.step(0.7, 0.9, 0.05), A = w * l, N = Math.max(2, Math.round(A * R.step(150, 700, 50) / (phi * UF * MF))), E = N * phi * UF * MF / A;
    return { q: 'A ' + w + ' m × ' + l + ' m room has ' + N + ' luminaires of ' + f(phi) + ' lm each. UF = ' + f(UF) + ', MF = ' + f(MF) + '. What is the average illuminance?', a: E, unit: 'lux',
      steps: ['A = ' + w + ' × ' + l + ' = ' + A + ' m²', 'E = (N × Φ × UF × MF) ÷ A = (' + N + ' × ' + f(phi) + ' × ' + f(UF) + ' × ' + f(MF) + ') ÷ ' + A, '= ' + f(E) + ' lux'], p: { w: w, l: l, N: N, phi: phi, UF: UF, MF: MF } };
  });
})(SPARK);

/* Go deeper (Module 13): multi-step questions */
(function (S) {
  var f = S.fmt, R = S.R, R3 = Math.sqrt(3);
  function g(id, topic, title, make) { S.addGen(id, { topic: topic, title: title, make: make }); }
  g('iec60909', 'm13t1', 'IEC 60909: LV fault level behind a transformer', function () {
    var Sq = R.pick([150, 200, 250, 300, 350, 500]), St = R.pick([500, 800, 1000, 1250, 1600, 2000]), uk = St >= 1250 ? R.pick([5, 6]) : R.pick([4.5, 5]), Pk = Math.round(St * R.step(0.008, 0.012, 0.0005) * 10) / 10, U = 400, c = 1.1;
    var Zq = c * U * U / (Sq * 1e6), Xq = 0.995 * Zq, Rq = 0.1 * Xq, Zt = uk / 100 * U * U / (St * 1000), Rt = Pk * 1000 * U * U / Math.pow(St * 1000, 2), Xt = Math.sqrt(Zt * Zt - Rt * Rt);
    var Rs = Rq + Rt, Xs = Xq + Xt, Z = Math.sqrt(Rs * Rs + Xs * Xs), Ik = c * U / (R3 * Z) / 1000, m = function (x) { return f(x * 1000) + ' mΩ'; };
    return { q: 'An 11 kV supply with a fault level of ' + Sq + ' MVA feeds a ' + f(St, 5) + ' kVA, 11/0.4 kV transformer with u_k = ' + uk + '% and load losses P_k = ' + f(Pk) + ' kW. Using IEC 60909 (c = 1.1, U = 400 V, grid X = 0.995 Z and R = 0.1 X), find I″k at the LV terminals, in kA.', a: Ik, unit: 'kA',
      steps: ['Grid: Z_Q = 1.1 × 400² ÷ ' + Sq + ' MVA = ' + m(Zq) + '; X_Q = ' + m(Xq) + ', R_Q = ' + m(Rq), 'Transformer: Z_T = ' + uk + '% × 400² ÷ ' + f(St, 5) + ' kVA = ' + m(Zt), 'R_T = P_k × U² ÷ S² = ' + m(Rt) + '; X_T = √(Z_T² − R_T²) = ' + m(Xt), 'R = ' + m(Rs) + ', X = ' + m(Xs) + ', |Z| = ' + m(Z), 'I″k = 1.1 × 400 ÷ (√3 × ' + m(Z) + ') = ' + f(Ik) + ' kA'], p: { Sq: Sq, St: St, uk: uk, Pk: Pk } };
  });
  g('gradetms', 'm13t2', 'Grading two relays: choose the upstream TMS', function () {
    var Isd = R.pick([100, 150, 200, 300, 400]), tmsd = R.step(0.05, 0.3, 0.025), Isu = Isd * R.pick([1.5, 2, 2.5, 3]), If = Isu * R.step(4, 12, 0.5), mg = R.pick([0.3, 0.35, 0.4]);
    var si = function (M) { return 0.14 / (Math.pow(M, 0.02) - 1); }, td = tmsd * si(If / Isd), need = td + mg, base = si(If / Isu), raw = need / base, tms = Math.ceil(raw / 0.025 - 1e-9) * 0.025;
    tms = +tms.toFixed(3);
    return { q: 'Two relays use the IEC standard inverse curve. The downstream relay has I_s = ' + Isd + ' A and TMS = ' + f(tmsd) + '. The upstream relay has I_s = ' + f(Isu) + ' A. Both see a maximum fault of ' + f(If, 5) + ' A. With a ' + mg + ' s margin and TMS steps of 0.025, what TMS do you set upstream?', a: tms, unit: '', tol: 0.001,
      steps: ['Downstream: M = ' + f(If / Isd) + ', t = ' + f(tmsd) + ' × 0.14 ÷ (M^0.02 − 1) = ' + f(td) + ' s', 'Needed upstream: ' + f(td) + ' + ' + mg + ' = ' + f(need) + ' s', 'Upstream at TMS 1: M = ' + f(If / Isu) + ', t = ' + f(base) + ' s', 'TMS = ' + f(need) + ' ÷ ' + f(base) + ' = ' + f(raw) + ', round up to ' + f(tms)], p: { Isd: Isd, tmsd: tmsd, Isu: Isu, If: If, mg: mg } };
  });
  g('txreg', 'm13t4', 'Transformer voltage regulation', function () {
    var S0 = R.pick([500, 800, 1000, 1250, 1600]), uk = R.pick([4.5, 5, 6]), Pk = Math.round(S0 * R.step(0.008, 0.012, 0.0005) * 10) / 10, x = R.step(0.5, 1, 0.05), pf = R.step(0.8, 0.95, 0.05);
    var er = Pk / S0 * 100, ex = Math.sqrt(uk * uk - er * er), sn = Math.sqrt(1 - pf * pf), reg = x * (er * pf + ex * sn);
    return { q: 'A ' + S0 + ' kVA transformer has u_k = ' + uk + '% and full-load copper loss ' + f(Pk) + ' kW. It runs at ' + f(x * 100) + '% load, ' + f(pf) + ' pf lagging. Estimate the regulation, in %.', a: reg, unit: '%',
      steps: ['ε_r = ' + f(Pk) + ' ÷ ' + S0 + ' × 100 = ' + f(er) + '%', 'ε_x = √(' + uk + '² − ' + f(er) + '²) = ' + f(ex) + '%', 'sin φ = √(1 − ' + f(pf) + '²) = ' + f(sn), 'Regulation ≈ ' + f(x) + ' × (' + f(er) + ' × ' + f(pf) + ' + ' + f(ex) + ' × ' + f(sn) + ') = ' + f(reg) + '%'], p: { S0: S0, uk: uk, Pk: Pk, x: x, pf: pf } };
  });
  g('txmaxeff', 'm13t4', 'Load for maximum transformer efficiency', function () {
    var P0 = R.step(0.5, 3, 0.1), Pk = R.step(5, 20, 0.5), S0 = R.pick([500, 800, 1000, 1250, 1600, 2000]), x = Math.sqrt(P0 / Pk), kva = x * S0;
    return { q: 'A ' + S0 + ' kVA transformer has no-load loss ' + f(P0) + ' kW and full-load copper loss ' + f(Pk) + ' kW. At what load (kVA) is it most efficient?', a: kva, unit: 'kVA',
      steps: ['Maximum efficiency when copper loss = iron loss: x² × P_k = P₀', 'x = √(' + f(P0) + ' ÷ ' + f(Pk) + ') = ' + f(x), 'Load = ' + f(x) + ' × ' + S0 + ' = ' + f(kva) + ' kVA'], p: { P0: P0, Pk: Pk, S0: S0 } };
  });
  g('meshres', 'm13t5', 'Earth mesh resistance (approximation)', function () {
    var w = R.int(4, 30), l = R.int(4, 30), rho = R.step(20, 500, 10), rods = R.int(0, 8), rl = R.pick([1.2, 2.4, 3.6]), A = w * l, r = Math.sqrt(A / Math.PI), L = 2 * (w + l) + rods * rl, Rm = rho / (4 * r) + rho / L;
    return { q: 'An earth mesh is a ' + w + ' m × ' + l + ' m ring' + (rods ? ' with ' + rods + ' rods of ' + rl + ' m' : '') + ', in soil of ' + rho + ' Ωm. Using R ≈ ρ ÷ (4r) + ρ ÷ L, estimate its resistance.', a: Rm, unit: 'Ω',
      steps: ['A = ' + A + ' m², r = √(A ÷ π) = ' + f(r) + ' m', 'L = ring ' + (2 * (w + l)) + ' m' + (rods ? ' + rods ' + f(rods * rl) + ' m' : '') + ' = ' + f(L) + ' m', 'R ≈ ' + rho + ' ÷ (4 × ' + f(r) + ') + ' + rho + ' ÷ ' + f(L) + ' = ' + f(Rm) + ' Ω'], p: { w: w, l: l, rho: rho, rods: rods, rl: rl } };
  });
  g('hvdrop', 'm13t6', '11 kV feeder voltage drop (PR + QX)', function () {
    var V = R.pick([11, 11, 33]), km = R.step(1, 12, 0.5), r = R.pick([0.164, 0.125, 0.206, 0.32]), x = R.pick([0.09, 0.1, 0.11]), P = V === 11 ? R.step(0.5, 6, 0.25) : R.step(2, 20, 0.5), pf = R.step(0.85, 1, 0.01);
    var Rt = km * r, Xt = km * x, Q = P * Math.tan(Math.acos(pf)), dv = (P * Rt + Q * Xt) / (V * V) * 100;
    if (dv < 0.5 || dv > 8) return S.gens.hvdrop.make();
    return { q: 'A ' + V + ' kV feeder is ' + f(km) + ' km long (R = ' + r + ' Ω/km, X = ' + x + ' Ω/km). It supplies ' + f(P) + ' MW at ' + f(pf) + ' pf lagging at the far end. Estimate the voltage drop, in %.', a: dv, unit: '%',
      steps: ['R = ' + f(km) + ' × ' + r + ' = ' + f(Rt) + ' Ω; X = ' + f(Xt) + ' Ω', 'Q = P × tan(cos⁻¹ ' + f(pf) + ') = ' + f(Q) + ' Mvar', 'ΔV% ≈ (P R + Q X) ÷ V² × 100 = (' + f(P * Rt) + ' + ' + f(Q * Xt) + ') ÷ ' + V * V + ' × 100 = ' + f(dv) + '%'], p: { V: V, km: km, r: r, x: x, P: P, pf: pf } };
  });
})(SPARK);
