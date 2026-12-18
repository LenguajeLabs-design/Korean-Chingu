import { numberChoices } from "../shortcuts.js";
import { shuffle } from "./words.js";

export function buildSentence(root, text, onGrade) {
  const tokens = text.split(/\s+/);
  const filled = [];
  const tray = document.createElement("div");
  tray.className = "chip-tray";
  tray.setAttribute("aria-label","Your sentence. Tap a word to remove it.");
  const bank = document.createElement("div");
  bank.className = "chip-bank";
  const note = document.createElement("p");
  note.className = "chip-note";
  note.setAttribute("role","status");
  const check = document.createElement("button");
  check.className = "primary-button next-question-button";
  check.setAttribute("aria-keyshortcuts", "Enter");
  check.textContent = "Check sentence";
  let retried = false;
  function render() {
    check.disabled = filled.length !== tokens.length;
    tray.replaceChildren(...filled.map((button,index) => {
      const chip = button.cloneNode(true);
      chip.disabled = false;
      chip.removeAttribute("aria-keyshortcuts");
      if (index === filled.length - 1) chip.setAttribute("aria-keyshortcuts", "Backspace");
      chip.onclick = () => {
        filled.splice(index,1);
        button.disabled = false;
        note.textContent = "";
        render();
        button.focus({preventScroll:true});
      };
      return chip;
    }));
  }
  const order = shuffle(tokens);
  if (order.join(" ") === text) order.push(order.shift());
  for (const token of order) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.lang = "ko";
    chip.className = "choice-chip";
    chip.textContent = token;
    chip.onclick = () => {
      chip.disabled = true;
      filled.push(chip);
      render();
    };
    bank.append(chip);
  }
  numberChoices(bank);
  check.onclick = () => {
    const bad = filled.findIndex((chip,i) => chip.textContent !== tokens[i]);
    if (bad !== -1 && !retried) {
      retried = true;
      tray.children[bad].classList.add("misplaced");
      note.textContent = "Check word " + (bad+1) + ". Tap a word above to move it, or listen again.";
      check.textContent = "Check again";
      return;
    }
    for (const button of root.querySelectorAll("button")) button.disabled = true;
    check.hidden = note.hidden = bank.hidden = true;
    onGrade(bad >= 0 ? "again" : retried ? "hard" : "good");
  };
  render();
  root.append(tray,bank,note,check);
}
