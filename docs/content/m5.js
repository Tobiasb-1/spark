/* Module 5: Faults */
SPARK.addModule({ id: 'm5', n: 5, title: 'Faults', blurb: 'What happens in a short circuit, how big the current gets, and the symmetrical components that explain unbalanced faults.' });

SPARK.addTopic({
  id: 'm5t1', mod: 'm5', title: 'Fault types and short-circuit current', mins: 15,
  intro: 'Three-phase, line-to-line and earth faults, IEC 60909, peak current and why equipment ratings depend on them.',
  sections: [
    { t: 'Types of fault', b: [
      { tbl: { head: ['Fault', 'How often (overhead lines, roughly)', 'Notes'], rows: [
        ['Single line to earth', '70 to 80%', 'Most common: lightning, trees, insulator flashover'],
        ['Line to line', '10 to 15%', ''],
        ['Two lines to earth', '5 to 10%', ''],
        ['Three-phase', 'about 5%', 'Rarest, but usually gives the highest current, so it sets equipment ratings']] } },
      { ul: ['**Maximum** fault current (three-phase, strongest source) sizes switchgear breaking and making capacity and cable withstand.', '**Minimum** fault current (weakest source, end of the circuit, often an earth fault) checks that protection still trips fast enough.'] },
      { an: 'Design for both ends: a dam must survive the biggest flood (maximum fault) but the overflow gate must still open in a small one (minimum fault).' }
    ] },
    { t: 'Calculating three-phase fault current', b: [
      { f: 'I″k = c × U_n ÷ (√3 × Z_k)', where: [['I″k', 'initial symmetrical short-circuit current (A)'], ['c', 'voltage factor from IEC 60909'], ['U_n', 'nominal line voltage (V)'], ['Z_k', 'total impedance from source to fault, per phase (Ω)']] },
      { ul: ['IEC 60909 voltage factor for **maximum** currents: **c = 1.10** above 1 kV; at LV, 1.05 or 1.10 depending on the voltage tolerance (1.10 where +10% is allowed, as in the UK).', 'For **minimum** currents: c = 1.00 above 1 kV and 0.95 (or 0.90) at LV.', 'Impedances add in series: source + transformer + cables. Using complex values is accurate; adding magnitudes is a quick, slightly conservative estimate.'] },
      { ex: { t: 'Fault at the end of a sub-main', q: 'At a 400 V switchboard the source impedance (grid + transformer) is 0.0085 Ω per phase. A sub-main adds 0.012 Ω. Find the three-phase fault current at the end of the sub-main, c = 1.1.', s: ['Z_k = 0.0085 + 0.012 = 0.0205 Ω (magnitudes, as an estimate)', 'I″k = 1.1 × 400 ÷ (1.732 × 0.0205)', '= 440 ÷ 0.0355 = 12,400 A'], a: 'About 12.4 kA' } },
      { job: 'Each distribution board on the SLD gets a fault level. Every device on that board needs a breaking capacity at least that high, or must be "back-up protected" by an upstream device (cascading), as the manufacturer\u2019s tables allow.' }
    ] },
    { t: 'Peak current and DC offset', b: [
      'A fault that starts at the wrong point on the voltage wave gives a current with a **DC offset**: the first peak can be far bigger than √2 × I″k. It decays with the circuit\u2019s X/R time constant.',
      { f: 'i_p = κ × √2 × I″k      κ ≈ 1.02 + 0.98 × e^(−3R/X)', where: [['i_p', 'peak short-circuit current'], ['κ', 'peak factor, from 1.0 (pure R) up to 2.0 (pure X)']] },
      { ex: { q: 'I″k = 25 kA at a point where X/R = 8. Find the peak current.', s: ['R/X = 0.125, so e^(−0.375) = 0.687', 'κ = 1.02 + 0.98 × 0.687 = 1.69', 'i_p = 1.69 × 1.414 × 25 = 59.8 kA'], a: 'About 60 kA peak' } },
      { ul: ['**Breaking capacity** (kA RMS) must cover I″k.', '**Making capacity** (kA peak) must cover i_p: a breaker closing onto a fault must survive the first peak.', 'Busbars and their supports must survive the **electromagnetic forces**, which go with i_p².'] },
      { diff: 'Same physics as an RL circuit step response: switch a sine onto an inductor at a voltage zero and you get the maximum offset. Here the "inductor" is the whole grid.' }
    ] },
    { t: 'Other fault types and contributions', b: [
      { f: 'Line-to-line fault ≈ 0.866 × three-phase fault  (√3 ÷ 2)' },
      { ul: ['**Earth faults on LV** are usually calculated as I = U₀ ÷ Z_s (the earth fault loop), giving the **minimum** current for protection checks.', '**Motors** feed fault current back for the first few cycles (roughly their starting current), which adds to peak and breaking duty near big motor loads.', '**Generators** give a high first current that decays (X″d → X′d → Xd). **Inverters** give only about 1.1 to 1.5 × rated.'] },
      { check: { q: 'Which fault is usually used to set switchgear breaking capacity?', o: ['Single line to earth', 'Line to line', 'Three-phase', 'Open circuit'], a: 2, why: 'It normally gives the highest current (except very close to some solidly earthed transformers, where earth faults can exceed it).' } }
    ] }
  ],
  recap: ['Earth faults are most common; three-phase faults set ratings.', 'Design for maximum (ratings) and minimum (protection) fault current.', 'I″k = c U_n ÷ (√3 Z_k); c_max 1.1 above 1 kV (and at UK LV).', 'Peak i_p = κ √2 I″k; κ from X/R. Making capacity covers the peak; breaking capacity the RMS.', 'Line-to-line ≈ 0.866 × three-phase. Motors add; inverters limit.'],
  quiz: [
    { q: 'The most common fault on overhead lines is...', o: ['three-phase', 'line to line', 'single line to earth', 'open circuit'], a: 2, why: 'Roughly 70 to 80% of faults involve one line and earth.' },
    { q: 'IEC 60909 voltage factor c for maximum fault current above 1 kV is...', o: ['0.95', '1.00', '1.10', '1.50'], a: 2, why: 'c_max = 1.10 above 1 kV.' },
    { q: 'Z_k = 0.02 Ω at 400 V, c = 1.1. I″k = ?', o: ['11.5 kA', '12.7 kA', '20 kA', '22 kA'], a: 1, why: '440 ÷ (1.732 × 0.02) = 12.7 kA.' },
    { q: 'A breaker\u2019s making capacity relates to...', o: ['the RMS fault current', 'the peak fault current', 'normal load current', 'voltage'], a: 1, why: 'Closing onto a fault, it must withstand the first asymmetric peak.' },
    { q: 'For a purely resistive circuit, the peak factor κ is about...', o: ['1.0', '1.41', '1.8', '2.0'], a: 0, why: 'No inductance means no DC offset, so κ → 1.0 (actually 1.02 by the formula).' },
    { q: 'A line-to-line fault current is roughly what fraction of the three-phase fault current?', o: ['0.5', '0.577', '0.866', '1.732'], a: 2, why: '√3/2 ≈ 0.866.' },
    { q: 'Why calculate minimum fault current?', o: ['To size busbars', 'To check protection will still operate fast enough', 'To find cable cost', 'It is not needed'], a: 1, why: 'Low fault current can make devices too slow.' },
    { q: 'Higher X/R ratio at the fault location gives...', o: ['lower peak current', 'higher peak current for the same RMS', 'no change', 'lower RMS current'], a: 1, why: 'More inductance means a slower-decaying DC offset and a bigger κ.' },
    { q: 'Large induction motors near a fault...', o: ['reduce fault current', 'contribute fault current for a few cycles', 'have no effect', 'trip the fault'], a: 1, why: 'Their stored magnetic energy drives current back into the fault briefly.' },
    { q: 'Cascading (back-up protection) allows...', o: ['any device anywhere', 'a downstream device with lower breaking capacity, if the manufacturer confirms the upstream device protects it', 'skipping fault calculations', 'using fuses only'], a: 1, why: 'Manufacturers test combinations and publish cascading tables.' }
  ],
  cards: [['IEC 60909 initial fault current', 'I″k = c U_n ÷ (√3 Z_k)'], ['c factor (max) above 1 kV', '1.10'], ['Peak current', 'i_p = κ √2 I″k; κ = 1.02 + 0.98 e^(−3R/X)'], ['Breaking vs making capacity', 'Breaking: RMS current interrupted. Making: peak current when closing onto a fault.'], ['Line-to-line vs three-phase fault', 'L-L ≈ 0.866 × three-phase'], ['Most common fault', 'Single line to earth (70 to 80% on overhead lines)'], ['Max vs min fault current use', 'Max sizes equipment; min proves protection operates.']],
  gens: ['ik3', 'kappa', 'llfault']
});

