// Compare modern Hangul as jamo so a single changed consonant is one edit.
export function similarity(expected, actual) {
  const jamo = s => Array.from(s.normalize("NFD").replace(/[^\u1100-\u11ff0-9]/g,""));
  const a = jamo(expected), b = jamo(actual);
  if (!a.length || !b.length) return 0;
  let row = Array.from({length:b.length+1},(_,i) => i);
  for (let i = 1;i <= a.length;i++) {
    const next = [i];
    for (let j = 1;j <= b.length;j++) {
      next.push(Math.min(row[j]+1,next[j-1]+1,row[j-1]+Number(a[i-1] !== b[j-1])));
    }
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length,b.length);
}

let recognizer;
if (typeof window !== "undefined") {
  window.addEventListener("offline", () => {
    cancelRecognition();
    document.querySelectorAll(".pronounce").forEach(el => el.hidden = true);
  });
}
export function cancelRecognition() {
  const active = recognizer;
  recognizer = null;
  active?.abort();
}

// Only offer a separate, explicit microphone action if Korean is installed.
// Never submit a saved recording or silently fall back to a remote recognizer.
export async function enableCheck(root, expected, cancelOther) {
  const api = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!navigator.onLine || !api?.available || !("processLocally" in api.prototype)) return;
  try {
    const state = await api.available({langs:["ko-KR"], processLocally:true});
    if (state !== "available" || !root.isConnected) return;
  } catch { return; }
  const button = document.createElement("button");
  button.type = "button";
  button.className = "speak-link pronounce";
  button.textContent = "Check pronunciation on this device";
  const feedback = document.createElement("p");
  feedback.className = "mic-note";
  feedback.setAttribute("role","status");
  root.append(button,feedback);
  button.onclick = () => {
    cancelOther();
    if (!navigator.onLine) { button.hidden = true; return; }
    try {
      const active = new api();
      active.processLocally = true;
      if (active.processLocally !== true) return;
      recognizer = active;
      active.lang = "ko-KR";
      active.continuous = false;
      active.onresult = event => {
        if (recognizer !== active) return;
        const heard = event.results[0][0].transcript;
        const result = similarity(expected,heard) >= .83 ? "Close!" : "Try again.";
        feedback.textContent = result + " I heard “" + heard + "”.";
      };
      active.onerror = () => {
        if (recognizer === active) feedback.textContent = "Couldn’t hear that. Keep practicing at your own pace.";
      };
      active.onend = () => { if (recognizer === active) recognizer = null; };
      feedback.textContent = "Listening for one phrase…";
      active.start();
    } catch { cancelRecognition(); feedback.textContent = "Pronunciation check unavailable."; }
  };
}
