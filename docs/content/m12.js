/* Module file m12, shown in the app as Module 11: Design practice. */
SPARK.addModule({ id: 'm12', n: 11, title: 'Design practice', blurb: 'How real design work is done: reading software results, drawings and schedules, spotting mistakes, specifications, site work and commissioning.' });

SPARK.addTopic({
  id: 'm12t1', mod: 'm12', title: 'Design software: what it does and how to read it', mins: 18,
  intro: 'You will not be expected to know the software on day one. You will be expected to read its results and spot when they are wrong.',
  sections: [
    { t: 'The main tools', b: [
      'Almost all real design calculations are done in software. The maths is the same as in the earlier lessons: the software just does it for hundreds of circuits at once.',
      { tbl: { head: ['Software', 'Used for', 'Who uses it'], rows: [
        ['Amtech (ProDesign)', 'LV installation design to BS 7671: cable sizing, voltage drop, Zs, fault levels, discrimination', 'Building services consultants and contractors'],
        ['ETAP', 'Load flow, short circuit, protection coordination, arc flash', 'Industrial sites, data centres, consultants'],
        ['DIgSILENT PowerFactory', 'Network studies: load flow, faults, stability, harmonics', 'Network operators, renewables developers, consultants'],
        ['IPSA', 'Network studies, widely used by GB DNOs', 'DNOs and connections consultants'],
        ['DIALux evo or Relux', 'Lighting design', 'Lighting and building services designers'],
        ['AutoCAD and Revit', 'Drawings and 3D building models (SLDs, layouts, containment)', 'Almost everyone']] } },
      { an: 'Design software is a calculator that never gets tired but believes everything you type. If you tell it a cable is 20 m when it is really 60 m, it will happily pass a circuit that fails.' },
      { warn: ['Typing the wrong external impedance (Ze) or fault level at the origin: every Zs and fault result downstream is then wrong.', 'Choosing the wrong installation method or forgetting grouping, so cable ratings are too high.', 'Lengths measured on the drawing in a straight line instead of along the real cable route.', 'Trusting a green "pass" without asking whether the inputs were right.'] },
      { job: 'Employers usually train you on their package. In interviews they are more interested in whether you understand what it calculates. A good habit: hand-check one or two results from every software run.' }
    ] },
    { t: 'Reading an LV cable calculation', b: [
      'Below is a made-up results screen for five final circuits on a 230 V distribution board. The software has already worked out voltage drop (VD) and earth fault loop impedance (Zs) for each circuit and compared them with the limits.',
      { screen: { app: 'LV design software', title: 'Final circuits: DB-L1 (230 V, TN-C-S)',
        head: ['Circuit', 'Device', 'Cable', 'Length', 'I_b', 'Total VD', 'Zs', 'Max Zs'],
        rows: [
          ['L1/1 Lighting', 'B6', '1.5 mm² T&E', '32 m', '2.1 A', '1.85%', '1.61 Ω', '7.28 Ω'],
          ['L1/2 Sockets', 'B20', '2.5 mm² T&E', '25 m', '20 A', '4.91%', '1.04 Ω', '2.19 Ω'],
          ['L1/3 Store', 'B16', '2.5 mm² T&E', '58 m', '14 A', '!7.35% FAIL', '1.81 Ω', '2.73 Ω'],
          ['L1/4 Heater', 'B32', '4 mm² T&E', '22 m', '28 A', '3.95%', '0.89 Ω', '1.37 Ω'],
          ['L1/5 Workshop', 'C32', '4 mm² T&E', '30 m', '25 A', '4.59%', '!1.05 Ω FAIL', '0.68 Ω']],
        foot: 'Total VD includes 1.0% in the sub-main. Zs at the board 0.45 Ω. Max Zs from BS 7671 Table 41.3 (0.4 s). Cables clipped direct, 30 °C, not grouped. VD limits: lighting 3%, other 5%.' } },
      'Read it row by row. For each circuit ask two questions: is the voltage drop under its limit, and is Zs under the maximum for that device?',
      { ul: ['**L1/3 fails voltage drop.** 58 m is a long run for 2.5 mm². The fix is a bigger cable: 6 mm² (7.3 mV/A/m) brings the total down to about 3.6%.', '**L1/5 fails Zs.** A Type C 32 A breaker needs a much lower Zs (0.68 Ω) than a Type B (1.37 Ω). Options: use a Type B if the load does not need a Type C, use a bigger cable, or provide fault protection with an RCD (an RCBO).', 'Everything else passes. L1/2 is close to the 5% voltage drop limit, so it would not cope with a longer route.'] },
      { ex: { t: 'Hand-check one result', q: 'Check the voltage drop for L1/3: 2.5 mm² twin and earth (18 mV/A/m), 14 A, 58 m, plus 1.0% in the sub-main.', s: ['Drop = 18 × 14 × 58 ÷ 1000 = 14.6 V', '14.6 ÷ 230 = 6.35%', 'Total = 6.35 + 1.0 = 7.35%'], a: '7.35%, over the 5% limit. The software is right.' } },
      { ex: { t: 'Hand-check a Zs', q: 'Check Zs for L1/5: 4 mm²/1.5 mm² twin and earth, R₁ + R₂ = 16.71 mΩ/m at 20 °C, × 1.2 for 70 °C operating temperature, 30 m, Zs at the board 0.45 Ω.', s: ['R₁ + R₂ = 16.71 × 1.2 × 30 ÷ 1000 = 0.60 Ω', 'Zs = 0.45 + 0.60 = 1.05 Ω'], a: '1.05 Ω, above the 0.68 Ω limit for a C32. The software is right.' } },
      { check: { q: 'In the screen above, which single change would fix L1/5 if the workshop load has no big starting currents?', o: ['Change the C32 to a B32', 'Change the C32 to a C40', 'Make the cable longer', 'Remove the RCD'], a: 0, why: 'A B32 allows Zs up to 1.37 Ω, and 1.05 Ω is under that. A bigger breaker makes it worse.' } }
    ] },
    { t: 'Reading network study results', b: [
      'Network software shows results per **bus** (a node, such as a substation busbar) and per **branch** (a cable, line or transformer). Voltages are usually in per unit (pu): 1.00 pu is nominal.',
      { screen: { app: 'Network study software', title: 'Load flow: 11 kV feeder with a new 5 MW solar farm, summer midday',
        head: ['Bus or branch', 'Result', 'Limit', 'Status'],
        rows: [
          ['Primary 11 kV busbar', '1.000 pu', '0.94 to 1.06 pu', 'OK'],
          ['RMU-3', '1.024 pu', '0.94 to 1.06 pu', 'OK'],
          ['RMU-7 (solar connection)', '!1.068 pu', '0.94 to 1.06 pu', '!HIGH'],
          ['Cable Primary to RMU-3', '74% loaded', '100%', 'OK'],
          ['Cable RMU-3 to RMU-7', '!104% loaded', '100%', '!OVERLOAD']],
        foot: '±6% at 11 kV is the ESQCR limit for HV supplies below 132 kV.' } },
      { ul: ['RMU-7 is 6.8% above nominal: the solar export pushes the voltage up (voltage rise).', 'The cable from RMU-3 to RMU-7 is overloaded because all the solar power flows back along it.', 'Fixes to test in the software: run the inverters absorbing reactive power, cap the export (G100), reinforce the cable, or connect further up the network.'] },
      { screen: { app: 'Short-circuit study software', title: 'Maximum 3-phase fault levels (IEC 60909, c = 1.1)',
        head: ['Board', 'Fault current', 'Device breaking capacity', 'Status'],
        rows: [
          ['MSB (main switchboard)', '28.6 kA', 'ACB 50 kA', 'OK'],
          ['DB-P1', '11.8 kA', 'MCCB 25 kA', 'OK'],
          ['DB-L1', '!7.2 kA', 'MCB 6 kA', '!FAIL']] } },
      'DB-L1 fails: a fault there could reach 7.2 kA, but its MCBs can only safely break 6 kA. Options: MCBs rated 10 kA, a longer or smaller sub-main to add impedance (checking voltage drop), or relying on a tested combination with an upstream current-limiting device, if the maker\u2019s data confirms it (BS 7671 allows this).',
      { diff: 'Reading study results is like reading a SPICE output: you look for the node voltages and branch currents that break a limit, then ask which input change would move them.' },
      { check: { q: 'In a short-circuit study, a board shows 7.2 kA and its MCBs are rated 6 kA. What does that mean?', o: ['The MCBs might not safely break the worst fault', 'The cable is too small for the load', 'Voltage drop is too high', 'Nothing, MCBs always cope'], a: 0, why: 'The breaking capacity must be at least the prospective fault current at that point (or a tested back-up combination must be used).' } }
    ] }
  ],
  recap: ['Software does the same maths as the lessons, for many circuits at once.', 'Amtech: LV design to BS 7671. ETAP, PowerFactory, IPSA: network studies. DIALux: lighting.', 'Rubbish in, rubbish out: check Ze, lengths, installation methods and grouping.', 'Read each circuit for VD under its limit and Zs under the device maximum.', 'Load flow: bus voltages in pu, branch loading in %. Fault study: fault current vs breaking capacity.', 'Always hand-check a sample of results.'],
  quiz: [
    { q: 'Which software is mainly used for LV installation design to BS 7671 in the UK?', o: ['Amtech', 'DIALux', 'PowerFactory', 'Revit'], a: 0, why: 'Amtech is widely used for cable sizing, Zs, voltage drop and discrimination to BS 7671.' },
    { q: 'Which is mainly used for network studies by GB DNOs and grid consultants?', o: ['IPSA or PowerFactory', 'DIALux', 'Excel only', 'AutoCAD'], a: 0, why: 'IPSA and DIgSILENT PowerFactory are common network study packages.' },
    { q: 'A circuit result shows 7.35% total voltage drop on a 230 V power circuit. Against BS 7671 guidance that is...', o: ['a fail (limit 5%)', 'a pass (limit 10%)', 'a pass (limit 8%)', 'not something BS 7671 covers'], a: 0, why: 'Appendix 4 gives 3% for lighting and 5% for other uses on a public LV supply.' },
    { q: 'A C32 circuit has Zs 1.05 Ω and the maximum is 0.68 Ω. Which change does NOT help?', o: ['Changing to a C40', 'Changing to a B32 (max 1.37 Ω)', 'Using a bigger cable', 'Adding an RCBO for fault protection'], a: 0, why: 'A bigger Type C needs an even lower Zs, so it makes things worse.' },
    { q: 'A load flow shows a bus at 1.068 pu on an 11 kV network. That is...', o: ['above the +6% limit', 'below the −6% limit', 'exactly nominal', 'within limits'], a: 0, why: '1.068 pu is 6.8% high; the ESQCR limit for 11 kV is ±6%.' },
    { q: 'A branch shows "104% loaded". This means...', o: ['it carries more than its rating', 'it is 4% below its rating', 'voltage is 4% high', 'the fault level is too high'], a: 0, why: 'Branch loading is current compared with the cable or transformer rating.' },
    { q: 'Why might a garbage result come out of design software?', o: ['Wrong inputs such as Ze, lengths or installation method', 'The software cannot do maths', 'Cables have no resistance', 'Software ignores BS 7671'], a: 0, why: 'The calculation is only as good as the data typed in.' },
    { q: 'A fault study uses c = 1.1 for maximum fault current at UK LV because...', o: ['the supply voltage can be up to 10% above nominal', 'cables get hotter', 'it is a safety margin for PPE', 'motors add 10%'], a: 0, why: 'IEC 60909 uses c_max = 1.1 where the LV tolerance is +10%.' }
  ],
  cards: [['Amtech', 'LV design to BS 7671: cable sizing, VD, Zs, discrimination'], ['ETAP / PowerFactory / IPSA', 'Network studies: load flow, faults, protection, arc flash'], ['DIALux', 'Lighting design'], ['Reading a cable calc', 'Check VD < limit and Zs < device max for each circuit'], ['Load flow results', 'Bus voltages (pu) and branch loading (%)'], ['Fault study check', 'Fault current ≤ device breaking capacity'], ['Golden rule with software', 'Rubbish in, rubbish out: hand-check a sample']],
  gens: ['vdrop', 'zscalc', 'zsmax']
});

