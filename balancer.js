/**
 * Deterministic chemical equation balancer & stoichiometry helper.
 * Uses exact BigInt rational arithmetic for Gauss–Jordan elimination
 * so coefficients are free of floating-point rounding errors.
 */

import { ELEMENTS } from '../data/elements.js';

function absBig(n) {
  return n < 0n ? -n : n;
}

function gcdBig(a, b) {
  a = absBig(a);
  b = absBig(b);
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a === 0n ? 1n : a;
}

function lcmBig(a, b) {
  return (absBig(a) / gcdBig(a, b)) * absBig(b);
}

function makeFrac(num, den = 1n) {
  if (den === 0n) throw new Error('Division by zero in rational solver');
  if (num === 0n) return { n: 0n, d: 1n };
  if (den < 0n) {
    num = -num;
    den = -den;
  }
  const g = gcdBig(num, den);
  return { n: num / g, d: den / g };
}

const fSub = (a, b) => makeFrac(a.n * b.d - b.n * a.d, a.d * b.d);
const fMul = (a, b) => makeFrac(a.n * b.n, a.d * b.d);
const fDiv = (a, b) => makeFrac(a.n * b.d, a.d * b.n);
const fIsZero = (a) => a.n === 0n;

/**
 * Parses a chemical formula into an atom-count map, e.g.:
 *   "Ca(OH)2" -> { Ca: 1, O: 2, H: 2 }
 *   "CH3COOOH" -> { C: 2, H: 4, O: 3 }
 * Returns null if syntax is unsupported.
 */
