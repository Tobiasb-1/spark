/* Module 9 file, shown in the app as Module 8: Renewables and storage.
   (The file id stays m9 so saved progress for the safety module, m8, is unchanged.) */
SPARK.addModule({ id: 'm9', n: 8, title: 'Renewables and storage', blurb: 'Solar PV, wind, batteries, EV charging and connecting them all to the grid: the technical detail design jobs ask for.' });

SPARK.addTopic({
  id: 'm9t1', mod: 'm9', title: 'Solar PV', mins: 18,
  intro: 'How panels make power, how to design a string, the DC side, inverters and how much energy you really get in the UK.',
  sections: [
    { t: 'How a solar panel works', b: [
      'A solar cell is a big **PN junction diode**. Light knocks electrons free and the junction pushes them one way, so the cell acts like a **current source** in parallel with a diode.',
      { ul: ['One silicon cell gives about **0.6 to 0.7 V** open circuit. A panel joins about 54 to 72 cells (or 108 to 144 half-cells) in series to reach roughly **37 to 50 V**.', 'Current is set by the light level: half the sunlight gives about half the current. Voltage changes only a little with light.', 'Voltage **falls as the panel gets hotter**, by about **0.25 to 0.35% per °C**. So panels make the most voltage on cold, bright mornings.'] },
      { diff: 'You know this already: it is the diode equation with a light-generated current added. The I-V curve is a diode curve flipped into the power-producing quadrant.' },
      { an: 'Think of each panel as a water pump whose flow depends on how sunny it is. Joining panels in series stacks up the pressure (voltage); joining strings in parallel adds the flow (current).' }
    ] },
    { t: 'Ratings and the I-V curve', b: [
      { tbl: { head: ['Term', 'Meaning'], rows: [
        ['STC', 'Standard test conditions: 1000 W/m² sunlight, 25 °C cell temperature, air mass 1.5'],
        ['kWp (kilowatt peak)', 'Total panel power at STC. A "4 kWp system" is 4 kW of panels at STC'],
        ['V_oc', 'Open-circuit voltage: the highest voltage, with no current flowing'],
        ['I_sc', 'Short-circuit current: the highest current, at zero volts'],
        ['V_mp, I_mp', 'Voltage and current at the maximum power point'],
        ['Temperature coefficient', 'How much V_oc (or power) changes per °C, e.g. −0.28 %/°C']] } },
      '**MPPT** (maximum power point tracking) in the inverter keeps adjusting the operating voltage to sit at the knee of the curve, where V × I is biggest.',
      { diff: 'MPPT is a DC-DC converter running a hill-climbing control loop (perturb and observe). If you have designed a buck or boost converter, you understand the hardware.' },
      { warn: ['A PV panel cannot be switched off. In daylight it is always live, and its DC current is limited by I_sc, so a fault may not draw enough current to blow a fuse.', 'DC arcs do not self-extinguish at a current zero like AC arcs do. DC isolators must be rated for DC at the full string voltage.'] }
    ] },
    { t: 'Designing a string', b: [
      'Two voltage checks set how many panels go in one string:',
      { ol: ['**Coldest morning:** the string V_oc at the lowest expected cell temperature must stay **below the inverter\u2019s maximum DC input voltage**. UK designs commonly use −10 °C (check the MCS guidance and the inverter maker).', '**Hottest afternoon:** the string V_mp at a high cell temperature (often 70 °C) must stay **above the bottom of the inverter\u2019s MPPT range**, or the inverter stops tracking.'] },
      { f: 'V_oc(T) = V_oc,STC × (1 + β × (T − 25) ÷ 100)', where: [['β', 'temperature coefficient of V_oc, %/°C (negative)'], ['T', 'cell temperature, °C']] },
      { ex: { t: 'Cold-weather string voltage', q: 'A string of 12 panels, each V_oc = 41.2 V and β = −0.28 %/°C, feeds an inverter with a 600 V maximum input. Check it at −10 °C.', s: ['Correction = 1 + (−0.28 ÷ 100) × (−10 − 25) = 1 + 0.098 = 1.098', 'String V_oc = 12 × 41.2 × 1.098 = 543 V', '543 V is below 600 V'], a: 'OK: 543 V at −10 °C, under the 600 V limit' } },
      { ex: { t: 'Most panels per string', q: 'Panels have V_oc = 49.5 V and β = −0.27 %/°C. The inverter accepts up to 1000 V. What is the most panels per string at −10 °C?', s: ['Cold V_oc per panel = 49.5 × (1 + 0.0027 × 35) = 49.5 × 1.0945 = 54.2 V', '1000 ÷ 54.2 = 18.5', 'Always round down'], a: '18 panels' } },
      { ul: ['DC cables and devices are sized from **1.25 × I_sc(STC)** of the string or array (BS 7671 Section 712), because real sunlight can beat STC.', 'Connecting strings in parallel adds current. With three or more strings in parallel, a fault in one string can be fed by the others, so string fuses may be needed.', 'Each panel has **bypass diodes** so a shaded part of a panel is skipped instead of dragging the whole string down.'] }
    ] },
    { t: 'Inverters, installation rules and energy yield', b: [
      { tbl: { head: ['Inverter type', 'Where used', 'Notes'], rows: [
        ['String inverter', 'Most homes and commercial roofs', 'One or more MPPT inputs; cheapest per kW'],
        ['Microinverter', 'Shaded or complex roofs', 'One per panel or pair; only low-voltage DC on the roof'],
        ['Hybrid inverter', 'Solar with a battery', 'Has a battery port as well as PV inputs'],
        ['Central inverter', 'Solar farms', 'Hundreds of kW to MW each, feeding a step-up transformer']] } },
      { ul: ['**BS 7671 Section 712** covers PV installations: DC isolation, labelling, cable selection and protection.', 'In the UK, domestic installers usually work to the **MCS** scheme so customers can get export payments under the Smart Export Guarantee.', 'Connection to the DNO is under **G98** (up to 16 A per phase) or **G99** (bigger). See the grid connection lesson.'] },
      { f: 'Annual energy ≈ kWp × specific yield      Capacity factor = energy ÷ (rated power × 8760 h)', note: 'UK specific yield is roughly 800 to 1,000 kWh per kWp per year, higher in the south. UK solar capacity factors are about 10 to 11%.' },
      { ex: { t: 'Energy and capacity factor', q: 'A 4 kWp south-facing system in a place with a specific yield of 900 kWh/kWp. Find the annual energy and capacity factor.', s: ['Energy = 4 × 900 = 3,600 kWh a year', 'Maximum possible = 4 × 8760 = 35,040 kWh', 'Capacity factor = 3,600 ÷ 35,040 = 10.3%'], a: '3,600 kWh a year; capacity factor about 10%' } },
      { job: 'A typical task: design the PV system for a new school roof. You choose panels and an inverter, check string voltages hot and cold, size DC and AC cables, choose isolation, check the G99 export limit, and produce the SLD and schedules.' },
      { check: { q: 'Why is the string voltage checked at the coldest temperature?', o: ['Panels make less current when cold', 'V_oc rises as temperature falls, so the cold case gives the highest voltage', 'Inverters only work when cold', 'Cables carry more current when cold'], a: 1, why: 'The temperature coefficient of V_oc is negative, so cold panels give the highest voltage, which must stay under the inverter limit.' } }
    ] }
  ],
  recap: ['A PV cell is a PN junction: a current source set by sunlight plus a diode.', 'STC: 1000 W/m², 25 °C. kWp = panel power at STC.', 'V_oc rises in the cold (about 0.25 to 0.35% per °C): check the max inverter voltage at the coldest temperature.', 'Check V_mp stays inside the MPPT range when hot.', 'Size DC parts from 1.25 × I_sc. PV is always live in daylight; DC arcs are hard to break.', 'UK yield about 800 to 1,000 kWh/kWp a year; capacity factor about 10%.', 'BS 7671 Section 712; MCS for domestic; G98/G99 to connect.'],
  quiz: [
    { s: 'How a solar panel works', q: 'What happens to a panel\u2019s open-circuit voltage on a very cold morning?', o: ['It falls', 'It rises', 'It stays the same', 'It becomes AC'], a: 1, why: 'The temperature coefficient of voltage is negative, so voltage rises as temperature falls.' },
    { q: 'STC for solar panels is...', o: ['500 W/m², 20 °C', '1000 W/m², 25 °C', '1000 W/m², 50 °C', '800 W/m², 45 °C'], a: 1, why: 'Standard test conditions: 1000 W/m² irradiance, 25 °C cell temperature, air mass 1.5.' },
    { q: 'What does MPPT do?', o: ['Measures panel temperature', 'Keeps the panels at the voltage where they give the most power', 'Protects against lightning', 'Limits export to the grid'], a: 1, why: 'It tracks the knee of the I-V curve, where V × I is highest.' },
    { q: 'DC cables on a PV array are sized from at least...', o: ['I_sc', '1.25 × I_sc', '2 × I_sc', 'I_mp'], a: 1, why: 'BS 7671 Section 712 uses 1.25 × I_sc(STC) because real irradiance can exceed STC.' },
    { q: 'Panels with V_oc 40 V and β −0.30 %/°C. V_oc at −10 °C is about...', o: ['36 V', '40 V', '44.2 V', '52 V'], a: 2, why: '40 × (1 + 0.003 × 35) = 40 × 1.105 = 44.2 V.' },
    { q: 'Why can a short circuit on a PV string fail to blow a fuse?', o: ['PV current is AC', 'The fault current is limited to about I_sc, close to normal operating current', 'Fuses do not work on DC at all', 'Panels switch off in a fault'], a: 1, why: 'A PV source is current-limited, so fault current is only a little above working current.' },
    { q: 'Which part of BS 7671 covers solar PV installations?', o: ['Section 701', 'Section 712', 'Section 722', 'Chapter 57'], a: 1, why: '712 is solar PV. 701 is bathrooms, 722 is EV charging and Chapter 57 is stationary batteries.' },
    { q: 'A 5 kWp system makes 4,500 kWh a year. Capacity factor?', o: ['4.5%', '10.3%', '20%', '90%'], a: 1, why: '4,500 ÷ (5 × 8760) = 4,500 ÷ 43,800 = 10.3%.' },
    { q: 'Bypass diodes in a panel...', o: ['convert DC to AC', 'let current flow around a shaded group of cells', 'stop the panel at night', 'measure temperature'], a: 1, why: 'Without them a shaded cell limits the whole string and can overheat (a hot spot).' },
    { q: 'Microinverters are a good choice when...', o: ['the roof is partly shaded or faces several directions', 'the site is a 50 MW solar farm', 'there is no grid', 'panels are all identical and unshaded'], a: 0, why: 'Each panel is tracked on its own, so one shaded panel does not pull others down.' },
    { q: 'The hot-weather check on a string makes sure...', o: ['V_oc stays below the inverter maximum', 'V_mp stays above the bottom of the MPPT range', 'the panels do not melt', 'current stays below I_sc'], a: 1, why: 'Hot panels give lower voltage; if it drops below the MPPT window, the inverter stops tracking.' }
  ],
  cards: [['STC', '1000 W/m², 25 °C cell temperature, AM1.5'], ['kWp', 'Panel power at STC'], ['V_oc temperature effect', 'Rises in the cold, about 0.25 to 0.35% per °C below 25 °C'], ['Cold check', 'String V_oc at minimum temperature < inverter max DC voltage'], ['Hot check', 'String V_mp at high temperature > bottom of MPPT range'], ['PV DC cable sizing', '≥ 1.25 × I_sc(STC)'], ['UK solar yield', 'About 800 to 1,000 kWh/kWp a year; capacity factor about 10%'], ['BS 7671 PV section', 'Section 712']],
  gens: ['pvvoc', 'pvstring', 'pvcf']
});

