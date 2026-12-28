/**
 * View 1: Combination & Bond Builder
 */

import { CURATED_PRESETS } from '../data/reactions.js';
import { STATE_LABELS } from '../data/elements.js';
import { SOLUBILITY_LABELS } from '../data/compounds.js';
import { getAllSelectableSpecies, predictCombination } from '../engine/predictor.js';
import { computeMolarMass } from '../engine/balancer.js';
import { renderBondDiagram, renderEnergyCurve } from './bondVisualizer.js';
import { escapeHtml, formatDeltaEN, formatFormula, formatMass, formatNumber } from '../utils/format.js';

function renderSelectOptions(selectedId) {
  const { compounds, elements } = getAllSelectableSpecies();
  const groupHtml = (title, items) => `
    <optgroup label="${escapeHtml(title)}">
      ${items.map((item) => `
        <option value="${escapeHtml(item.id)}" ${item.id === selectedId ? 'selected' : ''}>
          ${escapeHtml(item.label)}
        </option>
      `).join('')}
    </optgroup>
  `;
  return groupHtml('Compounds, Acids, Bases & Solvents', compounds) + groupHtml('Elements (Periodic Reference)', elements);
}

function renderSpecimenCard(label, spec, side, selectedId) {
  const isEl = spec?.kind === 'element';
  const etched = isEl ? `Z = ${spec.atomicNumber} · ${spec.electronConfig}` : `Molar Mass: ${formatMass(spec?.molarMass)} g/mol`;

  return `
    <div class="reactant-card">
      <div class="reactant-top">
        <label class="etched-label" for="select-${side}">${escapeHtml(label)}</label>
        ${spec ? `<button type="button" class="btn btn-sm" data-inspect="${escapeHtml(spec.id)}">Inspect</button>` : ''}
      </div>
      <select id="select-${side}" class="reactant-select" data-side="${side}" aria-label="${escapeHtml(label)}">
        ${renderSelectOptions(selectedId)}
      </select>
      ${spec ? `
        <div class="specimen-readout">
          <div>
            <span class="etched-label">${escapeHtml(etched)}</span>
            <div class="specimen-symbol">${formatFormula(spec.formula)}</div>
            <div style="font-size:0.84rem;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(spec.name)}</div>
            <div class="specimen-meta">
              <span class="meta-pill">${escapeHtml(STATE_LABELS[spec.stateAtSTP] || spec.stateAtSTP)}</span>
              ${isEl ? `<span class="meta-pill">Valence: ${spec.valence} e⁻</span>` : ''}
              ${isEl ? `<span class="meta-pill">χ = ${spec.electronegativity !== null ? spec.electronegativity.toFixed(2) : '—'}</span>` : ''}
              ${!isEl && spec.solubility ? `<span class="meta-pill">${escapeHtml(SOLUBILITY_LABELS[spec.solubility] || spec.solubility)}</span>` : ''}
              ${!isEl && spec.polarity ? `<span class="meta-pill">${escapeHtml(spec.polarity)}</span>` : ''}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function formatBalancedEquationHtml(prediction) {
  if (prediction.balance?.balanced && prediction.reactantFormulas && prediction.productFormulas) {
    const { coefficients } = prediction.balance;
    const states = prediction.states || {};
    const sideHtml = (formulas, coeffs) =>
      formulas.map((f, i) => {
        const c = coeffs[i];
        const st = states[f] ? `<span style="color:var(--ink-muted);font-size:0.82em;">(${escapeHtml(states[f])})</span>` : '';
        return `${c > 1 ? `<span class="coeff">${c}</span>` : ''}${formatFormula(f)}${st}`;
      }).join(' <span style="color:var(--ink-muted);">+</span> ');

    return `${sideHtml(prediction.reactantFormulas, coefficients.reactants)} <span style="color:var(--accent-bond);margin:0 6px;">→</span> ${sideHtml(prediction.productFormulas, coefficients.products)}`;
  }

  if (prediction.displayEquation) {
    return escapeHtml(prediction.displayEquation)
      .replaceAll('→', '<span style="color:var(--accent-bond);margin:0 6px;">→</span>')
      .replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>');
  }

  return `<span style="color:var(--ink-muted);">No balanced equation available for unverified pair</span>`;
}

function renderDeltaENMeter(dEN) {
  if (typeof dEN !== 'number') {
    return `
      <div class="meter-card">
        <div class="meter-header">
          <span class="etched-label">Pauling Electronegativity ΔEN</span>
          <span class="meter-value" style="color:var(--ink-muted);font-size:1rem;">N/A</span>
        </div>
        <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">
          ΔEN applies cleanly to binary element–element bonds. Polyatomic acid–base, precipitation, and redox reactions depend on ion stability, pH, solubility (K<sub>sp</sub>), and reduction potentials instead.
        </p>
      </div>
    `;
  }

  const pct = Math.min(100, Math.max(0, (dEN / 3.3) * 100));
  const regime = dEN >= 1.7 ? 'Ionic dominant' : dEN >= 0.4 ? 'Polar covalent' : 'Nonpolar covalent';

  return `
    <div class="meter-card">
      <div class="meter-header">
        <div>
          <span class="etched-label">Pauling ΔEN Meter</span>
          <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(regime)}</div>
        </div>
        <div class="meter-value">${formatDeltaEN(dEN)}</div>
      </div>
      <div class="den-track" role="meter" aria-valuemin="0" aria-valuemax="3.3" aria-valuenow="${dEN.toFixed(2)}" aria-label="Electronegativity difference ${dEN.toFixed(2)}">
        <div class="den-zones">
          <div class="den-zone-np" title="Nonpolar covalent (0–0.4)"></div>
          <div class="den-zone-pc" title="Polar covalent (0.4–1.7)"></div>
          <div class="den-zone-io" title="Ionic dominant (>1.7)"></div>
        </div>
        <div class="den-marker" style="left:${pct.toFixed(1)}%;"></div>
      </div>
      <div class="den-scale">
        <span>0.0 Nonpolar</span>
        <span>0.4</span>
        <span>1.7 Ionic</span>
        <span>3.3+</span>
      </div>
    </div>
  `;
}

function renderStoichiometryTable(prediction, amount, mode) {
  if (!prediction.balance?.balanced || !prediction.reactantFormulas || !prediction.productFormulas) {
    return '';
  }

  const { coefficients } = prediction.balance;
  const all = [
    ...prediction.reactantFormulas.map((f, i) => ({ formula: f, coeff: coefficients.reactants[i], role: 'Reactant' })),
    ...prediction.productFormulas.map((f, i) => ({ formula: f, coeff: coefficients.products[i], role: 'Product' })),
  ];

  const refSpecies = all[0];
  const refMass = computeMolarMass(refSpecies.formula);
  const safeAmount = Math.max(0, Number(amount) || 0);
  const refMoles = mode === 'grams' && refMass ? safeAmount / refMass : safeAmount;
  const extent = refMoles / refSpecies.coeff;

  return `
    <div class="stoich-box">
      <span class="etched-label">Stoichiometry Helper · Exact Rational Ratios</span>
      <div class="stoich-controls">
        <label style="font-size:0.83rem;color:var(--ink-secondary);" for="stoich-amount">
          Basis (${formatFormula(refSpecies.formula)}):
        </label>
        <input id="stoich-amount" class="input-compact" type="number" min="0" step="0.1" value="${escapeHtml(amount)}" />
        <select id="stoich-mode" class="reactant-select" style="width:auto;padding:6px 10px;font-size:0.82rem;">
          <option value="moles" ${mode === 'moles' ? 'selected' : ''}>moles (mol)</option>
          <option value="grams" ${mode === 'grams' ? 'selected' : ''}>grams (g)</option>
        </select>
        <span class="meta-pill">Atoms conserved ✓</span>
      </div>
      <div class="stoich-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Species</th>
              <th>Coeff</th>
              <th>Molar Mass (g/mol)</th>
              <th>Amount (mol)</th>
              <th>Mass (g)</th>
            </tr>
          </thead>
          <tbody>
            ${all.map((s) => {
              const mm = computeMolarMass(s.formula);
              const mol = extent * s.coeff;
              const grams = mm !== null ? mol * mm : null;
              return `
                <tr>
                  <td style="color:var(--ink-muted);font-size:0.78rem;">${escapeHtml(s.role)}</td>
                  <td class="mono" style="font-weight:500;">${formatFormula(s.formula)}</td>
                  <td class="mono">${s.coeff}</td>
                  <td class="mono">${formatMass(mm)}</td>
                  <td class="mono">${formatNumber(mol, 3)}</td>
                  <td class="mono">${grams !== null ? formatNumber(grams, 2) : '—'}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderBuilderView(container, state, callbacks) {
  const { reactantA, reactantB, visualTab, stoichAmount, stoichMode } = state;
  const prediction = predictCombination(reactantA, reactantB);

  const pillClass = `pill-${prediction.interactionType}`;
  const confClass = prediction.confidence === 'verified'
    ? 'is-verified'
    : prediction.confidence === 'estimate'
      ? 'is-estimate'
      : 'is-unverified';
  const confLabel = prediction.confidence === 'verified'
    ? 'VERIFIED RULE'
    : prediction.confidence === 'estimate'
      ? 'ΔEN ESTIMATE'
      : 'UNVERIFIED · LAB CONFIRM';

  container.innerHTML = `
    <section class="panel panel-compact" aria-label="Curated reaction presets">
      <div class="section-heading" style="margin-bottom:var(--space-2);">
        <span class="section-kicker mono">Curated Presets</span>
        <span class="etched-label">Tap to load textbook &amp; safety pairs</span>
      </div>
      <div class="preset-strip">
        ${CURATED_PRESETS.map((p) => {
          const active = (reactantA === p.a && reactantB === p.b) || (reactantA === p.b && reactantB === p.a);
          return `
            <button
              type="button"
              class="preset-chip ${active ? 'is-active' : ''} ${p.isHazard ? 'is-hazard' : ''}"
              data-preset-a="${escapeHtml(p.a)}"
              data-preset-b="${escapeHtml(p.b)}"
              aria-pressed="${active ? 'true' : 'false'}"
            >
              ${p.isHazard ? '⚠ ' : ''}${escapeHtml(p.label)}
            </button>
          `;
        }).join('')}
      </div>
    </section>

    <section aria-label="Reactant selectors">
      <div class="builder-grid">
        ${renderSpecimenCard('Reactant A', prediction.specA, 'a', reactantA)}
        <div class="plus-connector">
          <div class="plus-badge" aria-hidden="true">+</div>
          <button type="button" class="icon-btn" id="swap-reactants" title="Swap Reactant A and B" aria-label="Swap Reactant A and B">⇄</button>
        </div>
        ${renderSpecimenCard('Reactant B', prediction.specB, 'b', reactantB)}
      </div>
    </section>

    <section class="result-panel ${prediction.interactionType === 'hazard' ? 'is-hazard' : ''}" aria-live="polite">
      <div class="result-banner">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="interaction-pill ${pillClass}">${escapeHtml(prediction.interactionType.replace('-', ' '))}</span>
            <span class="confidence-badge ${confClass}">${confLabel}</span>
          </div>
          <h2 class="section-title" style="font-size:1.18rem;">${escapeHtml(prediction.title)}</h2>
        </div>
        ${prediction.balance?.verified ? `
          <span class="meta-pill" style="color:var(--accent-ok);border-color:var(--accent-ok);background:var(--accent-ok-soft);">
            Balanced · Exact Rational Verified
          </span>
        ` : ''}
      </div>

      <div class="result-body">
        ${prediction.hazard ? `
          <div class="hazard-card" style="background-color:var(--accent-hazard-soft);">
            <div class="hazard-card-header">
              <h3>⚠ Safety Callout: ${escapeHtml(prediction.hazard.title)}</h3>
              <span class="hazard-gas-tag">${escapeHtml(prediction.hazard.gasReleased)}</span>
            </div>
            <p>${escapeHtml(prediction.hazard.summary)}</p>
            <p><strong>Action:</strong> ${escapeHtml(prediction.hazard.emergencyNote)}</p>
            <div class="hazard-links">
              ${prediction.hazard.sdsLinks.map((l) => `<a class="text-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`).join('')}
            </div>
          </div>
        ` : ''}

        ${prediction.supported ? `
          <div class="equation-block">
            <span class="etched-label">Balanced Equation</span>
            <div class="equation-main">${formatBalancedEquationHtml(prediction)}</div>
            ${prediction.netIonic ? `
              <div class="equation-sub">
                <span class="etched-label" style="display:inline;margin-right:8px;">Net Ionic</span>
                <span class="mono">${formatFormula(prediction.netIonic.replaceAll('→', ' → '))}</span>
              </div>
            ` : ''}
            <div class="condition-badges">
              ${prediction.conditions.map((c) => `
                <span class="cond-badge ${/precipitate/i.test(c) ? 'is-ppt' : ''}">${escapeHtml(c)}</span>
              `).join('')}
            </div>
          </div>
        ` : `
          <div class="empty-state-box">
            <h3>Why this pair isn't predicted automatically</h3>
            <p>${escapeHtml(prediction.explanation)}</p>
            <p style="font-size:0.82rem;color:var(--ink-muted);">Try selecting a curated preset above or pairing two elements to inspect Pauling ΔEN bonding trends.</p>
          </div>
        `}

        <div class="analysis-split">
          <div class="visual-card">
            <div class="visual-toolbar">
              <span class="etched-label">${visualTab === 'bond' ? 'Bonding Schematic' : 'Energy / Ea Profile'}</span>
              <div class="segmented" role="tablist" aria-label="Visualization mode">
                <button type="button" role="tab" aria-selected="${visualTab === 'bond'}" class="${visualTab === 'bond' ? 'is-active' : ''}" data-visual-tab="bond">Bond Diagram</button>
                <button type="button" role="tab" aria-selected="${visualTab === 'energy'}" class="${visualTab === 'energy' ? 'is-active' : ''}" data-visual-tab="energy">Energy Curve</button>
              </div>
            </div>
            <div class="visual-canvas">
              ${visualTab === 'bond' ? renderBondDiagram(prediction) : renderEnergyCurve(prediction.energyProfile)}
            </div>
            ${visualTab === 'energy' && prediction.energyProfile?.note ? `
              <div style="padding:8px 13px;border-top:1px solid var(--border-rule);font-size:0.78rem;color:var(--ink-secondary);background:var(--bg-surface-alt);">
                ${escapeHtml(prediction.energyProfile.note)}
              </div>
            ` : ''}
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-4);">
            ${renderDeltaENMeter(prediction.deltaEN)}
            ${prediction.supported ? `
              <div class="panel panel-compact" style="background:var(--bg-surface-alt);">
                <span class="etched-label">Mechanistic Summary</span>
                <p style="margin:6px 0 0;font-size:0.88rem;color:var(--ink-secondary);">${escapeHtml(prediction.explanation)}</p>
              </div>
            ` : ''}
          </div>
        </div>

        ${renderStoichiometryTable(prediction, stoichAmount, stoichMode)}
      </div>
    </section>
  `;

  // Wire events
  container.querySelectorAll('[data-preset-a]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onSelectPair(btn.dataset.presetA, btn.dataset.presetB);
    });
  });

  container.querySelector('#select-a')?.addEventListener('change', (e) => {
    callbacks.onSelectPair(e.target.value, reactantB);
  });

  container.querySelector('#select-b')?.addEventListener('change', (e) => {
    callbacks.onSelectPair(reactantA, e.target.value);
  });

  container.querySelector('#swap-reactants')?.addEventListener('click', () => {
    callbacks.onSelectPair(reactantB, reactantA);
  });

  container.querySelectorAll('[data-visual-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onVisualTab(btn.dataset.visualTab);
    });
  });

  container.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onInspectSpecies(btn.dataset.inspect);
    });
  });

  const amountInput = container.querySelector('#stoich-amount');
  const modeSelect = container.querySelector('#stoich-mode');
  amountInput?.addEventListener('change', (e) => {
    callbacks.onStoichChange(e.target.value, stoichMode);
  });
  modeSelect?.addEventListener('change', (e) => {
    callbacks.onStoichChange(stoichAmount, e.target.value);
  });
}
