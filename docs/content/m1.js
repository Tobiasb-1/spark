/* Module 1: Bridge from electronics */
SPARK.addModule({ id: 'm1', n: 1, title: 'Bridge from electronics', blurb: 'What changes at power scale: 50 Hz AC, real and reactive power, power factor and three-phase.' });

SPARK.addTopic({
  id: 'm1t1', mod: 'm1', title: 'What\u2019s different at power scale', mins: 12,
  intro: 'Same physics as electronics, very different priorities. The mindset shift in one lesson.',
  sections: [
    { t: 'Same laws, different worries', b: [
      'Ohm\u2019s law, Kirchhoff and phasors all still apply. What changes is what can go wrong and what you design for.',
      { tbl: { head: ['', 'Electronics design', 'Power design'], rows: [
        ['Main worry', 'Signal integrity, noise, timing', 'Safety, heat, fault current, reliability'],
        ['Voltages', '1.8 to 48 V DC', '230/400 V to 400 kV AC'],
        ['Currents', 'mA to a few A', 'Amps to tens of kA in a fault'],
        ['Frequency', 'DC to GHz', 'Fixed 50 Hz (plus harmonics)'],
        ['Lifetime', '5 to 10 years', '25 to 60 years'],
        ['Rules', 'Datasheets, EMC standards', 'BS 7671, IEC standards, the law (Electricity at Work Regulations 1989)']] } },
      { diff: 'Your instinct to read datasheets carefully and think about worst cases transfers directly. Power design is mostly worst-case thinking: biggest load, longest cable, hottest day, biggest fault.' }
    ] },
    { t: 'The UK supply', b: [
      { ul: ['**Voltage:** 230 V single-phase, 400 V three-phase. Legally it may be anywhere from **230 V +10% to −6%** (216 V to 253 V).', '**Frequency:** 50 Hz, kept within ±1% (49.5 to 50.5 Hz) by National Grid. Real-world frequency normally stays within 49.8 to 50.2 Hz.', '**Fault level:** the supply can push very large currents into a short circuit. Designers of homes typically assume up to **16 kA** at the meter.'] },
      { job: 'Every protective device must be able to safely break the biggest fault current at its location. A domestic MCB might be rated 6 kA or 10 kA (called its breaking capacity). Put a 6 kA breaker where 20 kA is possible and it can explode instead of clearing the fault.' },
      { check: { q: 'What is the legal UK voltage range for a 230 V supply?', o: ['220 to 240 V', '216 to 253 V', '207 to 253 V', '230 V exactly'], a: 1, why: '230 V +10% / −6% gives 216.2 V to 253 V.' } }
    ] },
    { t: 'Earth is not ground', b: [
      'In electronics, "ground" usually means the 0 V reference on your board. In power, **earth** means something else: a protective connection that carries fault current safely and keeps metal parts from becoming live.',
      { ul: ['**Line (L):** the live conductor.', '**Neutral (N):** the return path for normal current. It is connected to earth at the supply transformer, so it sits near 0 V, but it **carries current** and must be treated as live.', '**Protective earth (PE, green-and-yellow):** normally carries no current. It connects metal cases back to the source so that a fault becomes a big current that trips the breaker quickly.'] },
      { an: 'The PE conductor is like a fire escape. Nobody uses it day to day, but when something goes wrong it must give a clear, low-resistance path out, fast.' },
      { warn: ['Treating neutral as safe because it is "near 0 V". Open the neutral on a loaded circuit and it can rise to full line voltage.', 'Using earth as a return path for normal current. That is never allowed.'] },
      { check: { q: 'In normal operation, which conductor should carry no current?', o: ['Line', 'Neutral', 'Protective earth', 'All carry current'], a: 2, why: 'PE only carries current during a fault (or tiny leakage). Neutral carries the return current.' } }
    ] },
    { t: 'Heat is the real limit', b: [
      'Most power design decisions come down to temperature. A cable\u2019s current rating is the current that keeps its insulation below its maximum temperature.',
      { tbl: { head: ['Insulation', 'Max running temp', 'Max in a short circuit'], rows: [['PVC (thermoplastic)', '70 °C', '160 °C (for sizes up to 300 mm²)'], ['XLPE (thermosetting)', '90 °C', '250 °C']] } },
      'Anything that stops heat escaping lowers the rating: bunching cables together, burying them in insulation, hot surroundings. You will apply these "derating factors" in Module 4.',
      { diff: 'Like thermal design for a power MOSFET: junction limit, thermal resistance, ambient. A cable is the same problem stretched over 50 metres.' }
    ] },
    { t: 'Safety and the law', b: [
      'The **Electricity at Work Regulations 1989** are law in Great Britain. They require that systems are designed, built and maintained to prevent danger, and that nobody works on or near live conductors unless it is unavoidable and properly controlled.',
      { ul: ['**Safe isolation:** switch off, lock off, prove dead with an approved tester, then work.', '**BS 7671** (the IET Wiring Regulations, 18th edition, currently BS 7671:2018 with Amendment 4:2026) is the standard for low-voltage installations. It is not law itself, but following it is the normal way to show you have met the law.', '**Competence:** you must only do work you are trained and competent for. As a design engineer, your calculations are part of how safety is proved.'] },
      { job: 'Design engineers produce the drawings and calculations (cable sizes, protection settings, fault levels) that installers build from and that are checked at sign-off. Mistakes there can make an installation dangerous for decades.' }
    ] }
  ],
  recap: ['Same physics; priorities shift to safety, heat and faults.', 'UK: 230/400 V (+10% / −6%), 50 Hz (±1%).', 'Devices must break the biggest possible fault current at their location.', 'Neutral carries current; PE should not. Earth ≠ signal ground.', 'Ratings are set by temperature: PVC 70 °C, XLPE 90 °C.', 'Electricity at Work Regulations 1989 are law; BS 7671 is how you show compliance for LV.'],
  quiz: [
    { q: 'UK nominal single-phase voltage is...', o: ['220 V', '230 V', '240 V', '250 V'], a: 1, why: 'Harmonised at 230 V (+10% / −6%) since 1995.' },
    { q: 'UK three-phase line-to-line voltage is nominally...', o: ['230 V', '380 V', '400 V', '415 V'], a: 2, why: '400 V (≈ √3 × 230 V). 415 V was the old figure.' },
    { q: 'Legal frequency limits on the GB grid are...', o: ['±0.1%', '±1%', '±5%', '±10%'], a: 1, why: '50 Hz ± 1%, i.e. 49.5 to 50.5 Hz.' },
    { q: 'An MCB\u2019s breaking capacity tells you...', o: ['its normal current rating', 'the largest fault current it can safely interrupt', 'how fast it trips on overload', 'its voltage rating'], a: 1, why: 'E.g. 6 kA or 10 kA. It must be at least the prospective fault current where it is installed.' },
    { q: 'The neutral conductor...', o: ['never carries current', 'carries the normal return current', 'is the same as protective earth', 'is only used in three-phase'], a: 1, why: 'Neutral is a live, current-carrying conductor, earthed at the source.' },
    { q: 'What colour is the protective earth conductor?', o: ['Blue', 'Brown', 'Green and yellow', 'Black'], a: 2, why: 'Green-and-yellow is reserved for protective conductors.' },
    { q: 'The maximum normal operating temperature for PVC-insulated cable is...', o: ['50 °C', '70 °C', '90 °C', '160 °C'], a: 1, why: 'PVC 70 °C; XLPE 90 °C.' },
    { q: 'XLPE insulation can run hotter than PVC, so for the same size an XLPE cable can carry...', o: ['less current', 'more current', 'the same current', 'only DC'], a: 1, why: 'Higher temperature limit means a higher current rating.' },
    { q: 'Which is law in Great Britain?', o: ['BS 7671', 'The Electricity at Work Regulations 1989', 'IEC 60909', 'The On-Site Guide'], a: 1, why: 'EAWR 1989 is statutory. BS 7671 is a standard used to show compliance.' },
    { q: 'Correct order for safe isolation?', o: ['Prove dead, switch off, lock off', 'Switch off, lock off, prove dead', 'Lock off, work, prove dead', 'Switch off, work, lock off'], a: 1, why: 'Isolate, secure (lock off), then prove dead with an approved tester (and prove the tester works before and after).' },
    { q: 'A typical assumed maximum fault level at a UK domestic supply is...', o: ['1.6 kA', '16 kA', '160 kA', '16 A'], a: 1, why: 'Up to 16 kA is commonly assumed for single-phase domestic supplies.' },
    { q: 'Bunching many cables together tends to...', o: ['raise their current rating', 'lower their current rating', 'make no difference', 'lower their voltage rating'], a: 1, why: 'They heat each other and cannot cool as well, so you apply a derating (grouping) factor.' }
  ],
  cards: [['UK voltage tolerance', '230 V +10% / −6% (216 to 253 V)'], ['UK frequency limits', '50 Hz ± 1% (49.5 to 50.5 Hz)'], ['Breaking capacity', 'The biggest fault current a device can safely interrupt (e.g. 6 kA, 10 kA).'], ['Neutral vs protective earth', 'Neutral carries normal return current. PE carries current only in a fault.'], ['PVC vs XLPE max temperatures', 'PVC 70 °C running / 160 °C fault. XLPE 90 °C running / 250 °C fault.'], ['What law covers electrical safety at work in GB?', 'Electricity at Work Regulations 1989.'], ['What is BS 7671?', 'IET Wiring Regulations (18th edition), the UK standard for LV installations.'], ['Safe isolation in 3 words', 'Isolate, lock off, prove dead.']],
  gens: []
});