SPARK.addTopic({
  id: 'm9t2', mod: 'm9', title: 'Wind and other low-carbon generation', mins: 14,
  intro: 'Where wind power comes from, why wind speed matters so much, turbine types, and how different sources compare.',
  sections: [
    { t: 'Power in the wind', b: [
      { f: 'P = ½ × ρ × A × v³ × C_p', where: [['ρ', 'air density, about 1.225 kg/m³'], ['A', 'swept area of the rotor = π × D² ÷ 4 (m²)'], ['v', 'wind speed (m/s)'], ['C_p', 'power coefficient: the fraction captured. The theoretical maximum (Betz limit) is 59.3%; real turbines reach about 45 to 50%']] },
      { ul: ['Power goes with **v³**: double the wind speed and you get **8 times** the power. That is why turbines go on hills and out at sea, and on tall towers.', 'Power goes with **D²**: double the rotor diameter and you get 4 times the power.', 'A turbine starts at the **cut-in** speed (about 3 to 4 m/s), reaches **rated** power at about 11 to 13 m/s, and shuts down at **cut-out** (about 25 m/s) to protect itself.'] },
      { an: 'Wind is like a crowd running through a doorway: twice as fast means twice as many people per second, each hitting twice as hard and carrying four times the energy. That is 2 × 4 = 8 times the power.' },
      { ex: { t: 'A big onshore turbine', q: 'Rotor diameter 100 m, wind speed 10 m/s, C_p = 0.45. Find the power.', s: ['A = π × 100² ÷ 4 = 7,854 m²', 'P = 0.5 × 1.225 × 7,854 × 10³ × 0.45', '= 2,165,000 W'], a: 'About 2.2 MW' } }
    ] },
    { t: 'Turbine electrical types', b: [
      { tbl: { head: ['Type', 'How it connects', 'Notes'], rows: [
        ['Type 1', 'Squirrel-cage induction generator straight on the grid', 'Fixed speed, old, draws reactive power'],
        ['Type 2', 'Wound-rotor induction generator with variable rotor resistance', 'Limited speed range'],
        ['Type 3 (DFIG)', 'Doubly fed induction generator: stator on the grid, rotor through a converter rated about 30% of the turbine', 'Very common onshore'],
        ['Type 4', 'Full converter: all the power passes through a back-to-back converter', 'Most new and offshore turbines; behaves like an inverter to the grid']] } },
      { diff: 'A Type 4 turbine is an AC-DC-AC power electronic converter, the same building blocks as a VSD. Fault current, harmonics and grid code control all come from the converter design.' }
    ] },
    { t: 'Comparing sources', b: [
      { tbl: { head: ['Source', 'Typical UK capacity factor', 'Notes'], rows: [
        ['Solar PV', 'about 10 to 11%', 'Daytime, more in summer'],
        ['Onshore wind', 'about 25 to 30%', 'Varies by site and year'],
        ['Offshore wind', 'about 35 to 45%', 'Stronger, steadier winds'],
        ['Nuclear', 'about 60 to 80% (older fleet)', 'Steady baseload'],
        ['Hydro, biomass, CHP', 'varies widely', 'Dispatchable: can be turned up when needed']] } },
      { f: 'Capacity factor = energy produced ÷ (rated power × hours in the period)' },
      { ex: { q: 'A 3 MW turbine makes 7,900 MWh in a year. What is its capacity factor?', s: ['Maximum = 3 × 8760 = 26,280 MWh', '7,900 ÷ 26,280 = 0.301'], a: 'About 30%' } },
      { ul: ['**Inertia:** big spinning generators store energy that slows the frequency fall when a power station trips. Inverter-based sources have none of their own, so the grid now buys **stability services** and fast frequency response, often from batteries.', '**Grid-forming** inverters set their own voltage and frequency, like a synchronous machine. **Grid-following** inverters (most today) lock on to the grid and inject current.'] },
      { job: 'Wind farm electrical design: array cables (33 or 66 kV), the collector substation, the export cable, reactive power compensation, earthing, and studies to show the farm meets the Grid Code.' },
      { check: { q: 'Wind speed rises from 6 m/s to 12 m/s. Roughly how much more power is available?', o: ['2 times', '4 times', '8 times', '12 times'], a: 2, why: 'Power goes with v³: 2³ = 8.' } }
    ] }
  ],
  recap: ['P = ½ ρ A v³ C_p; Betz limit 59.3%; real C_p about 0.45.', 'Double the wind speed gives 8 × the power; double the diameter gives 4 ×.', 'Cut-in about 3 to 4 m/s, rated about 12 m/s, cut-out about 25 m/s.', 'Types 1 to 4; DFIG (Type 3) and full converter (Type 4) are common now.', 'Capacity factors: solar about 10%, onshore about 27%, offshore about 40%.', 'Inverter-based generation adds no natural inertia; grid-forming inverters and batteries help.'],
  quiz: [
    { q: 'Wind turbine power is proportional to wind speed to the power of...', o: ['1', '2', '3', '4'], a: 2, why: 'P = ½ ρ A v³ C_p.' },
    { q: 'The Betz limit is...', o: ['the maximum wind speed', 'the maximum fraction of wind power a turbine can capture, 59.3%', 'the cut-out speed', 'the grid frequency limit'], a: 1, why: 'No turbine can capture more than 16/27 of the wind\u2019s power.' },
    { q: 'Doubling a rotor\u2019s diameter multiplies power by about...', o: ['2', '4', '8', '16'], a: 1, why: 'Swept area goes with D².' },
    { q: 'A DFIG is a...', o: ['Type 1 turbine', 'Type 3 turbine with a partly rated converter on the rotor', 'Type 4 full converter turbine', 'solar inverter'], a: 1, why: 'The rotor converter is only about 30% of rating, which keeps cost down.' },
    { q: 'A typical UK offshore wind capacity factor is about...', o: ['10%', '20%', '40%', '90%'], a: 2, why: 'About 35 to 45%, higher than onshore because the wind is stronger and steadier.' },
    { q: 'Why do turbines shut down in very high winds?', o: ['The grid cannot take the power', 'To protect the turbine from damage (cut-out)', 'Because C_p becomes negative', 'To save maintenance costs'], a: 1, why: 'At about 25 m/s the blades are feathered and the rotor stopped.' },
    { q: 'A 2 MW turbine makes 5,256 MWh a year. Capacity factor?', o: ['15%', '30%', '45%', '60%'], a: 1, why: '5,256 ÷ (2 × 8760) = 0.30.' },
    { q: 'Inverter-based generation reduces system inertia because...', o: ['it has no rotating mass coupled to the grid', 'it runs at a different frequency', 'it uses DC cables', 'it is always offline at night'], a: 0, why: 'Synchronous machines store kinetic energy that naturally resists frequency change; inverters do not unless controlled to.' },
    { q: 'A grid-forming inverter...', o: ['needs the grid to be present to work', 'sets its own voltage and frequency, like a synchronous generator', 'only works with wind', 'is the same as a microinverter'], a: 1, why: 'Grid-following inverters lock on to an existing voltage; grid-forming ones create one.' }
  ],
  cards: [['Wind power equation', 'P = ½ ρ A v³ C_p'], ['Betz limit', '59.3% (16/27)'], ['Wind speed effect', 'Double v → 8 × power'], ['Type 4 turbine', 'Full converter: all power through AC-DC-AC'], ['DFIG', 'Type 3: rotor fed by a converter of about 30% rating'], ['UK capacity factors', 'Solar ~10%, onshore ~27%, offshore ~40%'], ['Grid-forming vs following', 'Forming sets V and f; following locks on and injects current']],
  gens: ['windp']
});

