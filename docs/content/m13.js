/* Module file m13, shown in the app as Module 13: Go deeper. Optional, for after the main course. */
SPARK.addModule({ id: 'm13', n: 13, title: 'Go deeper', blurb: 'Optional, for after the main course: the reasoning behind the key calculations, full multi-step designs, harder questions and one complete project to talk through in interviews.' });

SPARK.addTopic({
  id: 'm13t1', mod: 'm13', title: 'Fault levels in depth (IEC 60909)', mins: 25,
  intro: 'How a real short-circuit study works: every impedance from the grid to the fault, the voltage factor, R and X kept separate, and the peak current.',
  sections: [
    { t: 'Why the simple method is not enough', b: [
      'Earlier you used I_f ≈ full-load current ÷ Z. That is a quick check. A real study follows **IEC 60909-0**, which adds four things:',
      { ol: ['**Every impedance in the path:** the grid (source), transformers, cables and busbars, all referred to the voltage at the fault.', '**R and X kept separate.** You add resistances and reactances separately, then combine them. Adding magnitudes gives the wrong answer.', '**A voltage factor c.** It allows for the supply being higher than nominal. For maximum fault current c_max = 1.1 (UK LV can be up to +10%). For minimum fault current (checking protection will still trip) c_min = 0.95 at LV.', '**The peak current i_p**, which depends on the X/R ratio and sets the making and peak withstand ratings.'] },
      { f: 'I″k = c × U_n ÷ (√3 × |Z_k|)', where: [['I″k', 'initial symmetrical short-circuit current (A)'], ['c', 'voltage factor: 1.1 for maximum faults'], ['U_n', 'nominal line voltage at the fault (V)'], ['Z_k', 'total impedance per phase from source to fault (Ω)']] },
      { an: 'Think of the fault as a short at the end of a chain of resistors and inductors. The grid, the transformer and the cable are links in that chain. The weakest link (biggest impedance) mostly decides the current, but every link counts.' }
    ] },
    { t: 'The impedance of each part', b: [
      { tbl: { head: ['Part', 'Impedance, referred to the fault voltage U'], rows: [
        ['Grid (network feeder)', 'Z_Q = c × U² ÷ S″kQ'],
        ['Transformer', 'Z_T = (u_k ÷ 100) × U² ÷ S_T'],
        ['Cable', 'R = r × length; X = x × length']] } },
      { ul: ['**Grid:** S″kQ is the fault level the DNO gives you. If R is unknown, IEC 60909 lets you take X_Q = 0.995 Z_Q and R_Q = 0.1 X_Q.', '**Transformer:** u_k comes from the rating plate (e.g. 5%). R_T = P_k × U² ÷ S_T², from the load losses P_k. Then X_T = √(Z_T² − R_T²).', '**Cable:** use conductor resistance at 20 °C for maximum fault current (r from BS EN 60228 or the maker), and x from maker data.'] },
      'IEC 60909 also applies a small correction factor K_T to network transformer impedances. It changes the answer by a percent or two, so it is left out of the example below for clarity. Study software includes it.',
      { ex: { t: 'Fault level at an LV switchboard', q: 'An 11 kV supply has a fault level of 250 MVA. It feeds a 1,000 kVA, 11/0.4 kV transformer with u_k = 5% and load losses P_k = 9 kW. Find I″k and i_p at the LV switchboard (U = 400 V, c = 1.1).', s: [
        'Grid: Z_Q = 1.1 × 400² ÷ 250,000,000 = 0.704 mΩ, so X_Q = 0.700 mΩ and R_Q = 0.070 mΩ',
        'Transformer: Z_T = 0.05 × 400² ÷ 1,000,000 = 8.00 mΩ',
        'R_T = 9,000 × 400² ÷ 1,000,000² = 1.44 mΩ, so X_T = √(8.00² − 1.44²) = 7.87 mΩ',
        'Totals: R = 0.070 + 1.44 = 1.51 mΩ; X = 0.700 + 7.87 = 8.57 mΩ',
        '|Z| = √(1.51² + 8.57²) = 8.70 mΩ',
        'I″k = 1.1 × 400 ÷ (1.732 × 0.00870) = 29.2 kA',
        'R/X = 1.51 ÷ 8.57 = 0.176, so κ = 1.02 + 0.98 × e^(−3 × 0.176) = 1.60',
        'i_p = κ × √2 × I″k = 1.60 × 1.414 × 29.2 = 66 kA'],
        a: 'I″k ≈ 29.2 kA and i_p ≈ 66 kA. The switchboard needs a short-circuit rating above 29.2 kA and a peak rating above 66 kA.' } },
      { ex: { t: 'Add the sub-main', q: 'A 30 m cable (r = 0.0754 Ω/km for 240 mm² copper at 20 °C, x ≈ 0.07 Ω/km from maker data) runs from the switchboard to a distribution board. Find I″k at the board.', s: ['R_cable = 0.0754 × 0.030 = 2.26 mΩ; X_cable = 0.07 × 0.030 = 2.1 mΩ', 'R = 1.51 + 2.26 = 3.77 mΩ; X = 8.57 + 2.1 = 10.67 mΩ', '|Z| = √(3.77² + 10.67²) = 11.32 mΩ', 'I″k = 440 ÷ (1.732 × 0.01132) = 22.4 kA'], a: 'About 22.4 kA. Just 30 m of large cable takes about a quarter off the fault level.' } },
      { warn: ['Adding |Z| values instead of R and X separately.', 'Forgetting to refer HV impedances to the LV voltage (use U² of the fault voltage).', 'Using hot (operating) resistance for maximum faults: it gives too low a current. Hot resistance and c_min are for the minimum-fault check.', 'Ignoring motors: IEC 60909 says to include motor contributions when they are significant (when their rated currents add up to more than 1% of the fault current without them).'] }
    ] },
    { t: 'Minimum faults, earth faults and what the results are for', b: [
      { tbl: { head: ['Result', 'Used for'], rows: [
        ['Maximum I″k (c_max, cold conductors)', 'Breaking capacity of devices, short-circuit ratings of switchboards and busbars, cable and busbar withstand'],
        ['Peak i_p', 'Making capacity of breakers and peak withstand of switchgear'],
        ['Minimum fault (c_min, conductors at operating temperature, smallest source)', 'Checking protection still operates fast enough at the far end of a circuit'],
        ['Earth fault current', 'Earth fault protection settings, earthing design, EPR']] } },
      'For an LV single phase-to-earth fault, IEC 60909 uses symmetrical components: I″k1 = √3 × c × U_n ÷ |2Z₁ + Z₀|. With a Dyn transformer the zero-sequence impedance seen from the LV side is close to the transformer\u2019s own impedance, so LV earth faults near the transformer can be as large as three-phase faults.',
      { diff: 'This is network analysis with complex numbers, exactly like finding the current in an RL circuit. The only new ideas are referring impedances through transformers (multiply by the voltage ratio squared) and the c factor.' },
      { job: 'In an interview you might be handed a transformer rating and asked roughly what fault level to expect on the LV board. Saying "full-load current ÷ u_k gives about 29 kA, a bit less once you include the source and a bit more with c = 1.1" shows you understand both the shortcut and the proper method.' },
      { check: { q: 'In an IEC 60909 calculation, how do you combine the grid, transformer and cable impedances?', o: ['Add the R values and the X values separately, then find |Z|', 'Add the magnitudes |Z| of each part', 'Use only the largest impedance', 'Multiply them together'], a: 0, why: 'Impedances are complex: R and X must be added separately before combining.' } }
    ] }
  ],
  recap: ['IEC 60909: I″k = c U_n ÷ (√3 |Z_k|), with c_max = 1.1 for maximum faults.', 'Grid: Z_Q = c U² ÷ S″kQ (X = 0.995 Z, R = 0.1 X if unknown).', 'Transformer: Z_T = u_k U² ÷ S_T; R_T from load losses.', 'Add R and X separately; cold resistance for maximum faults.', 'κ = 1.02 + 0.98 e^(−3R/X); i_p = κ √2 I″k.', 'Max faults set device ratings; minimum faults check protection operates.'],
  quiz: [
    { q: 'For a maximum fault current calculation at UK LV, IEC 60909 uses c = ...', o: ['1.1', '0.95', '1.0', '1.5'], a: 0, why: 'c_max = 1.1 where the LV tolerance is +10%.' },
    { q: 'A grid fault level is 500 MVA. Its impedance referred to 400 V (c = 1.1) is about...', o: ['0.35 mΩ', '3.5 mΩ', '35 mΩ', '0.035 mΩ'], a: 0, why: '1.1 × 400² ÷ 500,000,000 = 0.352 mΩ.' },
    { q: 'A 1,600 kVA, 400 V transformer has u_k = 6%. Its impedance is...', o: ['6.0 mΩ', '0.6 mΩ', '60 mΩ', '16 mΩ'], a: 0, why: '0.06 × 400² ÷ 1,600,000 = 0.006 Ω = 6.0 mΩ.' },
    { q: 'Why is cold (20 °C) conductor resistance used for maximum fault current?', o: ['It gives the lowest impedance, so the highest current', 'It is the only value in the tables', 'Cables are always cold', 'It gives the lowest current'], a: 0, why: 'Maximum faults must be worst case for device ratings: lowest impedance.' },
    { q: 'The minimum fault current is mainly used to...', o: ['check the protection still operates fast enough', 'choose the breaking capacity', 'size the busbars', 'choose the transformer'], a: 0, why: 'If the smallest possible fault is too small to trip the device in time, the design fails.' },
    { q: 'R/X = 0.1 at a fault point. κ is about...', o: ['1.75', '1.02', '2.0', '1.3'], a: 0, why: '1.02 + 0.98 × e^(−0.3) = 1.02 + 0.98 × 0.741 = 1.75.' },
    { q: 'IEC 60909 says motor contributions should be included when...', o: ['their rated currents add up to more than 1% of the fault current without them', 'there are any motors at all', 'never', 'only for HV motors'], a: 0, why: 'Small motor loads can be neglected; significant ones add to the fault current.' },
    { q: 'Adding 30 m of large cable after a transformer usually...', o: ['reduces the fault level noticeably', 'increases the fault level', 'makes no difference', 'doubles the peak current'], a: 0, why: 'At LV the transformer impedance is only a few milliohms, so even small cable impedances matter.' }
  ],
  cards: [['IEC 60909 formula', 'I″k = c U_n ÷ (√3 |Z_k|)'], ['c factor (UK LV)', 'c_max = 1.1; c_min = 0.95'], ['Grid impedance', 'Z_Q = c U² ÷ S″kQ; X = 0.995 Z, R = 0.1 X'], ['Transformer impedance', 'Z_T = u_k U² ÷ S_T; R_T = P_k U² ÷ S_T²'], ['Combining impedances', 'Add R and X separately'], ['Peak current', 'i_p = κ √2 I″k; κ = 1.02 + 0.98 e^(−3R/X)'], ['Maximum vs minimum fault', 'Max: device ratings. Min: protection operates.']],
  gens: ['iec60909', 'kappa', 'pufault']
});

