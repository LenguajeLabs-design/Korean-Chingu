import { catalog } from "../practice/catalog.js";
import { vocabulary } from "../vocabulary.js";
import { grammar } from "../grammar.js";
import { routeMissions } from "../practice/map.js";
export const syncEnabledKey = "korean-chingu-cloud-sync-enabled-v1";
export const syncDeviceKey = "korean-chingu-sync-device-v1";
export const syncOwnerKey = "korean-chingu-sync-owner-v1";
export const savedSyncStateKey = "korean-chingu-saved-sync-state-v1";
export const preferenceSyncStateKey = "korean-chingu-preference-sync-state-v1";

export const savedKeys = { grammar: "korean-chingu-saved-v1", vocabulary: "korean-chingu-saved-words-v1" };
export const freddieModeKey = "korean-chingu-freddie-mode-v1";
export const wordProgressKey = "korean-chingu-word-progress-v1";
export const freddieContextKey = "korean-chingu-freddie-context-v1";
export const practiceFreddieKey = "korean-chingu-practice-freddie-v1";
export const themePreferenceKey = "korean-chingu-theme-v1";
export const koreanTextSizeKey = "korean-chingu-korean-text-size-v1";
export const routeStampsKey = "korean-chingu-route-stamps-v1";
export const activeMapKey = "korean-chingu-active-map-v1";
export const grammarProgressKey = "korean-chingu-grammar-progress-v1";
export const contextLabels = {
  seoul: "Travel around Seoul",
  study: "Study breaks",
  work: "Work & commute",
  food: "Food",
  hobbies: "Hobbies",
  friends: "Friends",
  family: "Family"
};
export const defaultFreddieContexts = ["seoul", "study"];
export function readRouteStamps() {
  try {
    const value = JSON.parse(localStorage.getItem(routeStampsKey) || "[]");
    if (!Array.isArray(value)) return [];
    const migratedIds = value.map((id) => ({ euljiro: "hongdae", "seoul-station": "yeouido" })[id] || id);
    return [...new Set(migratedIds.filter((id) => routeMissions.some((mission) => mission.id === id)))];
  } catch {
    return [];
  }
}

export function readSaved(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

export function readSavedSyncState() {
  const empty = { grammar: {}, vocabulary: {} };
  try {
    const value = JSON.parse(localStorage.getItem(savedSyncStateKey) || "{}");
    return {
      grammar: value.grammar && typeof value.grammar === "object" ? value.grammar : {},
      vocabulary: value.vocabulary && typeof value.vocabulary === "object" ? value.vocabulary : {}
    };
  } catch {
    return empty;
  }
}

export function readSyncEnabled() {
  try {
    return localStorage.getItem(syncEnabledKey) === "true";
  } catch {
    return false;
  }
}

export function getSyncDeviceId() {
  try {
    let id = localStorage.getItem(syncDeviceKey);
    if (!id) {
      id = globalThis.crypto?.randomUUID?.() || `device-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(syncDeviceKey, id);
    }
    return id;
  } catch {
    return "temporary-device";
  }
}

export function readFreddieMode() {
  try {
    return localStorage.getItem(freddieModeKey) === "true";
  } catch {
    return false;
  }
}

export function readPracticeFreddieEnabled() {
  try {
    const value = localStorage.getItem(practiceFreddieKey);
    return value === null ? true : value === "true";
  } catch {
    return true;
  }
}

export function readFreddieContexts() {
  try {
    const value = localStorage.getItem(freddieContextKey);
    if (value === null) return [...defaultFreddieContexts];
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((context) => Object.hasOwn(contextLabels, context)) : [...defaultFreddieContexts];
  } catch {
    return [...defaultFreddieContexts];
  }
}

export function readWordProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(wordProgressKey) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([id, progress]) => catalog.has(id) && progress && typeof progress === "object"));
  } catch {
    return {};
  }
}

export function readGrammarProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(grammarProgressKey) || "[]");
    if (!Array.isArray(value)) return new Set();
    return new Set(value.filter((id) => grammar.some((item) => item.id === id)));
  } catch {
    return new Set();
  }
}

