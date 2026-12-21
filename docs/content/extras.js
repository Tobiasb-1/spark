/* Study tools content: glossary terms, scenario questions and interview talk-through questions.
   Topic ids link each item back to the lesson that covers it. */

/* ---------- Glossary: [term, meaning, topic id] ---------- */
SPARK.addTerms([
  ['AC', 'Alternating current: current that reverses direction, 50 times a second (50 Hz) in the UK.', 'm1t2'],
  ['ACB', 'Air circuit breaker: a large breaker (typically about 800 A to 6300 A) used as an incomer or big outgoing way on a main LV switchboard.', 'm4t1'],
  ['ADS', 'Automatic disconnection of supply: the main BS 7671 method of protecting against electric shock. A fault to earth makes a big enough current to trip the device within the required time.', 'm4t6'],
  ['AFDD', 'Arc fault detection device: senses the electrical signature of dangerous arcing (for example a damaged cable) and disconnects the circuit.', 'm4t5'],
  ['Ampere-turns', 'Current × number of turns: the "push" that creates magnetic flux in a coil (magnetomotive force).', 'm0t4'],
  ['Apparent power (S)', 'Voltage × current, in VA or kVA. It sets the size of cables and transformers.', 'm1t3'],
  ['Arc flash', 'A dangerous release of heat, light and pressure from an arcing fault through air.', 'm10t4'],
  ['ATS', 'Automatic transfer switch: changes a load from the mains to a standby generator (and back) automatically.', 'm2t3'],
  ['Auto-recloser', 'A breaker on an overhead line that trips for a fault and recloses automatically, because most overhead line faults are transient.', 'm7t1'],
  ['BESS', 'Battery energy storage system.', 'm9t3'],
  ['BMS', 'Battery management system: monitors and protects each cell in a battery.', 'm9t3'],
  ['Breaking capacity', 'The largest fault current a device can safely interrupt, e.g. 6 kA or 10 kA for an MCB.', 'm1t1'],
  ['BS 7671', 'The IET Wiring Regulations: the UK standard for low-voltage installations (18th edition, currently with Amendment 4:2026).', 'm8t1'],
  ['Busbar', 'A solid bar (usually copper) that circuits connect onto in a switchboard or substation.', 'm7t1'],
  ['C-rate', 'Battery charge or discharge power divided by its energy capacity. 0.5C empties it in 2 hours.', 'm9t3'],
  ['Capacity factor', 'Energy produced in a period ÷ (rated power × hours in that period).', 'm9t2'],
  ['CDM 2015', 'The Construction (Design and Management) Regulations: give designers legal duties to reduce health and safety risks.', 'm8t1'],
  ['CPC', 'Circuit protective conductor: the earth wire of a circuit (green-and-yellow).', 'm4t6'],
  ['CT', 'Current transformer: steps a large primary current down (e.g. 600/5 A) to feed relays and meters.', 'm6t1'],
  ['Delta (Δ)', 'A three-phase connection where windings form a triangle. Line current = √3 × phase current.', 'm1t5'],
  ['Demand factor', 'Maximum demand ÷ connected load for a group of loads.', 'm4t2'],
  ['DFIG', 'Doubly fed induction generator: a wind turbine generator whose rotor is fed by a converter of about 30% rating.', 'm9t2'],
  ['Differential protection', 'Protection that compares current going into and out of a zone, and trips if they differ (ANSI 87).', 'm6t3'],
  ['Discrimination', 'Also called selectivity: only the protective device nearest a fault operates, so the rest of the system stays on.', 'm6t2'],
  ['Distance protection', 'Protection that measures impedance (V ÷ I) to work out how far away a fault is on a line (ANSI 21).', 'm6t3'],
  ['Diversity', 'The fact that not every load runs at full power at the same time, so maximum demand is less than the connected load.', 'm4t2'],
  ['DNO', 'Distribution network operator: the company that owns and runs the local electricity network (14 licence areas in GB).', 'm3t1'],
  ['DOL', 'Direct-on-line starting: connecting a motor straight to the supply. Simple, but draws 6 to 8 × full-load current.', 'm2t2'],
  ['DSO', 'Distribution system operator: a DNO that actively manages its network, for example buying flexibility from customers.', 'm7t1'],
  ['Dyn11', 'A transformer vector group: HV delta, LV star with neutral brought out, LV leading HV by 30°.', 'm2t1'],
  ['EAWR', 'Electricity at Work Regulations 1989: the law in GB for electrical safety at work.', 'm8t1'],
  ['EIC', 'Electrical Installation Certificate: issued for a new installation or new circuit.', 'm8t1'],
  ['EICR', 'Electrical Installation Condition Report: a periodic inspection of an existing installation (codes C1, C2, C3, FI).', 'm8t1'],
  ['EPR', 'Earth potential rise: the voltage rise of an earthing system when earth fault current flows through it (I_E × R_E).', 'm10t2'],
  ['ESQCR', 'Electricity Safety, Quality and Continuity Regulations 2002: set supply voltage limits and network safety duties.', 'm10t1'],
  ['Fault level', 'The fault current (kA) or power (MVA) that would flow in a short circuit at a point.', 'm5t1'],
  ['FLISR', 'Fault location, isolation and service restoration: automation that restores healthy parts of a network after a fault.', 'm7t1'],
  ['G98', 'ENA rules for small generation (up to 16 A per phase): fit type-tested kit, then notify the DNO.', 'm9t4'],
  ['G99', 'ENA rules for larger generation: apply to the DNO first; studies and protection required.', 'm9t4'],
  ['G100', 'ENA rules for export limitation schemes.', 'm9t4'],
  ['GIS', 'Gas-insulated switchgear: compact switchgear sealed in insulating gas.', 'm7t1'],
  ['Grading margin', 'The time gap (often 0.3 to 0.4 s) between upstream and downstream relays so they discriminate.', 'm6t2'],
  ['Harmonics', 'Currents or voltages at whole multiples of 50 Hz, caused by non-linear loads.', 'm10t3'],
  ['I_b', 'Design current: the current the circuit is expected to carry.', 'm4t3'],
  ['I_n', 'Rated (nominal) current of a protective device.', 'm4t3'],
  ['I_z', 'Current-carrying capacity of a cable in its installed conditions.', 'm4t3'],
  ['IDMT', 'Inverse definite minimum time: a relay curve that trips faster for bigger currents.', 'm6t2'],
  ['IEC 60909', 'The international standard for calculating short-circuit currents.', 'm5t1'],
  ['IEC 61850', 'The standard for communication inside substations (including fast GOOSE messages).', 'm7t1'],
  ['Impedance (Z)', 'Total opposition to AC current: resistance plus reactance, in ohms.', 'm1t2'],
  ['Incident energy', 'The heat from an arc flash reaching a person, in cal/cm².', 'm10t4'],
  ['Inrush', 'A large current for a short time when a transformer or motor is switched on.', 'm2t1'],
  ['IP rating', 'Ingress protection: how well an enclosure keeps out solids (first digit) and water (second digit), e.g. IP65.', 'm8t1'],
  ['Islanding', 'When generation keeps part of the network live after the grid supply is lost. Loss-of-mains protection prevents it.', 'm9t4'],
  ['k factor', 'A number in the adiabatic equation depending on conductor and insulation (e.g. 115 for copper/PVC).', 'm4t3'],
  ['kVA', 'Kilovolt-amperes: unit of apparent power.', 'm1t3'],
  ['kvar', 'Kilovolt-amperes reactive: unit of reactive power.', 'm1t3'],
  ['kWp', 'Kilowatt peak: solar panel power at standard test conditions.', 'm9t1'],
  ['Line voltage', 'Voltage between two lines in a three-phase system (400 V in the UK).', 'm1t5'],
  ['Loss of mains', 'Protection that disconnects generation when the grid supply is lost (RoCoF at 1 Hz/s, 500 ms in GB).', 'm9t4'],
  ['LPS', 'Lightning protection system: air terminations, down conductors and earth termination (BS EN 62305).', 'm10t5'],
  ['Making capacity', 'The peak current a breaker can withstand when closing onto a fault.', 'm5t1'],
  ['Maximum demand', 'The largest load an installation is expected to draw, after diversity.', 'm4t2'],
  ['MCB', 'Miniature circuit breaker: protects final circuits against overload and short circuit (Types B, C, D).', 'm4t5'],
  ['MCCB', 'Moulded case circuit breaker: bigger than an MCB (up to about 1600 A), often with adjustable settings.', 'm4t5'],
  ['MPPT', 'Maximum power point tracking: inverter control that keeps solar panels at their most productive voltage.', 'm9t1'],
  ['mV/A/m', 'Millivolts per amp per metre: the cable-table figure used to calculate voltage drop.', 'm4t4'],
  ['N+1', 'Redundancy with one more unit than needed, so any one can fail.', 'm8t2'],
  ['NER', 'Neutral earthing resistor: limits earth fault current on some HV systems.', 'm5t2'],
  ['NESO', 'National Energy System Operator: balances supply and demand on the GB system.', 'm3t1'],
  ['Neutral', 'The return conductor for normal current. It is earthed at the source but carries current, so treat it as live.', 'm1t1'],
  ['Open ring', 'A ring network run with one switch open, so it acts as two radial feeders that can be re-fed from either end.', 'm10t1'],
  ['PE', 'Protective earth conductor: normally carries no current; connects metal parts to the earthing system.', 'm1t1'],
  ['PEN', 'A combined protective earth and neutral conductor, used in TN-C-S (PME) supplies.', 'm3t3'],
  ['Per-unit (pu)', 'A value expressed as a fraction of a chosen base value, which makes calculations across transformers easy.', 'm3t2'],
  ['Phase voltage', 'Voltage between a line and neutral (230 V in the UK).', 'm1t5'],
  ['PME', 'Protective multiple earthing: the DNO earths the combined PEN conductor at several points (TN-C-S).', 'm3t3'],
  ['Power factor', 'Real power ÷ apparent power (cos φ for sine waves).', 'm1t3'],
  ['Prospective fault current', 'The current that would flow in a short circuit at a point, before any protection operates.', 'm5t1'],
  ['R₁ + R₂', 'Resistance of a circuit\u2019s line conductor plus its CPC, used to find Zs.', 'm4t6'],
  ['RCBO', 'A combined RCD and MCB in one device, protecting a single circuit.', 'm4t5'],
  ['RCD', 'Residual current device: trips when line and neutral currents differ (leakage to earth), typically at 30 mA.', 'm4t5'],
  ['Reactance (X)', 'Opposition to AC from inductance or capacitance, in ohms.', 'm1t2'],
  ['Reactive power (Q)', 'Power that flows back and forth to build magnetic and electric fields, in kvar. It does no net work.', 'm1t3'],
  ['Real power (P)', 'Power that does useful work, in W or kW.', 'm1t3'],
  ['REF', 'Restricted earth fault protection: sensitive protection for earth faults within a transformer winding.', 'm6t3'],
  ['RMS', 'Root mean square: the steady DC value that would heat a resistor the same amount. 230 V mains is an RMS value.', 'm1t2'],
  ['RMU', 'Ring main unit: compact 11 kV switchgear with two ring switches and a tee-off to a transformer.', 'm3t1'],
  ['RoCoF', 'Rate of change of frequency, in Hz/s.', 'm2t3'],
  ['RTU', 'Remote terminal unit: links a substation to the SCADA control system.', 'm7t1'],
  ['SCADA', 'Supervisory control and data acquisition: remote monitoring and control of the network.', 'm7t1'],
  ['SLD', 'Single-line diagram: a simplified drawing of a power system with one line for all three phases.', 'm4t1'],
  ['Slip', 'How much slower an induction motor\u2019s rotor turns than its magnetic field, as a percentage.', 'm2t2'],
  ['SPD', 'Surge protective device: diverts surges to earth and clamps voltage (Types 1, 2 and 3).', 'm10t5'],
  ['Star (Y)', 'A three-phase connection where windings meet at a common point (neutral). Line voltage = √3 × phase voltage.', 'm1t5'],
  ['STC', 'Standard test conditions for solar panels: 1000 W/m², 25 °C.', 'm9t1'],
  ['Step voltage', 'Voltage between a person\u2019s feet (about 1 m apart) during an earth fault.', 'm10t2'],
  ['Sub-main', 'A cable from a main switchboard to a distribution board.', 'm4t1'],
  ['Symmetrical components', 'Splitting unbalanced three-phase quantities into positive, negative and zero sequence sets.', 'm5t2'],
  ['Synchronous speed', 'Speed of a machine\u2019s rotating magnetic field: 120f ÷ poles (rpm).', 'm2t2'],
  ['THD', 'Total harmonic distortion: harmonic content compared with the fundamental, as a percentage.', 'm10t3'],
  ['TMS', 'Time multiplier setting: scales an IDMT relay curve up or down in time.', 'm6t2'],
  ['TN-C-S', 'Earthing system where the supply uses a combined PEN conductor and the installation separates N and PE (PME).', 'm3t3'],
  ['TN-S', 'Earthing system with separate neutral and earth all the way from the source (often the cable sheath).', 'm3t3'],
  ['Touch voltage', 'Voltage between something a person touches and their feet during a fault.', 'm10t2'],
  ['TP&N', 'Triple pole and neutral: a three-phase board or device with a neutral.', 'm4t1'],
  ['Triplen harmonics', 'The 3rd, 9th, 15th... harmonics. They add up in the neutral of a three-phase system.', 'm10t3'],
  ['TT', 'Earthing system where the installation has its own earth electrode, separate from the supply.', 'm3t3'],
  ['U₀', 'Nominal voltage to earth: 230 V in the UK.', 'm4t6'],
  ['VSD', 'Variable speed drive: power electronics that control motor speed by changing frequency.', 'm2t2'],
  ['VT', 'Voltage transformer: steps HV down (e.g. to 110 V) for relays and meters.', 'm6t1'],
  ['X/R ratio', 'Reactance ÷ resistance at a point. A higher X/R gives a bigger first peak in a fault.', 'm5t1'],
  ['XLPE', 'Cross-linked polyethylene insulation: runs at up to 90 °C (250 °C in a fault).', 'm1t1'],
  ['Z_e', 'External earth fault loop impedance: the part of Zs outside the installation (supply side).', 'm4t6'],
  ['Zs', 'Total earth fault loop impedance: Z_e + (R₁ + R₂). It sets the earth fault current.', 'm4t6'],
  ['Zone 1', 'The first zone of a distance relay: trips instantly for faults on about 80 to 85% of the line.', 'm6t3']
]);

