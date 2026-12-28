/**
 * Safe localStorage wrapper with graceful fallback if storage is blocked.
 */

const PREFIX = 'bondlab:';

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function getDrillStats() {
  return readStorage('drillStats', {
    streak: 0,
    bestStreak: 0,
    correct: 0,
    attempted: 0,
    completedIds: [],
  });
}

export function saveDrillStats(stats) {
  writeStorage('drillStats', stats);
}
