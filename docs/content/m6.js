/* Module 6: Protection */
SPARK.addModule({ id: 'm6', n: 6, title: 'Protection', blurb: 'CTs, relays, overcurrent grading, and differential and distance protection.' });

SPARK.addTopic({
  id: 'm6t1', mod: 'm6', title: 'Protection basics, CTs and VTs', mins: 13,
  intro: 'What protection must do, how it sees the system, and the relay numbers engineers use.',
  sections: [
    { t: 'What protection must do', b: [
      { ul: ['**Selectivity (discrimination):** trip only the faulty part, nothing more.', '**Speed:** clear faults fast to limit damage, danger and voltage dips.', '**Sensitivity:** detect the smallest fault it should, including high-resistance earth faults.', '**Reliability:** trip when it should (dependability) and never when it shouldn\u2019t (security), including on inrush or healthy load.'] },
      { an: 'A good security guard stops intruders (dependable), lets the staff through (secure), reacts quickly (fast), notices the quiet ones (sensitive), and only closes the one door that matters (selective).' },
      'The system is divided into **overlapping zones**, each round a piece of plant (generator, transformer, busbar, line), so that every fault is inside at least one zone. Zones overlap at circuit breakers so there are no blind spots.'
    ] },
    { t: 'Current transformers (CTs)', b: [
      'Relays cannot handle thousands of amps, so a CT scales the primary current down to a standard **1 A or 5 A** secondary.',
      { f: 'I_secondary = I_primary × (rated secondary ÷ rated primary)', note: 'A 400/1 CT carrying 300 A gives 0.75 A.' },
      { ul: ['**Protection class**, e.g. **5P20**: within 5% composite error up to 20 × rated current, so it still measures properly during a fault.', '**Metering class**, e.g. **0.5**: very accurate at normal load, but designed to saturate in a fault to protect the meter.', 'Saturation: if the core saturates in a big fault, the secondary current collapses and relays may see too little. CT sizing (knee-point voltage, burden) prevents this.'] },
      { warn: '**Never open-circuit a CT secondary while the primary is carrying current.** With nowhere for the current to go, the CT drives a very high voltage that can kill and destroy the CT. Short the secondary first.' },
      { diff: 'A CT is a current source, not a voltage source. Open-circuiting a current source is the dangerous case, the opposite of what you are used to with voltage sources.' }
    ] },
    { t: 'VTs and relay numbers', b: [
      'A **voltage transformer (VT)** scales high voltage to a standard secondary, usually **110 V** line-to-line in the UK (63.5 V line-to-neutral). Needed for directional, distance, voltage and frequency protection and for metering.',
      { tbl: { head: ['ANSI number', 'Function'], rows: [['50 / 51', 'Instantaneous / time-delayed overcurrent'], ['50N / 51N', 'Earth fault (instantaneous / time-delayed)'], ['67', 'Directional overcurrent'], ['87', 'Differential (87T transformer, 87B busbar, 87L line)'], ['21', 'Distance'], ['27 / 59', 'Undervoltage / overvoltage'], ['81', 'Frequency'], ['46', 'Negative sequence (unbalance)'], ['49', 'Thermal overload'], ['64 (87N)', 'Restricted earth fault'], ['52', 'AC circuit breaker'], ['86', 'Lockout relay']] } },
      { check: { q: 'What does ANSI 87 mean?', o: ['Distance', 'Differential', 'Overcurrent', 'Undervoltage'], a: 1, why: '87 = differential; 21 = distance; 50/51 = overcurrent; 27 = undervoltage.' } }
    ] }
  ],
  recap: ['Selectivity, speed, sensitivity, reliability (dependable + secure).', 'Overlapping zones around CBs leave no blind spots.', 'CTs: 1 A or 5 A secondary; 5P20 = 5% error to 20×; never open-circuit a live CT.', 'VTs: 110 V secondary (UK).', 'ANSI: 50/51 OC, 50N/51N EF, 67 directional, 87 differential, 21 distance, 27/59 V, 81 f, 46 neg seq, 49 thermal.'],
  quiz: [
    { q: 'A 600/5 CT carries 450 A primary. Secondary current?', o: ['0.75 A', '3.75 A', '5 A', '90 A'], a: 1, why: '450 × 5/600 = 3.75 A.' },
    { q: '"5P20" on a CT means...', o: ['5 A, 20 VA', '5% composite error up to 20 × rated current', '5 poles, 20 turns', 'Class 5 at 20 °C'], a: 1, why: 'Protection class P, 5% error limit, accuracy limit factor 20.' },
    { q: 'Why must a CT secondary never be open-circuited with the primary loaded?', o: ['It wastes energy', 'It generates a dangerously high voltage', 'It reverses polarity', 'Nothing happens'], a: 1, why: 'The CT tries to force its current through an infinite impedance.' },
    { q: 'Protection "security" means...', o: ['tripping for every fault', 'not tripping when it shouldn\u2019t', 'password protection', 'fast tripping'], a: 1, why: 'Dependability = trips when needed; security = doesn\u2019t maltrip.' },
    { q: 'Why do protection zones overlap at circuit breakers?', o: ['To save money', 'So there are no blind spots', 'To slow tripping', 'They do not overlap'], a: 1, why: 'A fault between CT and breaker must still be seen.' },
    { q: 'ANSI 51 is...', o: ['instantaneous overcurrent', 'time-delayed (inverse) overcurrent', 'differential', 'frequency'], a: 1, why: '50 is instantaneous; 51 is time-overcurrent.' },
    { q: 'Standard UK VT secondary voltage (line to line) is...', o: ['63.5 V', '110 V', '230 V', '400 V'], a: 1, why: '110 V L-L, 63.5 V L-N.' },
    { q: 'Metering-class CTs are designed to...', o: ['stay accurate in faults', 'saturate in faults to protect the meter', 'carry 100 A secondary', 'replace VTs'], a: 1, why: 'Accuracy is at normal load; saturation protects the instrument.' },
    { q: 'ANSI 21 refers to...', o: ['distance protection', 'differential', 'earth fault', 'circuit breaker'], a: 0, why: '21 = distance (impedance) relay.' }
  ],
  cards: [['Four properties of protection', 'Selectivity, speed, sensitivity, reliability'], ['CT standard secondaries', '1 A or 5 A'], ['5P20', '5% composite error up to 20 × rated current'], ['CT safety rule', 'Never open-circuit a loaded CT secondary.'], ['UK VT secondary', '110 V L-L (63.5 V L-N)'], ['ANSI 50/51, 87, 21', 'Overcurrent (inst./time), differential, distance'], ['ANSI 27/59, 81, 46, 49', 'Under/overvoltage, frequency, negative sequence, thermal']],
  gens: ['ctsec']
});

