/* Module 4: Designing installations */
SPARK.addModule({ id: 'm4', n: 4, title: 'Designing installations', blurb: 'The day job of an electrical design engineer: loads, cables, voltage drop and protection to BS 7671.' });

SPARK.addTopic({
  id: 'm4t1', mod: 'm4', title: 'Single-line diagrams and the design process', mins: 11,
  intro: 'How a building\u2019s electrical design comes together, step by step, and the drawing that ties it together.',
  sections: [
    { t: 'The design process', b: [
      'Almost every LV design follows the same sequence. Each step feeds the next.',
      { ol: ['**Brief and loads:** list every load (lighting, small power, HVAC, lifts, EV chargers, kitchens).', '**Maximum demand:** add them up with diversity to find what the supply must provide.', '**Supply:** apply to the DNO for a connection of that size (LV, or 11 kV with your own transformer for big sites).', '**Distribution strategy:** main switchboard, sub-mains to distribution boards, final circuits. Draw the single-line diagram.', '**Size every circuit:** design current, protective device, cable size (current rating, voltage drop, earth fault loop impedance, fault withstand).', '**Fault levels and discrimination:** check every device can break the fault current at its location and that the right device trips first.', '**Schedules and specification:** distribution board schedules, cable schedules, specification for the installer.'] },
      { job: 'Design software such as Amtech (LV design), ETAP or DIgSILENT PowerFactory (network studies) and DIALux (lighting) does the arithmetic, but you must understand every number it prints. Interviews test the hand method.' }
    ] },
    { t: 'The single-line diagram (SLD)', b: [
      'An **SLD** (or schematic) shows the whole distribution system with one line standing for all three phases. It is the most important drawing in a power design.',
      { ul: ['**Sources:** DNO intake, transformers, generators, UPS.', '**Switchgear:** main switchboard (MSB), sub-main distribution boards, final distribution boards, each with its protective devices and ratings.', '**Cables:** size, type, length and route reference for each.', '**Key data:** fault levels at each board, earthing arrangement, metering.'] },
      { diff: 'It is the power world\u2019s version of a block diagram plus schematic. Where an electronics schematic shows every component, an SLD shows every protective device and cable, because those are what keep people safe.' }
    ] },
    { t: 'Boards and naming', b: [
      { tbl: { head: ['Term', 'Meaning'], rows: [
        ['MSB / LV panel', 'Main switchboard, fed from the transformer or DNO intake'],
        ['Sub-main', 'Cable from the MSB to a distribution board'],
        ['DB', 'Distribution board, feeding final circuits'],
        ['Final circuit', 'A circuit feeding current-using equipment or socket-outlets directly'],
        ['TP&N', 'Triple pole and neutral (three-phase board)'],
        ['SP&N', 'Single pole and neutral (single-phase)'],
        ['MCCB / ACB', 'Moulded case / air circuit breaker: larger breakers with adjustable settings']] } },
      { check: { q: 'On an SLD, one line represents...', o: ['one conductor', 'all phases (and neutral) of a circuit', 'only the earth', 'a data cable'], a: 1, why: 'That is why it is called single-line: it hides the three-phase detail to show the system clearly.' } }
    ] }
  ],
  recap: ['Loads → maximum demand → supply → distribution → circuit sizing → faults and discrimination → schedules.', 'The SLD shows sources, switchgear, cables, ratings and fault levels on one line per circuit.', 'Know your MSB, sub-main, DB, final circuit, MCCB and ACB.'],
  quiz: [
    { q: 'What does an SLD show?', o: ['Building layout', 'The distribution system with one line per circuit', 'Only lighting', 'Cable routes in 3D'], a: 1, why: 'A single line stands for all phases of a circuit.' },
    { q: 'A sub-main is...', o: ['a final circuit', 'a cable from the main switchboard to a distribution board', 'an earth electrode', 'a meter'], a: 1, why: 'Sub-mains feed distribution boards.' },
    { q: 'Which comes first in a design?', o: ['Cable sizing', 'Load assessment and maximum demand', 'Discrimination study', 'DB schedules'], a: 1, why: 'Everything is built on the load estimate.' },
    { q: 'An ACB is typically used...', o: ['in a domestic consumer unit', 'as an incomer or large outgoing breaker on a main switchboard', 'for lighting circuits', 'as an RCD'], a: 1, why: 'Air circuit breakers handle large currents (around 800 A to 6300 A).' },
    { q: 'TP&N means...', o: ['three-phase with neutral', 'two-pole and neutral', 'total power and neutral', 'test point and neutral'], a: 0, why: 'Triple pole and neutral.' },
    { q: 'Which check makes sure only the nearest device trips in a fault?', o: ['Voltage drop', 'Discrimination (selectivity)', 'Diversity', 'Power factor'], a: 1, why: 'Selectivity keeps the outage as small as possible.' },
    { q: 'A final circuit is...', o: ['the last circuit installed', 'a circuit connected directly to equipment or socket-outlets', 'the incoming supply', 'a sub-main'], a: 1, why: 'Defined in BS 7671 Part 2.' }
  ],
  cards: [['Design sequence', 'Loads → max demand → supply → distribution/SLD → circuit sizing → faults/discrimination → schedules'], ['SLD', 'Single-line diagram: one line per circuit, showing sources, switchgear, cables, ratings, fault levels.'], ['MCCB vs ACB', 'Moulded case breaker (up to ~1600 A) vs air circuit breaker (large incomers).'], ['Sub-main', 'Cable from the main switchboard to a distribution board.']],
  gens: []
});

