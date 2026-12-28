/**
 * Curated scenario cards for the interactive "Will It Combine?" Lab Drill.
 */

export const DRILLS = [
  {
    id: 'drill-1',
    category: 'Precipitation',
    prompt: 'You combine clear aqueous solutions of AgNO3(aq) and NaCl(aq) at room temperature. What happens?',
    pairLabel: 'AgNO3(aq) + NaCl(aq)',
    options: [
      { id: 'a', label: 'A dense white precipitate of AgCl(s) forms immediately.' },
      { id: 'b', label: 'No reaction occurs; both salts stay completely dissolved.' },
      { id: 'c', label: 'Toxic chlorine gas (Cl2) bubbles out of solution.' },
      { id: 'd', label: 'Metallic silver plates out while NaNO3 turns solid.' },
    ],
    correctId: 'a',
    reasoning: [
      'Both reactants dissociate completely into ions: Ag+, NO3−, Na+, and Cl−.',
      'By solubility rules, most chloride salts are soluble EXCEPT Ag+, Pb²⁺, and Hg2²⁺.',
      'Therefore Ag+(aq) + Cl−(aq) → AgCl(s)↓ precipitates immediately (Ksp = 1.8 × 10⁻¹⁰).',
      'Na+ and NO3− remain dissolved as spectator ions.',
    ],
  },
  {
    id: 'drill-2',
    category: 'Safety / Hazard',
    prompt: 'Someone asks if mixing household bleach (NaOCl) with ammonia (NH3) improves cleaning power. What is the primary failure mode?',
    pairLabel: 'NaOCl(aq) + NH3(aq)',
    options: [
      { id: 'a', label: 'It stalls harmlessly because both are mild bases.' },
      { id: 'b', label: 'It releases toxic chloramine vapor (NH2Cl / NHCl2).' },
      { id: 'c', label: 'It forms insoluble white sodium chloride crystals.' },
      { id: 'd', label: 'It creates pure, breathable oxygen gas.' },
    ],
    correctId: 'b',
    reasoning: [
      'Sodium hypochlorite (NaOCl) is a strong oxidizer, not just a base.',
      'It reacts rapidly with ammonia (NH3) to form toxic chloramine gas (NH2Cl).',
      'Inhalation causes severe airway irritation and potential pulmonary edema. NEVER mix bleach with ammonia.',
    ],
  },
  {
    id: 'drill-3',
    category: 'Bond Type',
    prompt: 'Sodium (χ = 0.93) meets chlorine gas (χ = 3.16). Which bond class best describes the resulting solid NaCl?',
    pairLabel: 'Na + Cl (ΔEN = 2.23)',
    options: [
      { id: 'a', label: 'Nonpolar covalent bond' },
      { id: 'b', label: 'Metallic sea-of-electrons bond' },
      { id: 'c', label: 'Ionic bond (electron transfer & lattice)' },
      { id: 'd', label: 'No reaction — closed octet' },
    ],
    correctId: 'c',
    reasoning: [
      'Calculate Pauling electronegativity difference: ΔEN = |3.16 − 0.93| = 2.23.',
      'Because ΔEN > 1.7 (metal + nonmetal), sodium transfers its 3s¹ valence electron to chlorine.',
      'Resulting Na+ and Cl− ions attract electrostatically into a crystalline ionic lattice.',
    ],
  },
  {
    id: 'drill-4',
    category: 'Kinetics / Conditions',
    prompt: 'You place pure N2(g) and H2(g) together in a glass flask at STP with no catalyst. What is observed?',
    pairLabel: 'N2(g) + H2(g) @ STP',
    options: [
      { id: 'a', label: 'Rapid explosion producing liquid ammonia.' },
      { id: 'b', label: 'Stalls — virtually no reaction at STP due to the N≡N triple bond.' },
      { id: 'c', label: 'White ammonium precipitate settles to the bottom.' },
      { id: 'd', label: 'Immediate proton transfer forming H2+ and N2−.' },
    ],
    correctId: 'b',
    reasoning: [
      'The N≡N triple bond has a very high bond dissociation energy (~945 kJ/mol).',
      'Although forming NH3 is thermodynamically exothermic, the activation energy (Ea) at STP is far too high.',
      'Industrial Haber–Bosch synthesis requires ~400–450 °C, ~200 atm pressure, and an iron catalyst.',
    ],
  },
  {
    id: 'drill-5',
    category: 'Activity Series',
    prompt: 'A clean strip of copper metal Cu(s) is dropped into dilute hydrochloric acid HCl(aq) at STP. What happens?',
    pairLabel: 'Cu(s) + HCl(aq)',
    options: [
      { id: 'a', label: 'Vigorous bubbling of flammable H2 gas.' },
      { id: 'b', label: 'No reaction at STP — copper is below hydrogen in the activity series.' },
      { id: 'c', label: 'Instant formation of explosive CuCl4.' },
      { id: 'd', label: 'Solution freezes due to rapid endothermic neutralization.' },
    ],
    correctId: 'b',
    reasoning: [
      'In the metal activity series, only metals more active than hydrogen (like Zn, Fe, Mg) reduce H+ to H2(g).',
      'Copper sits below hydrogen (E° = +0.34 V vs. 0.00 V for H+/H2).',
      'Therefore non-oxidizing HCl does not react with metallic copper at STP.',
    ],
  },
  {
    id: 'drill-6',
    category: 'Safety / Hazard',
    prompt: 'What happens if household vinegar (acetic acid, CH3COOH) is combined directly with hydrogen peroxide (H2O2) in one bottle?',
    pairLabel: 'H2O2(aq) + CH3COOH(aq)',
    options: [
      { id: 'a', label: 'It neutralizes into pure salt water.' },
      { id: 'b', label: 'It separates into two harmless immiscible layers.' },
      { id: 'c', label: 'It forms corrosive peracetic acid (CH3COOOH) equilibrium mixture.' },
      { id: 'd', label: 'Nothing can react because both molecules are neutral.' },
    ],
    correctId: 'c',
    reasoning: [
      'Acetic acid and hydrogen peroxide react slowly in equilibrium to yield peracetic acid (CH3COOOH).',
      'Peracetic acid is a much stronger corrosive oxidizer and respiratory/eye irritant than either starting liquid.',
      'Pre-mixing in a sealed container also risks oxygen pressure buildup.',
    ],
  },
  {
    id: 'drill-7',
    category: 'Acid–Base',
    prompt: 'What is the net ionic equation for HCl(aq) + NaOH(aq)?',
    pairLabel: 'HCl(aq) + NaOH(aq)',
    options: [
      { id: 'a', label: 'Na+(aq) + Cl−(aq) → NaCl(s)' },
      { id: 'b', label: 'H+(aq) + OH−(aq) → H2O(l)' },
      { id: 'c', label: 'HCl(aq) + Na+(aq) → NaH(s) + Cl−(aq)' },
      { id: 'd', label: 'No net reaction occurs.' },
    ],
    correctId: 'b',
    reasoning: [
      'Both HCl (strong acid) and NaOH (strong base) dissociate completely in water.',
      'NaCl is water-soluble, so Na+ and Cl− are spectator ions that cancel from both sides.',
      'The net chemical change is proton transfer: H+(aq) + OH−(aq) → H2O(l).',
    ],
  },
  {
    id: 'drill-8',
    category: 'Solubility / Polarity',
    prompt: 'Why do vegetable oil (nonpolar lipid) and water (polar H2O) separate into two layers at STP?',
    pairLabel: 'Oil + H2O',
    options: [
      { id: 'a', label: 'Oil is oxidized into CO2 gas that pushes water down.' },
      { id: 'b', label: 'Water molecules preferentially hydrogen-bond to each other, excluding nonpolar oil.' },
      { id: 'c', label: 'Oil forms an ionic lattice at room temperature.' },
      { id: 'd', label: 'They undergo a slow endothermic acid-base reaction.' },
    ],
    correctId: 'b',
    reasoning: [
      'Water forms strong directional hydrogen bonds; nonpolar hydrocarbon chains cannot form hydrogen bonds.',
      'Mixing them is entropically unfavorable due to water structuring around hydrophobic tails (the hydrophobic effect).',
      'They separate cleanly into two immiscible physical phases, with less-dense oil on top.',
    ],
  },
];
