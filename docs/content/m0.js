/* Module 0: Foundations recap */
SPARK.addModule({ id: 'm0', n: 0, title: 'Foundations recap', blurb: 'The maths and electronics you already know, with how each one shows up in power work. Skim it, take the quizzes, and spot any gaps.' });

SPARK.addTopic({
  id: 'm0t1', mod: 'm0', title: 'Maths you need', mins: 12,
  intro: 'Prefixes, powers of ten, phasors and the bit of trig that power engineering runs on.',
  sections: [
    { t: 'Prefixes and powers of ten', b: [
      'Power engineering spans huge ranges: milliohms of cable resistance, kiloamps of fault current, megawatts of generation. Getting a prefix wrong by 1000 is one of the most common mistakes beginners make.',
      { tbl: { head: ['Prefix', 'Symbol', 'Times', 'Where you see it'], rows: [
        ['milli', 'm', '10⁻³', 'mΩ cable resistance, mA RCD trip current'],
        ['kilo', 'k', '10³', 'kV, kW, kVA, kA fault levels'],
        ['mega', 'M', '10⁶', 'MW power stations, MVA transformers'],
        ['giga', 'G', '10⁹', 'GW national demand (GB winter peak is very roughly 45 GW)']] } },
      { diff: 'In electronics you live in µ, n and p. In power you live in k and M, and the small end is milli. Microfarads still appear for power factor capacitors.' },
      { ex: { t: 'Converting units', q: 'A transformer is rated 1.5 MVA. What is that in kVA?', s: ['1 MVA = 1000 kVA', '1.5 × 1000 = 1500 kVA'], a: '1500 kVA' } },
      { check: { q: 'A fault current of 16 kA is how many amps?', o: ['160 A', '1,600 A', '16,000 A', '16,000,000 A'], a: 2, why: 'kilo means × 1000, so 16 × 1000 = 16,000 A.' } }
    ] },
    { t: 'Square roots, squares and √3', b: [
      'Two numbers appear everywhere: **√2 ≈ 1.414** (the link between peak and RMS for a sine wave) and **√3 ≈ 1.732** (the link between phase and line values in three-phase).',
      { f: '√3 ≈ 1.732      √2 ≈ 1.414', where: [['√2', 'peak = √2 × RMS for a sine wave'], ['√3', 'line voltage = √3 × phase voltage in a star system']] },
      'Squares appear in power and losses: power lost in a cable is **I²R**, so doubling the current makes four times the heat.',
      { ex: { t: 'Why √3 matters', q: 'UK phase voltage (line to neutral) is 230 V. What is the line voltage (line to line)?', s: ['Line voltage = √3 × phase voltage', '1.732 × 230 = 398 V', 'This is rounded and quoted as 400 V'], a: 'About 400 V' } },
      { check: { q: 'If current through a cable doubles, the heat loss in it becomes...', o: ['the same', 'double', 'four times', 'half'], a: 2, why: 'Loss = I²R. (2I)² = 4I², so four times the heat.' } }
    ] },
    { t: 'Right-angle triangles and trig', b: [
      'The **power triangle** and **impedance triangle** are right-angle triangles, so you need three things: Pythagoras, cos and sin.',
      { f: 'c² = a² + b²', where: [['c', 'the long side (hypotenuse)'], ['a, b', 'the two shorter sides']] },
      { f: 'cos φ = adjacent ÷ hypotenuse    sin φ = opposite ÷ hypotenuse    tan φ = opposite ÷ adjacent' },
      { an: 'Picture walking up a ramp. The distance along the ramp is the hypotenuse. How far forward you got is the adjacent side; how high you climbed is the opposite side. The angle tells you how steep it is.' },
      { ex: { t: 'Pythagoras in a power triangle', q: 'A load uses 30 kW of real power and 40 kvar of reactive power. What is the apparent power?', s: ['S² = P² + Q²', 'S² = 30² + 40² = 900 + 1600 = 2500', 'S = √2500 = 50 kVA', 'Power factor = cos φ = P ÷ S = 30 ÷ 50 = 0.6'], a: '50 kVA, power factor 0.6' } },
      { warn: ['Calculator in degrees vs radians. Check before any exam.', 'cos⁻¹ (arccos) turns a power factor back into an angle: cos⁻¹(0.8) = 36.9°.'] }
    ] },
    { t: 'Phasors and the j operator', b: [
      'A **phasor** is an arrow that represents a sine wave: its length is the size (RMS value) and its angle is how far it is shifted in time compared to a reference.',
      { an: 'Think of a clock hand spinning 50 times a second. Instead of drawing the whole wave, you freeze the hand and draw it as an arrow. Two waves at the same frequency are just two arrows at different angles.' },
      'Engineers write phasors as complex numbers. Power engineers use **j** (not i) for √−1, because i means current.',
      { f: 'Z = R + jX  (rectangular)      Z = |Z| ∠ θ  (polar)', where: [['|Z|', '√(R² + X²), the size'], ['θ', 'tan⁻¹(X ÷ R), the angle'], ['j', 'turns an arrow 90° anticlockwise']] },
      { ul: ['To **add or subtract**, use rectangular form (add the real parts, add the j parts).', 'To **multiply or divide**, use polar form (multiply the sizes, add the angles; divide the sizes, subtract the angles).'] },
      { ex: { t: 'Rectangular to polar', q: 'Convert Z = 3 + j4 Ω to polar form.', s: ['|Z| = √(3² + 4²) = 5 Ω', 'θ = tan⁻¹(4 ÷ 3) = 53.1°'], a: '5 ∠ 53.1° Ω' } },
      { diff: 'You probably met phasors in filter design. Power engineering uses exactly the same maths, but always at one frequency (50 Hz), so it is simpler: no Bode plots, just arrows.' },
      { check: { q: 'To multiply two phasors in polar form you...', o: ['add sizes, add angles', 'multiply sizes, add angles', 'multiply sizes, multiply angles', 'add sizes, multiply angles'], a: 1, why: 'Multiply the magnitudes and add the angles. Dividing is the reverse: divide magnitudes, subtract angles.' } }
    ] }
  ],
  recap: ['k = × 1000, M = × 1,000,000, m = ÷ 1000. Prefix slips are a very common source of errors.', '√3 ≈ 1.732 links phase and line values; √2 links RMS and peak.', 'Power loss goes with I²: double the current, four times the heat.', 'Power and impedance triangles use Pythagoras and cos/sin.', 'A phasor is a frozen sine wave arrow. Use j, rectangular to add, polar to multiply.'],
  quiz: [
    { q: 'How many kW is 2.4 MW?', o: ['24 kW', '240 kW', '2,400 kW', '24,000 kW'], a: 2, why: '1 MW = 1000 kW, so 2.4 MW = 2400 kW.' },
    { q: 'A cable resistance of 0.025 Ω is the same as...', o: ['2.5 mΩ', '25 mΩ', '250 mΩ', '25 kΩ'], a: 1, why: '0.025 × 1000 = 25 mΩ.' },
    { q: 'What is √3 to three significant figures?', o: ['1.41', '1.73', '1.67', '3.00'], a: 1, why: '√3 = 1.732...' },
    { q: 'A sine wave has an RMS value of 230 V. What is its peak?', o: ['163 V', '230 V', '325 V', '398 V'], a: 2, why: 'Peak = √2 × RMS = 1.414 × 230 ≈ 325 V.' },
    { s: 'Right-angle triangles and trig', q: 'P = 60 kW and Q = 80 kvar. What is S?', o: ['20 kVA', '100 kVA', '140 kVA', '4,800 kVA'], a: 1, why: 'S = √(60² + 80²) = √10,000 = 100 kVA.' },
    { q: 'What is cos⁻¹(0.8) in degrees?', o: ['36.9°', '53.1°', '45°', '0.64°'], a: 0, why: 'cos 36.9° = 0.8. (53.1° is the angle whose cosine is 0.6.)' },
    { q: 'Why do power engineers write j instead of i for √−1?', o: ['It is shorter', 'Because i is used for current', 'Because j is a European standard', 'There is no reason'], a: 1, why: 'i (or I) means current, so j avoids confusion.' },
    { q: 'Convert 6 + j8 to polar form.', o: ['10 ∠ 53.1°', '14 ∠ 45°', '10 ∠ 36.9°', '48 ∠ 90°'], a: 0, why: '|Z| = √(36 + 64) = 10; θ = tan⁻¹(8/6) = 53.1°.' },
    { q: 'To add two phasors, it is easiest to use...', o: ['polar form', 'rectangular form', 'either, it makes no difference', 'degrees only'], a: 1, why: 'Add real parts and j parts separately in rectangular form.' },
    { q: '(10 ∠ 30°) × (2 ∠ 15°) = ?', o: ['20 ∠ 45°', '12 ∠ 45°', '20 ∠ 450°', '5 ∠ 15°'], a: 0, why: 'Multiply sizes (10 × 2 = 20), add angles (30 + 15 = 45°).' },
    { q: 'Multiplying a phasor by j does what?', o: ['Doubles it', 'Rotates it 90° anticlockwise', 'Rotates it 180°', 'Makes it zero'], a: 1, why: 'j is a 90° rotation; j × j = −1 is a 180° rotation.' },
    { q: 'UK peak national electricity demand is roughly...', o: ['45 MW', '450 MW', '45 GW', '45 TW'], a: 2, why: 'GB winter peak demand is tens of gigawatts, very roughly 45 GW. MW is far too small and TW far too big.' }
  ],
  cards: [['What is √3 and where is it used?', '1.732. Line voltage = √3 × phase voltage, and three-phase power P = √3 × V_L × I_L × pf.'], ['What is √2 used for?', 'Peak = √2 × RMS for a sine wave (230 V RMS ≈ 325 V peak).'], ['Power loss in a cable goes with...', 'I²R. Double the current, four times the loss.'], ['Rectangular vs polar: when to use each?', 'Add/subtract in rectangular (a + jb). Multiply/divide in polar (|Z| ∠ θ).'], ['What does j do to a phasor?', 'Rotates it 90° anticlockwise. j² = −1.'], ['How do you convert R + jX to polar?', '|Z| = √(R² + X²), θ = tan⁻¹(X/R).'], ['1 MVA = ? kVA', '1000 kVA'], ['cos⁻¹(0.8) = ?', '36.9° (and sin 36.9° = 0.6)']],
  gens: ['prefix', 'rect2polar', 'pythag']
});