export function parseFormula(raw) {
  if (!raw || typeof raw !== 'string') return null;
  // Strip optional state annotation or charge suffix for atom counting
  const formula = raw.replace(/\((s|l|g|aq)\)/gi, '').replace(/\^[0-9]*[+-]$/, '').replace(/[+-]$/, '').trim();
  if (!formula || /[^A-Za-z0-9()]/.test(formula)) return null;

  const stack = [{}];
  let i = 0;

  while (i < formula.length) {
    const ch = formula[i];
    if (ch === '(') {
      stack.push({});
      i++;
    } else if (ch === ')') {
      if (stack.length < 2) return null;
      i++;
      let numStr = '';
      while (i < formula.length && /\d/.test(formula[i])) {
        numStr += formula[i++];
      }
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const group = stack.pop();
      const top = stack[stack.length - 1];
      for (const [el, count] of Object.entries(group)) {
        top[el] = (top[el] || 0) + count * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let sym = ch;
      i++;
      while (i < formula.length && /[a-z]/.test(formula[i])) {
        sym += formula[i++];
      }
      let numStr = '';
      while (i < formula.length && /\d/.test(formula[i])) {
        numStr += formula[i++];
      }
      const count = numStr ? parseInt(numStr, 10) : 1;
      const top = stack[stack.length - 1];
      top[sym] = (top[sym] || 0) + count;
    } else {
      return null;
    }
  }

  if (stack.length !== 1) return null;
  return stack[0];
}

/**
 * Computes molar mass (g/mol) from parsed formula using ELEMENTS.
 */
export function computeMolarMass(formula) {
  const counts = parseFormula(formula);
  if (!counts) return null;
  let total = 0;
  for (const [el, qty] of Object.entries(counts)) {
    const data = ELEMENTS[el];
    if (!data) return null;
    total += data.atomicMass * qty;
  }
  return total;
}

/**
 * Balances an equation given arrays of reactant and product formula strings.
 * Returns:
 *  {
 *    balanced: boolean,
 *    verified: boolean,
 *    coefficients: { reactants: number[], products: number[] } | null,
 *    atomBalance: Record<string, { lhs: number, rhs: number }> | null,
 *    reason?: string
 *  }
 */
export function balanceEquation(reactants, products) {
  if (!Array.isArray(reactants) || !Array.isArray(products) || reactants.length === 0 || products.length === 0) {
    return { balanced: false, verified: false, coefficients: null, atomBalance: null, reason: 'Empty species list' };
  }

  const allSpecies = [...reactants, ...products];
  const parsed = allSpecies.map(parseFormula);
  if (parsed.some((p) => !p || Object.keys(p).length === 0)) {
    return { balanced: false, verified: false, coefficients: null, atomBalance: null, reason: 'Unsupported formula syntax' };
  }

  const elementSet = new Set();
  for (const map of parsed) {
    for (const el of Object.keys(map)) elementSet.add(el);
  }
  const elements = [...elementSet];
  const numRows = elements.length;
  const numCols = allSpecies.length;

  // Build rational matrix A (reactants positive, products negative)
  const M = elements.map((el) =>
    allSpecies.map((_, colIdx) => {
      const qty = BigInt(parsed[colIdx][el] || 0);
      return makeFrac(colIdx < reactants.length ? qty : -qty, 1n);
    })
  );

  // Gauss–Jordan elimination to RREF
  let pivotRow = 0;
  const pivotCols = [];

  for (let col = 0; col < numCols && pivotRow < numRows; col++) {
    let found = -1;
    for (let r = pivotRow; r < numRows; r++) {
      if (!fIsZero(M[r][col])) {
        found = r;
        break;
      }
    }
    if (found === -1) continue;

    if (found !== pivotRow) {
      [M[pivotRow], M[found]] = [M[found], M[pivotRow]];
    }

    const pivotVal = M[pivotRow][col];
    for (let c = col; c < numCols; c++) {
      M[pivotRow][c] = fDiv(M[pivotRow][c], pivotVal);
    }

    for (let r = 0; r < numRows; r++) {
      if (r === pivotRow || fIsZero(M[r][col])) continue;
      const factor = M[r][col];
      for (let c = col; c < numCols; c++) {
        M[r][c] = fSub(M[r][c], fMul(factor, M[pivotRow][c]));
      }
    }

    pivotCols.push(col);
    pivotRow++;
  }

  // Free variables
  const pivotSet = new Set(pivotCols);
  const freeCols = [];
  for (let c = 0; c < numCols; c++) {
    if (!pivotSet.has(c)) freeCols.push(c);
  }

  if (freeCols.length !== 1) {
    return {
      balanced: false,
      verified: false,
      coefficients: null,
      atomBalance: null,
      reason: freeCols.length === 0
        ? 'No non-trivial stoichiometric solution found.'
        : 'Underdetermined system (multiple independent reactions possible); requires lab confirmation.',
    };
  }

  // Back-substitute setting the single free variable to 1
  const freeCol = freeCols[0];
  const vec = Array(numCols).fill(null).map(() => makeFrac(0n, 1n));
  vec[freeCol] = makeFrac(1n, 1n);

  for (let r = 0; r < pivotCols.length; r++) {
    const pCol = pivotCols[r];
    vec[pCol] = makeFrac(-M[r][freeCol].n, M[r][freeCol].d);
  }

  // Ensure all signs match (flip if all negative)
  if (vec.every((f) => f.n < 0n)) {
    for (let i = 0; i < vec.length; i++) {
      vec[i] = makeFrac(-vec[i].n, vec[i].d);
    }
  }

  if (vec.some((f) => f.n <= 0n)) {
    return {
      balanced: false,
      verified: false,
      coefficients: null,
      atomBalance: null,
      reason: 'Solver produced zero or negative coefficient; check reactant/product assignment.',
    };
  }

  // Convert rational vector to smallest positive integers
  const commonDen = vec.reduce((acc, f) => lcmBig(acc, f.d), 1n);
  let ints = vec.map((f) => (f.n * commonDen) / f.d);
  const commonGcd = ints.reduce((acc, v) => gcdBig(acc, v), ints[0]);
  ints = ints.map((v) => Number(v / commonGcd));

  const rCoeffs = ints.slice(0, reactants.length);
  const pCoeffs = ints.slice(reactants.length);

  // Independently verify every element's atom count on LHS and RHS
  const atomBalance = {};
  let verified = true;
  for (const el of elements) {
    let lhs = 0;
    let rhs = 0;
    reactants.forEach((_, idx) => { lhs += rCoeffs[idx] * (parsed[idx][el] || 0); });
    products.forEach((_, idx) => { rhs += pCoeffs[idx] * (parsed[reactants.length + idx][el] || 0); });
    atomBalance[el] = { lhs, rhs };
    if (lhs !== rhs) verified = false;
  }

  return {
    balanced: verified,
    verified,
    coefficients: { reactants: rCoeffs, products: pCoeffs },
    atomBalance,
  };
}