SPARK.addTopic({
  id: 'm4t2', mod: 'm4', title: 'Maximum demand and diversity', mins: 10,
  intro: 'Why a building with 2 MW of connected load might only need a 1 MVA supply.',
  sections: [
    { t: 'Connected load vs maximum demand', b: [
      '**Connected load** is everything added up at full power. **Maximum demand** is the most the building will actually draw at once. Not everything runs at full power at the same time.',
      { f: 'Maximum demand = Σ (each load × its diversity or demand factor)' },
      { an: 'A kitchen has a kettle, oven, hob, microwave and dishwasher: about 15 kW connected. You almost never use them all flat out together, so you plan for much less.' },
      { ul: ['**Diversity:** allowance for loads not all running together.', '**Demand factor:** fraction of a group\u2019s connected load expected at peak.', 'Sources: the IET On-Site Guide (for small installations), CIBSE Guide K and other industry guidance, client data and, best of all, measured data from similar buildings.'] }
    ] },
    { t: 'Worked example', b: [
      { ex: { t: 'Small office', q: 'An office has: lighting 18 kW (factor 0.9), small power 60 kW (0.5), HVAC 80 kW (0.8), lifts 2 × 15 kW (0.6). Estimate maximum demand and current at 400 V three-phase, pf 0.9.', s: ['Lighting: 18 × 0.9 = 16.2 kW', 'Small power: 60 × 0.5 = 30 kW', 'HVAC: 80 × 0.8 = 64 kW', 'Lifts: 30 × 0.6 = 18 kW', 'Total = 128.2 kW', 'kVA = 128.2 ÷ 0.9 = 142 kVA', 'I = 142,000 ÷ (√3 × 400) = 206 A per phase'], a: 'About 128 kW / 142 kVA, roughly 206 A' } },
      { job: 'You would then add spare capacity (often 20 to 25%) for future growth before asking the DNO for a supply.' }
    ] },
    { t: 'Balancing the phases', b: [
      'Single-phase circuits should be spread evenly across L1, L2 and L3. Unbalance means one phase carries more current than the others (so it sets the cable and transformer size) and neutral current flows.',
      { ex: { q: 'A three-phase board has single-phase loads of 40 A on L1, 25 A on L2 and 30 A on L3. Which phase sets the design current?', s: ['The most heavily loaded phase decides it: L1 at 40 A', 'Moving a 7 A circuit from L1 to L2 gives 33 A, 32 A, 30 A: much better balanced'], a: 'L1 (40 A)' } },
      { warn: ['Adding up connected load with no diversity: hugely oversized supply, wasted money and a big DNO connection charge.', 'Too much diversity on loads that genuinely run together (e.g. data centre IT, EV chargers on a fleet depot, heat pumps on a cold morning).'] }
    ] }
  ],
  recap: ['Maximum demand = Σ load × diversity/demand factor.', 'Use On-Site Guide, CIBSE Guide K, client and measured data.', 'Convert kW to kVA with pf, then to current.', 'Add spare capacity (often 20 to 25%).', 'Balance single-phase loads across phases; the worst phase sets the size.'],
  quiz: [
    { q: 'Maximum demand is usually...', o: ['more than connected load', 'less than connected load', 'equal to connected load', 'unrelated to load'], a: 1, why: 'Diversity means not everything runs at full power together.' },
    { q: '50 kW of small power with a demand factor of 0.4 contributes...', o: ['20 kW', '50 kW', '125 kW', '0.4 kW'], a: 0, why: '50 × 0.4 = 20 kW.' },
    { q: 'Why should single-phase loads be balanced across phases?', o: ['To reduce frequency', 'The worst-loaded phase sets the size, and unbalance causes neutral current', 'It is cheaper to buy', 'It increases voltage'], a: 1, why: 'Balance keeps cable and transformer use efficient.' },
    { q: 'Which load usually deserves little or no diversity?', o: ['Socket-outlets in an office', 'Data centre IT load', 'Lighting in a hotel corridor', 'Kitchen appliances in a flat'], a: 1, why: 'IT loads run continuously near their design load.' },
    { q: 'A design max demand of 300 kVA at 400 V gives a current of about...', o: ['300 A', '433 A', '750 A', '520 A'], a: 1, why: '300 × 1.443 ≈ 433 A.' },
    { q: 'For small installations, a common UK source of diversity guidance is...', o: ['the IET On-Site Guide', 'IEC 60909', 'the Highway Code', 'BS 88'], a: 0, why: 'The On-Site Guide gives allowances for diversity.' }
  ],
  cards: [['Maximum demand', 'Σ (connected load × diversity/demand factor)'], ['Diversity sources', 'IET On-Site Guide, CIBSE Guide K, client data, measured data'], ['Typical spare capacity allowance', '20 to 25%'], ['Phase balance', 'The worst phase sets the size; unbalance means neutral current.']],
  gens: ['maxdemand']
});

