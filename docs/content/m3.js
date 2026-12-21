/* Module 3: The power system */
SPARK.addModule({ id: 'm3', n: 3, title: 'The power system', blurb: 'How electricity gets from power station to plug in Great Britain, per-unit maths, and earthing systems.' });

SPARK.addTopic({
  id: 'm3t1', mod: 'm3', title: 'From power station to plug', mins: 12,
  intro: 'The GB network voltage by voltage, who runs each part, and why we transmit at high voltage.',
  sections: [
    { t: 'Why high voltage', b: [
      'For the same power, doubling the voltage halves the current. Losses go with current squared, so they drop to a quarter.',
      { f: 'Loss = I²R    and    I = P ÷ (√3 × V × pf)', note: 'So for a given power and line, loss ∝ 1 ÷ V².' },
      { ex: { t: '11 kV vs 400 V', q: 'Moving 1 MW at unity pf over the same conductor resistance: how do losses compare at 11 kV and at 400 V?', s: ['Current at 400 V = 1,000,000 ÷ (√3 × 400) = 1443 A', 'Current at 11 kV = 1,000,000 ÷ (√3 × 11,000) = 52.5 A', 'Loss ratio = (1443 ÷ 52.5)² = (27.5)² ≈ 756'], a: 'About 756 times more loss at 400 V' } },
      { an: 'Delivering water: you can push a small amount at very high pressure through a thin pipe, or a huge flow at low pressure through a fat one. High voltage is the thin, high-pressure pipe: much cheaper over long distances.' }
    ] },
    { t: 'The GB network, top to bottom', b: [
      { tbl: { head: ['Level', 'Voltage', 'Who runs it'], rows: [
        ['Transmission', '400 kV and 275 kV (132 kV too in Scotland)', 'Owned by National Grid (England and Wales), SP Transmission and SSEN Transmission (Scotland). Balanced by NESO, the system operator.'],
        ['Sub-transmission', '132 kV (England and Wales)', 'Distribution Network Operators (DNOs)'],
        ['Primary distribution', '33 kV', 'DNOs'],
        ['Secondary distribution (HV)', '11 kV (some 6.6 kV)', 'DNOs'],
        ['Low voltage (LV)', '400 V three-phase / 230 V single-phase', 'DNOs, up to the customer\u2019s cut-out']] } },
      { ul: ['**Grid Supply Points (GSPs):** where transmission meets distribution (e.g. 400/132 kV or 275/33 kV).', '**Primary substations:** 33/11 kV, typically 10 to 40 MVA.', '**Secondary (distribution) substations:** 11 kV/400 V, usually 300 to 1500 kVA, the green boxes in housing estates.', 'There are **14 DNO licence areas** in GB, run by six DNO companies: UK Power Networks, National Grid Electricity Distribution, SSEN, SP Energy Networks, Northern Powergrid and Electricity North West. (Since 2024 Electricity North West has been owned by Iberdrola, which also owns SP Energy Networks.)'] },
      { diff: 'In UK industry talk, "HV" usually means 11 kV and 33 kV (above 1000 V AC), and "LV" means up to 1000 V AC. EHV usually means 66 kV and above.' }
    ] },
    { t: 'How the 11 kV network is arranged', b: [
      { ul: ['**Radial:** a feeder runs out from the primary substation. Simple and cheap, but a fault takes out everything downstream.', '**Open ring:** feeders are connected in a loop but run with one switch open (the **normally open point**, NOP). After a fault, the faulty section is isolated and the NOP closed, restoring supply from the other end.', '**Ring Main Units (RMUs):** compact 11 kV switchgear at each secondary substation, with two ring switches and a fused or breaker-protected transformer feed.', 'Big sites like hospitals or data centres may take an **HV supply** (11 kV) and own their own transformers.'] },
      { job: 'A typical junior design task: design a new 11 kV connection for a housing development. You choose a point of connection, size the cables, place a substation, and check voltage and fault levels.' },
      { check: { q: 'What is a normally open point (NOP)?', o: ['A broken switch', 'A switch left open so an interconnected network runs radially, ready to be closed to restore supply', 'An unearthed neutral', 'A fault location'], a: 1, why: 'Open rings give radial simplicity with a back-feed option.' } }
    ] }
  ],
  recap: ['Loss ∝ I²R; higher voltage means lower current and far lower loss.', 'GB: 400/275 kV transmission; 132, 33, 11 kV distribution; 400/230 V LV.', 'NESO operates the system; 14 DNO licence areas run by six DNO companies.', 'GSP → primary (33/11 kV) → secondary (11 kV/400 V) substations.', '11 kV usually open rings with a normally open point and RMUs.'],
  quiz: [
    { q: 'If transmission voltage is doubled for the same power, I²R losses become...', o: ['double', 'half', 'a quarter', 'the same'], a: 2, why: 'Current halves; loss ∝ I², so ¼.' },
    { q: 'The main GB transmission voltages are...', o: ['33 kV and 11 kV', '400 kV and 275 kV', '132 kV and 66 kV', '765 kV and 500 kV'], a: 1, why: 'England and Wales transmission is 400 and 275 kV; Scotland also includes 132 kV.' },
    { q: 'A primary substation typically transforms...', o: ['400 kV to 132 kV', '33 kV to 11 kV', '11 kV to 400 V', '230 V to 12 V'], a: 1, why: 'Primary: 33/11 kV. Secondary: 11 kV/400 V.' },
    { q: 'How many DNO licence areas are there in GB?', o: ['6', '10', '14', '50'], a: 2, why: '14 licence areas, run by six DNO companies.' },
    { q: 'In UK practice "LV" means up to...', o: ['50 V', '230 V', '1000 V AC', '11 kV'], a: 2, why: 'Low voltage is up to 1000 V AC (1500 V DC).' },
    { q: 'An RMU is...', o: ['a type of motor', 'compact 11 kV switchgear at a secondary substation', 'a meter', 'a type of fuse'], a: 1, why: 'Ring Main Unit: two ring switches plus a transformer protection circuit.' },
    { q: 'Which organisation balances supply and demand on the GB system?', o: ['Ofgem', 'NESO', 'The DNOs', 'The IET'], a: 1, why: 'The National Energy System Operator (formerly National Grid ESO).' },
    { q: 'Why is the 11 kV network usually run as an open ring rather than a closed ring?', o: ['It is cheaper to build', 'Simpler protection and lower fault levels, with a back-feed option', 'Closed rings are illegal', 'To reduce voltage'], a: 1, why: 'Running radially keeps protection simple; the NOP gives an alternative supply route.' },
    { q: 'Moving 1 MW at 400 V instead of 11 kV (same conductor) gives roughly how much more loss?', o: ['27×', '100×', '756×', '11×'], a: 2, why: '(11,000/400)² = 27.5² ≈ 756.' }
  ],
  cards: [['GB transmission voltages', '400 kV and 275 kV (plus 132 kV in Scotland).'], ['Distribution voltages', '132 kV, 33 kV, 11 kV (6.6 kV), then 400/230 V.'], ['Primary vs secondary substation', 'Primary 33/11 kV; secondary 11 kV/400 V.'], ['Normally open point', 'An open switch that splits an interconnected ring so it runs radially.'], ['NESO', 'National Energy System Operator: runs and balances the GB system.'], ['Why high voltage?', 'Lower current for the same power; losses ∝ I², so ∝ 1/V².'], ['LV definition (UK)', 'Up to 1000 V AC / 1500 V DC.']],
  gens: ['lossratio']
});

