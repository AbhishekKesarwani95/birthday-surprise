import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Heart,
  Sparkles,
  Volume2,
  VolumeX,
  Settings,
  X,
  ChevronRight,
  ChevronLeft,
  Gift,
  Edit3,
  RotateCcw,
  Star,
  Music,
  Upload,
  Check,
  Camera,
  Trash2,
  Calendar,
  Feather,
  Wand2,
  RefreshCw,
  Image as ImageIcon
} from 'lucide-react';

/**
 * ============================================================================
 * 1. CENTRALIZED PERSONALIZATION CONFIGURATION (2020 — 2026 • 7TH BIRTHDAY)
 * All editable content lives here and persists automatically to localStorage.
 * ============================================================================
 */
const STORAGE_KEY = 'romantic_birthday_7th_story_v1';



const DEFAULT_CONFIG = {
  girlfriendName: 'My Love',
  senderName: 'Yours Forever',
  birthdayDate: 'A Special Day',
  startYear: '2020',
  milestoneNumber: '7th',
  birthdayMessage:
    'May your smile never fade, your dreams always come true, and every day of your life be as beautiful as your heart.',
  finalQuote:
    'One last thing... You are my favourite part of every beautiful story. ❤️',
  finalPersonalMessage:
    'Thank you for being my favorite person, my safest place, and the brightest part of every single day.',
  loveLetter: `My Dearest My Love,

I still think about how quietly everything changed the day we met back in 2020. Neither of us could have guessed just how much life we would end up sharing—the loud laughter, the quiet storms we weathered side by side, and all the little ordinary moments that somehow became my favorite memories.

You have a way of making life feel softer, warmer, and infinitely more worth celebrating. Even on the days that aren't easy, just having your hand in mine makes the whole world feel steady again.

Thank you for being exactly who you are, for every bit of patience and kindness you bring into my life, and for still choosing us with the same warmth. I am so grateful I get to walk through life with you.

Always yours,
Yours Forever ❤️`,
  specialCards: [
    {
      id: 1,
      numeral: '01',
      title: 'Your smile makes everything brighter.',
      text: 'Even on the heaviest days, one laugh from you resets the whole room.',
      icon: 'sparkles'
    },
    {
      id: 2,
      numeral: '02',
      title: 'Your happiness means more than words.',
      text: 'Seeing your eyes light up over the smallest things is still my favorite view.',
      icon: 'heart'
    },
    {
      id: 3,
      numeral: '03',
      title: 'Your presence makes ordinary moments unforgettable.',
      text: 'Quiet evenings, random drives, late-night talks—nothing ever feels ordinary with you.',
      icon: 'wand'
    },
    {
      id: 4,
      numeral: '04',
      title: 'You deserve all the beautiful things in this world.',
      text: 'Every bit of warmth and kindness you give out so effortlessly should come back to you tenfold.',
      icon: 'star'
    }
  ],
  gifts: [
    {
      id: 1,
      label: 'Gift I',
      title: 'A Little Truth',
      theme: 'champagneGold',
      symbol: '✨',
      message:
        'Out of every version of life I could have lived, the one where I get to hold your hand, make you laugh, and call you mine is easily the best one.'
    },
    {
      id: 2,
      label: 'Gift II',
      title: 'My Favorite Thing',
      theme: 'dustyRose',
      symbol: '❤️',
      message:
        "It's the way your face lights up over little surprises—you have no idea how much happiness it gives me just planning ways to make you smile."
    },
    {
      id: 3,
      label: 'Gift III',
      title: 'A Quiet Promise',
      theme: 'plumPearl',
      symbol: '🌸',
      message:
        'No matter how busy life gets or how fast the years move, I promise to always keep dating you, cheering for you, and making sure you feel deeply loved.'
    }
  ],
  birthdays: [
    {
      id: 'bday-2020',
      year: '2020',
      title: 'Where it all began',
      date: '2020',
      caption:
        'The very first birthday we celebrated together—nervous smiles and the start of everything.',
      svgType: 'y2020',
      customImage: null,
      tilt: -2.4
    },
    {
      id: 'bday-2021',
      year: '2021',
      title: 'Finding our rhythm',
      date: '2021',
      caption:
        'Learning your favorite songs, your favorite cake, and how easily you make me laugh.',
      svgType: 'y2021',
      customImage: null,
      tilt: 2.1
    },
    {
      id: 'bday-2022',
      year: '2022',
      title: 'Through the chaos',
      date: '2022',
      caption:
        'Not every day was easy, yet standing next to you made every storm feel smaller.',
      svgType: 'y2022',
      customImage: null,
      tilt: -1.8
    },
    {
      id: 'bday-2023',
      year: '2023',
      title: 'Home in a person',
      date: '2023',
      caption:
        "The year I realized my favorite place to be isn't on any map—it's right beside you.",
      svgType: 'y2023',
      customImage: null,
      tilt: 2.3
    },
    {
      id: 'bday-2024',
      year: '2024',
      title: 'Little traditions',
      date: '2024',
      caption:
        'Inside jokes, midnight wishes, and the quiet comfort of knowing you so well.',
      svgType: 'y2024',
      customImage: null,
      tilt: -2.1
    },
    {
      id: 'bday-2025',
      year: '2025',
      title: 'Still my favorite view',
      date: '2025',
      caption:
        'Another year around the sun, and somehow I still fall for that same smile.',
      svgType: 'y2025',
      customImage: null,
      tilt: 1.9
    },
    {
      id: 'bday-2026',
      year: '2026',
      title: 'Right here, right now',
      date: '2026',
      caption: "Today's chapter—and my favorite one yet.",
      svgType: 'y2026',
      customImage: null,
      tilt: -1.5
    }
  ],
  customOpeningAudioUrl: null,
  customBirthdayAudioUrl: null
};

/**
 * ============================================================================
 * 2. RESTRAINED EDITORIAL DAY-TO-NIGHT SCENE THEMES
 * Light scenes: 1, 3, 4, 5 | Dark scenes: 2, 6, 7, 8
 * ============================================================================
 */
const SCENE_THEMES = {
  1: {
    mode: 'light',
    bg: 'radial-gradient(circle at 18% 20%, rgba(212,122,141,0.16) 0%, transparent 48%), radial-gradient(circle at 82% 80%, rgba(201,140,123,0.15) 0%, transparent 48%), linear-gradient(155deg, #FFF8F5 0%, #FBE3E8 58%, #FFF5F2 100%)'
  },
  2: {
    mode: 'dark',
    bg: 'radial-gradient(circle at 75% 22%, rgba(245,216,154,0.16) 0%, transparent 45%), radial-gradient(circle at 22% 82%, rgba(248,200,212,0.12) 0%, transparent 48%), linear-gradient(160deg, #0B1026 0%, #19234D 55%, #121836 100%)'
  },
  3: {
    mode: 'light',
    bg: 'radial-gradient(circle at 15% 22%, rgba(251,227,232,0.78) 0%, transparent 50%), radial-gradient(circle at 85% 75%, rgba(201,140,123,0.15) 0%, transparent 50%), linear-gradient(150deg, #FFF8F5 0%, #FBE3E8 55%, #F7D8E0 100%)'
  },
  4: {
    mode: 'light',
    bg: 'radial-gradient(circle at 50% 20%, rgba(181,114,104,0.13) 0%, transparent 52%), radial-gradient(circle at 18% 85%, rgba(244,228,223,0.75) 0%, transparent 48%), linear-gradient(155deg, #FCF7F0 0%, #F4E4DF 56%, #FCF6EE 100%)'
  },
  5: {
    mode: 'light',
    bg: 'radial-gradient(circle at 22% 14%, rgba(232,153,130,0.22) 0%, transparent 46%), radial-gradient(circle at 82% 82%, rgba(253,228,211,0.72) 0%, transparent 52%), linear-gradient(155deg, #FFF6EE 0%, #FDE4D3 54%, #FBE1D8 100%)'
  },
  6: {
    mode: 'dark',
    bg: 'radial-gradient(circle at 50% 20%, rgba(243,200,130,0.18) 0%, transparent 50%), radial-gradient(circle at 82% 80%, rgba(232,168,180,0.16) 0%, transparent 48%), linear-gradient(160deg, #261428 0%, #432037 56%, #2F172C 100%)'
  },
  7: {
    mode: 'dark',
    bg: 'radial-gradient(circle at 50% 50%, rgba(245,216,154,0.18) 0%, rgba(248,200,212,0.08) 40%, transparent 66%), linear-gradient(160deg, #0B1026 0%, #19234D 55%, #0B1026 100%)'
  },
  8: {
    mode: 'dark',
    bg: 'radial-gradient(circle at 50% 24%, rgba(245,216,154,0.18) 0%, transparent 46%), radial-gradient(circle at 18% 76%, rgba(248,200,212,0.14) 0%, transparent 48%), radial-gradient(circle at 84% 72%, rgba(245,216,154,0.12) 0%, transparent 48%), linear-gradient(160deg, #0B1026 0%, #19234D 52%, #141A3B 100%)'
  }
};

/**
 * ============================================================================
 * 3. CLIENT-SIDE IMAGE COMPRESSION HELPER (HTML5 CANVAS)
 * Compresses uploaded photos to max 850px @ JPEG 0.78 for reliable localStorage.
 * ============================================================================
 */