SPARK.addTopic({
  id: 'm9t3', mod: 'm9', title: 'Battery energy storage', mins: 15,
  intro: 'kW versus kWh, C-rate, chemistries, what batteries are used for, and the safety rules for putting them in buildings.',
  sections: [
    { t: 'The numbers that matter', b: [
      { ul: ['**Energy (kWh):** how much the battery stores. This is the size of the tank.', '**Power (kW):** how fast it can charge or discharge. This is the size of the tap.', '**Depth of discharge (DoD):** how much of the stored energy you can use. Many lithium batteries allow 90 to 100%.', '**Round-trip efficiency:** energy out ÷ energy in. Lithium-ion systems are about **85 to 95%** including the inverter.', '**C-rate:** power ÷ energy. A 10 kWh battery delivering 5 kW runs at **0.5C** (2 hours to empty).'] },
      { f: 'Run time (h) = capacity (kWh) × DoD × efficiency ÷ load (kW)' },
      { ex: { t: 'Evening run time', q: 'A 10 kWh battery can use 90% of its capacity, and the inverter is 95% efficient. How long can it run a 0.6 kW evening load?', s: ['Usable = 10 × 0.9 = 9 kWh', 'Delivered = 9 × 0.95 = 8.55 kWh', 'Time = 8.55 ÷ 0.6 = 14.3 h'], a: 'About 14 hours' } },
      { an: 'kWh is the size of the bath; kW is how wide the taps are. A huge bath with tiny taps stores a lot but cannot fill or empty fast.' }
    ] },
    { t: 'Chemistry and safety', b: [
      { tbl: { head: ['Chemistry', 'Good for', 'Notes'], rows: [
        ['LFP (lithium iron phosphate)', 'Homes and grid storage', 'Very common now: long life, more stable, less prone to thermal runaway'],
        ['NMC (nickel manganese cobalt)', 'EVs and some storage', 'More energy per kg, but more fire risk'],
        ['Lead-acid', 'UPS and older systems', 'Cheap, heavy, shorter life, gives off hydrogen when charging']] } },
      { ul: ['**Thermal runaway:** a damaged or overheated cell heats itself, releases flammable gas and can spread to the next cell. It is very hard to put out.', 'A **BMS** (battery management system) monitors every cell\u2019s voltage and temperature, balances cells and disconnects the battery if limits are exceeded.', '**BS 7671 Chapter 57** (new in Amendment 4:2026) covers stationary secondary batteries: fire risk, ventilation, isolation, and overcurrent and short-circuit protection.', '**PAS 63100:2024** gives fire safety rules for home batteries. For example, do not install them in bedrooms, escape routes, lofts or roof spaces.'] },
      { diff: 'A BMS is an embedded system: cell monitoring ICs, balancing, current sensing, contactor control and comms (often CAN). It is a direct use of your electronics skills.' },
      { warn: ['A battery has huge prospective fault current at DC. It must have suitable DC-rated overcurrent protection and isolation right next to it.', 'Lead-acid battery rooms need ventilation for hydrogen.'] }
    ] },
    { t: 'What batteries are used for', b: [
      { ul: ['**Self-consumption:** store midday solar for the evening.', '**Time-of-use tariffs:** charge on cheap night rates, use at peak times.', '**Peak shaving:** cut a building\u2019s maximum demand, which can avoid a costly supply upgrade.', '**Grid services:** fast frequency response, reserve and stability services for the system operator (NESO), and flexibility services for DNOs.', '**Backup:** keep essential circuits running during a power cut (this needs islanding equipment and an earthing arrangement for island mode).'] },
      { tbl: { head: ['Coupling', 'How', 'Notes'], rows: [['AC-coupled', 'Battery has its own inverter on the AC side', 'Easy to add to an existing solar system'], ['DC-coupled', 'Battery and PV share one hybrid inverter', 'Fewer conversions, so slightly more efficient']] } },
      { job: 'For a commercial site you might size a battery to cut peak demand: take the half-hourly load data, find how many kW and kWh must be shaved, check the C-rate, then design the connection (often G99) and protection.' },
      { check: { q: 'A 20 kWh battery discharges at 10 kW. What is the C-rate?', o: ['0.2C', '0.5C', '2C', '10C'], a: 1, why: 'C-rate = 10 ÷ 20 = 0.5C, so it empties in 2 hours.' } }
    ] }
  ],
  recap: ['kWh = energy (tank); kW = power (tap).', 'Run time = kWh × DoD × efficiency ÷ load.', 'C-rate = kW ÷ kWh.', 'Round-trip efficiency about 85 to 95% for lithium.', 'LFP is common for storage: more stable than NMC.', 'Thermal runaway is the main hazard; the BMS protects the cells.', 'BS 7671 Chapter 57 (A4:2026) and PAS 63100:2024: no batteries in bedrooms, escape routes or lofts.'],
  quiz: [
    { q: 'Battery capacity in kWh tells you...', o: ['how fast it can charge', 'how much energy it stores', 'its voltage', 'its lifetime'], a: 1, why: 'kWh is energy; kW is power.' },
    { q: 'A 13.5 kWh battery with a 5 kW inverter. Fastest time to empty at full power?', o: ['0.37 h', '2.7 h', '5 h', '13.5 h'], a: 1, why: '13.5 ÷ 5 = 2.7 hours.' },
    { q: 'Which chemistry is now the most common for home and grid storage?', o: ['Lead-acid', 'LFP (lithium iron phosphate)', 'Nickel-cadmium', 'Zinc-carbon'], a: 1, why: 'LFP has long life and better thermal stability.' },
    { q: 'Thermal runaway is...', o: ['a battery charging too slowly', 'a self-heating chain reaction in a cell that can spread and cause fire', 'normal operation', 'an inverter fault'], a: 1, why: 'It is the main fire hazard of lithium batteries.' },
    { q: 'Which part of BS 7671 covers stationary batteries (new in Amendment 4:2026)?', o: ['Section 712', 'Section 722', 'Chapter 57', 'Part 6'], a: 2, why: 'Chapter 57 covers stationary secondary battery installations.' },
    { q: 'Under PAS 63100:2024, which is an unsuitable location for a home battery?', o: ['A garage with no access to the house escape route', 'A loft', 'An outside wall away from doors and windows', 'A utility room that is not an escape route'], a: 1, why: 'Voids, roof spaces and lofts are excluded, along with bedrooms and escape routes.' },
    { q: 'Round-trip efficiency is 90%. You charge in 10 kWh. How much comes back out?', o: ['10 kWh', '9 kWh', '8.1 kWh', '11 kWh'], a: 1, why: '10 × 0.9 = 9 kWh.' },
    { q: 'Peak shaving with a battery...', o: ['raises maximum demand', 'cuts the site\u2019s maximum demand by discharging at peak times', 'only works at night', 'needs a generator'], a: 1, why: 'It can avoid supply upgrades and capacity charges.' },
    { q: 'A DC-coupled battery...', o: ['shares a hybrid inverter with the PV', 'has its own separate AC inverter', 'cannot store solar energy', 'only works off-grid'], a: 0, why: 'AC-coupled systems use a separate battery inverter.' },
    { q: 'The BMS mainly...', o: ['converts DC to AC', 'monitors and protects the cells: voltage, temperature, balancing', 'sets the tariff', 'measures the grid frequency'], a: 1, why: 'It keeps each cell inside safe limits.' }
  ],
  cards: [['kW vs kWh', 'kW = power (rate); kWh = energy (amount)'], ['C-rate', 'Power ÷ energy. 5 kW from 10 kWh = 0.5C'], ['Battery run time', 'kWh × DoD × η ÷ load kW'], ['Round-trip efficiency (Li-ion)', 'About 85 to 95%'], ['LFP vs NMC', 'LFP: longer life, safer. NMC: more energy per kg.'], ['BS 7671 batteries', 'Chapter 57 (Amendment 4:2026)'], ['PAS 63100:2024', 'Home battery fire safety: not in bedrooms, escape routes or lofts']],
  gens: ['battrun']
});

