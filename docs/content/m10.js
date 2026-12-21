/* Module file m10, shown in the app as Module 9: HV design and power quality.
   (Ids stay fixed so saved progress is safe; display order is the script order in index.html.) */
SPARK.addModule({ id: 'm10', n: 9, title: 'HV design and power quality', blurb: 'The topics energy companies care about: 11 and 33 kV design, substation earthing, harmonics, arc flash, and lightning and surge protection.' });

SPARK.addTopic({
  id: 'm10t1', mod: 'm10', title: 'HV networks and equipment (11 kV and 33 kV)', mins: 16,
  intro: 'How HV distribution is designed: switchgear ratings, cables, customer substations and the rules that apply.',
  sections: [
    { t: 'HV in the UK', b: [
      { ul: ['In UK distribution, **HV** usually means 6.6 kV, 11 kV, 20 kV or 33 kV. **EHV** means 66 kV and 132 kV.', 'The **ESQCR** (Electricity Safety, Quality and Continuity Regulations 2002) set the supply limits: LV must stay within 230 V +10% / −6%, and HV below 132 kV within **±6%** of nominal (132 kV and above: ±10%).', 'Most 11 kV networks are **open rings** of RMUs fed from primary substations (33/11 kV), so a faulty section can be switched out and supply restored from the other end.'] },
      { an: 'An open ring is like a loop of road with one bridge deliberately closed. If a crash blocks one side, open the closed bridge and everyone gets home the other way.' }
    ] },
    { t: 'Switchgear ratings', b: [
      { tbl: { head: ['Rating', 'Meaning', 'Typical 11 kV value'], rows: [
        ['Rated voltage', 'Highest system voltage the kit is designed for', '12 kV'],
        ['Rated normal current', 'Continuous current', '630 A for an RMU'],
        ['Short-time withstand', 'Fault current it can carry for a set time without damage', '20 kA for 3 s (older kit 13.1 or 16 kA)'],
        ['Making capacity', 'Peak current when closing onto a fault', '2.5 × the RMS rating (50 Hz)'],
        ['Internal arc classification (IAC)', 'Tested to keep an internal arc away from people (IEC 62271-200)', 'e.g. IAC AFL 20 kA 1 s']] } },
      { f: 'Fault current (kA) = fault level (MVA) ÷ (√3 × voltage (kV))' },
      { ex: { t: 'Design fault level', q: '11 kV networks are often designed for a fault level of 250 MVA. What current is that?', s: ['I = 250 ÷ (1.732 × 11)', '= 250 ÷ 19.05', '= 13.1 kA'], a: '13.1 kA, which is why older 11 kV switchgear is rated 13.1 kA' } },
      { job: 'Before adding generation (especially rotating machines), the DNO checks the extra fault current does not push any switchgear above its rating. Fault level headroom often limits new connections.' }
    ] },
    { t: 'HV cables', b: [
      { ul: ['Modern 11 and 33 kV cables are **XLPE** insulated with a copper wire **screen** that carries earth fault current and keeps the electric field inside the insulation.', 'Three-core cables are common at 11 kV. Single-core cables are used for big currents and are common at 33 kV and above.', '**Screen bonding** for single-core cables: bonding both ends lets circulating currents flow (extra heat); **single-point bonding** or **cross-bonding** stops them but needs sheath voltage limiters.', 'The screen must be able to carry the earth fault current for the protection clearance time, so screen size is part of the design.'] },
      { warn: 'HV cable insulation stores charge. After isolation, HV cables must be discharged and earthed before work. Never touch an HV conductor that has not been proved dead and earthed under a permit.' }
    ] },
    { t: 'Customer HV substations', b: [
      { ul: ['A large site (roughly above 1 MVA) often takes an **HV supply**: the DNO\u2019s RMU and metering, then the customer\u2019s own switchgear and transformers.', 'Transformers are typically **500 kVA to 2 MVA, 11/0.433 kV, Dyn11**. Small ones are often protected by fuses in a fuse-switch; larger ones by a circuit breaker with a relay.', 'The customer becomes responsible for **HV operation and safety**: an authorised person, permits to work and maintenance, under the Electricity at Work Regulations.'] },
      { diff: 'At HV, the protection relay is a small embedded computer. Many DNO RMUs use self-powered relays that run from the CTs themselves, with no battery, which is a neat bit of electronics.' },
      { check: { q: 'What is the ESQCR voltage limit for 11 kV supplies?', o: ['±1%', '±6%', '+10% / −6%', '±10%'], a: 1, why: 'HV below 132 kV: ±6%. LV: +10% / −6%.' } }
    ] }
  ],
  recap: ['UK HV distribution: 6.6, 11, 20, 33 kV; EHV 66 and 132 kV.', 'ESQCR: HV (below 132 kV) ±6%, LV +10% / −6%.', '11 kV is usually run as open rings of RMUs.', 'I (kA) = MVA ÷ (√3 × kV); 250 MVA at 11 kV = 13.1 kA.', 'Switchgear: rated voltage, normal current, short-time withstand (e.g. 20 kA 3 s), making capacity, IAC.', 'HV cables: XLPE with copper screen; screen bonding matters for single-core.', 'Customer HV sites take on HV operation and safety duties.'],
  quiz: [
    { q: 'In UK distribution, "EHV" usually means...', o: ['400 V', '11 kV', '66 and 132 kV', '400 kV only'], a: 2, why: 'HV is up to 33 kV; 66 kV and 132 kV are EHV in DNO terms.' },
    { q: 'A 350 MVA fault level at 33 kV is about...', o: ['3.5 kA', '6.1 kA', '10.6 kA', '18.4 kA'], a: 1, why: '350 ÷ (1.732 × 33) = 6.12 kA.' },
    { q: 'Why are 11 kV networks run as open rings?', o: ['To save copper', 'So supply can be restored from the other end after a fault, while keeping protection simple', 'Because closed rings are illegal', 'To raise fault levels'], a: 1, why: 'An open ring behaves like two radial feeders but can be re-fed by closing the open point.' },
    { q: 'The short-time withstand rating of switchgear is...', o: ['its continuous current', 'the fault current it can carry for a stated time without damage', 'its voltage rating', 'its weight'], a: 1, why: 'For example 20 kA for 3 s.' },
    { q: 'Making capacity at 50 Hz is typically about how many times the RMS short-circuit rating?', o: ['1.0', '1.41', '2.5', '10'], a: 2, why: 'IEC switchgear uses 2.5 × the RMS rating for 50 Hz to cover the asymmetric first peak.' },
    { q: 'The copper screen on an HV cable...', o: ['is only for looks', 'carries earth fault current and contains the electric field', 'carries the load current', 'stops water'], a: 1, why: 'Screens must be sized for the earth fault current and clearance time.' },
    { q: 'Bonding single-core cable screens at both ends causes...', o: ['no effect', 'circulating currents and extra heat', 'lower fault level', 'higher voltage'], a: 1, why: 'Single-point or cross-bonding avoids circulating currents.' },
    { q: 'A typical customer transformer is...', o: ['11/0.433 kV, Dyn11', '33/11 kV, YNd1', '400/132 kV', '230/12 V'], a: 0, why: 'Dyn11 gives a neutral on the LV side and blocks zero-sequence current.' },
    { q: 'IAC (internal arc classification) tells you...', o: ['the switchgear has been tested to protect people from an internal arc', 'the colour of the panel', 'its IP rating', 'its noise level'], a: 0, why: 'Tested to IEC 62271-200, e.g. IAC AFL 20 kA 1 s.' }
  ],
  cards: [['UK HV / EHV', 'HV: 6.6 to 33 kV. EHV: 66 and 132 kV.'], ['ESQCR HV limit', '±6% (below 132 kV)'], ['MVA to kA', 'I = MVA ÷ (√3 × kV)'], ['250 MVA at 11 kV', '13.1 kA'], ['Switchgear short-time rating', 'Fault current it can carry for a set time, e.g. 20 kA 3 s'], ['Making capacity', '2.5 × RMS rating at 50 Hz'], ['HV cable screen', 'Carries earth fault current; contains the electric field']],
  gens: ['mva2ka']
});