SPARK.addTopic({
  id: 'm1t2', mod: 'm1', title: 'AC at 50 Hz: RMS, reactance and impedance', mins: 12,
  intro: 'Why 230 V is an RMS figure, and how inductors and capacitors behave at mains frequency.',
  sections: [
    { t: 'RMS: the number on the label', b: [
      'Mains voltage swings up and down 50 times a second. The **RMS** (root mean square) value is the steady DC value that would heat a resistor the same amount.',
      { f: 'V_rms = V_peak ÷ √2 ≈ 0.707 × V_peak', note: 'For a pure sine wave only.' },
      'Every power figure you see (230 V, 13 A, 400 V) is RMS unless it says otherwise. Insulation has to cope with the **peak**: 230 V RMS reaches about 325 V.',
      { diff: 'Distorted waveforms (from LED drivers, computers, variable speed drives) are not pure sines, so the √2 shortcut fails. True-RMS meters are needed. Your SMPS background is useful here: those loads cause harmonics.' }
    ] },
    { t: 'Reactance at 50 Hz', b: [
      { f: 'X_L = 2πfL      X_C = 1 ÷ (2πfC)', where: [['X_L', 'inductive reactance (Ω)'], ['X_C', 'capacitive reactance (Ω)'], ['f', '50 Hz in the UK (2πf ≈ 314)'], ['L', 'inductance (H)'], ['C', 'capacitance (F)']] },
      { ul: ['In an **inductor**, current **lags** voltage by 90°.', 'In a **capacitor**, current **leads** voltage by 90°.', 'Memory trick: **ELI the ICE man** (E before I in an inductor L; I before E in a capacitor C).'] },
      { ex: { t: 'Reactance of a coil', q: 'A 50 mH reactor at 50 Hz. What is its reactance?', s: ['X_L = 2π × 50 × 0.05', '= 314.16 × 0.05 = 15.7 Ω'], a: '15.7 Ω' } },
      { ex: { t: 'Reactance of a capacitor', q: 'A 100 µF capacitor at 50 Hz. What is its reactance?', s: ['X_C = 1 ÷ (2π × 50 × 100×10⁻⁶)', '= 1 ÷ 0.0314 = 31.8 Ω'], a: '31.8 Ω' } },
      { check: { q: 'In an inductive load, current...', o: ['leads voltage', 'lags voltage', 'is in phase with voltage', 'is zero'], a: 1, why: 'ELI: voltage (E) comes before current (I) in an inductor (L).' } }
    ] },
    { t: 'Impedance', b: [
      '**Impedance (Z)** combines resistance and reactance. It is what limits AC current.',
      { f: 'Z = R + jX      |Z| = √(R² + X²)      I = V ÷ |Z|', where: [['φ', 'angle of Z = tan⁻¹(X ÷ R), also the angle between V and I']] },
      { ex: { t: 'Current in an R-L load', q: 'A load has R = 8 Ω and X_L = 6 Ω on 230 V. Find the current and its phase angle.', s: ['|Z| = √(8² + 6²) = 10 Ω', 'I = 230 ÷ 10 = 23 A', 'φ = tan⁻¹(6 ÷ 8) = 36.9°, current lagging'], a: '23 A, lagging by 36.9°' } },
      { job: ['**Transformers and generators** are almost pure reactance (high X/R ratio), which matters for fault calculations.', '**Small cables** are mostly resistance. **Large cables** (say 120 mm² and up) have reactance that becomes significant compared with their resistance.', 'Fault currents are limited by the impedance of everything between the source and the fault.'] }
    ] }
  ],
  recap: ['All mains figures are RMS. Peak = √2 × RMS for a sine.', 'X_L = 2πfL (current lags); X_C = 1/(2πfC) (current leads). ELI the ICE man.', '|Z| = √(R² + X²); I = V/|Z|; φ = tan⁻¹(X/R).', 'Transformers and generators are mostly X; small cables mostly R.'],
  quiz: [
    { q: 'A 400 V (RMS) sine wave has a peak of about...', o: ['283 V', '400 V', '566 V', '693 V'], a: 2, why: '400 × 1.414 = 566 V.' },
    { q: 'At 50 Hz, a 0.1 H inductor has a reactance of about...', o: ['3.14 Ω', '31.4 Ω', '314 Ω', '0.0318 Ω'], a: 1, why: '2π × 50 × 0.1 = 31.4 Ω.' },
    { q: 'Doubling the frequency makes a capacitor\u2019s reactance...', o: ['double', 'halve', 'stay the same', 'four times bigger'], a: 1, why: 'X_C = 1/(2πfC), so it is inversely proportional to f.' },
    { q: 'In a capacitor, current...', o: ['lags voltage by 90°', 'leads voltage by 90°', 'is in phase', 'leads by 180°'], a: 1, why: 'ICE: current (I) before voltage (E) in a capacitor (C).' },
    { s: 'Impedance', q: 'R = 3 Ω, X = 4 Ω. |Z| = ?', o: ['1 Ω', '5 Ω', '7 Ω', '12 Ω'], a: 1, why: '√(9 + 16) = 5 Ω.' },
    { s: 'Impedance', q: 'R = 12 Ω and X_L = 5 Ω on 230 V. Current?', o: ['13.4 A', '17.7 A', '19.2 A', '46 A'], a: 1, why: '|Z| = 13 Ω; 230 ÷ 13 = 17.7 A.' },
    { q: 'Which has the highest X/R ratio?', o: ['A 1.5 mm² lighting cable', 'A heater element', 'A large power transformer', 'A filament lamp'], a: 2, why: 'Transformers are dominated by leakage reactance; X/R is often 5 to 15 or more.' },
    { q: 'A "true RMS" meter is needed when...', o: ['the voltage is high', 'the waveform is distorted', 'the frequency is 50 Hz', 'measuring DC'], a: 1, why: 'Average-responding meters assume a pure sine; harmonics make them read wrongly.' },
    { q: 'The phase angle of an impedance 10 + j10 Ω is...', o: ['0°', '45°', '90°', '10°'], a: 1, why: 'tan⁻¹(10/10) = 45°.' },
    { q: 'The RMS value of a sine wave is defined by its...', o: ['peak value', 'average value', 'heating effect', 'frequency'], a: 2, why: 'RMS = the DC value that would produce the same heating in a resistor.' }
  ],
  cards: [['RMS vs peak (sine)', 'V_peak = √2 × V_rms. 230 V RMS ≈ 325 V peak.'], ['Inductive reactance', 'X_L = 2πfL; current lags voltage.'], ['Capacitive reactance', 'X_C = 1/(2πfC); current leads voltage.'], ['ELI the ICE man', 'Inductor: E (voltage) leads I. Capacitor: I leads E.'], ['Impedance magnitude', '|Z| = √(R² + X²)'], ['2πf at 50 Hz', '≈ 314.16 rad/s'], ['Which equipment is mostly reactance?', 'Transformers, generators, reactors (high X/R).']],
  gens: ['xl', 'xc', 'rlcurrent']
});

