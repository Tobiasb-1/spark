/* Module file m11, shown in the app as Module 10: Specialist sectors. */
SPARK.addModule({ id: 'm11', n: 10, title: 'Specialist sectors', blurb: 'Data centres, hazardous areas, motors and drives, rail, plus good-to-know overviews of lighting and fire alarm systems.' });

SPARK.addTopic({
  id: 'm11t1', mod: 'm11', title: 'Data centres', mins: 14,
  intro: 'Power that must never go off: UPS, generators, redundancy (N+1, 2N), Tier levels and efficiency.',
  sections: [
    { t: 'The power chain', b: [
      'A data centre\u2019s IT load must keep running through any supply problem. The usual chain is: grid supply → transformer → main switchboard → **UPS** → power distribution units (PDUs) → server racks. A **standby generator** backs up the grid.',
      { ul: ['When the grid fails, **UPS batteries** carry the load instantly (typically for 5 to 15 minutes, or seconds with a flywheel UPS).', 'The generator starts and takes the load within about 10 to 15 seconds. The UPS then recharges.', 'An **ATS** (automatic transfer switch) or a set of breakers with interlocks moves the load between grid and generator.'] },
      { tbl: { head: ['UPS type', 'How it works', 'Use'], rows: [
        ['Offline (standby)', 'Load on mains; switches to inverter in a few ms', 'PCs and small loads'],
        ['Line-interactive', 'Mains with voltage correction; inverter on standby', 'Small server rooms'],
        ['Online double conversion', 'Always rectifies to DC and inverts back: no break at all', 'Data centres (IEC 62040-3 class VFI)']] } },
      { diff: 'A double-conversion UPS is a big rectifier, DC link with batteries, and inverter: the same blocks as a VSD or a battery inverter.' }
    ] },
    { t: 'Redundancy', b: [
      { tbl: { head: ['Term', 'Meaning', 'Example (load needs 2 UPS modules)'], rows: [
        ['N', 'Exactly enough capacity, no spare', '2 modules'],
        ['N+1', 'One spare unit', '3 modules'],
        ['2N', 'A complete second system (A and B supplies)', '2 + 2 modules on separate paths'],
        ['2N+1', 'Two full systems, each with a spare', '3 + 3 modules']] } },
      { f: 'Units for N+1 = (units needed for the load, rounded up) + 1' },
      { ex: { t: 'Sizing UPS modules', q: 'An IT load of 900 kW is fed from 400 kW UPS modules. How many modules for N+1?', s: ['900 ÷ 400 = 2.25, round up to 3 (that is N)', 'N+1 = 3 + 1 = 4'], a: '4 modules' } },
      { ul: ['Servers usually have **two power supplies**, fed from separate A and B paths, so a whole path can fail or be maintained.', '**Concurrently maintainable** means any part can be taken out for maintenance without stopping the IT load.'] }
    ] },
    { t: 'Tiers and efficiency', b: [
      { tbl: { head: ['Uptime Institute Tier', 'Key idea', 'Often-quoted availability'], rows: [
        ['Tier I', 'Basic capacity, single path, no redundancy', '99.671%'],
        ['Tier II', 'Redundant components (N+1), single path', '99.741%'],
        ['Tier III', 'Concurrently maintainable: multiple paths, one active', '99.982%'],
        ['Tier IV', 'Fault tolerant: survives any single failure', '99.995%']] } },
      { p: 'The availability figures are the ones commonly quoted from an older Uptime Institute paper. The Uptime Institute now defines tiers by design (redundancy and maintainability), not by a percentage.' },
      { f: 'PUE = total facility energy ÷ IT equipment energy', note: 'Power usage effectiveness. 1.0 would be perfect (no cooling or losses). New sites aim for about 1.2 to 1.4; the industry average is nearer 1.5 to 1.6.' },
      { ex: { q: 'A site uses 13,000 MWh a year, of which the IT equipment uses 10,000 MWh. Find the PUE.', s: ['PUE = 13,000 ÷ 10,000'], a: '1.3' } },
      { job: 'Data centre electrical design is a big UK growth area: HV intake substations, generator farms, UPS and PDU design, discrimination studies, arc flash studies and commissioning.' },
      { check: { q: 'A 2N system means...', o: ['one spare unit', 'two complete independent systems', 'two times the voltage', 'no redundancy'], a: 1, why: 'Each of the A and B systems can carry the full load alone.' } }
    ] }
  ],
  recap: ['Grid → transformer → switchboard → UPS → PDU → racks; generator as backup.', 'UPS bridges the gap until the generator takes over (about 10 to 15 s).', 'Online double conversion UPS: no break (VFI).', 'N+1 one spare; 2N full duplicate; 2N+1 both.', 'Tiers I to IV; Tier III concurrently maintainable; Tier IV fault tolerant.', 'PUE = total ÷ IT energy; new sites aim for about 1.2 to 1.4.'],
  quiz: [
    { q: 'Which UPS type gives no break at all when the mains fails?', o: ['Offline', 'Line-interactive', 'Online double conversion', 'None'], a: 2, why: 'The load always runs from the inverter.' },
    { q: 'An IT load of 1,100 kW with 500 kW modules. How many for N+1?', o: ['3', '4', '5', '6'], a: 1, why: '1,100 ÷ 500 = 2.2 → 3; N+1 = 4.' },
    { q: 'A Tier III data centre is...', o: ['basic, single path', 'concurrently maintainable', 'fault tolerant to any failure', 'off-grid'], a: 1, why: 'Tier IV is fault tolerant.' },
    { q: 'PUE stands for...', o: ['Power usage effectiveness', 'Peak use estimate', 'Primary UPS efficiency', 'Power unit equipment'], a: 0, why: 'Total facility energy ÷ IT energy.' },
    { q: 'A site with 5 MW total load and 4 MW IT load has a PUE of...', o: ['0.8', '1.0', '1.25', '9'], a: 2, why: '5 ÷ 4 = 1.25.' },
    { q: 'How long does a UPS typically need to carry the load in a mains failure?', o: ['Until the generator takes over, typically 10 to 15 s (batteries sized for minutes)', 'A full day', 'Never', 'One hour minimum by law'], a: 0, why: 'Batteries are usually sized for 5 to 15 minutes to allow margin.' },
    { q: 'Servers with two power supplies fed from A and B paths allow...', o: ['higher voltage', 'one whole path to fail or be maintained without stopping the server', 'lower PUE', 'cheaper cables'], a: 1, why: 'That is the basis of 2N designs.' },
    { q: 'An ATS...', o: ['measures power factor', 'switches the load between mains and generator automatically', 'is a type of UPS battery', 'cools the servers'], a: 1, why: 'Automatic transfer switch.' }
  ],
  cards: [['N+1', 'One spare unit beyond what the load needs'], ['2N', 'Two complete independent systems (A and B)'], ['Tier III', 'Concurrently maintainable'], ['Tier IV', 'Fault tolerant'], ['PUE', 'Total facility energy ÷ IT energy'], ['Online double conversion UPS', 'Rectifier + DC link + inverter: no break (VFI)']],
  gens: ['nplus1', 'pue']
});