/* ---------- Scenario questions: a situation, then a few decisions ---------- */
SPARK.addScenario({
  id: 'sc1', title: 'The RCD keeps tripping', topic: 'm4t5',
  situation: 'A homeowner says their 30 mA RCD trips "randomly", often at night. It protects half the circuits in the house.',
  steps: [
    { q: 'What is the most useful first step?', o: ['Replace the RCD straight away', 'Find out when it trips and which circuits are on it, then isolate circuits one at a time', 'Fit a 100 mA RCD instead', 'Disconnect the earth'], a: 1, why: 'Finding a pattern (time, weather, an appliance) and narrowing down the circuit is the quickest way to the cause.' },
    { q: 'You find it trips when the outside lights circuit is on. What test do you do on that circuit?', o: ['Insulation resistance test', 'RCD ramp test only', 'Voltage drop calculation', 'Polarity of the cooker'], a: 0, why: 'Damp in outdoor fittings often lowers insulation resistance, causing leakage to earth.' },
    { q: 'Insulation resistance is fine, but lots of electronic loads share the RCD and their small leakages add up. What is the best long-term fix?', o: ['Remove the RCD', 'Split circuits across more RCDs or use RCBOs', 'Turn off the electronics at night', 'Use a bigger cable'], a: 1, why: 'Cumulative leakage from many devices can approach the trip level. Spreading circuits out (BS 7671 asks you to avoid unwanted tripping) solves it.' }
  ]
});
SPARK.addScenario({
  id: 'sc2', title: 'The breaker trips when the motor starts', topic: 'm4t5',
  situation: 'A workshop\u2019s new 7.5 kW three-phase compressor trips its 20 A Type B MCB every time it starts, but runs fine once going.',
  steps: [
    { q: 'What is the most likely cause?', o: ['An earth fault', 'Starting inrush current reaching the Type B instantaneous trip (3 to 5 × I_n)', 'Low power factor', 'Overvoltage'], a: 1, why: 'DOL motors draw 6 to 8 × full-load current at start; 5 × 20 A = 100 A is easily reached.' },
    { q: 'You consider swapping to a Type C or D MCB. What must you check before doing that?', o: ['Nothing, it is a direct swap', 'That the circuit\u2019s Zs is still low enough for the new type to disconnect in time', 'The cable colour', 'The power factor'], a: 1, why: 'Type C and D need much more fault current to trip instantly, so the maximum Zs is much lower.' },
    { q: 'Zs is too high for a Type C. What else would reduce the starting current?', o: ['A soft starter or VSD', 'A bigger fuse upstream', 'Removing the overload relay', 'A longer cable'], a: 0, why: 'Soft starters and VSDs limit starting current, so the original protection can stay.' }
  ]
});
SPARK.addScenario({
  id: 'sc3', title: 'The office neutral is running hot', topic: 'm10t3',
  situation: 'A thermal camera survey of an office distribution board shows the neutral of the three-phase sub-main is hotter than the phase conductors. The phases are well balanced.',
  steps: [
    { q: 'What is the most likely cause?', o: ['A loose earth', 'Triplen harmonic currents from LED drivers and IT equipment adding in the neutral', 'Too much reactive power', 'Low voltage'], a: 1, why: 'With balanced phases, fundamental currents cancel in the neutral, but 3rd harmonics add.' },
    { q: 'How should you measure the neutral current?', o: ['With an average-responding clamp meter', 'With a true RMS clamp meter or power quality analyser', 'With an insulation tester', 'By calculating from the phase currents'], a: 1, why: 'Average-responding meters read distorted waveforms wrongly.' },
    { q: 'Which is a sensible fix?', o: ['Reduce the neutral size', 'Upsize the neutral (or derate the cable) and consider harmonic filtering', 'Add PFC capacitors', 'Disconnect the neutral'], a: 1, why: 'BS 7671 allows for neutral current from harmonics when sizing; filters reduce the source.' }
  ]
});
SPARK.addScenario({
  id: 'sc4', title: 'A solar farm hits a voltage rise limit', topic: 'm9t4',
  situation: 'A developer applies for a 5 MW solar farm on an 11 kV feeder. The DNO study says voltage would rise above the statutory limit at full export.',
  steps: [
    { q: 'Which option uses the inverters themselves to reduce the rise?', o: ['Run them at a leading power factor (absorbing reactive power)', 'Turn off MPPT', 'Use bigger panels', 'Add more inverters'], a: 0, why: 'ΔV ≈ (PR − QX) ÷ V: absorbing reactive power cancels part of the rise.' },
    { q: 'If that is not enough, which option avoids network reinforcement but limits output?', o: ['An export limitation scheme under G100', 'Removing loss-of-mains protection', 'Ignoring the study', 'Connecting under G98'], a: 0, why: 'Export limitation caps what reaches the network.' },
    { q: 'What other option might the DNO offer, at a higher cost?', o: ['Reinforcement or connecting at a higher voltage (e.g. 33 kV)', 'A bigger RCD', 'Lower panel tilt', 'A smaller transformer'], a: 0, why: 'A stronger connection point has lower impedance, so less voltage rise.' }
  ]
});
SPARK.addScenario({
  id: 'sc5', title: 'Transformer trips on switch-on', topic: 'm6t3',
  situation: 'A newly installed 1.5 MVA 11/0.4 kV transformer trips on its differential protection the moment it is energised.',
  steps: [
    { q: 'Before trying again, what must you do?', o: ['Re-close immediately', 'Check for signs of a real fault: relay flags, Buchholz gas, visual inspection and test results', 'Bypass the relay', 'Increase the TMS'], a: 1, why: 'Never re-energise without ruling out a genuine internal fault.' },
    { q: 'Everything checks out. What is the likely cause of the trip?', o: ['Magnetising inrush current, if the relay\u2019s 2nd harmonic restraint is wrongly set', 'A lightning strike', 'Low power factor', 'Voltage drop'], a: 0, why: 'Inrush looks like a differential current; 2nd harmonic restraint stops it tripping.' },
    { q: 'What else could make a differential relay see a false difference?', o: ['Wrong CT ratios, polarity or vector group compensation', 'The colour of the cables', 'The load\u2019s power factor', 'Low ambient temperature'], a: 0, why: 'Commissioning checks include CT polarity and ratio and vector group settings.' }
  ]
});
SPARK.addScenario({
  id: 'sc6', title: 'Both relays tripped', topic: 'm6t2',
  situation: 'A fault on an 11 kV outgoing feeder tripped both the feeder breaker and the upstream incomer, blacking out the whole board.',
  steps: [
    { q: 'What has failed?', o: ['Discrimination (grading) between the two relays', 'The earthing', 'The CT ratio of a meter', 'Voltage regulation'], a: 0, why: 'Only the feeder breaker should have tripped.' },
    { q: 'At what current should you check the grading?', o: ['Full load current', 'The maximum fault current both relays see', 'Zero current', 'The pickup setting only'], a: 1, why: 'IDMT curves get closest at high current.' },
    { q: 'The margin is only 0.1 s. Which change helps?', o: ['Raise the upstream TMS (or use a more inverse curve) to give 0.3 to 0.4 s margin', 'Lower the upstream TMS', 'Remove the feeder relay', 'Lower the CT ratio'], a: 0, why: 'More margin covers breaker time, overshoot and errors. Check the upstream relay still protects its own zone fast enough.' }
  ]
});
SPARK.addScenario({
  id: 'sc7', title: 'Zs is too high', topic: 'm4t6',
  situation: 'A designed radial circuit to an outbuilding, protected by a 32 A Type B MCB, has a calculated Zs of 1.8 Ω. The maximum for that device is about 1.37 Ω.',
  steps: [
    { q: 'What does this mean?', o: ['It is fine', 'An earth fault might not trip the MCB fast enough', 'The cable will overheat in normal use', 'Voltage drop is too high'], a: 1, why: 'Too much loop impedance means too little fault current for instant disconnection.' },
    { q: 'Which change lowers Zs?', o: ['A larger CPC (and line conductor), or a shorter route', 'A longer cable', 'A Type C MCB', 'A higher-rated MCB'], a: 0, why: 'Lower R₁ + R₂ lowers Zs. Type C or higher ratings make it worse.' },
    { q: 'Upsizing is not practical. What else can provide fault protection?', o: ['An RCD (for example an RCBO), as BS 7671 allows where Zs cannot be met', 'Nothing, so leave it', 'A fuse in the neutral', 'Removing the CPC'], a: 0, why: 'An RCD disconnects at tiny earth fault currents. The CPC must still be adequate.' }
  ]
});
SPARK.addScenario({
  id: 'sc8', title: 'Capacitor bank fuses keep blowing', topic: 'm10t3',
  situation: 'A factory fitted new six-pulse VSDs. Since then, fuses in its 500 kvar PFC capacitor bank keep blowing and the capacitors run hot. The site fault level is 25 MVA.',
  steps: [
    { q: 'Work out the resonant harmonic order: h ≈ √(S_sc ÷ Q_c).', o: ['About 3', 'About 5', 'About 7', 'About 11'], a: 2, why: '√(25 ÷ 0.5) = √50 = 7.1, right on the 7th harmonic the drives produce.' },
    { q: 'What is happening?', o: ['Parallel resonance is magnifying the 7th harmonic current into the capacitors', 'The capacitors are too small', 'The fuses are the wrong colour', 'Power factor is too high'], a: 0, why: 'At resonance, harmonic currents circulate between the capacitors and the supply inductance.' },
    { q: 'What is the standard fix?', o: ['Replace with a detuned bank (series reactors, e.g. 7%)', 'Add more capacitors', 'Bigger fuses', 'Remove the drives'], a: 0, why: 'Detuning moves resonance below the 5th harmonic, so no characteristic harmonic can excite it.' }
  ]
});
SPARK.addScenario({
  id: 'sc9', title: 'New generator, fault level too high', topic: 'm10t1',
  situation: 'A customer wants to connect a 4 MW gas engine generator to an 11 kV network. The study shows the switchgear at the primary substation would exceed its 13.1 kA rating.',
  steps: [
    { q: 'Why does the generator raise fault level?', o: ['Rotating machines feed current into faults', 'It raises the voltage', 'It lowers power factor', 'It does not'], a: 0, why: 'Synchronous generators contribute several times rated current (X″d) at the start of a fault.' },
    { q: 'Which option could solve it on the customer side?', o: ['A fault current limiter or a reactor in the generator connection', 'A bigger generator', 'Removing protection', 'A lower TMS'], a: 0, why: 'Adding impedance limits the generator\u2019s contribution.' },
    { q: 'What might the DNO do on its side?', o: ['Replace switchgear with higher-rated kit (e.g. 20 kA) or change network running arrangements', 'Turn off the substation', 'Raise the voltage', 'Nothing can be done'], a: 0, why: 'Switchgear upgrades or splitting busbars reduce fault level duty, usually at a cost to the customer.' }
  ]
});
SPARK.addScenario({
  id: 'sc10', title: 'Replacing a faulty breaker safely', topic: 'm8t1',
  situation: 'You are asked to supervise replacing a faulty MCB in a live commercial distribution board.',
  steps: [
    { q: 'Can the work be done live?', o: ['Yes, it is only an MCB', 'Only if all three EAWR Reg 14 tests are met (unreasonable to make it dead, reasonable to work live, suitable precautions); normally isolate the board', 'Yes, with rubber gloves', 'Yes, if quick'], a: 1, why: 'Live work needs justification and precautions; it is rarely justified for this.' },
    { q: 'After isolating and locking off, what is the correct testing sequence?', o: ['Test dead, then work', 'Prove the tester on a known source, test dead, prove the tester again', 'Check the indicator light', 'Ask the client'], a: 1, why: 'Prove, test, prove (GS38-compliant tester).' },
    { q: 'What also needs checking before work starts?', o: ['That there are no other sources: back-feeds from generators, PV or batteries', 'The weather', 'The breaker\u2019s colour', 'Nothing else'], a: 0, why: 'Embedded generation and UPS systems can keep circuits live after isolation.' }
  ]
});
SPARK.addScenario({
  id: 'sc11', title: 'The cable fails voltage drop', topic: 'm4t4',
  situation: 'Your design for a long 230 V lighting circuit shows a 4.6% voltage drop. The BS 7671 guidance for lighting on a public supply is 3%.',
  steps: [
    { q: 'Which change fixes voltage drop most directly?', o: ['A larger cable cross-section', 'A higher-rated MCB', 'A Type C MCB', 'A smaller cable'], a: 0, why: 'Bigger conductors have lower mV/A/m.' },
    { q: 'What else could you change?', o: ['Split the load into two circuits or shorten the route', 'Raise the supply voltage', 'Use a longer route', 'Remove the CPC'], a: 0, why: 'Voltage drop = mV/A/m × I × L ÷ 1000, so lower I or L helps.' },
    { q: 'After upsizing the cable, which other check should you repeat?', o: ['Zs and the adiabatic check (protective conductor size)', 'Nothing', 'The colour code', 'The lux level'], a: 0, why: 'Changing conductors changes R₁ + R₂ and the CPC, so re-check fault protection.' }
  ]
});
SPARK.addScenario({
  id: 'sc12', title: 'Lights dim when the lift starts', topic: 'm10t3',
  situation: 'Office staff notice the lights dip for a moment every time the lift motor starts.',
  steps: [
    { q: 'What is this called?', o: ['A voltage dip caused by motor starting current through the supply impedance', 'A harmonic resonance', 'An earth fault', 'Overvoltage'], a: 0, why: 'Large starting current × source and cable impedance = a voltage dip.' },
    { q: 'Where does the problem show up most?', o: ['On circuits sharing the same supply impedance (same board or sub-main)', 'Only on the lift circuit', 'On the telephone lines', 'Nowhere'], a: 0, why: 'Shared impedance means shared voltage drop.' },
    { q: 'Which change helps most?', o: ['A VSD or soft starter on the lift motor, or feeding it from a separate sub-main', 'Brighter lamps', 'A bigger RCD', 'A longer cable'], a: 0, why: 'Reducing starting current, or separating the supply, reduces the dip on lighting.' }
  ]
});