function compressImageFile(file, maxDim = 850, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to decode image'));
      img.onload = () => {
        try {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * ============================================================================
 * 4. BUILT-IN WEB AUDIO API ROMANTIC WALTZ & BIRTHDAY CELESTA ENGINE
 * Zero external broken URLs + Custom MP3 support + Smooth Crossfade.
 * ============================================================================
 */
class RomanticAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.track1Gain = null;
    this.track2Gain = null;
    this.isPlaying = false;
    this.currentTrack = null;
    this.volume = 0.52;
    this.timer = null;
    this.step = 0;
    this.customAudio1 = null;
    this.customAudio2 = null;
    this.customUrl1 = null;
    this.customUrl2 = null;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.track1Gain = this.ctx.createGain();
        this.track1Gain.gain.setValueAtTime(0, this.ctx.currentTime);
        this.track1Gain.connect(this.masterGain);

        this.track2Gain = this.ctx.createGain();
        this.track2Gain.gain.setValueAtTime(0, this.ctx.currentTime);
        this.track2Gain.connect(this.masterGain);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  setCustomUrls(u1, u2) {
    this.customUrl1 = u1;
    this.customUrl2 = u2;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isPlaying ? this.volume : 0,
        this.ctx.currentTime,
        0.08
      );
    }
    if (this.customAudio1 && this.currentTrack === 'opening') {
      this.customAudio1.volume = this.isPlaying ? this.volume : 0;
    }
    if (this.customAudio2 && this.currentTrack === 'birthday') {
      this.customAudio2.volume = this.isPlaying ? this.volume : 0;
    }
  }

  playCelestaNote(freq, startTime, duration, targetGain, peak = 0.14) {
    if (!this.ctx || !targetGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const og = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, startTime);
      og.gain.setValueAtTime(0.05, startTime);

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.exponentialRampToValueAtTime(peak, startTime + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(g);
      overtone.connect(og);
      og.connect(g);
      g.connect(targetGain);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration + 0.05);
      overtone.stop(startTime + duration + 0.05);
    } catch {
      // Ignore scheduling edge cases
    }
  }

  playWarmPad(freqs, startTime, duration, targetGain) {
    if (!this.ctx || !targetGain) return;
    freqs.forEach((f, idx) => {
      try {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, startTime);

        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(0.022, startTime + duration * 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(g);
        g.connect(targetGain);
        osc.start(startTime + idx * 0.04);
        osc.stop(startTime + duration + 0.1);
      } catch {
        // Ignore
      }
    });
  }

  startTrack(trackName) {
    if (!this.init()) return false;
    this.isPlaying = true;
    const prev = this.currentTrack;
    this.currentTrack = trackName;
    const now = this.ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.volume, now, 0.12);

    if (trackName === 'opening' && this.customUrl1) {
      this.stopLoop();
      this.fadeOutCustom(this.customAudio2);
      this.playCustom(1, this.customUrl1);
      return true;
    }
    if (trackName === 'birthday' && this.customUrl2) {
      this.stopLoop();
      this.fadeOutCustom(this.customAudio1);
      this.playCustom(2, this.customUrl2);
      return true;
    }

    this.fadeOutCustom(this.customAudio1);
    this.fadeOutCustom(this.customAudio2);

    if (trackName === 'opening') {
      this.track2Gain.gain.cancelScheduledValues(now);
      this.track2Gain.gain.setTargetAtTime(0.0001, now, 0.45);
      this.track1Gain.gain.cancelScheduledValues(now);
      this.track1Gain.gain.setTargetAtTime(1.0, now, 0.65);
    } else {
      this.track1Gain.gain.cancelScheduledValues(now);
      this.track1Gain.gain.setTargetAtTime(0.0001, now, 0.55);
      this.track2Gain.gain.cancelScheduledValues(now);
      this.track2Gain.gain.setTargetAtTime(1.0, now + 0.35, 0.7);
    }

    if (prev !== trackName || !this.timer) {
      this.step = 0;
      this.startLoop(trackName);
    }
    return true;
  }

  playCustom(slot, url) {
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0;
    audio.play().catch(() => {});
    if (slot === 1) this.customAudio1 = audio;
    else this.customAudio2 = audio;
    let v = 0;
    const iv = setInterval(() => {
      v = Math.min(this.volume, v + 0.05);
      audio.volume = v;
      if (v >= this.volume) clearInterval(iv);
    }, 60);
  }

  fadeOutCustom(audio) {
    if (!audio) return;
    const iv = setInterval(() => {
      if (audio.volume > 0.05) {
        audio.volume = Math.max(0, audio.volume - 0.05);
      } else {
        audio.pause();
        audio.currentTime = 0;
        clearInterval(iv);
      }
    }, 60);
  }

  stopLoop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  startLoop(trackName) {
    this.stopLoop();

    // Soft Romantic Harp & Pad Waltz (Scenes 1–7)
    const romanticSeq = [
      { f: 523.25, d: 1.3, chord: [174.61, 220.0, 261.63, 329.63], arp: [349.23, 440.0] },
      { f: 659.25, d: 1.0 },
      { f: 587.33, d: 1.0 },
      { f: 523.25, d: 1.4 },
      { f: 440.0, d: 1.3, chord: [146.83, 220.0, 261.63, 329.63], arp: [293.66, 392.0] },
      { f: 523.25, d: 1.0 },
      { f: 659.25, d: 1.0 },
      { f: 587.33, d: 1.5 },
      { f: 466.16, d: 1.3, chord: [116.54, 174.61, 220.0, 293.66], arp: [349.23, 466.16] },
      { f: 587.33, d: 1.0 },
      { f: 698.46, d: 1.0 },
      { f: 659.25, d: 1.4 },
      { f: 523.25, d: 1.2, chord: [130.81, 196.0, 233.08, 293.66], arp: [329.63, 392.0] },
      { f: 587.33, d: 1.0 },
      { f: 523.25, d: 1.0 },
      { f: 392.0, d: 1.7 }
    ];

    // Warm Celesta "Happy Birthday" (Scene 8)
    const birthdaySeq = [
      { f: 523.25, d: 0.55, chord: [174.61, 220.0, 261.63] },
      { f: 523.25, d: 0.45 },
      { f: 587.33, d: 1.0 },
      { f: 523.25, d: 1.0 },
      { f: 698.46, d: 1.0 },
      { f: 659.25, d: 1.7, chord: [130.81, 196.0, 261.63] },
      { f: 523.25, d: 0.55 },
      { f: 523.25, d: 0.45 },
      { f: 587.33, d: 1.0 },
      { f: 523.25, d: 1.0 },
      { f: 783.99, d: 1.0 },
      { f: 698.46, d: 1.7, chord: [174.61, 220.0, 261.63] },
      { f: 523.25, d: 0.55 },
      { f: 523.25, d: 0.45 },
      { f: 1046.5, d: 1.0, chord: [174.61, 261.63, 349.23] },
      { f: 880.0, d: 1.0 },
      { f: 698.46, d: 1.0, chord: [116.54, 174.61, 293.66] },
      { f: 659.25, d: 1.0 },
      { f: 587.33, d: 1.4 },
      { f: 932.33, d: 0.55, chord: [116.54, 233.08, 293.66] },
      { f: 932.33, d: 0.45 },
      { f: 880.0, d: 1.0, chord: [174.61, 220.0, 261.63] },
      { f: 698.46, d: 1.0 },
      { f: 783.99, d: 1.0, chord: [130.81, 196.0, 261.63] },
      { f: 698.46, d: 2.2, chord: [174.61, 220.0, 261.63, 349.23] }
    ];

    const seq = trackName === 'birthday' ? birthdaySeq : romanticSeq;
    const ms = trackName === 'birthday' ? 560 : 720;

    const tick = () => {
      if (!this.isPlaying || !this.ctx) return;
      const item = seq[this.step % seq.length];
      const target = trackName === 'birthday' ? this.track2Gain : this.track1Gain;
      const now = this.ctx.currentTime;

      if (item.chord) this.playWarmPad(item.chord, now, 3.2, target);
      if (item.arp) {
        item.arp.forEach((af, i) => this.playCelestaNote(af, now + 0.14 + i * 0.12, 0.9, target, 0.055));
      }
      this.playCelestaNote(item.f, now, item.d * 1.45, target, trackName === 'birthday' ? 0.15 : 0.13);
      this.step++;
    };

    tick();
    this.timer = setInterval(tick, ms);
  }

  toggleMute() {
    this.init();
    this.isPlaying = !this.isPlaying;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isPlaying ? this.volume : 0,
        this.ctx.currentTime,
        0.12
      );
    }
    if (this.customAudio1 && this.currentTrack === 'opening') {
      if (this.isPlaying) this.customAudio1.play().catch(() => {});
      else this.customAudio1.pause();
    }
    if (this.customAudio2 && this.currentTrack === 'birthday') {
      if (this.isPlaying) this.customAudio2.play().catch(() => {});
      else this.customAudio2.pause();
    }
    return this.isPlaying;
  }

  playSfx(type, pitchShift = 0) {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.28, this.volume), now);
    g.connect(this.ctx.destination);

    if (type === 'envelope') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        this.playCelestaNote(f, now + i * 0.065, 1.2, g, 0.12)
      );
    } else if (type === 'gift') {
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, i) =>
        this.playCelestaNote(f, now + i * 0.055, 1.0, g, 0.12)
      );
    } else if (type === 'countdown') {
      const base = 523.25 * Math.pow(1.12246, pitchShift);
      this.playCelestaNote(base, now, 1.3, g, 0.2);
      this.playCelestaNote(base * 2, now + 0.03, 1.0, g, 0.09);
    } else if (type === 'wish') {
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98, 2093.0].forEach((f, i) =>
        this.playCelestaNote(f, now + i * 0.06, 1.6, g, 0.13)
      );
    } else if (type === 'sparkle') {
      this.playCelestaNote(1318.5 + Math.random() * 400, now, 0.45, g, 0.045);
    }
  }
}

const audioEngine = new RomanticAudioEngine();

/**
 * ============================================================================
 * 5. THEME-SYNCED INTERACTIVE AMBIENT CANVAS
 * Light scenes: drifting translucent blush rose petals + golden dust motes.
 * Dark scenes: twinkling multi-depth stars, shooting stars, bokeh & petal hearts.
 * Click/tap anywhere: delicate rose-gold / champagne sparkle & heart burst.
 * ============================================================================
 */
