import {audioContext, settings} from "../audio.js";
const tunes = {good:[660,880], hard:[390,495], again:[165], combo:[523,659,784,1047], done:[587,880,740,988,1175]};
export function effect(kind) {
  if (!settings.effects) return;
  try {
    navigator.vibrate?.(kind === "again" ? [18,30,18] : 12);
    const ctx = audioContext();
    if (!ctx) return;
    tunes[kind].forEach((frequency,index) => {
      const wave = ctx.createOscillator();
      const gain = ctx.createGain();
      const time = ctx.currentTime + index * (kind === "done" ? .125 : .08);
      wave.frequency.value = frequency;
      gain.gain.setValueAtTime(.001,time);
      gain.gain.exponentialRampToValueAtTime(.065,time+.02);
      gain.gain.exponentialRampToValueAtTime(.001,time+.32);
      wave.connect(gain).connect(ctx.destination);
      wave.start(time);
      wave.stop(time+.34);
    });
  } catch { /* Feedback must also work with sound blocked. */ }
}
