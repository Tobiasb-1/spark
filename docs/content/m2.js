/* Module 2: Machines */
SPARK.addModule({ id: 'm2', n: 2, title: 'Machines', blurb: 'Transformers, induction motors and generators: the heavy equipment every power design is built around.' });

SPARK.addTopic({
  id: 'm2t1', mod: 'm2', title: 'Transformers', mins: 15,
  intro: 'Turns ratio, ratings, impedance, vector groups, taps and losses.',
  sections: [
    { t: 'How a transformer works', b: [
      'Two coils on one iron core. AC in the primary makes a changing flux in the core, and that flux induces a voltage in the secondary (Faraday). The voltage ratio equals the turns ratio.',
      { f: 'V₁ ÷ V₂ = N₁ ÷ N₂ = I₂ ÷ I₁', where: [['V₁, V₂', 'primary and secondary voltage'], ['N₁, N₂', 'turns on each winding'], ['I₁, I₂', 'currents (they go the other way: step voltage down, current goes up)']] },
      { an: 'A gearbox for electricity. Low gear (step-down) gives less speed (voltage) but more force (current). Power in ≈ power out.' },
      { ex: { t: 'A distribution transformer', q: 'An 11,000 V / 433 V transformer supplies 1000 A on its LV side. Roughly what current flows on the HV side?', s: ['Ratio = 11,000 ÷ 433 = 25.4', 'I₁ = I₂ ÷ ratio = 1000 ÷ 25.4 = 39.4 A'], a: 'About 39 A' } },
      { diff: 'UK distribution transformers are usually wound 11 kV / 433 V (open circuit), not 400 V. The extra 8% allows for volt drop inside the transformer and along the LV cables, so customers still get about 230/400 V at full load.' }
    ] },
    { t: 'Ratings and full-load current', b: [
      'Transformers are rated in **kVA** or **MVA** because their heating depends on current and voltage, not on the load\u2019s power factor.',
      { f: 'I_FL = S ÷ (√3 × V_L)', note: 'Three-phase. At 400 V this is about 1.44 A per kVA.' },
      { tbl: { head: ['Typical UK size', 'Where you find it'], rows: [['200 to 315 kVA', 'Pole-mounted or small ground units in rural areas'], ['500 to 1000 kVA', 'Housing estates, small commercial'], ['1000 to 2000 kVA', 'Large commercial buildings, factories, data halls'], ['10 to 40 MVA', 'Primary substations (33/11 kV)'], ['60 to 240 MVA', 'Grid supply points (132/33 kV, 275 or 400/132 kV)']] } },
      { ul: ['**Cooling** codes: ONAN = oil natural, air natural (no fans). ONAF adds fans, giving more rating. Dry-type (cast resin) units are used indoors where oil is a fire risk.'] }
    ] },
    { t: 'Impedance and fault level', b: [
      'Every transformer has a **percentage impedance (Z%)**, printed on the nameplate. It is the percentage of rated voltage needed on the primary to drive full-load current through a short-circuited secondary.',
      { f: 'I_sc ≈ I_FL × 100 ÷ Z%', note: 'Assumes the upstream network is infinitely strong. Real fault current is a little lower.' },
      { ex: { t: 'Fault level at a 1 MVA transformer', q: 'A 1000 kVA, 11 kV / 400 V transformer has Z = 5%. What is the maximum three-phase fault current at its LV terminals?', s: ['I_FL = 1,000,000 ÷ (√3 × 400) = 1443 A', 'I_sc = 1443 × 100 ÷ 5 = 28,868 A'], a: 'About 28.9 kA' } },
      { job: 'This sets the **breaking capacity** needed for the main LV switchboard. A low Z% means higher fault currents (more expensive switchgear) but better voltage regulation. Typical Z% is 4 to 6% for distribution transformers.' },
      { check: { q: 'If Z% is halved, the transformer\u2019s fault current...', o: ['halves', 'doubles', 'stays the same', 'quadruples'], a: 1, why: 'I_sc ∝ 1/Z%.' } }
    ] },
    { t: 'Vector groups, taps and paralleling', b: [
      { ul: ['**Vector group**, e.g. **Dyn11**: HV delta (D), LV star (y) with neutral out (n), LV leads HV by 30° (11 o\u2019clock). The delta winding gives a path for triple-n harmonic currents and helps isolate earth faults between voltage levels.', '**Off-load taps**: change the turns ratio in steps (often ±2.5% and ±5%) to adjust LV voltage. Only changed with the transformer switched off.', '**On-load tap changers (OLTC)**: on big grid and primary transformers, adjusting voltage automatically while live.'] },
      'To run two transformers **in parallel**, they must have the same voltage ratio, the same vector group (phase shift), the same phase sequence, and similar per-unit impedance (so they share load fairly).',
      { warn: ['Paralleling transformers with different vector groups (e.g. Dyn11 and Dyn1) gives a 60° phase difference: huge circulating current.', 'Forgetting **magnetising inrush**: switching on can draw 8 to 12 times full-load current for a fraction of a second. Protection must ride through it.'] }
    ] },
    { t: 'Losses and efficiency', b: [
      { ul: ['**No-load (iron) losses:** constant while energised.', '**Load (copper) losses:** I²R, proportional to load squared. At half load they are a quarter of full-load value.', 'Efficiency is highest where copper loss = iron loss, usually around 40 to 60% load for distribution transformers.', 'Large transformers are 98 to 99.5% efficient, but they run 24/7 for 40 years, so 1% is a lot of money.'] },
      { ex: { t: 'Efficiency at part load', q: 'A 1000 kVA transformer has 1.1 kW iron loss and 10.5 kW full-load copper loss. Find efficiency at 50% load, pf 1.', s: ['Output = 0.5 × 1000 = 500 kW', 'Copper loss = 0.5² × 10.5 = 2.63 kW', 'Total loss = 1.1 + 2.63 = 3.73 kW', 'η = 500 ÷ (500 + 3.73) = 99.26%'], a: '99.3%' } }
    ] }
  ],
  recap: ['V₁/V₂ = N₁/N₂ = I₂/I₁.', 'Rated in kVA; I_FL = S/(√3 V); ≈ 1.44 A/kVA at 400 V.', 'UK distribution: 11 kV/433 V, typically 500 to 1600 kVA, Z ≈ 4 to 6%.', 'I_sc ≈ I_FL × 100/Z%.', 'Dyn11: delta HV, star LV with neutral, 30° shift.', 'Parallel: same ratio, vector group, sequence, similar Z%.', 'Iron loss fixed; copper loss ∝ load².'],
  quiz: [
    { q: 'A transformer has 2000 primary turns and 80 secondary turns. With 11 kV on the primary, the secondary voltage is...', o: ['44 V', '275 V', '440 V', '4400 V'], a: 2, why: '11,000 × 80/2000 = 440 V.' },
    { q: 'Why are UK distribution transformers often 11 kV / 433 V instead of 400 V?', o: ['Tradition', 'To allow for volt drop so customers still get about 400 V on load', 'To reduce fault current', '433 V is the legal limit'], a: 1, why: 'The no-load voltage is set about 8% high to cover internal and network voltage drop.' },
    { q: 'Full-load LV current of an 800 kVA, 400 V transformer?', o: ['800 A', '1155 A', '2000 A', '1386 A'], a: 1, why: '800,000/(√3 × 400) = 1155 A.' },
    { q: 'A 1600 kVA, 400 V transformer with Z = 6%. Approximate LV fault current?', o: ['2.3 kA', '13.9 kA', '38.5 kA', '96 kA'], a: 2, why: 'I_FL = 2309 A; × 100/6 = 38.5 kA.' },
    { q: 'What does "ONAN" mean?', o: ['Oil natural, air natural', 'Oil neutral, air neutral', 'Open neutral, air neutral', 'Only normal, always normal'], a: 0, why: 'Natural circulation of oil and air: no pumps or fans.' },
    { q: 'In "Dyn11", the "n" means...', o: ['no-load tap changer', 'neutral brought out on the LV star', 'nominal rating', 'natural cooling'], a: 1, why: 'The LV star point is brought out as a neutral terminal.' },
    { q: 'Which is NOT required for paralleling two transformers?', o: ['Same voltage ratio', 'Same vector group', 'Identical kVA rating', 'Same phase sequence'], a: 2, why: 'Different kVA ratings can parallel if their per-unit impedances are similar (they then share in proportion to rating).' },
    { q: 'Magnetising inrush current can briefly reach about...', o: ['1 to 2 × full load', '8 to 12 × full load', '100 × full load', 'zero'], a: 1, why: 'Inrush of 8 to 12 × rated is typical for a fraction of a second.' },
    { q: 'At half load, copper losses are what fraction of full-load copper loss?', o: ['1/2', '1/4', '1/8', 'the same'], a: 1, why: 'Copper loss ∝ I²: 0.5² = 0.25.' },
    { q: 'A transformer is most efficient when...', o: ['at no load', 'copper loss equals iron loss', 'at 150% load', 'iron loss is zero'], a: 1, why: 'Maximum efficiency occurs where the variable loss equals the fixed loss.' },
    { q: 'Off-load tap changers are used to...', o: ['change frequency', 'adjust the voltage ratio in small steps while de-energised', 'limit fault current', 'parallel transformers'], a: 1, why: 'Typical steps are ±2.5% and ±5%.' },
    { q: 'Lower transformer impedance gives...', o: ['lower fault current', 'higher fault current and less voltage drop', 'higher losses only', 'lower efficiency'], a: 1, why: 'Lower Z: better regulation, but bigger fault currents.' }
  ],
  cards: [['Transformer ratio', 'V₁/V₂ = N₁/N₂ = I₂/I₁'], ['Fault current from Z%', 'I_sc ≈ I_FL × 100 ÷ Z%'], ['Typical distribution transformer Z%', '4 to 6%'], ['UK distribution transformer voltage', '11 kV / 433 V open circuit'], ['Conditions for paralleling', 'Same ratio, vector group, phase sequence; similar per-unit impedance.'], ['ONAN / ONAF', 'Oil natural air natural / oil natural air forced (fans).'], ['Magnetising inrush', '8 to 12 × rated current for a fraction of a second at switch-on.'], ['Maximum efficiency condition', 'Copper loss = iron loss.']],
  gens: ['turns', 'txfault', 'txeff']
});

