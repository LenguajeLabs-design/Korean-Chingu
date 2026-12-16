import { catalog } from "./practice/catalog.js";
import { migrate } from "./state/review.js";
import { allWords as vocabulary } from "./vocabulary.js";
import { grammar } from "./grammar.js";
import { routeMissions } from "./practice/map.js";
import { getSyncDeviceId } from "./state/storage.js";
export function getWordDeviceRecords(progress) {
  if (progress.devices && typeof progress.devices === "object") {
    return Object.fromEntries(Object.entries(progress.devices).map(([id, value]) => [id, { ...value }]));
  }
  return {
    [getSyncDeviceId()]: {
      box: migrate(progress).box, due: migrate(progress).due, saidAt: progress.saidAt || 0,
      attempts: progress.attempts || 0,
      correct: progress.correct || 0,
      misses: progress.misses || 0,
      needsPractice: Boolean(progress.needsPractice),
      correctReviews: progress.correctReviews || 0,
      lastPracticedAt: progress.lastPracticedAt || 0
    }
  };
}

export function aggregateWordDeviceRecords(devices) {
  const entries = Object.entries(devices || {});
  const latest = entries
    .sort(([idA, a], [idB, b]) => (b.lastPracticedAt || 0) - (a.lastPracticedAt || 0) || idA.localeCompare(idB))[0]?.[1];
  return {
    box: migrate(latest).box, due: migrate(latest).due,
    saidAt: Math.max(0, ...entries.map(([, value]) => value.saidAt || 0)),
    attempts: entries.reduce((sum, [, value]) => sum + (value.attempts || 0), 0),
    correct: entries.reduce((sum, [, value]) => sum + (value.correct || 0), 0),
    misses: entries.reduce((sum, [, value]) => sum + (value.misses || 0), 0),
    needsPractice: Boolean(latest?.needsPractice),
    correctReviews: latest?.correctReviews || 0,
    lastPracticedAt: Math.max(0, ...entries.map(([, value]) => value.lastPracticedAt || 0)),
    devices
  };
}

export function mergeVersionedMaps(remote = {}, local = {}) {
  const merged = {};
  const ids = new Set([...Object.keys(remote || {}), ...Object.keys(local || {})]);
  for (const id of [...ids].sort()) {
    const remoteValue = remote?.[id];
    const localValue = local?.[id];
    const chosen = !remoteValue ? localValue : !localValue ? remoteValue
      : (localValue.updatedAt || 0) >= (remoteValue.updatedAt || 0) ? localValue : remoteValue;
    if (chosen && typeof chosen === "object") merged[id] = chosen;
  }
  return merged;
}

export function mergeWordProgressMaps(remote = {}, local = {}) {
  const merged = {};
  const wordIds = new Set([...Object.keys(remote || {}), ...Object.keys(local || {})]);
  for (const wordId of [...wordIds].sort()) {
    if (!catalog.has(wordId)) continue;
    const remoteDevices = remote?.[wordId]?.devices || {};
    const localDevices = local?.[wordId]?.devices || {};
    const devices = {};
    for (const deviceId of [...new Set([...Object.keys(remoteDevices), ...Object.keys(localDevices)])].sort()) {
      const remoteState = remoteDevices[deviceId] || {};
      const localState = localDevices[deviceId] || {};
      const latest = (localState.lastPracticedAt || 0) > (remoteState.lastPracticedAt || 0) ||
        ((localState.lastPracticedAt || 0) === (remoteState.lastPracticedAt || 0) && (localState.attempts || 0) >= (remoteState.attempts || 0)) ? localState : remoteState;
      devices[deviceId] = {
        box: migrate(latest).box, due: migrate(latest).due,
        saidAt: Math.max(remoteState.saidAt || 0, localState.saidAt || 0),
        attempts: Math.max(remoteState.attempts || 0, localState.attempts || 0),
        correct: Math.max(remoteState.correct || 0, localState.correct || 0),
        misses: Math.max(remoteState.misses || 0, localState.misses || 0),
        needsPractice: Boolean(latest.needsPractice),
        correctReviews: latest.correctReviews || 0,
        lastPracticedAt: Math.max(remoteState.lastPracticedAt || 0, localState.lastPracticedAt || 0)
      };
    }
    merged[wordId] = { devices };
  }
  return merged;
}

export function mergeProgressSnapshots(remote, local) {
  const empty = {};
  const savedModes = ["grammar", "vocabulary"];
  const saved = {};
  for (const mode of savedModes) {
    const validIds = mode === "grammar" ? grammar : vocabulary;
    const merged = mergeVersionedMaps(remote?.saved?.[mode], local?.saved?.[mode]);
    saved[mode] = Object.fromEntries(Object.entries(merged).filter(([id, value]) => validIds.some((item) => item.id === id) && typeof value.saved === "boolean"));
  }
  const mergeSet = (remoteItems, localItems, allowedItems) => [...new Set([...(remoteItems || []), ...(localItems || [])]
    .filter((id) => allowedItems.some((item) => item.id === id)))].sort();
  const preferences = mergeVersionedMaps(remote?.preferences, local?.preferences);
  const localTheme = local?.preferences?.theme || { value: "system", updatedAt: 0 };
  const localTextSize = local?.preferences?.koreanTextSize || { value: "standard", updatedAt: 0 };
  const theme = ["system", "light", "dark"].includes(preferences.theme?.value) ? preferences.theme : localTheme;
  const koreanTextSize = ["standard", "large"].includes(preferences.koreanTextSize?.value) ? preferences.koreanTextSize : localTextSize;
  return {
    version: 1,
    routeStamps: mergeSet(remote?.routeStamps, local?.routeStamps, routeMissions),
    completedGrammarIds: mergeSet(remote?.completedGrammarIds, local?.completedGrammarIds, grammar),
    wordProgress: mergeWordProgressMaps(remote?.wordProgress, local?.wordProgress),
    saved,
    preferences: { theme, koreanTextSize }
  };
}

