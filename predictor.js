/**
 * Combination & interaction prediction engine.
 * Prioritizes verified curated rules, then transparent Pauling ΔEN heuristics
 * for element pairs, and gracefully reports unsupported compound pairs.
 */

import { ELEMENTS, isMetalCategory, isNobleGas } from '../data/elements.js';
import { COMPOUNDS } from '../data/compounds.js';
import { REACTIONS } from '../data/reactions.js';
import { HAZARDS } from '../data/hazards.js';
import { balanceEquation } from './balancer.js';

export function getSpecies(id) {
  if (ELEMENTS[id]) {
    const el = ELEMENTS[id];
    return {
      id: el.symbol,
      kind: 'element',
      formula: el.symbol,
      name: el.name,
      atomicNumber: el.atomicNumber,
      atomicMass: el.atomicMass,
      molarMass: el.atomicMass,
      valence: el.valence,
      electronegativity: el.electronegativity,
      category: el.category,
      stateAtSTP: el.stateAtSTP,
      electronConfig: el.electronConfig,
      typicalCharge: el.typicalCharge,
      diatomic: el.diatomic,
      solubility: el.category === 'alkali-metal' ? 'reacts-vigorously' : 'elemental',
      polarity: 'elemental',
      hazardTags: el.category === 'alkali-metal' ? ['water-reactive', 'flammable'] : el.category === 'halogen' ? ['oxidizer', 'toxic'] : [],
    };
  }
  if (COMPOUNDS[id]) {
    return {
      ...COMPOUNDS[id],
      kind: 'compound',
    };
  }
  return null;
}

export function getAllSelectableSpecies() {
  const compoundList = Object.values(COMPOUNDS).map((c) => ({
    id: c.id,
    label: `${c.formula} — ${c.name}`,
    formula: c.formula,
    name: c.name,
    group: 'Compounds & Reagents',
  }));

  const elementList = Object.values(ELEMENTS).map((e) => ({
    id: e.symbol,
    label: `${e.symbol} (${e.atomicNumber}) — ${e.name}`,
    formula: e.symbol,
    name: e.name,
    group: 'Elements',
  }));

  return { compounds: compoundList, elements: elementList };
}

function pairMatches(targetA, targetB, candidateA, candidateB) {
  return (
    (targetA === candidateA && targetB === candidateB) ||
    (targetA === candidateB && targetB === candidateA)
  );
}