SPARK.addTopic({
  id: 'm4t3', mod: 'm4', title: 'Cable sizing and derating', mins: 15,
  intro: 'The core BS 7671 rule, Ib ≤ In ≤ Iz, and the correction factors that shrink a cable\u2019s rating.',
  sections: [
    { t: 'The golden rule', b: [
      { f: 'I_b ≤ I_n ≤ I_z', where: [['I_b', 'design current: what the circuit actually carries'], ['I_n', 'rated current of the protective device (fuse or breaker)'], ['I_z', 'current-carrying capacity of the cable in its installed conditions']] },
      { an: 'The load (I_b) must fit under the fuse (I_n), and the fuse must fit under what the cable can handle (I_z). That way the fuse always gives up before the cable cooks.' },
      { ul: ['BS 7671 also requires I₂ ≤ 1.45 × I_z, where I₂ is the current that makes the device operate in its conventional time. For MCBs and BS 88 fuses this is automatically met if I_n ≤ I_z.', 'For old **BS 3036 rewireable fuses** it is not, so a factor of **0.725** is applied.'] }
    ] },
    { t: 'Correction factors', b: [
      'Cable tables in BS 7671 Appendix 4 give a **tabulated rating I_t** for standard conditions (e.g. 30 °C air). Real conditions are usually worse, so you correct:',
      { f: 'I_t ≥ I_n ÷ (C_a × C_g × C_i × C_c)', where: [['C_a', 'ambient temperature (1.0 at 30 °C; less when hotter)'], ['C_g', 'grouping with other loaded cables'], ['C_i', 'thermal insulation (0.5 for a cable totally surrounded over 0.5 m or more)'], ['C_c', 'circuit/installation factor: 0.725 for BS 3036 fuses; 0.9 for cables buried in the ground']] },
      { ex: { t: 'Choosing a cable', q: 'A 32 A circuit (32 A MCB) runs in a hot plant room (C_a = 0.87) grouped with 3 other circuits (C_g = 0.65). What tabulated rating is needed?', s: ['I_t ≥ 32 ÷ (0.87 × 0.65)', '= 32 ÷ 0.5655 = 56.6 A', 'Choose the smallest cable whose tabulated rating for that installation method is at least 56.6 A'], a: 'I_t ≥ 56.6 A' } },
      { warn: ['Applying factors to I_b instead of I_n (use I_n, so the cable is protected at the device rating).', 'Forgetting thermal insulation: a cable buried in loft insulation can lose half its rating.', 'Multiplying factors that do not apply at the same time over the same length: use the worst section of the route.'] }
    ] },
    { t: 'The other checks', b: [
      'Current rating is only one of the checks. A cable is not big enough until it passes all of them:',
      { ol: ['**Current-carrying capacity** (above).', '**Voltage drop** within limits (next topic).', '**Earth fault loop impedance** low enough to disconnect in time (Zs).', '**Thermal withstand in a fault** (adiabatic equation: S ≥ √(I²t) ÷ k).', '**Mechanical protection** and the right cable type for the environment.'] },
      { f: 'S = √(I² × t) ÷ k', where: [['S', 'minimum conductor area (mm²)'], ['I', 'fault current (A)'], ['t', 'disconnection time (s)'], ['k', 'factor for the material and insulation, e.g. 115 for copper/PVC, 143 for copper/XLPE']] },
      { ex: { t: 'Adiabatic check', q: 'A protective conductor carries 1500 A for 0.1 s. Copper/PVC, k = 115. Minimum size?', s: ['I²t = 1500² × 0.1 = 225,000 A²s', '√225,000 = 474', 'S = 474 ÷ 115 = 4.1 mm²'], a: '4.1 mm², so at least 6 mm² in practice' } },
      { diff: 'Similar to choosing PCB track width: current density and temperature rise, plus a fuse sized to protect the track. Here the "track" also has to survive a short circuit for a fraction of a second.' }
    ] }
  ],
  recap: ['I_b ≤ I_n ≤ I_z.', 'I_t ≥ I_n ÷ (C_a C_g C_i C_c).', 'C_i 0.5 if totally surrounded by insulation (> 0.5 m); C_c 0.725 for BS 3036, 0.9 buried.', 'Also check voltage drop, Zs and adiabatic S = √(I²t)/k.', 'k = 115 Cu/PVC, 143 Cu/XLPE.'],
  quiz: [
    { q: 'The BS 7671 relationship for overload protection is...', o: ['I_n ≤ I_b ≤ I_z', 'I_b ≤ I_n ≤ I_z', 'I_z ≤ I_n ≤ I_b', 'I_b = I_n = I_z'], a: 1, why: 'Load ≤ device ≤ cable.' },
    { q: 'A cable totally surrounded by thermal insulation for over 0.5 m has C_i of...', o: ['1.0', '0.87', '0.5', '0.725'], a: 2, why: 'Its rating halves.' },
    { q: 'The factor 0.725 applies when the circuit is protected by...', o: ['an MCB', 'a BS 88 fuse', 'a BS 3036 rewireable fuse', 'an RCD'], a: 2, why: 'Rewireable fuses need up to about 2 × I_n to blow in time, so the cable rating is reduced.' },
    { q: 'I_n = 40 A, C_a = 0.94, C_g = 0.8. Minimum I_t?', o: ['30.1 A', '40 A', '53.2 A', '50 A'], a: 2, why: '40 ÷ (0.94 × 0.8) = 53.2 A.' },
    { q: 'Correction factors are applied to...', o: ['I_b', 'I_n', 'voltage', 'power'], a: 1, why: 'Use the device rating so the cable is protected up to what the device lets through.' },
    { q: 'In the adiabatic equation, k for copper conductors with 70 °C PVC is...', o: ['76', '115', '143', '226'], a: 1, why: '115 for Cu/PVC (≤ 300 mm²); 143 for Cu/XLPE.' },
    { q: 'Which is NOT one of the cable sizing checks?', o: ['Current-carrying capacity', 'Voltage drop', 'Earth fault loop impedance', 'Power factor of the load'], a: 3, why: 'Power factor affects I_b, but it is not a separate cable check.' },
    { q: 'Ambient temperature correction is 1.0 at what air temperature in BS 7671 tables?', o: ['20 °C', '25 °C', '30 °C', '40 °C'], a: 2, why: 'Tables for cables in air assume 30 °C (20 °C for buried cables).' },
    { q: 'Fault current 3 kA for 0.04 s, copper/PVC (k = 115). Minimum CPC size?', o: ['1.65 mm²', '5.2 mm²', '10.4 mm²', '0.5 mm²'], a: 1, why: '√(3000² × 0.04) = √360,000 = 600; 600 ÷ 115 = 5.2 mm² (so 6 mm² in practice).' }
  ],
  cards: [['Golden rule', 'I_b ≤ I_n ≤ I_z'], ['Tabulated rating needed', 'I_t ≥ I_n ÷ (C_a × C_g × C_i × C_c)'], ['C_i fully surrounded > 0.5 m', '0.5'], ['C_c for BS 3036 fuse', '0.725'], ['Adiabatic equation', 'S = √(I²t) ÷ k'], ['k values', 'Cu/PVC 115, Cu/XLPE 143'], ['Five cable checks', 'Current rating, voltage drop, Zs, fault withstand, mechanical/environment']],
  gens: ['derate', 'adiabatic']
});

