/**
 * Safe HTML escaping and chemical formula typography helpers.
 */

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Formats a chemical formula string into HTML with subscripts/superscripts.
 * Supports patterns like: H2O, AgNO3, Ca(OH)2, Na+, Cl-, SO4^2-, Fe3+, CH3COOH
 */
export function formatFormula(formula) {
  if (!formula) return '';
  let s = escapeHtml(formula);

  // Explicit superscripts using ^ notation, e.g., SO4^2-, CO3^2-, Ca^2+
  s = s.replace(/\^([0-9]*[+-])/g, '<sup>$1</sup>');

  // Trailing charge on simple ion formulas like Na+, Cl-, H+
  s = s.replace(/([A-Za-z0-9\)])([+-])$/g, '$1<sup>$2</sup>');

  // Subscript digits immediately following a letter or closing parenthesis
  s = s.replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>');

  return s;
}

export function formatMass(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) return '—';
  return num.toFixed(num >= 100 ? 2 : 3);
}

export function formatDeltaEN(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) return '—';
  return num.toFixed(2);
}

export function formatNumber(num, decimals = 3) {
  if (typeof num !== 'number' || !Number.isFinite(num)) return '—';
  if (Math.abs(num) < 0.001 && num !== 0) return num.toExponential(2);
  return num.toFixed(decimals).replace(/\.?0+$/, '');
}
