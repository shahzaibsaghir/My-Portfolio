// Subtle, zero-dependency Web Audio API tactile micro-interactions

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  endFrequency: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  osc.frequency.exponentialRampToValueAtTime(endFrequency, now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export const sfx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 320, 0.055, 0.035, 'triangle');
  },
  pop(enabled: boolean) {
    if (!enabled) return;
    playTone(380, 620, 0.065, 0.032, 'sine');
  },
  open(enabled: boolean) {
    if (!enabled) return;
    playTone(280, 520, 0.095, 0.036, 'sine');
  },
  close(enabled: boolean) {
    if (!enabled) return;
    playTone(460, 240, 0.08, 0.028, 'sine');
  },
  copy(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 780, 0.075, 0.03, 'sine');
    window.setTimeout(() => playTone(780, 1040, 0.085, 0.025, 'sine'), 55);
  },
};