SPARK.addTopic({
  id: 'm11t2', mod: 'm11', title: 'Hazardous areas (ATEX and DSEAR)', mins: 14,
  intro: 'Where flammable gas or dust can cause an explosion, how areas are zoned, and the types of Ex equipment.',
  sections: [
    { t: 'Zones', b: [
      'If flammable gas, vapour or dust can be present, an electrical spark or hot surface could ignite it. The area is **classified into zones** by how often an explosive atmosphere is likely.',
      { tbl: { head: ['Gas zone', 'Dust zone', 'Explosive atmosphere is present...', 'Equipment category / EPL'], rows: [
        ['Zone 0', 'Zone 20', 'continuously or for long periods', 'Category 1 / Ga, Da'],
        ['Zone 1', 'Zone 21', 'likely in normal operation, occasionally', 'Category 2 / Gb, Db'],
        ['Zone 2', 'Zone 22', 'not likely, and only briefly if it does', 'Category 3 / Gc, Dc']] } },
      { ul: ['In GB, **DSEAR 2002** (Dangerous Substances and Explosive Atmospheres Regulations) requires employers to assess and classify these areas.', 'Equipment must be certified for use there: under UKEX/ATEX equipment rules, marked with the **Ex** symbol.', 'Design and installation follow **BS EN 60079-14**; area classification BS EN 60079-10-1 (gas) and 10-2 (dust); inspection BS EN 60079-17.'] },
      { an: 'Zone 0 is inside the petrol tank, Zone 1 is right by the pump nozzle, Zone 2 is the wider forecourt nearby where vapour would only appear briefly after a spill.' }
    ] },
    { t: 'Protection concepts', b: [
      { tbl: { head: ['Code', 'Name', 'Idea'], rows: [
        ['Ex d', 'Flameproof', 'An explosion inside the enclosure is contained and cannot escape'],
        ['Ex e', 'Increased safety', 'Designed so sparks and hot spots cannot happen'],
        ['Ex i (ia, ib, ic)', 'Intrinsic safety', 'Energy is limited so low that a spark cannot ignite the gas'],
        ['Ex p', 'Pressurised', 'Enclosure kept at positive pressure with clean air'],
        ['Ex m', 'Encapsulation', 'Parts sealed in resin'],
        ['Ex t', 'Dust protection by enclosure', 'Dust-tight enclosure with limited surface temperature']] } },
      { diff: 'Intrinsic safety is pure electronics: zener barriers or galvanic isolators limit voltage and current, and the energy stored in cable capacitance and inductance must stay below what can ignite the gas.' }
    ] },
    { t: 'Gas groups and temperature classes', b: [
      { tbl: { head: ['Gas group', 'Example gas', 'Ease of ignition'], rows: [['IIA', 'Propane', 'Hardest of the three'], ['IIB', 'Ethylene', 'Medium'], ['IIC', 'Hydrogen, acetylene', 'Easiest: needs the most protection']] } },
      { tbl: { head: ['Temperature class', 'Max surface temperature'], rows: [['T1', '450 °C'], ['T2', '300 °C'], ['T3', '200 °C'], ['T4', '135 °C'], ['T5', '100 °C'], ['T6', '85 °C']] } },
      { ul: ['Equipment must have a T class whose maximum surface temperature is **below the auto-ignition temperature** of the gas.', 'IIC equipment can also be used for IIB and IIA; T6 equipment is also fine where T4 is needed.', 'People working on Ex equipment usually hold **CompEx** certification.'] },
      { job: 'Oil and gas, chemical plants, distilleries, water treatment (methane), battery rooms and hydrogen projects all need hazardous area design: zone drawings, equipment selection, cable glands and earthing, and inspection records.' },
      { check: { q: 'Which zone has an explosive gas atmosphere present continuously or for long periods?', o: ['Zone 0', 'Zone 1', 'Zone 2', 'Zone 22'], a: 0, why: 'Zone 0 needs Category 1 (Ga) equipment.' } }
    ] }
  ],
  recap: ['Gas zones 0, 1, 2; dust zones 20, 21, 22 (0 = most often).', 'Category 1/2/3 equipment; EPL Ga/Gb/Gc.', 'GB law: DSEAR 2002; design BS EN 60079-14.', 'Ex d flameproof, Ex e increased safety, Ex i intrinsic safety, Ex p pressurised, Ex m encapsulation, Ex t dust.', 'Gas groups IIA, IIB, IIC (hydrogen hardest to protect against).', 'T1 450 °C down to T6 85 °C; must be below the gas ignition temperature.'],
  quiz: [
    { q: 'Zone 1 means an explosive atmosphere is...', o: ['always present', 'likely in normal operation, occasionally', 'never present', 'only present in dust'], a: 1, why: 'Zone 0 continuous; Zone 2 unlikely and brief.' },
    { q: 'The dust equivalent of gas Zone 2 is...', o: ['Zone 20', 'Zone 21', 'Zone 22', 'Zone 3'], a: 2, why: '0/1/2 for gas map to 20/21/22 for dust.' },
    { q: 'Which GB regulations require hazardous area classification at work?', o: ['EAWR 1989', 'DSEAR 2002', 'CDM 2015', 'ESQCR 2002'], a: 1, why: 'Dangerous Substances and Explosive Atmospheres Regulations.' },
    { q: 'Ex d protection works by...', o: ['limiting energy', 'containing an internal explosion', 'pressurising with air', 'sealing in resin'], a: 1, why: 'Flameproof enclosures stop flame escaping through their joints.' },
    { q: 'Intrinsic safety (Ex i) works by...', o: ['strong enclosures', 'limiting energy so sparks cannot ignite gas', 'cooling', 'water spray'], a: 1, why: 'Barriers or isolators limit voltage and current.' },
    { q: 'Hydrogen is in gas group...', o: ['I', 'IIA', 'IIB', 'IIC'], a: 3, why: 'IIC is the most easily ignited group.' },
    { q: 'T4 equipment has a maximum surface temperature of...', o: ['450 °C', '200 °C', '135 °C', '85 °C'], a: 2, why: 'T1 450, T2 300, T3 200, T4 135, T5 100, T6 85 °C.' },
    { q: 'The main standard for electrical installation design in hazardous areas is...', o: ['BS EN 60079-14', 'BS 5266', 'BS 7671 Section 712', 'G99'], a: 0, why: 'Part 17 covers inspection; 10-1 covers gas area classification.' }
  ],
  cards: [['Gas zones', '0 continuous; 1 likely; 2 unlikely and brief'], ['Dust zones', '20, 21, 22'], ['DSEAR', 'Dangerous Substances and Explosive Atmospheres Regulations 2002'], ['Ex d / Ex e / Ex i', 'Flameproof / increased safety / intrinsic safety'], ['Gas groups', 'IIA propane, IIB ethylene, IIC hydrogen'], ['T classes', 'T1 450, T2 300, T3 200, T4 135, T5 100, T6 85 °C']],
  gens: []
});

