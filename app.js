import { setupTrip, tripHome, chooseScene, nextEveryday } from "./ui/trip.js";
import { numberChoices, handleRoundKey } from "./practice/shortcuts.js";
import { renderStep } from "./practice/mission.js";
import { routeRound, reviewRound, wordSet } from "./practice/questions/rounds.js";
import { catalog, korean } from "./practice/catalog.js";
import { scenes } from "./phrases.js";
import { complete } from "./state/activity.js";
import { effect } from "./ui/effects.js";
import { schedule, reviewIds } from "./state/review.js";
import { soundButton, setupDownloads, settings, play, controls } from "./audio.js";
import { listenRow, sentence } from "./ui/listen.js";
import { silence } from "./ui/record.js";
import { routeMissions, mapChapters, getMissionDifficulty, getMissionsByDifficulty, makeRoutePath, makeRouteSegment } from "./practice/map.js";
import { searchableText } from "./library.js";
import { syncEnabledKey, syncDeviceKey, syncOwnerKey, savedSyncStateKey, preferenceSyncStateKey, savedKeys, freddieModeKey, wordProgressKey, freddieContextKey, practiceFreddieKey, themePreferenceKey, koreanTextSizeKey, routeStampsKey, activeMapKey, grammarProgressKey, contextLabels, defaultFreddieContexts, readRouteStamps, readSaved, readSavedSyncState, readSyncEnabled, getSyncDeviceId, readFreddieMode, readPracticeFreddieEnabled, readFreddieContexts, readWordProgress, readGrammarProgress } from "./state/storage.js";
import { getWordDeviceRecords, aggregateWordDeviceRecords, mergeVersionedMaps, mergeWordProgressMaps, mergeProgressSnapshots } from "./sync.js";
import { setArrowButtonLabel } from "./ui/dialogs.js";
import { shuffle, makeAnswerOptions, findKoreanWordForm, showKoreanSentence } from "./practice/questions/words.js";
import { grammar } from "./grammar.js";
import { vocabulary, allWords } from "./vocabulary.js";
import { freddieGrammarExamples, freddieVocabularyExamples } from "./freddie-examples.js";
import { isFirebaseConfigured } from "./firebase-config.js";

const list = document.querySelector("#grammar-list");
const searchInput = document.querySelector("#search-input");
const clearSearch = document.querySelector("#clear-search");
const emptyState = document.querySelector("#empty-state");
const resultsLabel = document.querySelector("#results-label");
const resultsCount = document.querySelector("#results-count");
const savedCount = document.querySelector("#saved-count");
const savedLabel = document.querySelector("#saved-label");
const savedToggle = document.querySelector("#saved-toggle");
const surpriseButton = document.querySelector("#surprise-button");
const surpriseTitle = document.querySelector("#surprise-title");
const surpriseSubtitle = document.querySelector("#surprise-subtitle");
const storageNote = document.querySelector("#storage-note");
const resetSearchButton = document.querySelector("#reset-search");
const detailDialog = document.querySelector("#detail-dialog");
const wordDialog = document.querySelector("#word-dialog");
const installDialog = document.querySelector("#install-dialog");
const detailExamples = document.querySelector("#detail-examples");
const examplesCount = document.querySelector("#examples-count");
const examplesToggle = document.querySelector("#examples-toggle");
const freddieToggleButtons = document.querySelectorAll(".freddie-toggle");
const topicFilter = document.querySelector("#topic-filter");
const pageTitle = document.querySelector("#page-title-text");
const introCopy = document.querySelector("#intro-copy");
const grammarPath = document.querySelector("#grammar-path");
const offlineStatus = document.querySelector("#offline-status");
const offlineLabel = document.querySelector("#offline-label");
const intro = document.querySelector(".intro");
const practiceView = document.querySelector("#practice-view");
const practiceHome = document.querySelector("#practice-home");
const missionPlay = document.querySelector("#mission-play");
const missionResults = document.querySelector("#mission-results");
const contextDialog = document.querySelector("#freddie-context-dialog");
const themeToggle = document.querySelector("#theme-toggle");
const koreanSizeToggle = document.querySelector("#korean-size-toggle");
const syncButton = document.querySelector("#sync-button");
const syncDialog = document.querySelector("#sync-dialog");
const bookmarkIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.8A1.8 1.8 0 0 1 8.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8V21l-6.8-4-6.8 4z" /></svg>`;
const savedByMode = {
  grammar: readSaved(savedKeys.grammar),
  vocabulary: readSaved(savedKeys.vocabulary)
};
const savedSyncState = readSavedSyncState();
Object.keys(savedByMode).forEach((mode) => {
  for (const id of savedByMode[mode]) {
    if (!savedSyncState[mode][id]) savedSyncState[mode][id] = { saved: true, updatedAt: 0 };
  }
  for (const [id, state] of Object.entries(savedSyncState[mode])) {
    if (!state.saved) savedByMode[mode].delete(id);
    else savedByMode[mode].add(id);
  }
});
let activeMode = "grammar";
let activeView = "grammar";
let activeLevel = "1";
let activeCategory = "all";
let savedOnly = false;
let currentGrammarId = null;
let currentWordId = null;
let detailExamplesExpanded = false;
let freddieMode = readFreddieMode();
let deferredInstallPrompt = null;
let practiceFreddieEnabled = readPracticeFreddieEnabled();
let freddieContexts = readFreddieContexts();
let wordProgress = readWordProgress();
let completedGrammarIds = readGrammarProgress();
let routeStamps = readRouteStamps();
let activeMapId = readActiveMapId();
let missionSession = null;
let practiceStage = "home";
let themePreference = readThemePreference();
let koreanTextLarge = readKoreanTextPreference();
let preferenceSyncState = readPreferenceSyncState();
let syncIsEnabled = readSyncEnabled();
let syncClient = null;
let syncUser = null;
let syncInitPromise = null;
let syncUnsubscribe = null;
let signingIn = false;
let syncState = "idle";
let syncConfirmed = false;
let syncSaveTimer = null;
let syncSavePromise = null;
let syncSaveQueued = false;
let applyingSyncedProgress = false;
let syncMessage = isFirebaseConfigured ? "" : "Google sign-in needs the final Firebase account and database settings. Your progress remains on this device.";

function readKoreanTextPreference() {
  try {
    return localStorage.getItem(koreanTextSizeKey) === "large";
  } catch {
    return false;
  }
}

function applyKoreanTextPreference() {
  document.documentElement.dataset.koreanTextSize = koreanTextLarge ? "large" : "standard";
  koreanSizeToggle.setAttribute("aria-pressed", String(koreanTextLarge));
  koreanSizeToggle.setAttribute("aria-label", koreanTextLarge ? "Return Korean text to standard size" : "Make Korean text larger");
  koreanSizeToggle.title = `${koreanTextLarge ? "Standard" : "Larger"} Korean text. ${syncUser ? "Preference syncs across your devices." : "Preference is saved on this device."}`;
  koreanSizeToggle.querySelector("span").textContent = koreanTextLarge ? "가−" : "가+";
}

koreanSizeToggle.addEventListener("click", () => {
  koreanTextLarge = !koreanTextLarge;
  try {
    localStorage.setItem(koreanTextSizeKey, koreanTextLarge ? "large" : "standard");
  } catch {
    // The selected size still applies for this visit if browser storage is unavailable.
  }
  preferenceSyncState.koreanTextSize = { value: koreanTextLarge ? "large" : "standard", updatedAt: Date.now() };
  persistPreferenceSyncState();
  notifySyncOfLocalChange();
  applyKoreanTextPreference();
  document.querySelector("#korean-size-status").textContent = `Korean text ${koreanTextLarge ? "enlarged" : "returned to standard size"}. ${syncUser ? "This preference syncs across your devices." : "This preference is saved on this device."}`;
});

applyKoreanTextPreference();

function readThemePreference() {
  try {
    const preference = localStorage.getItem(themePreferenceKey);
    return preference === "dark" || preference === "light" ? preference : "system";
  } catch {
    return "system";
  }
}

