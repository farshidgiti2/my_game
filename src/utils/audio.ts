// Web Audio API Polyphonic Synthesizer & Music Engine for Tehran Modern Romance
// Royalty-free, continuous procedural ambient BGM and rich acoustic sound effects

export type BgmTrack = 'city' | 'apartment' | 'date' | 'story' | 'phone';

export interface AudioSettings {
  isMuted: boolean;
  musicVolume: number;
  sfxVolume: number;
  currentTrack: BgmTrack;
}

const AUDIO_STORAGE_KEY = 'tehran_romance_audio_settings_v2';

class AudioManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private musicVolume: number = 0.35;
  private sfxVolume: number = 0.55;
  private isBgmPlaying: boolean = false;
  private currentTrack: BgmTrack = 'city';
  private bgmMasterGain: GainNode | null = null;
  private bgmInterval: number | null = null;
  private isUnlocked: boolean = false;
  private chordStep: number = 0;

  constructor() {
    this.loadSettings();

    // Auto-unlock on iOS / mobile upon first user gesture
    if (typeof window !== 'undefined') {
      const unlockAudio = () => {
        this.unlockAudioOnGesture();
        window.removeEventListener('touchstart', unlockAudio);
        window.removeEventListener('touchend', unlockAudio);
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('pointerdown', unlockAudio);
      };
      window.addEventListener('touchstart', unlockAudio, { passive: true });
      window.addEventListener('touchend', unlockAudio, { passive: true });
      window.addEventListener('click', unlockAudio, { passive: true });
      window.addEventListener('pointerdown', unlockAudio, { passive: true });
    }
  }

  private loadSettings() {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (saved) {
        const data: Partial<AudioSettings> = JSON.parse(saved);
        if (typeof data.isMuted === 'boolean') this.isMuted = data.isMuted;
        if (typeof data.musicVolume === 'number') this.musicVolume = Math.max(0, Math.min(1, data.musicVolume));
        if (typeof data.sfxVolume === 'number') this.sfxVolume = Math.max(0, Math.min(1, data.sfxVolume));
        if (data.currentTrack) this.currentTrack = data.currentTrack;
      }
    } catch (e) {
      console.warn('Could not load audio settings from localStorage', e);
    }
  }

  private saveSettings() {
    if (typeof window === 'undefined') return;
    try {
      const data: AudioSettings = {
        isMuted: this.isMuted,
        musicVolume: this.musicVolume,
        sfxVolume: this.sfxVolume,
        currentTrack: this.currentTrack
      };
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save audio settings to localStorage', e);
    }
  }

  private unlockAudioOnGesture() {
    if (this.isUnlocked) return;
    this.initContext();
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.isUnlocked = true;
      if (!this.isMuted && !this.isBgmPlaying) {
        this.startBgm(this.currentTrack);
      }
    }
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && !this.bgmMasterGain) {
      this.bgmMasterGain = this.ctx.createGain();
      this.bgmMasterGain.gain.setValueAtTime(this.isMuted ? 0 : this.musicVolume, this.ctx.currentTime);
      this.bgmMasterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // --- VOLUME & MUTE CONTROLS ---

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    this.saveSettings();

    if (this.ctx && this.bgmMasterGain) {
      const now = this.ctx.currentTime;
      this.bgmMasterGain.gain.cancelScheduledValues(now);
      this.bgmMasterGain.gain.linearRampToValueAtTime(muted ? 0 : this.musicVolume, now + 0.3);
    }

    if (muted && this.isBgmPlaying) {
      this.stopBgm();
    } else if (!muted && !this.isBgmPlaying) {
      this.startBgm(this.currentTrack);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMusicVolume(vol: number) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    this.saveSettings();
    if (this.ctx && this.bgmMasterGain && !this.isMuted) {
      const now = this.ctx.currentTime;
      this.bgmMasterGain.gain.cancelScheduledValues(now);
      this.bgmMasterGain.gain.linearRampToValueAtTime(this.musicVolume, now + 0.1);
    }
    if (this.musicVolume > 0 && !this.isBgmPlaying && !this.isMuted) {
      this.startBgm(this.currentTrack);
    }
  }

  public getMusicVolume(): number {
    return this.musicVolume;
  }

  public setSfxVolume(vol: number) {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    this.saveSettings();
  }

  public getSfxVolume(): number {
    return this.sfxVolume;
  }

  public setVolumes(bgm: number, sfx: number) {
    this.setMusicVolume(bgm);
    this.setSfxVolume(sfx);
  }

  public getCurrentTrack(): BgmTrack {
    return this.currentTrack;
  }

  // --- BACKGROUND MUSIC GENERATOR & CROSSFADER ---

  // Harmonious chord progressions for different game environments
  private getTrackHarmonies(track: BgmTrack) {
    switch (track) {
      case 'date':
        // Romantic, warm, deeply emotional Ebmaj7 -> Cm9 -> Abmaj7 -> Bb7sus4
        return {
          chords: [
            [155.56, 233.08, 311.13, 392.00, 466.16], // Ebmaj7 (Eb3, Bb3, Eb4, G4, Bb4)
            [130.81, 196.00, 261.63, 311.13, 392.00], // Cm9 (C3, G3, C4, Eb4, G4)
            [103.83, 207.65, 261.63, 311.13, 415.30], // Abmaj7 (Ab2, Ab3, C4, Eb4, Ab4)
            [116.54, 233.08, 293.66, 349.23, 466.16]  // Bb7sus4 (Bb2, Bb3, D4, F4, Bb4)
          ],
          leadNotes: [587.33, 622.25, 698.46, 783.99, 932.33], // Eb major high pentatonic sparkles
          intervalMs: 3600,
          timbre: 'acoustic_piano'
        };

      case 'apartment':
        // Peaceful, warm, intimate Fmaj7 -> Em7 -> Dm7 -> Cmaj7
        return {
          chords: [
            [174.61, 261.63, 329.63, 392.00, 523.25], // Fmaj7 (F3, C4, E4, G4, C5)
            [164.81, 246.94, 329.63, 392.00, 493.88], // Em7 (E3, B3, E4, G4, B4)
            [146.83, 220.00, 293.66, 349.23, 440.00], // Dm7 (D3, A3, D4, F4, A4)
            [130.81, 196.00, 261.63, 329.63, 392.00]  // Cmaj7 (C3, G3, C4, E4, G4)
          ],
          leadNotes: [440.00, 523.25, 659.25, 783.99],
          intervalMs: 3800,
          timbre: 'warm_pad'
        };

      case 'story':
        // Narrative, introspective, visual novel chords Am9 -> Fmaj9 -> Dm9 -> E7alt
        return {
          chords: [
            [110.00, 220.00, 261.63, 329.63, 493.88], // Am9 (A2, A3, C4, E4, B4)
            [87.31, 174.61, 261.63, 329.63, 440.00],  // Fmaj7 (F2, F3, C4, E4, A4)
            [146.83, 220.00, 293.66, 349.23, 440.00], // Dm7 (D3, A3, D4, F4, A4)
            [82.41, 164.81, 246.94, 329.63, 415.30]   // E7 (E2, E3, B3, E4, G#4)
          ],
          leadNotes: [493.88, 523.25, 659.25, 698.46, 880.00],
          intervalMs: 3400,
          timbre: 'cinematic_strings'
        };

      case 'phone':
        // Midnight chill, lo-fi texting vibe Gmaj7 -> Bm7 -> Cmaj7 -> Dsus2
        return {
          chords: [
            [98.00, 196.00, 246.94, 293.66, 392.00],  // Gmaj7
            [123.47, 246.94, 293.66, 370.00, 440.00], // Bm7
            [130.81, 261.63, 329.63, 392.00, 493.88], // Cmaj7
            [146.83, 220.00, 293.66, 440.00, 587.33]  // Dsus2
          ],
          leadNotes: [587.33, 659.25, 739.99, 880.00],
          intervalMs: 3200,
          timbre: 'lofi_bell'
        };

      case 'city':
      default:
        // Modern urban romantic jazz lounge Cmaj9 -> Am9 -> Fmaj9 -> G13
        return {
          chords: [
            [130.81, 196.00, 261.63, 329.63, 493.88, 587.33], // Cmaj9 (C3, G3, C4, E4, B4, D5)
            [110.00, 220.00, 261.63, 329.63, 392.00, 493.88], // Am9 (A2, A3, C4, E4, G4, B4)
            [87.31, 174.61, 261.63, 329.63, 392.00, 523.25],  // Fmaj9 (F2, F3, C4, E4, G4, C5)
            [98.00, 196.00, 246.94, 329.63, 440.00, 587.33]   // G13 (G2, G3, B3, E4, A4, D5)
          ],
          leadNotes: [523.25, 587.33, 659.25, 783.99, 880.00],
          intervalMs: 3300,
          timbre: 'rhodes_electric'
        };
    }
  }

  // Smoothly switch between contextual music tracks with crossfade
  public switchTrack(newTrack: BgmTrack, crossfadeDuration = 800) {
    if (this.currentTrack === newTrack && this.isBgmPlaying) return;
    this.currentTrack = newTrack;
    this.saveSettings();

    if (this.isMuted) return;

    this.initContext();
    if (!this.ctx || !this.bgmMasterGain) return;

    const now = this.ctx.currentTime;
    const fadeOutSec = crossfadeDuration / 1000;

    // Smooth fade-out current track
    this.bgmMasterGain.gain.cancelScheduledValues(now);
    this.bgmMasterGain.gain.linearRampToValueAtTime(0.001, now + fadeOutSec);

    setTimeout(() => {
      this.stopBgmIntervalOnly();
      this.startBgm(newTrack, true);
    }, crossfadeDuration);
  }

  private stopBgmIntervalOnly() {
    if (this.bgmInterval !== null) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  public startBgm(track: BgmTrack = this.currentTrack, isCrossfading = false) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx || !this.bgmMasterGain) return;

    this.currentTrack = track;
    this.isBgmPlaying = true;
    this.stopBgmIntervalOnly();

    const harmony = this.getTrackHarmonies(track);
    this.chordStep = 0;

    // Smooth fade-in if crossfading or starting fresh
    const now = this.ctx.currentTime;
    this.bgmMasterGain.gain.cancelScheduledValues(now);
    this.bgmMasterGain.gain.setValueAtTime(isCrossfading ? 0.001 : this.bgmMasterGain.gain.value, now);
    this.bgmMasterGain.gain.linearRampToValueAtTime(this.musicVolume, now + (isCrossfading ? 0.9 : 0.4));

    const playNextChord = () => {
      if (!this.isBgmPlaying || !this.ctx || !this.bgmMasterGain || this.isMuted) return;
      const t = this.ctx.currentTime;
      const currentChord = harmony.chords[this.chordStep % harmony.chords.length];

      // Play soft bass and polyphonic chord voices
      currentChord.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const noteGain = this.ctx!.createGain();
        const filter = this.ctx!.createBiquadFilter();

        // Low-pass warmth filter for vintage gentle acoustics
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(idx === 0 ? 320 : 1200, t);

        if (harmony.timbre === 'acoustic_piano' || harmony.timbre === 'rhodes_electric') {
          osc.type = idx === 0 ? 'sine' : 'triangle';
        } else if (harmony.timbre === 'cinematic_strings') {
          osc.type = 'sawtooth';
          filter.frequency.setValueAtTime(800, t);
        } else {
          osc.type = 'sine';
        }

        const noteDelay = idx * 0.055;
        osc.frequency.setValueAtTime(freq, t + noteDelay);

        const peakGain = (idx === 0 ? 0.035 : 0.022) * (this.musicVolume > 0 ? 1 : 0);
        noteGain.gain.setValueAtTime(0, t + noteDelay);
        noteGain.gain.linearRampToValueAtTime(peakGain, t + noteDelay + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0002, t + noteDelay + (harmony.intervalMs / 1000) - 0.1);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.bgmMasterGain!);

        osc.start(t + noteDelay);
        osc.stop(t + noteDelay + (harmony.intervalMs / 1000));
      });

      // Delicate melodic twinkle note
      if (Math.random() > 0.35 && harmony.leadNotes.length > 0) {
        const leadFreq = harmony.leadNotes[Math.floor(Math.random() * harmony.leadNotes.length)];
        const leadOsc = this.ctx.createOscillator();
        const leadGain = this.ctx.createGain();
        leadOsc.type = 'sine';
        leadOsc.frequency.setValueAtTime(leadFreq, t + 0.8);

        leadGain.gain.setValueAtTime(0, t + 0.8);
        leadGain.gain.linearRampToValueAtTime(0.018, t + 0.9);
        leadGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.5);

        leadOsc.connect(leadGain);
        leadGain.connect(this.bgmMasterGain);
        leadOsc.start(t + 0.8);
        leadOsc.stop(t + 2.6);
      }

      this.chordStep++;
    };

    playNextChord();
    this.bgmInterval = window.setInterval(playNextChord, harmony.intervalMs);
  }

  public stopBgm() {
    this.isBgmPlaying = false;
    this.stopBgmIntervalOnly();
    if (this.ctx && this.bgmMasterGain) {
      const now = this.ctx.currentTime;
      this.bgmMasterGain.gain.cancelScheduledValues(now);
      this.bgmMasterGain.gain.linearRampToValueAtTime(0.001, now + 0.3);
    }
  }

  // --- SUBTLE & ELEGANT SOUND EFFECTS (SFX) ---

  // 1. Soft UI button click
  public playClick() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.04);

    gain.gain.setValueAtTime(0.09 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  // 2. Romantic Heart / Affection Gained arpeggio
  public playHeartSound() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);

      gain.gain.setValueAtTime(0, now + i * 0.07);
      gain.gain.linearRampToValueAtTime(0.16 * this.sfxVolume, now + i * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.65);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.7);
    });
  }

  // 3. Purchase / Coins / Money transaction
  public playCoinSound() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(987.77, now); // B5
    osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6

    gain.gain.setValueAtTime(0.14 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  // 4. Smartphone message notification chime
  public playMessageSound() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [880.00, 1174.66]; // A5 -> D6
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);

      gain.gain.setValueAtTime(0.18 * this.sfxVolume, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.45);
    });
  }

  // 5. Achievement / Milestone Fanfare
  public playFanfare() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const chords = [
      [523.25, 659.25, 783.99], // C
      [587.33, 739.99, 880.00], // D
      [659.25, 830.61, 987.77], // E
      [1046.50, 1318.51, 1567.98] // High C Maj
    ];

    chords.forEach((chord, step) => {
      const stepTime = now + step * 0.16;
      chord.forEach(freq => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, stepTime);
        gain.gain.setValueAtTime(0.12 * this.sfxVolume, stepTime);
        gain.gain.exponentialRampToValueAtTime(0.001, stepTime + (step === 3 ? 0.9 : 0.28));
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(stepTime);
        osc.stop(stepTime + (step === 3 ? 0.95 : 0.3));
      });
    });
  }

  // 6. City transit / travel footsteps sound
  public playFootsteps() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);

    gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  // 7. Date romantic decision resonance
  public playDateChoice() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(659.25, now); // E5
    osc.frequency.exponentialRampToValueAtTime(880.00, now + 0.15); // A5

    gain.gain.setValueAtTime(0.12 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.55);
  }

  // 8. Camera Snap sound (for CG gallery / social posts)
  public playCameraSnap() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);

    gain.gain.setValueAtTime(0.07 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  // 9. Calming sleep / apartment rest sound
  public playSleepRest() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [392.00, 523.25, 659.25, 783.99]; // G4, C5, E5, G5 lullaby arpeggio
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);

      gain.gain.setValueAtTime(0, now + i * 0.14);
      gain.gain.linearRampToValueAtTime(0.12 * this.sfxVolume, now + i * 0.14 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.14 + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.85);
    });
  }

  // 10. Phone ringing tone for calls
  public playPhoneRing() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const freqs = [440, 480]; // Standard soft dual-tone telephone frequency
    freqs.forEach(freq => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
      gain.gain.setValueAtTime(0.08 * this.sfxVolume, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now);
      osc.stop(now + 0.46);
    });
  }

  // 11. Gift Delight chime
  public playGiftDelight() {
    if (this.isMuted || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [659.25, 783.99, 987.77, 1318.51]; // E5, G5, B5, E6
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.12 * this.sfxVolume, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.55);
    });
  }
}

export const audioManager = new AudioManager();