SPARK.addTopic({
  id: 'm1t3', mod: 'm1', title: 'Real, reactive and apparent power', mins: 12,
  intro: 'Why a 100 kW load can need cables rated for 125 kVA, and what "power factor" really means.',
  sections: [
    { t: 'Three kinds of power', b: [
      'When current is out of step with voltage, not all of it does useful work. So AC power is split into three parts.',
      { tbl: { head: ['Name', 'Symbol', 'Unit', 'What it is'], rows: [
        ['Real (active) power', 'P', 'W, kW, MW', 'Does useful work: heat, light, turning a shaft'],
        ['Reactive power', 'Q', 'var, kvar', 'Sloshes back and forth to build magnetic (or electric) fields. No net work.'],
        ['Apparent power', 'S', 'VA, kVA', 'Volts × amps. What cables, transformers and generators have to carry.']] } },
      { an: 'A pint of beer: the beer is real power (what you wanted). The froth is reactive power (it takes up space in the glass but you cannot drink it). The full glass is apparent power. The barman still has to give you a bigger glass for the froth.' }
    ] },
    { t: 'The power triangle', b: [
      { tri: { p: 'P (kW)', q: 'Q (kvar)', s: 'S (kVA)' } },
      { f: 'S² = P² + Q²', where: [['P', 'V × I × cos φ'], ['Q', 'V × I × sin φ'], ['S', 'V × I']] },
      { f: 'Power factor (pf) = cos φ = P ÷ S', note: 'Single-phase formulas shown. For three-phase multiply by √3 (using line values). See the three-phase lesson.' },
      { ul: ['**Lagging** pf: inductive loads (motors, transformers, fluorescent ballasts). Most loads are this.', '**Leading** pf: capacitive loads (capacitor banks, long lightly loaded cables, some electronic loads).', 'pf = 1: pure resistance (heaters, kettles).'] },
      { ex: { t: 'A single-phase motor', q: 'A motor draws 10 A at 230 V with a power factor of 0.8 lagging. Find S, P and Q.', s: ['S = V × I = 230 × 10 = 2300 VA = 2.3 kVA', 'P = S × pf = 2.3 × 0.8 = 1.84 kW', 'Q = √(S² − P²) = √(2.3² − 1.84²) = 1.38 kvar (or S × sin φ = 2.3 × 0.6)'], a: 'S = 2.3 kVA, P = 1.84 kW, Q = 1.38 kvar' } },
      { check: { q: 'A load is 40 kW at 0.8 power factor. What apparent power must its supply carry?', o: ['32 kVA', '40 kVA', '50 kVA', '72 kVA'], a: 2, why: 'S = P ÷ pf = 40 ÷ 0.8 = 50 kVA.' } }
    ] },
    { t: 'Why reactive power costs money', b: [
      { ul: ['**More current** for the same useful power. Current is what heats cables and transformers, so poor pf means bigger kit.', '**More losses:** I²R losses rise with the square of current.', '**More voltage drop** along the cables.', '**Transformers and generators are rated in kVA**, not kW, because their heating depends on current, whatever the pf.', '**Electricity bills:** larger sites are charged for reactive energy (kvarh) when pf drops below about 0.95.'] },
      { ex: { t: 'Same power, different pf', q: 'A 23 kW single-phase load at 230 V. Compare current at pf 1.0 and pf 0.7.', s: ['pf 1.0: I = 23,000 ÷ (230 × 1.0) = 100 A', 'pf 0.7: I = 23,000 ÷ (230 × 0.7) = 143 A', 'Losses scale with I²: (143 ÷ 100)² ≈ 2.04, about double'], a: '100 A vs 143 A: 43% more current and about twice the cable losses' } },
      { job: 'In interviews: "Why are transformers rated in kVA?" Answer: because their losses and heating depend on current and voltage, not on the power factor of whatever is connected.' }
    ] }
  ],
  recap: ['P (W) does work; Q (var) builds fields; S (VA) is what the kit carries.', 'S² = P² + Q²; pf = cos φ = P/S.', 'Most loads are lagging (inductive).', 'Poor pf → more current, more losses, more voltage drop, bigger kit, bigger bills.', 'Transformers and generators are rated in kVA.'],
  quiz: [
    { q: 'The unit of reactive power is...', o: ['W', 'VA', 'var', 'Wh'], a: 2, why: 'Reactive power is in volt-amperes reactive (var).' },
    { q: 'Transformers are rated in kVA because...', o: ['tradition', 'their heating depends on current, not power factor', 'kW is only for DC', 'kVA is bigger'], a: 1, why: 'The windings heat with I², whatever the pf of the load.' },
    { s: 'The power triangle', q: 'S = 100 kVA, P = 80 kW. Q = ?', o: ['20 kvar', '60 kvar', '128 kvar', '180 kvar'], a: 1, why: '√(100² − 80²) = 60 kvar.' },
    { q: 'P = 45 kW, S = 50 kVA. Power factor?', o: ['0.8', '0.9', '1.1', '0.45'], a: 1, why: '45 ÷ 50 = 0.9.' },
    { q: 'An induction motor typically has a power factor that is...', o: ['leading', 'lagging', 'exactly 1', 'zero'], a: 1, why: 'Motors are inductive, so current lags voltage.' },
    { q: 'A kettle has a power factor of about...', o: ['0.5', '0.8 lagging', '1', '0.8 leading'], a: 2, why: 'A heating element is a pure resistance.' },
    { q: 'For the same real power, lowering pf from 1.0 to 0.5 makes current...', o: ['halve', 'stay the same', 'double', 'quadruple'], a: 2, why: 'I = P/(V × pf). Half the pf, double the current.' },
    { q: '230 V, 20 A, pf 0.9. Real power?', o: ['4.14 kW', '4.6 kW', '5.11 kW', '3.68 kW'], a: 0, why: '230 × 20 × 0.9 = 4140 W.' },
    { q: 'Which statement about reactive power is true?', o: ['It does useful work', 'It flows back and forth and does no net work, but still causes current and losses', 'It only exists in DC', 'It reduces cable losses'], a: 1, why: 'Reactive power builds fields each cycle and returns; the current it needs still heats the cables.' },
    { q: 'A capacitor bank supplies reactive power that is...', o: ['lagging', 'leading', 'real', 'none'], a: 1, why: 'Capacitors draw leading current, which offsets the lagging current of motors.' },
    { q: 'Large UK sites are often charged extra when their power factor falls below about...', o: ['0.5', '0.75', '0.95', '1.0'], a: 2, why: 'Reactive charges typically apply below roughly 0.95.' }
  ],
  cards: [['P, Q, S units', 'P: W. Q: var. S: VA.'], ['Power triangle', 'S² = P² + Q²'], ['Power factor', 'pf = cos φ = P ÷ S'], ['Lagging vs leading', 'Lagging: inductive (motors). Leading: capacitive.'], ['Why kVA ratings?', 'Heating depends on current and voltage, not pf.'], ['Effects of poor pf', 'More current, losses, voltage drop, bigger equipment, reactive charges.'], ['Single-phase real power', 'P = V × I × cos φ']],
  gens: ['powertri', 'pfcurrent']
});

