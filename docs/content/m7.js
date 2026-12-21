/* Module 7: The modern grid */
SPARK.addModule({ id: 'm7', n: 7, title: 'The modern grid', blurb: 'Substations, switchgear, SCADA and automation, and how renewables and batteries connect.' });

SPARK.addTopic({
  id: 'm7t1', mod: 'm7', title: 'Substations, switchgear, SCADA and renewables', mins: 16,
  intro: 'What is inside a substation, how the network is monitored and controlled, and how new generation connects.',
  sections: [
    { t: 'Inside a substation', b: [
      { tbl: { head: ['Equipment', 'Job'], rows: [
        ['Busbars', 'Common connection points that circuits join onto'],
        ['Circuit breakers', 'Make and break load and fault current, operated by protection'],
        ['Disconnectors (isolators)', 'Provide a visible, safe break for maintenance. Operated off-load only'],
        ['Earth switches', 'Connect isolated equipment to earth so it is safe to work on'],
        ['CTs and VTs', 'Feed protection relays and meters'],
        ['Surge arresters', 'Clamp lightning and switching surges'],
        ['Transformers', 'Change voltage level']] } },
      { ul: ['**AIS** (air-insulated switchgear): outdoors, uses air gaps; cheap but takes a lot of space.', '**GIS** (gas-insulated switchgear): compact, sealed in gas. Traditionally SF₆, a very potent greenhouse gas, now being phased out of new medium-voltage switchgear (in the EU from 2026 for equipment up to 24 kV), with vacuum and clean-air alternatives replacing it.', '**Interlocks** stop dangerous sequences, such as opening a disconnector on load or closing an earth switch onto a live circuit.'] },
      { warn: 'A disconnector is not a circuit breaker. It cannot interrupt load or fault current; opening one on load draws a dangerous arc.' }
    ] },
    { t: 'SCADA and automation', b: [
      '**SCADA** (supervisory control and data acquisition) lets control engineers see and operate the network remotely.',
      { ul: ['**RTUs** (remote terminal units) in substations collect measurements and switch states and carry out commands.', 'Protocols: **DNP3** and IEC 60870-5-104 for SCADA links; **IEC 61850** inside modern substations (with fast GOOSE messages between relays).', '**Auto-reclosers** on overhead lines: about 80% of overhead line faults are transient (a branch, a bird, lightning), so the breaker trips and recloses automatically, restoring supply in seconds.', '**FLISR** (fault location, isolation and service restoration): automation finds the faulty section, opens switches around it and closes normally open points to restore everyone else.'] },
      { diff: 'IEC 61850 is Ethernet networking in a substation: switches, VLANs, time sync (PTP), cybersecurity. Electronics and networking skills are in demand here.' }
    ] },
    { t: 'Connecting renewables and batteries', b: [
      { tbl: { head: ['Rule (ENA)', 'Covers'], rows: [['G98', 'Small generation up to 16 A per phase (about 3.68 kW single-phase): install, then notify the DNO'], ['G99', 'Anything bigger: apply to the DNO first; protection and studies required'], ['G100', 'Export limitation schemes: limit export to what the network can take']] } },
      { ul: ['Solar PV, batteries and EV chargers connect through **inverters**: low fault current, harmonics, and fast control.', '**Loss of mains** protection (now RoCoF at 1 Hz/s with a 500 ms delay; vector shift is no longer allowed) disconnects embedded generation if the grid supply is lost, so it does not keep a section energised (islanded) while people think it is dead. Module 8 goes deeper on renewables.', 'High solar output on LV networks can raise voltage above the +10% limit, so DNOs now monitor LV networks and use active network management.', 'DNOs are becoming **DSOs** (distribution system operators), buying flexibility services from customers (batteries, EVs, heat pumps) to avoid reinforcement.'] },
      { ex: { t: 'Is it G98?', q: 'A home wants a 3.6 kW single-phase battery inverter. Does it fit G98?', s: ['G98 limit: 16 A per phase', 'At 230 V: 16 × 230 = 3680 W = 3.68 kW', '3.6 kW ≤ 3.68 kW'], a: 'Yes, it can go under G98 (if it is the only generation at the property)' } },
      { job: 'Grid connection engineers at DNOs and consultancies spend their days on G99 studies: thermal limits, voltage rise, fault level, protection settings. Demand for these skills is high.' }
    ] }
  ],
  recap: ['Substation kit: busbars, CBs, disconnectors, earth switches, CTs/VTs, arresters, transformers.', 'Disconnectors are off-load only; interlocks prevent wrong sequences.', 'SF₆ GIS is being replaced by vacuum and clean-air designs.', 'SCADA + RTUs; DNP3, IEC 60870-5-104, IEC 61850 (GOOSE).', 'About 80% of overhead line faults are transient, so auto-reclose.', 'G98 ≤ 16 A/phase; G99 larger; G100 export limitation. Loss-of-mains protection prevents islanding.'],
  quiz: [
    { q: 'A disconnector can safely...', o: ['break fault current', 'break load current', 'provide an isolation gap when no current flows', 'replace a circuit breaker'], a: 2, why: 'Disconnectors are operated off-load only.' },
    { q: 'Why is SF₆ being phased out of new switchgear?', o: ['It is toxic to touch', 'It is a very potent greenhouse gas', 'It conducts electricity', 'It is too expensive'], a: 1, why: 'SF₆ has a global warming potential over 20,000 times that of CO₂.' },
    { q: 'Roughly what proportion of overhead line faults are transient?', o: ['10%', '30%', '80%', '100%'], a: 2, why: 'That is why auto-reclosing is so effective.' },
    { q: 'IEC 61850 is...', o: ['a cable standard', 'a substation communication standard', 'a fault calculation method', 'a fuse type'], a: 1, why: 'It defines data models and communication (including GOOSE) inside substations.' },
    { q: 'G98 covers generation up to...', o: ['16 A per phase', '32 A per phase', '50 kW', '1 MW'], a: 0, why: 'Above that, G99 applies.' },
    { q: 'Loss-of-mains protection prevents...', o: ['overload', 'unintentional islanding', 'low power factor', 'harmonics'], a: 1, why: 'Generation must disconnect if the grid supply is lost.' },
    { q: 'An RTU is...', o: ['a relay test unit', 'a remote terminal unit that links a substation to SCADA', 'a type of transformer', 'a cable joint'], a: 1, why: 'RTUs gather data and execute commands.' },
    { q: 'FLISR stands for...', o: ['Fault location, isolation and service restoration', 'Feeder load in steady running', 'Fast line insulation safety relay', 'Frequency limit in system response'], a: 0, why: 'Automation that restores healthy sections after a fault.' },
    { q: 'A main concern with lots of rooftop solar on an LV feeder is...', o: ['voltage rise', 'frequency drop', 'more fault current', 'lower losses'], a: 0, why: 'Reverse power flow raises voltage along the feeder.' }
  ],
  cards: [['Disconnector vs circuit breaker', 'Disconnector: off-load isolation gap. CB: makes and breaks load and fault current.'], ['AIS vs GIS', 'Air-insulated (big, cheap) vs gas-insulated (compact, sealed).'], ['SCADA protocols', 'DNP3, IEC 60870-5-104; IEC 61850 in substations (GOOSE).'], ['Auto-reclose reason', 'About 80% of overhead line faults are transient.'], ['G98 / G99 / G100', 'G98 ≤ 16 A/phase; G99 larger; G100 export limitation.'], ['Loss of mains protection', 'RoCoF / vector shift; prevents islanding.'], ['DSO', 'Distribution system operator: DNO that actively manages flexibility.']],
  gens: ['g98']
});