SPARK.addTopic({
  id: 'm10t2', mod: 'm10', title: 'Substation earthing: EPR, touch and step voltage', mins: 15,
  intro: 'What happens to the ground when an HV earth fault flows, and how earthing is designed to keep people safe.',
  sections: [
    { t: 'Earth potential rise', b: [
      'When an HV earth fault happens, fault current flows into the ground through the substation earth electrode. The electrode resistance makes the whole earthing system rise in voltage compared with "true" (remote) earth.',
      { f: 'EPR = I_E × R_E', where: [['EPR', 'earth potential rise (V)'], ['I_E', 'the part of the fault current that flows into the ground through this electrode (A)'], ['R_E', 'resistance of the earthing system to remote earth (Ω)']] },
      { ex: { t: 'An 11 kV substation', q: 'An 11 kV earth fault drives 1,000 A into the ground through an electrode of 0.8 Ω. Find the EPR.', s: ['EPR = 1,000 × 0.8', '= 800 V'], a: '800 V. That is a high EPR, so the HV and LV earths would normally be kept apart' } },
      { an: 'Drop a stone in a pond: the water level is highest where it lands and spreads out in rings. The ground voltage around a faulted substation spreads out in the same way, highest at the electrode.' }
    ] },
    { t: 'Touch and step voltage', b: [
      { ul: ['**Touch voltage:** the difference between a metal part someone touches and the ground they stand on, about 1 m away.', '**Step voltage:** the difference between their two feet, about 1 m apart.', 'Permissible limits depend on how fast the fault is cleared: the faster it clears, the higher the voltage the body can survive. UK design follows **ENA TS 41-24** (based on BS EN 50522).', 'For a 1 s clearance time, ENA TS 41-24 gives a permissible touch voltage of about **233 V** for a person in shoes on soil or concrete.'] },
      { ul: ['**Grading:** buried rings or mesh around the substation make the ground surface rise with the equipment, so touch voltage falls.', '**Chippings** (a layer of crushed stone) add resistance under people\u2019s feet.', '**Transferred potential:** metal pipes, cable sheaths and fences can carry the EPR far outside the site.'] },
      { warn: 'An EPR of a few hundred volts can appear on any metal connected to the substation earth, including LV neutral and earth conductors leaving the site. That is why combining HV and LV earths needs a calculation, not a guess.' }
    ] },
    { t: 'Combining HV and LV earths', b: [
      { ul: ['At an 11 kV/LV substation, if the HV and LV earths are **combined**, the EPR appears on every customer\u2019s LV earth terminal.', 'They may be combined only if the EPR is low enough, compared with the permissible touch voltage. Many DNOs use about **430 V** as the limit where the LV network is a large PME network (which spreads the voltage out); otherwise the limit is lower.', 'Above the limit, the earths are **segregated**: a separate LV earth electrode is placed away from the HV one.', 'A site with EPR above **430 V** is normally called a **"hot site"** for telecoms purposes (ENA EREC S36; the exact threshold depends on the case, so check the current issue), so BT and other operators need special protection on their lines.'] },
      { job: 'Earthing design for a new substation: measure soil resistivity on site (Wenner four-probe test), model the electrode, calculate EPR, touch and step voltages, then decide whether to combine or segregate.' }
    ] },
    { t: 'Earth electrodes', b: [
      { f: 'Rod resistance R ≈ ρ ÷ (2πL) × (ln(8L ÷ d) − 1)', where: [['ρ', 'soil resistivity (Ωm)'], ['L', 'rod length (m)'], ['d', 'rod diameter (m)']] },
      { ex: { t: 'A single rod', q: 'A 2.4 m rod, 16 mm diameter, in soil of 100 Ωm. Find its resistance.', s: ['8L ÷ d = 8 × 2.4 ÷ 0.016 = 1,200', 'ln(1,200) − 1 = 7.09 − 1 = 6.09', 'ρ ÷ (2πL) = 100 ÷ 15.08 = 6.63', 'R = 6.63 × 6.09 = 40.4 Ω'], a: 'About 40 Ω: far too high for an HV substation on its own' } },
      { ul: ['Resistance falls with **longer** rods much more than with fatter ones (L is outside the log, d is inside).', 'Rods in parallel help, but only if spaced at least about their own length apart.', 'Soil resistivity varies hugely: from about 10 Ωm (wet clay) to thousands of Ωm (rock or dry sand).'] },
      { diff: 'Grounding in electronics is about a clean reference for signals. Earthing here is about where fault energy goes and what voltages people can touch. Same word, different job.' },
      { check: { q: 'Doubling the length of an earth rod mainly...', o: ['doubles its resistance', 'roughly halves its resistance', 'has no effect', 'only changes its diameter'], a: 1, why: 'R is roughly proportional to ρ ÷ L, because L is outside the log term.' } }
    ] }
  ],
  recap: ['EPR = I_E × R_E.', 'Touch: hand to feet. Step: foot to foot.', 'Limits depend on clearance time (ENA TS 41-24); about 233 V touch at 1 s in shoes.', 'Combine HV and LV earths only if EPR is low enough (often about 430 V with a large PME network); otherwise segregate.', 'Over 430 V is a telecoms "hot site".', 'Rod R ≈ ρ/(2πL) × (ln(8L/d) − 1): length matters more than diameter.'],
  quiz: [
    { q: 'EPR stands for...', o: ['Earth potential rise', 'Electrical protection relay', 'Earth path resistance', 'Emergency power rating'], a: 0, why: 'The voltage rise of an earthing system during an earth fault.' },
    { q: '2,000 A flows into a 0.25 Ω electrode. EPR?', o: ['50 V', '500 V', '800 V', '8 kV'], a: 1, why: '2,000 × 0.25 = 500 V.' },
    { q: 'Touch voltage is measured between...', o: ['two feet', 'a touched metal part and the feet', 'two phases', 'line and neutral'], a: 1, why: 'Step voltage is between the feet.' },
    { q: 'Faster fault clearance allows...', o: ['lower permissible touch voltage', 'higher permissible touch voltage', 'no change', 'only step voltage changes'], a: 1, why: 'The body can survive a higher voltage for a shorter time.' },
    { q: 'Which UK document sets substation earthing design rules?', o: ['G98', 'ENA TS 41-24', 'BS 5839', 'IEC 61850'], a: 1, why: 'ENA TS 41-24, based on BS EN 50522.' },
    { q: 'If EPR is too high to combine HV and LV earths, you...', o: ['combine them anyway', 'segregate them with a separate LV electrode', 'remove the earth', 'raise the voltage'], a: 1, why: 'Separation stops the EPR reaching customers\u2019 earth terminals.' },
    { q: 'A "hot site" (telecoms) has an EPR above about...', o: ['50 V', '120 V', '430 V', '11 kV'], a: 2, why: 'ENA EREC S36 uses 430 V.' },
    { q: 'Soil resistivity is usually measured with...', o: ['an insulation tester', 'the Wenner four-probe method', 'a clamp meter', 'a thermometer'], a: 1, why: 'Four probes in a line at equal spacing.' },
    { q: 'A layer of chippings on a substation floor...', o: ['looks tidy only', 'adds resistance under people\u2019s feet, reducing shock current', 'lowers EPR', 'raises fault level'], a: 1, why: 'Higher contact resistance means less current through the body.' },
    { q: 'Transferred potential is...', o: ['EPR carried outside the site by metal pipes, sheaths or fences', 'a type of relay', 'voltage drop in a cable', 'a transformer tap'], a: 0, why: 'It can expose people far from the substation.' }
  ],
  cards: [['EPR', 'I_E × R_E'], ['Touch vs step voltage', 'Touch: hand to feet. Step: foot to foot (1 m).'], ['UK earthing standard', 'ENA TS 41-24 (based on BS EN 50522)'], ['Permissible touch at 1 s (shoes)', 'About 233 V'], ['Hot site', 'EPR > 430 V (ENA EREC S36)'], ['Combine HV and LV earths?', 'Only if EPR is low enough (often ≤ 430 V with large PME network)'], ['Rod resistance', 'ρ/(2πL) × (ln(8L/d) − 1)']],
  gens: ['epr', 'rodres']
});

