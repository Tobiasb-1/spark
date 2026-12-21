/* Module 8: Working safely, regulations and getting the job */
SPARK.addModule({ id: 'm8', n: 10, title: 'Working safely and getting the job', blurb: 'The law, BS 7671\u2019s structure, safe isolation, and how to land a UK power design role.' });

SPARK.addTopic({
  id: 'm8t1', mod: 'm8', title: 'Regulations, BS 7671 and safe isolation', mins: 14,
  intro: 'The legal framework, how BS 7671 is organised, certificates, and the safe isolation procedure.',
  sections: [
    { t: 'The law', b: [
      { tbl: { head: ['Law or guidance', 'What it means for you'], rows: [
        ['Electricity at Work Regulations 1989', 'Law. Reg 4: systems and work must prevent danger. Reg 12: means of isolation. Reg 13: precautions for work on dead equipment. Reg 14: live work only if unavoidable and controlled. Reg 16: competence.'],
        ['CDM Regulations 2015', 'Law. As a designer you must eliminate or reduce foreseeable risks in construction, use and maintenance, and pass on information about what remains.'],
        ['Building Regulations Part P (England and Wales)', 'Domestic electrical work must be safe; some work must be notified to building control.'],
        ['HSE HSG85, GS38', 'Guidance: safe working practices; safe test leads and voltage indicators.']] } },
      { an: 'The law says "don\u2019t let anyone get hurt". BS 7671 is the recipe book most people follow to prove they haven\u2019t.' }
    ] },
    { t: 'How BS 7671 is organised', b: [
      { tbl: { head: ['Part', 'Contents'], rows: [
        ['1', 'Scope, object and fundamental principles'],
        ['2', 'Definitions'],
        ['3', 'Assessment of general characteristics (supply, earthing, external influences)'],
        ['4', 'Protection for safety (shock, thermal effects, overcurrent, voltage disturbances)'],
        ['5', 'Selection and erection of equipment (cables, devices, earthing)'],
        ['6', 'Inspection and testing'],
        ['7', 'Special installations or locations (e.g. 701 bathrooms, 704 construction sites, 712 solar PV, 722 EV charging)'],
        ['8', 'Functional requirements, including prosumers\u2019 electrical installations'],
        ['Appendices', 'Cable ratings and voltage drop (Appendix 4), and more']] } },
      { ul: ['The current version is **BS 7671:2018 + A4:2026**. Amendment 4 adds requirements on stationary battery storage, functional earthing for ICT and Power over Ethernet, and revises medical locations.', '**Certificates:** EIC (Electrical Installation Certificate) for new work; Minor Works certificate for small additions; EICR (condition report) for existing installations.', '**EICR codes:** C1 danger present; C2 potentially dangerous; C3 improvement recommended; FI further investigation needed.'] }
    ] },
    { t: 'Safe isolation', b: [
      { ol: ['**Identify** the circuit and the correct point of isolation.', '**Isolate** it (switch off at a device suitable for isolation).', '**Secure** the isolation: lock off with your own lock and key, and put up a caution notice.', '**Prove your tester** works on a known live source or proving unit.', '**Test dead** between all conductors (every line, neutral and earth combination) at the point of work.', '**Re-prove your tester** to confirm it did not fail during the test.', 'Only then start work.'] },
      { ul: ['Test equipment must meet **GS38**: fused leads, shrouded probes with minimal exposed tip, finger guards.', 'On HV systems, work is controlled by a **permit-to-work** system, issued by an **Authorised Person** under the organisation\u2019s safety rules, with circuits isolated and earthed.', '**Arc flash**: a fault arc can release huge energy. Studies (e.g. to IEEE 1584) set the PPE and working distances.'] },
      { warn: ['Trusting a non-contact "volt stick" to prove dead. It is not an approved method.', 'Skipping the re-prove step: a tester that failed mid-test would show "dead" on a live circuit.'] },
      { check: { q: 'After testing a circuit dead, you must...', o: ['start work immediately', 're-prove the tester on a known source', 'remove the lock', 'call the DNO'], a: 1, why: 'Prove, test, prove: it shows the tester was working during the test.' } }
    ] }
  ],
  recap: ['EAWR 1989 is law (Regs 4, 12, 13, 14, 16). CDM 2015 gives designers duties.', 'BS 7671:2018+A4:2026: Parts 1 to 8; Part 7 special locations; Appendix 4 cable data.', 'EIC, Minor Works, EICR; codes C1, C2, C3, FI.', 'Safe isolation: identify, isolate, lock off, prove tester, test dead, re-prove.', 'GS38 test leads; permits for HV work; arc flash studies.'],
  quiz: [
    { q: 'Which EAWR regulation covers work on or near live conductors?', o: ['Reg 4', 'Reg 12', 'Reg 14', 'Reg 16'], a: 2, why: 'Reg 14: only if unreasonable to make dead, and with suitable precautions.' },
    { q: 'Which Part of BS 7671 covers special locations like bathrooms?', o: ['Part 3', 'Part 5', 'Part 6', 'Part 7'], a: 3, why: 'Part 7: special installations or locations (701 = bathrooms).' },
    { q: 'An EICR code C1 means...', o: ['improvement recommended', 'danger present, immediate action required', 'further investigation', 'satisfactory'], a: 1, why: 'C1 is the most serious.' },
    { q: 'What is the correct order?', o: ['Test dead, isolate, prove tester', 'Isolate, lock off, prove tester, test dead, re-prove tester', 'Prove tester, work, isolate', 'Lock off, work, test'], a: 1, why: 'The full safe isolation sequence.' },
    { q: 'GS38 is HSE guidance on...', o: ['cable sizing', 'electrical test equipment and leads', 'fire alarms', 'earthing'], a: 1, why: 'Fused leads, shrouded probes, limited exposed tips.' },
    { q: 'Under CDM 2015, a designer must...', o: ['do nothing about safety', 'eliminate or reduce foreseeable risks and provide information on the rest', 'install the system', 'issue permits'], a: 1, why: 'Designers have duties under CDM too.' },
    { q: 'Section 722 of BS 7671 covers...', o: ['solar PV', 'EV charging installations', 'swimming pools', 'construction sites'], a: 1, why: '712 is PV; 722 is EV charging.' },
    { q: 'Appendix 4 of BS 7671 contains...', o: ['definitions', 'cable current ratings and voltage drop data', 'model forms', 'special locations'], a: 1, why: 'Current-carrying capacity tables and mV/A/m values.' },
    { q: 'Which certificate is issued for a brand-new installation?', o: ['EICR', 'Minor Works certificate', 'Electrical Installation Certificate (EIC)', 'PAT certificate'], a: 2, why: 'EIC for new installations or new circuits.' }
  ],
  cards: [['EAWR key regulations', '4 systems/work, 12 isolation, 13 dead working, 14 live working, 16 competence'], ['BS 7671 Parts', '1 scope, 2 definitions, 3 assessment, 4 protection, 5 selection/erection, 6 inspection/testing, 7 special locations, 8 functional/prosumer'], ['EICR codes', 'C1 danger, C2 potentially dangerous, C3 improvement recommended, FI investigate'], ['Safe isolation sequence', 'Identify, isolate, secure, prove tester, test dead, re-prove'], ['GS38', 'HSE guidance on test leads and voltage indicators'], ['Current BS 7671 version', 'BS 7671:2018 + A4:2026 (18th edition)'], ['CDM 2015 for designers', 'Eliminate/reduce foreseeable risks; inform others of residual risks']],
  gens: []
});