function findReactionRule(idA, idB) {
  for (const rxn of REACTIONS) {
    for (const [pA, pB] of rxn.pairs) {
      if (pairMatches(idA, idB, pA, pB)) {
        return rxn;
      }
    }
  }
  return null;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

export function predictCombination(idA, idB) {
  const specA = getSpecies(idA);
  const specB = getSpecies(idB);

  if (!specA || !specB) {
    return {
      supported: false,
      confidence: 'unverified',
      interactionType: 'inert',
      title: 'Select two valid reactants',
      explanation: 'Pick two elements or compounds from the selectors above to analyze their bonding and reactivity.',
      conditions: [],
      deltaEN: null,
      balance: null,
      hazard: null,
    };
  }

  // 1. Check verified curated reaction rules first
  const rule = findReactionRule(idA, idB);
  if (rule) {
    const balance = rule.reactantFormulas && rule.productFormulas
      ? balanceEquation(rule.reactantFormulas, rule.productFormulas)
      : null;

    const hazard = rule.hazardId
      ? HAZARDS.find((h) => h.id === rule.hazardId) || null
      : null;

    return {
      supported: true,
      specA,
      specB,
      rule,
      interactionType: rule.interactionType,
      title: rule.title,
      confidence: rule.confidence,
      deltaEN: rule.deltaEN,
      reactantFormulas: rule.reactantFormulas,
      productFormulas: rule.productFormulas,
      displayEquation: rule.displayEquation || null,
      states: rule.states || {},
      netIonic: rule.netIonic,
      conditions: rule.conditions || [],
      energyProfile: rule.energyProfile,
      bondDiagram: rule.bondDiagram,
      precipitate: rule.precipitate,
      explanation: rule.explanation,
      balance,
      hazard,
    };
  }

  // 2. Identical substance selected
  if (idA === idB) {
    const isNoble = specA.kind === 'element' && isNobleGas(specA.category);
    const isMetal = specA.kind === 'element' && isMetalCategory(specA.category);
    return {
      supported: true,
      specA,
      specB,
      interactionType: isMetal ? 'metallic' : isNoble ? 'inert' : 'covalent',
      title: isMetal
        ? `Pure Metallic Bonding (${specA.name})`
        : isNoble
          ? `Monatomic Inert Gas (${specA.name})`
          : `Homogeneous Sample (${specA.name})`,
      confidence: 'estimate',
      deltaEN: specA.electronegativity !== null ? 0 : null,
      displayEquation: `${specA.formula} + ${specB.formula} → No net chemical change`,
      conditions: ['STP', 'Same Substance'],
      energyProfile: { type: 'inert', ea: 0, dh: 0, note: 'Mixing identical species causes no chemical reaction.' },
      bondDiagram: isMetal ? 'metallic' : isNoble ? 'inert' : 'covalent',
      explanation: isMetal
        ? `In pure solid ${specA.name}, valence electrons are delocalized across a lattice of positive metal cations ("electron sea").`
        : isNoble
          ? `${specA.name} exists as isolated monatomic atoms with a full valence shell.`
          : `Adding ${specA.name} to itself produces no chemical reaction; only intermolecular forces act between identical molecules.`,
      balance: null,
      hazard: null,
    };
  }

  // 3. Noble gas paired with another species
  if (
    (specA.kind === 'element' && isNobleGas(specA.category)) ||
    (specB.kind === 'element' && isNobleGas(specB.category))
  ) {
    const noble = specA.kind === 'element' && isNobleGas(specA.category) ? specA : specB;
    return {
      supported: true,
      specA,
      specB,
      interactionType: 'inert',
      title: 'No Reaction at STP (Noble Gas)',
      confidence: 'verified',
      deltaEN: null,
      displayEquation: `${specA.formula} + ${specB.formula} → No reaction at STP`,
      conditions: ['STP', 'Filled Valence Shell'],
      energyProfile: { type: 'inert', ea: 1.0, dh: 0, note: 'Filled valence shell strongly resists electron transfer or sharing.' },
      bondDiagram: 'inert',
      explanation: `${noble.name} (${noble.electronConfig}) has a closed, stable valence shell and does not form stable bonds under standard conditions.`,
      balance: null,
      hazard: null,
    };
  }

  // 4. General Element + Element heuristic using Pauling ΔEN
  if (specA.kind === 'element' && specB.kind === 'element') {
    const metalA = isMetalCategory(specA.category);
    const metalB = isMetalCategory(specB.category);

    // Metal + Metal -> Metallic / Alloy estimate
    if (metalA && metalB) {
      const dEN = Math.abs(specA.electronegativity - specB.electronegativity);
      return {
        supported: true,
        specA,
        specB,
        interactionType: 'metallic',
        title: 'Metallic Bonding / Potential Alloy',
        confidence: 'estimate',
        deltaEN: dEN,
        displayEquation: `${specA.formula}(s) + ${specB.formula}(s) ⟶[melt/anneal] ${specA.formula}–${specB.formula} alloy`,
        conditions: ['Heat (melting)', 'Physical/Intermetallic Mixture'],
        energyProfile: { type: 'inert', ea: 0.45, dh: -0.1, note: 'Exact phase diagram depends on temperature and composition ratio.' },
        bondDiagram: 'metallic',
        explanation: `Both ${specA.name} and ${specB.name} are metals. When melted and cooled together, they typically share delocalized valence electrons in a metallic lattice or alloy. Exact stoichiometry requires a binary phase diagram.`,
        balance: null,
        hazard: null,
      };
    }

    // Metal + Nonmetal or Nonmetal + Nonmetal via ΔEN
    const dEN = Math.abs(specA.electronegativity - specB.electronegativity);
    let interactionType = 'covalent';
    let bondLabel = 'Nonpolar Covalent Bond (Estimated)';
    let bondDiagram = 'covalent';

    if (dEN >= 1.7 || (metalA !== metalB && dEN >= 1.2)) {
      interactionType = 'ionic';
      bondLabel = 'Ionic Bond — Electron Transfer (Estimated)';
      bondDiagram = 'ionic';
    } else if (dEN >= 0.4) {
      interactionType = 'covalent';
      bondLabel = 'Polar Covalent Bond (Estimated)';
      bondDiagram = 'covalent';
    }

    // Build simple empirical ratio for ionic estimate
    let displayEq = `${specA.formula} + ${specB.formula} → Binary compound (requires lab confirmation)`;
    if (interactionType === 'ionic' && metalA !== metalB) {
      const cation = metalA ? specA : specB;
      const anion = metalA ? specB : specA;
      const qCat = Math.abs(cation.typicalCharge || 1);
      const qAn = Math.abs(anion.typicalCharge || 1);
      const g = gcd(qCat, qAn);
      const cSub = qAn / g;
      const aSub = qCat / g;
      const empFormula = `${cation.symbol}${cSub > 1 ? cSub : ''}${anion.symbol}${aSub > 1 ? aSub : ''}`;
      displayEq = `${cation.symbol} + ${anion.symbol} → ${empFormula} (empirical ionic estimate)`;
    }

    return {
      supported: true,
      specA,
      specB,
      interactionType,
      title: bondLabel,
      confidence: 'estimate',
      deltaEN: dEN,
      displayEquation: displayEq,
      conditions: ['Estimated via ΔEN', 'Unverified Conditions'],
      energyProfile: {
        type: 'exothermic',
        ea: 0.45,
        dh: interactionType === 'ionic' ? -0.58 : -0.32,
        note: 'Qualitative trend only—actual activation energy and phase require experimental data.',
      },
      bondDiagram,
      explanation: `Pauling ΔEN = |${specA.electronegativity.toFixed(2)} − ${specB.electronegativity.toFixed(2)}| = ${dEN.toFixed(2)}. ${
        interactionType === 'ionic'
          ? `This difference favors electron transfer from the less electronegative element to the more electronegative one.`
          : dEN >= 0.4
            ? `This intermediate difference favors unequal electron sharing (polar covalent bond with partial charges δ+ / δ−).`
            : `This small difference favors nearly equal electron sharing (nonpolar covalent bond).`
      } This pair is not yet in BondLab's verified reaction table, so exact conditions and stoichiometry require lab confirmation.`,
      balance: null,
      hazard: null,
    };
  }

  // 5. Graceful unsupported state for complex compound pairs (never hallucinate!)
  return {
    supported: false,
    specA,
    specB,
    interactionType: 'inert',
    title: 'Unverified / Unsupported Pair',
    confidence: 'unverified',
    deltaEN: null,
    displayEquation: null,
    conditions: ['Requires Lab Confirmation', 'Consult SDS & Literature'],
    energyProfile: null,
    bondDiagram: 'unknown',
    explanation: `BondLab does not have a verified reaction rule for ${specA.name} (${specA.formula}) + ${specB.name} (${specB.formula}). Because polyatomic reactivity depends strongly on concentration, pH, solvent, temperature, and oxidation state, guessing a product from electronegativity alone would be scientifically misleading.`,
    balance: null,
    hazard: null,
  };
}