SPARK.addTopic({
  id: 'm13t2', mod: 'm13', title: 'Protection grading in depth', mins: 25,
  intro: 'Setting a chain of relays so only the nearest one trips: pickup, curves, margins, transformers and CTs, worked through as a real study would be.',
  sections: [
    { t: 'The settings and the curves', b: [
      'An IDMT relay has two main settings: the **pickup** (current setting I_s, where timing starts) and the **time multiplier** (TMS), which scales the whole curve up or down. Most relays also have an **instantaneous (high-set)** element.',
      { tbl: { head: ['IEC 60255 curve', 'Formula (TMS = 1)', 'Typical use'], rows: [
        ['Standard inverse (SI)', 't = 0.14 ÷ (M^0.02 − 1)', 'General purpose, where fault current varies a lot with source strength'],
        ['Very inverse (VI)', 't = 13.5 ÷ (M − 1)', 'Where fault current falls a lot along a feeder'],
        ['Extremely inverse (EI)', 't = 80 ÷ (M² − 1)', 'Grading with fuses; riding through inrush and cold-load pickup']] } },
      'M = fault current ÷ I_s. Multiply the result by the TMS.',
      { ul: ['**Pickup:** above the maximum load current, with margin for overloads and cold-load pickup (often about 1.2 to 1.5 × the maximum load). Below the minimum fault current at the end of the zone, so faults are still seen.', '**Grading margin:** the time gap between relays at the maximum fault current both see. It covers the downstream breaker opening time, relay overshoot and errors, plus a safety margin: about 0.3 to 0.4 s traditionally, nearer 0.25 to 0.3 s with modern numerical relays and fast vacuum breakers.', '**Grading with fuses:** fuse curves have wider tolerances, so a relay above a fuse usually needs a larger margin. Use the fuse maker\u2019s data.'] },
      { an: 'Grading is like a queue of guards along a corridor. The one nearest the trouble acts first; each guard further back waits a little longer, and only acts if the one in front fails.' }
    ] },
    { t: 'A worked grading study', b: [
      { ex: { t: 'Grade two 11 kV relays', q: 'A downstream feeder relay (SI curve, I_s = 400 A, TMS = 0.1) and an upstream incomer relay (SI curve, I_s = 600 A) both see a maximum fault of 4,000 A. Find the incomer TMS for a 0.3 s margin.', s: [
        'Downstream: M = 4,000 ÷ 400 = 10. t = 0.1 × 0.14 ÷ (10^0.02 − 1) = 0.1 × 2.97 = 0.297 s',
        'Required upstream time = 0.297 + 0.3 = 0.597 s',
        'Upstream at TMS 1: M = 4,000 ÷ 600 = 6.67. t = 0.14 ÷ (6.67^0.02 − 1) = 3.62 s',
        'TMS = 0.597 ÷ 3.62 = 0.165, so round up to the next available step, e.g. 0.175',
        'Check: 0.175 × 3.62 = 0.634 s, a margin of 0.337 s'],
        a: 'TMS = 0.175 gives about 0.34 s margin at the maximum fault. Always round the TMS up, never down.' } },
      'Then check the grading at **other currents** too. Curves can get closer at lower currents if the pickups or curve types differ. Software plots both curves on one log-log chart so you can see any crossing.',
      { ul: ['**Instantaneous elements:** an upstream high-set must not see faults beyond the downstream relay, or it will trip first. Set it above the maximum through-fault current with margin (often 1.2 to 1.3 ×).', '**Earth fault elements:** set much lower than phase elements (earth faults on resistance-earthed systems can be small), and graded separately along the chain.'] },
      { check: { q: 'You calculate a required TMS of 0.165. The relay has steps of 0.025. Which do you choose?', o: ['0.175', '0.15', '0.165 exactly', '0.1'], a: 0, why: 'Round up so the margin is at least what you need; rounding down would cut the margin below 0.3 s.' } }
    ] },
    { t: 'Transformers and CTs', b: [
      { ul: ['**Refer currents through the transformer.** An LV fault of 29.2 kA on an 11/0.4 kV transformer appears on the HV side as 29.2 × 0.4 ÷ 11 = 1.06 kA. The HV relay must grade with the LV main breaker at that current.', '**HV high-set:** set above the LV fault current referred to HV (with margin, e.g. 1.3 × 1.06 kA ≈ 1.4 kA) so it does not trip for LV faults, and above the magnetising inrush. Then it trips instantly only for HV-side faults.', '**Dyn transformers and LV earth faults:** an LV earth fault appears on the HV side in two lines, at only 1/√3 (58%) of the current that a three-phase fault of the same LV size would show. HV relays are less sensitive to LV earth faults, which is one reason LV earth fault protection or restricted earth fault protection is used.'] },
      { tbl: { head: ['CT term', 'Meaning'], rows: [
        ['Ratio, e.g. 600/1 A', 'Primary and secondary rated currents'],
        ['Protection class 5P20', '5% composite error up to 20 × rated current'],
        ['Rated burden, e.g. 10 VA', 'The load (relay and wiring) the CT can drive while staying within its class'],
        ['Knee-point voltage (class PX)', 'Used for differential protection: the CT must not saturate during through-faults']] } },
      { warn: ['Choosing a CT ratio so high that the earth fault setting falls below the relay\u2019s range, or so low that the CT saturates at the maximum fault.', 'Grading at only one current.', 'Forgetting that the source fault level changes (e.g. when a parallel transformer is out), which changes the currents relays see.'] },
      { job: 'Protection setting studies are a core job at DNOs and in consultancy: model the network, set relays from the primary down, produce the settings schedule, then witness secondary injection tests on site.' },
      { check: { q: 'An 11/0.4 kV transformer has a 20 kA LV fault. What current does the HV relay see for that fault (three-phase)?', o: ['About 730 A', 'About 20 kA', 'About 550 kA', 'About 7.3 kA'], a: 0, why: '20,000 × 0.4 ÷ 11 = 727 A.' } }
    ] }
  ],
  recap: ['Settings: pickup I_s, TMS, and an instantaneous high-set.', 'SI: t = TMS × 0.14 ÷ (M^0.02 − 1); VI: 13.5 ÷ (M − 1); EI: 80 ÷ (M² − 1).', 'Pickup above maximum load (often 1.2 to 1.5 ×) and below minimum fault.', 'Margin about 0.3 to 0.4 s (0.25 to 0.3 s with numerical relays), checked at maximum fault and other currents.', 'Round the TMS up.', 'Refer LV currents to HV by the voltage ratio; Dyn LV earth faults show at 58% on HV.', 'CT class 5P20: 5% error up to 20 × rated current.'],
  quiz: [
    { q: 'Which IEC curve suits grading with fuses and riding through inrush?', o: ['Extremely inverse', 'Standard inverse', 'Definite time only', 'Very inverse'], a: 0, why: 'EI curves have a shape close to fuse curves and are slow at low multiples.' },
    { q: 'A relay has I_s = 200 A and sees 2,000 A. On the SI curve at TMS 0.2, it trips in about...', o: ['0.59 s', '2.97 s', '0.30 s', '1.2 s'], a: 0, why: 'M = 10: 0.14 ÷ (10^0.02 − 1) = 2.97 s × 0.2 = 0.59 s.' },
    { q: 'VI curve, TMS 0.1, M = 10. Trip time?', o: ['0.15 s', '1.5 s', '0.30 s', '0.81 s'], a: 0, why: '13.5 ÷ (10 − 1) = 1.5 s × 0.1 = 0.15 s.' },
    { q: 'The pickup of a phase overcurrent relay should be...', o: ['above the maximum load current, but below the minimum fault current', 'below the normal load current', 'above the maximum fault current', 'equal to the CT ratio'], a: 0, why: 'It must not trip on load but must see every fault in its zone.' },
    { q: 'An upstream instantaneous element is set below the maximum fault current at the downstream relay. What goes wrong?', o: ['The upstream relay trips first and discrimination is lost', 'Nothing', 'The downstream relay becomes faster', 'The CT saturates'], a: 0, why: 'Instantaneous elements must not reach into the next zone.' },
    { q: 'For an LV earth fault on a Dyn transformer, the HV-side current is about what fraction of the equivalent three-phase case?', o: ['58% (1/√3)', '100%', '33%', '173%'], a: 0, why: 'The delta winding shares the current between two HV lines.' },
    { q: 'A CT is class 5P20. This means...', o: ['5% composite error up to 20 × rated current', '5 A secondary, 20 VA burden', '20% error at 5 × rated', 'it is for metering only'], a: 0, why: 'P = protection; 5 = error %; 20 = accuracy limit factor.' },
    { q: 'Why check grading at currents other than the maximum fault?', o: ['Curves can come closer or cross at lower currents', 'It is not necessary', 'Relays only work at maximum fault', 'To size the cable'], a: 0, why: 'Different pickups or curve shapes can cut the margin at lower currents.' }
  ],
  cards: [['IDMT settings', 'Pickup I_s, TMS, instantaneous high-set'], ['SI / VI / EI formulas', '0.14 ÷ (M^0.02 − 1); 13.5 ÷ (M − 1); 80 ÷ (M² − 1)'], ['Pickup rule', 'Above max load (≈1.2–1.5 ×), below min fault'], ['Grading margin', '≈0.3–0.4 s; ≈0.25–0.3 s numerical'], ['TMS rounding', 'Always round up'], ['LV fault seen on HV', '× LV kV ÷ HV kV (e.g. × 0.4 ÷ 11)'], ['Dyn LV earth fault on HV', '1/√3 ≈ 58% of three-phase equivalent'], ['CT 5P20', '5% error up to 20 × rated current']],
  gens: ['idmt', 'tms', 'gradetms']
});

