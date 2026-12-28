/**
 * View 2: Compatibility, Solubility & Hazard Matrix
 */

import { HAZARDS } from '../data/hazards.js';
import { REACTIONS } from '../data/reactions.js';
import { escapeHtml, formatFormula } from '../utils/format.js';

export function renderMatrixView(container, state, callbacks) {
  const { matrixSearch, matrixFilter } = state;
  const q = (matrixSearch || '').trim().toLowerCase();

  const filtered = REACTIONS.filter((rxn) => {
    const matchesFilter =
      matrixFilter === 'all' ||
      (matrixFilter === 'reactive' && rxn.matrixCategory === 'reactive') ||
      (matrixFilter === 'non-reacting' && rxn.matrixCategory === 'non-reacting') ||
      (matrixFilter === 'hazard' && rxn.matrixCategory === 'hazard') ||
      (matrixFilter === 'precipitation' && rxn.interactionType === 'precipitation');

    if (!matchesFilter) return false;
    if (!q) return true;

    const hay = [
      rxn.title,
      rxn.interactionType,
      rxn.explanation,
      ...(rxn.pairs.flat()),
      ...(rxn.conditions || []),
      rxn.precipitate || '',
    ].join(' ').toLowerCase();

    return hay.includes(q);
  });

  const filters = [
    { id: 'all', label: 'All Pairs' },
    { id: 'reactive', label: 'Reactive' },
    { id: 'precipitation', label: 'Precipitates' },
    { id: 'non-reacting', label: 'Non-Reacting / Immiscible' },
    { id: 'hazard', label: 'Hazards' },
  ];

  container.innerHTML = `
    <section aria-label="Dangerous household and lab mixtures">
      <div class="section-heading">
        <div>
          <span class="section-kicker mono">High-Visibility Safety Block</span>
          <h2 class="section-title">Never Mix — Dangerous Household &amp; Lab Combinations</h2>
          <p class="section-lead">Hatched borders indicate severe inhalation, corrosive, or fire hazards independent of color perception. Always consult official Safety Data Sheets (SDS).</p>
        </div>
      </div>

      <div class="hazard-callout-grid">
        ${HAZARDS.map((h) => `
          <article class="hazard-card">
            <div class="hazard-card-header">
              <h3>⚠ ${escapeHtml(h.title)}</h3>
              <span class="hazard-gas-tag">${escapeHtml(h.severity)}</span>
            </div>
            <div class="mono" style="font-size:0.78rem;color:var(--ink-primary);font-weight:500;">
              ${formatFormula(h.formulaPair)} → ${escapeHtml(h.gasReleased)}
            </div>
            <p>${escapeHtml(h.summary)}</p>
            <p style="font-size:0.79rem;"><strong>Protocol:</strong> ${escapeHtml(h.emergencyNote)}</p>
            <div class="hazard-links">
              ${h.sdsLinks.map((l) => `<a class="text-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`).join('')}
              <button type="button" class="btn btn-sm" style="margin-left:auto;" data-open-pair-a="${escapeHtml(h.pair[0])}" data-open-pair-b="${escapeHtml(h.pair[1])}">
                Inspect in Builder
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="panel" aria-label="Searchable compatibility matrix">
      <div class="section-heading">
        <div>
          <span class="section-kicker mono">Compatibility &amp; Solubility Reference</span>
          <h2 class="section-title">Curated Pair Matrix (${filtered.length} of ${REACTIONS.length})</h2>
        </div>
      </div>

      <div class="filter-bar">
        <input
          id="matrix-search"
          type="search"
          class="search-input"
          placeholder="Search formula, reagent, gas, or type (e.g. AgCl, bleach, noble, oil)..."
          value="${escapeHtml(matrixSearch)}"
          aria-label="Search compatibility matrix"
        />
        <div class="filter-pills" role="group" aria-label="Filter matrix category">
          ${filters.map((f) => `
            <button
              type="button"
              class="filter-pill ${matrixFilter === f.id ? 'is-active' : ''}"
              data-matrix-filter="${f.id}"
              aria-pressed="${matrixFilter === f.id ? 'true' : 'false'}"
            >
              ${escapeHtml(f.label)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="stoich-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Pair</th>
              <th>Type</th>
              <th>Outcome / Key Condition</th>
              <th>Confidence</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="5" style="text-align:center;color:var(--ink-muted);padding:var(--space-6);">
                  No pairs match "${escapeHtml(matrixSearch)}". Try clearing the filter or searching for a formula like HCl, NaOCl, or Ar.
                </td>
              </tr>
            ` : filtered.map((rxn) => {
              const [pairA, pairB] = rxn.pairs[0];
              const isHazard = rxn.interactionType === 'hazard';
              return `
                <tr class="${isHazard ? 'is-hazard-row' : ''}">
                  <td class="mono" style="font-weight:600;white-space:nowrap;">
                    ${formatFormula(pairA)} + ${formatFormula(pairB)}
                  </td>
                  <td>
                    <span class="interaction-pill pill-${rxn.interactionType}" style="font-size:0.66rem;padding:2px 8px;">
                      ${escapeHtml(rxn.interactionType.replace('-', ' '))}
                    </span>
                  </td>
                  <td>
                    <div style="font-weight:500;color:var(--ink-primary);">${escapeHtml(rxn.title)}</div>
                    <div style="font-size:0.79rem;color:var(--ink-secondary);margin-top:2px;">
                      ${(rxn.conditions || []).slice(0, 3).map((c) => escapeHtml(c)).join(' · ')}
                    </div>
                  </td>
                  <td>
                    <span class="confidence-badge is-verified">VERIFIED</span>
                  </td>
                  <td style="text-align:right;white-space:nowrap;">
                    <button type="button" class="btn btn-sm" data-open-pair-a="${escapeHtml(pairA)}" data-open-pair-b="${escapeHtml(pairB)}">
                      Open →
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  // Wire events
  container.querySelector('#matrix-search')?.addEventListener('input', (e) => {
    callbacks.onMatrixSearch(e.target.value);
  });

  container.querySelectorAll('[data-matrix-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onMatrixFilter(btn.dataset.matrixFilter);
    });
  });

  container.querySelectorAll('[data-open-pair-a]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onOpenInBuilder(btn.dataset.openPairA, btn.dataset.openPairB);
    });
  });
}