SPARK.addTopic({
  id: 'm8t2', mod: 'm8', title: 'Getting the job: roles, interviews and chartership', mins: 15,
  intro: 'Where power design engineers work in the UK, the questions interviewers ask, and how to sell your electronics background.',
  sections: [
    { t: 'Where the jobs are', b: [
      { tbl: { head: ['Employer type', 'What you would design', 'Skills to show'], rows: [
        ['Building services consultancy (M&E)', 'LV systems for offices, hospitals, schools, data centres', 'BS 7671, cable sizing, Amtech/ProDesign, Revit or AutoCAD'],
        ['DNO or ICP (independent connections provider)', '11 kV and LV networks, new connections', 'Network design, ENA standards, fault levels, G99'],
        ['Renewables and storage developers', 'Solar, wind and battery grid connections', 'G99, load flow, protection, PowerFactory/ETAP'],
        ['Data centres', 'Resilient HV/LV, UPS, generators', 'Redundancy (N+1, 2N), selectivity, harmonics'],
        ['Transmission and big contractors', 'Substations, protection and control', 'Protection settings, IEC 61850, SCADA']] } },
      { job: 'Search terms: "electrical design engineer", "graduate electrical engineer", "power systems engineer", "LV design engineer", "connections design engineer", "protection engineer".' }
    ] },
    { t: 'Selling your electronics experience', b: [
      { ul: ['**Design discipline:** requirements, worst-case analysis, design reviews, documentation. Power design is the same process.', '**Power electronics:** SMPS, inverters and harmonics map directly onto VSDs, UPS, solar and battery inverters, EV chargers.', '**Standards and compliance:** EMC and product safety (e.g. IEC 62368-1) work shows you can read and apply standards.', '**Test and measurement:** scopes, analysers and fault-finding transfer to commissioning and power quality work.', '**Software and data:** scripting (Python) is valued for studies and automation.'] },
      { an: 'Frame it as moving up the power scale, not starting over: "I have been designing power conversion at watts to kilowatts; I want to design the systems that feed it."' }
    ] },
    { t: 'Common technical interview questions', b: [
      { ol: ['**Why are transformers rated in kVA?** Their losses and heating depend on voltage and current, not the load\u2019s power factor.', '**Walk me through sizing a cable.** Find I_b, choose I_n ≥ I_b, apply correction factors to get I_t, pick a cable, then check voltage drop, Zs (disconnection time) and fault withstand (adiabatic).', '**What is the difference between TN-S, TN-C-S and TT?** How the earth is provided: separate conductor, combined PEN split at the cut-out, or own electrode; and what that means for protection.', '**What is discrimination and how do you achieve it?** Only the nearest device trips; grade with time and current settings, fuse ratios or manufacturer selectivity tables, checked at maximum fault level.', '**How do you calculate the fault level at a transformer?** I_sc ≈ I_FL × 100/Z%, then add source and cable impedance downstream.', '**What does an RCD do and which type would you use for an EV charger?** Compares line and neutral current; Type B, or Type A with 6 mA DC detection in the charger.', '**Why do we transmit at high voltage?** Lower current, so far lower I²R losses.', '**What is power factor and why correct it?** P/S; lower current, losses and charges.'] },
      { job: 'Also expect: "Tell me about a design you are proud of", "Describe a time you found an error in your work", and a short hand calculation. Bring a notebook and show your working.' }
    ] },
    { t: 'Chartership and next steps', b: [
      { ul: ['Join the **IET** (Institution of Engineering and Technology). It publishes BS 7671 with BSI and is licensed by the Engineering Council to assess professional registration (IEng, CEng).', '**CEng** (Chartered Engineer) or **IEng** (Incorporated Engineer) are assessed against UK-SPEC competences. Your electronics experience counts.', 'Useful short courses: BS 7671 (City & Guilds 2382), design and verification (C&G 2396), and software training (Amtech, ETAP, PowerFactory).', 'A hands-on project, like the mini power board, gives you a story to tell in interviews.'] },
      { check: { q: 'Which organisation co-publishes BS 7671 and assesses professional registration for many UK electrical engineers?', o: ['Ofgem', 'The IET', 'NESO', 'The HSE'], a: 1, why: 'BS 7671 is the IET Wiring Regulations, published with BSI.' } }
    ] }
  ],
  recap: ['Jobs: building services consultancies, DNOs/ICPs, renewables, data centres, transmission.', 'Sell design discipline, power electronics, standards, test skills.', 'Know the classic questions: kVA, cable sizing, earthing, discrimination, fault level, RCD types, HV transmission, pf.', 'Join the IET; work towards IEng/CEng; C&G 2382/2396 help.'],
  quiz: [
    { q: 'Best short answer to "why are transformers rated in kVA?"', o: ['Because kVA is bigger', 'Heating depends on voltage and current, not the load\u2019s power factor', 'Because they are AC', 'Tradition'], a: 1, why: 'A transformer doesn\u2019t know the load\u2019s pf; its losses depend on V and I.' },
    { q: 'In a cable sizing walkthrough, which comes first?', o: ['Voltage drop', 'Design current I_b', 'Adiabatic check', 'Choosing the CPC'], a: 1, why: 'Everything follows from the design current.' },
    { q: 'Which RCD arrangement suits most EV chargers?', o: ['Type AC', 'Type B, or Type A with 6 mA DC detection in the charger', 'No RCD', 'Type F only'], a: 1, why: 'Smooth DC fault currents can blind Type AC/A RCDs.' },
    { q: 'Which course covers BS 7671 requirements?', o: ['C&G 2382', 'IEEE 1584', 'G99', 'IEC 61850'], a: 0, why: 'City & Guilds 2382 is the BS 7671 qualification.' },
    { q: 'Which skill from electronics maps most directly onto VSDs, UPS and EV chargers?', o: ['PCB layout', 'Power electronics and harmonics', 'RF design', 'Firmware'], a: 1, why: 'They are all power converters.' },
    { q: 'An ICP is...', o: ['an independent connections provider that builds network connections for adoption by DNOs', 'an insulation class', 'a type of relay', 'an inverter'], a: 0, why: 'ICPs design and build contestable connection works.' },
    { q: 'Redundancy "N+1" means...', o: ['one more unit than needed, so one can fail', 'double everything', 'no backup', 'one unit only'], a: 0, why: '2N is a full duplicate; N+1 is one spare.' }
  ],
  cards: [['Main UK employers for power design', 'M&E consultancies, DNOs/ICPs, renewables developers, data centres, transmission/contractors'], ['Cable sizing walkthrough', 'I_b → I_n → correction factors → I_t → cable → VD, Zs, adiabatic'], ['N+1 vs 2N', 'N+1: one spare unit. 2N: a complete duplicate system.'], ['Professional registration', 'IET; IEng or CEng via UK-SPEC'], ['Useful courses', 'C&G 2382 (BS 7671), C&G 2396 (design), software training']],
  gens: []
});
