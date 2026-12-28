/**
 * Curated species registry (compounds, diatomic gases, household reagents, and solvents).
 * Used alongside ELEMENTS so users can pick either an element or a common compound.
 */

export const COMPOUNDS = {
  // Common diatomic gases (mapped cleanly for builder)
  H2:       { id: 'H2',       formula: 'H2',       name: 'Hydrogen gas',         type: 'nonmetal-gas',   stateAtSTP: 'g',  solubility: 'slightly-soluble', polarity: 'nonpolar', molarMass: 2.016,   hazardTags: ['flammable'], notes: 'Diatomic fuel gas; forms explosive mixtures with oxygen when ignited.' },
  O2:       { id: 'O2',       formula: 'O2',       name: 'Oxygen gas',           type: 'nonmetal-gas',   stateAtSTP: 'g',  solubility: 'slightly-soluble', polarity: 'nonpolar', molarMass: 31.998,  hazardTags: ['oxidizer'], notes: 'Supports combustion and acts as a strong oxidizer.' },
  N2:       { id: 'N2',       formula: 'N2',       name: 'Nitrogen gas',         type: 'nonmetal-gas',   stateAtSTP: 'g',  solubility: 'slightly-soluble', polarity: 'nonpolar', molarMass: 28.014,  hazardTags: [], notes: 'Very strong N≡N triple bond; mostly inert at STP without catalyst.' },
  Cl2:      { id: 'Cl2',      formula: 'Cl2',      name: 'Chlorine gas',         type: 'halogen-gas',    stateAtSTP: 'g',  solubility: 'soluble',          polarity: 'nonpolar', molarMass: 70.90,   hazardTags: ['toxic', 'oxidizer', 'corrosive'], notes: 'Toxic, pale green-yellow oxidizing gas.' },

  // Water & Solvents
  H2O:      { id: 'H2O',      formula: 'H2O',      name: 'Water',                type: 'polar-solvent',  stateAtSTP: 'l',  solubility: 'solvent',          polarity: 'polar',    molarMass: 18.015,  hazardTags: [], notes: 'Universal polar protic solvent with strong hydrogen bonding.' },
  Oil:      { id: 'Oil',      formula: 'C18H36O2*',name: 'Nonpolar oil (alkane/lipid)', type: 'nonpolar-liquid', stateAtSTP: 'l', solubility: 'insoluble', polarity: 'nonpolar', molarMass: null, hazardTags: ['flammable'], notes: 'Representative hydrophobic hydrocarbon/lipid phase (immiscible with water).' },

  // Fuels & Organics
  CH4:      { id: 'CH4',      formula: 'CH4',      name: 'Methane',              type: 'hydrocarbon',    stateAtSTP: 'g',  solubility: 'insoluble',        polarity: 'nonpolar', molarMass: 16.043,  hazardTags: ['flammable'], notes: 'Simplest alkane; tetrahedral geometry, clean-burning fuel.' },
  CO2:      { id: 'CO2',      formula: 'CO2',      name: 'Carbon dioxide',       type: 'acidic-oxide',   stateAtSTP: 'g',  solubility: 'soluble',          polarity: 'nonpolar', molarMass: 44.009,  hazardTags: ['asphyxiant'], notes: 'Linear molecule; dissolves slightly in water to form weak carbonic acid.' },

  // Acids
  HCl:      { id: 'HCl',      formula: 'HCl',      name: 'Hydrochloric acid',    type: 'strong-acid',    stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'polar',    molarMass: 36.458,  hazardTags: ['corrosive'], notes: 'Strong monoprotic mineral acid; completely ionizes in water.' },
  H2SO4:    { id: 'H2SO4',    formula: 'H2SO4',    name: 'Sulfuric acid',        type: 'strong-acid',    stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'polar',    molarMass: 98.079,  hazardTags: ['corrosive', 'dehydrating'], notes: 'Strong diprotic acid; strongly exothermic when diluted.' },
  CH3COOH:  { id: 'CH3COOH',  formula: 'CH3COOH',  name: 'Acetic acid (vinegar)',type: 'weak-acid',      stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'polar',    molarMass: 60.052,  hazardTags: ['irritant'], notes: 'Weak organic acid (~5% in household vinegar).' },

  // Bases
  NaOH:     { id: 'NaOH',     formula: 'NaOH',     name: 'Sodium hydroxide',     type: 'strong-base',    stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'ionic',    molarMass: 39.997,  hazardTags: ['corrosive'], notes: 'Strong alkali base (caustic soda / lye); dissociates completely.' },
  NH3:      { id: 'NH3',      formula: 'NH3',      name: 'Ammonia (aqueous)',    type: 'weak-base',      stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'polar',    molarMass: 17.031,  hazardTags: ['toxic', 'irritant'], notes: 'Pungent weak base used in cleaners; NEVER mix with bleach.' },

  // Salts & Ionic Reagents
  NaCl:     { id: 'NaCl',     formula: 'NaCl',     name: 'Sodium chloride',      type: 'salt',           stateAtSTP: 's',  solubility: 'soluble',          polarity: 'ionic',    molarMass: 58.44,   hazardTags: [], notes: 'Soluble alkali halide salt; classic ionic crystal lattice.' },
  AgNO3:    { id: 'AgNO3',    formula: 'AgNO3',    name: 'Silver nitrate',       type: 'salt',           stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'ionic',    molarMass: 169.87,  hazardTags: ['oxidizer', 'corrosive'], notes: 'Soluble nitrate salt used to precipitate halides (AgCl, AgBr, AgI).' },
  CuSO4:    { id: 'CuSO4',    formula: 'CuSO4',    name: 'Copper(II) sulfate',   type: 'salt',           stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'ionic',    molarMass: 159.61,  hazardTags: ['irritant', 'environmental'], notes: 'Blue aqueous salt; reacts with more active metals like Fe or Zn.' },
  BaCl2:    { id: 'BaCl2',    formula: 'BaCl2',    name: 'Barium chloride',      type: 'salt',           stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'ionic',    molarMass: 208.23,  hazardTags: ['toxic'], notes: 'Soluble barium salt; precipitates white BaSO4 with sulfate ions.' },
  Na2SO4:   { id: 'Na2SO4',   formula: 'Na2SO4',   name: 'Sodium sulfate',       type: 'salt',           stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'ionic',    molarMass: 142.04,  hazardTags: [], notes: 'Neutral soluble sulfate salt.' },
  CaCO3:    { id: 'CaCO3',    formula: 'CaCO3',    name: 'Calcium carbonate',    type: 'insoluble-salt', stateAtSTP: 's',  solubility: 'insoluble',        polarity: 'ionic',    molarMass: 100.09,  hazardTags: [], notes: 'Limestone/chalk; insoluble in water, effervesces with acids.' },
  NaHCO3:   { id: 'NaHCO3',   formula: 'NaHCO3',   name: 'Sodium bicarbonate',   type: 'amphoteric-salt',stateAtSTP: 's',  solubility: 'soluble',          polarity: 'ionic',    molarMass: 84.007,  hazardTags: [], notes: 'Baking soda; weak base that releases CO2 with acids.' },

  // Household Oxidizers
  NaOCl:    { id: 'NaOCl',    formula: 'NaOCl',    name: 'Sodium hypochlorite (bleach)', type: 'oxidizer', stateAtSTP: 'aq', solubility: 'soluble', polarity: 'ionic', molarMass: 74.44, hazardTags: ['corrosive', 'oxidizer', 'hazard-mix'], notes: 'Active ingredient in household bleach. NEVER mix with ammonia or acids.' },
  H2O2:     { id: 'H2O2',     formula: 'H2O2',     name: 'Hydrogen peroxide',    type: 'oxidizer',       stateAtSTP: 'aq', solubility: 'soluble',          polarity: 'polar',    molarMass: 34.015,  hazardTags: ['oxidizer', 'corrosive'], notes: 'Mild oxidizer at 3%; forms corrosive peracetic acid with vinegar.' },
};

export const SOLUBILITY_LABELS = {
  soluble: 'Soluble (aq)',
  insoluble: 'Insoluble (ppt)',
  'slightly-soluble': 'Slightly soluble',
  solvent: 'Polar solvent',
};