/* ---------- Interview talk-through questions: say your answer, then compare with the key points ---------- */
SPARK.addPrompts([
  { q: 'What is power factor and why does it matter?', topic: 'm1t3', pts: ['Real power ÷ apparent power (cos φ for sine waves).', 'Low pf means more current for the same useful power.', 'More current means bigger cables and transformers and more losses.', 'Large sites pay reactive charges below about 0.95; fix with capacitors (or active correction).'] },
  { q: 'Why are transformers rated in kVA, not kW?', topic: 'm2t1', pts: ['Losses depend on voltage (iron loss) and current (copper loss).', 'Neither depends on the load\u2019s power factor.', 'So the limit is apparent power, kVA.'] },
  { q: 'Walk me through sizing a cable.', topic: 'm4t3', pts: ['Find the design current I_b.', 'Choose a device I_n ≥ I_b.', 'Apply correction factors (ambient, grouping, insulation, device type) to find the tabulated rating needed.', 'Choose a cable with I_t at least that.', 'Check voltage drop, Zs/disconnection time and the adiabatic equation for the CPC.'] },
  { q: 'Explain the difference between TN-S, TN-C-S and TT earthing.', topic: 'm3t3', pts: ['TN-S: separate earth from the source, often the cable sheath.', 'TN-C-S (PME): combined PEN in the supply, split at the origin; most common now.', 'TT: own earth electrode, high Ze, so RCDs are needed.', 'PME risk: broken PEN can make earthed metalwork live.'] },
  { q: 'What is discrimination and how do you achieve it?', topic: 'm6t2', pts: ['Only the device nearest the fault operates.', 'Fuses: ratio about 1.6:1 or check I²t data.', 'Relays: grading margins of about 0.3 to 0.4 s at maximum fault current.', 'Tools: time-current curves, manufacturer tables, zone-selective interlocking.'] },
  { q: 'What is earth fault loop impedance and why does it matter?', topic: 'm4t6', pts: ['Zs = Ze + (R₁ + R₂).', 'It sets the earth fault current I = U₀ ÷ Zs.', 'The current must trip the device within the BS 7671 time (e.g. 0.4 s on TN systems for final circuits up to 63 A with sockets, or 32 A fixed equipment).', 'So Zs must be below the device\u2019s maximum.'] },
  { q: 'How does an RCD work, and what types are there?', topic: 'm4t5', pts: ['Compares line and neutral currents in a toroid.', 'A difference means leakage to earth; trips at e.g. 30 mA.', 'Types AC, A, F and B depending on waveforms detected.', 'Type B (or A + 6 mA DC detection) for EV chargers and some drives.'] },
  { q: 'Why do we transmit power at high voltage?', topic: 'm3t1', pts: ['For the same power, higher voltage means lower current.', 'Losses go with I²R.', 'Double the voltage, a quarter of the losses; smaller conductors.'] },
  { q: 'Explain per-unit and why it is used.', topic: 'm3t2', pts: ['Values expressed as a fraction of base values.', 'Choose a power base and voltage bases for each level.', 'Transformers disappear from the calculation (same pu on both sides).', 'Makes fault calculations across voltage levels easy.'] },
  { q: 'What happens in the first few cycles of a short circuit?', topic: 'm5t1', pts: ['Current rises to a high value set by system impedance.', 'A DC offset can make the first peak up to about 2 × √2 × I″k (κ from X/R).', 'Motors and generators contribute, decaying over cycles.', 'Breaking capacity covers RMS; making capacity covers the peak.'] },
  { q: 'What are symmetrical components?', topic: 'm5t2', pts: ['Unbalanced three-phase quantities split into positive, negative and zero sequence.', 'Each is balanced, so easy to analyse.', 'Earth fault: networks in series, I_f = 3E ÷ (Z₁ + Z₂ + Z₀).', 'Negative sequence heats rotors; zero sequence needs an earth path.'] },
  { q: 'How does an IDMT relay work, and how do you set it?', topic: 'm6t2', pts: ['Trips faster for bigger currents (inverse curve).', 'Settings: pickup current I_s and time multiplier TMS.', 'Curve types: SI, VI, EI (IEC 60255).', 'Grade with downstream devices at max fault current with 0.3 to 0.4 s margin.'] },
  { q: 'Explain differential protection.', topic: 'm6t3', pts: ['Compares current in and out of a zone.', 'Difference means an internal fault: trip fast, no grading needed.', 'Biased to cope with CT mismatch on through-faults.', 'Transformers need ratio and vector compensation and 2nd harmonic restraint for inrush.'] },
  { q: 'What are harmonics and how would you deal with them?', topic: 'm10t3', pts: ['Multiples of 50 Hz from non-linear loads like drives and LED drivers.', 'Cause heating, neutral overload (triplens), resonance with PFC and nuisance trips.', 'Assessed under EREC G5 for connections.', 'Fixes: reactors, multi-pulse drives, filters, AFE drives, detuned PFC.'] },
  { q: 'How does an induction motor work?', topic: 'm2t2', pts: ['Three-phase stator currents make a rotating magnetic field.', 'Field induces currents in the rotor, which produce torque.', 'Rotor runs slightly slower than synchronous speed (slip).', 'Starts with high current (6 to 8 ×) if DOL; soft starters and VSDs reduce it.'] },
  { q: 'What is the difference between G98 and G99?', topic: 'm9t4', pts: ['G98: up to 16 A per phase, type-tested, connect then notify.', 'G99: larger, apply first, studies and protection settings.', 'G99 Types A to D by size.', 'Both need loss-of-mains protection (RoCoF 1 Hz/s, 500 ms).'] },
  { q: 'How would you approach designing the supply to a new building?', topic: 'm4t1', pts: ['Gather loads and estimate maximum demand with diversity.', 'Agree supply capacity and earthing with the DNO (LV or HV supply).', 'Produce an SLD; size switchgear, sub-mains and final circuits.', 'Check fault levels, discrimination, voltage drop and Zs.', 'Consider future growth, EV charging, PV and batteries.'] },
  { q: 'What is arc flash and how can a designer reduce it?', topic: 'm10t4', pts: ['Heat and blast from an arcing fault; incident energy in cal/cm².', 'Calculated with IEEE 1584-2018.', 'Energy rises with arcing time: faster protection helps most.', 'Arc flash relays, maintenance switches, remote operation, arc-resistant switchgear, then PPE.'] },
  { q: 'What is system inertia and why is it becoming a problem?', topic: 'm9t2', pts: ['Spinning generators store kinetic energy that slows frequency change after a loss.', 'Inverter-based renewables add no natural inertia.', 'Lower inertia means faster RoCoF and frequency falls.', 'Solutions: stability services, grid-forming inverters, fast frequency response from batteries.'] },
  { q: 'Describe safe isolation.', topic: 'm8t1', pts: ['Identify the circuit and get permission.', 'Isolate and lock off (with a warning notice).', 'Prove the tester on a known source.', 'Test dead on all conductors.', 'Re-prove the tester. Watch for other sources (PV, batteries, generators).'] },
  { q: 'Tell me about an electronics project and how it relates to power engineering.', topic: 'm8t2', pts: ['Pick a project with power electronics, protection or thermal design.', 'Explain your role, the problem and the result (numbers help).', 'Link it: e.g. SMPS → harmonics and PFC; thermal design → cable derating; embedded → protection relays and BMS.', 'Show you understand worst-case design and safety.'] },
  { q: 'How do you check your own calculations?', topic: 'm8t2', pts: ['Sense-check with rules of thumb (e.g. about 1.44 A per kVA at 400 V three-phase).', 'Hand-check a sample of software results.', 'Check units and assumptions (c factor, temperatures, diversity).', 'Peer review or design checking before issue.'] },
  { q: 'What is earth potential rise and why does it matter?', topic: 'm10t2', pts: ['EPR = earth fault current into the ground × earth resistance.', 'Creates touch and step voltages near the substation.', 'Decides whether HV and LV earths can be combined.', 'Over 430 V is a telecoms "hot site".'] },
  { q: 'What is diversity and why is it applied?', topic: 'm4t2', pts: ['Not all loads run at full power at once.', 'Maximum demand is less than connected load.', 'Apply carefully: little or none for continuous loads like data or EV chargers without load management.', 'Over-applying it undersizes the supply.'] },
  { q: 'What is the difference between a fuse, an MCB and an MCCB?', topic: 'm4t5', pts: ['Fuse: melting element, high breaking capacity, current-limiting, needs replacing.', 'MCB: small resettable breaker, Types B/C/D, usually 6 or 10 kA.', 'MCCB: larger, often adjustable trip settings, higher ratings.', 'Choice depends on current, fault level and discrimination.'] }
]);
