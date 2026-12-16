import { vocabulary } from "./vocabulary.js";
import { phrases, prices } from "./phrases.js";

const cacheName = "chingu-audio-v1";
const idText = new Map([...vocabulary, ...phrases, ...prices].map(item => [item.id, item.form || item.korean]));
let player;
let run = 0, objectUrl, endClip, context;
let index = {clips: {}, bytes: 0};
const ready = fetch("./audio/manifest.json").then(r => r.json()).then(data => { index = data; }).catch(() => {});
const settingsKey = "korean-chingu-sound-v2";
export const settings = { auto: true, slow: false, effects: true, listening: false, format: "mixed", voice: "cast" };
try { Object.assign(settings, JSON.parse(localStorage.getItem(settingsKey))); } catch {}
export function setOption(key, value) {
  settings[key] = value;
  try { localStorage.setItem(settingsKey, JSON.stringify(settings)); } catch {}
}
export function audioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  context ||= new AudioContext();
  if (context.state === "suspended") context.resume().catch(() => {});
  return context;
}

function path(name) { return new URL("./audio/" + name, import.meta.url).href; }
function textOf(value) { return idText.get(value) || value; }
let cachePromise;
function audioCache() {
  return cachePromise ||= globalThis.caches?.open(cacheName).catch(() => null);
}
async function getClip(name, save = false) {
  const url = path(name);
  const cache = await audioCache();
  const existing = await cache?.match(url);
  if (existing) return existing.blob();
  const response = await fetch(url);
  if (!response.ok || response.headers.get("content-type")?.startsWith("text/")) throw Error("Clip unavailable");
  const blob = await response.blob();
  if (blob.size < 400) throw Error("Incomplete audio");
  if (save) {
    if (!cache) throw Error("Storage unavailable");
    await cache.put(url, new Response(blob, {headers: {"Content-Type":"audio/mpeg"}}));
  }
  return blob;
}
const recent = new Map();
export async function clip(value, slow = false) {
  await ready;
  const entry = index.clips[textOf(value)];
  const name = slow ? entry?.slow : entry?.normal;
  if (!name) throw Error("No clip");
  if (!recent.has(name)) {
    if (recent.size >= 12) recent.delete(recent.keys().next().value);
    recent.set(name, getClip(name).catch(error => { recent.delete(name); throw error; }));
  }
  return recent.get(name);
}
export function preload(ids) { return Promise.allSettled(ids.map(id => clip(id, settings.slow))); }

export function stop() {
  run++;
  endClip?.(false);
  player?.pause();
  player?.removeAttribute("src");
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = null;
  if (speakingLocally) window.speechSynthesis?.cancel();
  speakingLocally = false;
  document.querySelectorAll(".is-speaking").forEach(el => el.classList.remove("is-speaking"));
}
let speakingLocally = false;
function start(blob) {
  player ||= new Audio();
  return new Promise(resolve => {
    const done = ok => {
      if (endClip !== done) return;
      player.onended = player.onerror = endClip = null;
      resolve(ok);
    };
    endClip = done;
    player.onended = () => done(true);
    player.onerror = () => done(false);
    objectUrl = URL.createObjectURL(blob);
    player.src = objectUrl;
    player.play().catch(() => done(false));
  });
}
export function playRecording(blob) { stop(); return start(blob); }
let hintTimer;
export function hint(message) {
  const toast = document.querySelector("#audio-message");
  (document.querySelector("dialog[open]") || document.body).append(toast);
  toast.hidden = false;
  toast.textContent = message;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}