SPARK.addTopic({
  id: 'm1t4', mod: 'm1', title: 'Power factor correction', mins: 10,
  intro: 'Adding capacitors to cancel lagging current: how to size them and what can go wrong.',
  sections: [
    { t: 'The idea', b: [
      'Motors draw lagging reactive current. Capacitors draw leading reactive current. Put them in parallel and the two cancel out locally, so the supply only has to provide the real power (plus whatever reactive power is left).',
      { an: 'Two children on a seesaw. The motor pushes one way every half cycle, the capacitor pushes the other. They trade energy back and forth with each other instead of with the power station.' },
      { ul: ['Real power (kW) does not change. Only the reactive part supplied by the grid drops.', 'Current from the supply goes down, so cables, transformers and switchgear have more spare capacity.'] }
    ] },
    { t: 'Sizing the capacitor', b: [
      { f: 'Q_c = P × (tan φ₁ − tan φ₂)', where: [['Q_c', 'capacitor reactive power needed (kvar)'], ['P', 'real power (kW)'], ['φ₁', 'cos⁻¹(old pf)'], ['φ₂', 'cos⁻¹(target pf)']] },
      { ex: { t: 'Correcting a factory', q: 'A factory takes 100 kW at 0.75 lagging. What capacitor rating raises the pf to 0.95?', s: ['φ₁ = cos⁻¹(0.75) = 41.4°, tan φ₁ = 0.882', 'φ₂ = cos⁻¹(0.95) = 18.2°, tan φ₂ = 0.329', 'Q_c = 100 × (0.882 − 0.329) = 55.3 kvar', 'In practice choose the next standard size up, e.g. 60 kvar, or an automatic bank in steps'], a: 'About 55 kvar' } },
      { ex: { t: 'The current saving', q: 'For the same factory on 400 V three-phase, how much does the line current fall?', s: ['Before: I = 100,000 ÷ (√3 × 400 × 0.75) = 192 A', 'After: I = 100,000 ÷ (√3 × 400 × 0.95) = 152 A', 'Saving: 40 A, about 21% less current and about 38% less cable loss'], a: '192 A → 152 A' } },
      { f: 'Capacitance (single-phase): C = Q_c ÷ (2πf V²)', note: 'For a three-phase delta-connected bank: C per phase = Q_c ÷ (3 × 2πf × V_L²).' }
    ] },
    { t: 'Where and what can go wrong', b: [
      { ul: ['**Individual:** a capacitor on each large motor. Best for losses, more units to maintain.', '**Group or central:** one automatic bank at the main switchboard that switches steps in and out as load changes. Most common for buildings.'] },
      { warn: ['**Over-correction:** too much capacitance gives a leading pf, which can cause overvoltage when the site is lightly loaded. Never aim for exactly 1.0; 0.95 to 0.98 is typical.', '**Harmonics:** capacitors and the supply inductance form a resonant circuit. If its resonant frequency lands near a harmonic made by drives or LED drivers, currents can amplify and destroy the capacitors. The fix is **detuned** banks with series reactors.', '**Discharge:** capacitors store charge after switch-off. They must have discharge resistors, and you must prove them dead before touching.'] },
      { diff: 'This is the same LC resonance you know from filter design, except the "filter" is a 500 kvar capacitor bank and a 1 MVA transformer, and the failure mode is a fire.' },
      { check: { q: 'Why not correct power factor to exactly 1.0?', o: ['It is illegal', 'Load changes could push it leading and cause overvoltage', 'Capacitors cannot do it', 'It increases kW'], a: 1, why: 'Loads vary; a bank sized for 1.0 at full load would over-correct at light load.' } }
    ] }
  ],
  recap: ['Capacitors supply leading kvar that cancels lagging motor kvar.', 'Q_c = P (tan φ₁ − tan φ₂).', 'Real power stays the same; supply current falls.', 'Target 0.95 to 0.98, not 1.0.', 'Watch harmonics: use detuned banks where there are drives.', 'Capacitors hold charge: discharge and prove dead.'],
  quiz: [
    { q: 'Power factor correction capacitors reduce...', o: ['real power drawn', 'reactive power drawn from the supply', 'the load\u2019s useful output', 'frequency'], a: 1, why: 'kW is unchanged; the grid supplies less kvar, so less current.' },
    { q: 'A 200 kW load at pf 0.8 is corrected to 1.0. Required kvar?', o: ['50 kvar', '120 kvar', '150 kvar', '250 kvar'], a: 2, why: 'tan(cos⁻¹ 0.8) = 0.75; 200 × 0.75 = 150 kvar.' },
    { q: 'A typical target power factor after correction is...', o: ['0.70', '0.80', '0.95 to 0.98', 'exactly 1.00 leading'], a: 2, why: 'High enough to avoid charges, with margin against over-correction.' },
    { q: 'Detuned capacitor banks include series reactors to...', o: ['increase kvar', 'avoid resonance with harmonics', 'reduce cost', 'measure power'], a: 1, why: 'The reactor shifts the resonant frequency below the main harmonics (typically below the 5th).' },
    { q: 'Correcting pf from 0.75 to 0.95 at constant kW reduces line current by about...', o: ['5%', '21%', '50%', '75%'], a: 1, why: 'Current ∝ 1/pf: 0.75/0.95 = 0.79, so about 21% less.' },
    { q: 'What happens to kW drawn after correcting pf?', o: ['Goes up', 'Goes down a lot', 'Stays (almost) the same', 'Goes to zero'], a: 2, why: 'Real power is set by the load. (It drops very slightly because of lower losses.)' },
    { q: 'Why must PFC capacitors have discharge resistors?', o: ['To limit inrush', 'Because they stay charged after isolation', 'To improve pf', 'To measure current'], a: 1, why: 'Stored charge can give a dangerous shock long after switch-off.' },
    { q: 'An automatic PFC bank...', o: ['is always fully on', 'switches capacitor steps in and out to follow the load', 'only works at night', 'reduces kW'], a: 1, why: 'A controller measures pf and switches steps to keep it near target.' },
    { q: 'tan(cos⁻¹(0.9)) is about...', o: ['0.25', '0.48', '0.75', '0.9'], a: 1, why: 'cos⁻¹ 0.9 = 25.8°, tan 25.8° = 0.484.' }
  ],
  cards: [['PFC capacitor sizing formula', 'Q_c = P × (tan φ₁ − tan φ₂)'], ['Typical PFC target', '0.95 to 0.98 lagging'], ['Risk of over-correction', 'Leading pf at light load → overvoltage.'], ['Why detuned PFC banks?', 'Series reactors prevent resonance with harmonics from drives/electronics.'], ['tan φ for pf 0.8', '0.75'], ['Capacitance for single-phase PFC', 'C = Q ÷ (2πfV²)']],
  gens: ['pfcorr', 'pfcap']
});