SPARK.addTopic({
  id: 'm13t3', mod: 'm13', title: 'Cable sizing in depth', mins: 25,
  intro: 'The full BS 7671 procedure for a sub-main, step by step, including correction factors, harmonics, parallel cables and the protective conductor.',
  sections: [
    { t: 'The full procedure', b: [
      { ol: ['**Design current I_b** from the load (maximum demand, with diversity, plus any growth allowance).', '**Device rating I_n ≥ I_b.**', '**Correction factors:** C_a (ambient temperature), C_g (grouping), C_i (thermal insulation), and C_c = 0.725 if a BS 3036 semi-enclosed fuse is used.', '**Required tabulated rating I_t ≥ I_n ÷ (C_a × C_g × C_i × C_c)**, then pick the smallest cable with that rating for its installation method.', '**Voltage drop** within the limits (3% lighting, 5% other uses on a public supply, including upstream circuits).', '**Fault protection:** Zs low enough for the disconnection time (5 s for distribution circuits in TN systems, 0.4 s for most final circuits).', '**Protective conductor:** big enough for the fault energy (adiabatic equation), or sized from Table 54.7.', '**Short-circuit withstand** of the live conductors, and discrimination with devices up- and downstream.'] },
      { f: 'I_t ≥ I_n ÷ (C_a × C_g × C_i × C_c)', note: 'Use I_n (the device rating), not I_b, so the cable is protected against overload by the device.' },
      { an: 'The tabulated rating is the cable\u2019s rating on a cool, open, uncrowded day. Correction factors take it down to what it can really carry in its hot, crowded, insulated home.' }
    ] },
    { t: 'A worked sub-main', b: [
      { ex: { t: 'Size a three-phase sub-main', q: 'A 400 V three-phase sub-main has I_b = 150 A and is protected by a 160 A MCCB. It is an XLPE/SWA multicore cable on perforated tray in a plant room at 35 °C, touching two other circuits. Length 60 m. Example factors from the tables: C_a = 0.96 (35 °C, 90 °C thermosetting insulation) and C_g = 0.82 (this grouping arrangement). No thermal insulation.', s: [
        'I_n = 160 A ≥ I_b = 150 A ✓',
        'I_t ≥ 160 ÷ (0.96 × 0.82) = 203 A',
        'From BS 7671 Table 4E4A (installation method E, 3- or 4-core), choose the smallest size rated at least 203 A',
        'Voltage drop: suppose the chosen size has a three-phase value of 0.86 mV/A/m in Table 4E4B. Drop = 0.86 × 150 × 60 ÷ 1000 = 7.7 V = 1.9% of 400 V',
        'Add the upstream drop and check the final circuits fed from this board still meet 3% / 5% in total'],
        a: 'Pick the smallest cable with I_t ≥ 203 A, then confirm voltage drop, Zs and the CPC. Here the 1.9% drop leaves room for the final circuits.' } },
      'Notice the order: current rating first, then voltage drop, then fault checks. Any check can force a bigger cable, so for long runs voltage drop often decides the size, not current rating.',
      { warn: ['Applying correction factors to I_b instead of I_n.', 'Using the factor for the wrong installation method or arrangement (always read the matching row in Table 4C1).', 'Forgetting that the voltage drop limits apply to the whole route, from the origin to the furthest point.', 'Using SWA armour as the CPC without checking it is big enough.'] }
    ] },
    { t: 'Harmonics, parallel cables and the CPC', b: [
      { tbl: { head: ['3rd harmonic in phase current', 'BS 7671 Appendix 4 approach (four- and five-core cables)'], rows: [
        ['0 to 15%', 'Size on phase current; no reduction'],
        ['15 to 33%', 'Size on phase current, with a reduction factor of 0.86'],
        ['33 to 45%', 'Size on neutral current, with a reduction factor of 0.86'],
        ['Over 45%', 'Size on neutral current; no reduction (factor 1.0)']] } },
      { ul: ['**Parallel cables** must be the same type, size, length and route so they share current equally. The device rating must not exceed the sum of their ratings.', '**Protective conductor (adiabatic equation):** S = √(I²t) ÷ k. I is the earth fault current, t the disconnection time and k a constant for the conductor and insulation (for example 143 for a copper CPC inside a 90 °C thermosetting cable, 115 for one inside a 70 °C PVC cable).', '**Steel armour as a CPC:** usual for SWA cables, but its k is lower and its resistance higher, so check both the adiabatic equation and Zs.'] },
      { ex: { t: 'Check a CPC', q: 'An earth fault current of 3 kA is cleared in 0.2 s. The CPC is copper inside a 90 °C thermosetting cable (k = 143). What minimum CPC size is needed?', s: ['S = √(3,000² × 0.2) ÷ 143', '= √1,800,000 ÷ 143 = 1,342 ÷ 143', '= 9.4 mm²'], a: 'At least 9.4 mm², so 10 mm² or larger.' } },
      { job: 'Cable calcs are usually done in software, but you will be asked to defend them. Be able to say why each correction factor was used and which check decided the final size.' },
      { check: { q: 'A circuit has 40% third harmonic in the phase current. What do you size the cable on?', o: ['The neutral current, with a 0.86 factor', 'The phase current, no reduction', 'The phase current, with a 0.86 factor', 'Half the phase current'], a: 0, why: '33 to 45% third harmonic: size on the neutral current with 0.86.' } }
    ] }
  ],
  recap: ['I_b → I_n ≥ I_b → I_t ≥ I_n ÷ (C_a C_g C_i C_c) → pick the cable.', 'Then voltage drop, Zs, CPC (adiabatic) and short-circuit withstand.', 'C_c = 0.725 for BS 3036 semi-enclosed fuses.', 'Voltage drop limits cover the whole route.', 'Harmonics: above 33% third harmonic, size on neutral current.', 'Parallel cables: same type, size, length, route.', 'Adiabatic: S = √(I²t) ÷ k.'],
  quiz: [
    { q: 'Correction factors are applied to...', o: ['the device rating I_n', 'the design current I_b only', 'the voltage drop', 'the fault current'], a: 0, why: 'I_t ≥ I_n ÷ (factors), so the cable is protected by the device.' },
    { q: 'I_n = 100 A, C_a = 0.94, C_g = 0.70. Required I_t?', o: ['152 A', '66 A', '100 A', '131 A'], a: 0, why: '100 ÷ (0.94 × 0.70) = 100 ÷ 0.658 = 152 A.' },
    { q: 'C_c = 0.725 applies when...', o: ['a BS 3036 semi-enclosed fuse protects the circuit', 'the cable is in thermal insulation', 'the ambient is 40 °C', 'cables are grouped'], a: 0, why: 'Semi-enclosed fuses need a bigger margin before they operate.' },
    { q: 'For a long sub-main, which check most often decides the cable size?', o: ['Voltage drop', 'Insulation colour', 'Grouping', 'The CPC'], a: 0, why: 'Voltage drop grows with length, so long runs often need a bigger cable than the current rating requires.' },
    { q: 'Third harmonic is 20% of phase current. BS 7671 Appendix 4 says...', o: ['size on phase current with a 0.86 factor', 'size on neutral current', 'no change', 'double the neutral'], a: 0, why: '15 to 33%: phase current with 0.86.' },
    { q: 'Earth fault current 2 kA for 0.4 s, k = 115. Minimum CPC?', o: ['11 mm² (so 16 mm²)', '4 mm²', '25 mm²', '1.5 mm²'], a: 0, why: '√(2,000² × 0.4) ÷ 115 = 1,265 ÷ 115 = 11 mm².' },
    { q: 'Cables in parallel must...', o: ['be the same type, size, length and route', 'be different sizes', 'be on different routes', 'share one CPC only'], a: 0, why: 'Otherwise they share current unequally and one may overload.' },
    { q: 'Maximum disconnection time for a distribution circuit in a TN system is...', o: ['5 s', '0.4 s', '0.2 s', '1 s'], a: 0, why: 'BS 7671: 5 s for distribution circuits and final circuits over 63 A (32 A fixed) in TN systems.' }
  ],
  cards: [['Required tabulated rating', 'I_t ≥ I_n ÷ (C_a × C_g × C_i × C_c)'], ['C_c', '0.725 for BS 3036 semi-enclosed fuses'], ['Order of checks', 'Current rating, voltage drop, Zs, CPC, short-circuit'], ['Harmonic sizing', '>33% 3rd harmonic: size on neutral current'], ['Adiabatic equation', 'S = √(I²t) ÷ k'], ['k values', '143: Cu CPC in 90 °C cable; 115: Cu CPC in 70 °C PVC cable'], ['Parallel cables', 'Same type, size, length and route']],
  gens: ['derate', 'adiabatic', 'vdrop3']
});