SPARK.addTopic({
  id: 'm11t3', mod: 'm11', title: 'Motors and drives in depth', mins: 15,
  intro: 'Choosing between DOL, soft starters and VSDs, energy savings on fans and pumps, motor control centres and drive problems.',
  sections: [
    { t: 'Choosing a starting method', b: [
      { tbl: { head: ['Method', 'Starting current', 'Starting torque', 'Use'], rows: [
        ['DOL', '6 to 8 × FLC', 'Full', 'Small motors, strong supplies'],
        ['Star-delta', 'About 1/3 of DOL', 'About 1/3', 'Light-load starts (older method)'],
        ['Soft starter', 'Adjustable, often 2.5 to 4 × FLC', 'Falls with voltage squared', 'Pumps, fans, conveyors: smooth start, fixed speed'],
        ['VSD', 'About 1 to 1.5 × FLC', 'Full torque available from zero speed', 'Speed control and energy saving']] } },
      { f: 'Torque ∝ voltage²', note: 'A soft starter that starts at 50% voltage gives only about 25% of DOL starting torque.' },
      { ul: ['A **soft starter** uses thyristors to ramp the voltage up. It is usually bypassed by a contactor once at full speed.', 'A **VSD** (inverter) rectifies to DC and builds a new variable-frequency supply. Keeping V/f constant keeps the flux, and so torque, constant.'] }
    ] },
    { t: 'Fans and pumps: the affinity laws', b: [
      { f: 'Flow ∝ speed      Pressure ∝ speed²      Power ∝ speed³' },
      { ex: { t: 'Slowing a fan', q: 'A fan uses 30 kW at full speed. A VSD runs it at 80% speed. Roughly what power does it use now?', s: ['Power ∝ speed³', 'P = 30 × 0.8³ = 30 × 0.512', '= 15.4 kW'], a: 'About 15 kW: half the power for 80% of the flow' } },
      { ul: ['That cube law is why VSDs on fans and pumps (variable torque loads) save so much energy compared with throttling valves or dampers.', 'Conveyors and hoists are **constant torque** loads: power falls only in proportion to speed.', 'In GB and the EU, most new motors from 0.75 to 1000 kW must meet efficiency class **IE3**, and most 2-, 4- and 6-pole motors from 75 to 200 kW **IE4** (Ecodesign rules).'] }
    ] },
    { t: 'Motor control centres and protection', b: [
      { ul: ['An **MCC** groups motor starters (breaker or fuses, contactor, overload relay, sometimes a drive) in one assembly, built to **BS EN 61439-2**.', '**Forms of separation** (Form 1 to Form 4) describe how much the busbars and units are separated, so one unit can be worked on safely while others run. Form 4 is the highest separation.', 'Motor protection: **overload relays** (trip class 10, 20 or 30 for normal to heavy starting), short-circuit protection, and on large motors thermistors, earth fault and negative sequence protection.'] },
      { warn: ['VSDs cause harmonics: check against G5, use reactors or AFE drives where needed.', 'Fast switching (high dv/dt) stresses motor insulation on long cables and can cause **bearing currents**. Use output filters, insulated bearings or shaft earthing.', 'Use screened (EMC) motor cable with the screen bonded 360° at both ends to keep interference down.'] },
      { diff: 'A VSD is a three-phase inverter with PWM, a DC link and gate drivers. Bearing currents and dv/dt problems are EMC problems you already know from SMPS design.' },
      { check: { q: 'A pump at 70% speed uses roughly what fraction of full-speed power?', o: ['70%', '49%', '34%', '10%'], a: 2, why: '0.7³ = 0.343.' } }
    ] }
  ],
  recap: ['DOL 6 to 8 × FLC; star-delta about 1/3; soft starter reduced voltage; VSD about 1 to 1.5 × FLC.', 'Torque ∝ V²: soft starters reduce torque a lot.', 'Affinity laws: flow ∝ n, pressure ∝ n², power ∝ n³.', 'VSDs save most on fans and pumps (variable torque).', 'IE3 minimum for most new motors; IE4 for most 2-, 4- and 6-pole motors from 75 to 200 kW.', 'MCCs to BS EN 61439-2; Forms 1 to 4.', 'Drive issues: harmonics, dv/dt, bearing currents, EMC.'],
  quiz: [
    { q: 'A soft starter starts a motor at 60% voltage. Starting torque compared with DOL is about...', o: ['60%', '36%', '20%', '100%'], a: 1, why: 'Torque ∝ V²: 0.6² = 0.36.' },
    { q: 'Which starting method also gives speed control?', o: ['DOL', 'Star-delta', 'Soft starter', 'VSD'], a: 3, why: 'Soft starters only control the start and stop.' },
    { q: 'For a fan, power varies with speed to the power of...', o: ['1', '2', '3', '0.5'], a: 2, why: 'Affinity laws: power ∝ speed³.' },
    { s: 'Fans and pumps: the affinity laws', q: 'A 22 kW pump is slowed to 90% speed. Approximate power?', o: ['19.8 kW', '17.8 kW', '16.0 kW', '22 kW'], a: 2, why: '22 × 0.9³ = 22 × 0.729 = 16.0 kW.' },
    { q: 'A conveyor is a...', o: ['variable torque load', 'constant torque load', 'zero torque load', 'generator'], a: 1, why: 'Power falls only in proportion to speed.' },
    { q: 'MCCs are built to...', o: ['BS EN 61439-2', 'BS 5266', 'G98', 'BS EN 62305'], a: 0, why: 'The low-voltage switchgear assemblies standard.' },
    { q: 'Form 4 separation in an MCC means...', o: ['no separation', 'the highest level of separation between busbars, units and terminals', 'IP rating 4', 'four motors only'], a: 1, why: 'It allows safe work on one unit while others stay live.' },
    { q: 'Long motor cables on VSDs can cause...', o: ['lower efficiency only', 'voltage spikes at the motor (dv/dt) and bearing currents', 'better power factor', 'nothing'], a: 1, why: 'Reflected waves can double the voltage at the motor terminals.' },
    { q: 'Overload relay trip class 30 suits...', o: ['very easy starts', 'heavy starts with long run-up times', 'lighting', 'heaters'], a: 1, why: 'Class 10 is normal; 20 and 30 allow longer starts.' }
  ],
  cards: [['Soft starter torque', 'Torque ∝ V²'], ['Affinity laws', 'Flow ∝ n; pressure ∝ n²; power ∝ n³'], ['Variable vs constant torque', 'Fans/pumps variable (big VSD savings); conveyors constant'], ['Motor efficiency rules', 'IE3 most new motors 0.75–1000 kW; IE4 for most 2/4/6-pole 75–200 kW'], ['MCC standard', 'BS EN 61439-2; Forms 1 to 4'], ['VSD problems', 'Harmonics, dv/dt, bearing currents, EMC']],
  gens: ['affinity', 'softtorque']
});

