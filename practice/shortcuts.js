// The shortcut label and the click target follow the same shuffled, displayed order.
export function numberChoices(group) {
  Array.from(group.children).forEach((button, index) => {
    if (index < 9) button.setAttribute("aria-keyshortcuts", String(index + 1));
  });
}

export function handleRoundKey(event, round) {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey ||
      event.altKey || event.shiftKey || round.hidden || document.querySelector("dialog[open]")) return;
  const {key, target} = event;
  if (target.isContentEditable || target.closest("input, textarea, select, [role=textbox]")) return;
  if (!/^[1-9]$/.test(key) && key !== "Enter" && key !== "Backspace") return;

  const card = round.querySelector(".question-card:not([hidden])");
  const button = card?.querySelector('button[aria-keyshortcuts="' + key + '"]:enabled:not([hidden])');
  if (!button) return;
  // Let Enter activate a different control deliberately focused with Tab.
  if (key === "Enter" && target !== button && target.closest("button, a, [role=button]")) return;
  event.preventDefault();
  if (event.repeat) return;

  button.click();
  if (key === "Enter" || key === "Backspace") return;
  const next = card.querySelector(".next-question-button:enabled:not([hidden])");
  if (next && document.activeElement !== next) {
    next.focus({preventScroll:true});
    next.scrollIntoView({block:"nearest"});
  }
}
