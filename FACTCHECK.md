# Spark fact-check log

Spark is for learners, who can't spot a wrong fact themselves. Every lesson's facts must be checked before it ships.

## How the check works

1. `node tools/claims.js docs <topicId> ...` prints every claim in a topic: lesson text, tables, formulas, worked examples, check questions, quiz answers and explanations, and flashcards.
2. Each claim is checked against a standard, a regulation or an official/industry source. Where a fact can change (regulations, amendments, settings, statistics), the current source is checked on the web.
3. Wrong facts are fixed. Over-strong wording is softened. Values that vary are labelled "typical" or "about".
4. Every worked number is recalculated. Generator answers are checked separately by `tools/testgen.js` (4,000 random questions per generator, each against an independent formula).
5. Each lesson lists its sources in the app ("Checked against", at the end of the lesson). The list lives in `docs/content/sources.js`, and `tools/testcontent.js` fails if any lesson has none.
6. New content (e.g. batch 3, held in `drafts/`) must pass the same check before it goes into `docs/`.

## Review of v0.5.0 content (December 2026)

All 38 lessons (Modules 0 to 10), 356 quiz questions, 254 flashcards, 64 generators, 116 glossary terms, 12 scenarios and 25 interview questions were reviewed.

### Errors fixed

| Where | Was | Now | Source |
|---|---|---|---|
| m1 card, m2 transformers | Dyn11: LV lags HV by 30° | LV **leads** HV by 30° | IEC 60076-1 clock notation |
| m10 HV networks (lesson, check, recap, card) | ESQCR: HV "up to 132 kV" ±6% | HV **below** 132 kV ±6%; 132 kV and above ±10% | ESQCR 2002, Regulation 27 |
| m10 arc flash; scenario sc10 | EAWR Reg 14: live work allowed "when it is unreasonable to make it dead" | All three tests: unreasonable to be dead, reasonable to work live, suitable precautions | EAWR 1989 Reg 14 |
| m10 surge protection | Section 443: "otherwise a risk assessment is used" | Adds: if no risk assessment is done, SPDs must be fitted | BS 7671 Regulation 443.4.1 |
| m2 motors (and batch 3 draft) | IE4 for all 75 to 200 kW motors | IE4 for most 2-, 4- and 6-pole motors (8-pole stays IE3) | GB Ecodesign Regulations 2021 / IEC 60034-30-1 |
| m3 power system | 14 DNO areas "run by 6 groups" | Six DNO companies; notes Electricity North West has been owned by Iberdrola (SPEN's parent) since October 2024 | Iberdrola press release 22 Oct 2024 |
| Interview prompt (Zs) | 0.4 s "for final circuits up to 63 A" | 0.4 s on TN systems for final circuits up to 63 A with sockets, or 32 A fixed equipment | BS 7671 Regulation 411.3.2.2 |
| m4 design software | Uncertain product reference | Amtech (LV design), ETAP or DIgSILENT PowerFactory (studies), DIALux (lighting) | Vendor sites |
| Glossary: ACB | Range unclear | About 800 A to 6300 A | Manufacturer ranges |
| m8 IET wording and its check question | Unclear | IET is licensed by the Engineering Council to assess IEng and CEng registration | Engineering Council |
| m7 loss of mains (fixed earlier) | Older settings | RoCoF 1 Hz/s with a 500 ms delay; vector shift no longer allowed | ENWL / ENA ALoMCP |

### Wording softened (not wrong, but too strong)

- m0: "the most common mistake in the whole field" → "one of the most common mistakes beginners make"; "Most power errors are prefix errors" → "Prefix slips are a very common source of errors".
- m0: ring circuits "a UK speciality. Most countries use only radial" → "mainly a UK practice (and some countries that follow UK wiring)".
- m0: GB peak demand "about 45 GW" → "very roughly 45 GW" (the figure depends on how demand is measured; the quiz only tests the order of magnitude).
- m10: single-core cables "used at 33 kV and above" → "common at 33 kV and above".
- m10: telecoms hot site "above 430 V" → "normally above 430 V; check the current issue of EREC S36".

### Confirmed with current sources (web, December 2026)

- BS 7671:2018+A4:2026 published 15 April 2026: new Chapter 57 (stationary batteries) and other changes (Eland Cables summary).
- PAS 63100:2024 excluded locations for home batteries (bedrooms, escape routes, lofts/roof spaces).
- Loss of mains: RoCoF 1 Hz/s, 500 ms; vector shift not permitted (ENWL).
- G99 Types A to D thresholds (SSEN).
- Combining HV and LV earths; 233 V touch limit at 1 s; 430 V (SP Energy Networks EART-03-003).
- EU SF₆ ban for new MV switchgear up to 24 kV from 2026 (EU Regulation 2024/573; Finnish Environment Institute).
- GB motor efficiency classes (Lenze GB Ecodesign factsheet, 2026).

### Checked and correct (no change)

Everything else, including all worked examples (recalculated), all quiz answers and flashcards, the glossary, scenarios and interview points. Key values confirmed include: conductor temperatures (PVC 70 °C, XLPE 90 °C/250 °C), k = 115 copper/PVC, Type B/C/D trip multiples, maximum Zs for a 32 A Type B (1.37 Ω), voltage drop limits (3% lighting, 5% other), UK LV limits (+10%/−6%), G98 16 A per phase, BS 7671 Sections 712, 722, 443, 534, NFPA 70E categories, IEEE 1584-2018, BS EN 62305 sphere radii, mesh and down-conductor spacing, EREC G5/P28/P29, detuned PFC at 7% (189 Hz), PV and wind capacity factors.

### Not fully confirmed

- GB peak demand: NESO reports margins, not a single peak figure, so "very roughly 45 GW" is an approximation.
- ENA EREC S36 hot-site threshold: 430 V is widely used, but the exact rule depends on the case, so the lesson says to check the current issue.

## Batch 3 (v0.7.0, December 2026)

New lessons: Module 10 Specialist sectors (data centres, hazardous areas, motors and drives, rail, lighting and fire overviews) and Module 11 Design practice (design software, drawings and documents, specifications and commissioning). Checked the same way as above before being added.

### Fixed before release

| Where | Was (draft) | Now | Source |
|---|---|---|---|
| Data centres: PUE | "Modern sites aim for about 1.2 to 1.4" | New sites aim for 1.2 to 1.4; the industry average is nearer 1.5 to 1.6 | Uptime Institute survey |
| Data centres: Tier table | Availability % shown as Tier definitions | Labelled "often-quoted"; notes Uptime now defines tiers by design, not by % | Uptime Institute Tier Standard |
| Motors and drives recap | IE4 for all 75 to 200 kW | Most 2-, 4- and 6-pole motors | GB Ecodesign Regulations 2021 |
| Rail | 25 kV supplied from 132 or 400 kV | 132, 275 or 400 kV | Network Rail feeder arrangements |

### Recalculated

Every worked example and mock results screen was recalculated by hand: voltage drops from BS 7671 mV/A/m values (1.5 mm² 29, 2.5 mm² 18, 4 mm² 11, 6 mm² 7.3), Zs from R₁ + R₂ (mΩ/m at 20 °C) × 1.2, maximum Zs from Table 41.3 (B6 7.28, B16 2.73, B20 2.19, B32 1.37, C32 0.68 Ω), transformer full-load and fault currents, affinity law and soft-starter torque examples, the lumen method and N+1 module counts. The five new generators (nplus1, pue, affinity, softtorque, lumen) are each checked 4,000 times by `tools/testgen.js` against independent formulas.

### Key facts confirmed

IEC 62040-3 VFI; zone, category and EPL mapping; DSEAR 2002; BS EN 60079-10-1/-10-2/-14/-17; gas groups and T classes (T1 450 °C to T6 85 °C); star-delta about 1/3; torque ∝ V²; BS EN 61439-2 forms of separation; UK traction systems (25 kV AC, 750 V DC, 630 V DC four-rail); BS EN 12464-1 (offices 500 lux); BS 5266-1 (1 lux escape route centre line, 0.5 lux open areas, usually 3 h); BS 5839-1 categories; BS 8519; Regulation 433.1.1 (I_b ≤ I_n ≤ I_z); Regulation 411.3.3 (30 mA RCDs for sockets up to 32 A); IEC 60909 c_max = 1.1 at LV with +10% tolerance; BS 7671 Table 64 insulation test voltages; 300 ms RCD trip at IΔn; RIBA Plan of Work 2020 stage names; Building Safety Act designer duties from October 2023.

### Notes

- Mock software screens are labelled in the app as mock-ups made for Spark. Their numbers are made up but internally consistent and recalculated.
- The cable schedule "spot the mistake" gives I_z as already-derated scenario data, so it does not depend on any one BS 7671 rating table.
