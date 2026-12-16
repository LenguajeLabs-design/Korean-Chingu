import { cancelRecognition, enableCheck } from "./pronunciation.js";
import { audioContext, clip, controls, play, playRecording, stop, settings } from "../audio.js";

let cancelTake;
export function silence() {
  cancelRecognition();
  cancelTake?.();
  stop();
}

async function draw(canvas, blob, label) {
  const ctx = audioContext();
  if (!ctx || !blob || !canvas.isConnected) return;
  try {
    const samples = (await ctx.decodeAudioData(await blob.arrayBuffer())).getChannelData(0);
    const pen = canvas.getContext("2d");
    const step = Math.max(1, Math.floor(samples.length / 125));
    const peaks = Array.from({length:125}, (_,i) => {
      let peak = 0;
      for (let j=i*step; j<(i+1)*step && j<samples.length; j++) peak = Math.max(peak, Math.abs(samples[j]));
      return peak;
    });
    pen.clearRect(0,0,500,70);
    pen.fillStyle = getComputedStyle(canvas).color;
    const max = Math.max(...peaks, .01);
    peaks.forEach((peak,i) => {
      const h = Math.max(2, 65*peak/max);
      pen.fillRect(i*4, 35-h/2, 3, h);
    });
    canvas.setAttribute("aria-label",label + " waveform");
    canvas.parentElement.hidden = false;
  } catch { /* Playback can work even without an audio decoder for the visualization. */ }
}

export function shadow(value) {
  const root = document.createElement("div");
  root.className = "shadowing";
  root.innerHTML = `<div class="shadow-keys">
    <button class="record sound" type="button"><span aria-hidden="true">●</span> Record</button>
    <button class="compare sound" type="button" hidden>Compare</button>
  </div>
  <div class="wave" hidden>Model<canvas role="img" width="500" height="70"></canvas></div>
  <div class="wave" hidden>You<canvas role="img" width="500" height="70"></canvas></div>
  <p class="mic-note" role="status">Tap to start and stop, or hold to speak. Audio stays here until you leave.</p>`;
  const keys = root.querySelector(".shadow-keys");
  const record = root.querySelector(".record");
  const compare = root.querySelector(".compare");
  const note = root.querySelector(".mic-note");
  const [model, mine] = root.querySelectorAll("canvas");
  keys.prepend(controls(value));
  if (settings.recognition) enableCheck(root,value,silence);
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    record.hidden = true;
    note.textContent = "Listen and repeat aloud. Recording needs a supported browser on HTTPS.";
    return root;
  }
  let recorder, stream, take, timer, started, held, pending = false, finishPending = false;
  const release = () => {
    clearTimeout(timer);
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
  };
  function reset() {
    if (cancelTake === reset) cancelTake = null;
    for (const button of keys.querySelectorAll('.clip-controls button')) button.disabled = false;
    if (recorder) {
      recorder.onstop = recorder.ondataavailable = null;
      if (recorder.state === "recording") recorder.stop();
    }
    release();
    recorder = take = null;
    record.disabled = false;
    record.textContent = "● Record";
    record.classList.remove("live");
    compare.hidden = model.parentElement.hidden = mine.parentElement.hidden = true;
    note.textContent = "Tap to start and stop, or hold to speak. Recordings stay on this device.";
  }
  async function playback() {
    if (!take || !root.isConnected) return;
    note.textContent = "Listen to the model, then your take.";
    const current = take;
    const ok = await play(value);
    if (take !== current || !root.isConnected) return;
    if (!ok) {
      note.textContent = "Model unavailable or interrupted. Tap Your take to listen.";
      compare.textContent = "Your take";
      return;
    }
    const played = await playRecording(current);
    if (take === current) note.textContent = played ? "Try it again, or move on when you’re ready." : "Tap Compare to replay.";
  }
  compare.onclick = () => compare.textContent === "Your take" ? playRecording(take) : playback();
  function finish() {
    if (pending) { finishPending = true; return; }
    if (recorder?.state !== "recording") return;
    recorder.stop();
    release();
    record.disabled = true;
    for (const button of keys.querySelectorAll('.clip-controls button')) button.disabled = false;
  }
  async function begin() {
    silence();
    audioContext();
    cancelTake = reset;
    pending = true;
    finishPending = false;
    note.textContent = "Waiting for microphone access…";
    const pieces = [];
    try {
      const mic = await navigator.mediaDevices.getUserMedia({audio:true});
      if (cancelTake !== reset || !root.isConnected || finishPending) {
        mic.getTracks().forEach(t => t.stop());
        reset();
        return;
      }
      stream = mic;
      recorder = new MediaRecorder(mic);
      recorder.ondataavailable = event => { if (event.data.size) pieces.push(event.data); };
      recorder.onerror = () => { reset(); note.textContent = "Couldn’t record. You can still say it aloud."; };
      recorder.onstop = () => {
        release();
        record.disabled = false;
        record.textContent = "● Retry";
        record.classList.remove("live");
        if (!pieces.length) { note.textContent = "Try a slightly longer recording."; return; }
        take = new Blob(pieces, {type:recorder.mimeType || pieces[0].type});
        compare.hidden = false;
        compare.textContent = "Compare";
        clip(value, settings.slow).then(blob => draw(model, blob, "Model")).catch(() => {});
        draw(mine, take, "Your");
        playback();
      };
      recorder.start();
      for (const button of keys.querySelectorAll(".clip-controls button")) button.disabled = true;
      record.textContent = "■ Stop";
      record.classList.add("live");
      note.textContent = "Listening… Up to 15 seconds.";
      timer = setTimeout(finish,15000);
    } catch {
      reset();
      note.textContent = "Microphone unavailable. Say it aloud and continue, or allow access to record.";
    } finally { pending = false; }
  }
  record.onpointerdown = e => {
    if (e.button !== 0 || pending) return;
    record.setPointerCapture(e.pointerId);
    started = performance.now();
    held = false;
    if (recorder?.state === "recording") { held = true; finish(); }
    else begin();
  };
  record.onpointerup = () => { if (!held && performance.now()-started > 360) finish(); };
  record.onpointercancel = () => finish();
  record.onclick = e => {
    if (e.detail !== 0 || pending) return;
    if (recorder?.state === "recording") finish();
    else begin();
  };
  return root;
}
document.addEventListener("visibilitychange", () => { if (document.hidden) silence(); });
window.addEventListener("pagehide", silence);
document.addEventListener("close", silence, true);