SPARK.addTopic({
  id: 'm1t5', mod: 'm1', title: 'Three-phase: star and delta', mins: 14,
  intro: 'The backbone of every power system: three waves, 120° apart, and the √3 that comes with them.',
  sections: [
    { t: 'Why three phases', b: [
      'A three-phase supply is three sine waves of the same size, each shifted by **120°** (one third of a cycle).',
      { ul: ['**Steady power:** the total power never dips to zero like single-phase, so motors run smoothly.', '**Less copper:** three-phase carries more power per kilogram of conductor than single-phase.', '**Rotating field for free:** three coils fed 120° apart make a rotating magnetic field, which is how induction motors start and run with no brushes.'] },
      { an: 'Three people pedalling a tandem bike, each pushing at a different point in the turn. At any moment someone is pushing hard, so the bike moves smoothly. One person alone gives a jerky ride.' },
      { tbl: { head: ['Conductor', 'UK colour (since 2006)', 'Old colour'], rows: [['L1', 'Brown', 'Red'], ['L2', 'Black', 'Yellow'], ['L3', 'Grey', 'Blue'], ['Neutral', 'Blue', 'Black'], ['Protective earth', 'Green and yellow', 'Green and yellow']] } },
      { warn: 'Old installations use red/yellow/blue phases with a black neutral. Blue meant a phase in the old scheme but neutral in the new one, so mixed installations need warning labels.' }
    ] },
    { t: 'Star (Y) connection', b: [
      'In **star**, one end of each winding joins at a common point, the star point, which is usually the neutral.',
      { f: 'V_L = √3 × V_ph      I_L = I_ph', where: [['V_L', 'line voltage (between two lines)'], ['V_ph', 'phase voltage (line to neutral)'], ['I_L, I_ph', 'line and phase currents']] },
      'This is how the UK low-voltage network is arranged: 230 V line to neutral, 400 V line to line. You can take single-phase 230 V supplies off any line plus the neutral.',
      { ul: ['If the three phases are **balanced** (equal loads), the neutral current is **zero**.', 'Unbalanced single-phase loads make neutral current flow. Triple-n harmonics (3rd, 9th, ...) from electronics **add** in the neutral instead of cancelling, so heavily electronic buildings can have neutral current bigger than the phase current.'] }
    ] },
    { t: 'Delta (Δ) connection', b: [
      'In **delta**, the windings form a triangle, each connected between two lines. There is no neutral.',
      { f: 'V_L = V_ph      I_L = √3 × I_ph' },
      { ul: ['Common on transformer HV windings (e.g. 11 kV delta) and on motors.', 'A typical distribution transformer is **Dyn11**: Delta HV, star LV with neutral brought out (n), and 30° phase shift (the "11" means the LV is at the 11 o\u2019clock position relative to HV).'] },
      { check: { q: 'In a delta connection, line current equals...', o: ['phase current', '√3 × phase current', 'phase current ÷ √3', '3 × phase current'], a: 1, why: 'Each line feeds two windings, and their currents combine 30° apart to give √3 × I_ph.' } }
    ] },
    { t: 'Three-phase power', b: [
      { f: 'P = √3 × V_L × I_L × cos φ      S = √3 × V_L × I_L', note: 'Same formula for star or delta, as long as you use line values. Equivalent: P = 3 × V_ph × I_ph × cos φ.' },
      { ex: { t: 'Current drawn by a motor', q: 'A 22 kW (output) motor on 400 V three-phase, efficiency 92%, power factor 0.86. What is the line current?', s: ['Input power = 22 ÷ 0.92 = 23.9 kW', 'I = P ÷ (√3 × V × pf) = 23,900 ÷ (1.732 × 400 × 0.86)', 'I = 23,900 ÷ 595.8 = 40.1 A'], a: 'About 40 A' } },
      { ex: { t: 'Quick rule of thumb', q: 'At 400 V, about how many amps per kVA?', s: ['I = 1000 ÷ (√3 × 400) = 1.44 A per kVA'], a: 'About 1.44 A/kVA, so a 1000 kVA transformer gives roughly 1443 A on its 400 V side' } },
      { warn: ['Forgetting √3, or using 230 V with √3. Use 400 V with √3, or 230 V with 3 (P = 3 × 230 × I × pf).', 'Using output kW for a motor and forgetting efficiency.'] }
    ] },
    { t: 'Star-delta in practice', b: [
      'The same three impedances take **three times** the power when connected in delta as in star, because each sees √3 times the voltage (and power goes with V²).',
      { job: '**Star-delta starters** use this: a motor starts in star (1/3 of the starting current and torque) and switches to delta once up to speed. Common on older fixed-speed motors; variable speed drives are replacing them.' },
      { ex: { q: 'Three 46 Ω heater elements on a 400 V supply. Find the total power in star and in delta.', s: ['Star: each element sees 230 V. P = 3 × 230² ÷ 46 = 3 × 1150 = 3.45 kW', 'Delta: each sees 400 V. P = 3 × 400² ÷ 46 = 3 × 3478 = 10.4 kW', 'Ratio: 10.4 ÷ 3.45 ≈ 3'], a: 'Star 3.45 kW, delta 10.4 kW' } }
    ] }
  ],
  recap: ['Three waves 120° apart: smooth power, less copper, rotating field.', 'UK colours: brown, black, grey, blue neutral, green-yellow earth.', 'Star: V_L = √3 V_ph, I_L = I_ph. UK LV is 230/400 V star.', 'Delta: V_L = V_ph, I_L = √3 I_ph.', 'P = √3 V_L I_L cos φ (line values), about 1.44 A per kVA at 400 V.', 'Balanced = zero neutral current; triple-n harmonics add in the neutral.', 'Delta gives 3× the power of star for the same impedances.'],
  quiz: [
    { q: 'The three phases are separated by...', o: ['90°', '120°', '180°', '60°'], a: 1, why: '360° ÷ 3 = 120°.' },
    { q: 'In star, if V_ph = 230 V, V_L = ?', o: ['230 V', '133 V', '398 V', '690 V'], a: 2, why: '√3 × 230 = 398 V (400 V nominal).' },
    { q: 'In delta, I_ph = 10 A. I_L = ?', o: ['5.77 A', '10 A', '17.3 A', '30 A'], a: 2, why: 'I_L = √3 × 10 = 17.3 A.' },
    { q: 'What is the UK colour for L3 (since 2006)?', o: ['Blue', 'Grey', 'Black', 'Brown'], a: 1, why: 'Brown L1, black L2, grey L3, blue neutral.' },
    { q: 'In a balanced three-phase star system, neutral current is...', o: ['3 × phase current', 'equal to phase current', 'zero', '√3 × phase current'], a: 2, why: 'Three equal currents 120° apart add to zero.' },
    { q: 'Which harmonics add up in the neutral instead of cancelling?', o: ['2nd, 4th', '5th, 7th', '3rd, 9th (triple-n)', 'none'], a: 2, why: 'Triple-n harmonics are in phase on all three lines.' },
    { q: '400 V, 50 A, pf 0.9, three-phase. Real power?', o: ['18 kW', '31.2 kW', '20 kW', '54 kW'], a: 1, why: '√3 × 400 × 50 × 0.9 = 31,177 W.' },
    { q: 'Approximate full-load LV current of a 500 kVA, 400 V transformer?', o: ['500 A', '722 A', '1250 A', '1443 A'], a: 1, why: '500 × 1.443 ≈ 722 A.' },
    { q: 'In Dyn11, the "D" means...', o: ['the HV winding is delta', 'the LV winding is delta', 'direct current', 'double winding'], a: 0, why: 'Capital letter = HV winding (Delta); lower case y = LV star; n = neutral brought out; 11 = phase shift.' },
    { q: 'A star-delta starter reduces starting current to about...', o: ['1/√3', '1/3', '1/2', '1/9'], a: 1, why: 'In star each winding gets 1/√3 of the voltage, and line current drops to 1/3 of the direct-on-line delta value.' },
    { q: 'Why does three-phase give smoother motor torque than single-phase?', o: ['Higher voltage', 'The total power is constant, not pulsing', 'Lower frequency', 'No neutral'], a: 1, why: 'The sum of three balanced phase powers is constant over the cycle.' },
    { q: 'P = √3 × V × I × pf uses...', o: ['phase voltage and phase current', 'line voltage and line current', 'line voltage and phase current', 'peak values'], a: 1, why: 'The √3 formula uses line values, whatever the connection.' }
  ],
  cards: [['Star relationships', 'V_L = √3 V_ph, I_L = I_ph'], ['Delta relationships', 'V_L = V_ph, I_L = √3 I_ph'], ['Three-phase power', 'P = √3 V_L I_L cos φ'], ['UK three-phase colours', 'L1 brown, L2 black, L3 grey, N blue, PE green-yellow'], ['Amps per kVA at 400 V', '≈ 1.44 A'], ['What does Dyn11 mean?', 'Delta HV, star LV with neutral, LV leads HV by 30° (11 o\u2019clock).'], ['Neutral current when balanced', 'Zero (but triple-n harmonics add in the neutral).'], ['Star vs delta power, same impedances', 'Delta takes 3× the power.']],
  gens: ['threeI', 'threeP', 'stardelta', 'kva2amps']
});
