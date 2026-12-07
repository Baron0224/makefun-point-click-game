// Tiny procedural sounds: short WebAudio blips, no audio files.
// Everything is guarded — a browser without audio still plays fine.
let context = null;

function audioContext() {
  if (context) return context;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
    return context;
  } catch {
    return null;
  }
}

function blip(frequency, seconds, kind) {
  const ac = audioContext();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = kind || 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + seconds);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + seconds);
  } catch {
    // Silence is fine.
  }
}

export const sounds = {
  click() { blip(520, 0.08, 'triangle'); },
  take() { blip(660, 0.1, 'sine'); blip(880, 0.12, 'sine'); },
  unlock() { blip(392, 0.12, 'square'); blip(523, 0.16, 'square'); },
  light() { blip(523, 0.2, 'sine'); blip(659, 0.2, 'sine'); blip(784, 0.35, 'sine'); },
  wrong() { blip(180, 0.15, 'sawtooth'); },
};