SPARK.addTopic({
  id: 'm3t2', mod: 'm3', title: 'Per-unit maths', mins: 14,
  intro: 'The trick that makes multi-voltage fault and load calculations simple.',
  sections: [
    { t: 'The idea', b: [
      'A network has many voltage levels, and impedances look different from each side of every transformer. **Per-unit (pu)** fixes this by expressing everything as a fraction of a chosen base value.',
      { f: 'Per-unit value = actual value ÷ base value' },
      { an: 'Like marking exams in percent instead of raw marks. A 45/50 paper and a 90/100 paper both become 90%, so they can be compared directly.' },
      { ul: ['Pick **two** bases for the whole system: a power base **S_base** (e.g. 100 MVA) and a voltage base **V_base** at one point.', 'Voltage bases then step through each transformer by its ratio. The magic: a transformer\u2019s impedance in pu is **the same from either side**.', 'A transformer\u2019s Z% on its nameplate is already per-unit on its own rating: 5% = 0.05 pu.'] }
    ] },
    { t: 'The base formulas (three-phase)', b: [
      { f: 'I_base = S_base ÷ (√3 × V_base)', where: [['S_base', 'three-phase base power (VA)'], ['V_base', 'line-to-line base voltage (V)']] },
      { f: 'Z_base = V_base² ÷ S_base', note: 'With V in kV and S in MVA, Z_base comes out directly in ohms.' },
      { ex: { t: 'Cable impedance in pu', q: 'An 11 kV cable has an impedance of 0.6 Ω. Express it in per-unit on a 100 MVA base.', s: ['Z_base = 11² ÷ 100 = 1.21 Ω', 'Z_pu = 0.6 ÷ 1.21 = 0.496 pu'], a: '0.496 pu' } }
    ] },
    { t: 'Change of base', b: [
      'Equipment impedances are given on their own rating. To combine them, convert everything to the common system base.',
      { f: 'Z_new = Z_old × (S_new ÷ S_old) × (V_old ÷ V_new)²', note: 'If the voltage bases match, the last bracket is 1.' },
      { ex: { t: 'Transformer onto a 100 MVA base', q: 'A 2 MVA transformer has Z = 6% on its own rating. What is it on a 100 MVA base?', s: ['Z_old = 0.06 pu on 2 MVA', 'Z_new = 0.06 × (100 ÷ 2) = 3.0 pu'], a: '3.0 pu' } },
      { warn: ['Forgetting that base power is three-phase MVA and base voltage is line-to-line.', 'Changing the power base the wrong way: a bigger base makes the pu impedance bigger.'] }
    ] },
    { t: 'Fault level with per-unit', b: [
      'With the source voltage at 1.0 pu, the fault current in pu is just 1 ÷ total impedance in pu.',
      { f: 'I_f (pu) = 1 ÷ Z_total (pu)      Fault MVA = S_base ÷ Z_total (pu)      I_f (A) = I_f (pu) × I_base' },
      { ex: { t: 'Grid plus transformer', q: 'An 11 kV source has a fault level of 250 MVA. It feeds a 1 MVA, 11/0.4 kV transformer with Z = 5%. Find the LV fault current. Use a 1 MVA base.', s: ['Source Z = 1 ÷ 250 = 0.004 pu (on 1 MVA)', 'Transformer Z = 0.05 pu (on its own 1 MVA)', 'Total = 0.054 pu (adding magnitudes is a fair approximation: both are mostly reactance)', 'Fault MVA = 1 ÷ 0.054 = 18.5 MVA', 'I_base at 400 V = 1,000,000 ÷ (√3 × 400) = 1443 A', 'I_f = 1443 ÷ 0.054 = 26,700 A'], a: 'About 26.7 kA (vs 28.9 kA with an infinite source)' } },
      { job: 'Every design report has a fault level table. Software (ETAP, PowerFactory, Amtech) does it now, but interviewers often ask you to do one by hand to prove you understand it.' }
    ] }
  ],
  recap: ['pu = actual ÷ base. Choose S_base for the system and V_base at one point.', 'I_base = S/(√3 V); Z_base = V²/S (kV, MVA, Ω).', 'Transformer Z% is pu on its own rating, same from either side.', 'Z_new = Z_old × (S_new/S_old) × (V_old/V_new)².', 'I_f(pu) = 1/Z_total; fault MVA = S_base/Z_total.'],
  quiz: [
    { q: 'On a 400 V base, 380 V is...', o: ['0.95 pu', '1.05 pu', '0.38 pu', '20 pu'], a: 0, why: '380 ÷ 400 = 0.95.' },
    { q: 'Z_base at 11 kV on a 10 MVA base is...', o: ['1.1 Ω', '12.1 Ω', '121 Ω', '0.91 Ω'], a: 1, why: '11² ÷ 10 = 12.1 Ω.' },
    { q: 'A 500 kVA transformer has 4.75% impedance. On a 1 MVA base it is...', o: ['0.02375 pu', '0.0475 pu', '0.095 pu', '0.475 pu'], a: 2, why: '0.0475 × (1000/500) = 0.095 pu.' },
    { q: 'If total impedance to a fault is 0.08 pu on a 100 MVA base, the fault level is...', o: ['8 MVA', '80 MVA', '1250 MVA', '12.5 MVA'], a: 2, why: '100 ÷ 0.08 = 1250 MVA.' },
    { q: 'A source fault level of 500 MVA expressed as impedance on a 100 MVA base is...', o: ['0.2 pu', '5 pu', '0.5 pu', '50 pu'], a: 0, why: 'Z = S_base ÷ fault MVA = 100/500 = 0.2 pu.' },
    { q: 'Why is per-unit so useful across transformers?', o: ['It removes the need for √3', 'A transformer\u2019s pu impedance is the same viewed from either side', 'It makes voltages zero', 'It avoids complex numbers'], a: 1, why: 'With voltage bases following the turns ratio, no referring of impedances is needed.' },
    { q: 'I_base at 11 kV on a 100 MVA base is about...', o: ['525 A', '5249 A', '9091 A', '303 A'], a: 1, why: '100e6 ÷ (√3 × 11,000) = 5249 A.' },
    { q: 'Raising the power base from 10 to 100 MVA makes a given pu impedance...', o: ['10× smaller', '10× bigger', 'unchanged', '100× bigger'], a: 1, why: 'Z_new = Z_old × S_new/S_old.' },
    { q: 'In per-unit, a typical pre-fault source voltage is taken as...', o: ['0 pu', '0.5 pu', '1.0 pu', '√3 pu'], a: 2, why: 'Nominal voltage = 1.0 pu. (IEC 60909 also applies a voltage factor c, e.g. 1.1 for maximum faults above 1 kV.)' }
  ],
  cards: [['Per-unit definition', 'Actual ÷ base'], ['I_base', 'S_base ÷ (√3 × V_base)'], ['Z_base', 'V_base² ÷ S_base (kV²/MVA = Ω)'], ['Change of base', 'Z_new = Z_old × (S_new/S_old) × (V_old/V_new)²'], ['Fault MVA', 'S_base ÷ Z_total (pu)'], ['Source impedance from fault level', 'Z_pu = S_base ÷ fault MVA'], ['Transformer Z% means...', 'pu impedance on its own rating, same from either side.']],
  gens: ['zbase', 'basechange', 'pufault']
});