SPARK.addTopic({
  id: 'm10t3', mod: 'm10', title: 'Harmonics and power quality', mins: 16,
  intro: 'Where harmonics come from, what they damage, the UK limits, and how to fix them. Plus dips, flicker and unbalance.',
  sections: [
    { t: 'What harmonics are', b: [
      'Non-linear loads draw current in pulses instead of smooth sine waves. Any repeating waveform can be split into a 50 Hz **fundamental** plus **harmonics** at whole multiples: 150 Hz (3rd), 250 Hz (5th), 350 Hz (7th) and so on.',
      { tbl: { head: ['Source', 'Main harmonics'], rows: [
        ['Single-phase rectifier loads (LED drivers, PCs, chargers)', '3rd, 5th, 7th, 9th... (3rd is large)'],
        ['Six-pulse drives and rectifiers (most VSDs)', '5th, 7th, 11th, 13th (h = 6k ± 1)'],
        ['Twelve-pulse rectifiers', '11th, 13th, 23rd, 25th (h = 12k ± 1)']] } },
      { f: 'THD = √(I₂² + I₃² + I₄² + ...) ÷ I₁ × 100%', where: [['THD', 'total harmonic distortion'], ['I₁', 'fundamental (50 Hz) current'], ['I_h', 'harmonic currents']] },
      { ex: { t: 'Drive current THD', q: 'A drive draws 100 A fundamental, with 30 A at the 5th, 20 A at the 7th and 8 A at the 11th harmonic. Find the current THD.', s: ['√(30² + 20² + 8²) = √(900 + 400 + 64) = √1,364 = 36.9 A', 'THD = 36.9 ÷ 100 × 100 = 36.9%'], a: 'About 37%' } },
      { diff: 'This is a Fourier series, exactly what you learned for signals. An SMPS input stage is a textbook harmonic source; power factor correction (PFC) front ends exist to fix it.' }
    ] },
    { t: 'What harmonics damage', b: [
      { ul: ['**Neutral overheating:** triplen harmonics (3rd, 9th, 15th...) from the three phases are **in phase**, so they **add** in the neutral instead of cancelling. The neutral can carry more current than the phases.', '**Transformer and cable heating:** extra losses mean derating (or K-rated transformers).', '**Capacitor resonance:** PFC capacitors and the supply inductance form a resonant circuit. If it is tuned near a harmonic, currents and voltages are magnified.', '**Nuisance tripping**, meter errors, overheating motors, and interference.'] },
      { f: 'Neutral current from 3rd harmonic (balanced) = 3 × I₃ per phase' },
      { f: 'Resonant harmonic order h ≈ √(S_sc ÷ Q_c)', where: [['S_sc', 'fault level at the capacitor (MVA)'], ['Q_c', 'capacitor bank size (Mvar)']] },
      { ex: { t: 'Will the PFC bank resonate?', q: 'A 400 kvar capacitor bank is fitted where the fault level is 20 MVA. Near which harmonic does it resonate?', s: ['h = √(20 ÷ 0.4) = √50', '= 7.07'], a: 'Near the 7th harmonic, which drives produce. Use a detuned bank (with series reactors) instead' } }
    ] },
    { t: 'Limits and fixes', b: [
      { ul: ['In the UK, DNOs assess harmonic emissions from larger connections against **EREC G5** (issue 5, 2020). Equipment standards (e.g. BS EN 61000-3-2 and 61000-3-12) cover individual products.', 'Other UK power quality documents: **EREC P28** (flicker and voltage steps) and **EREC P29** (voltage unbalance).'] },
      { tbl: { head: ['Fix', 'How it works'], rows: [
        ['Line reactors or DC chokes', 'Smooth the drive\u2019s input current; cheap, cut THD a lot'],
        ['12- or 18-pulse drives', 'Phase-shifting transformers cancel the 5th and 7th'],
        ['Passive (tuned) filters', 'LC traps tuned to a harmonic give it a low-impedance path'],
        ['Active filters', 'Power electronics inject equal and opposite harmonic currents'],
        ['Active front end (AFE) drives', 'Draw nearly sinusoidal current'],
        ['Detuned PFC', 'Series reactors shift resonance below the 5th (typically about 189 Hz, p = 7%)']] } }
    ] },
    { t: 'Other power quality problems', b: [
      { ul: ['**Voltage dips (sags):** short drops, usually from faults elsewhere on the network. They can trip drives and contactors.', '**Flicker:** rapid voltage changes from welders, arc furnaces or large motor starts that make lights flicker visibly. Measured as P_st and P_lt.', '**Unbalance:** unequal phase voltages, which heat motors (negative sequence).', '**Transients:** fast spikes from switching or lightning; handled by surge protection.'] },
      { job: 'A typical power quality task: a customer\u2019s drives keep tripping. You log voltage and current with a power quality analyser for a week, find dips and harmonics, then recommend fixes such as ride-through settings, filters or a detuned PFC bank.' },
      { check: { q: 'Each phase carries 20 A of balanced 3rd harmonic current. What 3rd harmonic current flows in the neutral?', o: ['0 A', '20 A', '34.6 A', '60 A'], a: 3, why: 'Triplen harmonics add in the neutral: 3 × 20 = 60 A.' } }
    ] }
  ],
  recap: ['Harmonics are multiples of 50 Hz from non-linear loads.', 'Six-pulse drives: 5th, 7th, 11th, 13th (6k ± 1).', 'THD = √(sum of I_h²) ÷ I₁.', 'Triplens add in the neutral: 3 × I₃.', 'PFC resonance at h ≈ √(S_sc ÷ Q_c); use detuned banks.', 'UK: EREC G5 (harmonics), P28 (flicker), P29 (unbalance).', 'Fixes: reactors, multi-pulse, passive or active filters, AFE drives.'],
  quiz: [
    { q: 'The 5th harmonic on a 50 Hz system is at...', o: ['55 Hz', '100 Hz', '250 Hz', '500 Hz'], a: 2, why: '5 × 50 = 250 Hz.' },
    { q: 'A six-pulse drive mainly produces which harmonics?', o: ['2nd and 4th', '3rd and 9th', '5th, 7th, 11th, 13th', 'Only the 3rd'], a: 2, why: 'h = 6k ± 1.' },
    { q: 'Why can a neutral carry more current than the phases?', o: ['Triplen harmonics add in the neutral', 'Neutrals have higher resistance', 'Because of power factor', 'It cannot'], a: 0, why: '3rd, 9th, 15th harmonics are in phase across the three phases.' },
    { q: 'I₁ = 50 A, I₅ = 15 A, I₇ = 8 A. Current THD?', o: ['17%', '34%', '46%', '23%'], a: 1, why: '√(225 + 64) = 17.0 A; 17 ÷ 50 = 34%.' },
    { q: 'Fault level 15 MVA, capacitor bank 0.6 Mvar. Resonant harmonic order?', o: ['3', '5', '7', '25'], a: 1, why: '√(15 ÷ 0.6) = √25 = 5: right on the 5th harmonic, a bad design.' },
    { q: 'A detuned PFC bank includes...', o: ['series reactors', 'extra fuses', 'surge arresters', 'a VSD'], a: 0, why: 'The reactors tune resonance below the 5th harmonic.' },
    { q: 'Which UK document covers harmonic limits for connections?', o: ['G98', 'EREC G5', 'BS 5266', 'P29'], a: 1, why: 'G5 is harmonics; P28 flicker; P29 unbalance.' },
    { q: 'Flicker is mostly caused by...', o: ['rapid load changes like welders and arc furnaces', 'steady lighting loads', 'cable size', 'earthing'], a: 0, why: 'Fast voltage fluctuations make lights visibly flicker.' },
    { q: 'An active harmonic filter...', o: ['is a passive LC circuit', 'injects equal and opposite harmonic currents', 'raises THD', 'is a fuse'], a: 1, why: 'It measures the load\u2019s harmonics and cancels them with power electronics.' },
    { q: 'Most voltage dips are caused by...', o: ['faults elsewhere on the network', 'too much solar', 'lighting', 'earth rods'], a: 0, why: 'A fault pulls voltage down across a wide area until it clears.' }
  ],
  cards: [['THD', '√(I₂² + I₃² + ...) ÷ I₁'], ['Six-pulse harmonics', '6k ± 1: 5, 7, 11, 13...'], ['Triplens in the neutral', 'Add: neutral I₃ = 3 × phase I₃'], ['PFC resonance', 'h ≈ √(S_sc ÷ Q_c)'], ['UK PQ documents', 'G5 harmonics; P28 flicker; P29 unbalance'], ['Detuned PFC', 'Series reactors; resonance below the 5th (~189 Hz, 7%)'], ['Harmonic fixes', 'Reactors, 12/18-pulse, passive/active filters, AFE drives']],
  gens: ['thd', 'hres', 'triplen']
});

