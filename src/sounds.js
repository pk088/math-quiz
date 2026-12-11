// All sounds are generated in the browser, so no audio files are needed.
let ctx;
let muted = false;

export function setMuted(value) {
  muted = value;
  if (value && window.speechSynthesis) window.speechSynthesis.cancel();
}

function play(notes, type = 'sine', step = 0.12) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (muted || !AudioCtx) return;
  ctx = ctx || new AudioCtx();
  ctx.resume();
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + i * step;
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + step * 1.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + step * 1.5);
  });
}

export const sounds = {
  click: () => play([440], 'triangle', 0.06),
  correct: () => play([523, 659, 784]),
  wrong: () => play([220, 165], 'sawtooth', 0.18),
  win: () => play([523, 659, 784, 1047, 784, 1047], 'triangle', 0.15),
};

export function speak(text) {
  if (muted || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 0.85;
  window.speechSynthesis.speak(msg);
}
