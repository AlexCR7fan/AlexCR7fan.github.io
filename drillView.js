/**
 * View 3: Interactive "Will It Combine?" Lab Drill
 * Supports timed/untimed mode, step-by-step reasoning, and localStorage streak tracking.
 */

import { DRILLS } from '../data/drills.js';
import { escapeHtml, formatFormula } from '../utils/format.js';

const KEY_LABELS = ['A', 'B', 'C', 'D'];

export function renderDrillView(container, state, callbacks) {
  const { drillIndex, drillSelectedOption, drillTimed, drillTimeLeft, drillStats } = state;
  const drill = DRILLS[drillIndex % DRILLS.length];
  const answered = drillSelectedOption !== null;
  const isCorrect = drillSelectedOption === drill.correctId;
  const isTimeout = drillSelectedOption === '__timeout__';
  const accuracy = drillStats.attempted > 0
    ? Math.round((drillStats.correct / drillStats.attempted) * 100)
    : 0;
  const timerPct = Math.max(0, Math.min(100, (drillTimeLeft / 25) * 100));

  container.innerHTML = `
    <section aria-label="Lab drill statistics">
      <div class="drill-stats">
        <div class="stat-tile">
          <span class="etched-label">Current Streak</span>
          <div class="stat-val" style="color:var(--accent-bond);">${drillStats.streak}</div>
        </div>
        <div class="stat-tile">
          <span class="etched-label">Best Streak</span>
          <div class="stat-val">${drillStats.bestStreak}</div>
        </div>
        <div class="stat-tile">
          <span class="etched-label">Accuracy</span>
          <div class="stat-val">${accuracy}%</div>
        </div>
        <div class="stat-tile">
          <span class="etched-label">Answered</span>
          <div class="stat-val">${drillStats.attempted}</div>
        </div>
      </div>
    </section>

    <section class="drill-card" aria-label="Interactive lab drill card">
      <div class="section-heading" style="margin-bottom:0;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="section-kicker mono">Scenario ${(drillIndex % DRILLS.length) + 1} / ${DRILLS.length}</span>
          <span class="meta-pill">${escapeHtml(drill.category)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button
            type="button"
            class="filter-pill ${drillTimed ? 'is-active' : ''}"
            id="toggle-drill-timer"
            aria-pressed="${drillTimed ? 'true' : 'false'}"
          >
            ${drillTimed ? `Timed: ${drillTimeLeft}s` : 'Untimed Mode'}
          </button>
          <button type="button" class="btn btn-sm" id="reset-drill-stats">Reset Stats</button>
        </div>
      </div>

      ${drillTimed ? `
        <div class="timer-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="${drillTimeLeft}" aria-label="Time remaining">
          <div class="timer-fill ${drillTimeLeft <= 6 ? 'is-low' : ''}" style="width:${timerPct}%;"></div>
        </div>
      ` : ''}

      <div class="drill-prompt-box">
        <span class="etched-label">Pair Under Test</span>
        <div class="mono" style="font-size:1.12rem;font-weight:600;color:var(--accent-bond);margin:3px 0 8px;">
          ${formatFormula(drill.pairLabel)}
        </div>
        <p style="margin:0;font-size:0.98rem;font-weight:500;color:var(--ink-primary);">
          ${escapeHtml(drill.prompt)}
        </p>
      </div>

      <div class="drill-options" role="group" aria-label="Answer choices">
        ${drill.options.map((opt, idx) => {
          let cls = '';
          if (answered) {
            if (opt.id === drill.correctId) cls = 'is-correct';
            else if (opt.id === drillSelectedOption) cls = 'is-wrong';
          }
          return `
            <button
              type="button"
              class="drill-option ${cls}"
              data-option-id="${escapeHtml(opt.id)}"
              ${answered ? 'disabled' : ''}
            >
              <span class="option-key">${KEY_LABELS[idx]}</span>
              <span>${escapeHtml(opt.label)}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${answered ? `
        <div class="drill-reasoning ${isCorrect ? '' : 'is-wrong'}" role="status" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-3);flex-wrap:wrap;">
            <strong style="color:${isCorrect ? 'var(--accent-ok)' : 'var(--accent-hazard)'};font-size:0.95rem;">
              ${isCorrect ? 'Correct — Well Reasoned' : isTimeout ? 'Time Expired — Review the Mechanism' : 'Not Quite — Step-by-Step Reasoning'}
            </strong>
            <button type="button" class="btn btn-primary btn-sm" id="next-drill-btn">
              Next Scenario →
            </button>
          </div>
          <ol class="reasoning-steps">
            ${drill.reasoning.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
          </ol>
        </div>
      ` : `
        <div style="font-size:0.78rem;color:var(--ink-muted);" class="mono">
          Tip: Click an option or press keys A–D to answer. Streaks save locally in your browser.
        </div>
      `}
    </section>
  `;

  container.querySelectorAll('[data-option-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onAnswerDrill(btn.dataset.optionId);
    });
  });

  container.querySelector('#next-drill-btn')?.addEventListener('click', () => {
    callbacks.onNextDrill();
  });

  container.querySelector('#toggle-drill-timer')?.addEventListener('click', () => {
    callbacks.onToggleTimer();
  });

  container.querySelector('#reset-drill-stats')?.addEventListener('click', () => {
    callbacks.onResetStats();
  });
}