SPARK.addTopic({
  id: 'm2t2', mod: 'm2', title: 'Induction motors and starters', mins: 13,
  intro: 'The workhorse of industry: speed, slip, starting current and how to tame it.',
  sections: [
    { t: 'How it runs', b: [
      'Three-phase current in the stator windings makes a magnetic field that **rotates** at synchronous speed. It induces currents in the rotor bars, and those currents make the rotor follow the field. No brushes, no connection to the rotor.',
      { f: 'n_s = 120 × f ÷ p', where: [['n_s', 'synchronous speed (rpm)'], ['f', 'supply frequency (50 Hz)'], ['p', 'number of poles (always even)']] },
      { tbl: { head: ['Poles', 'Synchronous speed at 50 Hz'], rows: [['2', '3000 rpm'], ['4', '1500 rpm'], ['6', '1000 rpm'], ['8', '750 rpm']] } },
      'The rotor always turns a little slower than the field. That difference is **slip**, and it is what induces the rotor current.',
      { f: 's = (n_s − n) ÷ n_s', note: 'Typically 1 to 5% at full load. A 4-pole motor might run at about 1460 rpm.' },
      { ex: { q: 'A 4-pole motor runs at 1455 rpm on 50 Hz. What is the slip?', s: ['n_s = 120 × 50 ÷ 4 = 1500 rpm', 's = (1500 − 1455) ÷ 1500 = 0.03'], a: '3%' } }
    ] },
    { t: 'Starting current', b: [
      'At standstill the slip is 100%, so the rotor looks almost like a short circuit. A motor started **direct-on-line (DOL)** typically draws **6 to 8 times** its full-load current for a few seconds.',
      { job: ['That surge causes a voltage dip for everything else on the supply (lights flicker). DNOs limit how big a motor you can start DOL on their network.', 'Cables and breakers must not trip on the start: Type C or D breakers, or motor-rated fuses, are used for this reason.'] },
      { tbl: { head: ['Starting method', 'Starting current', 'Notes'], rows: [['Direct-on-line', '6 to 8 × FLC', 'Simplest and cheapest; small motors'], ['Star-delta', 'About 1/3 of DOL', 'Torque also drops to 1/3; a current spike at changeover'], ['Soft starter', 'Adjustable, often 2 to 4 × FLC', 'Thyristors ramp the voltage; smooth start'], ['Variable speed drive (VSD/inverter)', 'Around 1 to 1.5 × FLC', 'Full speed control and energy saving; creates harmonics']] } },
      { diff: 'A VSD is a big power electronics box: rectifier, DC link, IGBT inverter. Your electronics background is a real advantage here, especially on harmonics and EMC.' }
    ] },
    { t: 'Nameplates, efficiency and protection', b: [
      { ul: ['**Nameplate kW is shaft output.** To find current you need voltage, efficiency and power factor (or read the FLC from the plate).', '**Efficiency classes:** IE1 to IE4. IE3 is the legal minimum for most new motors from 0.75 to 1000 kW in the UK and EU, and IE4 for most 2-, 4- and 6-pole motors from 75 to 200 kW.', '**Overload protection** (a thermal relay or electronic protection) protects the motor from sustained overcurrent. Short-circuit protection (fuses or breaker) protects the cable and switchgear. They are two separate jobs.'] },
      { ex: { t: 'Starting current', q: 'A 30 kW motor has FLC 55 A. Estimate its DOL starting current at 7 × FLC.', s: ['Starting current = 7 × 55 = 385 A'], a: 'About 385 A for a few seconds' } },
      { warn: ['Sizing a motor circuit\u2019s breaker on full-load current alone and ignoring starting current.', 'Assuming VSDs are "free": they inject harmonic currents, need EMC care, and may need filters.'] }
    ] }
  ],
  recap: ['Rotating stator field drags the rotor round; no brushes.', 'n_s = 120f/p: 3000/1500/1000/750 rpm for 2/4/6/8 poles.', 'Slip 1 to 5% at full load.', 'DOL start: 6 to 8 × FLC.', 'Star-delta ≈ 1/3; soft start 2 to 4×; VSD ≈ 1 to 1.5×.', 'Nameplate kW = shaft output; IE3 minimum for most new motors.'],
  quiz: [
    { q: 'Synchronous speed of a 6-pole motor at 50 Hz?', o: ['750 rpm', '1000 rpm', '1500 rpm', '3000 rpm'], a: 1, why: '120 × 50 ÷ 6 = 1000 rpm.' },
    { q: 'A 2-pole motor runs at 2940 rpm. Slip?', o: ['1%', '2%', '6%', '60%'], a: 1, why: '(3000 − 2940)/3000 = 0.02.' },
    { q: 'Typical DOL starting current is...', o: ['1 to 2 × FLC', '6 to 8 × FLC', '20 × FLC', 'equal to FLC'], a: 1, why: 'At standstill the motor draws 6 to 8 × its full-load current.' },
    { q: 'Which starting method gives speed control as well?', o: ['DOL', 'Star-delta', 'Soft starter', 'Variable speed drive'], a: 3, why: 'A VSD changes frequency, and so speed.' },
    { q: 'Why does an induction motor need slip?', o: ['To cool the rotor', 'Without relative motion, no current is induced in the rotor, so no torque', 'To reduce noise', 'It doesn\u2019t'], a: 1, why: 'At synchronous speed the rotor sees no changing flux.' },
    { q: 'A motor nameplate says 15 kW. This is...', o: ['the electrical input', 'the shaft output', 'the starting power', 'the kVA'], a: 1, why: 'Motor ratings are mechanical output power.' },
    { q: 'Star-delta starting reduces starting torque to about...', o: ['1/3', '1/2', '2/3', 'it increases it'], a: 0, why: 'Torque ∝ V²; each winding gets 1/√3 of the voltage, so 1/3 torque.' },
    { q: 'IE3 refers to...', o: ['an insulation class', 'a motor efficiency class', 'an IP rating', 'a cable type'], a: 1, why: 'IE classes are motor efficiency levels (IE1 lowest to IE4/IE5).' },
    { q: 'Which device protects a motor against sustained overload?', o: ['A fuse alone', 'An overload relay', 'An RCD', 'A surge arrester'], a: 1, why: 'Overload relays are set near FLC with a time delay; fuses/breakers handle short circuits.' },
    { q: 'A main downside of variable speed drives is...', o: ['they cannot start motors', 'they produce harmonic currents', 'they waste lots of energy', 'they only work on DC motors'], a: 1, why: 'The rectifier front end draws non-sinusoidal current.' }
  ],
  cards: [['Synchronous speed', 'n_s = 120f ÷ p'], ['Speeds at 50 Hz', '2-pole 3000, 4-pole 1500, 6-pole 1000, 8-pole 750 rpm'], ['Slip formula', 's = (n_s − n) ÷ n_s; typically 1 to 5%'], ['DOL starting current', '6 to 8 × FLC'], ['Starting methods', 'DOL, star-delta, soft starter, VSD'], ['Motor nameplate kW', 'Shaft output, not electrical input'], ['IE3', 'Minimum efficiency class for most new motors 0.75 to 1000 kW (UK/EU).']],
  gens: ['syncspeed', 'slip', 'motorstart']
});