SPARK.addTopic({
  id: 'm6t2', mod: 'm6', title: 'Overcurrent relays and discrimination', mins: 15,
  intro: 'IDMT curves, time multiplier settings and grading so that only the nearest device trips.',
  sections: [
    { t: 'IDMT relays', b: [
      '**IDMT** (inverse definite minimum time) relays trip faster for bigger currents. The standard IEC 60255 curves:',
      { f: 't = TMS × k ÷ ((I ÷ I_s)^α − 1)', where: [['t', 'operating time (s)'], ['TMS', 'time multiplier setting (slides the curve up or down)'], ['I_s', 'current setting (pickup)'], ['I ÷ I_s', 'multiple of setting, often written M or PSM']] },
      { tbl: { head: ['Curve', 'k', 'α', 'Good for'], rows: [['Standard inverse (SI)', '0.14', '0.02', 'General use; fault level changes a lot'], ['Very inverse (VI)', '13.5', '1', 'Where fault current drops a lot along the feeder'], ['Extremely inverse (EI)', '80', '2', 'Grading with fuses; riding through inrush and cold-load pickup'], ['Long-time inverse (LTI)', '120', '1', 'Overload-type protection']] } },
      { ex: { t: 'Standard inverse', q: 'An SI relay has I_s = 400 A and TMS = 0.2. A fault of 4000 A flows. Operating time?', s: ['M = 4000 ÷ 400 = 10', '10^0.02 = 1.0471', 't = 0.2 × 0.14 ÷ (1.0471 − 1) = 0.028 ÷ 0.0471', 't = 0.594 s'], a: 'About 0.59 s (at M = 10 an SI curve gives 2.97 s × TMS)' } }
    ] },
    { t: 'Grading (discrimination)', b: [
      'Relays in series must be **graded**: the one nearest the fault trips first, and each upstream relay waits a **grading margin** longer, so it only trips if the downstream one fails.',
      { ul: ['Grading margin covers the downstream breaker\u2019s opening time, relay overshoot and errors: typically **0.3 to 0.4 s** (lower, around 0.25 s, with modern numerical relays and fast breakers).', 'Check grading at the **maximum** fault current seen by both relays, because that is where curves get closest.', 'Upstream relay current settings are higher than downstream ones, and also above the maximum load current.'] },
      { ex: { t: 'Setting the upstream TMS', q: 'At the maximum fault level (5000 A), the downstream relay trips in 0.3 s. The upstream SI relay has I_s = 600 A. Using a 0.4 s margin, what TMS does it need?', s: ['Required upstream time = 0.3 + 0.4 = 0.7 s', 'M = 5000 ÷ 600 = 8.33; 8.33^0.02 = 1.0433', 'Time at TMS 1 = 0.14 ÷ 0.0433 = 3.23 s', 'TMS = 0.7 ÷ 3.23 = 0.217, so set 0.225 (the next step up)'], a: 'TMS ≈ 0.22' } },
      { an: 'Like a relay race where each runner waits a fixed head start after the one in front. If the front runner stumbles, the next one goes.' }
    ] },
    { t: 'Fuses and breakers in LV systems', b: [
      { ul: ['**Fuse to fuse:** BS 88 gG fuses usually discriminate if the upstream rating is at least **1.6 ×** the downstream one (check the manufacturer\u2019s I²t data).', '**Breaker to breaker:** use the manufacturer\u2019s selectivity tables; current and time settings on MCCBs/ACBs (long time, short time, instantaneous) are adjusted to grade.', '**Instantaneous elements** (50) give fast tripping for close-in faults but must be set above the fault current at the next downstream device, or they ruin grading.'] },
      { warn: ['Grading at load currents instead of the maximum fault current.', 'Forgetting transformer inrush and motor starting when setting pickup and instantaneous elements.', 'Setting the instantaneous element below the through-fault current at the downstream board.'] },
      { check: { q: 'A downstream BS 88 fuse is 63 A. Roughly what minimum upstream fuse usually discriminates?', o: ['63 A', '80 A', '100 A', '200 A'], a: 2, why: '1.6 × 63 = 101 A, so 100 A is the usual answer (check manufacturer\u2019s data).' } }
    ] }
  ],
  recap: ['IDMT: t = TMS × k ÷ (M^α − 1).', 'SI 0.14/0.02, VI 13.5/1, EI 80/2, LTI 120/1.', 'Grading margin ≈ 0.3 to 0.4 s, checked at maximum fault level.', 'TMS = required time ÷ time at TMS 1.', 'BS 88 fuses: about 1.6:1 for discrimination.', 'Instantaneous settings must clear downstream through-fault current.'],
  quiz: [
    { q: 'For an SI curve at M = 10, the time at TMS = 1 is about...', o: ['0.3 s', '1.0 s', '2.97 s', '10 s'], a: 2, why: '0.14 ÷ (10^0.02 − 1) = 2.97 s.' },
    { q: 'Increasing TMS...', o: ['changes the pickup current', 'makes the relay slower at every current', 'makes it faster', 'changes the curve shape'], a: 1, why: 'TMS scales the time linearly.' },
    { q: 'Which curve is best for grading with fuses?', o: ['Standard inverse', 'Very inverse', 'Extremely inverse', 'Definite time'], a: 2, why: 'EI has a shape close to fuse characteristics.' },
    { q: 'A typical grading margin between relays is...', o: ['0.01 s', '0.3 to 0.4 s', '2 s', '10 s'], a: 1, why: 'Covers breaker time, overshoot and errors.' },
    { q: 'Grading should be checked at...', o: ['full load current', 'the maximum fault current both relays see', 'zero current', 'the relay pickup only'], a: 1, why: 'Curves converge at high current; that is the critical point.' },
    { q: 'VI relay: TMS 0.1, M = 5. Time?', o: ['0.34 s', '1.35 s', '3.38 s', '0.68 s'], a: 0, why: '0.1 × 13.5 ÷ (5 − 1) = 0.3375 s.' },
    { q: 'An instantaneous (50) element set too low will...', o: ['improve grading', 'trip for downstream faults, breaking discrimination', 'never trip', 'reduce fault level'], a: 1, why: 'It must be above the maximum through-fault current at the next device.' },
    { q: 'The usual BS 88 fuse discrimination ratio is about...', o: ['1.1:1', '1.6:1', '5:1', '10:1'], a: 1, why: 'A common rule of thumb, confirmed with I²t data.' },
    { q: 'Required upstream time 0.8 s; upstream relay gives 3.2 s at TMS 1. TMS?', o: ['0.25', '0.4', '2.56', '4'], a: 0, why: '0.8 ÷ 3.2 = 0.25.' }
  ],
  cards: [['IDMT formula', 't = TMS × k ÷ (M^α − 1)'], ['SI, VI, EI constants', 'SI 0.14 / 0.02; VI 13.5 / 1; EI 80 / 2'], ['Grading margin', '0.3 to 0.4 s typical (≈0.25 s numerical)'], ['Where to check grading', 'At the maximum fault current seen by both devices'], ['Fuse discrimination rule of thumb', 'Upstream ≥ 1.6 × downstream (BS 88 gG)'], ['TMS calculation', 'TMS = required time ÷ time at TMS 1']],
  gens: ['idmt', 'tms']
});