function applyThemePreference() {
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = themePreference === "dark" || (themePreference === "system" && systemPrefersDark);
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "day" : "night"} mode`);
  document.querySelector("#theme-label").textContent = isDark ? "Day" : "Night";
  themeToggle.title = `Switch to ${isDark ? "day" : "night"} mode. ${syncUser ? "Preference syncs across your devices." : "Preference is saved on this device."}`;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#171922" : "#f6f6f3");
}

themeToggle.addEventListener("click", () => {
  themePreference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themePreferenceKey, themePreference);
  } catch {
    // The selected theme still applies for this visit if browser storage is unavailable.
  }
  preferenceSyncState.theme = { value: themePreference, updatedAt: Date.now() };
  persistPreferenceSyncState();
  notifySyncOfLocalChange();
  applyThemePreference();
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
  if (themePreference === "system") applyThemePreference();
});
applyThemePreference();

function persistRouteStamps() {
  try {
    localStorage.setItem(routeStampsKey, JSON.stringify(routeStamps));
  } catch {
    // Route progress remains available for this visit if browser storage is unavailable.
  }
  notifySyncOfLocalChange();
}

function readPreferenceSyncState() {
  try {
    const value = JSON.parse(localStorage.getItem(preferenceSyncStateKey) || "{}");
    return {
      theme: value.theme || { value: themePreference, updatedAt: 0 },
      koreanTextSize: value.koreanTextSize || { value: koreanTextLarge ? "large" : "standard", updatedAt: 0 }
    };
  } catch {
    return {
      theme: { value: themePreference, updatedAt: 0 },
      koreanTextSize: { value: koreanTextLarge ? "large" : "standard", updatedAt: 0 }
    };
  }
}

function notifySyncOfLocalChange() {
  if (applyingSyncedProgress || !syncIsEnabled || !syncUser || !navigator.onLine) return;
  clearTimeout(syncSaveTimer);
  syncSaveTimer = setTimeout(() => syncNow(), 500);
}

function persistSavedSyncState() {
  try {
    localStorage.setItem(savedSyncStateKey, JSON.stringify(savedSyncState));
  } catch {
    // Saved entries still work for this visit if browser storage is unavailable.
  }
}

function persistPreferenceSyncState() {
  try {
    localStorage.setItem(preferenceSyncStateKey, JSON.stringify(preferenceSyncState));
  } catch {
    // Preferences still apply for this visit if browser storage is unavailable.
  }
}

function persistWordProgress() {
  try {
    localStorage.setItem(wordProgressKey, JSON.stringify(wordProgress));
  } catch {
    // Practice still works for the current session when browser storage is unavailable.
  }
  notifySyncOfLocalChange();
}

function persistGrammarProgress() {
  try {
    localStorage.setItem(grammarProgressKey, JSON.stringify([...completedGrammarIds]));
  } catch {
    // Grammar progress remains available for this visit if browser storage is unavailable.
  }
  notifySyncOfLocalChange();
}

function getGrammarPathItems(level) {
  return grammar.filter((item) => item.level === level);
}

function getNextGrammarItem(level) {
  const items = getGrammarPathItems(level);
  return items.find((item) => !completedGrammarIds.has(item.id)) || items[0] || null;
}

function renderGrammarPath() {
  const isWordMode = activeMode === "vocabulary";
  const isBrowsing = !searchInput.value.trim() && !savedOnly;
  grammarPath.hidden = activeView === "practice" || isWordMode || !isBrowsing;
  if (grammarPath.hidden) return;

  const level = activeLevel === "2" ? 2 : 1;
  const items = getGrammarPathItems(level);
  const completeCount = items.filter((item) => completedGrammarIds.has(item.id)).length;
  const complete = items.length > 0 && completeCount === items.length;
  const nextItem = complete ? items[0] : getNextGrammarItem(level);
  const progress = items.length ? Math.round((completeCount / items.length) * 100) : 0;

  document.querySelector("#grammar-path-state").textContent = complete ? `PATH COMPLETE · TOPIK ${level}` : `YOUR NEXT PATTERN · TOPIK ${level}`;
  const pathForm = document.querySelector("#grammar-path-form");
  pathForm.textContent = complete ? `TOPIK ${level} complete` : nextItem?.form || "No patterns yet";
  pathForm.lang = complete ? "en" : "ko";
  document.querySelector("#grammar-path-meaning").textContent = complete
    ? "You’ve marked every pattern as understood. Choose one below to review."
    : nextItem?.meaning || "Add a grammar pattern to begin.";
  document.querySelector("#grammar-path-count").textContent = `${completeCount} of ${items.length} patterns understood`;
  document.querySelector("#grammar-path-percent").textContent = `${progress}%`;
  document.querySelector("#grammar-path-fill").style.width = `${progress}%`;
  const progressTrack = document.querySelector(".grammar-path-track");
  progressTrack.setAttribute("aria-label", `TOPIK ${level} grammar progress`);
  progressTrack.setAttribute("aria-valuemax", String(items.length));
  progressTrack.setAttribute("aria-valuenow", String(completeCount));
  const buttonLabel = complete ? "Review first pattern" : completeCount ? `Continue with ${nextItem?.form}` : "Start your first pattern";
  document.querySelector("#grammar-path-start").innerHTML = `${buttonLabel} <span aria-hidden="true">→</span>`;
}

function persistSaved(mode) {
  try {
    localStorage.setItem(savedKeys[mode], JSON.stringify([...savedByMode[mode]]));
  } catch {
    // The guide remains usable when browser storage is unavailable.
  }
  persistSavedSyncState();
  notifySyncOfLocalChange();
}

function getCurrentSaved() {
  return savedByMode[activeMode];
}

function getVisibleItems() {
  const source = activeMode === "grammar" ? grammar : savedOnly ? allWords : vocabulary;
  const query = searchInput.value.trim().normalize("NFKC").toLocaleLowerCase();
  return source.filter((item) => {
    const matchesLevel = activeLevel === "all" || String(item.level) === activeLevel;
    const matchesCategory = activeMode !== "vocabulary" || activeCategory === "all" || item.category === activeCategory;
    const matchesSaved = !savedOnly || getCurrentSaved().has(item.id);
    const matchesSearch = !query || searchableText(item, activeMode).includes(query);
    return matchesLevel && matchesCategory && matchesSaved && matchesSearch;
  });
}

function makeLibraryCard(item) {
  const isWord = activeMode === "vocabulary";
  const saved = getCurrentSaved().has(item.id);
  const article = document.createElement("article");
  article.className = "grammar-card";
  article.dataset.level = String(item.level);
  article.dataset.mode = activeMode;

  const openButton = document.createElement("button");
  openButton.className = "grammar-main";
  openButton.type = "button";
  openButton.dataset.open = item.id;
  openButton.dataset.kind = activeMode;
  openButton.setAttribute("aria-description", isWord ? "Open word details" : "Open grammar details");

  const marker = document.createElement("span");
  marker.className = "grammar-level-mark";
  marker.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.className = "grammar-text";
  const form = document.createElement("span");
  form.className = "grammar-form";
  form.lang = "ko";
  form.textContent = item.form;
  const meaning = document.createElement("span");
  meaning.className = "grammar-meaning";
  meaning.textContent = isWord ? `${item.romanization} · ${item.meaning}` : item.meaning;
  text.append(form, meaning);
  openButton.append(marker, text);

  const meta = document.createElement("span");
  meta.className = "card-meta";
  meta.classList.toggle("is-level-filtered", activeLevel !== "all");
  const tag = document.createElement("span");
  tag.className = "level-tag";
  tag.textContent = `TOPIK ${item.level}`;
  tag.hidden = activeLevel !== "all";
  const bookmark = document.createElement("button");
  bookmark.className = `bookmark-button${saved ? " is-saved" : ""}`;
  bookmark.type = "button";
  bookmark.dataset.save = item.id;
  bookmark.dataset.saveKind = activeMode;
  bookmark.setAttribute("aria-label", saved ? `Remove ${item.form} from saved ${isWord ? "words" : "grammar"}` : `Save ${item.form}`);
  bookmark.setAttribute("aria-pressed", String(saved));
  bookmark.innerHTML = bookmarkIcon;
  meta.append(tag, bookmark);
  article.append(openButton);
  if (isWord) article.append(soundButton(item.form));
  article.append(meta);
  return article;
}

function renderTopicFilters() {
  const allButton = document.createElement("button");
  allButton.className = "topic-tab is-active";
  allButton.type = "button";
  allButton.dataset.category = "all";
  allButton.setAttribute("aria-pressed", "true");
  allButton.textContent = "All topics";
  topicFilter.append(allButton);

  [...new Set(vocabulary.map((item) => item.category))].forEach((category) => {
    const button = document.createElement("button");
    button.className = "topic-tab";
    button.type = "button";
    button.dataset.category = category;
    button.setAttribute("aria-pressed", "false");
    button.textContent = category;
    topicFilter.append(button);
  });

  topicFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    savedOnly = false;
    syncTopicFilters();
    render();
  });
}

function syncTopicFilters() {
  topicFilter.querySelectorAll("[data-category]").forEach((button) => {
    const active = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function syncLevelFilters() {
  document.querySelectorAll(".filter-tab").forEach((button) => {
    const active = button.dataset.level === activeLevel;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function render() {
  const visible = getVisibleItems();
  const currentSaved = getCurrentSaved();
  const isWordMode = activeMode === "vocabulary";
  list.replaceChildren(...visible.map(makeLibraryCard));
  list.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  surpriseButton.hidden = visible.length === 0;
  clearSearch.hidden = !searchInput.value;
  storageNote.hidden = !savedOnly;
  topicFilter.hidden = !isWordMode;
  document.querySelector("#play-filter").hidden = !isWordMode || !visible.length;
  renderGrammarPath();
  if (activeView === "practice") grammarPath.hidden = true;

  pageTitle.textContent = isWordMode ? "Korean words for the way" : "Korean grammar";
  renderSyncStorageNotes();
  introCopy.textContent = isWordMode
    ? "Quick meanings, practical topics, and useful examples—ready offline."
    : "Learn one pattern at a time. Mark it understood when you’re ready, then move on.";
  document.querySelector("#library").setAttribute("aria-label", isWordMode ? "Vocabulary library" : "Grammar library");
  document.querySelector("#search-input").placeholder = isWordMode ? "Search Hangul, romanization, or meaning" : "Try a form, meaning, or example";
  document.querySelector("label[for='search-input']").textContent = isWordMode ? "Search vocabulary" : "Search grammar";
  savedLabel.textContent = isWordMode ? "Saved words" : "Saved";
  savedToggle.setAttribute("aria-label", isWordMode ? "Show saved words" : "Show saved grammar");
  savedToggle.setAttribute("aria-pressed", String(savedOnly));
  savedCount.textContent = String(currentSaved.size);

  if (savedOnly) {
    resultsLabel.textContent = isWordMode ? "Saved words" : "Saved grammar";

  } else if (isWordMode && activeCategory !== "all") {
    resultsLabel.textContent = activeLevel === "all" ? activeCategory : `${activeCategory} · TOPIK ${activeLevel}`;
  } else if (activeLevel === "all") {
    resultsLabel.textContent = isWordMode ? "All vocabulary" : "All grammar";
  } else {
    resultsLabel.textContent = `TOPIK ${activeLevel} ${isWordMode ? "vocabulary" : "grammar"}`;
  }

  resultsCount.textContent = `${visible.length} ${isWordMode ? (visible.length === 1 ? "word" : "words") : (visible.length === 1 ? "pattern" : "patterns")}`;
  surpriseTitle.textContent = isWordMode ? "Pick a word for me" : "Pick one for me";
  surpriseSubtitle.textContent = isWordMode ? "A quick vocabulary break" : "A quick grammar break";

  if (visible.length === 0) {
    const emptyTitle = document.querySelector("#empty-title");
    const emptyCopy = document.querySelector("#empty-copy");
    if (savedOnly && currentSaved.size === 0) {
      emptyTitle.textContent = isWordMode ? "No saved words yet" : "Nothing saved yet";
      emptyCopy.textContent = `Tap the bookmark beside any ${isWordMode ? "word" : "grammar point"} to keep it here for later.`;
      resetSearchButton.textContent = isWordMode ? "Browse vocabulary" : "Browse grammar";
    } else if (savedOnly) {
      emptyTitle.textContent = isWordMode ? "No saved words match" : "No saved grammar matches";
      emptyCopy.textContent = "Your saved entries are still here. Try clearing the search and filters.";
      resetSearchButton.textContent = "Show all saved";
    } else {
      emptyTitle.textContent = "No matches yet";
      emptyCopy.textContent = isWordMode
        ? "Try a Korean word, romanization, English meaning, or topic."
        : "Try a Korean form, English meaning, or a word from an example.";
      resetSearchButton.textContent = "Clear search and filters";
    }
  }
}

function getNeedsPracticeItems() {
  return vocabulary
    .filter((item) => wordProgress[item.id]?.needsPractice)
    .sort((a, b) => (wordProgress[a.id].lastPracticedAt || 0) - (wordProgress[b.id].lastPracticedAt || 0));
}

function makeProgressWord(item) {
  const row = document.createElement("li");
  const form = document.createElement("b");
  form.lang = "ko";
  form.textContent = korean(item);
  const meaning = document.createElement("span");
  meaning.textContent = item.meaning || item.translation;
  row.append(form, meaning);
  return row;
}

function renderReviewOverview() {
  tripHome(wordProgress,routeStamps);
  const dueItems = reviewIds(wordProgress).map(id => catalog.get(id)).filter(Boolean);
  const practicedCount = Object.values(wordProgress).filter((progress) => progress.attempts > 0).length;
  document.querySelector("#practiced-count").textContent = String(practicedCount);

  const due = document.querySelector("#review-due");
  due.replaceChildren();
  const heading = document.createElement("p");
  heading.className = "review-due-heading";
  const list = document.createElement("ul");
  list.className = "review-word-list";
  if (dueItems.length) {
    heading.textContent = `Ready to revisit · ${dueItems.length}`;
    dueItems.slice(0, 8).forEach((item) => list.append(makeProgressWord(item)));
    due.append(heading, list);
    if (dueItems.length > 8) {
      const more = document.createElement("p");
      more.className = "review-storage-note";
      more.textContent = `${dueItems.length - 8} more will return in later rounds.`;
      due.append(more);
    }
  } else {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = practicedCount
      ? "All caught up. Your next review will appear here when it’s due."
      : "After a round, come back here to practice tricky words and phrases.";
    due.append(empty);
  }
}

function updateFreddieContextSummary() {
  const selected = freddieContexts.map((context) => contextLabels[context]).filter(Boolean);
  const summary = selected.length
    ? `${selected.join(" · ")} helps suggest your next stop. Freddie examples use familiar everyday scenes; you can change or clear these topics any time.`
    : "No topics selected. All Seoul stops stay open, and Freddie uses broad everyday examples.";
  document.querySelector("#context-summary").textContent = `${summary} Personal details are optional.`;
  document.querySelector("#practice-freddie-toggle").checked = practiceFreddieEnabled;
}

function renderPracticeHome() {
  renderReviewOverview();
  updateFreddieContextSummary();
  renderRouteOverview();
}

function readActiveMapId() {
  try {
    const savedMapId = localStorage.getItem(activeMapKey);
    return mapChapters.some((chapter) => chapter.id === savedMapId) ? savedMapId : mapChapters[0].id;
  } catch {
    return mapChapters[0].id;
  }
}

function persistActiveMapId() {
  try {
    localStorage.setItem(activeMapKey, activeMapId);
  } catch {
    // Map selection still applies for this visit if browser storage is unavailable.
  }
}

function getMapMissions(mapId = activeMapId) {
  const chapter = mapChapters.find((candidate) => candidate.id === mapId);
  return chapter ? chapter.missionIds.map((id) => routeMissions.find((mission) => mission.id === id)).filter(Boolean) : [];
}

function getMissionMapLabel(mission) {
  const chapter = mapChapters.find((candidate) => candidate.missionIds.includes(mission.id));
  if (mission.everyday) return "FREDDIE’S DAY · " + mission.title.toUpperCase();
  if (!chapter) return `TOPIK ${getMissionDifficulty(mission)} · EXAM PRACTICE`;
  const mapIndex = mapChapters.indexOf(chapter) + 1;
  const stopIndex = chapter.missionIds.indexOf(mission.id) + 1;
  return `MAP ${String(mapIndex).padStart(2, "0")} · STOP ${stopIndex} OF ${chapter.missionIds.length}`;
}

function getSuggestedMission(mapId = activeMapId) {
  const missions = getMapMissions(mapId);
  return missions.find((mission) => !routeStamps.includes(mission.id)) || missions[0] || routeMissions[0];
}

function renderMapChapterPicker() {
  const picker = document.querySelector("#map-chapter-picker");
  const scrollLeft = picker.scrollLeft;
  picker.replaceChildren(...mapChapters.map((chapter, index) => {
    const missions = getMapMissions(chapter.id);
    const completed = missions.filter((mission) => routeStamps.includes(mission.id)).length;
    const button = document.createElement("button");
    button.className = `map-chapter-tab${chapter.id === activeMapId ? " is-active" : ""}${completed === missions.length ? " is-complete" : ""}`;
    button.type = "button";
    button.dataset.mapId = chapter.id;
    button.setAttribute("aria-pressed", String(chapter.id === activeMapId));
    const number = document.createElement("small");
    number.className = "map-chapter-number";
    number.textContent = `MAP ${String(index + 1).padStart(2, "0")}`;
    const title = document.createElement("strong");
    title.textContent = chapter.title;
    const area = document.createElement("span");
    area.className = "map-chapter-area";
    area.textContent = chapter.area;
    const progress = document.createElement("span");
    progress.className = "map-chapter-progress";
    progress.textContent = `${completed} / ${missions.length} stops`;
    button.append(number, title, area, progress);
    return button;
  }));
  picker.scrollLeft = scrollLeft;
}

function renderRouteOverview() {
  const stopList = document.querySelector("#route-stops");
  const bonusList = document.querySelector("#bonus-mission-list");
  const chapter = mapChapters.find((candidate) => candidate.id === activeMapId) || mapChapters[0];
  const mapIndex = mapChapters.indexOf(chapter);
  const missions = getMapMissions(chapter.id);
  const suggested = getSuggestedMission(chapter.id);
  const completedStops = missions.filter((mission) => routeStamps.includes(mission.id)).length;
  renderMapChapterPicker();
  const routeScene = document.querySelector(".route-scene");
  const routeArt = document.querySelector("#route-scene-art");
  routeScene.dataset.mapId = chapter.id;
  document.querySelector("#route-webp").srcset = chapter.image.replace(".jpg", ".webp");
  routeArt.src = chapter.image;
  routeArt.alt = chapter.alt;
  document.querySelector("#route-map-eyebrow").textContent = `SEOUL ROUTE · MAP ${String(mapIndex + 1).padStart(2, "0")} OF ${String(mapChapters.length).padStart(2, "0")}`;
  document.querySelector("#practice-title").textContent = chapter.title;
  document.querySelector("#practice-lead").textContent = chapter.description;
  document.querySelector("#route-stamp-count").textContent = `${completedStops} / ${missions.length}`;
  document.querySelector("#route-stamp-counter").setAttribute("aria-label", `${chapter.title}: ${completedStops} of ${missions.length} stops complete`);
  const suggestedIndex = missions.findIndex((mission) => mission.id === suggested.id);
  const mapComplete = completedStops === missions.length;
  document.querySelector("#featured-mission-count").textContent = mapComplete
    ? `MAP ${String(mapIndex + 1).padStart(2, "0")} · COMPLETE`
    : `STOP ${suggestedIndex + 1} OF ${missions.length} · MAP ${String(mapIndex + 1).padStart(2, "0")}`;
  document.querySelector("#featured-mission-title").textContent = mapComplete ? "You explored this map" : suggested.title;
  document.querySelector("#featured-mission-description").textContent = mapComplete
    ? "Every stop is complete. Choose another illustrated route or revisit a favorite."
    : suggested.description;
  const featuredAction = mapComplete ? "Replay first stop" : (routeStamps.includes(suggested.id) ? "Replay round" : "Start next stop");
  setArrowButtonLabel(document.querySelector("#start-mission"), featuredAction);
  const routePath = makeRoutePath(chapter.points.slice(0, missions.length));
  document.querySelector("#route-path-halo").setAttribute("d", routePath);
  document.querySelector("#route-path-line").setAttribute("d", routePath);
  const completedPath = missions.slice(0, -1).flatMap((mission, index) => {
    const nextMission = missions[index + 1];
    if (!routeStamps.includes(mission.id) || !routeStamps.includes(nextMission.id)) return [];
    return [makeRouteSegment(chapter.points.slice(0, missions.length), index)];
  }).join(" ");
  document.querySelector("#route-path-progress-halo").setAttribute("d", completedPath);
  document.querySelector("#route-path-progress").setAttribute("d", completedPath);
  stopList.replaceChildren(...missions.map((mission, index) => {
    const complete = routeStamps.includes(mission.id);
    const isSuggested = mission.id === suggested.id;
    const difficulty = getMissionDifficulty(mission);
    const [top, left] = chapter.points[index];
    const row = document.createElement("li");
    row.className = `route-stop${left > 52 ? " label-left" : ""}${complete ? " is-complete" : ""}${isSuggested ? " is-suggested" : ""}`;
    row.dataset.level = String(difficulty);
    row.style.setProperty("--stop-top", `${top}%`);
    row.style.setProperty("--stop-left", `${left}%`);
    const button = document.createElement("button");
    button.className = "route-stop-button";
    button.type = "button";
    button.dataset.missionId = mission.id;
    button.setAttribute("aria-description", `${complete ? "Completed. Replay" : "Play"} ${mission.title}`);
    button.title = `TOPIK ${difficulty} · ${mission.location}: ${mission.title}`;
    const marker = document.createElement("span");
    marker.className = "route-stop-marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = complete ? "✓" : String(index + 1).padStart(2, "0");
    const copy = document.createElement("span");
    copy.className = "route-stop-copy";
    const title = document.createElement("strong");
    title.className = "route-stop-title";
    title.textContent = mission.location;
    const subtitle = document.createElement("small");
    subtitle.className = "route-stop-subtitle";
    subtitle.textContent = `TOPIK ${difficulty} · ${mission.mapSubtitle || mission.category}`;
    copy.append(title, subtitle);
    button.append(marker, copy);
    button.setAttribute("aria-current", isSuggested ? "step" : "false");
    row.append(button);
    return row;
  }));
  const bonusMissions = getMissionsByDifficulty(routeMissions.filter(mission => mission.questions));
  const groups = [1, 2].map((difficulty) => {
    const missions = bonusMissions.filter((mission) => getMissionDifficulty(mission) === difficulty);
    if (!missions.length) return null;
    const group = document.createElement("section");
    group.className = `bonus-difficulty-group topik-${difficulty}-group`;
    group.dataset.level = String(difficulty);
    const heading = document.createElement("div");
    heading.className = "bonus-difficulty-heading";
    const levelLabel = document.createElement("p");
    levelLabel.className = "section-label";
    levelLabel.textContent = `TOPIK ${difficulty}`;
    const levelTitle = document.createElement("h3");
    levelTitle.textContent = difficulty === 1 ? "Build your everyday base" : "Take the next step";
    const count = document.createElement("span");
    count.textContent = `${missions.length} ${missions.length === 1 ? "round" : "rounds"}`;
    heading.append(levelLabel, levelTitle, count);
    const cards = document.createElement("div");
    cards.className = "bonus-mission-level-list";
    missions.forEach((mission) => {
      const index = bonusMissions.findIndex((candidate) => candidate.id === mission.id);
      const complete = routeStamps.includes(mission.id);
      const card = document.createElement("article");
      card.className = `bonus-mission-card${complete ? " is-complete" : ""}`;
      const number = document.createElement("span");
      number.className = "bonus-mission-number";
      number.setAttribute("aria-hidden", "true");
      number.textContent = complete ? "✓" : String(index + 1).padStart(2, "0");
      const copy = document.createElement("div");
      copy.className = "bonus-mission-copy";
      const meta = document.createElement("p");
      meta.className = "section-label";
      meta.textContent = mission.questions?.length ? `EXAM PRACTICE · TOPIK ${difficulty}` : `ROUND ${index + 1} · ${mission.category.toUpperCase()}`;
      const title = document.createElement("h3");
      title.textContent = mission.title;
      const description = document.createElement("p");
      description.textContent = mission.description;
      const duration = document.createElement("small");
      duration.textContent = mission.questions ? "3 minutes · 5 questions" : "3 minutes · 5 words";
      copy.append(meta, title, description, duration);
      const button = document.createElement("button");
      button.className = "bonus-mission-button";
      button.type = "button";
      button.dataset.missionId = mission.id;
      button.setAttribute("aria-label", `${complete ? "Replay" : "Start"} round · ${mission.title}, TOPIK ${difficulty}`);
      setArrowButtonLabel(button, complete ? "Replay round" : "Start round");
      card.append(number, copy, button);
      cards.append(card);
    });
    group.append(heading, cards);
    return group;
  }).filter(Boolean);
  bonusList.replaceChildren(...groups);
}

function getMissionExample(item) {
  return practiceFreddieEnabled && freddieVocabularyExamples[item.id]
    ? freddieVocabularyExamples[item.id]
    : { korean: item.example, translation: item.translation };
}

const reviewNames = {set:"Word practice",due:"Review now", warm:"Two-minute warm-up", weak:"Weak spots", said:"Phrases I said"};
function beginMixed(items,missionId,review) {
  if (!items.length) return returnToPracticeHome();
  silence();
  const mission = routeMissions.find(m => m.id === missionId);
  const chapter = mapChapters.find(map => map.missionIds.includes(missionId));
  if (chapter) { activeMapId = chapter.id; persistActiveMapId(); }
  const title = reviewNames[review] || scenes.find(s => s.id === missionId)?.title || mission.title;
  missionSession = {missionId,mode:"talk",review,title,items,index:0,correctCount:0,xp:0,combo:0,missed:[]};
  practiceStage = "play";
  practiceHome.hidden = missionResults.hidden = true;
  missionPlay.hidden = false;
  document.body.classList.add("is-immersive-round");
  document.querySelector("#classic-card").hidden = true;
  document.querySelector("#talk-card").hidden = false;
  document.querySelector("#mission-question-title").textContent = title;
  renderStep(missionSession,recordWordAnswer,finishMission);
}

function startReview(mode) {
  beginMixed(reviewRound(mode, wordProgress, getMissionExample),null,mode);
}

function startMission(missionId = getSuggestedMission().id, conversation = false) {
  silence();
  const mission = routeMissions.find((candidate) => candidate.id === missionId) || getSuggestedMission();
  const isExam = Array.isArray(mission.questions);
  if (!isExam && (conversation || settings.format !== "classic")) {
    beginMixed(routeRound(mission,getMissionExample),mission.id);
    return;
  }
  document.querySelector("#classic-card").hidden = false;
  document.querySelector("#talk-card").hidden = true;
  const routeItems = (mission.wordIds || []).map((id) => vocabulary.find((item) => item.id === id)).filter(Boolean);
  const routeIds = new Set(routeItems.map((item) => item.id));
  const dueOutsideMission = isExam ? [] : getNeedsPracticeItems().filter((item) => !routeIds.has(item.id)).slice(0, 2);
  const items = isExam ? mission.questions : [...dueOutsideMission, ...routeItems].slice(0, 5);
  missionSession = { missionId: mission.id, mode: isExam ? "exam" : "vocabulary", items, index: 0, correctCount: 0, answered: false, options: [] };
  practiceStage = "play";
  practiceHome.hidden = true;
  missionResults.hidden = true;
  missionPlay.hidden = false;
  document.body.classList.add("is-immersive-round");
  window.scrollTo(0, 0);
  document.querySelector("#mission-question-title").textContent = mission.title;
  document.querySelector("#results-mission-label").textContent = getMissionMapLabel(mission);
  renderMissionQuestion();
}

function renderExamChart(question) {
  const chart = document.querySelector("#exam-chart");
  const rows = document.querySelector("#exam-chart-rows");
  const chartRows = question.chartRows || [];
  chart.hidden = chartRows.length === 0;
  rows.replaceChildren();
  if (!chartRows.length) return;
  document.querySelector("#exam-chart-title").textContent = question.chartTitle || "Survey results";
  const highestValue = Math.max(...chartRows.map((row) => row.value));
  chartRows.forEach((row) => {
    const listItem = document.createElement("li");
    const label = document.createElement("span");
    label.className = "exam-chart-label";
    label.lang = "ko";
    label.textContent = row.label;
    const track = document.createElement("span");
    track.className = "exam-chart-track";
    track.setAttribute("aria-hidden", "true");
    const bar = document.createElement("span");
    bar.className = "exam-chart-bar";
    bar.style.width = `${Math.round((row.value / highestValue) * 100)}%`;
    track.append(bar);
    const value = document.createElement("span");
    value.className = "exam-chart-value";
    value.textContent = `${row.value}%`;
    listItem.append(label, track, value);
    rows.append(listItem);
  });
}

function renderMissionQuestion() {
  silence();
  if (!missionSession) return;
  const isExam = missionSession.mode === "exam";
  const question = missionSession.items[missionSession.index];
  const item = isExam ? vocabulary.find((candidate) => candidate.id === question.focusWordId) : question;
  const example = isExam ? null : getMissionExample(item);
  const position = missionSession.index + 1;
  const schedule = ["meaning", "reverse", "cloze", "reverse", "meaning"];
  const clozeWord = isExam ? "" : findKoreanWordForm(item, example.korean);
  const clozeAvailable = Boolean(clozeWord);
  const requestedType = schedule[missionSession.index % schedule.length];
  const questionType = isExam ? "exam" : requestedType === "cloze" && !clozeAvailable ? "reverse" : requestedType;
  missionSession.questionType = questionType;
  document.querySelector("#question-count").textContent = `${position} / ${missionSession.items.length}`;
  const progressDots = document.querySelector("#mission-step-dots");
  progressDots.setAttribute("aria-valuemax", String(missionSession.items.length));
  progressDots.setAttribute("aria-valuenow", String(position));
  progressDots.replaceChildren(...missionSession.items.map((_, index) => {
    const dot = document.createElement("span");
    dot.className = `mission-step-dot${index < position ? " is-complete" : ""}`;
    dot.setAttribute("aria-hidden", "true");
    return dot;
  }));
  document.querySelector("#question-level").textContent = `TOPIK ${isExam ? question.level : item.level}`;
  const questionWord = document.querySelector("#question-word");
  const questionExample = document.querySelector("#question-example");
  const questionTranslation = document.querySelector("#question-translation");
  const romanization = document.querySelector("#question-romanization");
  const prompt = document.querySelector("#question-prompt");
  const stageLabel = document.querySelector("#question-stage-label");
  const exampleBlock = document.querySelector(".question-sentence-block");
  const examBlock = document.querySelector("#exam-question-block");
  const progress = item ? wordProgress[item.id] : null;
  stageLabel.textContent = isExam ? question.skill : progress?.needsPractice ? "ANOTHER LOOK" : progress?.attempts ? "QUICK REVIEW" : "NEW WORD";
  questionWord.hidden = isExam;
  romanization.hidden = isExam;
  exampleBlock.hidden = isExam;
  examBlock.hidden = !isExam;
  if (isExam) {
    questionWord.textContent = "";
    questionWord.classList.remove("is-english");
    romanization.textContent = "";
    prompt.textContent = question.prompt;
    const passage = document.querySelector("#exam-passage");
    passage.textContent = question.passage || "";
    passage.hidden = !question.passage;
    renderExamChart(question);
    const translation = document.querySelector("#exam-translation");
    translation.textContent = question.translation || "";
    translation.hidden = true;
    questionTranslation.hidden = true;
  } else if (questionType === "meaning") {
    questionWord.textContent = item.form;
    questionWord.lang = "ko";
    questionWord.classList.remove("is-english");
    romanization.textContent = item.romanization;
    romanization.hidden = false;
    questionTranslation.hidden = false;
    prompt.textContent = "What does it mean?";
    questionExample.textContent = example.korean;
    questionExample.lang = "ko";
    questionExample.classList.remove("is-english");
    questionTranslation.textContent = example.translation;
  } else if (questionType === "reverse") {
    questionWord.textContent = item.meaning;
    questionWord.lang = "en";
    questionWord.classList.add("is-english");
    romanization.textContent = "";
    romanization.hidden = true;
    questionTranslation.hidden = true;
    prompt.textContent = "Which Korean word matches this meaning?";
    questionExample.textContent = example.translation;
    questionExample.lang = "en";
    questionExample.classList.add("is-english");
  } else {
    questionWord.textContent = item.meaning;
    questionWord.lang = "en";
    questionWord.classList.add("is-english");
    romanization.textContent = "";
    romanization.hidden = true;
    questionTranslation.hidden = false;
    prompt.textContent = clozeWord === item.form ? "Fill the blank with the right word." : "Which dictionary form is hidden?";
    questionExample.textContent = example.korean.replace(clozeWord, "＿＿＿");
    questionExample.lang = "ko";
    questionExample.classList.remove("is-english");
    questionTranslation.textContent = example.translation;
  }

  const sound = isExam ? (question.passage || question.chartTitle) : questionType === "meaning" ? item.form : "";
  document.querySelector("#classic-card .clip-controls")?.remove();
  if (sound) {
    stageLabel.parentElement.after(controls(sound));
    if (settings.auto && (!isExam || question.passage)) play(sound);
  }
  const options = isExam
    ? question.choices.map((choice) => ({ id: choice.id, label: choice.text }))
    : makeAnswerOptions(item, questionType);
  missionSession.options = options;
  missionSession.answered = false;
  const optionContainer = document.querySelector("#answer-options");
  optionContainer.setAttribute("aria-label", isExam ? "Choose the best answer" : questionType === "meaning" ? "Choose the word meaning" : "Choose the Korean word");
  optionContainer.replaceChildren(...options.map((option) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    if (isExam || questionType !== "meaning") button.classList.add("is-korean");
    button.type = "button";
    button.dataset.choiceId = option.id;
    button.setAttribute("aria-pressed", "false");
    const label = document.createElement("span");
    label.textContent = option.label;
    label.lang = isExam || questionType !== "meaning" ? "ko" : "en";
    button.append(label);
    return button;
  }));
  numberChoices(optionContainer);

  const feedback = document.querySelector("#answer-feedback");
  feedback.hidden = true;
  feedback.classList.remove("is-incorrect");
  document.querySelector("#feedback-title").textContent = "";
  document.querySelector("#feedback-copy").textContent = "";
  document.querySelector("#feedback-translation").textContent = "";
  const next = document.querySelector("#next-question");
  next.disabled = true;
  next.textContent = "Choose an answer";
  window.scrollTo(0, 0);
}

function recordWordAnswer(item, isCorrect, grade = isCorrect ? "good" : "again", spoken = false) {
  const previous = wordProgress[item.id] || {};
  const deviceId = getSyncDeviceId();
  const devices = getWordDeviceRecords(previous);
  const current = devices[deviceId] || {};
  const now = Math.max(Date.now(), (previous.lastPracticedAt || 0) + 1);
  devices[deviceId] = {
    attempts:(current.attempts || 0) + 1,
    correct:(current.correct || 0) + Number(isCorrect),
    misses:(current.misses || 0) + Number(!isCorrect),
    needsPractice:!isCorrect,
    correctReviews:isCorrect ? (previous.correctReviews || 0)+1 : 0,
    lastPracticedAt:now, saidAt:spoken ? now : current.saidAt || 0,
    ...schedule(previous,grade,now)
  };
  wordProgress[item.id] = aggregateWordDeviceRecords(devices);
  persistWordProgress();
}

function collectProgressSnapshot() {
  const saved = { grammar: { ...savedSyncState.grammar }, vocabulary: { ...savedSyncState.vocabulary } };
  for (const mode of Object.keys(savedByMode)) {
    for (const id of savedByMode[mode]) {
      if (!saved[mode][id]) saved[mode][id] = { saved: true, updatedAt: 0 };
    }
  }
  const wordMap = {};
  for (const [id, progress] of Object.entries(wordProgress)) {
    if (catalog.has(id)) wordMap[id] = { devices: getWordDeviceRecords(progress) };
  }
  return {
    version: 1,
    routeStamps: [...routeStamps],
    completedGrammarIds: [...completedGrammarIds],
    wordProgress: wordMap,
    saved,
    preferences: {
      theme: { ...preferenceSyncState.theme, value: themePreference },
      koreanTextSize: { ...preferenceSyncState.koreanTextSize, value: koreanTextLarge ? "large" : "standard" }
    }
  };
}

function applySyncedProgress(progress) {
  if (!progress) return;
  applyingSyncedProgress = true;
  const merged = mergeProgressSnapshots(progress, collectProgressSnapshot());
  routeStamps = merged.routeStamps;
  completedGrammarIds = new Set(merged.completedGrammarIds);
  wordProgress = Object.fromEntries(Object.entries(merged.wordProgress).map(([id, record]) => [id, aggregateWordDeviceRecords(record.devices)]));
  for (const mode of ["grammar", "vocabulary"]) {
    savedSyncState[mode] = merged.saved[mode];
    savedByMode[mode].clear();
    for (const [id, state] of Object.entries(savedSyncState[mode])) if (state.saved) savedByMode[mode].add(id);
  }
  preferenceSyncState = merged.preferences;
  themePreference = merged.preferences.theme.value;
  koreanTextLarge = merged.preferences.koreanTextSize.value === "large";
  try {
    localStorage.setItem(routeStampsKey, JSON.stringify(routeStamps));
    localStorage.setItem(grammarProgressKey, JSON.stringify([...completedGrammarIds]));
    localStorage.setItem(wordProgressKey, JSON.stringify(wordProgress));
    localStorage.setItem(savedKeys.grammar, JSON.stringify([...savedByMode.grammar]));
    localStorage.setItem(savedKeys.vocabulary, JSON.stringify([...savedByMode.vocabulary]));
    localStorage.setItem(themePreferenceKey, themePreference);
    localStorage.setItem(koreanTextSizeKey, koreanTextLarge ? "large" : "standard");
    localStorage.setItem(savedSyncStateKey, JSON.stringify(savedSyncState));
    localStorage.setItem(preferenceSyncStateKey, JSON.stringify(preferenceSyncState));
  } catch {
    // The merged state remains available for this visit if browser storage is unavailable.
  }
  applyThemePreference();
  applyKoreanTextPreference();
  render();
  renderRouteOverview();
  renderReviewOverview();
  renderSyncStorageNotes();
  applyingSyncedProgress = false;
}

function renderSyncStorageNotes() {
  const signedIn = Boolean(syncUser);
  const savedNote = signedIn
    ? `Saved ${activeMode === "vocabulary" ? "words" : "grammar points"} sync with your Google account. Freddie topics and personal context stay on this device.`
    : `Saved ${activeMode === "vocabulary" ? "words" : "grammar points"} are stored in this browser on this device. Turn on Sync to carry them across devices.`;
  storageNote.textContent = savedNote;
  document.querySelector("#review-storage-note").textContent = signedIn
    ? "Map stamps, word and phrase reviews, and saved entries sync with your Google account. Freddie topics and personal context stay in this browser on this device."
    : "Review history and saved entries stay in this browser on this device. Freddie topics always stay here. Turn on Sync to continue progress across devices.";
  document.querySelector("#route-storage-note").textContent = signedIn
    ? "Illustrated, not to scale · finished stops glow and connect · syncing across your devices"
    : "Illustrated, not to scale · finished stops glow and connect · saved on this device";
  document.querySelector("#install-storage-note").textContent = signedIn
    ? "Your guide stays available offline on this device. Map progress, reviews, saved entries, text size, and theme sync. Freddie topics stay here."
    : "Saved grammar, words, and Freddie topics stay in this browser on this device. Turn on Sync to continue progress elsewhere; offline study still works without an account.";
}

function renderSyncDialog() {
  const connected = Boolean(syncUser);
  const connectButton = document.querySelector("#sync-connect");
  document.querySelector("#sync-offline-panel").hidden = connected;
  document.querySelector("#sync-connected-panel").hidden = !connected;
  document.querySelector("#sync-not-now").hidden = connected;
  syncDialog.setAttribute("aria-labelledby", connected ? "sync-connected-title" : "sync-title");
  const paused = connected && (syncState === "error" || !navigator.onLine);
  const active = connected && syncConfirmed && !paused;
  syncButton.classList.toggle("is-connected", active);
  syncButton.classList.toggle("is-paused", paused);
  syncButton.querySelector("span").textContent = paused ? "Paused" : active ? "On" : connected ? "Saving" : "Sync";
  syncButton.title = paused ? "Sync paused. Check account sync" : active ? "Sync is on. Manage account sync" : "Sync progress across devices";
  syncButton.setAttribute("aria-label", syncButton.title);
  connectButton.disabled = !isFirebaseConfigured || !!syncInitPromise || signingIn || !navigator.onLine;
  connectButton.querySelector("span:nth-child(2)").textContent = !navigator.onLine ? "Offline" : signingIn ?
    "Waiting for Google…" : syncInitPromise ? "Preparing Google…" : syncUnsubscribe ? "Continue with Google" : "Retry connection";
  document.querySelector("#sync-now").disabled = syncState === "syncing" || !navigator.onLine;
  const note = document.querySelector("#google-note");
  note.textContent = syncMessage || "Google will open in a separate window. Return here to confirm your first sync.";
  note.hidden = connected;
  if (connected) {
    document.querySelector("#sync-account-label").textContent = syncUser.displayName || syncUser.email || "Connected with Google";
  }
  const liveStatus = document.querySelector("#sync-live-status");
  liveStatus.textContent = syncMessage;
  liveStatus.hidden = !connected || !syncMessage;
  renderSyncStorageNotes();
}

function setSyncStatus(title, copy, state = "ready", message = "") {
  syncState = state;
  const card = document.querySelector(".sync-status-card");
  card.classList.toggle("is-syncing", state === "syncing");
  card.classList.toggle("is-error", state === "error");
  document.querySelector("#sync-status-title").textContent = title;
  document.querySelector("#sync-status-copy").textContent = copy;
  syncMessage = message;
  renderSyncDialog();
}

function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (!value || typeof value !== "object") return JSON.stringify(value);
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
}

async function syncNow() {
  if (!syncClient || !syncUser) return;
  if (!navigator.onLine) {
    setSyncStatus("Saved on this device", "You’re offline. Progress will sync when you’re back online.", "ready", "Offline progress stays here until the connection returns.");
    return;
  }
  if (syncSavePromise) {
    syncSaveQueued = true;
    return syncSavePromise;
  }
  const uid = syncUser.uid;
  const client = syncClient;
  const stillConnected = () => syncIsEnabled && syncUser?.uid === uid && syncClient === client;
  syncSavePromise = (async () => {
    setSyncStatus("Syncing your progress…", "Your offline changes are being combined with your account.", "syncing");
    const merged = await client.saveProgress(collectProgressSnapshot(), mergeProgressSnapshots, uid);
    if (!stillConnected()) return;
    applySyncedProgress(merged);
    syncConfirmed = true;
    setSyncStatus("Synced just now", "Your progress is up to date across your devices.", "ready");
  })();
  try {
    await syncSavePromise;
  } catch (error) {
    if (!stillConnected()) return;
    const message = error?.code === "permission-denied"
      ? "Your account is signed in, but the progress database rules are not ready yet."
      : "Your progress is safe on this device. We’ll try again when sync is available.";
    setSyncStatus("Sync paused", message, "error", message);
  } finally {
    syncSavePromise = null;
    if (syncSaveQueued) {
      syncSaveQueued = false;
      syncNow();
    }
  }
}

function googleError(error) {
  const messages = {
    "auth/popup-blocked": "Your browser blocked Google. Allow pop-ups for this site, then tap Continue with Google again.",
    "auth/popup-closed-by-user": "The Google window closed before sign-in finished. Tap Continue with Google to try again.",
    "auth/cancelled-popup-request": "Sign-in was interrupted. Please try again.",
    "auth/unauthorized-domain": "This address isn’t enabled for Google sign-in. Open Chingu on its GitHub Pages site.",
    "auth/operation-not-allowed": "Google sign-in is disabled for this project.",
    "auth/web-storage-unsupported": "This browser can’t save your sign-in. Try a regular Safari or Chrome tab.",
    "auth/network-request-failed": "Google couldn’t connect. Check your internet connection and try again.",
    "auth/invalid-api-key": "Google couldn’t verify this app’s configuration."
  };
  return messages[error?.code] || "Couldn’t reach Google sign-in. Check your connection and retry. Your progress stays on this device.";
}

function initializeProgressSync() {
  if (syncInitPromise) return syncInitPromise;
  if (!navigator.onLine || !isFirebaseConfigured || syncUnsubscribe) return;
  syncMessage = "";
  syncInitPromise = (async () => {
    const {createFirebaseSync} = await import("./firebase-sync.js");
    const client = createFirebaseSync();
    syncClient = client;
    syncUnsubscribe = await client.start({
      onUser: user => {
        if (syncClient !== client) return false;
        syncConfirmed = false;
        if (!user) {
          syncUser = null;
          if (syncIsEnabled && !signingIn) syncMessage = "Sign in again to reconnect this device. Your saved progress is still here.";
          renderSyncDialog();
          return;
        }
        // Opening the dialog may prepare Firebase, but must never enable sync by itself.
        if (!syncIsEnabled && !signingIn) return false;
        let owner = "";
        try { owner = localStorage.getItem(syncOwnerKey) || ""; } catch {}
        if (owner && owner !== user.uid) {
          syncUser = null;
          syncIsEnabled = false;
          try { localStorage.setItem(syncEnabledKey,"false"); } catch {}
          syncMessage = "Please choose the Google account previously used here. Your progress hasn’t been shared with this account.";
          client.signOut().catch(() => {});
          renderSyncDialog();
          return false;
        }
        syncUser = user;
        syncIsEnabled = true;
        try {
          localStorage.setItem(syncOwnerKey,user.uid);
          localStorage.setItem(syncEnabledKey,"true");
        } catch {}
        syncNow();
        return true;
      },
      onProgress: remote => {
        if (!syncUser || syncClient !== client) return;
        const merged = mergeProgressSnapshots(remote,collectProgressSnapshot());
        applySyncedProgress(merged);
        if (stableJson(merged) !== stableJson(remote)) syncNow();
      },
      onError: error => {
        if (syncClient !== client) return;
        const message = error?.code === "permission-denied" ?
          "Your account couldn’t access its progress. Try Sync now." : "Couldn’t refresh progress. Your changes are saved here.";
        setSyncStatus("Sync paused",message,"error",message);
      }
    });
  })().catch(error => {
    syncClient = null;
    syncMessage = googleError(error);
  }).finally(() => {
    syncInitPromise = null;
    renderSyncDialog();
  });
  renderSyncDialog();
  return syncInitPromise;
}

async function connectProgressSync() {
  if (signingIn || syncInitPromise || !navigator.onLine) return;
  if (!syncUnsubscribe) return initializeProgressSync();
  signingIn = true;
  syncMessage = "Finish signing in with Google in the new window.";
  renderSyncDialog();
  try {
    await syncClient.signIn();
    // The auth observer owns the account check and first sync.
  } catch (error) {
    if (!syncUser) syncMessage = googleError(error);
  } finally {
    signingIn = false;
    renderSyncDialog();
  }
}

syncButton.addEventListener("click", () => {
  if (!navigator.onLine && !syncUser) syncMessage = "Connect to the internet to sign in. Your progress is saved here.";
  renderSyncDialog();
  syncDialog.showModal();
  initializeProgressSync();
});
document.querySelector("#close-sync").addEventListener("click", () => syncDialog.close());
document.querySelector("#sync-not-now").addEventListener("click", () => syncDialog.close());
document.querySelector("#sync-connect").addEventListener("click", connectProgressSync);
document.querySelector("#sync-now").addEventListener("click", syncNow);
document.querySelector("#sync-sign-out").addEventListener("click", async () => {
  try {
    if (navigator.onLine) await syncNow();
    syncIsEnabled = false;
    syncUser = null;
    try { localStorage.setItem(syncEnabledKey, "false"); } catch {}
    syncConfirmed = false;
    clearTimeout(syncSaveTimer);
    if (syncUnsubscribe) syncUnsubscribe();
    syncUnsubscribe = null;
    await syncClient?.signOut();
    syncClient = null;
    setSyncStatus("Sync is off on this device", "Your Google account copy remains available when you sign in again.", "ready", "This device keeps its local study data and still works offline.");
  } catch {
    syncIsEnabled = false;
    syncUser = null;
    try { localStorage.setItem(syncEnabledKey, "false"); } catch {}
    await syncClient?.signOut().catch(() => {});
    syncClient = null;
    renderSyncDialog();
  }
});

window.addEventListener("online", () => {
  if (syncUser) syncNow();
  else if (syncIsEnabled || syncDialog.open) {
    syncMessage = "";
    initializeProgressSync();
    renderSyncDialog();
  }
});
window.addEventListener("offline", () => {
  if (syncUser) setSyncStatus("Saved on this device", "You’re offline. Progress will sync when you’re back online.", "ready");
  else renderSyncDialog();
});

function answerQuestion(selectedId) {
  if (!missionSession || missionSession.answered) return;
  const isExam = missionSession.mode === "exam";
  const question = missionSession.items[missionSession.index];
  const item = isExam ? vocabulary.find((candidate) => candidate.id === question.focusWordId) : question;
  const example = item ? getMissionExample(item) : null;
  const correctChoice = isExam ? question.choices.find((choice) => choice.id === question.correctChoiceId) : null;
  const isCorrect = isExam ? selectedId === question.correctChoiceId : selectedId === item.id;
  missionSession.answered = true;
  if (isCorrect) missionSession.correctCount += 1;
  if (item) recordWordAnswer(item, isCorrect);

  effect(isCorrect ? "good" : "again");
  document.querySelectorAll("#classic-card .answer-option").forEach((button) => {
    const isAnswer = button.dataset.choiceId === (isExam ? question.correctChoiceId : item.id);
    const wasSelected = button.dataset.choiceId === selectedId;
    button.disabled = true;
    button.setAttribute("aria-pressed", String(wasSelected));
    if (isAnswer) {
      button.classList.add("is-correct");
      const mark = document.createElement("span");
      mark.className = "choice-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "✓";
      button.append(mark);
    } else if (wasSelected) {
      button.classList.add("is-incorrect");
      const mark = document.createElement("span");
      mark.className = "choice-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "↺";
      button.append(mark);
    }
  });

  const feedback = document.querySelector("#answer-feedback");
  feedback.hidden = false;
  feedback.classList.toggle("is-incorrect", !isCorrect);
  feedback.querySelector(".feedback-mascot").src = isCorrect ? "./assets/tiger-cheer.svg" : "./assets/tiger-think.svg";
  const updatedProgress = item ? wordProgress[item.id] : null;
  document.querySelector("#feedback-title").textContent = isCorrect ? "정답이에요!" : "Let’s try that one again.";
  if (isExam) {
    const reviewMessage = item && updatedProgress.needsPractice
      ? ` ${item.form} will come back for practice.`
      : "";
    document.querySelector("#feedback-copy").textContent = `${question.explanation}${reviewMessage}`;
    document.querySelector("#feedback-translation").textContent = correctChoice?.translation ? `Best answer: ${correctChoice.translation}` : "";
    const translation = document.querySelector("#exam-translation");
    translation.hidden = !question.translation;
    document.querySelector("#question-translation").hidden = true;
  } else {
    const answerMeaning = `${item.form} means “${item.meaning}.”${item.note ? ` ${item.note}` : ""}`;
    document.querySelector("#feedback-copy").textContent = isCorrect
      ? `That’s right! ${answerMeaning}`
      : `${answerMeaning} It’ll return for another look.`;
    document.querySelector("#feedback-translation").textContent = `In this sentence: ${example.translation}`;
    const questionExample = document.querySelector("#question-example");
    questionExample.lang = "ko";
    questionExample.classList.remove("is-english");
    showKoreanSentence(questionExample, example.korean, item);
    const questionTranslation = document.querySelector("#question-translation");
    questionTranslation.textContent = example.translation;
    questionTranslation.hidden = false;
  }
  const responseAudio = isExam ? correctChoice?.text : example?.korean;
  feedback.querySelector(".sound")?.remove();
  if (responseAudio) feedback.append(soundButton(responseAudio,"Listen"));
  const next = document.querySelector("#next-question");
  next.disabled = false;
  next.textContent = missionSession.index === missionSession.items.length - 1 ? "See your round" : isExam ? "Next question →" : "Next word →";
}

function makeResultsWord(item) {
  const row = makeProgressWord(item);
  const status = document.createElement("span");
  status.textContent = "Ready for review";
  row.append(status);
  return row;
}

function finishMixedResults(mission) {
  const {items,missed,title,correctCount,xp,review} = missionSession;
  const graded = items.filter(q => q.type !== "say-it").length;
  const due = reviewIds(wordProgress).length;
  const label = document.querySelector("#results-mission-label");
  label.textContent = mission ? getMissionMapLabel(mission) : title;
  document.querySelector("#results-score").textContent = (graded ? correctCount + " of " + graded + " correct" : "Speaking practice complete") + " · +" + xp + " XP";
  document.querySelector("#results-summary").textContent = due ? due + " ready for review. You can try them now or come back later." : "All caught up. Your next review will appear in Play.";
  document.querySelector("#results-review-title").textContent = missed.length ? "Another look" : "Say it once more";
  const list = document.querySelector("#results-due-list");
  list.hidden = !missed.length;
  list.classList.add("mixed-misses");
  list.replaceChildren(...missed.map(q => {
    const row = makeProgressWord(q.item);
    row.append(soundButton(korean(q.item)));
    return row;
  }));
  document.querySelector("#results-helpful-example").hidden = true;
  const extra = document.createElement("div");
  extra.id = "round-lines";
  const lines = new Map();
  for (const q of items) {
    const line = q.example || (q.type === "staff-says" ? q.item : q.item.form ? getMissionExample(q.item) : {korean:q.line,translation:q.translation});
    if (q.type !== "price" && !q.item.listenOnly) lines.set(line.korean,line);
  }
  for (const example of (lines.size ? [...lines.values()].slice(-2) : [items[0].item])) {
    const text = example.korean || example.form;
    const row = document.createElement("div");
    const ko = document.createElement("p");
    ko.className = "talk-line";
    sentence(ko,text);
    const en = document.createElement("p");
    en.className = "talk-caption";
    en.textContent = example.translation || example.meaning;
    row.append(ko,en,listenRow(text));
    extra.append(row);
  }
  list.after(extra);
  const action = due ? "Review now" : mission?.everyday ? "Next conversation" : review === "set" ? "More words" : review ? "Two-minute warm-up" : "Next stop";
  setArrowButtonLabel(document.querySelector("#play-again"), action);
}

function finishMission() {
  if (!missionSession) return;
  const mission = routeMissions.find((candidate) => candidate.id === missionSession.missionId);
  const currentMap = mapChapters.find((chapter) => chapter.missionIds.includes(mission?.id));
  silence();
  const mixed = missionSession.mode === "talk";
  const xp = mixed ? missionSession.xp : 10 * missionSession.correctCount;
  complete(mission?.id || missionSession.review, xp);
  effect("done");
  document.querySelector("#round-lines")?.remove();
  document.querySelector("#results-due-list").classList.remove("mixed-misses");
  document.querySelector("#results-helpful-example").hidden = false;
  const stamp = document.querySelector("#results-stamp");
  stamp.hidden = !mission;
  const personal = Boolean(mission?.everyday);
  stamp.querySelector(".stamp-postage span").textContent = personal ? "CHINGU" : "SEOUL";
  document.querySelector(".results-hero").classList.toggle("personal-round",personal);
  document.querySelector("#return-practice-home").textContent = personal ? "Back to conversations" : "Back to route";
  const stampEarned = Boolean(mission && !routeStamps.includes(mission.id));
  stamp.classList.toggle("fresh",stampEarned);
  if (stampEarned) {
    routeStamps.push(mission.id);
    persistRouteStamps();
  }
  practiceStage = "results";
  missionPlay.hidden = true;
  practiceHome.hidden = true;
  missionResults.hidden = false;
  if (!mission) {
    finishMixedResults(null);
    renderPracticeHome();
    window.scrollTo(0,0);
    return;
  }
  const dueItems = getNeedsPracticeItems();
  const total = missionSession.items.length;
  document.querySelector("#results-score").textContent = `${missionSession.correctCount} of ${total} correct · +${xp} XP`;
  document.querySelector("#results-mission-label").textContent = getMissionMapLabel(mission);
  document.querySelector("#results-stamp-kicker").textContent = stampEarned ? "YOU EARNED A STAMP" : "STAMP COLLECTED";
  document.querySelector("#results-stamp-name").textContent = mission?.location || "Seoul";
  document.querySelector("#results-stamp-meta").textContent = getMissionMapLabel(mission);
  if (currentMap) {
    const mapImage = document.querySelector("#results-stamp .stamp-postage img");
    mapImage.src = currentMap.image.replace(".jpg", ".webp");
    mapImage.onerror = () => { mapImage.onerror = null; mapImage.src = currentMap.image; };
    document.querySelector(".results-hero").style.setProperty("--results-map-art", `url("${mapImage.src}")`);
  } else {
    document.querySelector("#results-stamp .stamp-postage img").src = personal ? "./assets/tiger-cheer.svg" : "./assets/seoul-route-map.webp";
    document.querySelector(".results-hero").style.removeProperty("--results-map-art");
  }
  if (mixed) {
    finishMixedResults(mission);
    renderPracticeHome();
    window.scrollTo(0,0);
    return;
  }
  document.querySelector("#results-due-list").replaceChildren(...dueItems.slice(0, 8).map(makeResultsWord));
  document.querySelector("#results-due-list").hidden = dueItems.length === 0;
  document.querySelector("#results-review-title").textContent = dueItems.length ? "These words need another look" : "All clear for now";
  const firstItem = missionSession.items[0];
  const firstHelpfulWord = missionSession.mode === "exam"
    ? vocabulary.find((item) => item.id === firstItem.focusWordId)
    : firstItem;
  const helpfulItem = dueItems[0] || firstHelpfulWord || vocabulary[0];
  const helpfulExample = getMissionExample(helpfulItem);
  const resultKo = document.querySelector("#results-example-korean");
  sentence(resultKo,helpfulExample.korean);
  resultKo.append(soundButton(helpfulExample.korean));
  document.querySelector("#results-example-translation").textContent = helpfulExample.translation;
  const summary = document.querySelector("#results-summary");
  const nextMission = getSuggestedMission();
  const examMissions = getMissionsByDifficulty(routeMissions.filter(mission => mission.questions));
  const nextExamMission = examMissions.find((candidate) => !routeStamps.includes(candidate.id));
  const currentMapComplete = currentMap && getMapMissions(currentMap.id).every((candidate) => routeStamps.includes(candidate.id));
  if (dueItems.length) {
    summary.textContent = `${dueItems.length} ${dueItems.length === 1 ? "word needs" : "words need"} another look. Recall a word to schedule it for later.`;
    setArrowButtonLabel(document.querySelector("#play-again"), "Review these words");
  } else if (currentMapComplete) {
    summary.textContent = `That was the last stop on ${currentMap.title}. Choose another map when you’re ready.`;
    setArrowButtonLabel(document.querySelector("#play-again"), "Replay first stop");
  } else if (mission?.questions?.length && nextExamMission) {
    summary.textContent = `Next exam set: ${nextExamMission.location}. Your illustrated maps are always open too.`;
    setArrowButtonLabel(document.querySelector("#play-again"), "Start next exam set");
  } else {
    summary.textContent = routeStamps.length === routeMissions.length
      ? "Every stamp is yours. Pick a favorite round and go again."
      : `Next stop: ${nextMission.location}. Keep your Korean day going.`;
    setArrowButtonLabel(document.querySelector("#play-again"), routeStamps.length === routeMissions.length ? "Play another round" : "Start next round");
  }
  document.querySelector("#results-helpful-example").classList.toggle("has-due-words", dueItems.length > 0);
  renderPracticeHome();
  window.scrollTo(0, 0);
}

function returnToPracticeHome() {
  silence();
  missionSession = null;
  practiceStage = "home";
  document.body.classList.remove("is-immersive-round");
  missionPlay.hidden = true;
  missionResults.hidden = true;
  practiceHome.hidden = false;
  renderPracticeHome();
  window.scrollTo(0, 0);
}

function saveFreddieContexts(contexts) {
  freddieContexts = contexts.filter((context) => Object.hasOwn(contextLabels, context));
  try {
    localStorage.setItem(freddieContextKey, JSON.stringify(freddieContexts));
  } catch {
    // The current round can still use these choices if browser storage is unavailable.
  }
  updateFreddieContextSummary();
  renderRouteOverview();
}

function syncContextDialog() {
  document.querySelectorAll("#context-options input[type='checkbox']").forEach((input) => {
    input.checked = freddieContexts.includes(input.value);
  });
}

function toggleSaved(id, mode = activeMode) {
  const saved = savedByMode[mode];
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  savedSyncState[mode][id] = { saved: saved.has(id), updatedAt: Date.now() };
  persistSaved(mode);
  render();
  if (mode === "grammar") updateDetailSaveButton();
  else updateWordSaveButton();
}

function updateDetailSaveButton() {
  const item = grammar.find((entry) => entry.id === currentGrammarId);
  if (!item) return;
  const isSaved = savedByMode.grammar.has(item.id);
  const button = document.querySelector("#detail-save");
  button.classList.toggle("is-saved", isSaved);
  button.setAttribute("aria-label", isSaved ? "Remove from saved grammar" : "Save grammar point");
  button.setAttribute("aria-pressed", String(isSaved));
  button.innerHTML = bookmarkIcon;
}

function updateWordSaveButton() {
  const item = allWords.find((entry) => entry.id === currentWordId);
  if (!item) return;
  const isSaved = savedByMode.vocabulary.has(item.id);
  const button = document.querySelector("#word-save");
  button.classList.toggle("is-saved", isSaved);
  button.setAttribute("aria-label", isSaved ? "Remove from saved words" : "Save word");
  button.setAttribute("aria-pressed", String(isSaved));
  button.innerHTML = bookmarkIcon;
}

function renderGrammarStep(item) {
  const pathItems = getGrammarPathItems(item.level);
  const position = pathItems.findIndex((candidate) => candidate.id === item.id);
  if (position < 0 || pathItems.length === 0) return;
  const nextItem = pathItems[position + 1];
  const step = position + 1;
  document.querySelector("#grammar-step-level").textContent = `TOPIK ${item.level} PATH`;
  document.querySelector("#grammar-step-count").textContent = `Pattern ${step} of ${pathItems.length}`;
  document.querySelector("#grammar-step-fill").style.width = `${(step / pathItems.length) * 100}%`;
  const progress = document.querySelector("#grammar-step-progress");
  progress.setAttribute("aria-valuemax", String(pathItems.length));
  progress.setAttribute("aria-valuenow", String(step));
  document.querySelector("#grammar-next-hint").textContent = nextItem
    ? `Next: ${nextItem.form}`
    : `End of TOPIK ${item.level} · review any pattern when you’re ready`;
  document.querySelector("#continue-grammar").innerHTML = nextItem
    ? 'I understand · next pattern <span aria-hidden="true">→</span>'
    : `Finish TOPIK ${item.level} <span aria-hidden="true">✓</span>`;
}

function continueGrammarPath() {
  const item = grammar.find((candidate) => candidate.id === currentGrammarId);
  if (!item) return;
  const pathItems = getGrammarPathItems(item.level);
  const position = pathItems.findIndex((candidate) => candidate.id === item.id);
  if (position < 0) return;
  completedGrammarIds.add(item.id);
  persistGrammarProgress();
  render();
  const nextItem = pathItems[position + 1];
  if (nextItem) openDetail(nextItem.id);
  else detailDialog.close();
}

function renderDetailExamples(item) {
  silence();
  const standardExamples = item.examples || [{ korean: item.example, translation: item.translation }];
  const examples = freddieMode && freddieGrammarExamples[item.id] ? [freddieGrammarExamples[item.id]] : standardExamples;
  const visibleExamples = freddieMode || detailExamplesExpanded ? examples : examples.slice(0, 2);
  detailExamples.replaceChildren(...visibleExamples.map((example, index) => {
    const row = document.createElement("li");
    row.className = "example-item";
    const number = document.createElement("span");
    number.className = "example-index";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");
    const copy = document.createElement("div");
    copy.className = "example-copy";
    const korean = document.createElement("p");
    korean.className = "example-korean";
    korean.lang = "ko";
    sentence(korean, example.korean);
    const translation = document.createElement("p");
    translation.className = "example-translation";
    translation.textContent = example.translation;
    copy.append(korean, translation, listenRow(example.korean));
    row.append(number, copy);
    return row;
  }));
  examplesCount.textContent = freddieMode ? "Everyday example" : `${examples.length} examples`;
  examplesToggle.hidden = freddieMode || examples.length <= 2;
  examplesToggle.setAttribute("aria-expanded", String(detailExamplesExpanded));
  examplesToggle.textContent = detailExamplesExpanded ? "Show fewer examples" : `Show ${examples.length - 2} more example${examples.length - 2 === 1 ? "" : "s"}`;
}

function renderWordExample(item) {
  silence();
  const example = freddieMode && freddieVocabularyExamples[item.id]
    ? freddieVocabularyExamples[item.id]
    : { korean: item.example, translation: item.translation };
  const korean = document.querySelector("#word-example");
  sentence(korean, example.korean);
  document.querySelector("#word-listen").replaceChildren(listenRow(example.korean));
  korean.lang = "ko";
  document.querySelector("#word-translation").textContent = example.translation;
  document.querySelector("#word-example-count").textContent = freddieMode ? "Everyday example" : "Example";
}

function syncFreddieToggles() {
  freddieToggleButtons.forEach((button) => {
    button.classList.toggle("is-active", freddieMode);
    button.setAttribute("aria-pressed", String(freddieMode));
    const state = button.querySelector(".freddie-state");
    if (state) state.textContent = freddieMode ? "On" : "Off";
  });
}

function openDetail(id) {
  const item = grammar.find((entry) => entry.id === id);
  if (!item) return;
  currentGrammarId = id;
  detailDialog.dataset.level = String(item.level);
  document.querySelector("#detail-level").textContent = `TOPIK ${item.level}`;
  document.querySelector("#detail-category").textContent = item.category;
  const form = document.querySelector("#detail-form");
  form.textContent = item.form;
  form.lang = "ko";
  document.querySelector("#detail-meaning").textContent = item.meaning;
  document.querySelector("#detail-connection").textContent = item.connection;
  detailExamplesExpanded = false;
  renderDetailExamples(item);
  document.querySelector("#detail-note").textContent = item.note;
  renderGrammarStep(item);
  updateDetailSaveButton();
  detailDialog.showModal();
}

function openWordDetail(id) {
  const item = allWords.find((entry) => entry.id === id);
  if (!item) return;
  currentWordId = id;
  wordDialog.dataset.level = String(item.level);
  document.querySelector("#word-level").textContent = `TOPIK ${item.level}`;
  document.querySelector("#word-category").textContent = item.category.toUpperCase();
  const form = document.querySelector("#word-form");
  form.textContent = item.form;
  form.lang = "ko";
  form.append(soundButton(item.form));
  document.querySelector("#word-pronunciation").textContent = item.romanization;
  document.querySelector("#word-meaning").textContent = item.meaning;
  document.querySelector("#word-type").textContent = item.partOfSpeech;
  renderWordExample(item);
  const note = document.querySelector("#word-note");
  note.textContent = item.note || "";
  note.parentElement.hidden = !item.note;
  updateWordSaveButton();
  syncFreddieToggles();
  wordDialog.showModal();
}

function switchStudyView(view) {
  silence();
  activeView = view;
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    const active = tab.dataset.view === view;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  const showPractice = view === "practice";
  intro.hidden = showPractice;
  renderGrammarPath();
  document.querySelector("#library").hidden = showPractice;
  practiceView.hidden = !showPractice;
  if (showPractice && practiceStage === "home") renderPracticeHome();
}

document.querySelectorAll(".mode-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    if (view === "grammar" || view === "vocabulary") {
      activeMode = view;
      savedOnly = false;
      activeCategory = "all";
      syncTopicFilters();
      render();
    }
    switchStudyView(view);
  });
});

document.querySelector("#map-chapter-picker").addEventListener("click", (event) => {
  const button = event.target.closest("[data-map-id]");
  if (!button) return;
  activeMapId = button.dataset.mapId;
  persistActiveMapId();
  renderRouteOverview();
});
document.querySelector("#route-stops").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mission-id]");
  if (button) startMission(button.dataset.missionId);
});
document.querySelector("#bonus-mission-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mission-id]");
  if (button) startMission(button.dataset.missionId);
});
document.querySelector("#start-mission").addEventListener("click", () => startMission(getSuggestedMission().id));
document.querySelector("#leave-mission").addEventListener("click", returnToPracticeHome);
document.querySelector("#next-question").addEventListener("click", () => {
  if (!missionSession || !missionSession.answered) return;
  if (missionSession.index === missionSession.items.length - 1) {
    finishMission();
    return;
  }
  missionSession.index += 1;
  renderMissionQuestion();
});
document.querySelector("#answer-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-choice-id]");
  if (button) answerQuestion(button.dataset.choiceId);
});
document.querySelector("#play-again").addEventListener("click", () => {
  if (missionSession?.mode === "talk") {
    if (reviewIds(wordProgress).length) return startReview("due");
    const next = nextEveryday(missionSession.missionId);
    if (next) {
      chooseScene(next.id);
      return startMission(next.id,true);
    }
    if (missionSession.review === "set") return beginMixed(wordSet(getVisibleItems(),getMissionExample),null,"set");
    if (missionSession.review) return startReview("warm");
    return startMission(getSuggestedMission().id);
  }
  const examMissions = getMissionsByDifficulty(routeMissions.filter(mission => mission.questions));
  const nextExamMission = examMissions.find((candidate) => !routeStamps.includes(candidate.id));
  const missionId = getNeedsPracticeItems().length
    ? missionSession?.missionId
    : missionSession?.mode === "exam" && nextExamMission
      ? nextExamMission.id
      : getSuggestedMission().id;
  startMission(missionId);
});
document.querySelector("#return-practice-home").addEventListener("click", returnToPracticeHome);
document.querySelector("#practice-freddie-toggle").addEventListener("change", (event) => {
  practiceFreddieEnabled = event.target.checked;
  try {
    localStorage.setItem(practiceFreddieKey, String(practiceFreddieEnabled));
  } catch {
    // The preference still applies during this visit.
  }
});
document.querySelector("#edit-freddie-context").addEventListener("click", () => {
  syncContextDialog();
  contextDialog.showModal();
});
document.querySelector("#close-context-dialog").addEventListener("click", () => contextDialog.close());
document.querySelector("#clear-context-topics").addEventListener("click", () => {
  document.querySelectorAll("#context-options input[type='checkbox']").forEach((input) => { input.checked = false; });
});
document.querySelector("#save-context-topics").addEventListener("click", () => {
  const contexts = [...document.querySelectorAll("#context-options input[type='checkbox']:checked")].map((input) => input.value);
  saveFreddieContexts(contexts);
  contextDialog.close();
});

renderTopicFilters();
document.querySelectorAll(".filter-tab").forEach((button) => {
  button.addEventListener("click", () => {
    activeLevel = button.dataset.level;
    savedOnly = false;
    syncLevelFilters();
    render();
  });
});

searchInput.addEventListener("input", render);
document.querySelector("#search-form").addEventListener("submit", (event) => event.preventDefault());
clearSearch.addEventListener("click", () => { searchInput.value = ""; searchInput.focus(); render(); });
resetSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  activeLevel = "all";
  activeCategory = "all";
  if (!savedOnly || getCurrentSaved().size === 0) savedOnly = false;
  syncLevelFilters();
  syncTopicFilters();
  render();
  searchInput.focus();
});
savedToggle.addEventListener("click", () => { savedOnly = !savedOnly; render(); });
list.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    event.stopPropagation();
    toggleSaved(saveButton.dataset.save, saveButton.dataset.saveKind);
    return;
  }
  const openButton = event.target.closest("[data-open]");
  if (openButton) {
    if (openButton.dataset.kind === "vocabulary") openWordDetail(openButton.dataset.open);
    else openDetail(openButton.dataset.open);
  }
});
surpriseButton.addEventListener("click", () => {
  const options = getVisibleItems();
  if (!options.length) return;
  const item = options[Math.floor(Math.random() * options.length)];
  if (activeMode === "vocabulary") openWordDetail(item.id);
  else openDetail(item.id);
});
document.querySelector("#detail-save").addEventListener("click", () => {
  if (currentGrammarId) toggleSaved(currentGrammarId, "grammar");
});
document.querySelector("#grammar-path-start").addEventListener("click", () => {
  const level = activeLevel === "2" ? 2 : 1;
  const nextItem = getNextGrammarItem(level);
  if (nextItem) openDetail(nextItem.id);
});
document.querySelector("#continue-grammar").addEventListener("click", continueGrammarPath);
document.querySelector("#done-for-now").addEventListener("click", () => detailDialog.close());
document.querySelector("#word-save").addEventListener("click", () => {
  if (currentWordId) toggleSaved(currentWordId, "vocabulary");
});
examplesToggle.addEventListener("click", () => {
  const item = grammar.find((entry) => entry.id === currentGrammarId);
  if (!item) return;
  detailExamplesExpanded = !detailExamplesExpanded;
  renderDetailExamples(item);
});
  freddieToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      freddieMode = !freddieMode;
      detailExamplesExpanded = false;
      try {
      localStorage.setItem(freddieModeKey, String(freddieMode));
    } catch {
      // Personal examples still work for this session when storage is unavailable.
    }
    syncFreddieToggles();
    const grammarItem = grammar.find((entry) => entry.id === currentGrammarId);
    const wordItem = allWords.find((entry) => entry.id === currentWordId);
    if (detailDialog.open && grammarItem) renderDetailExamples(grammarItem);
    if (wordDialog.open && wordItem) renderWordExample(wordItem);
  });
});
document.querySelector("#close-detail").addEventListener("click", () => detailDialog.close());
document.querySelector("#close-word").addEventListener("click", () => wordDialog.close());
document.querySelector("#close-install").addEventListener("click", () => installDialog.close());
document.querySelector("#play-filter").addEventListener("click", () => {
  const items = getVisibleItems();
  if (!items.length || activeMode !== "vocabulary") return;
  switchStudyView("practice");
  beginMixed(wordSet(items,getMissionExample),null,"set");
});
setupTrip(startMission,startReview);
document.querySelector("#playing-options").addEventListener("close", () => tripHome(wordProgress,routeStamps));
const checkDownloads = setupDownloads();
document.querySelector("#install-button").addEventListener("click", () => {
  checkDownloads();
  installDialog.showModal();
});
document.querySelector("#install-now").addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.querySelector("#install-now").hidden = true;
  }
});

document.addEventListener("keydown", (event) => {
  if (activeView === "practice" && practiceStage === "play") handleRoundKey(event, missionPlay);
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  if (event.key === "Escape" && !detailDialog.open && !wordDialog.open && installDialog.open) installDialog.close();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  document.querySelector("#install-now").hidden = false;
});

function setOfflineState(label, state) {
  offlineLabel.textContent = label;
  offlineStatus.classList.toggle("is-ready", state === "ready");
  offlineStatus.classList.toggle("is-error", state === "error");
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js", { scope: "./", updateViaCache: "none" })
    .then(() => navigator.serviceWorker.ready)
    .then(() => setOfflineState("Offline-ready on this device", "ready"))
    .catch(() => setOfflineState("Open this page online on this device to save it", "error"));
} else {
  setOfflineState("Open this page online on this device to save it", "error");
}

render();
syncFreddieToggles();
renderSyncDialog();
if (syncIsEnabled && navigator.onLine) initializeProgressSync();

const fromHomeScreen = navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
if (fromHomeScreen || location.hash === "#play" || new URLSearchParams(location.search).has("play")) {
  switchStudyView("practice");
}