SPARK.addTopic({
  id: 'm12t2', mod: 'm12', title: 'Drawings and documents: spot the mistake', mins: 18,
  intro: 'The documents a design engineer writes and checks every day, and practice at finding the mistake before it reaches site.',
  sections: [
    { t: 'The documents you will meet', b: [
      { tbl: { head: ['Document', 'What it shows'], rows: [
        ['Single-line diagram (SLD)', 'The whole system on one page: supplies, transformers, switchboards, protective devices and main cables'],
        ['Layout drawings', 'Where equipment, containment and cables go in the building or site'],
        ['Cable schedule', 'Every cable: reference, from, to, size, type, length, protective device'],
        ['Distribution board schedule', 'Every circuit on a board: device type and rating, RCD, cable, what it feeds'],
        ['Load schedule', 'The loads and the maximum demand calculation'],
        ['Specification', 'The written rules: standards, equipment quality, testing and documents required'],
        ['Design risk register', 'Hazards the design could not remove, and how they are reduced (CDM 2015)'],
        ['Test certificates', 'Proof the installation was tested: e.g. an Electrical Installation Certificate with test results']] } },
      { an: 'An SLD is like the block diagram of a product, and the cable and board schedules are its bill of materials. Each must agree with the others.' },
      { job: 'A big part of a graduate\u2019s week is checking: does the cable on the schedule match the calc, the SLD and the drawing? Most site problems start as a mismatch between documents.' }
    ] },
    { t: 'Reading a single-line diagram', b: [
      'This SLD shows a small commercial site with its own 11 kV supply. Read it from the top (supply) down to the outgoing ways.',
      { sld: { title: 'SLD: commercial site, 11 kV supply', chain: ['DNO 11 kV ring main unit and metering', 'Customer 11 kV circuit breaker with protection relay', 'TX1: 1,000 kVA, 11/0.433 kV, Dyn11, Z = 5%', 'Main switchboard incomer: 1,600 A ACB, 50 kA'],
        ways: ['Way 1: 400 A MCCB to DB-P1 (power)', 'Way 2: 160 A MCCB to DB-L1 (lighting)', 'Way 3: 250 A MCCB to EV chargers', 'Way 4: 250 A MCCB, spare'] } },
      { ex: { t: 'Check the incomer', q: 'What is the full-load current of TX1 at 400 V, and is a 1,600 A incomer big enough?', s: ['I = S ÷ (√3 × V) = 1,000,000 ÷ (1.732 × 400)', '= 1,443 A', '1,600 A ≥ 1,443 A'], a: '1,443 A, so the 1,600 A ACB is big enough.' } },
      { ex: { t: 'Check the fault rating', q: 'Roughly what is the maximum fault current at the transformer\u2019s LV terminals? (Assume a very strong 11 kV supply.)', s: ['I_f ≈ full-load current ÷ Z', '= 1,443 ÷ 0.05', '= 28,900 A'], a: 'About 29 kA, so the 50 kA switchboard rating is fine. (A full study would also add the source impedance and the c factor.)' } },
      { check: { q: 'An SLD shows a 1,000 kVA, 400 V transformer feeding an 800 A ACB incomer. What is wrong?', o: ['The incomer is too small for the transformer\u2019s full-load current (about 1,443 A)', 'Nothing', 'The incomer is too big', 'The transformer should be 11 kV on both sides'], a: 0, why: 'The incomer would trip, or limit the site to little more than half the transformer\u2019s rating.' } }
    ] },
    { t: 'Spot the mistake: cable schedule', b: [
      'One row in this cable schedule breaks a basic BS 7671 rule. The current-carrying capacity I_z has already been corrected for how each cable is installed.',
      { tbl: { head: ['Ref', 'From → to', 'Device I_n', 'Design current I_b', 'Cable I_z (installed)'], rows: [
        ['C01', 'MSB → DB-P1', '400 A', '340 A', '432 A'],
        ['C02', 'MSB → DB-L1', '160 A', '95 A', '178 A'],
        ['C03', 'MSB → EV chargers', '250 A', '210 A', '224 A'],
        ['C04', 'DB-P1 → AHU-1', '63 A', '48 A', '57 A']] } },
      { f: 'I_b ≤ I_n ≤ I_z', note: 'The design current must not exceed the device rating, and the device rating must not exceed the cable\u2019s capacity (BS 7671 Regulation 433.1.1).' },
      { ul: ['C01: 340 ≤ 400 ≤ 432. OK.', 'C02: 95 ≤ 160 ≤ 178. OK.', 'C03: 210 ≤ 250, but 250 > 224. **Fail**: the cable could be overloaded without the device tripping.', 'C04: 48 ≤ 63, but 63 > 57. **Fail** too.'] },
      'So there were two mistakes, not one. Checking every row, not stopping at the first problem, is the habit that matters.',
      { check: { q: 'A circuit has I_b = 30 A, a 40 A breaker, and a cable with I_z = 36 A. Is it OK?', o: ['No: I_n (40 A) is more than I_z (36 A)', 'Yes: I_b is less than I_z', 'Yes: I_b is less than I_n', 'No: I_b must equal I_n'], a: 0, why: 'I_b ≤ I_n ≤ I_z must hold. 40 A > 36 A breaks the rule.' } }
    ] },
    { t: 'Spot the mistake: distribution board schedule', b: [
      'This is part of the schedule for a board in an office. Look for a circuit that breaks a BS 7671 requirement.',
      { tbl: { head: ['Way', 'Feeds', 'Device', 'RCD', 'Cable'], rows: [
        ['1', 'Office sockets (ring)', 'B32', '30 mA RCBO', '2.5 mm² T&E'],
        ['2', 'Kitchen sockets (radial)', 'B20', 'None', '2.5 mm² T&E'],
        ['3', 'Office lighting', 'B10', '30 mA RCBO', '1.5 mm² T&E'],
        ['4', 'Water heater (fixed)', 'B16', '30 mA RCBO', '2.5 mm² T&E']] } },
      { ul: ['Way 2 is the mistake. BS 7671 requires 30 mA RCD protection for socket-outlets rated up to 32 A (Regulation 411.3.3).', 'In non-domestic premises the only exception is a documented risk assessment saying the RCD is not needed, which would be unusual for kitchen sockets.'] },
      { warn: ['Missing RCDs on sockets.', 'A device rating bigger than the cable can carry.', 'Type C or D breakers where Zs is too high for them.', 'Labels on the schedule that do not match the SLD.'] },
      { check: { q: 'Which BS 7671 rule does a 20 A socket circuit with no RCD break?', o: ['Additional protection by a 30 mA RCD for sockets up to 32 A', 'The voltage drop limit', 'The adiabatic equation', 'The maximum demand rule'], a: 0, why: 'Regulation 411.3.3 requires 30 mA RCD protection for socket-outlets up to 32 A.' } }
    ] }
  ],
  recap: ['Main documents: SLD, layouts, cable schedule, board schedule, load schedule, specification, risk register, certificates.', 'Documents must agree with each other and with the calcs.', 'Transformer full-load current: S ÷ (√3 × V); 1,000 kVA at 400 V is about 1,443 A.', 'Rough LV fault level ≈ full-load current ÷ Z.', 'I_b ≤ I_n ≤ I_z on every cable.', 'Sockets up to 32 A need 30 mA RCDs.', 'Check every row: there may be more than one mistake.'],
  quiz: [
    { q: 'Which document shows every circuit on one board with its device, RCD and cable?', o: ['Distribution board schedule', 'Specification', 'Design risk register', 'Load flow report'], a: 0, why: 'The board schedule (circuit chart) lists each way.' },
    { q: 'The rule linking design current, device rating and cable capacity is...', o: ['I_b ≤ I_n ≤ I_z', 'I_z ≤ I_n ≤ I_b', 'I_n ≤ I_b ≤ I_z', 'I_b = I_n = I_z'], a: 0, why: 'BS 7671 Regulation 433.1.1.' },
    { q: 'Full-load current of a 1,000 kVA transformer at 400 V is about...', o: ['1,443 A', '2,500 A', '830 A', '144 A'], a: 0, why: '1,000,000 ÷ (1.732 × 400) = 1,443 A.' },
    { q: 'A 1,000 kVA transformer has Z = 5%. The rough maximum LV fault current is...', o: ['about 29 kA', 'about 2.9 kA', 'about 290 kA', 'about 72 kA'], a: 0, why: '1,443 ÷ 0.05 ≈ 28.9 kA (with a very strong HV supply).' },
    { q: 'A cable has I_z = 57 A and is protected by a 63 A breaker. What is wrong?', o: ['The breaker rating is above the cable capacity', 'Nothing', 'The breaker is too small', 'The cable is too big'], a: 0, why: 'I_n must not exceed I_z, or the cable can be overloaded.' },
    { q: 'What does a design risk register record?', o: ['Hazards the design could not remove and how they are reduced', 'Cable sizes', 'Test results', 'Lighting levels'], a: 0, why: 'Designers have duties under CDM 2015 to eliminate, reduce or control risks and pass on information.' },
    { q: 'An office kitchen socket circuit (20 A) has no RCD. This...', o: ['breaks BS 7671 unless a documented risk assessment justifies it', 'is fine in offices', 'is fine if the cable is 2.5 mm²', 'only matters in homes'], a: 0, why: 'Regulation 411.3.3: 30 mA RCDs for sockets up to 32 A, with a risk-assessment exception only for non-domestic sites.' }
  ],
  cards: [['SLD', 'Whole system on one page: supplies, transformers, boards, devices, main cables'], ['Cable schedule', 'Every cable: ref, from, to, size, length, device'], ['Overload rule', 'I_b ≤ I_n ≤ I_z (Reg 433.1.1)'], ['1,000 kVA at 400 V', 'About 1,443 A full load'], ['Rough LV fault level', 'Full-load current ÷ Z (e.g. 1,443 ÷ 0.05 ≈ 29 kA)'], ['Socket RCDs', '30 mA for sockets up to 32 A (Reg 411.3.3)']],
  gens: ['kva2amps', 'txfault']
});

