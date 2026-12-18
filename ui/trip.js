import {settings, setOption, soundButton, play, controls, stop, localVoices} from "../audio.js";
import {scenes,prices} from "../phrases.js";
import {stats} from "../state/activity.js";
import {reviewIds} from "../state/review.js";

const $ = id => document.getElementById(id);
const choices = $("scene-choice");
const everyday = scenes.filter(scene => scene.everyday);
const seoul = scenes.filter(scene => !scene.everyday);
const requestedSet = new URLSearchParams(location.search).get("play");
let completed = [];

export function chooseScene(id, remember = true) {
  const isEveryday = everyday.some(scene => scene.id === id);
  const set = isEveryday ? everyday : seoul;
  $("everyday-group").setAttribute("aria-pressed",String(isEveryday));
  $("seoul-group").setAttribute("aria-pressed",String(!isEveryday));
  choices.replaceChildren(...set.map(({title,id}) => new Option((completed.includes(id) ? "✓ " : "") + title,id)));
  if (set.some(scene => scene.id === id)) choices.value = id;
  if (remember) setOption("scene", choices.value);
  caption();
}

export function nextEveryday(id) {
  const position = everyday.findIndex(s => s.id === id);
  return position < 0 ? null : everyday[(position+1) % everyday.length];
}

export function tripHome(progress,stamps) {
  const {today,streak,xp,trip} = stats(settings.departure);
  $("day-stats").textContent = [trip, streak ? streak + " day streak" : "Today", xp + " XP"].filter(Boolean).join(" · ");
  $("daily-total").textContent = Math.min(today,3) + "/3";
  $("daily-ring").style.setProperty("--progress",Math.min(today,3)*120+"deg");
  $("daily-ring").setAttribute("aria-label",today+" missions today. Goal of 3.");
  completed = stamps;
  const start = requestedSet === "freddie" ? everyday[0].id : settings.scene;
  chooseScene(choices.value || start,false);
  const due = reviewIds(progress).length;
  $("due-review").textContent = "Review now · " + due + " due";
  $("due-review").disabled = !due;
  $("quick-review").textContent = "Review " + due + " due";
  $("quick-review").hidden = !due;
  $("weak-review").disabled = !reviewIds(progress,"weak").length;
  $("said-review").disabled = !reviewIds(progress,"said").length;
}
function caption() {
  const scene = scenes.find(s => s.id === choices.value);
  const stampInfo = scene.everyday ? " · " + everyday.filter(s => completed.includes(s.id)).length + "/" + everyday.length + " stamps" : "";
  $("scene-caption").textContent = scene.description + " · 3 min" + stampInfo;
}
function show(phrase) {
  stop();
  $("show-ko").textContent = phrase.korean;
  $("show-en").textContent = phrase.translation;
  $("show-play").replaceChildren(controls(phrase.korean));
  $("show-card").showModal();
}
function drawBook() {
  const query = $("phrase-search").value.trim().normalize("NFKC").toLowerCase();
  const list = $("book-list");
  list.replaceChildren();
  const ordered = everyday.some(s => s.id === choices.value) ? [...everyday,...seoul] : scenes;
  for (const scene of [...ordered, {title:"Prices",role:"Price",lines:prices}]) {
    const lines = scene.lines || scene.pairs.flatMap(p => [p.prompt,p.answer]);
    const matches = lines.filter(line => [scene.title,scene.role,line.korean,line.translation,scene.everyday ? "Freddie’s day" : ""].join(" ").normalize("NFKC").toLowerCase().includes(query));
    if (!matches.length) continue;
    const group = document.createElement("details");
    group.open = !!query;
    const summary = document.createElement("summary");
    summary.textContent = scene.title + " · " + matches.length;
    group.append(summary);
    function fill() {
      if (group.childElementCount > 1) return;
      for (const phrase of matches) {
        const row = document.createElement("div");
        row.className = "book-row";
        const listen = document.createElement("button");
        listen.innerHTML = '<small></small><strong lang="ko"></strong><span></span>';
        listen.firstChild.textContent = (phrase.speaker === "you" ? "You" : scene.role) + (phrase.register === "casual" ? " · Casual" : phrase.register === "formal" ? " · Formal" : "") + " · Listen";
        listen.querySelector("strong").textContent = phrase.korean;
        listen.lastChild.textContent = phrase.translation;
        listen.onclick = () => play(phrase.korean,{button:listen});
        const full = document.createElement("button");
        full.className = "sub-action";
        full.textContent = "Show";
        full.setAttribute("aria-label","Show card for " + phrase.translation);
        full.onclick = () => show(phrase);
        row.append(listen,full);
        group.append(row);
      }
    }
    group.ontoggle = () => { if (group.open) fill(); };
    if (query) fill();
    list.append(group);
  }
  if (!list.children.length) list.textContent = "No phrases found. Try a place or a shorter word.";
}

export function setupTrip(start,review) {
  function switchSet(set) {
    if (set.some(s => s.id === choices.value)) return;
    chooseScene((set.find(s => !completed.includes(s.id)) || set[0]).id);
  }
  $("everyday-group").onclick = () => switchSet(everyday);
  $("seoul-group").onclick = () => switchSet(seoul);
  choices.onchange = () => {setOption("scene",choices.value); caption();};
  $("play-scene").onclick = () => start(choices.value,true);
  $("warm-up").onclick = () => review("warm");
  $("quick-review").onclick = $("due-review").onclick = () => review("due");
  $("weak-review").onclick = () => review("weak");
  $("said-review").onclick = () => review("said");
  $("book-open").onclick = () => {drawBook(); $("book").showModal();};
  $("phrase-search").oninput = drawBook;
  document.querySelectorAll("[data-close]").forEach(button => button.onclick = () => button.closest("dialog").close());
  $("talk-settings").onclick = () => {
    const recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    $("local-check").hidden = !navigator.onLine || !recognition?.available || !("processLocally" in recognition.prototype);
    const voice = $("speech-voice");
    voice.replaceChildren(new Option("Two speakers","cast"), ...localVoices().map(v => new Option(v.name,v.voiceURI)));
    if (Array.from(voice.options).some(option => option.value === settings.voice)) voice.value = settings.voice;
    $("playing-options").showModal();
  };
  $("audio-options").onclick = () => {
    $("playing-options").close();
    $("install-button").click();
  };
  document.querySelectorAll("[data-sound]").forEach(input => {
    const key = input.dataset.sound;
    const check = input.type === "checkbox";
    if (check) input.checked = settings[key];
    else input.value = settings[key] || (key === "format" ? "mixed" : "");
    input.onchange = () => setOption(key,check ? input.checked : input.value);
  });
}