function AmbientCanvas({ mode, reducedMotion }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);
  const burstsRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      pointerRef.current = {
        x: (cx / window.innerWidth - 0.5) * 2,
        y: (cy / window.innerHeight - 0.5) * 2
      };
    };

    const onClick = (e) => {
      if (reducedMotion) return;
      const x = e.clientX;
      const y = e.clientY;
      const colors =
        modeRef.current === 'light'
          ? ['#D47A8D', '#C98C7B', '#E89982', '#F5D89A']
          : ['#F5D89A', '#F8C8D4', '#F3C882', '#FFF7F2'];
      for (let i = 0; i < 9; i++) {
        const angle = (Math.PI * 2 * i) / 9 + Math.random() * 0.35;
        const speed = 1.0 + Math.random() * 2.1;
        burstsRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          life: 1,
          size: 3 + Math.random() * 3.5,
          color: colors[i % colors.length],
          isHeart: i % 3 === 0
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('click', onClick);

    const stars = Array.from({ length: 76 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.022
    }));

    const petals = Array.from({ length: 20 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 6 + Math.random() * 6,
      vy: 0.3 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.35,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.02,
      color: Math.random() > 0.4 ? 'rgba(212, 122, 141, 0.25)' : 'rgba(201, 140, 123, 0.22)'
    }));

    const motes = Array.from({ length: 26 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.2,
      vy: -0.15 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2
    }));

    const floatingHearts = Array.from({ length: 12 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 7 + Math.random() * 6,
      vy: -0.26 - Math.random() * 0.3,
      drift: Math.random() * Math.PI * 2
    }));

    const shootingStars = [];
    let frame = 0;

    const drawHeart = (x, y, s, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s / 12, s / 12);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.bezierCurveTo(-6, -2, -12, 4, 0, 13);
      ctx.bezierCurveTo(12, 4, 6, -2, 0, 4);
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const px = reducedMotion ? 0 : pointerRef.current.x * -12;
      const py = reducedMotion ? 0 : pointerRef.current.y * -12;
      const isLight = modeRef.current === 'light';

      if (isLight) {
        motes.forEach((m) => {
          if (!reducedMotion) {
            m.y += m.vy;
            m.phase += 0.02;
            if (m.y < -10) {
              m.y = canvas.height + 10;
              m.x = Math.random() * canvas.width;
            }
          }
          const alpha = 0.2 + ((Math.sin(m.phase) + 1) / 2) * 0.35;
          ctx.fillStyle = `rgba(201, 140, 123, ${alpha})`;
          ctx.beginPath();
          ctx.arc(m.x + px * 0.5, m.y + py * 0.5, m.r, 0, Math.PI * 2);
          ctx.fill();
        });

        if (!reducedMotion) {
          petals.forEach((p) => {
            p.y += p.vy;
            p.x += p.vx + Math.sin(frame * 0.014 + p.rot) * 0.25;
            p.rot += p.vrot;
            if (p.y > canvas.height + 20) {
              p.y = -20;
              p.x = Math.random() * canvas.width;
            }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        }
      } else {
        stars.forEach((s) => {
          s.phase += s.speed;
          const alpha = 0.22 + ((Math.sin(s.phase) + 1) / 2) * 0.74;
          ctx.fillStyle = `rgba(255, 247, 242, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x + px, s.y + py, s.r, 0, Math.PI * 2);
          ctx.fill();
        });

        if (!reducedMotion) {
          floatingHearts.forEach((h) => {
            h.y += h.vy;
            h.drift += 0.015;
            if (h.y < -24) {
              h.y = canvas.height + 24;
              h.x = Math.random() * canvas.width;
            }
            drawHeart(h.x + Math.sin(h.drift) * 14, h.y, h.size, '#F8C8D4', 0.26);
          });

          if (frame % 260 === 0) {
            shootingStars.push({
              x: Math.random() * canvas.width * 0.7,
              y: Math.random() * canvas.height * 0.35,
              vx: 7 + Math.random() * 4,
              vy: 2.5 + Math.random() * 2,
              life: 1
            });
          }
          for (let i = shootingStars.length - 1; i >= 0; i--) {
            const st = shootingStars[i];
            st.x += st.vx;
            st.y += st.vy;
            st.life -= 0.024;
            if (st.life <= 0) {
              shootingStars.splice(i, 1);
              continue;
            }
            const grad = ctx.createLinearGradient(
              st.x,
              st.y,
              st.x - st.vx * 10,
              st.y - st.vy * 10
            );
            grad.addColorStop(0, `rgba(245, 216, 154, ${st.life})`);
            grad.addColorStop(1, 'transparent');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x - st.vx * 10, st.y - st.vy * 10);
            ctx.stroke();
          }
        }
      }

      for (let i = burstsRef.current.length - 1; i >= 0; i--) {
        const b = burstsRef.current[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.035;
        b.life -= 0.025;
        if (b.life <= 0) {
          burstsRef.current.splice(i, 1);
          continue;
        }
        if (b.isHeart) {
          drawHeart(b.x, b.y, b.size * 1.35, b.color, b.life);
        } else {
          ctx.save();
          ctx.globalAlpha = b.life;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(loop);
    };

    loop();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[1]" />;
}

/**
 * ============================================================================
 * 6. SEVEN DISTINCT BESPOKE ROMANTIC SVG ILLUSTRATIONS (2020 — 2026)
 * Displayed gracefully on each birthday Polaroid until real photos are added.
 * ============================================================================
 */
function YearBirthdayIllustration({ type, year }) {
  const badge = (
    <g>
      <rect x="18" y="16" width="62" height="24" rx="12" fill="rgba(255,248,245,0.82)" />
      <text
        x="49"
        y="32"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="#3E242B"
        fontFamily="Georgia, serif"
      >
        {year}
      </text>
    </g>
  );

  switch (type) {
    case 'y2020': // First Spark / Sunset Meet
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2020" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBE3E8" />
              <stop offset="55%" stopColor="#FDE4D3" />
              <stop offset="100%" stopColor="#E89982" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2020)" />
          <circle cx="160" cy="136" r="44" fill="#FFF8F5" opacity="0.9" />
          <path d="M0 198 Q110 176 220 198 T320 190 L320 240 L0 240 Z" fill="#432037" opacity="0.72" />
          <path d="M160 124 C153 114, 140 118, 146 129 L160 142 L174 129 C180 118, 167 114, 160 124 Z" fill="#D47A8D" />
          {badge}
        </svg>
      );
    case 'y2021': // New Year Surprises / Floating Lanterns
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2021" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6EE" />
              <stop offset="60%" stopColor="#FBE3E8" />
              <stop offset="100%" stopColor="#E8A8B4" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2021)" />
          {[[88,92,16],[160,64,20],[232,102,15],[124,142,13],[204,150,14]].map(([x,y,r],i)=>(
            <g key={i}>
              <circle cx={x} cy={y} r={r+7} fill="#F5D89A" opacity="0.28" />
              <rect x={x-r*0.65} y={y-r*0.8} width={r*1.3} height={r*1.6} rx="6" fill="#FFF8F5" stroke="#C98C7B" strokeWidth="1.5" />
            </g>
          ))}
          {badge}
        </svg>
      );
    case 'y2022': // Stronger Together / Rainbows & Soft Clouds
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2022" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCF7F0" />
              <stop offset="100%" stopColor="#F4E4DF" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2022)" />
          <path d="M56 184 A104 104 0 0 1 264 184" fill="none" stroke="#D47A8D" strokeWidth="8" opacity="0.45" />
          <path d="M72 184 A88 88 0 0 1 248 184" fill="none" stroke="#E89982" strokeWidth="8" opacity="0.45" />
          <path d="M88 184 A72 72 0 0 1 232 184" fill="none" stroke="#F5D89A" strokeWidth="8" opacity="0.6" />
          <ellipse cx="92" cy="186" rx="46" ry="20" fill="#FFF8F5" />
          <ellipse cx="228" cy="186" rx="46" ry="20" fill="#FFF8F5" />
          {badge}
        </svg>
      );
    case 'y2023': // Pure Magic & Laughter / Rose Garden Blooms
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2023" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF8F5" />
              <stop offset="100%" stopColor="#FBE3E8" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2023)" />
          <path d="M0 190 Q160 158 320 190 L320 240 L0 240 Z" fill="#C98C7B" opacity="0.24" />
          {[[72,148,'#D47A8D'],[134,126,'#E89982'],[192,150,'#E8A8B4'],[248,132,'#D47A8D'],[162,170,'#C98C7B']].map(([cx,cy,fill],i)=>(
            <g key={i}>
              <circle cx={cx} cy={cy} r="17" fill={fill} opacity="0.78" />
              <circle cx={cx} cy={cy} r="6" fill="#FFF8F5" opacity="0.88" />
            </g>
          ))}
          {badge}
        </svg>
      );
    case 'y2024': // Five Years of Us / Five Golden Stars
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2024" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#261428" />
              <stop offset="100%" stopColor="#432037" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2024)" />
          {[[76,126],[118,96],[160,82],[202,96],[244,126]].map(([cx,cy],i)=>(
            <g key={i}>
              <circle cx={cx} cy={cy} r="13" fill="#F5D89A" opacity="0.22" />
              <circle cx={cx} cy={cy} r="4.5" fill="#F5D89A" />
            </g>
          ))}
          <path d="M76 126 L118 96 L160 82 L202 96 L244 126" fill="none" stroke="#F8C8D4" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
          {badge}
        </svg>
      );
    case 'y2025': // Still My Favorite Person / Twin Cups & Warm Light
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2025" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6EE" />
              <stop offset="100%" stopColor="#FDE4D3" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2025)" />
          <rect y="170" width="320" height="70" fill="#C98C7B" opacity="0.25" />
          <rect x="86" y="130" width="52" height="42" rx="10" fill="#FFF8F5" stroke="#C98C7B" strokeWidth="2" />
          <rect x="176" y="136" width="48" height="36" rx="10" fill="#FBE3E8" stroke="#C98C7B" strokeWidth="2" />
          <path d="M160 92 C153 82, 139 86, 145 97 L160 110 L175 97 C181 86, 167 82, 160 92 Z" fill="#D47A8D" />
          {badge}
        </svg>
      );
    default: // y2026 — Lucky Seven & Forever / Crescent Moon & 7 Stars
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="g2026" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B1026" />
              <stop offset="65%" stopColor="#19234D" />
              <stop offset="100%" stopColor="#432037" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#g2026)" />
          <circle cx="242" cy="58" r="22" fill="#F5D89A" opacity="0.92" />
          <circle cx="252" cy="52" r="19" fill="#131B3E" />
          {[[60,152],[92,126],[126,106],[160,96],[194,106],[228,126],[260,152]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r={i===3?4.5:2.8} fill="#F5D89A" />
          ))}
          <text x="160" y="172" textAnchor="middle" fontSize="18" fill="#F8C8D4" fontFamily="Georgia, serif" fontStyle="italic">
            7th Birthday
          </text>
          {badge}
        </svg>
      );
  }
}

/**
 * ============================================================================
 * 7. FINALE CANVAS (CHAMPAGNE GOLD & BLUSH FIREWORKS + GOLDEN CONFETTI)
 * ============================================================================
 */
function FinaleFireworksCanvas({ wishTrigger, reducedMotion }) {
  const canvasRef = useRef(null);
  const fireworksRef = useRef([]);
  const confettiRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ['#F5D89A', '#F3C882', '#F8C8D4', '#E8A8B4', '#FFF7F2'];

    confettiRef.current = Array.from({ length: reducedMotion ? 16 : 62 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      w: 5 + Math.random() * 5,
      h: 3 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 0.8,
      vy: 0.7 + Math.random() * 1.25,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.08,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));

    const spawnBurst = (cx, cy, count = 44) => {
      const mainColor = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.5 + Math.random() * 3.9;
        fireworksRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.011 + Math.random() * 0.013,
          size: 1.8 + Math.random() * 2.3,
          color: Math.random() > 0.35 ? mainColor : '#F5D89A'
        });
      }
    };

    let t = 0;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!reducedMotion) {
        t++;
        if (t % 72 === 0) {
          spawnBurst(
            canvas.width * (0.15 + Math.random() * 0.7),
            canvas.height * (0.12 + Math.random() * 0.34),
            38
          );
        }
      }

      confettiRef.current.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vrot;
        if (c.y > canvas.height + 16) {
          c.y = -16;
          c.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.76;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      });

      for (let i = fireworksRef.current.length - 1; i >= 0; i--) {
        const p = fireworksRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.986;
        p.life -= p.decay;
        if (p.life <= 0) {
          fireworksRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    canvas._grandFinale = () => {
      for (let b = 0; b < 6; b++) {
        setTimeout(() => {
          spawnBurst(
            canvas.width * (0.15 + b * 0.14),
            canvas.height * (0.16 + (b % 2) * 0.14),
            54
          );
        }, b * 170);
      }
    };

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (wishTrigger > 0 && canvasRef.current?._grandFinale) {
      canvasRef.current._grandFinale();
    }
  }, [wishTrigger]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />;
}

/**
 * ============================================================================
 * 8. SCENE 1: SECRET INVITATION (LIGHT — BLUSH PEARL & ROSE GOLD)
 * ============================================================================
 */
function Scene1Invitation({ config, onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    audioEngine.playSfx('envelope');
    audioEngine.startTrack('opening');
    setTimeout(() => onOpen(), 1350);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 text-center relative">
      {opening && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-30">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="absolute text-lg"
              style={{
                animation: 'burstOut 1.15s ease-out forwards',
                '--tx': `${Math.cos((i / 16) * Math.PI * 2) * 155}px`,
                '--ty': `${Math.sin((i / 16) * Math.PI * 2) * 155 - 30}px`
              }}
            >
              {i % 2 === 0 ? '❤️' : '✨'}
            </span>
          ))}
        </div>
      )}

      {/* 3D Luxury Cream & Rose-Gold Envelope */}
      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        aria-label="Open your surprise"
        className="relative w-72 sm:w-84 h-48 sm:h-52 cursor-pointer mb-10 group select-none"
        style={{ perspective: '1100px' }}
      >
        <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-[#D47A8D]/20 via-[#C98C7B]/20 to-[#FBE3E8]/45 blur-2xl opacity-90" />

        <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#FFFDFB] via-[#FDF0F3] to-[#F7DCE3] border border-[#C98C7B]/55 shadow-[0_22px_50px_rgba(59,33,44,0.14)] overflow-visible">
          {/* Rising Keepsake Card */}
          <div
            className={`absolute left-4 right-4 top-3 bottom-3 rounded-xl bg-[#FFFDFB] border border-[#C98C7B]/50 shadow-md flex flex-col items-center justify-center p-4 transition-all duration-700 ${
              opening ? '-translate-y-24 opacity-100 scale-105' : 'translate-y-1 opacity-95'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#C98C7B] mb-1" />
            <p className="font-cursive text-3xl text-[#3B212C]">For You, {config.girlfriendName}</p>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C98C7B] to-transparent mt-1" />
          </div>

          {/* Front Pocket */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: 'linear-gradient(145deg, #FFF9F7 0%, #FBE3E8 60%, #F5D5DE 100%)',
              clipPath: 'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)',
              borderBottom: '1px solid rgba(201,140,123,0.4)'
            }}
          />

          {/* 3D Top Flap */}
          <div
            className="absolute top-0 left-0 right-0 h-28 origin-top transition-transform duration-700 ease-in-out rounded-t-2xl border-t border-[#C98C7B]/45"
            style={{
              background: 'linear-gradient(180deg, #F8DCE4 0%, #F2CAD6 100%)',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transform: opening ? 'rotateX(175deg)' : 'rotateX(0deg)',
              zIndex: opening ? 0 : 20
            }}
          />

          {/* Dusty-Rose Wax Heart Seal */}
          <div
            className={`absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-500 ${
              opening ? 'scale-0 opacity-0' : 'scale-100 opacity-100 group-hover:scale-110'
            }`}
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E2A999] via-[#C98C7B] to-[#A65E52] p-[2px] shadow-[0_6px_22px_rgba(181,114,104,0.45)]">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-[#D47A8D] to-[#9E4656] flex items-center justify-center border border-[#FFF8F5]/40">
                <Heart className="w-6 h-6 text-[#FFF8F5] fill-[#FBE3E8]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <h1 className="font-cursive text-5xl sm:text-6xl text-[#3B212C] mb-2">
        Hey Beautiful! ❤️
      </h1>
      <p className="font-serif text-xl sm:text-2xl text-[#5E3A47] max-w-xl leading-relaxed mb-8">
        Someone has planned something special for you...
      </p>

      <button
        onClick={handleOpen}
        disabled={opening}
        className="btn-rose-gold px-9 py-4 rounded-full text-[#FFF8F5] font-medium text-base sm:text-lg flex items-center gap-2 cursor-pointer"
      >
        <span>{opening ? 'Opening Your Surprise...' : 'Open Your Surprise ✨'}</span>
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * 9. SCENE 2: A MAGICAL BEGINNING (DARK — STARRY MIDNIGHT INDIGO & CHAMPAGNE)
 * ============================================================================
 */
function Scene2Beginning({ onNext }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-5 text-center relative">
      {/* Glowing Crescent Moon */}
      <div className="relative mb-9 animate-floatSlow">
        <div className="absolute -inset-6 rounded-full bg-[#F5D89A]/20 blur-2xl animate-pulse" />
        <div className="w-26 h-26 sm:w-30 sm:h-30 rounded-full bg-gradient-to-br from-[#FFF7F2] via-[#F5D89A] to-[#D9A962] shadow-[0_0_60px_rgba(245,216,154,0.45)] relative overflow-hidden">
          <div className="absolute -right-4 -top-2 w-22 h-22 sm:w-26 sm:h-26 rounded-full bg-[#0F1736]" />
        </div>
        <Sparkles className="w-5 h-5 text-[#F5D89A] absolute -top-2 -left-5 animate-pulse" />
        <Star className="w-4 h-4 text-[#F8C8D4] fill-[#F8C8D4] absolute bottom-2 -right-5 animate-pulse" />
      </div>

      <div className="glass-dark max-w-2xl p-8 sm:p-11 rounded-3xl mb-10 animate-fadeUp">
        <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#FFF7F2] leading-snug mb-4">
          “Some people make ordinary days feel magical. And you are one of those people.”
        </h2>
        <p className="text-sm sm:text-base text-[#F8C8D4]/90 tracking-wide">
          And my favorite story began the day you walked into my life.
        </p>
      </div>

      <button
        onClick={onNext}
        className="btn-champagne px-9 py-4 rounded-full text-[#19234D] font-semibold text-base sm:text-lg flex items-center gap-2 cursor-pointer"
      >
        <span>Let&apos;s Begin 💕</span>
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * 10. SCENE 3: SEVEN YEARS OF US (LIGHT — BLUSH PEARL & ROSE GOLD)
 * ============================================================================
 */
function Scene3Special({ cards, onNext }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timers = cards.map((_, idx) =>
      setTimeout(() => setVisibleCount((c) => Math.max(c, idx + 1)), 350 + idx * 450)
    );
    return () => timers.forEach(clearTimeout);
  }, [cards]);

  const renderIcon = (icon) => {
    if (icon === 'sparkles') return <Sparkles className="w-5 h-5 text-[#B57268]" />;
    if (icon === 'heart') return <Heart className="w-5 h-5 text-[#D47A8D] fill-[#FBE3E8]" />;
    if (icon === 'star') return <Star className="w-5 h-5 text-[#C98C7B] fill-[#F5D89A]" />;
    return <Wand2 className="w-5 h-5 text-[#B57268]" />;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 max-w-5xl mx-auto">
      <div className="text-center mb-9">
        <h2 className="font-cursive text-5xl sm:text-6xl text-[#3B212C]">
          Why You Are Special
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full mb-10">
        {cards.map((card, idx) => {
          const isVisible = idx < visibleCount;
          return (
            <div
              key={card.id}
              onClick={() => audioEngine.playSfx('sparkle')}
              className={`glass-light rounded-3xl p-6 sm:p-7 transition-all duration-700 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(181,114,104,0.16)] cursor-pointer relative overflow-hidden ${
                isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#FBE3E8]/75 border border-[#C98C7B]/35 flex items-center justify-center">
                  {renderIcon(card.icon)}
                </div>
                <span className="font-serif text-lg text-[#C98C7B]/85 tracking-widest">
                  {card.numeral}
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3B212C] leading-snug mb-2">
                {card.title}
              </h3>
              <p className="text-sm sm:text-base text-[#6E4953] leading-relaxed">
                {card.text}
              </p>
            </div>
          );
        })}
      </div>

      <button
        onClick={onNext}
        className={`btn-rose-gold px-8 py-3.5 rounded-full text-[#FFF8F5] font-medium flex items-center gap-2 transition-all duration-500 cursor-pointer ${
          visibleCount >= cards.length
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 pointer-events-none translate-y-4'
        }`}
      >
        <span>Read My Letter 💌</span>
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * 11. SCENE 4: A LETTER FROM MY HEART (LIGHT — HEIRLOOM IVORY & SOFT ROSE)
 * ============================================================================
 */
function Scene4Letter({ letter, onUpdateLetter, onNext }) {
  const [unfolded, setUnfolded] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(letter);

  useEffect(() => setDraft(letter), [letter]);

  useEffect(() => {
    if (!unfolded || editing || typedLength >= letter.length) return;
    const t = setTimeout(() => setTypedLength((p) => Math.min(letter.length, p + 2)), 20);
    return () => clearTimeout(t);
  }, [unfolded, typedLength, letter, editing]);

  const handleUnfold = () => {
    audioEngine.playSfx('envelope');
    setUnfolded(true);
  };

  const handleSave = () => {
    onUpdateLetter(draft);
    setTypedLength(draft.length);
    setEditing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 max-w-3xl mx-auto">
      <p className="font-serif italic text-center text-xl sm:text-2xl text-[#5E3A47] max-w-2xl mb-8 leading-relaxed">
        “I may not have a thousand words to describe you, but I have a thousand reasons to make you smile.”
      </p>

      {!unfolded ? (
        <div
          onClick={handleUnfold}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleUnfold()}
          className="glass-light rounded-3xl p-10 sm:p-12 text-center cursor-pointer hover:scale-[1.02] transition-all duration-300 group max-w-md w-full"
        >
          <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-[#F4E4DF] border border-[#B57268]/45 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Feather className="w-8 h-8 text-[#B57268]" />
          </div>
          <h3 className="font-cursive text-4xl text-[#3B212C] mb-2">A Letter From My Heart</h3>
          <p className="text-sm text-[#7A5461] mb-6">Tap to unfold the heirloom stationery</p>
          <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3B212C] text-sm font-medium text-[#FFF8F5]">
            Unfold Letter ✨
          </span>
        </div>
      ) : (
        <div className="w-full rounded-3xl bg-[#FFFDF9] text-[#3B212C] p-6 sm:p-10 shadow-[0_22px_60px_rgba(59,33,44,0.12)] border border-[#B57268]/50 relative animate-fadeUp">
          <div className="absolute inset-2.5 rounded-2xl border border-[#B57268]/25 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B57268]/25 pb-4 mb-5">
              <span className="font-cursive text-3xl sm:text-4xl text-[#8C3B4E]">
                From My Heart
              </span>
              <div className="flex items-center gap-2">
                {!editing && typedLength < letter.length && (
                  <button
                    onClick={() => setTypedLength(letter.length)}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#FBE3E8] text-[#5E2B42] hover:bg-[#F5D2DC] transition cursor-pointer"
                  >
                    Skip Typing
                  </button>
                )}
                <button
                  onClick={() => setEditing(!editing)}
                  className="text-xs px-3 py-1.5 rounded-full bg-[#F4E4DF] text-[#5E2B42] hover:bg-[#ECD4CC] transition flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {editing ? 'Cancel' : 'Edit Letter'}
                </button>
              </div>
            </div>

            {editing ? (
              <div className="space-y-3">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={10}
                  className="w-full rounded-2xl border border-[#B57268]/50 bg-[#FCF7F0] p-4 text-sm sm:text-base text-[#3B212C] focus:outline-none focus:ring-2 focus:ring-[#D47A8D]"
                />
                <button
                  onClick={handleSave}
                  className="btn-rose-gold px-6 py-2 rounded-full text-[#FFF8F5] text-sm font-medium cursor-pointer"
                >
                  Save Letter ❤️
                </button>
              </div>
            ) : (
              <div className="font-serif text-lg sm:text-xl leading-relaxed whitespace-pre-wrap min-h-[240px] text-[#3B212C]">
                {letter.slice(0, typedLength)}
                {typedLength < letter.length && (
                  <span className="inline-block w-0.5 h-5 bg-[#B57268] ml-0.5 animate-pulse align-middle" />
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {unfolded && (
        <button
          onClick={onNext}
          className="btn-rose-gold mt-8 px-8 py-3.5 rounded-full text-[#FFF8F5] font-medium flex items-center gap-2 cursor-pointer"
        >
          <span>Open Our Memories 📸</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * 12. SCENE 5: OUR 7 BIRTHDAYS TOGETHER (2020 — 2026) (GOLDEN HOUR PEACH)
 * Dedicated Polaroid + 1-tap photo upload for each year + Lightbox Gallery.
 * ============================================================================
 */
function Scene5Birthdays({ birthdays, onUpdateBirthday, onNext }) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);
  const [editingCaption, setEditingCaption] = useState(false);
  const [captionDraft, setCaptionDraft] = useState('');

  const handlePhotoUpload = async (bdayId, file) => {
    if (!file) return;
    setUploadingId(bdayId);
    try {
      const compressed = await compressImageFile(file, 850, 0.78);
      onUpdateBirthday(bdayId, { customImage: compressed });
    } catch {
      // Fallback: ignore invalid files silently
    } finally {
      setUploadingId(null);
    }
  };

  const active = selectedIdx !== null ? birthdays[selectedIdx] : null;

  const openLightbox = (idx) => {
    setSelectedIdx(idx);
    setEditingCaption(false);
    setCaptionDraft(birthdays[idx].caption);
  };

  const navigateLightbox = (dir) => {
    const nextIdx = (selectedIdx + dir + birthdays.length) % birthdays.length;
    setSelectedIdx(nextIdx);
    setEditingCaption(false);
    setCaptionDraft(birthdays[nextIdx].caption);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-6 max-w-6xl mx-auto">
      {/* Warm Golden Fairy-Light Garland */}
      <div className="w-full max-w-4xl mb-4 overflow-hidden">
        <svg viewBox="0 0 800 50" className="w-full h-11">
          <path
            d="M0 10 Q200 44 400 16 T800 12"
            fill="none"
            stroke="rgba(201,140,123,0.48)"
            strokeWidth="1.4"
          />
          {[60, 145, 230, 315, 400, 485, 570, 655, 740].map((cx, i) => {
            const cy = i % 2 === 0 ? 23 : 28;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="10" fill="#E89982" opacity="0.32" />
                <circle cx={cx} cy={cy} r="4" fill="#FFF8F5" stroke="#C98C7B" strokeWidth="1" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="text-center mb-8">
        <h2 className="font-cursive text-5xl sm:text-6xl text-[#3E242B] mb-2">
          Our Little Memories
        </h2>
        <p className="font-serif italic text-[#633D47] max-w-2xl mx-auto text-lg sm:text-xl">
          “The best memories are not just remembered, they are felt all over again.”
        </p>
      </div>

      {/* 7 Dedicated Polaroid Cards (2020 to 2026) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full mb-10">
        {birthdays.map((bday, idx) => (
          <div
            key={bday.id}
            className="bg-[#FFFDFB] p-3 pb-4 rounded-xl shadow-[0_14px_34px_rgba(62,36,43,0.12)] border border-[#C98C7B]/30 transition-all duration-300 hover:scale-[1.03] hover:z-20 hover:rotate-0 group relative flex flex-col"
            style={{ transform: `rotate(${bday.tilt || 0}deg)` }}
          >
            {/* Rose-Gold Washi Tape Strip */}
            <div className="w-14 h-3.5 bg-[#E89982]/55 backdrop-blur-sm absolute -top-2 left-1/2 -translate-x-1/2 rounded-sm" />

            {/* Photo Area (Click to open Lightbox) */}
            <div
              onClick={() => openLightbox(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(idx)}
              className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#FFF6EE] mb-3 relative cursor-pointer"
            >
              {bday.customImage ? (
                <img
                  src={bday.customImage}
                  alt={`${bday.year} — ${bday.title}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <YearBirthdayIllustration type={bday.svgType} year={bday.year} />
              )}

              {/* Year Badge Overlay */}
              <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-[#3E242B]/75 backdrop-blur-sm text-[10px] font-semibold tracking-wider text-[#FFF6EE]">
                {bday.year}
              </div>
            </div>

            {/* Polaroid Text */}
            <div
              onClick={() => openLightbox(idx)}
              className="text-center cursor-pointer flex-1"
            >
              <p className="font-cursive text-2xl sm:text-3xl text-[#3E242B] leading-tight mt-0.5">
                {bday.title}
              </p>
              <p className="text-xs text-[#6E4953] mt-1.5 line-clamp-2 px-1 leading-relaxed">
                {bday.caption}
              </p>
            </div>

            {/* Direct 1-Tap Photo Upload & Remove Controls */}
            <div className="mt-3 pt-2.5 border-t border-[#C98C7B]/20 flex items-center justify-center gap-2">
              <label
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF6EE] hover:bg-[#FDE4D3] border border-[#C98C7B]/40 text-[11px] font-medium text-[#3E242B] cursor-pointer transition"
              >
                <Camera className="w-3.5 h-3.5 text-[#B57268]" />
                <span>
                  {uploadingId === bday.id
                    ? 'Saving...'
                    : bday.customImage
                    ? 'Change Photo'
                    : `Add ${bday.year} Photo`}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    handlePhotoUpload(bday.id, e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </label>

              {bday.customImage && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateBirthday(bday.id, { customImage: null });
                  }}
                  title="Remove photo"
                  aria-label={`Remove ${bday.year} photo`}
                  className="p-1.5 rounded-full bg-[#FBE3E8]/70 hover:bg-[#FBE3E8] text-[#9E4656] transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        className="btn-rose-gold px-8 py-3.5 rounded-full text-[#FFF8F5] font-medium flex items-center gap-2 cursor-pointer"
      >
        <span>Three Little Surprises 🎁</span>
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Fullscreen Lightbox Gallery Across All 7 Birthdays */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1026]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="glass-dark max-w-2xl w-full rounded-3xl overflow-hidden p-5 sm:p-6 relative animate-fadeUp text-[#FFF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#19234D] mb-4 relative">
              {active.customImage ? (
                <img
                  src={active.customImage}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <YearBirthdayIllustration type={active.svgType} year={active.year} />
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => navigateLightbox(-1)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                aria-label="Previous year"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center flex-1">
                <p className="text-xs uppercase tracking-[0.22em] text-[#F5D89A] flex items-center justify-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{active.year}</span>
                </p>
                <h3 className="font-cursive text-4xl text-[#FFF7F2] mt-1">{active.title}</h3>

                {editingCaption ? (
                  <div className="mt-2 space-y-2">
                    <textarea
                      rows={2}
                      value={captionDraft}
                      onChange={(e) => setCaptionDraft(e.target.value)}
                      className="w-full rounded-xl bg-white/10 border border-[#F5D89A]/40 p-2.5 text-sm text-[#FFF7F2] focus:outline-none"
                    />
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setEditingCaption(false)}
                        className="px-3 py-1 rounded-full bg-white/10 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          onUpdateBirthday(active.id, { caption: captionDraft });
                          setEditingCaption(false);
                        }}
                        className="px-4 py-1 rounded-full bg-[#F5D89A] text-[#19234D] text-xs font-semibold cursor-pointer"
                      >
                        Save Caption
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="font-serif text-base sm:text-lg text-[#F8C8D4]/95 leading-relaxed mt-2">
                    {active.caption}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#F5D89A]/40 text-xs cursor-pointer transition">
                    <Camera className="w-3.5 h-3.5 text-[#F5D89A]" />
                    <span>{active.customImage ? 'Replace Photo' : `Upload ${active.year} Photo`}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handlePhotoUpload(active.id, e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </label>

                  {!editingCaption && (
                    <button
                      onClick={() => setEditingCaption(true)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs cursor-pointer transition"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#F8C8D4]" />
                      <span>Edit Caption</span>
                    </button>
                  )}
                </div>
              </div>

              <button
                onClick={() => navigateLightbox(1)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                aria-label="Next year"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * 13. SCENE 6: THREE LITTLE SURPRISES (DARK — CANDLELIT DUSK MAUVE)
 * ============================================================================
 */
function Scene6Gifts({ gifts, openedGifts, onOpenGift, onNext }) {
  const allOpened = openedGifts.length >= gifts.length;
  const atLeastOne = openedGifts.length >= 1;

  const boxStyles = {
    champagneGold: {
      box: 'from-[#F5D89A] via-[#DFB46B] to-[#BA8B46]',
      ribbon: '#FFF7F2'
    },
    dustyRose: {
      box: 'from-[#E8A8B4] via-[#C97B8D] to-[#964A5E]',
      ribbon: '#F3C882'
    },
    plumPearl: {
      box: 'from-[#6B3354] via-[#4A203A] to-[#2E1226]',
      ribbon: '#F5D89A'
    }
  };

  const handleOpen = (id) => {
    if (openedGifts.includes(id)) return;
    audioEngine.playSfx('gift');
    onOpenGift(id);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 max-w-5xl mx-auto">
      <div className="text-center mb-9">
        <p className="text-xs uppercase tracking-[0.28em] text-[#F3C882] mb-2">
          Chapter Five • Candlelit Keepsakes
        </p>
        <h2 className="font-cursive text-5xl sm:text-6xl text-[#FFF7F2] mb-2">
          Three Little Surprises
        </h2>
        <p className="text-sm sm:text-base text-[#E8A8B4]">
          {openedGifts.length} of {gifts.length} surprises opened — tap each gift box to unwrap
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-10">
        {gifts.map((gift) => {
          const isOpened = openedGifts.includes(gift.id);
          const style = boxStyles[gift.theme] || boxStyles.champagneGold;
          return (
            <div
              key={gift.id}
              onClick={() => handleOpen(gift.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleOpen(gift.id)}
              className={`glass-dark rounded-3xl p-6 flex flex-col items-center text-center transition-all duration-500 min-h-[320px] justify-center relative overflow-hidden ${
                isOpened ? 'shadow-[0_0_40px_rgba(243,200,130,0.24)]' : 'cursor-pointer hover:-translate-y-2'
              }`}
            >
              {!isOpened ? (
                <div className="flex flex-col items-center">
                  <div className="relative w-28 h-28 mb-6 animate-floatSlow">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                      <div className="w-6 h-5 rounded-full border-4" style={{ borderColor: style.ribbon }} />
                      <div className="w-6 h-5 rounded-full border-4" style={{ borderColor: style.ribbon }} />
                    </div>
                    <div
                      className={`absolute top-0 -left-1.5 -right-1.5 h-8 rounded-lg bg-gradient-to-r ${style.box} shadow-md z-10 border border-white/30`}
                    />
                    <div
                      className={`absolute top-7 inset-x-0 bottom-0 rounded-b-xl bg-gradient-to-br ${style.box} shadow-xl border border-white/20 overflow-hidden`}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 opacity-90"
                        style={{ backgroundColor: style.ribbon }}
                      />
                      <div
                        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 opacity-90"
                        style={{ backgroundColor: style.ribbon }}
                      />
                    </div>
                  </div>
                  <span className="text-xs uppercase tracking-[0.24em] text-[#F3C882] mb-1">
                    {gift.label}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#FFF7F2] mb-3">{gift.title}</h3>
                  <span className="text-xs text-[#FFF7F2]/90 bg-white/10 border border-[#F3C882]/35 px-4 py-1.5 rounded-full">
                    Tap to Unwrap ✨
                  </span>
                </div>
              ) : (
                <div className="animate-fadeUp flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-[#F3C882]/50 flex items-center justify-center mb-4">
                    <Gift className="w-5 h-5 text-[#F3C882]" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#F3C882] mb-1">
                    {gift.title}
                  </span>
                  <p className="font-serif text-lg text-[#FFF7F2] leading-relaxed mt-2">
                    “{gift.message}”
                  </p>
                  <div className="mt-4 text-base tracking-widest">
                    {gift.symbol} ✨ {gift.symbol}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={onNext}
        disabled={!atLeastOne}
        className={`px-9 py-4 rounded-full font-semibold transition-all duration-500 flex items-center gap-2 ${
          allOpened
            ? 'btn-champagne text-[#261428] cursor-pointer'
            : atLeastOne
            ? 'bg-white/15 border border-[#F3C882]/45 text-[#FFF7F2] hover:bg-white/25 cursor-pointer'
            : 'bg-white/10 text-white/35 cursor-not-allowed'
        }`}
      >
        <span>
          {allOpened
            ? 'Ready for Something Magical ✨'
            : atLeastOne
            ? 'Continue (or unwrap the rest) ✨'
            : 'Open Your Gifts to Continue'}
        </span>
        {atLeastOne && <ChevronRight className="w-5 h-5" />}
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * 14. SCENE 7: MAGICAL COUNTDOWN (DARK — STARRY MIDNIGHT INDIGO & CHAMPAGNE)
 * ============================================================================
 */
function Scene7Countdown({ onComplete }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    audioEngine.playSfx('countdown', 0);
    const t1 = setTimeout(() => {
      setCount(2);
      audioEngine.playSfx('countdown', 2);
    }, 1350);
    const t2 = setTimeout(() => {
      setCount(1);
      audioEngine.playSfx('countdown', 4);
    }, 2700);
    const t3 = setTimeout(() => onComplete(), 4100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 text-center">
      <p className="font-serif italic text-2xl sm:text-3xl text-[#F5D89A] max-w-xl mb-12 animate-fadeUp">
        The most beautiful moment is waiting just around the corner...
      </p>

      <div className="relative flex items-center justify-center w-64 h-64">
        <div
          className="absolute inset-0 rounded-full border border-[#F5D89A]/45 border-dashed animate-spin"
          style={{ animationDuration: '14s' }}
        />
        <div
          className="absolute inset-5 rounded-full border border-[#C98C7B]/55 animate-spin"
          style={{ animationDuration: '10s', animationDirection: 'reverse' }}
        />
        <div
          key={`pulse-${count}`}
          className="absolute inset-8 rounded-full border border-[#F8C8D4]/50 animate-ping"
          style={{ animationDuration: '1.3s' }}
        />
        <span
          key={`num-${count}`}
          className="font-serif font-bold text-8xl sm:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7F2] via-[#F5D89A] to-[#D9A962] drop-shadow-[0_0_32px_rgba(245,216,154,0.75)] animate-countdownPop"
        >
          {count}
        </span>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 15. SCENE 8: GRAND BIRTHDAY FINALE (7-CANDLE PATISSERIE CAKE + FIREWORKS)
 * ============================================================================
 */
function Scene8Finale({ config, wishMade, onMakeWish, onReplay, reducedMotion }) {
  const [litCandles, setLitCandles] = useState(0);
  const [wishTrigger, setWishTrigger] = useState(0);

  // Light all 7 candles sequentially (one for each birthday together: 2020–2026)
  useEffect(() => {
    if (wishMade) return;
    const timers = [1, 2, 3, 4, 5, 6, 7].map((n, i) =>
      setTimeout(() => setLitCandles(n), 420 + i * 280)
    );
    return () => timers.forEach(clearTimeout);
  }, [wishMade]);

  const handleWish = () => {
    audioEngine.playSfx('wish');
    setWishTrigger((c) => c + 1);
    onMakeWish();
  };

  const balloons = [
    { left: '6%', grad: 'from-[#FFF7F2] to-[#F8C8D4]', delay: '0s', dur: '11.5s' },
    { left: '16%', grad: 'from-[#F5D89A] to-[#D9A962]', delay: '2.3s', dur: '13s' },
    { left: '80%', grad: 'from-[#F8C8D4] to-[#D47A8D]', delay: '1.1s', dur: '12s' },
    { left: '90%', grad: 'from-[#FFF7F2] to-[#F5D89A]', delay: '3.2s', dur: '10.8s' }
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[86vh] px-4 py-10 text-center overflow-hidden">
      <FinaleFireworksCanvas wishTrigger={wishTrigger} reducedMotion={reducedMotion} />

      {!reducedMotion &&
        balloons.map((b, i) => (
          <div
            key={i}
            className="fixed bottom-[-130px] pointer-events-none z-0"
            style={{
              left: b.left,
              animation: `floatUp ${b.dur} linear infinite`,
              animationDelay: b.delay
            }}
          >
            <div className={`w-12 h-15 sm:w-14 sm:h-17 rounded-full bg-gradient-to-br ${b.grad} opacity-75 shadow-lg relative`}>
              <div className="w-3 h-5 bg-white/45 rounded-full absolute top-2 left-2.5 rotate-[-24deg]" />
              <div className="w-[1px] h-16 bg-[#F5D89A]/45 absolute left-1/2 top-full" />
            </div>
          </div>
        ))}

      <div className="relative z-20 max-w-3xl mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#F5D89A]/35 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#F5D89A] mb-3">
          <span>OUR {config.milestoneNumber.toUpperCase()} BIRTHDAY TOGETHER</span>
        </div>

        <h1 className="font-cursive text-5xl sm:text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFF7F2] via-[#F5D89A] to-[#F8C8D4] drop-shadow-[0_0_28px_rgba(245,216,154,0.5)] mb-1">
          Happy Birthday, My Beautiful Girl!
        </h1>
        <p className="font-serif italic text-xl sm:text-2xl text-[#F8C8D4] mb-3">
          {config.girlfriendName} 🎂🎈❤️
        </p>

        {/* 3D Patisserie Birthday Cake with 7 Champagne Candles */}
        <div className="relative my-5 flex flex-col items-center select-none">
          <div
            className={`absolute -inset-12 rounded-full blur-3xl transition-opacity duration-1000 ${
              wishMade ? 'bg-[#F8C8D4]/15 opacity-45' : 'bg-[#F5D89A]/28 opacity-95'
            }`}
          />

          {/* 7 Slender Champagne Candles (One for Each Birthday Together) */}
          <div className="flex items-end justify-center gap-2.5 sm:gap-3.5 mb-[-4px] z-20">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => {
              const isLit = !wishMade && litCandles >= num;
              return (
                <div key={num} className="flex flex-col items-center">
                  <div className="h-8 flex items-end justify-center mb-0.5">
                    {isLit && (
                      <div className="w-2.5 h-5 sm:w-3 sm:h-6 rounded-full bg-gradient-to-t from-[#D97706] via-[#FDE047] to-[#FFF8F5] shadow-[0_0_16px_#FDE047] animate-flicker" />
                    )}
                    {wishMade && (
                      <div className="w-2 h-7 rounded-full bg-white/40 blur-[3px] animate-smokeRise" />
                    )}
                  </div>
                  <div className="w-2 h-11 sm:h-12 rounded-t-sm bg-gradient-to-b from-[#FFF7F2] via-[#F5D89A] to-[#C98C7B] border border-white/40 shadow-sm" />
                </div>
              );
            })}
          </div>

          {/* Top Ivory Buttercream Tier */}
          <div className="w-46 sm:w-52 h-15 sm:h-16 rounded-t-2xl bg-gradient-to-b from-[#FFFDFB] via-[#FFF4EE] to-[#F7E5DC] border-x border-t border-white/75 relative z-10 shadow-lg">
            <div className="flex justify-around px-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 bg-gradient-to-b from-[#D9A18E] to-[#B57268] rounded-b-full shadow-sm"
                  style={{ height: i % 2 === 0 ? '12px' : '19px' }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Ivory & Blush Buttercream Tier */}
          <div className="w-64 sm:w-76 h-22 sm:h-24 rounded-t-2xl rounded-b-xl bg-gradient-to-b from-[#FFF8F5] via-[#FBE3E8] to-[#EBC4CF] border border-[#F5D89A]/60 relative shadow-2xl flex flex-col justify-between overflow-hidden">
            <div className="flex justify-around px-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="w-5 bg-[#D9A18E]/80 rounded-b-full"
                  style={{ height: i % 2 === 0 ? '13px' : '21px' }}
                />
              ))}
            </div>
            <div className="flex justify-around px-3 pb-2.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-[#FFF8F5] border border-[#D9A962]/50 shadow-sm" />
              ))}
            </div>
          </div>

          {/* Champagne Gold Cake Stand */}
          <div className="w-76 sm:w-88 h-3.5 rounded-full bg-gradient-to-r from-[#D9A962]/80 via-[#F5D89A] to-[#D9A962]/80 shadow-[0_10px_32px_rgba(245,216,154,0.38)] -mt-1" />
        </div>

        <p className="font-serif text-lg sm:text-xl text-[#FFF7F2]/95 max-w-2xl leading-relaxed mt-5 mb-8">
          {config.birthdayMessage}
        </p>

        {!wishMade ? (
          <button
            onClick={handleWish}
            className="btn-champagne px-10 py-4 rounded-full text-[#19234D] font-semibold text-lg cursor-pointer"
          >
            Make a Birthday Wish ✨
          </button>
        ) : (
          <div className="glass-dark rounded-3xl p-7 sm:p-9 max-w-2xl w-full animate-fadeUp shadow-[0_0_50px_rgba(245,216,154,0.24)]">
            <p className="text-xs uppercase tracking-[0.28em] text-[#F5D89A] mb-3">
              Your Wish Is On Its Way To The Stars ✨
            </p>
            <p className="font-serif text-lg sm:text-xl text-[#FFF7F2] leading-relaxed mb-5">
              {config.finalPersonalMessage}
            </p>
            <p className="font-cursive text-3xl sm:text-4xl text-[#F8C8D4] leading-snug mb-2">
              “{config.finalQuote}”
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#F5D89A]/85 mb-7">
              — {config.senderName}
            </p>
            <button
              onClick={onReplay}
              className="px-7 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-[#F5D89A]/45 text-white text-sm font-medium inline-flex items-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Our Story ↺</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 16. 4-TAB PERSONALIZATION DRAWER ("Customize ✨")
 * Tabs: 1. Basics | 2. 7 Birthdays (Photos) | 3. Letter & Gifts | 4. Music
 * ============================================================================
 */
function CustomizeDrawer({ config, onUpdate, onReset, onClose }) {
  const [activeTab, setActiveTab] = useState('basics');
  const [draft, setDraft] = useState(config);
  const [uploadingId, setUploadingId] = useState(null);

  const handleAudioUpload = (slot, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setDraft((d) =>
      slot === 1 ? { ...d, customOpeningAudioUrl: url } : { ...d, customBirthdayAudioUrl: url }
    );
  };

  const handleBdayPhoto = async (bdayId, file) => {
    if (!file) return;
    setUploadingId(bdayId);
    try {
      const compressed = await compressImageFile(file, 850, 0.78);
      setDraft((d) => ({
        ...d,
        birthdays: d.birthdays.map((b) => (b.id === bdayId ? { ...b, customImage: compressed } : b))
      }));
    } catch {
      // Ignore
    } finally {
      setUploadingId(null);
    }
  };

  const updateBdayField = (bdayId, field, value) => {
    setDraft((d) => ({
      ...d,
      birthdays: d.birthdays.map((b) => (b.id === bdayId ? { ...b, [field]: value } : b))
    }));
  };

  const handleSave = () => {
    onUpdate(draft);
    audioEngine.setCustomUrls(draft.customOpeningAudioUrl, draft.customBirthdayAudioUrl);
    onClose();
  };

  const tabs = [
    { id: 'basics', label: 'Basics' },
    { id: 'photos', label: '7 Birthdays' },
    { id: 'letter', label: 'Letter & Gifts' },
    { id: 'music', label: 'Music' }
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1026]/75 backdrop-blur-md flex items-center justify-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFDFB] text-[#3B212C] w-full max-w-xl h-full flex flex-col shadow-2xl border-l border-[#C98C7B]/35"
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#C98C7B]/25 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl text-[#3B212C]">Personalize Your Story ✨</h3>
            <p className="text-xs text-[#7A5461] mt-0.5">
              Changes save automatically across all 8 scenes.
            </p>
          </div>
          <button onClick={onClose} className="text-[#B57268] hover:text-[#3B212C] cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 4 Tabs */}
        <div className="px-6 pt-3 pb-2 flex gap-2 overflow-x-auto border-b border-[#C98C7B]/20">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#3B212C] text-[#FFF8F5]'
                  : 'bg-[#FBE3E8]/55 text-[#5E3A47] hover:bg-[#FBE3E8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Scrollable Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeTab === 'basics' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#B57268] mb-1">Girlfriend&apos;s Name</label>
                  <input
                    value={draft.girlfriendName}
                    onChange={(e) => setDraft({ ...draft, girlfriendName: e.target.value })}
                    className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B57268] mb-1">Your Name</label>
                  <input
                    value={draft.senderName}
                    onChange={(e) => setDraft({ ...draft, senderName: e.target.value })}
                    className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#B57268] mb-1">Start Year</label>
                  <input
                    value={draft.startYear}
                    onChange={(e) => setDraft({ ...draft, startYear: e.target.value })}
                    className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B57268] mb-1">Milestone (e.g. 7th)</label>
                  <input
                    value={draft.milestoneNumber}
                    onChange={(e) => setDraft({ ...draft, milestoneNumber: e.target.value })}
                    className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#B57268] mb-1">Subtitle / Date Crest</label>
                <input
                  value={draft.birthdayDate}
                  onChange={(e) => setDraft({ ...draft, birthdayDate: e.target.value })}
                  className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-[#B57268] mb-1">Main Birthday Message (Scene 8)</label>
                <textarea
                  rows={3}
                  value={draft.birthdayMessage}
                  onChange={(e) => setDraft({ ...draft, birthdayMessage: e.target.value })}
                  className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-[#B57268] mb-1">Final Quote (After Wish)</label>
                <textarea
                  rows={2}
                  value={draft.finalQuote}
                  onChange={(e) => setDraft({ ...draft, finalQuote: e.target.value })}
                  className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                />
              </div>
            </>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-4">
              <p className="text-xs text-[#7A5461]">
                Upload a photo for each birthday from 2020 to 2026. Images are automatically compressed so all 7 save smoothly.
              </p>
              {draft.birthdays.map((b) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-2xl bg-[#FFF8F5] border border-[#C98C7B]/30 space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#FBE3E8] shrink-0 border border-[#C98C7B]/30">
                      {b.customImage ? (
                        <img src={b.customImage} alt={b.year} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#B57268]">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#3B212C]">
                        {b.year} • {b.milestone}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#C98C7B]/40 text-[11px] cursor-pointer hover:bg-[#FBE3E8]/50">
                          <Camera className="w-3 h-3 text-[#B57268]" />
                          <span>
                            {uploadingId === b.id
                              ? 'Saving...'
                              : b.customImage
                              ? 'Replace Photo'
                              : 'Upload Photo'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              handleBdayPhoto(b.id, e.target.files?.[0]);
                              e.target.value = '';
                            }}
                          />
                        </label>
                        {b.customImage && (
                          <button
                            type="button"
                            onClick={() => updateBdayField(b.id, 'customImage', null)}
                            className="text-[11px] text-[#9E4656] hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <input
                    value={b.title}
                    onChange={(e) => updateBdayField(b.id, 'title', e.target.value)}
                    placeholder="Year Title"
                    className="w-full rounded-lg bg-white border border-[#C98C7B]/30 px-3 py-1.5 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={b.caption}
                    onChange={(e) => updateBdayField(b.id, 'caption', e.target.value)}
                    placeholder="Memory caption..."
                    className="w-full rounded-lg bg-white border border-[#C98C7B]/30 px-3 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'letter' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#B57268] mb-1">Love Letter (Scene 4)</label>
                <textarea
                  rows={7}
                  value={draft.loveLetter}
                  onChange={(e) => setDraft({ ...draft, loveLetter: e.target.value })}
                  className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#B57268] uppercase tracking-wider">
                  Three Gift Messages (Scene 6)
                </p>
                {draft.gifts.map((g, idx) => (
                  <div key={g.id} className="space-y-1">
                    <label className="block text-xs text-[#5E3A47]">{g.title}</label>
                    <textarea
                      rows={2}
                      value={g.message}
                      onChange={(e) => {
                        const updated = draft.gifts.map((item, i) =>
                          i === idx ? { ...item, message: e.target.value } : item
                        );
                        setDraft({ ...draft, gifts: updated });
                      }}
                      className="w-full rounded-xl bg-[#FFF8F5] border border-[#C98C7B]/35 px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'music' && (
            <div className="space-y-4">
              <p className="text-xs text-[#7A5461] leading-relaxed">
                By default, the website plays a built-in Web Audio romantic harp waltz (Scenes 1–7) and smoothly crossfades into a celesta “Happy Birthday” on Scene 8. You can optionally upload your own MP3 files below:
              </p>

              <label className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#FFF8F5] border border-[#C98C7B]/40 cursor-pointer hover:bg-[#FBE3E8]/40 text-xs">
                <Upload className="w-4 h-4 shrink-0 text-[#B57268]" />
                <span className="truncate">
                  {draft.customOpeningAudioUrl
                    ? 'Custom Opening Music Loaded ✓'
                    : 'Upload Custom Opening Music (MP3)'}
                </span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleAudioUpload(1, e)}
                  className="hidden"
                />
              </label>

              <label className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#FFF8F5] border border-[#C98C7B]/40 cursor-pointer hover:bg-[#FBE3E8]/40 text-xs">
                <Upload className="w-4 h-4 shrink-0 text-[#B57268]" />
                <span className="truncate">
                  {draft.customBirthdayAudioUrl
                    ? 'Custom Birthday Song Loaded ✓'
                    : 'Upload Custom Birthday Song (MP3)'}
                </span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleAudioUpload(2, e)}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-[#C98C7B]/25 flex flex-wrap items-center justify-between gap-3 bg-[#FFFDFB]">
          <button
            onClick={() => {
              onReset();
              setDraft(DEFAULT_CONFIG);
            }}
            className="px-3.5 py-2 rounded-full text-xs text-[#7A5461] hover:bg-[#FBE3E8]/60 flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-[#F4E4DF] text-sm text-[#5E2B42] cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn-rose-gold px-6 py-2 rounded-full text-sm font-medium text-[#FFF8F5] flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 17. MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONFIG,
          ...parsed,
          birthdays: parsed.birthdays?.length === 7 ? parsed.birthdays : DEFAULT_CONFIG.birthdays
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CONFIG;
  });

  const [loading, setLoading] = useState(true);
  const [currentScene, setCurrentScene] = useState(1);
  const [unlockedScene, setUnlockedScene] = useState(1);
  const [openedGifts, setOpenedGifts] = useState([]);
  const [wishMade, setWishMade] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.52);
  const [showCustomize, setShowCustomize] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeTheme = SCENE_THEMES[currentScene] || SCENE_THEMES[1];
  const isLight = activeTheme.mode === 'light';

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Persist config & compressed 7-birthday photos to localStorage
  useEffect(() => {
    try {
      const { customOpeningAudioUrl, customBirthdayAudioUrl, ...persistable } = config;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota issues
    }
  }, [config]);

  // Title, dynamic rose-gold heart favicon, Google Fonts & reduced motion
  useEffect(() => {
    document.title = 'A Little Surprise For You ❤️';

    const faviconSvg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D47A8D"/><stop offset="100%" stop-color="#C98C7B"/></linearGradient></defs><path fill="url(#g)" d="M32 56C32 56 8 40 8 22C8 13.5 14.5 8 22 8C26.8 8 30.4 10.6 32 14C33.6 10.6 37.2 8 42 8C49.5 8 56 13.5 56 22C56 40 32 56 32 56Z"/></svg>`
    );
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = `data:image/svg+xml,${faviconSvg}`;

    if (!document.getElementById('editorial-romantic-fonts-v2')) {
      const fontLink = document.createElement('link');
      fontLink.id = 'editorial-romantic-fonts-v2';
      fontLink.rel = 'stylesheet';
      fontLink.href =
        'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap';
      document.head.appendChild(fontLink);
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const goToScene = useCallback((next) => {
    setCurrentScene(next);
    setUnlockedScene((prev) => Math.max(prev, next));
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (next === 2) setMusicPlaying(true);
    if (next === 8) {
      audioEngine.startTrack('birthday');
      setMusicPlaying(true);
    }
  }, []);

  const handleToggleMusic = () => {
    if (!audioEngine.currentTrack) {
      audioEngine.startTrack(currentScene === 8 ? 'birthday' : 'opening');
      setMusicPlaying(true);
      return;
    }
    setMusicPlaying(audioEngine.toggleMute());
  };

  const handleVolumeChange = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    audioEngine.setVolume(v);
  };

  const handleUpdateBirthday = (bdayId, patch) => {
    setConfig((c) => ({
      ...c,
      birthdays: c.birthdays.map((b) => (b.id === bdayId ? { ...b, ...patch } : b))
    }));
  };

  const handleReplay = () => {
    setOpenedGifts([]);
    setWishMade(false);
    setUnlockedScene(1);
    setCurrentScene(1);
    if (musicPlaying) audioEngine.startTrack('opening');
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setConfig(DEFAULT_CONFIG);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FFF8F5] text-[#3B212C]">
        <Heart className="w-8 h-8 text-[#C98C7B] fill-[#FBE3E8] animate-pulse mb-3" />
        <p className="font-serif italic text-xl text-[#7A5461]">Preparing 7 years of memories...</p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden relative font-sans transition-colors duration-700 ${
        isLight ? 'text-[#3B212C]' : 'text-[#FFF7F2]'
      }`}
    >
      <style>{`
        .font-cursive { font-family: 'Great Vibes', cursive; }
        .font-serif { font-family: 'Playfair Display', Georgia, serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }

        .glass-light {
          background: rgba(255, 250, 248, 0.78);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(201, 140, 123, 0.34);
          box-shadow: 0 12px 36px rgba(59, 33, 44, 0.08);
        }

        .glass-dark {
          background: rgba(15, 20, 45, 0.65);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(245, 216, 154, 0.28);
          box-shadow: 0 18px 48px rgba(4, 7, 18, 0.45);
        }

        .btn-rose-gold {
          background: linear-gradient(135deg, #D47A8D 0%, #B57268 100%);
          box-shadow: 0 10px 26px rgba(181, 114, 104, 0.32);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-rose-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 32px rgba(181, 114, 104, 0.44);
        }

        .btn-champagne {
          background: linear-gradient(135deg, #F5D89A 0%, #DFB46B 100%);
          box-shadow: 0 10px 28px rgba(245, 216, 154, 0.34);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-champagne:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px rgba(245, 216, 154, 0.5);
        }

        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
          15% { opacity: 0.78; }
          85% { opacity: 0.65; }
          100% { transform: translateY(-118vh) translateX(26px) rotate(12deg); opacity: 0; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        .animate-floatSlow { animation: floatSlow 4.2s ease-in-out infinite; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeUp { animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes burstOut {
          0% { transform: translate(0, 0) scale(0.4); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(1.2); opacity: 0; }
        }
        @keyframes countdownPop {
          0% { opacity: 0; transform: scale(0.35) rotate(-8deg); }
          48% { opacity: 1; transform: scale(1.1) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        .animate-countdownPop { animation: countdownPop 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes flicker {
          0%, 100% { transform: scale(1) rotate(-2deg); opacity: 0.95; }
          50% { transform: scale(1.12, 0.92) rotate(3deg); opacity: 1; }
        }
        .animate-flicker { animation: flicker 0.3s ease-in-out infinite; }
        @keyframes smokeRise {
          0% { transform: translateY(0) scale(0.7); opacity: 0.7; }
          100% { transform: translateY(-34px) scale(1.8); opacity: 0; }
        }
        .animate-smokeRise { animation: smokeRise 1.6s ease-out forwards; }
      `}</style>

      {/* Smoothly Transitioning Day-to-Night Scene Background */}
      <div
        className="fixed inset-0 z-0 transition-all duration-1000"
        style={{ background: activeTheme.bg }}
      />

      {/* Subtle Tactile Linen Grain */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.6) 0.5px, transparent 0.5px)',
          backgroundSize: '4px 4px'
        }}
      />

      {/* Theme-Synced Ambient Canvas */}
      <AmbientCanvas mode={activeTheme.mode} reducedMotion={reducedMotion} />

      {/* Adaptive Top Chrome */}
      <header className="relative z-30 w-full max-w-6xl mx-auto px-4 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
        {/* 8-Stage Adaptive Progress Stepper */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((stage) => {
            const isActive = currentScene === stage;
            const isUnlocked = stage <= unlockedScene;
            return (
              <button
                key={stage}
                onClick={() => isUnlocked && goToScene(stage)}
                disabled={!isUnlocked}
                title={`Stage ${stage}`}
                aria-label={`Stage ${stage}`}
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? isLight
                      ? 'w-7 h-2.5 bg-gradient-to-r from-[#D47A8D] to-[#C98C7B]'
                      : 'w-7 h-2.5 bg-gradient-to-r from-[#F5D89A] to-[#F8C8D4] shadow-[0_0_12px_rgba(245,216,154,0.8)]'
                    : isUnlocked
                    ? isLight
                      ? 'w-2.5 h-2.5 bg-[#C98C7B]/55 hover:bg-[#B57268] cursor-pointer'
                      : 'w-2.5 h-2.5 bg-[#F8C8D4]/65 hover:bg-[#FFF7F2] cursor-pointer'
                    : isLight
                    ? 'w-2 h-2 bg-[#3B212C]/15 cursor-not-allowed'
                    : 'w-2 h-2 bg-white/20 cursor-not-allowed'
                }`}
              />
            );
          })}
        </div>

        {/* Adaptive Audio Controls & Customize Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`rounded-full px-3 py-1.5 flex items-center gap-2 transition-all duration-500 ${
              isLight ? 'glass-light text-[#3B212C]' : 'glass-dark text-[#FFF7F2]'
            }`}
          >
            <button
              onClick={handleToggleMusic}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                isLight ? 'bg-[#FBE3E8] text-[#8C3B4E]' : 'bg-white/15 text-[#F5D89A]'
              }`}
              aria-label={musicPlaying ? 'Mute music' : 'Play music'}
            >
              {musicPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
            <Music
              className={`hidden sm:block w-3.5 h-3.5 ${
                musicPlaying
                  ? isLight
                    ? 'animate-pulse text-[#B57268]'
                    : 'animate-pulse text-[#F5D89A]'
                  : 'opacity-40'
              }`}
            />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Music volume"
              className={`w-14 sm:w-20 cursor-pointer ${
                isLight ? 'accent-[#B57268]' : 'accent-[#F5D89A]'
              }`}
            />
          </div>

          <button
            onClick={() => setShowCustomize(true)}
            className={`px-3.5 py-2 rounded-full text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-500 cursor-pointer ${
              isLight
                ? 'glass-light text-[#3B212C] hover:bg-white'
                : 'glass-dark text-[#FFF7F2] hover:bg-white/15'
            }`}
          >
            <Settings className={`w-3.5 h-3.5 ${isLight ? 'text-[#B57268]' : 'text-[#F5D89A]'}`} />
            <span>Customize ✨</span>
          </button>
        </div>
      </header>

      {/* Active Scene (Only 1 Visible At A Time) */}
      <main key={currentScene} className="relative z-20 animate-fadeUp pb-16">
        {currentScene === 1 && (
          <Scene1Invitation config={config} onOpen={() => goToScene(2)} />
        )}
        {currentScene === 2 && <Scene2Beginning onNext={() => goToScene(3)} />}
        {currentScene === 3 && (
          <Scene3Special cards={config.specialCards} onNext={() => goToScene(4)} />
        )}
        {currentScene === 4 && (
          <Scene4Letter
            letter={config.loveLetter}
            onUpdateLetter={(text) => setConfig((c) => ({ ...c, loveLetter: text }))}
            onNext={() => goToScene(5)}
          />
        )}
        {currentScene === 5 && (
          <Scene5Birthdays
            birthdays={config.birthdays}
            onUpdateBirthday={handleUpdateBirthday}
            onNext={() => goToScene(6)}
          />
        )}
        {currentScene === 6 && (
          <Scene6Gifts
            gifts={config.gifts}
            openedGifts={openedGifts}
            onOpenGift={(id) => setOpenedGifts((p) => (p.includes(id) ? p : [...p, id]))}
            onNext={() => goToScene(7)}
          />
        )}
        {currentScene === 7 && <Scene7Countdown onComplete={() => goToScene(8)} />}
        {currentScene === 8 && (
          <Scene8Finale
            config={config}
            wishMade={wishMade}
            onMakeWish={() => setWishMade(true)}
            onReplay={handleReplay}
            reducedMotion={reducedMotion}
          />
        )}
      </main>

      {showCustomize && (
        <CustomizeDrawer
          config={config}
          onUpdate={setConfig}
          onReset={handleReset}
          onClose={() => setShowCustomize(false)}
        />
      )}
    </div>
  );
}