SPARK.addTopic({
  id: 'm10t4', mod: 'm10', title: 'Arc flash', mins: 13,
  intro: 'Why an arc fault is so dangerous, how incident energy is worked out, and how designers reduce it.',
  sections: [
    { t: 'What an arc flash is', b: [
      'An arc flash is a fault through the air between conductors. The arc reaches thousands of degrees, vaporises copper, and releases a blast of heat, light, pressure and molten metal.',
      { ul: ['Causes: dropped tools, racking breakers, dust, damp, failed insulation, animals, or working live.', 'It can cause severe burns several metres away, and the pressure wave can throw people and burst doors.'] },
      { ul: ['**Incident energy** is the heat that reaches a person, in **cal/cm²**.', 'About **1.2 cal/cm²** gives the onset of a second-degree burn on bare skin.', 'The **arc flash boundary** is the distance at which the incident energy falls to 1.2 cal/cm².'] },
      { an: 'Like standing near a bonfire that flares for a fraction of a second: how badly you are burned depends on how big it is, how long it lasts and how close you stand.' }
    ] },
    { t: 'Working out incident energy', b: [
      { ul: ['The usual method is **IEEE 1584-2018**. Inputs: system voltage, bolted fault current, **arcing time** (set by protection), electrode gap and arrangement, enclosure size, and working distance.', 'Incident energy is roughly **proportional to arcing time**: halve the clearance time and you halve the energy.', 'It falls quickly with distance, so working distance (often 455 mm for LV switchgear) matters a lot.'] },
      { f: 'E₂ ≈ E₁ × (t₂ ÷ t₁)', note: 'For the same fault current, distance and equipment, incident energy scales with arcing time.' },
      { ex: { t: 'Faster protection', q: 'A study gives 12 cal/cm² with a clearance time of 0.3 s. A maintenance switch makes the breaker trip in 0.08 s. Estimate the new incident energy.', s: ['E₂ = 12 × (0.08 ÷ 0.3)', '= 3.2 cal/cm²'], a: 'About 3.2 cal/cm²' } },
      { warn: 'Lower fault current is not always safer. If the arc current falls below the instantaneous trip, the breaker may take much longer, giving **more** incident energy. Studies check both maximum and minimum fault conditions.' }
    ] },
    { t: 'Reducing the risk', b: [
      { ol: ['**Don\u2019t work live.** In GB, the Electricity at Work Regulations (Reg 14) allow live work only when it is unreasonable for the equipment to be dead, it is reasonable to work on it live, and suitable precautions are taken.', '**Faster protection:** maintenance mode switches, zone-selective interlocking, bus differential, or **arc flash relays** that see the light and trip in a few milliseconds.', '**Distance:** remote racking and remote switching.', '**Better equipment:** arc-resistant switchgear tested to **IEC 62271-200 (IAC)** or IEC TR 61641 for LV.', '**PPE** as the last line: arc-rated clothing chosen for the calculated energy.'] },
      { tbl: { head: ['NFPA 70E PPE category (US, widely used as a guide)', 'Minimum arc rating'], rows: [['1', '4 cal/cm²'], ['2', '8 cal/cm²'], ['3', '25 cal/cm²'], ['4', '40 cal/cm²']] } },
      { diff: 'Arc flash relays use optical sensors and fast logic: light plus overcurrent within a few milliseconds. It is a direct application of sensor and embedded design.' },
      { job: 'Arc flash studies are now common in industrial, data centre and utility work: model the network in ETAP or similar, calculate incident energy at every board, label the equipment, and recommend protection changes.' },
      { check: { q: 'The arc flash boundary is where incident energy falls to...', o: ['0 cal/cm²', '1.2 cal/cm²', '8 cal/cm²', '40 cal/cm²'], a: 1, why: '1.2 cal/cm² is about the onset of a second-degree burn.' } }
    ] }
  ],
  recap: ['Arc flash: heat, light, pressure and molten metal from an arcing fault.', 'Incident energy in cal/cm²; 1.2 cal/cm² is the onset of a second-degree burn.', 'IEEE 1584-2018 is the usual calculation method.', 'Energy is roughly proportional to arcing time; it falls fast with distance.', 'Lower fault current can mean slower trips and more energy.', 'Reduce it: work dead, faster protection, distance, arc-resistant kit, then PPE.'],
  quiz: [
    { q: 'Incident energy is measured in...', o: ['kA', 'cal/cm²', 'V/m', 'kW'], a: 1, why: 'Calories per square centimetre at the working distance.' },
    { q: 'The usual calculation method for arc flash incident energy is...', o: ['IEC 60909', 'IEEE 1584-2018', 'BS 7671 Appendix 4', 'G99'], a: 1, why: 'IEEE 1584 was updated in 2018 with a new empirical model.' },
    { q: 'Halving the protection clearance time roughly...', o: ['doubles incident energy', 'halves incident energy', 'has no effect', 'quarters it'], a: 1, why: 'Incident energy is roughly proportional to arcing time.' },
    { q: 'Why can a lower fault current give a higher incident energy?', o: ['It cannot', 'The breaker may trip much more slowly', 'Arcs are hotter at low current', 'Voltage rises'], a: 1, why: 'Below the instantaneous setting, a breaker may take seconds instead of milliseconds.' },
    { q: 'An arc flash relay detects...', o: ['light (and usually overcurrent)', 'smell', 'vibration only', 'frequency'], a: 0, why: 'Light sensors plus current give a trip in a few milliseconds.' },
    { q: 'NFPA 70E PPE category 2 needs a minimum arc rating of...', o: ['1.2 cal/cm²', '4 cal/cm²', '8 cal/cm²', '40 cal/cm²'], a: 2, why: '1: 4, 2: 8, 3: 25, 4: 40 cal/cm².' },
    { q: 'The first choice for controlling arc flash risk is...', o: ['better PPE', 'working dead', 'labels', 'thicker cables'], a: 1, why: 'PPE is the last line of defence; EAWR Reg 14 restricts live work.' },
    { q: 'A study gives 20 cal/cm² at 0.5 s. With a 0.1 s trip, estimate the energy.', o: ['2 cal/cm²', '4 cal/cm²', '10 cal/cm²', '100 cal/cm²'], a: 1, why: '20 × (0.1 ÷ 0.5) = 4 cal/cm².' }
  ],
  cards: [['Incident energy units', 'cal/cm²'], ['Second-degree burn onset', 'About 1.2 cal/cm²'], ['Arc flash boundary', 'Distance where energy = 1.2 cal/cm²'], ['Arc flash method', 'IEEE 1584-2018'], ['Energy vs time', 'Roughly proportional to arcing time'], ['NFPA 70E PPE categories', '1: 4, 2: 8, 3: 25, 4: 40 cal/cm²'], ['Arc-resistant switchgear', 'IEC 62271-200 IAC (HV); IEC TR 61641 (LV)']],
  gens: ['arct']
});

