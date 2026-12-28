/**
 * BondLab Root Controller
 * Pure ES modules — zero backend and zero build step required.
 */

import { STATE_LABELS } from './data/elements.js';
import { SOLUBILITY_LABELS } from './data/compounds.js';
import { DRILLS } from './data/drills.js';
import { getSpecies } from './engine/predictor.js';
import { renderBuilderView } from './components/combBuilder.js';
import { renderMatrixView } from './components/matrixView.js';
import { renderDrillView } from './components/drillView.js';
import { escapeHtml, formatFormula, formatMass } from './utils/format.js';
import { getDrillStats, readStorage, saveDrillStats, writeStorage } from './utils/storage.js';

const preferredDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
const initialTheme = readStorage('theme', preferredDark ? 'dark' : 'light');

const state = {
  view: 'builder',
  theme: initialTheme,
  reactantA: 'Na',
  reactantB: 'Cl',
  visualTab: 'bond',
  stoichAmount: '1',
  stoichMode: 'moles',
  matrixSearch: '',
  matrixFilter: 'all',
  drillIndex: 0,
  drillSelectedOption: null,
  drillTimed: false,
  drillTimeLeft: 25,
  drillStats: getDrillStats(),
};

let timerHandle = null;

function stopTimer() {
  if (timerHandle !== null) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function startTimer() {
  stopTimer();
  if (!state.drillTimed || state.view !== 'drill' || state.drillSelectedOption !== null) return;
  timerHandle = setInterval(() => {
    state.drillTimeLeft = Math.max(0, state.drillTimeLeft - 1);
    if (state.drillTimeLeft === 0) {
      handleAnswerDrill('__timeout__');
      return;
    }
    const bar = document.querySelector('.timer-fill');
    const pill = document.querySelector('#toggle-drill-timer');
    if (bar) {
      bar.style.width = `${(state.drillTimeLeft / 25) * 100}%`;
      bar.classList.toggle('is-low', state.drillTimeLeft <= 6);
    }
    if (pill) pill.textContent = `Timed: ${state.drillTimeLeft}s`;
  }, 1000);
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  const label = document.getElementById('theme-label');
  if (label) label.textContent = state.theme === 'dark' ? 'Darkroom' : 'Paper';
  writeStorage('theme', state.theme);
}

function updateNavUI() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const active = btn.dataset.view === state.view;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  const streakBadge = document.getElementById('nav-streak-badge');
  if (streakBadge) {
    const s = state.drillStats.streak;
    streakBadge.hidden = s < 1;
    streakBadge.textContent = `${s} streak`;
  }
}