SPARK.addTopic({
  id: 'm0t2', mod: 'm0', title: 'Electronics essentials: V, I, R, power and energy', mins: 10,
  intro: 'Ohm\u2019s law, power and energy, and how they look at power scale.',
  sections: [
    { t: 'Voltage, current and resistance', b: [
      'You know these already. Here they are in one place, with the power-engineering view.',
      { an: 'Water in pipes: **voltage** is the pressure, **current** is the flow, **resistance** is how narrow the pipe is.' },
      { f: 'V = I × R', where: [['V', 'voltage, volts (V)'], ['I', 'current, amps (A)'], ['R', 'resistance, ohms (Ω)']] },
      { diff: ['In electronics a 1 Ω resistor is small. In power, **1 Ω is huge**: a whole 230 V circuit from the consumer unit to the socket and back might be 0.5 Ω, and a fault path through the supply might be 0.35 Ω.', 'So in power, tiny resistances matter: 0.05 Ω of extra cable resistance can stop a breaker tripping fast enough.'] },
      { ex: { t: 'Fault current from loop resistance', q: 'A circuit\u2019s total earth fault loop resistance is 0.92 Ω on a 230 V supply. What current flows in a short to earth?', s: ['I = V ÷ R', 'I = 230 ÷ 0.92 = 250 A'], a: '250 A, enough to trip a 32 A Type B breaker instantly (it needs 160 A).' } }
    ] },
    { t: 'Power and energy', b: [
      { f: 'P = V × I = I²R = V²/R', where: [['P', 'power, watts (W)']] },
      { f: 'Energy (kWh) = Power (kW) × time (hours)', note: 'Electricity is billed in kWh, called "units" in the UK.' },
      { ex: { t: 'Running cost', q: 'A 3 kW heater runs for 4 hours. Electricity costs 25p per kWh. What does it cost?', s: ['Energy = 3 kW × 4 h = 12 kWh', 'Cost = 12 × £0.25 = £3.00'], a: '£3.00' } },
      { ex: { t: 'Current drawn by a load', q: 'A 9.2 kW electric shower on 230 V. What current does it draw?', s: ['I = P ÷ V', '9200 ÷ 230 = 40 A'], a: '40 A, which is why showers get their own 40 A or 45 A circuit' } },
      { job: 'Load calculations like this are the first step of every design: list the loads, work out currents, then size the cables and protection.' },
      { warn: ['Mixing W and kW (factor 1000).', 'Using P = V × I for AC motors or other inductive loads. It is only right when the power factor is 1. You will see why in Module 1.'] }
    ] },
    { t: 'Efficiency', b: [
      'No machine is perfect. **Efficiency** is how much of the input power comes out as useful output.',
      { f: 'η = output power ÷ input power', where: [['η', 'efficiency (eta), as a decimal or %']] },
      { ex: { q: 'A motor gives 15 kW of mechanical output and is 92% efficient. What electrical power does it draw?', s: ['Input = output ÷ η', '15 ÷ 0.92 = 16.3 kW'], a: '16.3 kW' } },
      { diff: 'Motor nameplates give **output** (shaft) power. A common mistake is to treat a "15 kW motor" as drawing 15 kW from the supply. It draws more.' },
      { check: { q: 'A 7.5 kW motor nameplate rating refers to...', o: ['electrical input power', 'mechanical output power at the shaft', 'apparent power in kVA', 'starting power'], a: 1, why: 'Motor ratings are shaft output. Electrical input = output ÷ efficiency, and you also need the power factor to find current.' } }
    ] }
  ],
  recap: ['V = IR, P = VI = I²R = V²/R.', 'In power, fractions of an ohm matter.', 'Energy in kWh = kW × hours.', 'Efficiency = output ÷ input; motor ratings are output power.', 'P = VI only holds for AC when the power factor is 1.'],
  quiz: [
    { q: 'A 2.3 kW heater runs on 230 V. Current?', o: ['1 A', '10 A', '23 A', '100 A'], a: 1, why: '2300 ÷ 230 = 10 A.' },
    { q: 'What is the resistance of a 230 V, 1150 W heating element?', o: ['0.2 Ω', '5 Ω', '46 Ω', '264,500 Ω'], a: 2, why: 'R = V²/P = 52,900 ÷ 1150 = 46 Ω.' },
    { q: 'A 100 W lamp is left on for 10 hours. Energy used?', o: ['0.1 kWh', '1 kWh', '10 kWh', '1000 kWh'], a: 1, why: '0.1 kW × 10 h = 1 kWh.' },
    { q: 'A loop resistance of 0.5 Ω on 230 V gives what fault current?', o: ['115 A', '230 A', '460 A', '46 A'], a: 2, why: '230 ÷ 0.5 = 460 A.' },
    { q: 'A motor draws 11 kW and delivers 10 kW at the shaft. Efficiency?', o: ['91%', '110%', '9%', '1%'], a: 0, why: '10 ÷ 11 = 0.909 ≈ 91%.' },
    { q: 'Why is 1 Ω considered large in power circuits?', o: ['It isn\u2019t', 'Because circuit resistances are often under 1 Ω and fault currents depend on them', 'Because resistors cost more', 'Because AC ignores resistance'], a: 1, why: 'Loop impedances are typically fractions of an ohm, and they set the fault current that trips the protection.' },
    { q: 'Current in a cable triples. Heat loss in the cable becomes...', o: ['3×', '6×', '9×', 'the same'], a: 2, why: 'I²R: 3² = 9.' },
    { q: 'In the UK, a "unit" of electricity on a bill is...', o: ['1 W', '1 kW', '1 kWh', '1 MWh'], a: 2, why: 'One unit = 1 kWh.' },
    { q: 'P = V × I gives the true power of an AC motor...', o: ['always', 'never', 'only if the power factor is 1', 'only on three-phase'], a: 2, why: 'For AC, P = V × I × power factor. Motors usually have pf around 0.8 to 0.9.' },
    { q: 'An 8 kW load runs 5 hours a day at 30p/kWh. Daily cost?', o: ['£1.20', '£12.00', '£2.40', '£40.00'], a: 1, why: '8 × 5 = 40 kWh × £0.30 = £12.00.' }
  ],
  cards: [['Three forms of the power formula', 'P = VI = I²R = V²/R'], ['Energy formula', 'kWh = kW × hours'], ['Efficiency formula', 'η = output ÷ input'], ['Motor nameplate kW means...', 'Shaft (output) power, not electrical input.'], ['Typical size of a circuit\u2019s loop impedance', 'Fractions of an ohm, often 0.2 to 1.5 Ω for final circuits.'], ['When is P = V × I wrong for AC?', 'Whenever the power factor is not 1 (e.g. motors). Use P = VI cos φ.']],
  gens: ['ohm', 'power1', 'energy', 'eff']
});