SPARK.addTopic({
  id: 'm11t4', mod: 'm11', title: 'Rail electrification', mins: 12,
  intro: 'How UK trains get their power: 25 kV AC overhead lines and 750 V DC third rail, and the design challenges of each.',
  sections: [
    { t: 'The two main UK systems', b: [
      { tbl: { head: ['System', 'Where', 'Key features'], rows: [
        ['25 kV AC 50 Hz overhead line (OLE)', 'Main lines (West Coast, East Coast, Great Western and others)', 'Few feeder stations, high voltage means low current; single-phase load on the grid'],
        ['750 V DC third rail', 'Southern England (south of London)', 'Many substations (every few km), very high currents'],
        ['630 V DC fourth rail', 'London Underground', 'Separate positive and negative rails']] } },
      { ul: ['25 kV systems take a **single-phase** supply from the grid (two phases of a 132, 275 or 400 kV network), which creates **unbalance**. Feeder stations are connected to different phase pairs to spread it.', '**Auto-transformer** (2 × 25 kV) feeding reduces voltage drop and interference over long distances.', '**Neutral sections** separate areas fed from different phases.'] },
      { an: 'DC third rail is like a garden hose at low pressure: you need lots of taps (substations) close together. 25 kV AC is a high-pressure main: a few big pumping stations feed long distances.' }
    ] },
    { t: 'Design challenges', b: [
      { ul: ['**Stray current corrosion (DC):** some return current leaks from the running rails into the ground and corrodes buried metal like pipes and rebar. Rails are insulated and stray currents monitored.', '**Touch voltage:** rails rise in voltage during traction current and faults, so earthing and bonding of nearby structures is carefully designed.', '**Regenerative braking:** trains feed energy back; DC systems may need storage or inverting substations to use it.', '**EMC:** traction currents can interfere with signalling and telecoms, so immunisation is designed in.', '**Signalling power supplies** are separate, highly reliable systems (on Network Rail often 650 V distribution).'] },
      { job: 'Rail electrical design roles (E&P, OLE, traction power, signalling power) are common in the UK: Network Rail, TfL, HS2 and their consultants and contractors all hire. Network Rail has its own standards on top of BS 7671.' },
      { diff: 'Modern trains are rolling power electronics: rectifiers, traction inverters and auxiliary converters. Harmonics and EMC from trains are a big part of compatibility studies.' },
      { check: { q: 'Why does 25 kV AC need far fewer substations than 750 V DC?', o: ['AC is safer', 'Higher voltage means much lower current and voltage drop for the same power', 'DC cannot travel', 'Trains use less power on AC'], a: 1, why: 'Same power at about 33 times the voltage needs about 1/33 of the current.' } }
    ] }
  ],
  recap: ['UK main lines: 25 kV AC 50 Hz overhead; Southern: 750 V DC third rail; Underground: 630 V DC fourth rail.', '25 kV is single-phase from the grid: causes unbalance; neutral sections between phase feeds.', 'Auto-transformer (2 × 25 kV) feeding for long lines.', 'DC issues: stray current corrosion, many substations, high currents.', 'Also: touch voltage, regenerative braking, EMC with signalling.'],
  quiz: [
    { q: 'UK main line electrification is mostly...', o: ['750 V DC', '25 kV AC 50 Hz overhead', '1500 V DC', '11 kV AC'], a: 1, why: '750 V DC third rail is used south of London.' },
    { q: 'Third rail in southern England runs at about...', o: ['230 V', '400 V AC', '750 V DC', '25 kV'], a: 2, why: '750 V DC nominal.' },
    { q: 'A major problem with DC traction is...', o: ['stray current corrosion of buried metalwork', 'too few substations', 'low current', 'frequency drift'], a: 0, why: 'Leakage currents from the rails corrode pipes and rebar.' },
    { q: '25 kV feeder stations cause grid unbalance because...', o: ['they are DC', 'they draw a single-phase load', 'they use capacitors', 'they generate power'], a: 1, why: 'Feeders are spread across different phase pairs to balance it.' },
    { q: 'Neutral sections on overhead lines...', o: ['separate sections fed from different phases', 'carry neutral current', 'are earthed always', 'boost voltage'], a: 0, why: 'Trains coast through them with power off.' },
    { q: 'London Underground uses...', o: ['25 kV AC', 'a 630 V DC four-rail system', '750 V DC third rail only', '11 kV'], a: 1, why: 'Separate positive and negative conductor rails.' }
  ],
  cards: [['UK main line electrification', '25 kV AC 50 Hz overhead line'], ['Southern region', '750 V DC third rail'], ['London Underground', '630 V DC fourth rail'], ['DC traction main issue', 'Stray current corrosion'], ['Neutral section', 'Separates OLE sections fed from different phases'], ['Auto-transformer feeding', '2 × 25 kV: less voltage drop and interference']],
  gens: []
});