SPARK.addTopic({
  id: 'm3t3', mod: 'm3', title: 'Earthing systems: TN-S, TN-C-S and TT', mins: 13,
  intro: 'How the supply is earthed decides how faults are cleared, and it is a favourite UK interview topic.',
  sections: [
    { t: 'Reading the letters', b: [
      { ul: ['**First letter, the source:** **T** (terre) = source neutral directly earthed. **I** = isolated or earthed through a high impedance.', '**Second letter, the installation\u2019s metalwork:** **T** = earthed via its own electrode. **N** = connected to the source neutral/earth via the supply network.', '**After a dash:** **S** = separate neutral and protective conductors. **C** = combined (a single PEN conductor).'] },
      { an: 'TN means the fire escape (earth path) goes back to the substation through a metal conductor. TT means the fire escape goes through the ground itself, via a spike in the garden, which is a much rougher route.' }
    ] },
    { t: 'The three UK systems', b: [
      { tbl: { head: ['System', 'How the earth arrives', 'Typical Ze', 'Where you find it'], rows: [
        ['TN-S', 'Separate earth conductor, usually the lead sheath or armour of the supply cable', 'Up to about 0.8 Ω', 'Older urban properties'],
        ['TN-C-S (PME)', 'Neutral and earth combined in the supply (PEN), split at the customer\u2019s cut-out', 'Up to about 0.35 Ω', 'Most new UK supplies'],
        ['TT', 'Customer\u2019s own earth electrode (rod in the ground)', 'Tens to hundreds of ohms', 'Rural overhead supplies, some outbuildings, EV chargers']] } },
      { p: 'Ze is the external earth fault loop impedance: the part outside the installation. Values shown are the maximums DNOs commonly quote.' },
      { ul: ['**IT** systems (isolated source) are rare in the UK, used where continuity matters most, e.g. some hospital operating theatres (medical IT), with insulation monitoring.'] }
    ] },
    { t: 'PME and its risks', b: [
      'PME (Protective Multiple Earthing) is how TN-C-S is made safe: the combined PEN conductor is earthed at many points along the network.',
      { warn: ['**Broken PEN:** if the combined neutral-earth breaks upstream, all the earthed metalwork in the building can rise towards 230 V. Bonding keeps everything at the same voltage inside, but outdoors (where someone touches true earth) it is dangerous.', 'That is why BS 7671 restricts PME earths for **EV charge points** outdoors, **caravans and boats**, and some farms. Options: a TT electrode, or a charger with open-PEN detection.', 'Petrol stations must not use a PME earth for the forecourt.'] },
      { job: 'A very common design question: "This site has a PME supply, can we use it for the EV chargers in the car park?" You need to know the rules and options.' }
    ] },
    { t: 'Why it matters for protection', b: [
      { ul: ['**TN systems:** the earth fault loop is all metal, so impedance is low, fault current is high, and an MCB or fuse can disconnect in time.', '**TT systems:** the loop goes through the soil, often tens or hundreds of ohms, so fault current is too small to trip an MCB. **RCDs are essential** for fault protection.'] },
      { ex: { t: 'TT fault current', q: 'A TT installation has an electrode resistance of 120 Ω (total loop about 121 Ω). How much current flows in an earth fault, and can a 32 A Type B MCB clear it?', s: ['I = 230 ÷ 121 ≈ 1.9 A', 'A 32 A Type B MCB needs 160 A to trip instantly', 'It will not trip, so an RCD (30 mA or 100 mA) must provide the protection'], a: '≈ 1.9 A; only an RCD will clear it' } },
      { check: { q: 'In a TT system, fault protection is normally provided by...', o: ['MCBs alone', 'RCDs', 'Fuses alone', 'The DNO'], a: 1, why: 'Loop impedance is too high for overcurrent devices to operate quickly.' } }
    ] }
  ],
  recap: ['1st letter: source earthing (T or I). 2nd: installation (T own electrode, N via network). S separate, C combined.', 'TN-S ≤ 0.8 Ω, TN-C-S (PME) ≤ 0.35 Ω, TT = own electrode, high impedance.', 'PME: a broken PEN can make metalwork live; restrictions on EV chargers outdoors, caravans, boats, petrol forecourts.', 'TN: MCBs/fuses can clear faults. TT: RCDs essential.'],
  quiz: [
    { q: 'In "TN-C-S", the "C-S" means...', o: ['Combined then separate neutral and earth', 'Copper and steel', 'Cable and switch', 'Circuit and supply'], a: 0, why: 'Combined PEN in the supply, separated in the installation.' },
    { q: 'Which system is most common for new UK supplies?', o: ['TN-S', 'TN-C-S (PME)', 'TT', 'IT'], a: 1, why: 'DNOs normally offer PME earthing on new connections.' },
    { q: 'Typical maximum Ze quoted for TN-C-S is...', o: ['0.35 Ω', '0.8 Ω', '21 Ω', '200 Ω'], a: 0, why: '0.35 Ω for PME; 0.8 Ω for TN-S.' },
    { q: 'In a TT system the earth path relies on...', o: ['the supply cable sheath', 'the customer\u2019s earth electrode and the soil', 'the neutral', 'the gas pipe'], a: 1, why: 'Fault current returns through the ground.' },
    { q: 'The main danger of a broken PEN conductor in a PME supply is...', o: ['loss of supply only', 'earthed metalwork rising towards line voltage', 'overvoltage on the HV network', 'nothing'], a: 1, why: 'Load current tries to return via the earthing, lifting its potential.' },
    { q: 'An earth fault in a TT installation with 200 Ω electrode resistance gives roughly...', o: ['1.15 A', '11.5 A', '115 A', '1150 A'], a: 0, why: '230 ÷ 200 ≈ 1.15 A, far too small to trip an MCB.' },
    { q: 'IT systems in the UK are mostly found in...', o: ['houses', 'some hospital theatres (medical IT)', 'street lighting', 'farms'], a: 1, why: 'They keep supply on through a first earth fault, with insulation monitoring.' },
    { q: 'Why are PME earths restricted for outdoor EV chargers?', o: ['They are too expensive', 'A broken PEN could make the car body live relative to true earth', 'EVs need DC', 'They cause harmonics'], a: 1, why: 'Someone touching the car and the ground could get a shock.' },
    { q: 'In TN-S the separate earth is usually provided by...', o: ['an earth rod', 'the supply cable\u2019s metal sheath or armour', 'the water pipe', 'the neutral'], a: 1, why: 'Older lead-sheathed cables used the sheath as the earth.' }
  ],
  cards: [['T, N, I, S, C in earthing codes', 'T: direct earth. N: via the network neutral. I: isolated. S: separate N and PE. C: combined PEN.'], ['TN-S typical max Ze', '0.8 Ω'], ['TN-C-S (PME) typical max Ze', '0.35 Ω'], ['TT system fault protection', 'RCDs, since loop impedance is too high for MCBs.'], ['Broken PEN danger', 'Earthed metalwork can rise towards 230 V.'], ['PME restrictions', 'Outdoor EV charging, caravans, boats, petrol forecourts (and some farm locations).']],
  gens: ['ttfault']
});