SPARK.addTopic({
  id: 'm4t4', mod: 'm4', title: 'Voltage drop', mins: 11,
  intro: 'The mV/A/m method and the 3% / 5% guideline.',
  sections: [
    { t: 'Why it matters', b: [
      'Every cable has resistance (and reactance), so voltage is lost along it. Too much drop and lights dim, motors struggle to start and electronics misbehave.',
      { tbl: { head: ['Installation fed from', 'Lighting', 'Other uses'], rows: [['Public LV supply', '3% (6.9 V at 230 V)', '5% (11.5 V at 230 V)'], ['Private supply (own transformer)', '6%', '8%']] } },
      { p: 'These are from BS 7671 Appendix 4. They are guidance, not absolute limits, but designers treat them as the target. The percentage is measured from the origin of the installation to the equipment.' }
    ] },
    { t: 'The mV/A/m method', b: [
      'Cable tables give a voltage drop per amp per metre, in millivolts (mV/A/m).',
      { f: 'Voltage drop (V) = mV/A/m × I_b × L ÷ 1000', where: [['mV/A/m', 'from the cable table (already includes the return conductor)'], ['I_b', 'design current (A)'], ['L', 'length of run (m)']] },
      { ul: ['For **single-phase** use the 2-core (single-phase) column, and compare with 230 V.', 'For **three-phase** use the 3- or 4-core (three-phase) column, which gives line-to-line drop: compare with 400 V.', 'Table values assume the conductor is at its maximum operating temperature, so they are slightly pessimistic for lightly loaded cables.'] },
      { tbl: { head: ['Example cable (twin and earth)', 'Approx. mV/A/m'], rows: [['1.5 mm²', '29'], ['2.5 mm²', '18'], ['4 mm²', '11'], ['6 mm²', '7.3'], ['10 mm²', '4.4']] } }
    ] },
    { t: 'Worked examples', b: [
      { ex: { t: 'Radial socket circuit', q: 'A 2.5 mm² twin and earth radial (18 mV/A/m) carries 20 A over 28 m. Is the voltage drop within 5%?', s: ['VD = 18 × 20 × 28 ÷ 1000 = 10.1 V', '5% of 230 V = 11.5 V', '10.1 V < 11.5 V'], a: '10.1 V (4.4%): OK' } },
      { ex: { t: 'Three-phase sub-main', q: 'A sub-main carries 120 A over 65 m using a cable with 0.93 mV/A/m (three-phase). Voltage drop?', s: ['VD = 0.93 × 120 × 65 ÷ 1000 = 7.25 V', 'As a percentage of 400 V: 7.25 ÷ 400 = 1.8%'], a: '7.25 V (1.8%)' } },
      { job: 'Voltage drop adds up along the route: sub-main drop + final circuit drop must stay within the limit. Designers often allow about 1 to 2% for the sub-main, leaving the rest for final circuits.' },
      { warn: ['Comparing a three-phase drop with 230 V instead of 400 V.', 'Using the one-way length and also doubling it: mV/A/m already includes the return path.', 'Forgetting that the sub-main drop eats into the final circuit\u2019s allowance.'] }
    ] }
  ],
  recap: ['Public supply: 3% lighting, 5% other (6.9 V / 11.5 V at 230 V).', 'VD = mV/A/m × I_b × L ÷ 1000.', 'Single-phase vs 230 V; three-phase vs 400 V.', 'Drops add along the route.'],
  quiz: [
    { q: 'For a 230 V lighting circuit on a public supply, the voltage drop guide is...', o: ['3% (6.9 V)', '5% (11.5 V)', '6%', '10%'], a: 0, why: '3% for lighting.' },
    { q: '18 mV/A/m, 16 A, 30 m. Voltage drop?', o: ['0.86 V', '8.64 V', '86.4 V', '5.4 V'], a: 1, why: '18 × 16 × 30 ÷ 1000 = 8.64 V.' },
    { q: 'For a three-phase circuit, the mV/A/m value gives drop that should be compared with...', o: ['230 V', '400 V', '110 V', '11 kV'], a: 1, why: 'Three-phase values are line-to-line.' },
    { q: 'Does the mV/A/m figure already include the return conductor?', o: ['Yes', 'No, double the length', 'Only for three-phase', 'Only for DC'], a: 0, why: 'Use the one-way route length.' },
    { q: 'A sub-main drops 2%. A lighting final circuit from that board may drop at most about...', o: ['3%', '1%', '5%', '0%'], a: 1, why: 'Total for lighting is 3%; 3 − 2 = 1%.' },
    { q: 'For an installation with its own private transformer, BS 7671 guidance for other uses is...', o: ['3%', '5%', '8%', '12%'], a: 2, why: '6% lighting, 8% other uses.' },
    { s: 'The mV/A/m method', q: 'Bigger cable cross-section means mV/A/m...', o: ['increases', 'decreases', 'stays the same', 'becomes negative'], a: 1, why: 'Larger conductors have lower resistance.' }
  ],
  cards: [['Voltage drop formula', 'VD = mV/A/m × I_b × L ÷ 1000'], ['Voltage drop guidance (public supply)', '3% lighting (6.9 V), 5% other (11.5 V)'], ['Voltage drop guidance (private supply)', '6% lighting, 8% other'], ['Three-phase drop compares with...', '400 V (line-to-line)'], ['2.5 mm² T&E mV/A/m', 'About 18']],
  gens: ['vdrop', 'vdrop3']
});