SPARK.addTopic({
  id: 'm0t3', mod: 'm0', title: 'Kirchhoff\u2019s laws, series and parallel', mins: 9,
  intro: 'KCL, KVL and combining resistances, plus where they appear in power systems.',
  sections: [
    { t: 'Kirchhoff\u2019s two laws', b: [
      { ul: ['**Current law (KCL):** current into a junction = current out. Nothing is stored at a point.', '**Voltage law (KVL):** around any closed loop, the voltage rises equal the voltage drops.'] },
      { an: 'KCL is like a road junction: every car that drives in has to drive out. KVL is like walking round a hill and ending where you started: you went up exactly as much as you came down.' },
      { job: ['**KCL in power:** an RCD compares the current going out on the line with the current coming back on the neutral. If they differ by more than 30 mA, some current must be leaking to earth (maybe through a person), so it trips.', '**KVL in power:** voltage drop. Supply voltage = drop along the cables + voltage at the load. If the cable drops too much, the load gets too little.'] },
      { check: { q: 'An RCD trips because...', o: ['the current is too high', 'line and neutral currents do not match (KCL)', 'the voltage is too low', 'the cable is too hot'], a: 1, why: 'Out on line ≠ back on neutral means current is going elsewhere, usually to earth. That is KCL at work.' } }
    ] },
    { t: 'Series and parallel', b: [
      { f: 'Series: R = R₁ + R₂ + ...', note: 'Same current through each. Cable resistance in series with the load is a series circuit.' },
      { f: 'Parallel: 1/R = 1/R₁ + 1/R₂ + ...    two only: R = R₁R₂ ÷ (R₁ + R₂)', note: 'Same voltage across each. Loads on a supply are in parallel.' },
      { ex: { t: 'Parallel cables', q: 'Two identical cables, each 0.08 Ω, are run in parallel to carry a big load. What is the combined resistance?', s: ['Two equal in parallel = half of one', '0.08 ÷ 2 = 0.04 Ω'], a: '0.04 Ω' } },
      { ex: { t: 'Ring final circuit', q: 'A UK ring circuit is a loop of cable with both ends at the consumer unit. If the whole ring\u2019s line conductor measures 0.6 Ω end to end, what is the resistance to the mid-point of the ring?', s: ['At the mid-point you have two paths of 0.3 Ω each in parallel', '0.3 × 0.3 ÷ (0.3 + 0.3) = 0.15 Ω', 'This is the ring rule: mid-point = end-to-end ÷ 4'], a: '0.15 Ω' } },
      { diff: 'Ring circuits are mainly a UK practice (and some countries that follow UK wiring). Most of the world uses radial circuits. Expect a ring question in UK interviews.' }
    ] },
    { t: 'Voltage dividers and drops', b: [
      'A cable feeding a load is a voltage divider: some voltage is lost in the cable, the rest reaches the load.',
      { ex: { t: 'Voltage at the load', q: 'A 230 V supply feeds a 20 A load through a cable with 0.2 Ω total resistance (there and back). What voltage reaches the load?', s: ['Drop = I × R = 20 × 0.2 = 4 V', 'Load voltage = 230 − 4 = 226 V', 'As a percentage: 4 ÷ 230 = 1.7%'], a: '226 V (1.7% drop)' } },
      { job: 'BS 7671 suggests keeping voltage drop within 3% for lighting and 5% for other uses (for installations fed from the public supply). You will calculate this constantly in Module 4.' }
    ] }
  ],
  recap: ['KCL: in = out at a junction. RCDs use it.', 'KVL: around a loop, rises = drops. Voltage drop uses it.', 'Series add; parallel: product over sum for two.', 'Ring mid-point resistance = end-to-end ÷ 4.', 'Load voltage = supply − I × cable resistance.'],
  quiz: [
    { q: '5 A, 3 A and 2 A flow into a junction. One wire leaves. What current does it carry?', o: ['0 A', '5 A', '10 A', '30 A'], a: 2, why: 'KCL: 5 + 3 + 2 = 10 A out.' },
    { q: 'Two 10 Ω resistors in parallel give...', o: ['20 Ω', '10 Ω', '5 Ω', '0.2 Ω'], a: 2, why: '10 × 10 ÷ 20 = 5 Ω.' },
    { q: '0.1 Ω and 0.3 Ω in series give...', o: ['0.075 Ω', '0.2 Ω', '0.4 Ω', '0.03 Ω'], a: 2, why: 'Series resistances add.' },
    { q: 'A ring measures 0.8 Ω end to end. Mid-point resistance?', o: ['0.2 Ω', '0.4 Ω', '0.8 Ω', '1.6 Ω'], a: 0, why: 'Ring rule: end-to-end ÷ 4 = 0.2 Ω.' },
    { q: 'An RCD typically trips when the imbalance reaches...', o: ['3 mA', '30 mA', '300 mA', '3 A'], a: 1, why: '30 mA RCDs are standard for personal protection on sockets in homes.' },
    { q: '230 V supply, 32 A load, cable round-trip resistance 0.15 Ω. Load voltage?', o: ['225.2 V', '230 V', '234.8 V', '196 V'], a: 0, why: 'Drop = 32 × 0.15 = 4.8 V; 230 − 4.8 = 225.2 V.' },
    { q: 'Loads connected across the same supply are in...', o: ['series', 'parallel', 'delta', 'cascade'], a: 1, why: 'They share the same voltage, so they are in parallel.' },
    { q: 'KVL says that around a closed loop...', o: ['currents add to zero', 'voltage rises equal voltage drops', 'resistance is constant', 'power is constant'], a: 1, why: 'The sum of voltages around a loop is zero.' },
    { q: 'Ring final circuits are typical of which country?', o: ['USA', 'Germany', 'UK', 'Japan'], a: 2, why: 'Rings are a UK feature, protected at 32 A with 2.5 mm² cable.' },
    { q: 'BS 7671 guidance for voltage drop on lighting circuits (public supply) is...', o: ['1%', '3%', '5%', '10%'], a: 1, why: '3% for lighting, 5% for other uses.' }
  ],
  cards: [['KCL in one line', 'Current into a junction = current out.'], ['KVL in one line', 'Around a loop, voltage rises = voltage drops.'], ['How does an RCD use KCL?', 'It compares line and neutral current; a difference (e.g. 30 mA) means leakage to earth, so it trips.'], ['Two resistors in parallel', 'R₁R₂ ÷ (R₁ + R₂)'], ['Ring circuit mid-point resistance', 'End-to-end resistance ÷ 4'], ['BS 7671 voltage drop guidance (public supply)', '3% lighting, 5% other uses']],
  gens: ['parallel', 'vdropsimple']
});