SPARK.addTopic({
  id: 'm5t2', mod: 'm5', title: 'Symmetrical components', mins: 14,
  intro: 'The tool that turns messy unbalanced faults into three balanced problems.',
  sections: [
    { t: 'The idea', b: [
      'Unbalanced three-phase quantities are hard to calculate. Fortescue showed that **any** set of three unbalanced phasors can be split into three balanced sets:',
      { ul: ['**Positive sequence (1):** normal rotation, A-B-C, 120° apart. This is what a healthy system has.', '**Negative sequence (2):** reversed rotation, A-C-B.', '**Zero sequence (0):** three equal phasors, all in phase.'] },
      { an: 'Like splitting a messy chord into three pure notes. Each note is easy to handle on its own, then you add them back together.' },
      { f: 'a = 1 ∠ 120°      a² = 1 ∠ 240°      1 + a + a² = 0', note: 'The "a" operator rotates a phasor by 120°.' }
    ] },
    { t: 'What each sequence means physically', b: [
      { ul: ['**Negative sequence current** in a motor makes a field rotating backwards. It heats the rotor fast, which is why motors and generators have negative-sequence (46) protection against unbalance or a lost phase.', '**Zero sequence current** flows only if there is a return path through **neutral or earth**. It adds up in the neutral (3 × I₀).', 'A **delta winding** gives zero-sequence current a loop to circulate in, but none can pass through to the lines. So a Dyn transformer blocks LV earth-fault current from appearing on the HV side as zero sequence.'] },
      { job: 'Earth fault relays measure residual current (I_A + I_B + I_C = 3I₀). With no earth fault it is zero.' }
    ] },
    { t: 'Single line-to-earth fault', b: [
      'For a fault from phase A to earth, the three sequence networks connect **in series**:',
      { f: 'I_f = 3 × E ÷ (Z₁ + Z₂ + Z₀)', where: [['E', 'pre-fault phase voltage (1.0 pu)'], ['Z₁, Z₂, Z₀', 'positive, negative and zero sequence impedance to the fault']] },
      { tbl: { head: ['Fault', 'Sequence networks', 'Fault current'], rows: [['Three-phase', 'Positive only', 'E ÷ Z₁'], ['Line to line', 'Positive and negative in parallel (opposed)', '√3 E ÷ (Z₁ + Z₂)'], ['Line to earth', 'All three in series', '3E ÷ (Z₁ + Z₂ + Z₀)']] } },
      { ex: { t: 'Earth fault vs three-phase fault', q: 'At a point, Z₁ = Z₂ = 0.1 pu and Z₀ = 0.05 pu (close to a solidly earthed Dyn transformer). Compare the earth fault and three-phase fault currents.', s: ['Three-phase: 1 ÷ 0.1 = 10 pu', 'Earth fault: 3 ÷ (0.1 + 0.1 + 0.05) = 3 ÷ 0.25 = 12 pu'], a: 'The earth fault (12 pu) is bigger than the three-phase fault (10 pu) here, because Z₀ < Z₁' } },
      { warn: ['Assuming the three-phase fault is always the biggest. Near solidly earthed star windings, Z₀ can be small and the earth fault larger.', 'Forgetting that earthing impedance (like a neutral earthing resistor) appears as 3 × R_N in the zero-sequence network.'] }
    ] }
  ],
  recap: ['Any unbalanced set = positive + negative + zero sequence.', 'a = 1∠120°; 1 + a + a² = 0.', 'Negative sequence heats rotating machines (46 protection).', 'Zero sequence needs an earth/neutral path; delta traps it.', 'L-E fault: I_f = 3E/(Z₁+Z₂+Z₀); L-L: √3E/(Z₁+Z₂); 3-phase: E/Z₁.', 'A neutral earthing resistor appears as 3R_N in Z₀.'],
  quiz: [
    { q: 'Which sequence exists in a perfectly balanced healthy system?', o: ['Positive only', 'Negative only', 'Zero only', 'All three equally'], a: 0, why: 'Balanced normal operation is pure positive sequence.' },
    { q: 'Zero-sequence currents are...', o: ['120° apart', 'equal and in phase', 'reversed rotation', 'always zero'], a: 1, why: 'Three equal phasors with no phase shift.' },
    { q: 'What does 1 + a + a² equal?', o: ['1', '0', '3', 'a'], a: 1, why: 'Three unit phasors 120° apart sum to zero.' },
    { q: 'Negative-sequence current in a motor causes...', o: ['higher efficiency', 'rotor heating', 'faster speed', 'lower losses'], a: 1, why: 'A backward-rotating field induces double-frequency rotor currents.' },
    { q: 'For a single line-to-earth fault, the sequence networks are connected...', o: ['in parallel', 'in series', 'only positive is used', 'not at all'], a: 1, why: 'I₁ = I₂ = I₀ = E/(Z₁+Z₂+Z₀); I_f = 3I₀.' },
    { q: 'Z₁ = Z₂ = 0.2 pu, Z₀ = 0.2 pu. Earth fault current?', o: ['1.67 pu', '5 pu', '15 pu', '3 pu'], a: 1, why: '3 ÷ 0.6 = 5 pu.' },
    { q: 'Why does a delta winding block zero-sequence current from passing between voltage levels?', o: ['It has no neutral connection to the lines; zero-sequence circulates inside the delta', 'It is made of aluminium', 'It has high resistance', 'It does not; it amplifies it'], a: 0, why: 'In-phase currents can circulate round the delta but cannot flow out to the lines.' },
    { q: 'A neutral earthing resistor R_N appears in the zero-sequence network as...', o: ['R_N', '3R_N', 'R_N/3', '√3 R_N'], a: 1, why: 'All three sequence currents I₀ flow through it: 3I₀ × R_N = I₀ × 3R_N.' },
    { q: 'Residual current (I_A + I_B + I_C) equals...', o: ['I₁', '3 × I₀', 'I₂', 'zero always'], a: 1, why: 'Positive and negative sequence components cancel in the sum.' }
  ],
  cards: [['The three sequences', 'Positive (ABC), negative (ACB), zero (in phase).'], ['The a operator', '1∠120°; 1 + a + a² = 0'], ['L-E fault current (pu)', '3E ÷ (Z₁ + Z₂ + Z₀)'], ['L-L fault current', '√3 E ÷ (Z₁ + Z₂)'], ['Zero-sequence path', 'Needs neutral/earth; trapped in delta windings.'], ['Negative sequence effect', 'Heats rotors of motors and generators (ANSI 46).'], ['NER in zero-sequence network', '3 × R_N']],
  gens: ['slg']
});