SPARK.addTopic({
  id: 'm12t3', mod: 'm12', title: 'Specifications, site work and commissioning', mins: 16,
  intro: 'How a design turns into a working installation: project stages, specifications, working with contractors, testing and handover.',
  sections: [
    { t: 'How a project runs', b: [
      'UK building projects usually follow the **RIBA Plan of Work 2020**. Electrical design effort is spread across the stages.',
      { tbl: { head: ['Stage', 'Name', 'Electrical work'], rows: [
        ['0', 'Strategic Definition', 'Is a project needed at all?'],
        ['1', 'Preparation and Briefing', 'Loads, supply capacity enquiry to the DNO, budget'],
        ['2', 'Concept Design', 'Supply strategy, plant space, outline SLD'],
        ['3', 'Spatial Coordination', 'Routes and plant rooms coordinated with other trades'],
        ['4', 'Technical Design', 'Full calcs, drawings, schedules and specification'],
        ['5', 'Manufacturing and Construction', 'Answering contractor questions, site inspections, witnessing tests'],
        ['6', 'Handover', 'Certificates, as-built drawings, O&M manuals'],
        ['7', 'Use', 'Operation, maintenance, periodic inspection']] } },
      { ul: ['**CDM 2015** gives designers legal duties: eliminate risks where possible, reduce or control the rest, and pass information on.', 'In England, the **Building Safety Act 2022** added Building Regulations duties for designers (from October 2023), including the role of principal designer for building regulations.'] },
      { an: 'A project is like a product development cycle: requirements, concept, detailed design, build, test, release and support. The names are different, the ideas are the same.' }
    ] },
    { t: 'Specifications and working with contractors', b: [
      'The **specification** is the written part of the design. Drawings show where; the specification says what quality and how it is proved. Many UK specifications are written using **NBS**.',
      { tbl: { head: ['Type', 'What it says', 'Example'], rows: [
        ['Prescriptive', 'Exactly what to fit', '"Fit manufacturer X, model Y, 630 A MCCB"'],
        ['Performance', 'What it must achieve; the contractor chooses how', '"MCCB rated 630 A, 50 kA, with adjustable electronic trip"']] } },
      { ul: ['**Technical submittals:** the contractor sends equipment datasheets and drawings for the designer to review before buying.', '**RFIs** (requests for information): questions from site that the designer must answer, usually in writing.', '**Variations:** changes to the design or scope, which may change cost and programme.', '**Design responsibility matrix:** says who designs what (for example, the contractor may design the lighting control system).'] },
      { job: 'A good RFI answer is short, clear and checked: one wrong answer can mean cables pulled in the wrong place. Copy the change into the drawings and schedules too, so the documents still agree.' }
    ] },
    { t: 'Testing, commissioning and handover', b: [
      'Before an LV installation is put into service it must be inspected and tested to BS 7671 Part 6. Dead tests come first, then live tests.',
      { ol: ['Continuity of protective conductors (and of ring final conductors).', 'Insulation resistance.', 'Polarity.', 'Earth electrode resistance (if there is one).', 'Live: earth fault loop impedance (Zs) and prospective fault current.', 'Live: RCD operation.', 'Live: phase sequence and functional checks.'] },
      { tbl: { head: ['Circuit voltage', 'Test voltage (DC)', 'Minimum insulation resistance'], rows: [
        ['SELV and PELV', '250 V', '0.5 MΩ'],
        ['Up to 500 V (e.g. 230/400 V)', '500 V', '1 MΩ'],
        ['Above 500 V', '1000 V', '1 MΩ']] } },
      { ul: ['A general-type 30 mA RCD tested at its rated current must trip within 300 ms.', 'Results go on an **Electrical Installation Certificate** (EIC) with a schedule of inspections and a schedule of test results.', 'HV commissioning adds cable tests (often a VLF withstand test), CT checks (ratio and polarity), **secondary injection** (testing the relay) and **primary injection** (passing current through the CTs), and phasing checks before closing.', 'HV switching is done under a switching programme by an authorised person, with permits to work.'] },
      { an: 'Commissioning is like bringing up a new PCB: power it up one section at a time and check each one before trusting the whole system.' },
      { ul: ['**Handover:** O&M (operation and maintenance) manuals, as-built drawings, certificates, spares and training.', '**Snagging:** a list of defects found at inspection that the contractor must fix before handover.'] },
      { diff: 'Insulation resistance testing is a high-voltage DC leakage test, like hi-pot testing a product. Disconnect sensitive electronics first, or they may be damaged.' },
      { check: { q: 'What test voltage is used for insulation resistance on a 230/400 V circuit?', o: ['500 V DC', '250 V DC', '1000 V DC', '230 V AC'], a: 0, why: 'BS 7671 Table 64: 500 V DC for circuits up to 500 V, minimum 1 MΩ.' } }
    ] }
  ],
  recap: ['RIBA Plan of Work 2020: stages 0 to 7; most electrical design in stages 2 to 4.', 'CDM 2015 designer duties; Building Safety Act 2022 duties in England.', 'Specifications: prescriptive or performance; NBS is common.', 'Submittals, RFIs, variations and a design responsibility matrix.', 'BS 7671 Part 6: dead tests first, then live tests.', 'Insulation resistance at 500 V DC for 230/400 V circuits, at least 1 MΩ.', 'HV: cable tests, CT checks, secondary and primary injection, switching programmes.', 'Handover: certificates, as-builts, O&M manuals.'],
  quiz: [
    { q: 'Which RIBA stage produces the full calculations, drawings and specification?', o: ['Stage 4 Technical Design', 'Stage 1 Preparation and Briefing', 'Stage 6 Handover', 'Stage 0 Strategic Definition'], a: 0, why: 'Stage 4 is Technical Design.' },
    { q: 'A performance specification...', o: ['states what the equipment must achieve and lets the contractor choose how', 'names one exact product', 'is only for lighting', 'replaces the drawings'], a: 0, why: 'Prescriptive specs name products; performance specs set the requirements.' },
    { q: 'An RFI is...', o: ['a question from site that the designer must answer', 'a type of RCD', 'a test certificate', 'a cable type'], a: 0, why: 'Request for information.' },
    { q: 'In BS 7671 testing, which comes first?', o: ['Continuity of protective conductors', 'Earth fault loop impedance', 'RCD testing', 'Phase sequence'], a: 0, why: 'Dead tests (continuity, insulation resistance, polarity) come before live tests.' },
    { q: 'Minimum insulation resistance for a 230 V circuit tested at 500 V DC is...', o: ['1 MΩ', '0.5 MΩ', '2 MΩ', '100 kΩ'], a: 0, why: 'BS 7671 Table 64.' },
    { q: 'A general-type 30 mA RCD tested at 30 mA must trip within...', o: ['300 ms', '40 ms', '1 s', '5 s'], a: 0, why: '300 ms at the rated residual current for a general (non-delay) type.' },
    { q: 'Secondary injection testing checks...', o: ['the protection relay, by injecting signals into its inputs', 'the cable insulation', 'the transformer ratio', 'the earth electrode'], a: 0, why: 'Primary injection passes current through the CTs as well.' },
    { q: 'Which law gives designers duties to eliminate or reduce health and safety risks?', o: ['CDM 2015', 'ESQCR 2002', 'DSEAR 2002', 'The Smart Charge Points Regulations'], a: 0, why: 'The Construction (Design and Management) Regulations 2015.' }
  ],
  cards: [['RIBA stages', '0 Strategic, 1 Brief, 2 Concept, 3 Coordination, 4 Technical, 5 Construction, 6 Handover, 7 Use'], ['Prescriptive vs performance spec', 'Exact product vs required performance'], ['RFI', 'Request for information from site'], ['BS 7671 test order', 'Dead tests (continuity, IR, polarity) then live (Zs, RCD, functional)'], ['IR test at 230/400 V', '500 V DC, at least 1 MΩ'], ['RCD trip time (general, 1×IΔn)', '300 ms'], ['Secondary vs primary injection', 'Relay only vs through the CTs too'], ['Handover pack', 'Certificates, as-builts, O&M manuals']],
  gens: []
});