SPARK.addTopic({
  id: 'm6t3', mod: 'm6', title: 'Differential and distance protection', mins: 13,
  intro: 'Unit protection that compares in and out, and impedance protection for lines.',
  sections: [
    { t: 'Differential protection (87)', b: [
      'Measure the current going **in** and **out** of a protected zone (KCL again). Healthy, or a fault outside the zone: they match. A fault inside: they don\u2019t.',
      { an: 'Counting people into and out of a building. If the numbers don\u2019t match, someone is still inside: the fault is in this zone.' },
      { ul: ['It is **unit protection**: it only sees faults inside its zone, so it can trip instantly with no grading.', '**Biased (percentage) differential** raises the operating threshold as through-current rises, so CT errors during big external faults don\u2019t cause a false trip.', 'Used on transformers (87T), generators (87G), busbars (87B), motors and cables or lines (87L, with fibre communication between ends).'] }
    ] },
    { t: 'Transformer differential details', b: [
      { ul: ['**Ratio correction:** HV and LV currents differ by the turns ratio, so CT ratios or relay settings must match them.', '**Vector group correction:** a Dyn11 shifts phase by 30°, so the relay corrects for it (modern numerical relays do this in software).', '**Inrush blocking:** magnetising inrush flows into only one side, looking like an internal fault. Inrush is rich in **2nd harmonic**, so the relay blocks when 2nd harmonic is high (often around 15 to 20% of fundamental).', '**Restricted earth fault (REF, 64 or 87N)** protects a star winding against earth faults near the neutral, which ordinary differential may be too insensitive to see.'] },
      { diff: 'Harmonic blocking is digital signal processing: an FFT on sampled CT currents. This is where electronics and protection engineering meet.' },
      { check: { q: 'Why do transformer differential relays use 2nd-harmonic restraint?', o: ['To detect overload', 'To avoid tripping on magnetising inrush', 'To measure frequency', 'To detect lightning'], a: 1, why: 'Inrush current is high in 2nd harmonic; internal faults are not.' } }
    ] },
    { t: 'Distance protection (21)', b: [
      'On transmission and sub-transmission lines, a **distance relay** measures **Z = V ÷ I** at the relay. A fault close by gives a low impedance; a far fault a higher one. Since line impedance is proportional to length, Z tells you how far away the fault is.',
      { f: 'Z_seen = V_relay ÷ I_relay  (in secondary ohms: Z_primary × CT ratio ÷ VT ratio)' },
      { tbl: { head: ['Zone', 'Typical reach', 'Time'], rows: [['Zone 1', '80 to 85% of the protected line', 'Instantaneous'], ['Zone 2', '120% or more of the protected line (into the next one)', 'About 0.3 to 0.5 s'], ['Zone 3', 'Further still, as remote backup', 'About 1 s or more']] } },
      { ul: ['Zone 1 stops short of 100% because of CT, VT and line-data errors: it must never overreach into the next line.', '**Signalling schemes** (communication between line ends) let both ends trip instantly for faults anywhere on the line.'] },
      { ex: { q: 'A 40 km line has an impedance of 0.4 Ω/km. What is Zone 1 reach at 80%?', s: ['Line impedance = 40 × 0.4 = 16 Ω', 'Zone 1 = 0.8 × 16 = 12.8 Ω (primary)'], a: '12.8 Ω primary' } }
    ] }
  ],
  recap: ['Differential: in = out unless the fault is inside; instant, unit protection.', 'Biased differential tolerates CT errors on through-faults.', 'Transformer 87T: ratio and vector correction, 2nd-harmonic inrush blocking; REF for near-neutral earth faults.', 'Distance 21: Z = V/I; Zone 1 ≈ 80% instant, Zone 2 ≈ 120% delayed, Zone 3 backup.'],
  quiz: [
    { q: 'Differential protection trips when...', o: ['current is high', 'current into the zone ≠ current out', 'voltage is low', 'frequency changes'], a: 1, why: 'A mismatch means current is leaving inside the zone, i.e. a fault.' },
    { q: 'Unit protection like differential can trip instantly because...', o: ['it uses fuses', 'it only responds to faults inside its zone, so no grading is needed', 'it is cheaper', 'it ignores CTs'], a: 1, why: 'No need to wait for downstream devices.' },
    { q: 'Magnetising inrush is identified by its high...', o: ['DC content only', '2nd harmonic', '5th harmonic', 'frequency'], a: 1, why: '2nd-harmonic restraint/blocking is standard.' },
    { q: 'Distance relays measure...', o: ['current only', 'voltage only', 'impedance (V ÷ I)', 'power factor'], a: 2, why: 'Impedance is proportional to distance along the line.' },
    { q: 'Zone 1 of a distance relay typically reaches...', o: ['50%', '80 to 85%', '100%', '150%'], a: 1, why: 'Stops short to avoid overreaching into the next line.' },
    { q: 'A 25 km line, 0.35 Ω/km. Zone 1 at 80%?', o: ['7 Ω', '8.75 Ω', '10.5 Ω', '6 Ω'], a: 0, why: '25 × 0.35 = 8.75 Ω; × 0.8 = 7 Ω.' },
    { q: 'Restricted earth fault protection is for...', o: ['overloads', 'earth faults in a transformer winding, especially near the neutral', 'busbar faults only', 'lightning'], a: 1, why: 'Faults near the star point give little current; REF is more sensitive.' },
    { q: 'Biased differential protection...', o: ['raises its threshold as through-current rises', 'lowers its threshold with load', 'has no CTs', 'is only for motors'], a: 0, why: 'This prevents maloperation from CT mismatch in big external faults.' }
  ],
  cards: [['Differential principle', 'Current in = current out unless a fault is inside the zone.'], ['Unit vs non-unit protection', 'Unit: sees only its zone (differential). Non-unit: graded by time/reach (overcurrent, distance).'], ['Inrush blocking', '2nd harmonic restraint (~15 to 20%)'], ['REF', 'Restricted earth fault (64/87N) for earth faults in star windings near the neutral.'], ['Distance zones', 'Z1 ≈ 80% instant; Z2 ≈ 120% at 0.3 to 0.5 s; Z3 backup ~1 s'], ['Distance relay quantity', 'Impedance Z = V ÷ I']],
  gens: ['zone1', 'zseen']
});