SPARK.addTopic({
  id: 'm0t4', mod: 'm0', title: 'Magnetism and induction', mins: 10,
  intro: 'The physics behind every transformer, motor and generator.',
  sections: [
    { t: 'Current makes magnetism', b: [
      'A current in a wire makes a magnetic field around it. Coil the wire and the fields add up; put iron in the middle and the field gets much stronger.',
      { an: 'Iron is like a motorway for magnetic field: it carries far more "traffic" (flux) than air for the same push.' },
      { ul: ['**Flux (Φ)**, in webers: the total amount of magnetic field.', '**Flux density (B)**, in teslas: flux per square metre. Transformer cores run at roughly 1.5 to 1.7 T.', '**Magnetomotive force**: turns × current (ampere-turns), the "push" that makes flux.'] }
    ] },
    { t: 'Changing magnetism makes voltage', b: [
      '**Faraday\u2019s law:** a changing flux through a coil induces a voltage in it. The faster the change and the more turns, the bigger the voltage.',
      { f: 'e = N × dΦ/dt', where: [['e', 'induced voltage (V)'], ['N', 'number of turns'], ['dΦ/dt', 'rate of change of flux (Wb/s)']] },
      '**Lenz\u2019s law:** the induced voltage pushes current in the direction that opposes the change. That is why inductors resist changes in current.',
      { job: ['**Transformers:** AC in one coil makes changing flux in the core, which induces voltage in the second coil. This only works with AC; DC makes steady flux and induces nothing.', '**Generators:** spinning a magnet past coils changes the flux, inducing voltage.', '**Motors:** the reverse. Current in a field produces force (F = BIL).'] },
      { diff: 'You know inductors from switch-mode supplies at hundreds of kHz with ferrite cores. Power transformers do the same thing at 50 Hz with laminated steel cores. The low frequency is why they are so big and heavy: to get the same voltage at a lower frequency you need more flux, so more iron.' },
      { check: { q: 'Why does a transformer not work on DC?', o: ['DC is too dangerous', 'Steady current makes steady flux, and only changing flux induces voltage', 'DC melts the core', 'DC has no voltage'], a: 1, why: 'Faraday: induced voltage needs changing flux. On DC the winding just acts like a resistor and can overheat.' } }
    ] },
    { t: 'Core losses and why cores are laminated', b: [
      { ul: ['**Eddy currents:** the changing flux also induces little currents swirling inside the iron itself, wasting power as heat. Cores are made from thin insulated sheets (laminations) to break up these paths.', '**Hysteresis loss:** energy used each cycle to flip the magnetic domains in the iron. Special silicon steel keeps it low.', 'Together these are **iron losses** (or **no-load losses**). They happen whenever the transformer is energised, even with no load.'] },
      { warn: ['Thinking a transformer with no load uses no power. It still has iron losses 24/7.', 'Confusing iron losses (constant) with copper losses (I²R in the windings, which rise with load).'] }
    ] }
  ],
  recap: ['Current makes flux; iron makes it much stronger.', 'Faraday: changing flux induces voltage, e = N dΦ/dt.', 'Lenz: the induced voltage opposes the change.', 'Transformers need AC. Generators and motors use the same physics.', 'Iron losses (eddy + hysteresis) are constant; copper losses rise with load squared.'],
  quiz: [
    { q: 'The unit of magnetic flux density is the...', o: ['weber', 'tesla', 'henry', 'farad'], a: 1, why: 'B is in teslas; flux Φ is in webers.' },
    { q: 'Faraday\u2019s law says induced voltage depends on...', o: ['the size of the flux', 'the rate of change of flux', 'the resistance of the coil', 'the colour of the wire'], a: 1, why: 'e = N dΦ/dt: it is the change that matters.' },
    { q: 'Why are transformer cores laminated?', o: ['To make them lighter', 'To reduce eddy current losses', 'To increase flux', 'For cooling oil to flow'], a: 1, why: 'Thin insulated sheets break up the eddy current paths.' },
    { q: 'Which losses happen even when a transformer has no load?', o: ['Copper losses', 'Iron (core) losses', 'Neither', 'Only stray losses'], a: 1, why: 'Iron losses depend on voltage and frequency, not load.' },
    { q: 'Lenz\u2019s law explains why...', o: ['inductors oppose changes in current', 'capacitors store charge', 'resistors get hot', 'fuses blow'], a: 0, why: 'The induced voltage opposes the change that caused it.' },
    { q: 'Power transformers at 50 Hz are much bigger than SMPS transformers mainly because...', o: ['they use copper', 'lower frequency needs more flux, so more core', 'they are older designs', 'they run hotter'], a: 1, why: 'For the same voltage and turns, flux needed is inversely proportional to frequency.' },
    { q: 'Ampere-turns measure...', o: ['magnetomotive force', 'flux density', 'resistance', 'power'], a: 0, why: 'MMF = N × I, the push that drives flux.' },
    { q: 'Copper losses in a transformer vary with...', o: ['voltage', 'the square of the load current', 'frequency only', 'nothing, they are fixed'], a: 1, why: 'I²R in the windings: half load gives a quarter of full-load copper loss.' },
    { q: 'A typical flux density in a power transformer core is about...', o: ['0.01 T', '1.6 T', '50 T', '1000 T'], a: 1, why: 'Grain-oriented silicon steel cores usually run around 1.5 to 1.7 T.' }
  ],
  cards: [['Faraday\u2019s law', 'Changing flux induces voltage: e = N dΦ/dt.'], ['Lenz\u2019s law', 'Induced voltage opposes the change that caused it.'], ['Why laminate a core?', 'To cut eddy current losses.'], ['Iron losses vs copper losses', 'Iron: constant whenever energised. Copper: I²R, rise with load squared.'], ['Unit of flux and flux density', 'Flux Φ: weber (Wb). Flux density B: tesla (T).'], ['Why no transformer on DC?', 'Steady flux induces no voltage; the winding just overheats.']],
  gens: []
});
