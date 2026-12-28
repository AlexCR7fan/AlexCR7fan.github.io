/**
 * Curated element dataset for BondLab.
 * Electronegativity values follow the Pauling scale (null for inert noble gases with no standard bonding value).
 * Atomic masses follow standard IUPAC abridged weights (g/mol).
 */

export const ELEMENTS = {
  H:  { symbol: 'H',  name: 'Hydrogen',  atomicNumber: 1,  atomicMass: 1.008,   valence: 1, electronegativity: 2.20, category: 'nonmetal',        stateAtSTP: 'g', group: 1,  period: 1, electronConfig: '1s1',            typicalCharge: 1,  diatomic: true  },
  He: { symbol: 'He', name: 'Helium',    atomicNumber: 2,  atomicMass: 4.0026,  valence: 2, electronegativity: null, category: 'noble-gas',       stateAtSTP: 'g', group: 18, period: 1, electronConfig: '1s2',            typicalCharge: 0,  diatomic: false },
  Li: { symbol: 'Li', name: 'Lithium',   atomicNumber: 3,  atomicMass: 6.94,    valence: 1, electronegativity: 0.98, category: 'alkali-metal',    stateAtSTP: 's', group: 1,  period: 2, electronConfig: '[He] 2s1',       typicalCharge: 1,  diatomic: false },
  Be: { symbol: 'Be', name: 'Beryllium', atomicNumber: 4,  atomicMass: 9.0122,  valence: 2, electronegativity: 1.57, category: 'alkaline-earth',  stateAtSTP: 's', group: 2,  period: 2, electronConfig: '[He] 2s2',       typicalCharge: 2,  diatomic: false },
  B:  { symbol: 'B',  name: 'Boron',     atomicNumber: 5,  atomicMass: 10.81,   valence: 3, electronegativity: 2.04, category: 'metalloid',       stateAtSTP: 's', group: 13, period: 2, electronConfig: '[He] 2s2 2p1',   typicalCharge: 3,  diatomic: false },
  C:  { symbol: 'C',  name: 'Carbon',    atomicNumber: 6,  atomicMass: 12.011,  valence: 4, electronegativity: 2.55, category: 'nonmetal',        stateAtSTP: 's', group: 14, period: 2, electronConfig: '[He] 2s2 2p2',   typicalCharge: -4, diatomic: false },
  N:  { symbol: 'N',  name: 'Nitrogen',  atomicNumber: 7,  atomicMass: 14.007,  valence: 5, electronegativity: 3.04, category: 'nonmetal',        stateAtSTP: 'g', group: 15, period: 2, electronConfig: '[He] 2s2 2p3',   typicalCharge: -3, diatomic: true  },
  O:  { symbol: 'O',  name: 'Oxygen',    atomicNumber: 8,  atomicMass: 15.999,  valence: 6, electronegativity: 3.44, category: 'nonmetal',        stateAtSTP: 'g', group: 16, period: 2, electronConfig: '[He] 2s2 2p4',   typicalCharge: -2, diatomic: true  },
  F:  { symbol: 'F',  name: 'Fluorine',  atomicNumber: 9,  atomicMass: 18.998,  valence: 7, electronegativity: 3.98, category: 'halogen',         stateAtSTP: 'g', group: 17, period: 2, electronConfig: '[He] 2s2 2p5',   typicalCharge: -1, diatomic: true  },
  Ne: { symbol: 'Ne', name: 'Neon',      atomicNumber: 10, atomicMass: 20.180,  valence: 8, electronegativity: null, category: 'noble-gas',       stateAtSTP: 'g', group: 18, period: 2, electronConfig: '[He] 2s2 2p6',   typicalCharge: 0,  diatomic: false },
  Na: { symbol: 'Na', name: 'Sodium',    atomicNumber: 11, atomicMass: 22.990,  valence: 1, electronegativity: 0.93, category: 'alkali-metal',    stateAtSTP: 's', group: 1,  period: 3, electronConfig: '[Ne] 3s1',       typicalCharge: 1,  diatomic: false },
  Mg: { symbol: 'Mg', name: 'Magnesium', atomicNumber: 12, atomicMass: 24.305,  valence: 2, electronegativity: 1.31, category: 'alkaline-earth',  stateAtSTP: 's', group: 2,  period: 3, electronConfig: '[Ne] 3s2',       typicalCharge: 2,  diatomic: false },
  Al: { symbol: 'Al', name: 'Aluminum',  atomicNumber: 13, atomicMass: 26.982,  valence: 3, electronegativity: 1.61, category: 'post-transition', stateAtSTP: 's', group: 13, period: 3, electronConfig: '[Ne] 3s2 3p1',   typicalCharge: 3,  diatomic: false },
  Si: { symbol: 'Si', name: 'Silicon',   atomicNumber: 14, atomicMass: 28.085,  valence: 4, electronegativity: 1.90, category: 'metalloid',       stateAtSTP: 's', group: 14, period: 3, electronConfig: '[Ne] 3s2 3p2',   typicalCharge: 4,  diatomic: false },
  P:  { symbol: 'P',  name: 'Phosphorus',atomicNumber: 15, atomicMass: 30.974,  valence: 5, electronegativity: 2.19, category: 'nonmetal',        stateAtSTP: 's', group: 15, period: 3, electronConfig: '[Ne] 3s2 3p3',   typicalCharge: -3, diatomic: false },
  S:  { symbol: 'S',  name: 'Sulfur',    atomicNumber: 16, atomicMass: 32.06,   valence: 6, electronegativity: 2.58, category: 'nonmetal',        stateAtSTP: 's', group: 16, period: 3, electronConfig: '[Ne] 3s2 3p4',   typicalCharge: -2, diatomic: false },
  Cl: { symbol: 'Cl', name: 'Chlorine',  atomicNumber: 17, atomicMass: 35.45,   valence: 7, electronegativity: 3.16, category: 'halogen',         stateAtSTP: 'g', group: 17, period: 3, electronConfig: '[Ne] 3s2 3p5',   typicalCharge: -1, diatomic: true  },
  Ar: { symbol: 'Ar', name: 'Argon',     atomicNumber: 18, atomicMass: 39.948,  valence: 8, electronegativity: null, category: 'noble-gas',       stateAtSTP: 'g', group: 18, period: 3, electronConfig: '[Ne] 3s2 3p6',   typicalCharge: 0,  diatomic: false },
  K:  { symbol: 'K',  name: 'Potassium', atomicNumber: 19, atomicMass: 39.098,  valence: 1, electronegativity: 0.82, category: 'alkali-metal',    stateAtSTP: 's', group: 1,  period: 4, electronConfig: '[Ar] 4s1',       typicalCharge: 1,  diatomic: false },
  Ca: { symbol: 'Ca', name: 'Calcium',   atomicNumber: 20, atomicMass: 40.078,  valence: 2, electronegativity: 1.00, category: 'alkaline-earth',  stateAtSTP: 's', group: 2,  period: 4, electronConfig: '[Ar] 4s2',       typicalCharge: 2,  diatomic: false },
  Fe: { symbol: 'Fe', name: 'Iron',      atomicNumber: 26, atomicMass: 55.845,  valence: 2, electronegativity: 1.83, category: 'transition',      stateAtSTP: 's', group: 8,  period: 4, electronConfig: '[Ar] 3d6 4s2',   typicalCharge: 2,  diatomic: false },
  Cu: { symbol: 'Cu', name: 'Copper',    atomicNumber: 29, atomicMass: 63.546,  valence: 2, electronegativity: 1.90, category: 'transition',      stateAtSTP: 's', group: 11, period: 4, electronConfig: '[Ar] 3d10 4s1',  typicalCharge: 2,  diatomic: false },
  Zn: { symbol: 'Zn', name: 'Zinc',      atomicNumber: 30, atomicMass: 65.38,   valence: 2, electronegativity: 1.65, category: 'transition',      stateAtSTP: 's', group: 12, period: 4, electronConfig: '[Ar] 3d10 4s2',  typicalCharge: 2,  diatomic: false },
  Br: { symbol: 'Br', name: 'Bromine',   atomicNumber: 35, atomicMass: 79.904,  valence: 7, electronegativity: 2.96, category: 'halogen',         stateAtSTP: 'l', group: 17, period: 4, electronConfig: '[Ar] 3d10 4s2 4p5', typicalCharge: -1, diatomic: true },
  Ag: { symbol: 'Ag', name: 'Silver',    atomicNumber: 47, atomicMass: 107.87,  valence: 1, electronegativity: 1.93, category: 'transition',      stateAtSTP: 's', group: 11, period: 5, electronConfig: '[Kr] 4d10 5s1',  typicalCharge: 1,  diatomic: false },
  I:  { symbol: 'I',  name: 'Iodine',    atomicNumber: 53, atomicMass: 126.90,  valence: 7, electronegativity: 2.66, category: 'halogen',         stateAtSTP: 's', group: 17, period: 5, electronConfig: '[Kr] 4d10 5s2 5p5', typicalCharge: -1, diatomic: true },
  Au: { symbol: 'Au', name: 'Gold',      atomicNumber: 79, atomicMass: 196.97,  valence: 1, electronegativity: 2.54, category: 'transition',      stateAtSTP: 's', group: 11, period: 6, electronConfig: '[Xe] 4f14 5d10 6s1', typicalCharge: 1, diatomic: false },
  Pb: { symbol: 'Pb', name: 'Lead',      atomicNumber: 82, atomicMass: 207.2,   valence: 4, electronegativity: 2.33, category: 'post-transition', stateAtSTP: 's', group: 14, period: 6, electronConfig: '[Xe] 4f14 5d10 6s2 6p2', typicalCharge: 2, diatomic: false },
  Ba: { symbol: 'Ba', name: 'Barium',    atomicNumber: 56, atomicMass: 137.33,  valence: 2, electronegativity: 0.89, category: 'alkaline-earth',  stateAtSTP: 's', group: 2,  period: 6, electronConfig: '[Xe] 6s2',       typicalCharge: 2,  diatomic: false },
};

export function isMetalCategory(cat) {
  return ['alkali-metal', 'alkaline-earth', 'transition', 'post-transition'].includes(cat);
}

export function isNobleGas(cat) {
  return cat === 'noble-gas';
}

export const STATE_LABELS = {
  s: 'Solid (s)',
  l: 'Liquid (l)',
  g: 'Gas (g)',
  aq: 'Aqueous (aq)',
};