SPARK.addTopic({
  id: 'm4t5', mod: 'm4', title: 'Fuses, MCBs and RCDs', mins: 14,
  intro: 'What each protective device does, the types, and how to choose.',
  sections: [
    { t: 'Overcurrent devices', b: [
      'Overcurrent covers two things: **overload** (a bit too much current for a long time) and **short circuit** (a huge current suddenly).',
      { ul: ['**Fuses (BS 88):** a link that melts. Simple, very high breaking capacity (often 80 kA), current-limiting. BS 88-2 for industrial, BS 88-3 (formerly BS 1361) for domestic cut-outs.', '**MCBs (BS EN 60898):** miniature circuit breakers up to about 125 A. A thermal element for overload and a magnetic coil for short circuit. Breaking capacity usually 6 or 10 kA.', '**MCCBs and ACBs:** bigger breakers with adjustable trip settings for sub-mains and incomers.'] }
    ] },
    { t: 'MCB types B, C and D', b: [
      'The letter says how much current is needed to trip the breaker instantly (magnetically).',
      { tbl: { head: ['Type', 'Instant trip at', 'Use for'], rows: [['B', '3 to 5 × I_n', 'Most domestic and commercial circuits (resistive and small loads)'], ['C', '5 to 10 × I_n', 'Inductive loads: motors, fluorescent/LED lighting banks, small transformers'], ['D', '10 to 20 × I_n', 'High inrush: welders, large transformers, X-ray machines']] } },
      { ex: { t: 'Instant trip current', q: 'What fault current guarantees instant tripping of a 20 A Type C MCB?', s: ['Type C: up to 10 × I_n', '10 × 20 = 200 A'], a: '200 A (it may trip from 100 A, but 200 A is guaranteed)' } },
      { warn: 'A higher type needs more fault current to trip instantly, so the maximum allowed loop impedance is lower. Swapping a B for a C to stop nuisance tripping can make the circuit unsafe if Zs is too high.' }
    ] },
    { t: 'RCDs', b: [
      'An RCD compares current in line and neutral (KCL). If the difference (residual current) exceeds its rating, current must be leaking to earth, so it trips.',
      { ul: ['**30 mA** RCDs give **additional protection** against electric shock. A 30 mA RCD must trip within **300 ms** at 30 mA, and within **40 ms** at 150 mA (5 ×).', 'BS 7671 requires 30 mA RCD protection for socket-outlets up to 32 A, mobile equipment outdoors up to 32 A, cables concealed in walls less than 50 mm deep (without other protection), and lighting circuits in homes, among others.', 'Higher ratings (100 mA, 300 mA, often time-delayed) protect against fire and give fault protection on TT systems.', '**RCBO** = RCD + MCB in one device, so a fault only trips one circuit.'] },
      { tbl: { head: ['RCD type', 'Detects'], rows: [['AC', 'Sinusoidal AC residual current only'], ['A', 'AC plus pulsating DC (most electronics)'], ['F', 'Type A plus mixed frequencies (inverter appliances)'], ['B', 'All of the above plus smooth DC (EV chargers, three-phase inverters, VSDs)']] } },
      { diff: 'Smooth DC leakage from rectifiers can saturate the core of a Type AC or A RCD and blind it. Your power electronics knowledge explains exactly why Type B (or Type A with 6 mA DC detection in the EV charger) is needed.' }
    ] },
    { t: 'AFDDs and SPDs', b: [
      { ul: ['**AFDD** (arc fault detection device): detects the signature of series and parallel arcing (loose connections, damaged cables) and trips to prevent fires. Required by BS 7671 for socket-outlet circuits in certain higher-risk residential buildings (e.g. high-rise residential, HMOs, purpose-built student accommodation, care homes) and recommended elsewhere.', '**SPD** (surge protective device): limits transient overvoltages from lightning or switching. Required where the consequences of an overvoltage would be serious, based on a risk assessment.'] },
      { check: { q: 'Which device protects against a person touching a live part and earth?', o: ['MCB Type B', '30 mA RCD', 'SPD', 'BS 88 fuse'], a: 1, why: 'Shock current through a person is small (milliamps). Only an RCD detects that.' } }
    ] }
  ],
  recap: ['Fuses: simple, high breaking capacity. MCBs: thermal + magnetic, 6 or 10 kA.', 'Type B 3 to 5×, C 5 to 10×, D 10 to 20× I_n for instant trip.', '30 mA RCD: 300 ms at 1×, 40 ms at 5×.', 'RCD types AC, A, F, B: B for smooth DC (EVs, inverters).', 'RCBO = RCD + MCB. AFDD for arc fires; SPD for surges.'],
  quiz: [
    { q: 'A Type B MCB trips instantly between...', o: ['1 and 2 × I_n', '3 and 5 × I_n', '5 and 10 × I_n', '10 and 20 × I_n'], a: 1, why: 'B: 3 to 5 ×.' },
    { q: 'Which MCB type suits a welding machine with high inrush?', o: ['Type B', 'Type C', 'Type D', 'Type AC'], a: 2, why: 'Type D allows 10 to 20 × I_n inrush.' },
    { q: 'A 32 A Type B MCB is guaranteed to trip instantly at...', o: ['32 A', '96 A', '160 A', '320 A'], a: 2, why: '5 × 32 = 160 A.' },
    { q: 'A 30 mA RCD tested at 150 mA must trip within...', o: ['40 ms', '300 ms', '1 s', '5 s'], a: 0, why: 'At 5 × IΔn: 40 ms.' },
    { q: 'Which RCD type is needed to detect smooth DC residual current?', o: ['AC', 'A', 'F', 'B'], a: 3, why: 'Type B detects smooth DC.' },
    { q: 'An RCBO combines...', o: ['an RCD and an SPD', 'an RCD and an MCB', 'two MCBs', 'a fuse and an isolator'], a: 1, why: 'Overcurrent and residual current protection for one circuit.' },
    { q: 'What do AFDDs detect?', o: ['Earth leakage', 'Arcing faults', 'Overvoltage', 'Low power factor'], a: 1, why: 'Arc fault detection devices look for arcing signatures.' },
    { q: 'A typical domestic MCB breaking capacity is...', o: ['1 kA', '6 kA', '80 kA', '500 A'], a: 1, why: '6 kA (sometimes 10 kA). BS 88 fuses may reach 80 kA.' },
    { q: 'Socket-outlets up to what rating need 30 mA RCD protection under BS 7671?', o: ['13 A', '20 A', '32 A', '63 A'], a: 2, why: 'Regulation 411.3.3: socket-outlets rated up to 32 A.' },
    { q: 'Swapping a Type B for a Type C MCB of the same rating...', o: ['makes no difference to safety', 'halves the maximum allowed Zs', 'doubles the allowed Zs', 'removes overload protection'], a: 1, why: 'Instant trip current doubles (5 → 10 × I_n), so Zs max halves.' }
  ],
  cards: [['MCB instant trip multiples', 'B 3 to 5×, C 5 to 10×, D 10 to 20× I_n'], ['30 mA RCD trip times', '≤ 300 ms at 30 mA; ≤ 40 ms at 150 mA'], ['RCD types', 'AC (sine), A (+ pulsating DC), F (+ mixed frequency), B (+ smooth DC)'], ['RCBO', 'Combined RCD and MCB'], ['AFDD', 'Arc fault detection device: prevents fires from arcing'], ['SPD', 'Surge protective device: limits transient overvoltage'], ['30 mA RCD needed for (examples)', 'Sockets ≤ 32 A, outdoor mobile equipment ≤ 32 A, shallow concealed cables, domestic lighting']],
  gens: ['mcbtrip']
});

