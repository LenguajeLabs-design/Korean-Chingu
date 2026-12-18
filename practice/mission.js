import { play, preload, controls, settings, soundButton, stop } from "../audio.js";
import { silence, shadow } from "../ui/record.js";
import { sentence } from "../ui/listen.js";
import { effect } from "../ui/effects.js";
import { buildSentence } from "./questions/build.js";
import { numberChoices } from "./shortcuts.js";
import { korean } from "./catalog.js";

const $ = selector => document.querySelector(selector);
function node(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}
function line(text) {
  const el = node("p","talk-line");
  sentence(el,text);
  return el;
}
function action(text, handler, style = "sub-action") {
  const b = node("button", style, text);
  b.type = "button";
  if (b.classList.contains("next-question-button")) b.setAttribute("aria-keyshortcuts", "Enter");
  b.onclick = handler;
  return b;
}

function prompt(root, q) {
  const header = node("div","talk-meta");
  const size = $("#korean-size-toggle");
  const sizeButton = size.cloneNode(true);
  sizeButton.removeAttribute("id");
  sizeButton.onclick = () => {
    size.click();
    sizeButton.innerHTML = size.innerHTML;
    for (const name of ["aria-pressed","aria-label","title"]) sizeButton.setAttribute(name, size.getAttribute(name));
  };
  header.append(node("span","level-pill", q.stage),node("span","talk-role",q.role || (q.item.level ? "TOPIK " + q.item.level : "Your turn")),sizeButton);
  const title = node("h2","talk-title",q.title);
  title.tabIndex = -1;
  root.append(header,title);
  if (q.type === "particle") {
    const blank = node("p","talk-line",q.item.blank);
    blank.lang = "ko";
    root.append(blank,node("p","talk-caption",q.translation));
  } else if (q.type === "say-it" || q.type === "build") {
    root.append(node("p","talk-instruction",q.translation));
    if (q.type === "build") {
      root.append(controls(q.line));
      if (settings.auto) play(q.line);
    }
    return;
  } else {
    const transcript = line(q.line);
    if (q.type === "meaning" && q.item.form) transcript.classList.add("hero-word");
    const reveal = action("Show Korean", () => show());
    function show() {
      transcript.hidden = false;
      reveal.hidden = true;
    }
    const hidden = settings.listening || q.type !== "meaning";
    transcript.hidden = hidden;
    reveal.hidden = !hidden;
    const bar = controls(q.line, show);
    bar.append(reveal);
    root.append(transcript,bar);
    if (q.example && !settings.listening) {
      const example = node("div","talk-context");
      example.append(line(q.example.korean),soundButton(q.example.korean));
      root.append(example);
    }
    if (settings.auto) play(q.line,{button:bar.firstChild,onFail:show});
  }
  if (q.cue) root.append(node("p","talk-cue",q.cue));
}

function revealSpeech(root,q,grade) {
  const reveal = action("Hear & compare", () => {
    reveal.remove();
    root.append(line(q.line),shadow(q.line));
    const rating = node("div","talk-ratings");
    for (const key of ["Again","Hard","Good"]) {
      rating.append(action(key, () => {
        silence();
        rating.remove();
        grade(key.toLowerCase());
      }));
    }
    numberChoices(rating);
    root.append(node("p","talk-caption","How did that feel?"), rating);
    play(q.line);
  }, "primary-button next-question-button");
  root.append(node("p","talk-caption","Try saying it from memory. Recording is optional."),reveal);
}

function showChoices(root,q,grade) {
  const list = node("div","answer-options");
  for (const label of q.options) {
    const button = action(label, () => {
      for (const option of list.children) {
        option.disabled = true;
        const correct = option.textContent === q.answer;
        option.classList.toggle("is-correct",correct);
        option.classList.toggle("is-incorrect",!correct && option === button);
        option.setAttribute("aria-pressed",String(option === button));
      }
      grade(label === q.answer ? "good" : "again");
    }, "answer-option" + (q.ko ? " is-korean" : ""));
    if (q.ko) button.lang = "ko";
    list.append(button);
  }
  numberChoices(list);
  root.append(list);
}

export function renderStep(session, record, finish) {
  silence();
  const {index,items} = session;
  const q = items[index];
  const position = index + 1;
  const card = $("#talk-card");
  card.dataset.type = q.type;
  const dots = $("#mission-step-dots");
  dots.setAttribute("aria-valuemax",items.length);
  dots.setAttribute("aria-valuenow",position);
  dots.replaceChildren(...items.map((_,n) => node("span","mission-step-dot" + (n < position ? " is-complete" : ""))));
  $("#question-count").textContent = position + " / " + items.length;
  const content = node("div","question-content");
  const response = node("div","question-response");
  card.replaceChildren(content,response);
  prompt(content,q);
  if (items[position]) preload([items[position].line]);
  let answered = false;

  function grade(result) {
    if (answered) return;
    answered = true;
    stop();
    const spoken = q.type === "say-it";
    const good = result === "good";
    const correct = result !== "again";
    session.combo = good ? session.combo + 1 : 0;
    session.xp += good ? 10 : correct ? 6 : 2;
    if (correct && !spoken) session.correctCount++;
    if (!good) session.missed.push(q);
    record(q.item,correct,result,spoken);
    effect(session.combo >= 3 ? "combo" : result);
    const feedback = node("div","talk-feedback " + result);
    feedback.setAttribute("role","status");
    const caption = !correct ? "Let’s revisit this" : spoken ? "Practice logged" :
      session.combo >= 3 ? session.combo + " in a row!" : good ? "That’s right!" : "You got it on the retry";
    const head = node("div","talk-feedback-head");
    const icon = node("img","reaction");
    icon.src = !correct ? "./assets/tiger-think.svg" : session.combo >= 3 ? "./assets/tiger-cheer.svg" : "./icon.svg";
    icon.alt = "";
    head.append(icon,node("strong","",caption),node("span","talk-xp","+" + (good ? 10 : correct ? 6 : 2) + " XP"));
    feedback.append(head);
    if (!spoken) {
      const answer = q.type === "staff-says" ? korean(q.item) : q.line;
      if (q.heard) feedback.append(node("p","talk-caption",q.heard));
      const row = node("div","talk-answer-line");
      row.append(line(answer),soundButton(answer));
      feedback.append(row,node("p","talk-caption",q.translation));
      if (q.type === "particle") feedback.append(node("p","talk-caption",q.item.note));
      if (q.example) feedback.append(node("p","talk-caption",q.example.translation));
      if (q.type === "staff-says" && settings.auto) play(answer);
    } else {
      feedback.append(node("p","talk-caption",good ? "You’ll see this again after a break." : "Find this in your speaking review."));
    }
    const next = action(position === items.length ? "See your round" : "Continue →", () => {
      next.disabled = true;
      silence();
      if (position === items.length) finish();
      else { session.index++; renderStep(session,record,finish); }
    },"primary-button next-question-button");
    response.append(feedback,next);
    next.focus({preventScroll:true});
    next.scrollIntoView({block:"nearest"});
  }
  if (q.type === "say-it") revealSpeech(response,q,grade);
  else if (q.type === "build") buildSentence(response,q.line,grade);
  else showChoices(response,q,grade);
  window.scrollTo(0,0);
  content.querySelector("h2").focus({preventScroll:true});
}