SPARK.addTopic({
  id: 'm10t5', mod: 'm10', title: 'Lightning and surge protection', mins: 13,
  intro: 'Protecting structures from lightning strikes (BS EN 62305) and installations from surges (BS 7671 Sections 443 and 534).',
  sections: [
    { t: 'Lightning protection systems (BS EN 62305)', b: [
      { ul: ['BS EN 62305 has four parts: **1** general principles, **2** risk assessment, **3** physical damage to structures and life hazard, **4** electrical and electronic systems.', 'Part 2 risk assessment decides whether protection is needed and at which **lightning protection level (LPL)**, from I (strictest) to IV.', 'A structural system has **air terminations** (on the roof), **down conductors**, and an **earth termination**. The standard recommends an earth resistance of about **10 Ω** or less.'] },
      { tbl: { head: ['Class of LPS', 'Rolling sphere radius', 'Mesh size', 'Typical down conductor spacing'], rows: [['I', '20 m', '5 × 5 m', '10 m'], ['II', '30 m', '10 × 10 m', '10 m'], ['III', '45 m', '15 × 15 m', '15 m'], ['IV', '60 m', '20 × 20 m', '20 m']] } },
      { an: 'The **rolling sphere** method: imagine rolling a giant ball over the building. Anywhere the ball touches could be struck, so it needs an air termination. A smaller ball (Class I) reaches more places, so it protects more.' }
    ] },
    { t: 'Surges and SPDs', b: [
      { ul: ['Surges (transient overvoltages) come from lightning strikes nearby or on incoming lines, and from switching large loads. They damage electronics and insulation.', '**SPDs** (surge protective devices) divert the surge to earth and clamp the voltage.'] },
      { tbl: { head: ['SPD type', 'Where', 'Tested with'], rows: [['Type 1', 'Origin of buildings with a lightning protection system or overhead supply', '10/350 µs (direct lightning current)'], ['Type 2', 'Distribution boards', '8/20 µs (induced surges)'], ['Type 3', 'Near sensitive equipment', 'Combination wave']] } },
      { ul: ['**BS 7671 Section 443** decides when surge protection is needed. It is required where a surge could cause serious injury or loss of life, interrupt public services, damage cultural heritage, disrupt commercial or industrial activity, or affect many people at once. Otherwise a risk assessment is used, and if no risk assessment is done, SPDs must be fitted.', '**Section 534** covers choosing and installing SPDs, including the **voltage protection level (U_p)**.', 'Keep SPD connecting leads **short and straight** (ideally under 0.5 m in total): each metre of lead adds roughly 1 kV of extra voltage during a fast surge.'] },
      { diff: 'You have used TVS diodes and MOVs on PCBs. Mains SPDs are the same idea scaled up: MOVs and spark gaps rated for kA surge currents.' },
      { job: 'For a new building you might do the BS EN 62305-2 risk assessment, specify the LPS class, coordinate Type 1 and Type 2 SPDs, and include earthing and bonding of the LPS to the main earthing terminal.' },
      { check: { q: 'Which SPD type is tested with a 10/350 µs waveform for direct lightning current?', o: ['Type 1', 'Type 2', 'Type 3', 'All of them'], a: 0, why: 'Type 1 at the origin when there is an LPS or overhead supply; Type 2 uses 8/20 µs.' } }
    ] }
  ],
  recap: ['BS EN 62305 parts 1 to 4; Part 2 is risk assessment.', 'LPS: air terminations, down conductors, earth termination (about 10 Ω or less).', 'Rolling sphere radius: 20, 30, 45, 60 m for Classes I to IV.', 'SPDs: Type 1 (10/350 µs), Type 2 (8/20 µs), Type 3 near equipment.', 'BS 7671 Section 443: when SPDs are needed; Section 534: selection.', 'Keep SPD leads short (under 0.5 m total).'],
  quiz: [
    { q: 'Which part of BS EN 62305 covers risk assessment?', o: ['Part 1', 'Part 2', 'Part 3', 'Part 4'], a: 1, why: 'Part 2 is risk management.' },
    { q: 'Rolling sphere radius for a Class I LPS is...', o: ['20 m', '30 m', '45 m', '60 m'], a: 0, why: 'I: 20, II: 30, III: 45, IV: 60 m.' },
    { q: 'Mesh size for a Class III LPS is...', o: ['5 × 5 m', '10 × 10 m', '15 × 15 m', '20 × 20 m'], a: 2, why: 'I: 5, II: 10, III: 15, IV: 20 m.' },
    { q: 'A Type 2 SPD is typically installed...', o: ['at distribution boards', 'on the roof', 'inside the transformer', 'in the meter only'], a: 0, why: 'Type 2 handles induced surges at boards.' },
    { q: 'Which section of BS 7671 decides when surge protection is required?', o: ['Section 411', 'Section 443', 'Section 712', 'Section 722'], a: 1, why: 'Section 443; Section 534 covers selection and installation.' },
    { q: 'Why keep SPD connecting leads short?', o: ['To save copper', 'Lead inductance adds voltage during a fast surge', 'For neatness only', 'To lower earth resistance'], a: 1, why: 'About 1 kV per metre during a lightning surge adds to the let-through voltage.' },
    { q: 'The recommended earth termination resistance for an LPS is about...', o: ['0.1 Ω', '10 Ω or less', '200 Ω', '1 kΩ'], a: 1, why: 'BS EN 62305-3 recommends around 10 Ω.' },
    { q: 'U_p of an SPD is its...', o: ['voltage protection level (clamping voltage)', 'power rating', 'current rating', 'response time'], a: 0, why: 'It must be lower than the withstand voltage of the protected equipment.' }
  ],
  cards: [['BS EN 62305 parts', '1 general; 2 risk; 3 structures/life; 4 electrical/electronic systems'], ['Rolling sphere radii', 'I: 20 m; II: 30 m; III: 45 m; IV: 60 m'], ['Mesh sizes', 'I: 5 m; II: 10 m; III: 15 m; IV: 20 m'], ['SPD types', 'T1 10/350 µs; T2 8/20 µs; T3 near equipment'], ['BS 7671 surge sections', '443 when needed; 534 selection and installation'], ['SPD lead length', 'Under 0.5 m total; ~1 kV per metre in a surge']],
  gens: []
});