SPARK.addTopic({
  id: 'm4t6', mod: 'm4', title: 'Earth fault loop impedance and disconnection times', mins: 15,
  intro: 'Proving a circuit will disconnect fast enough to stop a fatal shock: Zs, R1 + R2 and Table 41.1.',
  sections: [
    { t: 'Automatic disconnection of supply (ADS)', b: [
      'If a line conductor touches a metal case, the case becomes live. ADS makes sure the fault current is big enough for the protective device to disconnect **within a set time**, before anyone can be badly hurt.',
      { tbl: { head: ['Circuit (230 V to earth)', 'TN system', 'TT system'], rows: [['Final circuits up to 63 A with sockets, and up to 32 A fixed equipment', '0.4 s', '0.2 s'], ['Distribution circuits and larger final circuits', '5 s', '1 s']] } },
      'These are the maximum disconnection times from BS 7671 Table 41.1 and Regulation 411.3.2.'
    ] },
    { t: 'The earth fault loop', b: [
      'The fault current flows round a loop: transformer winding → line conductor → fault → protective conductor (CPC) → back to the transformer via the earthing.',
      { f: 'Z_s = Z_e + (R₁ + R₂)', where: [['Z_s', 'total earth fault loop impedance'], ['Z_e', 'external part, outside the installation (supply side)'], ['R₁', 'resistance of the line conductor of the circuit'], ['R₂', 'resistance of the circuit protective conductor (CPC)']] },
      { f: 'I_f = U₀ ÷ Z_s', note: 'U₀ = 230 V, the nominal voltage to earth.' },
      { an: 'Think of the fault current as water rushing round a loop of pipe. The narrower the pipe (higher Zs), the less water flows, and the slower the breaker trips.' }
    ] },
    { t: 'Maximum Zs for a device', b: [
      { f: 'Z_s(max) = C_min × U₀ ÷ I_a', where: [['C_min', '0.95, allowing for the supply voltage being low'], ['I_a', 'current that makes the device disconnect within the required time (for MCBs: 5, 10 or 20 × I_n)']] },
      { ex: { t: 'Type B 32 A MCB', q: 'What is the maximum Zs for a 32 A Type B MCB?', s: ['I_a = 5 × 32 = 160 A', 'Z_s max = 0.95 × 230 ÷ 160 = 1.37 Ω'], a: '1.37 Ω (this matches BS 7671 Table 41.3)' } },
      { ul: ['Fuses do not have a fixed multiple; their I_a is read from their time/current curve at 0.4 s or 5 s. BS 7671 tabulates the resulting maximum Zs values.', 'When testing, measured Zs is at room temperature, but in a real fault the conductors are hot and have more resistance. A common rule is that a **measured** Zs should not exceed **80%** of the table value.'] }
    ] },
    { t: 'Calculating R₁ + R₂', b: [
      'Cable data gives R₁ + R₂ per metre at 20 °C. Multiply by length, then by a temperature factor (1.20 for 70 °C PVC cables) to get the value under fault conditions.',
      { tbl: { head: ['Line / CPC (mm²)', 'R₁ + R₂ at 20 °C (mΩ/m)'], rows: [['1.5 / 1.0', '30.20'], ['2.5 / 1.5', '19.51'], ['4.0 / 1.5', '16.71'], ['6.0 / 2.5', '10.49'], ['10 / 4.0', '6.44']] } },
      { ex: { t: 'Full check', q: 'A 2.5/1.5 mm² circuit is 30 m long, protected by a 20 A Type B MCB. Z_e = 0.35 Ω. Does it comply?', s: ['R₁ + R₂ = 19.51 × 30 ÷ 1000 × 1.20 = 0.70 Ω', 'Z_s = 0.35 + 0.70 = 1.05 Ω', 'Z_s max (B20) = 0.95 × 230 ÷ 100 = 2.19 Ω', '1.05 < 2.19, so it disconnects within 0.4 s'], a: 'Yes, Zs = 1.05 Ω against a limit of 2.19 Ω' } },
      { warn: ['Using the 20 °C resistance without the temperature factor.', 'Forgetting the CPC is usually smaller than the line conductor, so R₂ > R₁.', 'Assuming an RCD removes the need to check Zs. It covers shock protection, but the overcurrent device still has to handle the fault current safely.'] }
    ] }
  ],
  recap: ['TN: 0.4 s for final circuits up to 63 A with sockets / 32 A fixed; 5 s otherwise. TT: 0.2 s / 1 s.', 'Z_s = Z_e + (R₁ + R₂); I_f = U₀ ÷ Z_s.', 'Z_s max = 0.95 × 230 ÷ I_a; MCB I_a = 5/10/20 × I_n.', 'R₁ + R₂ = mΩ/m × L ÷ 1000 × 1.20 for PVC.', 'Measured Zs ≤ 80% of table value (rule of thumb).'],
  quiz: [
    { q: 'Max disconnection time for a 32 A socket circuit on a TN system at 230 V?', o: ['0.2 s', '0.4 s', '1 s', '5 s'], a: 1, why: 'Table 41.1: 0.4 s.' },
    { q: 'Max disconnection time for a distribution circuit (TN)?', o: ['0.4 s', '1 s', '5 s', '10 s'], a: 2, why: '5 s for distribution circuits.' },
    { q: 'Z_s max for a 16 A Type B MCB is about...', o: ['0.68 Ω', '1.37 Ω', '2.73 Ω', '4.37 Ω'], a: 2, why: '0.95 × 230 ÷ 80 = 2.73 Ω.' },
    { q: 'Z_s max for a 32 A Type C MCB is about...', o: ['0.34 Ω', '0.68 Ω', '1.37 Ω', '2.19 Ω'], a: 1, why: '0.95 × 230 ÷ 320 = 0.68 Ω.' },
    { q: 'Z_e = 0.8 Ω and R₁ + R₂ = 0.6 Ω. Z_s = ?', o: ['0.2 Ω', '0.48 Ω', '1.4 Ω', '1.33 Ω'], a: 2, why: '0.8 + 0.6 = 1.4 Ω.' },
    { q: 'Why multiply R₁ + R₂ by 1.20 for PVC cable?', o: ['Safety margin for installers', 'Conductor resistance rises at its 70 °C operating temperature', 'To convert mΩ to Ω', 'Because of the CPC'], a: 1, why: 'Copper resistance rises about 20% from 20 °C to 70 °C.' },
    { q: 'Zs = 0.92 Ω on 230 V. Earth fault current?', o: ['212 A', '250 A', '230 A', '0.004 A'], a: 1, why: '230 ÷ 0.92 = 250 A.' },
    { q: 'The 0.95 in Z_s max = 0.95 × U₀ ÷ I_a is...', o: ['the power factor', 'C_min, for the supply voltage being below nominal', 'an efficiency', 'a grouping factor'], a: 1, why: 'Voltage may be lower than 230 V, giving less fault current.' },
    { q: 'For a TT system, final circuits up to 32 A must disconnect within...', o: ['0.2 s', '0.4 s', '5 s', '1 s'], a: 0, why: 'TT: 0.2 s, usually achieved with an RCD.' }
  ],
  cards: [['Disconnection times TN (230 V)', '0.4 s final circuits ≤ 63 A sockets / ≤ 32 A fixed; 5 s distribution'], ['Disconnection times TT (230 V)', '0.2 s final circuits; 1 s distribution'], ['Zs formula', 'Z_s = Z_e + (R₁ + R₂)'], ['Zs max formula', '0.95 × 230 ÷ I_a'], ['Zs max: B32, C32', 'B32 1.37 Ω, C32 0.68 Ω'], ['Temperature factor for PVC R₁ + R₂', '1.20'], ['80% rule', 'Measured Zs ≤ 0.8 × tabulated maximum (rule of thumb)'], ['R₁ + R₂ for 2.5/1.5 T&E', '19.51 mΩ/m at 20 °C']],
  gens: ['zsmax', 'zscalc', 'faultcurrent']
});