SPARK.addTopic({
  id: 'm2t3', mod: 'm2', title: 'Generators', mins: 11,
  intro: 'How synchronous generators make power, and what standby generators and inverters mean for design.',
  sections: [
    { t: 'Synchronous generators', b: [
      'Almost all large AC generation (gas, nuclear, hydro, and big diesel sets) uses **synchronous generators**: a DC-excited rotor spun by a turbine or engine induces three-phase voltage in the stator.',
      { f: 'f = p × n ÷ 120', note: 'A 2-pole turbine generator turns at 3000 rpm; a 4-pole diesel set at 1500 rpm, both giving 50 Hz.' },
      { ul: ['**Governor (fuel/steam)** controls **real power (MW)** and, across the grid, **frequency**.', '**Exciter (rotor field current)** controls **voltage** and **reactive power (Mvar)**.'] },
      { an: 'Frequency is the grid\u2019s heartbeat. If load suddenly rises, generators slow slightly and frequency drops, until governors add more fuel. That is why frequency tells operators if supply and demand are balanced.' }
    ] },
    { t: 'Standby generators in buildings', b: [
      'Hospitals, data centres and many commercial buildings have diesel standby generators that start on mains failure.',
      { ul: ['**ATS (automatic transfer switch)** swaps the load from mains to generator, usually within 10 to 15 seconds.', 'A **UPS** (battery inverter) covers the gap for critical loads.', 'Generators have much **higher impedance** than the grid, so fault currents on generator supply are much lower. Protection that trips fine on mains may be too slow on the generator. Designers must check both.', '**Synchronising** a generator to another source needs matching voltage, frequency, phase sequence and phase angle.'] },
      { job: 'Standby generator sizing must account for motor starting (inrush), non-linear loads like UPS units and drives, and the step loads it can pick up at once.' }
    ] },
    { t: 'Fault current and inertia: rotating vs inverter', b: [
      { ul: ['A synchronous machine gives a big fault current at first (set by its **subtransient reactance X″d**, often 0.1 to 0.2 pu, so roughly 5 to 10 × rated), which decays over a second or so.', '**Inverter-based** sources (solar, batteries, most modern wind) are electronically limited to about **1.1 to 1.5 × rated** current. Protection designed around big fault currents may not see faults clearly.', 'Spinning machines have **inertia**: they resist frequency change. As the grid moves to inverters, inertia falls and frequency can change faster (higher RoCoF, rate of change of frequency).'] },
      { diff: 'Grid-forming inverters, battery storage controls and fault ride-through are hot areas where electronics and power engineering overlap. Worth mentioning in interviews.' },
      { check: { q: 'Which controls a generator\u2019s reactive power output?', o: ['The governor', 'The excitation (field current)', 'The cooling fan', 'The frequency'], a: 1, why: 'More excitation raises internal voltage, exporting more vars.' } }
    ] }
  ],
  recap: ['f = pn/120: 2-pole at 3000 rpm, 4-pole at 1500 rpm for 50 Hz.', 'Governor → MW and frequency; exciter → voltage and Mvar.', 'Standby gensets: ATS, UPS bridges the gap, lower fault current.', 'X″d gives an initial fault current of roughly 5 to 10 × rated.', 'Inverters limit fault current to about 1.1 to 1.5 × and add no natural inertia.'],
  quiz: [
    { q: 'A 4-pole generator must turn at what speed for 50 Hz?', o: ['750 rpm', '1500 rpm', '3000 rpm', '3600 rpm'], a: 1, why: 'n = 120 × 50 ÷ 4 = 1500 rpm.' },
    { q: 'Grid frequency falling means...', o: ['generation exceeds demand', 'demand exceeds generation', 'voltage is too high', 'nothing'], a: 1, why: 'More load than input slows the machines.' },
    { s: 'Synchronous generators', q: 'Generator excitation mainly controls...', o: ['frequency', 'voltage and reactive power', 'speed', 'real power'], a: 1, why: 'Field current sets internal EMF and so voltage and var output.' },
    { q: 'Compared with the grid, a standby generator gives...', o: ['higher fault current', 'lower fault current', 'the same fault current', 'no fault current'], a: 1, why: 'Its impedance is much higher, so protection must be checked on generator supply too.' },
    { q: 'Inverter-based generation typically limits fault current to about...', o: ['1.1 to 1.5 × rated', '5 to 10 × rated', '20 × rated', 'zero'], a: 0, why: 'The power electronics would be damaged by more.' },
    { q: 'Which is NOT a synchronising condition?', o: ['Equal voltage', 'Equal frequency', 'Same phase sequence', 'Same kVA rating'], a: 3, why: 'Ratings can differ; voltage, frequency, sequence and phase angle must match.' },
    { q: 'RoCoF stands for...', o: ['Rate of change of frequency', 'Rotor current of field', 'Ratio of conductor flux', 'Reactive output control factor'], a: 0, why: 'Low inertia systems see faster frequency changes.' },
    { q: 'An ATS is used to...', o: ['start motors', 'transfer load between mains and generator', 'measure power', 'correct power factor'], a: 1, why: 'Automatic transfer switch.' },
    { q: 'X″d of a typical generator is about...', o: ['0.001 pu', '0.1 to 0.2 pu', '1 to 2 pu', '10 pu'], a: 1, why: 'Subtransient reactance is low, giving a large initial fault current.' }
  ],
  cards: [['Generator frequency', 'f = p × n ÷ 120'], ['Governor controls...', 'Real power (MW) and, collectively, frequency.'], ['Exciter controls...', 'Voltage and reactive power.'], ['Inverter fault current', 'About 1.1 to 1.5 × rated.'], ['Synchronising conditions', 'Voltage, frequency, phase sequence, phase angle.'], ['Why check protection on generator supply?', 'Higher impedance → lower fault current → slower or no tripping.']],
  gens: ['genspeed']
});