SPARK.addTopic({
  id: 'm13t4', mod: 'm13', title: 'Transformers in depth', mins: 22,
  intro: 'Losses and efficiency, voltage regulation, tap changers, running transformers in parallel, cooling and inrush, with worked numbers.',
  sections: [
    { t: 'Losses, efficiency and regulation', b: [
      { ul: ['**No-load (iron) loss P₀:** from magnetising the core. It is there whenever the transformer is energised, whatever the load.', '**Load (copper) loss P_k:** I²R in the windings. It goes with the square of the load: at half load it is a quarter of the full-load value.', 'In GB and the EU, Ecodesign rules set maximum losses for new transformers (Tier 2 since July 2021).'] },
      { f: 'Efficiency = output ÷ (output + P₀ + x² × P_k)', where: [['x', 'load as a fraction of rating'], ['P₀', 'no-load loss'], ['P_k', 'load loss at full load']], note: 'Efficiency is highest at the load where copper loss equals iron loss: x = √(P₀ ÷ P_k).' },
      { f: 'Regulation ≈ x × (ε_r cos φ + ε_x sin φ)', where: [['ε_r', 'resistance % = P_k ÷ S × 100'], ['ε_x', 'reactance % = √(u_k² − ε_r²)'], ['φ', 'load power factor angle']], note: 'Regulation is how much the output voltage falls from no load to load. It is worst at lagging power factor.' },
      { ex: { t: 'Efficiency and regulation', q: 'A 1,000 kVA transformer has P₀ = 1.1 kW, P_k = 9 kW and u_k = 5%. It supplies 800 kVA at 0.9 power factor lagging. Find the efficiency, the load for maximum efficiency and the regulation.', s: [
        'x = 0.8. Copper loss = 0.8² × 9 = 5.76 kW. Output = 800 × 0.9 = 720 kW',
        'Efficiency = 720 ÷ (720 + 1.1 + 5.76) = 99.06%',
        'Maximum efficiency at x = √(1.1 ÷ 9) = 0.35, so about 35% load',
        'ε_r = 9 ÷ 1,000 × 100 = 0.9%; ε_x = √(5² − 0.9²) = 4.92%',
        'sin φ = 0.436. Regulation = 0.8 × (0.9 × 0.9 + 4.92 × 0.436) = 0.8 × 2.95 = 2.4%'],
        a: 'Efficiency 99.1%, maximum efficiency at about 35% load, regulation about 2.4%.' } },
      { diff: 'It is the same trade-off as a power supply\u2019s fixed losses versus I²R losses. Distribution transformers spend most of their life lightly loaded, so low no-load loss matters a lot.' }
    ] },
    { t: 'Taps, parallel running and cooling', b: [
      { ul: ['**Off-circuit taps** on distribution transformers (often ±2.5% and ±5% steps on the HV winding) are set with the transformer de-energised, to suit the local voltage.', '**On-load tap changers (OLTC)** on primary transformers (e.g. 33/11 kV) change taps while on load, controlled by an automatic voltage control (AVC) relay, sometimes with line drop compensation.'] },
      { tbl: { head: ['To run transformers in parallel they need...', 'Why'], rows: [
        ['The same voltage ratio (and tap position)', 'Otherwise a circulating current flows between them, even with no load'],
        ['The same vector group (phase shift)', 'Different phase shifts mean a short circuit through the windings'],
        ['Similar impedance (u_k)', 'Load shares in inverse proportion to impedance; the lower-impedance unit takes more'],
        ['The same phase sequence', 'Otherwise phases are crossed']] } },
      { tbl: { head: ['Cooling code', 'Meaning'], rows: [
        ['ONAN', 'Oil natural, air natural: no pumps or fans'],
        ['ONAF', 'Oil natural, air forced: fans give a higher rating'],
        ['KNAN', 'As ONAN, but with a less flammable fluid (e.g. ester), useful indoors'],
        ['AN / AF (dry type)', 'Cast resin, air cooled, with or without fans']] } },
      { check: { q: 'Two transformers in parallel have u_k of 5% and 6%. Which takes more than its share of load?', o: ['The 5% one', 'The 6% one', 'They share equally', 'Neither, they cannot be paralleled'], a: 0, why: 'Load divides in inverse proportion to impedance, so the lower-impedance unit takes more.' } }
    ] },
    { t: 'Inrush, ageing and sizing', b: [
      { ul: ['**Inrush:** when switched on, a transformer can draw a short burst of magnetising current, often 8 to 12 × rated for distribution transformers, rich in 2nd harmonic. Protection must ride through it (differential relays use 2nd harmonic restraint).', '**Ageing:** insulation life depends on hot-spot temperature. For standard paper insulation (IEC 60076-7), the ageing rate roughly doubles for every 6 K rise in hot-spot temperature above the reference of 98 °C. Short overloads are fine; long hot ones eat life.', '**Sizing:** maximum demand plus growth, the transformer\u2019s cyclic rating, harmonic content (which adds losses), and N-1 needs if there are two units.'] },
      { job: 'Transformer questions come up in nearly every DNO and substation interview: losses and efficiency, why ratings are in kVA, parallel running conditions, and what the tap changer does.' },
      { check: { q: 'At what load fraction is a transformer with P₀ = 2 kW and P_k = 18 kW most efficient?', o: ['About 33%', 'About 11%', '100%', 'About 50%'], a: 0, why: '√(2 ÷ 18) = √0.111 = 0.33.' } }
    ] }
  ],
  recap: ['Iron loss P₀ is constant; copper loss goes with load squared.', 'Efficiency = out ÷ (out + P₀ + x² P_k); maximum at x = √(P₀ ÷ P_k).', 'Regulation ≈ x (ε_r cos φ + ε_x sin φ).', 'Off-circuit taps (±2.5%, ±5%) vs on-load tap changers with AVC.', 'Paralleling: same ratio, vector group, phase sequence; similar u_k.', 'ONAN, ONAF, KNAN, AN/AF.', 'Inrush 8 to 12 × with 2nd harmonic; ageing doubles per 6 K above 98 °C hot spot.'],
  quiz: [
    { q: 'At half load, a transformer\u2019s copper loss is what fraction of its full-load value?', o: ['A quarter', 'A half', 'The same', 'Double'], a: 0, why: 'Copper loss ∝ I², so 0.5² = 0.25.' },
    { q: 'P₀ = 1.5 kW, P_k = 12 kW, load 600 kW at 75% of rating. Copper loss?', o: ['6.75 kW', '9 kW', '12 kW', '1.5 kW'], a: 0, why: '0.75² × 12 = 0.5625 × 12 = 6.75 kW.' },
    { q: 'Which condition is essential for paralleling transformers?', o: ['The same vector group', 'The same kVA rating', 'The same manufacturer', 'The same age'], a: 0, why: 'Different phase shifts would short-circuit through the windings. Ratings can differ.' },
    { q: 'An on-load tap changer is controlled by...', o: ['an AVC relay', 'the DNO control room by hand only', 'a fuse', 'the customer'], a: 0, why: 'Automatic voltage control keeps the busbar voltage within a band.' },
    { q: 'u_k = 6%, ε_r = 1%. ε_x is about...', o: ['5.9%', '5%', '7%', '6%'], a: 0, why: '√(36 − 1) = √35 = 5.92%.' },
    { q: 'Transformer regulation is worst at...', o: ['lagging power factor', 'unity power factor', 'no load', 'leading power factor'], a: 0, why: 'At lagging pf the reactive term ε_x sin φ adds to the drop.' },
    { q: 'KNAN means...', o: ['a less flammable fluid (K class), natural cooling', 'forced oil cooling', 'dry type with fans', 'water cooled'], a: 0, why: 'K-class fluids such as esters have a high fire point.' },
    { q: 'Under IEC 60076-7, the insulation ageing rate roughly doubles for every...', o: ['6 K rise in hot-spot temperature', '1 K rise', '20 K rise', '10% overload'], a: 0, why: 'Relative ageing doubles about every 6 K above the 98 °C reference for standard paper.' }
  ],
  cards: [['Iron vs copper loss', 'P₀ constant; P_k × (load fraction)²'], ['Maximum efficiency', 'When copper loss = iron loss: x = √(P₀ ÷ P_k)'], ['Regulation', '≈ x (ε_r cos φ + ε_x sin φ)'], ['Paralleling conditions', 'Same ratio, vector group, phase sequence; similar u_k'], ['Tap changers', 'Off-circuit ±2.5/±5%; OLTC with AVC on primaries'], ['Cooling codes', 'ONAN, ONAF, KNAN, AN/AF'], ['Inrush', '≈8–12 × rated, rich in 2nd harmonic'], ['Ageing rule', 'Doubles per 6 K hot-spot rise above 98 °C']],
  gens: ['txeff', 'txreg', 'txmaxeff']
});
