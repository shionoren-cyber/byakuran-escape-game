/**
 * Web Audio API を使った軽量サウンドエンジン
 * 外部の mp3 / wav ファイルを用意しなくても効果音が鳴ります。
 */
const SoundFX = (() => {
  let audioCtx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", volume = 0.12, delay = 0) {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    click() {
      playTone(520, 0.06, "triangle", 0.08);
    },
    turn() {
      playTone(260, 0.08, "sine", 0.06);
      playTone(320, 0.08, "sine", 0.05, 0.03);
    },
    pickup() {
      playTone(660, 0.1, "triangle", 0.1);
      playTone(880, 0.16, "triangle", 0.11, 0.08);
    },
    unlock() {
      playTone(440, 0.1, "sine", 0.11);
      playTone(554, 0.1, "sine", 0.11, 0.09);
      playTone(659, 0.22, "triangle", 0.12, 0.18);
    },
    error() {
      playTone(190, 0.14, "sawtooth", 0.07);
      playTone(150, 0.18, "sawtooth", 0.07, 0.12);
    },
    clear() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.28, "triangle", 0.12, idx * 0.11);
      });
    },
  };
})();
