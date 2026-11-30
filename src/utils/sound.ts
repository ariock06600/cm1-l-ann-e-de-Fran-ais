let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

function playTone(freq: number, duration: number, startOffset = 0, volume = 0.08): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
    gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startOffset);
    osc.stop(ctx.currentTime + startOffset + duration + 0.02);
  } catch {
    // Ignore audio context restrictions
  }
}

export function playTapSound(): void {
  playTone(520, 0.07, 0, 0.04);
}

export function playSuccessSound(): void {
  playTone(523.25, 0.14, 0, 0.07);
  playTone(659.25, 0.18, 0.08, 0.07);
}

export function playTryAgainSound(): void {
  playTone(340, 0.14, 0, 0.05);
  playTone(290, 0.18, 0.1, 0.05);
}

export function playBadgeUnlockSound(): void {
  playTone(523.25, 0.14, 0, 0.08);
  playTone(659.25, 0.14, 0.1, 0.08);
  playTone(783.99, 0.16, 0.2, 0.08);
  playTone(1046.5, 0.34, 0.3, 0.09);
}