SPARK.addTopic({
  id: 'm11t5', mod: 'm11', title: 'Good to know: lighting and fire alarm systems', mins: 10,
  intro: 'Short overviews for interviews and building projects: lux levels, emergency lighting, fire alarm categories and life-safety supplies.',
  sections: [
    { t: 'Lighting basics', b: [
      { ul: ['**Illuminance** is measured in **lux** (lumens per m²). Typical design levels from BS EN 12464-1: offices about **500 lux**, corridors about 100 lux.', 'Designers use software (DIALux, Relux) or the lumen method.', 'Lighting circuits are usually 6 A or 10 A; LED drivers have high inrush and harmonic currents, which affects MCB choice.'] },
      { f: 'E = (N × Φ × UF × MF) ÷ A', where: [['E', 'average illuminance (lux)'], ['N', 'number of luminaires'], ['Φ', 'lumens per luminaire'], ['UF', 'utilisation factor (how much light reaches the work plane)'], ['MF', 'maintenance factor (dirt and ageing, often about 0.8)'], ['A', 'area (m²)']] },
      { ex: { t: 'Lumen method', q: 'A 10 m × 8 m office has 12 LED panels of 4,000 lm. UF = 0.6, MF = 0.8. Find the average illuminance.', s: ['E = (12 × 4,000 × 0.6 × 0.8) ÷ 80', '= 23,040 ÷ 80', '= 288 lux'], a: '288 lux: not enough for an office (about 500 lux needed)' } }
    ] },
    { t: 'Emergency lighting (BS 5266)', b: [
      { ul: ['Emergency lighting lets people escape safely if the normal lighting fails. Design follows **BS 5266-1** (with BS EN 1838 for light levels).', 'Typical minimum levels: **1 lux** on the centre line of escape routes, **0.5 lux** in open areas, higher for high-risk task areas.', 'Duration is usually **3 hours** (1 hour is allowed only in some premises where people leave straight away and do not return).', 'Testing: a short **monthly** functional test and a **full-duration annual** test.', 'Self-contained luminaires have their own battery; central battery systems feed many luminaires with fire-resistant cable.'] }
    ] },
    { t: 'Fire alarm and life-safety supplies', b: [
      { ul: ['Non-domestic fire alarm design follows **BS 5839-1**. Categories: **L1 to L5** (life protection), **P1 and P2** (property protection), **M** (manual only). L1 covers the whole building.', 'Homes follow **BS 5839-6** (Grades and Categories, e.g. Grade D1, Category LD2).', 'Fire alarm cables must be fire-resisting: BS 5839-1 has **standard** and **enhanced** grades, enhanced for larger or phased-evacuation buildings.', 'Life-safety and firefighting systems (sprinkler pumps, smoke extract, firefighting lifts) need supplies that keep working in a fire: **BS 7671 Chapter 56** (safety services) and **BS 8519** for cable selection.', 'Sprinkler pump supplies are usually taken from the supply side of the main switch so they cannot be switched off by accident.'] },
      { job: 'In an energy company you will rarely design these, but substation buildings still need fire detection and emergency lighting, and interviewers sometimes check you know the standards exist.' },
      { check: { q: 'What illuminance is typical for office design?', o: ['50 lux', '150 lux', '500 lux', '5,000 lux'], a: 2, why: 'BS EN 12464-1 gives 500 lux for office tasks like writing and reading.' } }
    ] }
  ],
  recap: ['Lux = lumens per m²; offices about 500 lux.', 'Lumen method: E = N Φ UF MF ÷ A.', 'Emergency lighting BS 5266-1: 1 lux escape routes, 0.5 lux open areas, usually 3 h.', 'Monthly short test, annual full-duration test.', 'Fire alarms BS 5839-1 (L1 to L5, P1, P2, M); homes BS 5839-6.', 'Life-safety supplies: BS 7671 Chapter 56 and BS 8519.'],
  quiz: [
    { q: 'Illuminance is measured in...', o: ['lumens', 'lux', 'candela', 'watts'], a: 1, why: 'Lux = lumens per square metre.' },
    { s: 'Emergency lighting (BS 5266)', q: 'Emergency lighting design in the UK follows...', o: ['BS 5266-1', 'BS 5839-1', 'BS 7671 Section 722', 'G99'], a: 0, why: 'BS 5839-1 is fire detection and alarm.' },
    { q: 'Minimum emergency lighting on the centre line of an escape route is...', o: ['0.1 lux', '1 lux', '10 lux', '100 lux'], a: 1, why: '1 lux on the centre line; 0.5 lux in open areas.' },
    { q: 'A fire alarm Category L1 system covers...', o: ['escape routes only', 'the whole building', 'property only', 'manual call points only'], a: 1, why: 'L1 is the highest life-protection category.' },
    { q: 'Emergency lighting must be tested for its full duration...', o: ['daily', 'monthly', 'annually', 'never'], a: 2, why: 'Short functional tests monthly; full duration annually.' },
    { q: '20 luminaires × 3,000 lm, UF 0.5, MF 0.8, in 100 m². Illuminance?', o: ['240 lux', '300 lux', '480 lux', '600 lux'], a: 0, why: '20 × 3,000 × 0.5 × 0.8 ÷ 100 = 240 lux.' },
    { q: 'Cables for life-safety and firefighting systems are selected using...', o: ['BS 8519', 'BS 1363', 'G98', 'BS EN 62305'], a: 0, why: 'BS 8519 covers fire-resistant cables for life safety and firefighting.' }
  ],
  cards: [['Office lighting level', 'About 500 lux (BS EN 12464-1)'], ['Lumen method', 'E = N × Φ × UF × MF ÷ A'], ['Emergency lighting standard', 'BS 5266-1; 1 lux escape routes; usually 3 h'], ['Fire alarm standard', 'BS 5839-1 (non-domestic), BS 5839-6 (homes)'], ['Fire alarm categories', 'L1–L5 life, P1–P2 property, M manual'], ['Life-safety supplies', 'BS 7671 Chapter 56; cables BS 8519']],
  gens: ['lumen']
});
