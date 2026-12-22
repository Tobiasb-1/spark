// Runs every generator many times and re-checks each answer with an independent calculation.
const S = require('./load.js');
const r3 = 1.7320508075688772, w = 314.1592653589793;
const check = {
  prefix: p => p.v * p.k,
  rect2polar: p => p.askMag ? Math.sqrt(p.r ** 2 + p.x ** 2) : Math.atan(p.x / p.r) * 57.29577951308232,
  pythag: p => p.ask === 'S' ? Math.sqrt(p.P ** 2 + p.Q ** 2) : p.P / Math.sqrt(p.P ** 2 + p.Q ** 2),
  ohm: p => p.ask === 'I' ? p.V / p.R : p.V / p.I,
  power1: p => p.P * 1000 / 230,
  energy: p => p.P * p.h * p.pence / 100,
  eff: p => p.out / p.e,
  parallel: p => 1 / (1 / p.a + 1 / p.b),
  vdropsimple: p => 230 - p.I * p.R,
  xl: p => w * p.L / 1000,
  xc: p => 1e6 / (w * p.C),
  rlcurrent: p => p.V / Math.sqrt(p.r ** 2 + p.x ** 2),
  powertri: p => { const s = 0.23 * p.I; return p.ask === 'S' ? s : p.ask === 'P' ? s * p.pf : s * Math.sin(Math.acos(p.pf)); },
  pfcurrent: p => p.P * 1000 / 230 / p.pf,
  pfcorr: p => p.P * (Math.sqrt(1 / p.p1 ** 2 - 1) - Math.sqrt(1 / p.p2 ** 2 - 1)),
  pfcap: p => (p.Q * 1000 / 3) / (w * 160000) * 1e6,
  threeI: p => (p.out / p.e) * 1000 / (r3 * 400 * p.pf),
  threeP: p => 3 * (p.V / r3) * p.I * p.pf / 1000,
  stardelta: p => [p.v * r3, p.v / r3, p.v * r3, p.v / r3][p.k],
  kva2amps: p => p.kva * 1000 / (r3 * p.V),
  turns: p => p.ask === 'V2' ? p.V1 * p.N2 / p.N1 : p.I2 * p.V2 / p.V1,
  txfault: p => p.kva / (r3 * 0.4) / p.z * 100 / 1000,
  txeff: p => { const o = p.kva * p.x * p.pf; return 100 * o / (o + p.fe + p.cu * p.x ** 2); },
  syncspeed: p => 120 * p.f / p.p,
  slip: p => 100 * (1 - p.n / (6000 / p.p)),
  motorstart: p => p.flc * p.k * p.r,
  lossratio: p => (p.b / p.a) ** 2,
  zbase: p => p.Z * p.Sb / p.V ** 2,
  basechange: p => p.z / 100 * p.Sn / p.So,
  pufault: p => { const sb = p.kva / 1000; return (p.kva / (r3 * 0.4)) / (sb / p.src + p.z / 100) / 1000; },
  ttfault: p => 230 / p.t,
  maxdemand: p => { const t = p.items.reduce((a, x) => a + x[1] * x[2], 0); return p.ask === 'kW' ? t : t * 1000 / (r3 * 400 * p.pf); },
  derate: p => p.In / p.d,
  adiabatic: p => p.I * Math.sqrt(p.t) / p.k,
  vdrop: p => { const v = p.m * p.I * p.L / 1000; return p.pct ? v / 2.3 : v; },
  vdrop3: p => { const v = p.m * p.I * p.L / 1000; return p.pct ? v / 4 : v; },
  mcbtrip: p => p.k * p.In,
  zsmax: p => 218.5 / p.Ia,
  zscalc: p => p.ze + p.m * p.L * 0.0012,
  faultcurrent: p => 230 / p.zs,
  ik3: p => 1.1 * p.U / (r3 * p.Z) / 1000,
  kappa: p => (1.02 + 0.98 * Math.exp(-3 / p.xr)) * Math.sqrt(2) * p.Ik,
  llfault: p => p.I3 * 0.8660254037844386,
  slg: p => 3 / p.s,
  ctsec: p => p.I / (p.pri / p.sec),
  idmt: p => p.tms * p.k / (p.M ** p.a - 1),
  tms: p => p.need * (p.M ** 0.02 - 1) / 0.14,
  zone1: p => p.L * p.z * p.pc,
  zseen: p => p.dist,
  g98: p => p.three ? p.P * 1000 / (r3 * 400) : p.P * 1000 / 230,
  pvvoc: p => p.N * p.voc * (1 - p.beta * (25 - p.T) / 100),
  pvstring: p => { let n = 0; while ((n + 1) * p.voc * (1 - p.beta * 35 / 100) <= p.Vmax) n++; return n; },
  pvcf: p => p.E / (87.6 * p.P),
  windp: p => 0.6125 * Math.PI * (p.D / 2) ** 2 * p.v ** 3 * p.cp / 1000,
  battrun: p => p.E * p.dod * p.eff / p.L,
  vrise: p => (p.P / 0.23) * (p.L * p.r / 500) / 2.3,
  mva2ka: p => p.M / p.V / r3,
  epr: p => p.Re * p.I,
  rodres: p => p.rho * (Math.log(p.L * 8) - Math.log(p.d) - 1) / (2 * 3.141592653589793 * p.L),
  thd: p => Math.hypot(p.a5, p.a7, p.a11) / p.I1 * 100,
  hres: p => Math.sqrt(1000 * p.Ssc / p.Qk),
  triplen: p => p.I3 * 3,
  arct: p => p.E1 / p.t1 * p.t2,
  nplus1: p => { let n = 0; while (n * p.m < p.L) n++; return n + 1; },
  pue: p => p.tot / p.it,
  affinity: p => p.P * (p.k / 100) * (p.k / 100) * (p.k / 100),
  softtorque: p => p.T * (p.v / 100) * (p.v / 100),
  lumen: p => p.N * p.phi * p.UF * p.MF / (p.w * p.l),
  iec60909: p => { const c = 1.1, U2 = 160000, zq = c * U2 / (p.Sq * 1e6), xq = zq * 0.995, rq = xq / 10, zt = p.uk * U2 / (p.St * 1e5), rt = p.Pk * 1e3 * U2 / (p.St * 1e3) ** 2, xt = Math.sqrt(zt * zt - rt * rt); return 440 / (r3 * Math.hypot(rq + rt, xq + xt)) / 1e3; },
  gradetms: p => { const si = M => 0.14 / (Math.exp(0.02 * Math.log(M)) - 1); const need = p.tmsd * si(p.If / p.Isd) + p.mg; let t = 0; while (t * si(p.If / p.Isu) < need - 1e-9) t = Math.round((t + 0.025) * 1000) / 1000; return t; },
  txreg: p => { const er = 100 * p.Pk / p.S0, ex = Math.sqrt(p.uk ** 2 - er ** 2); return p.x * (er * p.pf + ex * Math.sin(Math.acos(p.pf))); },
  txmaxeff: p => p.S0 * Math.sqrt(p.P0 / p.Pk),
  meshres: p => { const A = p.w * p.l, L = 2 * (p.w + p.l) + p.rods * p.rl; return p.rho / (4 * Math.sqrt(A / Math.PI)) + p.rho / L; },
  hvdrop: p => { const phi = Math.acos(p.pf); return (p.P * p.km * p.r + p.P * Math.tan(phi) * p.km * p.x) / p.V ** 2 * 100; },
  genspeed: p => p.ask === 'n' ? 6000 / p.p : p.p * p.n / 120,
};
let bad = 0, n = 0;
const ranges = {};
for (const g of S.genList) {
  if (!check[g.id]) { console.log('NO CHECK for', g.id); bad++; continue; }
  if (!S.topic(g.topic)) { console.log('bad topic', g.id); bad++; }
  for (let i = 0; i < 4000; i++) {
    const x = g.make(S.R); n++;
    const want = check[g.id](x.p);
    const ok = isFinite(x.a) && x.a > 0 && Math.abs(x.a - want) <= 1e-9 * Math.abs(want) && x.q && x.steps.length && x.steps.every(s => typeof s === 'string' && !/NaN|undefined|Infinity/.test(s)) && !/NaN|undefined/.test(x.q);
    // the final step should show the same 3 s.f. answer the checker accepts
    const shown = S.fmt(x.a, x.sig || 3);
    const inSteps = x.steps.join(' ').replace(/,/g, '').includes(shown.replace(/,/g, '')) || g.id === 'energy' || g.id === 'prefix' || g.id === 'vdropsimple' || g.id === 'maxdemand';
    if (!ok || !inSteps) { if (bad < 15) console.log('FAIL', g.id, x.q, x.a, want, x.steps); bad++; }
    const rg = ranges[g.id] || (ranges[g.id] = [Infinity, -Infinity]); rg[0] = Math.min(rg[0], x.a); rg[1] = Math.max(rg[1], x.a);
    // 3 s.f. rounding of the true answer must be accepted
    if (!S.close(+x.a.toPrecision(x.sig || 3), x.a, x.tol)) { if (bad < 15) console.log('ROUNDING REJECTED', g.id, x.a, x.tol); bad++; }
  }
}
for (const k in ranges) console.log(k.padEnd(12), S.fmt(ranges[k][0]), '…', S.fmt(ranges[k][1]));
console.log(n, 'questions checked,', bad, 'problems');
process.exit(bad ? 1 : 0);
