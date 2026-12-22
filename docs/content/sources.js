/* Where each lesson's facts come from. Every lesson was fact-checked in December 2026
   (see FACTCHECK.md in the repository). Shown at the end of each lesson. */
(function (S) {
  var BS7671 = 'BS 7671:2018+A4:2026 (IET Wiring Regulations, 18th edition)';
  var OSG = 'IET On-Site Guide and Guidance Note 1 (design)';
  var IEC60909 = 'IEC 60909-0 (short-circuit currents in AC systems)';
  var NPAG = 'GE/Alstom Network Protection and Automation Guide';
  var ESQCR = 'Electricity Safety, Quality and Continuity Regulations 2002';
  var EAWR = 'Electricity at Work Regulations 1989 and HSE guidance HSR25 / GS38';
  var ENA = 'Energy Networks Association documents (G98, G99, G100, G5, P28, P29)';
  S.addSources({
    m0t1: ['SI Brochure (BIPM): unit prefixes', 'NESO Winter Outlook (GB peak demand, approximate)'],
    m0t2: ['Standard circuit theory (Ohm’s law, power, energy)', 'Hughes Electrical and Electronic Technology'],
    m0t3: ['Standard circuit theory (Kirchhoff’s laws)', 'Hughes Electrical and Electronic Technology'],
    m0t4: ['Hughes Electrical and Electronic Technology (magnetism, Faraday’s law)'],
    m1t1: [BS7671 + ': Table 4A and Appendix 4 (conductor temperatures)', 'BS EN 60228 (conductor resistance)'],
    m1t2: ['Standard AC circuit theory (RMS, reactance, impedance)', ESQCR + ' (230 V, 50 Hz)'],
    m1t3: ['Standard AC power theory (P, Q, S)', 'Hughes Electrical and Electronic Technology'],
    m1t4: ['DNO use-of-system charging statements (reactive power charges below 0.95 pf)', 'Schneider Electric Electrical Installation Guide (PFC)'],
    m1t5: ['Standard three-phase theory', BS7671 + ' (400/230 V)'],
    m2t1: ['IEC 60076 (power transformers, vector groups)', 'Schneider Electric Electrical Installation Guide'],
    m2t2: ['IEC 60034-30-1 (motor efficiency classes)', 'GB Ecodesign Regulations 2021 (motors)', 'Schneider Electric Electrical Installation Guide (motor starting)'],
    m2t3: ['ENA EREC G99 (generation connection)', 'ENWL / ENA accelerated loss-of-mains programme guidance'],
    m3t1: ['NESO and Ofgem (GB system and DNO licence areas)', ESQCR, 'Iberdrola press release, Oct 2024 (Electricity North West)'],
    m3t2: ['Per-unit method as used in ' + IEC60909, NPAG],
    m3t3: [BS7671 + ': Part 3 and Chapter 54 (earthing systems)', ESQCR + ' (PME)', OSG],
    m4t1: [BS7671, OSG],
    m4t2: [OSG + ' (Appendix A: maximum demand and diversity)'],
    m4t3: [BS7671 + ': Appendix 4 (current ratings, correction factors) and Regulation 543.1.3 (adiabatic equation)', OSG],
    m4t4: [BS7671 + ': Appendix 4, section 6.4 (voltage drop limits)', OSG],
    m4t5: [BS7671 + ': Chapters 41, 43 and 53 (fuses, MCBs, RCDs, AFDDs)', 'BS EN 60898 (MCBs) and BS EN 61008/61009 (RCDs)'],
    m4t6: [BS7671 + ': Chapter 41 (Tables 41.1 and 41.3 for disconnection times and maximum Zs)', OSG],
    m5t1: [IEC60909, 'Schneider Cahier Technique 158 (short-circuit calculation)'],
    m5t2: [NPAG + ' (symmetrical components)', IEC60909],
    m6t1: [NPAG, 'IEC 61869 (instrument transformers)'],
    m6t2: [NPAG + ' (IDMT curves and grading)', 'IEC 60255-151 (overcurrent relay curves)'],
    m6t3: [NPAG + ' (differential and distance protection)'],
    m7t1: ['IEC 61850 (substation communications)', 'EU F-gas Regulation (EU) 2024/573 (SF₆ in switchgear)', 'ENA EREC G98 and G99'],
    m8t1: [BS7671, EAWR, 'CDM Regulations 2015'],
    m8t2: ['IET and Engineering Council (UK-SPEC, IEng and CEng registration)'],
    m9t1: [BS7671 + ': Section 712 (solar PV)', 'MCS guidance for PV systems', 'DESNZ Digest of UK Energy Statistics (capacity factors)'],
    m9t2: ['Betz limit and wind power equation (standard wind engineering texts)', 'DESNZ Digest of UK Energy Statistics (load factors)', 'NESO (inertia and stability services)'],
    m9t3: [BS7671 + ': Chapter 57 (stationary batteries, new in A4:2026)', 'PAS 63100:2024 (home battery fire safety)'],
    m9t4: [ENA, 'ENWL: loss-of-mains protection settings (RoCoF 1 Hz/s, 500 ms)', 'SSEN: G99 power generating module types', BS7671 + ': Section 722 (EV charging)', 'Electric Vehicles (Smart Charge Points) Regulations 2021'],
    m10t1: [ESQCR + ' (Regulation 27: voltage limits)', 'IEC 62271-1 and 62271-200 (HV switchgear ratings and IAC)', 'DNO design standards'],
    m10t2: ['ENA TS 41-24 (substation earthing) and BS EN 50522', 'SP Energy Networks EART-03-003 (combining HV and LV earths)', 'ENA EREC S36 (telecoms hot sites)'],
    m10t3: ['ENA EREC G5 issue 5 (harmonics)', 'ENA EREC P28 (flicker) and P29 (unbalance)', 'BS EN 61000-3-2 and 61000-3-12'],
    m10t4: ['IEEE 1584-2018 (arc flash calculation)', 'NFPA 70E (PPE categories)', EAWR + ' (Regulation 14)', 'IEC 62271-200 and IEC TR 61641'],
    m10t5: ['BS EN 62305 parts 1 to 4 (lightning protection)', BS7671 + ': Section 443 and Section 534 (surge protection)'],
    m11t1: ['IEC 62040-3 (UPS performance classes, VFI)', 'Uptime Institute Tier Standard: Topology', 'The Green Grid / ISO/IEC 30134-2 (PUE)', 'Uptime Institute Global Data Center Survey (industry PUE)'],
    m11t2: ['DSEAR 2002 and HSE guidance', 'BS EN IEC 60079-0, -10-1, -10-2, -14 and -17 (explosive atmospheres)', 'UKEX / ATEX equipment regulations'],
    m11t3: ['IEC 60034-30-1 and GB Ecodesign Regulations 2021 (motor efficiency)', 'BS EN 61439-2 (switchgear assemblies, forms of separation)', 'IEC 60947-4-1 (overload trip classes)', 'Schneider Electric Electrical Installation Guide (motor starting, VSDs)'],
    m11t4: ['Network Rail and RSSB guidance (25 kV AC, 750 V DC)', 'Transport for London (Underground traction supply)', 'BS EN 50122 (rail earthing, bonding and stray current)'],
    m11t5: ['BS EN 12464-1 (workplace lighting levels)', 'BS 5266-1 and BS EN 1838 (emergency lighting)', 'BS 5839-1 and BS 5839-6 (fire detection and alarm)', BS7671 + ': Chapter 56 (safety services)', 'BS 8519 (fire-resistant cables for life safety)'],
    m12t1: [BS7671 + ': Appendix 4 (voltage drop, mV/A/m) and Table 41.3 (maximum Zs)', 'IET On-Site Guide (R1 + R2 values and the 1.2 temperature factor)', IEC60909 + ' (voltage factor c)', ESQCR + ' (11 kV limits)', 'Software makers’ websites (Amtech, ETAP, DIgSILENT, TNEI IPSA, DIALux)'],
    m12t2: [BS7671 + ': Regulations 433.1.1 (I_b ≤ I_n ≤ I_z) and 411.3.3 (socket RCDs)', 'CDM Regulations 2015 (designer duties)', 'IEC 60076 (transformer ratings)'],
    m13t1: [IEC60909 + ' (voltage factor c, network feeder and transformer impedances, motor contributions, κ)', 'BS EN 60228 (conductor resistance)', 'Schneider Cahier Technique 158'],
    m13t2: ['IEC 60255-151 (IDMT curve formulas)', NPAG + ' (grading margins, transformer protection, CTs)', 'IEC 61869-2 (protection CT classes)'],
    m13t3: [BS7671 + ': Appendix 4 (correction factors, Tables 4B1, 4C1, 4E4A/B, harmonic factors), Regulation 543.1.3 and Tables 54.3 and 54.7', 'IET Guidance Note 1 (design)'],
    m13t4: ['IEC 60076-1 and IEC 60076-7 (transformer ratings, loading and ageing)', 'Ecodesign Regulation (EU) 548/2014 as retained in GB (Tier 2 losses)', NPAG + ' (inrush)'],
    m13t5: ['ENA TS 41-24 and BS EN 50522 (substation earthing, touch voltages)', 'SP Energy Networks EART-03-003 (combining HV and LV earths, factor F)', 'IEEE 80 (Wenner method)', BS7671 + ': Sections 708, 709 and 722 (PME restrictions)'],
    m13t6: ['ENA EREC P2 (security of supply)', ESQCR, 'BS EN 60228 (aluminium conductor resistance)', 'DNO long-term development statements and connection guidance'],
    m13t7: ['ENA EREC G99 (studies, types, interface protection settings)', 'ENA EREC P28 (voltage step changes) and G100 (export limitation)', 'GTC G99 protection settings sheet (interface settings)'],
    m13t8: [IEC60909, BS7671, 'ENA EREC G5 (harmonics)', 'IEC 60947-2 (ACB making capacity)', 'IEC 62271-200 (HV switchgear)'],
    m12t3: ['RIBA Plan of Work 2020', 'CDM Regulations 2015 and Building Safety Act 2022', BS7671 + ': Part 6 (inspection and testing, Table 64)', 'IET Guidance Note 3 (inspection and testing)', 'NBS (specifications)']
  });
})(SPARK);
