import { allWords as vocabulary } from "../vocabulary.js";
import { play, soundButton } from "../audio.js";
import { shadow, silence } from "./record.js";

const forms = vocabulary.map(item => item.form).sort((a,b) => b.length - a.length);
export function sentence(target, text) {
  target.lang = "ko";
  target.replaceChildren();
  for (const token of text.split(/(\s+)/)) {
    const word = forms.find(form => token.startsWith(form) && /^(은|는|이|가|을|를|와|과|에서|에|도|만|까지|부터|으로|로|의|하고|이랑|랑)?[.,!?…]*$/.test(token.slice(form.length)));
    if (!word) { target.append(token); continue; }
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hear-word";
    b.textContent = word;
    b.setAttribute("aria-label","Hear " + word);
    b.onclick = () => play(word);
    target.append(b,token.slice(word.length));
  }
}
export function listenRow(text) {
  const row = document.createElement("div");
  row.className = "listen-row";
  const button = document.createElement("button");
  button.className = "speak-link";
  button.type = "button";
  button.textContent = "Practice speaking";
  button.setAttribute("aria-expanded","false");
  const slot = document.createElement("div");
  button.onclick = () => {
    silence();
    const open = !slot.firstChild;
    button.setAttribute("aria-expanded",String(open));
    button.textContent = open ? "Close practice" : "Practice speaking";
    if (open) slot.append(shadow(text));
    else slot.replaceChildren();
  };
  row.append(soundButton(text,"Listen"),button,slot);
  return row;
}