function openSpeciesDrawer(id) {
  const spec = getSpecies(id);
  const drawer = document.getElementById('info-drawer');
  const title = document.getElementById('drawer-title');
  const body = document.getElementById('drawer-body');
  if (!spec || !drawer || !title || !body) return;

  title.textContent = `${spec.name} (${spec.formula})`;
  const rows = [
    ['Classification', spec.kind === 'element' ? spec.category.replaceAll('-', ' ') : spec.type.replaceAll('-', ' ')],
    ['State at STP', STATE_LABELS[spec.stateAtSTP] || spec.stateAtSTP],
    ['Molar Mass', spec.molarMass ? `${formatMass(spec.molarMass)} g/mol` : 'Variable / representative'],
  ];

  if (spec.kind === 'element') {
    rows.push(['Atomic Number (Z)', String(spec.atomicNumber)]);
    rows.push(['Valence Electrons', `${spec.valence} e⁻`]);
    rows.push(['Electronegativity (Pauling)', spec.electronegativity !== null ? spec.electronegativity.toFixed(2) : 'None (noble gas)']);
    rows.push(['Electron Config', spec.electronConfig]);
  } else {
    rows.push(['Solubility', SOLUBILITY_LABELS[spec.solubility] || spec.solubility]);
    rows.push(['Polarity', spec.polarity || '—']);
  }

  body.innerHTML = `
    <div class="specimen-readout" style="background:var(--bg-surface-alt);">
      <div>
        <span class="etched-label">${spec.kind === 'element' ? `Element · Z=${spec.atomicNumber}` : 'Compound / Reagent'}</span>
        <div class="specimen-symbol" style="font-size:1.85rem;margin-top:4px;">${formatFormula(spec.formula)}</div>
      </div>
    </div>
    <table class="data-table">
      <tbody>
        ${rows.map(([k, v]) => `
          <tr>
            <td style="color:var(--ink-muted);width:48%;">${escapeHtml(k)}</td>
            <td class="mono" style="font-weight:500;">${escapeHtml(v)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
    ${spec.notes ? `<p style="font-size:0.87rem;color:var(--ink-secondary);margin:0;">${escapeHtml(spec.notes)}</p>` : ''}
    ${spec.hazardTags?.length ? `
      <div>
        <span class="etched-label" style="margin-bottom:6px;">Hazard Tags</span>
        <div class="condition-badges">
          ${spec.hazardTags.map((t) => `<span class="cond-badge" style="color:var(--accent-hazard);border-color:var(--accent-hazard-border);">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    ` : ''}
    <div style="padding-top:var(--space-3);border-top:1px solid var(--border-rule);">
      <a class="text-link" href="https://pubchem.ncbi.nlm.nih.gov/#query=${encodeURIComponent(spec.name)}" target="_blank" rel="noopener noreferrer">
        Look up ${escapeHtml(spec.name)} on PubChem ↗
      </a>
    </div>
  `;

  drawer.hidden = false;
  document.getElementById('drawer-close')?.focus();
}

function closeDrawer() {
  const drawer = document.getElementById('info-drawer');
  if (drawer) drawer.hidden = true;
}

function handleAnswerDrill(optionId) {
  if (state.drillSelectedOption !== null) return;
  stopTimer();

  const drill = DRILLS[state.drillIndex % DRILLS.length];
  state.drillSelectedOption = optionId;

  const isCorrect = optionId === drill.correctId;
  const nextStats = { ...state.drillStats };
  nextStats.attempted += 1;
  if (isCorrect) {
    nextStats.correct += 1;
    nextStats.streak += 1;
    nextStats.bestStreak = Math.max(nextStats.bestStreak, nextStats.streak);
    if (!nextStats.completedIds.includes(drill.id)) {
      nextStats.completedIds = [...nextStats.completedIds, drill.id];
    }
  } else {
    nextStats.streak = 0;
  }

  state.drillStats = nextStats;
  saveDrillStats(nextStats);
  render();
}

function render() {
  updateNavUI();
  const main = document.getElementById('app-main');
  if (!main) return;

  if (state.view === 'builder') {
    stopTimer();
    renderBuilderView(main, state, {
      onSelectPair: (a, b) => {
        state.reactantA = a;
        state.reactantB = b;
        render();
      },
      onVisualTab: (tab) => {
        state.visualTab = tab;
        render();
      },
      onStoichChange: (amount, mode) => {
        state.stoichAmount = amount;
        state.stoichMode = mode;
        render();
      },
      onInspectSpecies: openSpeciesDrawer,
    });
  } else if (state.view === 'matrix') {
    stopTimer();
    const matrixCallbacks = {
      onMatrixSearch: (q) => {
        state.matrixSearch = q;
        renderMatrixView(main, state, matrixCallbacks);
        // Preserve focus inside search input
        const inp = document.getElementById('matrix-search');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(q.length, q.length);
        }
      },
      onMatrixFilter: (f) => {
        state.matrixFilter = f;
        render();
      },
      onOpenInBuilder: (a, b) => {
        state.reactantA = a;
        state.reactantB = b;
        state.view = 'builder';
        render();
      },
    };
    renderMatrixView(main, state, matrixCallbacks);
  } else if (state.view === 'drill') {
    renderDrillView(main, state, {
      onAnswerDrill: handleAnswerDrill,
      onNextDrill: () => {
        state.drillIndex = (state.drillIndex + 1) % DRILLS.length;
        state.drillSelectedOption = null;
        state.drillTimeLeft = 25;
        render();
        startTimer();
      },
      onToggleTimer: () => {
        state.drillTimed = !state.drillTimed;
        state.drillTimeLeft = 25;
        render();
        if (state.drillTimed) startTimer();
        else stopTimer();
      },
      onResetStats: () => {
        stopTimer();
        state.drillStats = { streak: 0, bestStreak: 0, correct: 0, attempted: 0, completedIds: [] };
        saveDrillStats(state.drillStats);
        state.drillSelectedOption = null;
        state.drillTimeLeft = 25;
        render();
      },
    });
    if (state.drillTimed && state.drillSelectedOption === null) startTimer();
  }
}

// Initialize listeners
applyTheme(state.theme);

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
});

document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.view = btn.dataset.view;
    render();
    document.getElementById('app-main')?.focus({ preventScroll: true });
  });
});

document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
document.getElementById('info-drawer')?.addEventListener('click', (e) => {
  if (e.target.id === 'info-drawer') closeDrawer();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    return;
  }
  if (state.view === 'drill' && state.drillSelectedOption === null && !e.metaKey && !e.ctrlKey) {
    const k = e.key.toLowerCase();
    const map = { a: 'a', '1': 'a', b: 'b', '2': 'b', c: 'c', '3': 'c', d: 'd', '4': 'd' };
    if (map[k] && document.activeElement?.tagName !== 'INPUT') {
      handleAnswerDrill(map[k]);
    }
  }
});

render();
