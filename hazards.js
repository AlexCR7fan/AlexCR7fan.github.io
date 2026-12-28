/**
 * High-visibility safety dataset for dangerous household & common lab mixes.
 * Always directs users to official SDS lookup resources rather than improvised handling.
 */

export const HAZARDS = [
  {
    id: 'bleach-ammonia',
    pair: ['NaOCl', 'NH3'],
    title: 'Bleach + Ammonia',
    formulaPair: 'NaOCl + NH3',
    gasReleased: 'Chloramine vapor (NH2Cl, NHCl2)',
    severity: 'CRITICAL',
    summary: 'Rapidly generates toxic chloramine gases (and trace hydrazine in excess ammonia). Causes severe respiratory tract irritation, chest pain, coughing, and potential pulmonary edema.',
    emergencyNote: 'Evacuate the enclosed area immediately, ventilate from outside if safe, and contact emergency services or Poison Control.',
    sdsLinks: [
      { label: 'PubChem: Chloramine', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Chloramine' },
      { label: 'NIOSH Pocket Guide', url: 'https://www.cdc.gov/niosh/npg/' },
    ],
  },
  {
    id: 'bleach-acid',
    pair: ['NaOCl', 'HCl'],
    altPairs: [['NaOCl', 'CH3COOH'], ['NaOCl', 'H2SO4']],
    title: 'Bleach + Acids (Vinegar, HCl, Toilet Cleaners)',
    formulaPair: 'NaOCl + H+ (acid)',
    gasReleased: 'Chlorine gas (Cl2)',
    severity: 'CRITICAL',
    summary: 'Protonation of hypochlorite shifts equilibrium toward free hypochlorous acid and liberates toxic, pale-green chlorine gas (Cl2). Severe inhalation, eye, and mucous-membrane burn hazard.',
    emergencyNote: 'Do not remain in the room or attempt to neutralize with another cleaner. Seek fresh air and medical attention for breathing difficulty.',
    sdsLinks: [
      { label: 'PubChem: Chlorine Gas', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Chlorine' },
      { label: 'OSHA Chemical Data', url: 'https://www.osha.gov/chemicaldata' },
    ],
  },
  {
    id: 'peroxide-vinegar',
    pair: ['H2O2', 'CH3COOH'],
    title: 'Hydrogen Peroxide + Vinegar',
    formulaPair: 'H2O2 + CH3COOH',
    gasReleased: 'Corrosive Peracetic Acid (CH3COOOH)',
    severity: 'HIGH',
    summary: 'Mixing aqueous hydrogen peroxide and acetic acid in one container forms equilibrium peracetic acid—a strong, corrosive oxidizer that damages eyes, skin, and respiratory tissues.',
    emergencyNote: 'Never pre-mix or store these two liquids together in a sealed bottle; pressure buildup can also occur from oxygen decomposition.',
    sdsLinks: [
      { label: 'PubChem: Peracetic Acid', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Peracetic-acid' },
      { label: 'NIOSH Peracetic Acid', url: 'https://www.cdc.gov/niosh/npg/' },
    ],
  },
  {
    id: 'sodium-water',
    pair: ['Na', 'H2O'],
    title: 'Alkali Metal (Na/K) + Water',
    formulaPair: 'Na(s) + H2O(l)',
    gasReleased: 'Flammable Hydrogen (H2) + Exothermic Heat',
    severity: 'HIGH',
    summary: 'Violent exothermic redox reaction forming caustic sodium hydroxide (NaOH) and hydrogen gas, which frequently ignites spontaneously from the heat of reaction.',
    emergencyNote: 'Store alkali metals under mineral oil. Never extinguish alkali metal fires with water (use Class D dry powder).',
    sdsLinks: [
      { label: 'PubChem: Sodium', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Sodium' },
      { label: 'OSHA SDS Search', url: 'https://www.osha.gov/chemicaldata' },
    ],
  },
];