SPARK.addTopic({
  id: 'm9t4', mod: 'm9', title: 'Connecting to the grid and EV charging', mins: 16,
  intro: 'G98 and G99 in more depth, loss-of-mains protection, voltage rise, and how EV chargers are designed and protected.',
  sections: [
    { t: 'G98 and G99', b: [
      { tbl: { head: ['', 'G98', 'G99'], rows: [
        ['Size', 'Up to 16 A per phase (3.68 kW single-phase, about 11 kW three-phase)', 'Anything bigger, or several G98 units that add up to more'],
        ['Process', 'Fit type-tested kit, then tell the DNO within 28 days', 'Apply to the DNO first and wait for an offer'],
        ['Studies', 'None', 'Thermal, voltage and fault level; protection settings; for large plant, Grid Code compliance']] } },
      { ul: ['G99 sorts generation by size into **Types A to D**: A is 0.8 kW to under 1 MW, B is 1 MW to under 10 MW, C is 10 MW to under 50 MW, and D is 50 MW and above (or connected at 110 kV or higher). Bigger types must do more, such as fault ride-through and frequency response.', '**G100** covers export limitation: a scheme measures export at the meter and turns the inverter down so export never exceeds an agreed limit. This often lets a bigger system connect without network upgrades.'] }
    ] },
    { t: 'Loss of mains and voltage rise', b: [
      { ul: ['**Loss-of-mains protection** must disconnect generation if the grid supply is lost, so a section of network is not kept live (islanded) while engineers think it is dead.', 'The current GB setting is **RoCoF** (rate of change of frequency) at **1 Hz/s with a 500 ms delay**. **Vector shift** protection is no longer allowed for loss of mains, after it caused mass trips during the August 2019 power cut.', 'Interface protection also trips on over and under voltage and frequency.'] },
      { f: 'Voltage rise ≈ I × R (export current through the cable and network resistance)', note: 'More precisely ΔV ≈ (P R − Q X) ÷ V. Absorbing reactive power (Q) can cancel some of the rise.' },
      { ex: { t: 'Rise in a service cable', q: 'A 3.68 kW inverter exports at unity power factor through 25 m of 16 mm² copper (1.15 mΩ/m per conductor). Find the voltage rise.', s: ['I = 3,680 ÷ 230 = 16 A', 'Loop resistance = 2 × 25 × 1.15 ÷ 1000 = 0.0575 Ω', 'Rise = 16 × 0.0575 = 0.92 V = 0.4%'], a: 'About 0.9 V (0.4%). The rise across the street\u2019s LV network comes on top of this' } },
      { ul: ['UK LV voltage must stay within **230 V +10% / −6%** (216.2 to 253 V). Lots of solar on one street can push voltage towards the upper limit at midday.', 'Inverters give only about **1.1 to 1.5 × rated current** into a fault, so protection that relies on big fault currents may need rethinking where inverters supply most of the power.', 'Inverters also produce **harmonics**. Larger connections are assessed against **EREC G5**.'] },
      { diff: 'Loss-of-mains detection is signal processing: measuring frequency and its rate of change from noisy sampled voltage, with filtering and time delays to avoid nuisance trips.' }
    ] },
    { t: 'EV charging', b: [
      { tbl: { head: ['Charger', 'Supply', 'Typical current'], rows: [
        ['7.4 kW home charger', 'Single-phase 230 V', '32 A'],
        ['11 kW', 'Three-phase 400 V', '16 A per phase'],
        ['22 kW', 'Three-phase 400 V', '32 A per phase'],
        ['Rapid DC (50 to 350 kW)', 'Usually its own LV or HV supply', 'Converts to DC inside the charger']] } },
      { ul: ['**BS 7671 Section 722** covers EV charging installations. Each charge point needs its own final circuit.', '**RCD protection:** a car\u2019s charger can leak smooth DC fault current, which can stop a Type AC or Type A RCD from working. Use a **Type B** RCD, or a Type A with a **6 mA DC detection** device (often built into the charger).', '**Open-PEN risk:** on a TN-C-S (PME) supply, a broken PEN conductor can make the car\u2019s body live. Outdoor charge points on PME need protection such as open-PEN detection in the charger, a TT earth electrode, or another option allowed by Section 722.', '**Smart charging:** the Electric Vehicles (Smart Charge Points) Regulations 2021 require new home and workplace chargers to be smart, with default off-peak charging and a random delay.', '**Load management** shares a limited supply between chargers, or turns charging down when the house is busy, to avoid a supply upgrade.'] },
      { ex: { t: 'Can the house take a charger?', q: 'A house has a 60 A supply fuse and an assessed maximum demand of 38 A without the charger. Can a 7.4 kW (32 A) charger be added?', s: ['38 + 32 = 70 A', '70 A is more than the 60 A fuse'], a: 'Not as it stands. Use a load-managed charger that turns down when the house is busy, or ask the DNO for a bigger supply' } },
      { job: 'Car park and depot charging design is a busy area: you calculate maximum demand with load management, size the new supply (often a new substation), select RCDs and earthing, and handle the G99 application if batteries or solar are included.' },
      { check: { q: 'Why might a Type A RCD not be enough for an EV charger on its own?', o: ['It is too sensitive', 'Smooth DC leakage from the car can stop it tripping', 'It only works on three-phase', 'It cannot be used outdoors'], a: 1, why: 'Use Type B, or Type A plus 6 mA DC fault detection.' } }
    ] }
  ],
  recap: ['G98: up to 16 A per phase, fit and notify. G99: apply first, with studies. Types A to D by size.', 'G100: export limitation.', 'Loss of mains: RoCoF 1 Hz/s, 500 ms delay. Vector shift no longer allowed.', 'Voltage rise ≈ I × R; keep within 230 V +10% / −6%.', 'Inverters give only about 1.1 to 1.5 × rated fault current; harmonics under EREC G5.', 'EV: Section 722, own circuit, Type B RCD or Type A + 6 mA DC detection, open-PEN protection on PME, smart charging rules.'],
  quiz: [
    { q: 'Under G98 you...', o: ['apply and wait for an offer', 'fit type-tested kit and notify the DNO afterwards', 'need a full protection study', 'can connect any size'], a: 1, why: 'G98 is "connect and notify" for small, type-tested units up to 16 A per phase.' },
    { q: 'The current GB loss-of-mains RoCoF setting is...', o: ['0.125 Hz/s, no delay', '1 Hz/s with a 500 ms delay', '5 Hz/s', 'vector shift at 6°'], a: 1, why: 'Changed under the accelerated loss-of-mains programme; vector shift is no longer allowed.' },
    { q: 'A G100 scheme...', o: ['limits how much a site exports to the grid', 'tests RCDs', 'sizes cables', 'measures harmonics'], a: 0, why: 'It allows bigger generation where the network can only take a limited export.' },
    { q: 'G99 Type A covers...', o: ['0.8 kW to under 1 MW', '1 to 10 MW', '10 to 50 MW', 'over 50 MW'], a: 0, why: 'Type B is 1 to under 10 MW, C is 10 to under 50 MW, D is 50 MW+ or 110 kV+.' },
    { q: 'Lots of rooftop solar on a street at midday mainly risks...', o: ['undervoltage', 'overvoltage (voltage rise)', 'low frequency', 'more fault current'], a: 1, why: 'Reverse power flow pushes voltage up along the feeder.' },
    { q: 'What current does a 22 kW three-phase charger draw per phase?', o: ['16 A', '32 A', '55 A', '96 A'], a: 1, why: '22,000 ÷ (1.732 × 400) = 31.8 A, so 32 A.' },
    { q: 'Which RCD arrangement suits an EV charge point?', o: ['Type AC', 'Type B, or Type A with 6 mA DC detection', 'No RCD needed', 'Any 100 mA RCD'], a: 1, why: 'Smooth DC fault current can blind Type AC and Type A RCDs.' },
    { q: 'Why is an outdoor EV charger on a PME (TN-C-S) supply a concern?', o: ['PME is not allowed in the UK', 'A broken PEN conductor could make the car body live', 'PME limits current to 16 A', 'It makes the charger slower'], a: 1, why: 'Section 722 requires measures such as open-PEN detection or a TT earth.' },
    { q: 'Inverter fault current is typically about...', o: ['10 to 20 × rated', '1.1 to 1.5 × rated', 'zero', '6 × rated, like a motor'], a: 1, why: 'Power electronics limit current to protect themselves.' },
    { q: 'A 3 kW inverter exports at 230 V through a cable loop of 0.1 Ω. Voltage rise?', o: ['0.3 V', '1.3 V', '3 V', '13 V'], a: 1, why: 'I = 3000 ÷ 230 = 13.0 A; 13.0 × 0.1 = 1.3 V.' }
  ],
  cards: [['G98 limit', '16 A per phase; fit, then notify within 28 days'], ['G99 Types', 'A: 0.8 kW to <1 MW; B: 1 to <10 MW; C: 10 to <50 MW; D: 50 MW+ or ≥110 kV'], ['G100', 'Export limitation schemes'], ['Loss-of-mains setting (GB)', 'RoCoF 1 Hz/s, 500 ms delay. No vector shift.'], ['UK LV voltage limits', '230 V +10% / −6% (216.2 to 253 V)'], ['EV RCD', 'Type B, or Type A + 6 mA DC detection'], ['EV on PME', 'Needs open-PEN protection or a TT earth (Section 722)'], ['Smart charge point rules', 'EV (Smart Charge Points) Regulations 2021']],
  gens: ['vrise']
});