export function localVoices() {
  return window.speechSynthesis?.getVoices().filter(v => v.lang.startsWith("ko") && v.localService) || [];
}
function localVoice(text, slow) {
  const voices = localVoices();
  if (!voices.length) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ko-KR";
  utterance.voice = voices.find(v => v.voiceURI === settings.voice) || voices[0];
  utterance.rate = slow ? 0.74 : 1;
  if (!settings.hinted) { hint("Playing with your device’s Korean voice."); setOption("hinted", true); }
  return new Promise(resolve => {
    const done = ok => { if (endClip === done) { endClip = null; resolve(ok); } };
    endClip = done;
    utterance.onend = () => done(true);
    utterance.onerror = () => done(false);
    speakingLocally = true;
    speechSynthesis.speak(utterance);
  });
}
export async function play(value, {slow = settings.slow, button, onFail} = {}) {
  stop();
  const token = run;
  button?.classList.add("is-speaking");
  let ok = false;
  if (settings.voice !== "cast" && localVoices().some(v => v.voiceURI === settings.voice)) {
    ok = await localVoice(textOf(value),slow);
    if (token !== run) return false;
  }
  if (!ok) try {
    const data = await clip(value, slow);
    if (token !== run) return false;
    ok = await start(data);
  } catch { /* Missing clips can still play through an installed Korean voice. */ }
  if (!ok && token === run) ok = await localVoice(textOf(value), slow);
  if (token !== run) return false;
  button?.classList.remove("is-speaking");
  if (!ok) {
    hint(navigator.onLine ? "Audio unavailable. Tap replay or use the text." : "Audio isn’t saved here yet. You can still read the line.");
    onFail?.();
  }
  return ok;
}

export function soundButton(value, label = "", onFail) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "sound";
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';
  if (label) button.append(label);
  button.title = "Play Korean · Tap twice for slow";
  button.setAttribute("aria-label", label || "Play Korean · tap twice for slow");
  let last = -Infinity;
  button.onclick = () => {
    const now = performance.now();
    const slow = settings.slow || now - last < 650;
    last = now;
    play(value, {slow, button, onFail});
  };
  return button;
}
export function controls(value, onFail) {
  const bar = document.createElement("div");
  bar.className = "clip-controls";
  const main = soundButton(value, "Listen", onFail);
  const slow = document.createElement("button");
  slow.type = "button";
  slow.className = "sound";
  slow.textContent = "Slow";
  slow.onclick = () => play(value, {slow: true, button: slow, onFail});
  bar.append(main, slow);
  return bar;
}

export function setupDownloads() {
  const startButton = document.querySelector("#audio-download");
  const meter = document.querySelector("#audio-progress");
  const status = document.querySelector("#audio-state");
  const pill = document.querySelector("#audio-pill");
  let busy = false;
  let pause = false;
  let names, missing;
  async function refresh() {
    await ready;
    const cache = await audioCache();
    names = Object.values(index.clips).flatMap(c => [c.normal,c.slow]).filter(Boolean);
    if (!cache || !names.length) {
      startButton.disabled = true;
      status.textContent = "Downloads unavailable in this browser. Try a regular HTTPS tab.";
      return;
    }
    const stored = new Set((await cache.keys()).map(request => request.url));
    missing = stored.size ? names.filter(name => !stored.has(path(name))) : names.slice();
    meter.max = names.length;
    meter.value = names.length - missing.length;
    meter.hidden = false;
    const complete = !missing.length && names.length === Object.keys(index.clips).length * 2;
    pill.textContent = complete ? " · Audio ready ✓" : " · Audio " + meter.value + "/" + names.length;
    status.textContent = complete ? "All clips saved on this device." :
      missing.length + " clips left · " + (index.bytes / 1e6).toFixed(1) + " MB total on this device";
    startButton.textContent = complete ? "Downloaded ✓" : meter.value ? "Resume download" : "Download audio for offline";
    startButton.disabled = !missing.length;
  }
  startButton.onclick = async () => {
    if (busy) { pause = true; return; }
    if (!missing?.length) return;
    busy = true;
    pause = false;
    startButton.textContent = "Pause";
    let failed = false;
    const queue = missing.slice();
    async function worker() {
      while (queue.length && !pause && !failed) {
        try {
          await getClip(queue.shift(), true);
          meter.value++;
          status.textContent = meter.value + " of " + names.length + " saved · Keep Chingu open";
        } catch { failed = true; }
      }
    }
    await Promise.all(Array.from({length: 5}, worker));
    busy = false;
    await refresh();
    if (failed) status.textContent = "Paused. Check your connection and available storage, then resume.";
  };
  refresh().catch(() => { status.textContent = "Storage unavailable."; });
  return () => { if (!busy) refresh().catch(() => {}); };
}
