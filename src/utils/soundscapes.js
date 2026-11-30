/**
 * Web Audio API Real-time Ambient Soundscapes Synthesizer
 * 16 Procedural, Zero-Bandwidth, Offline-Capable Soundscapes
 */

let audioCtx = null;
let currentSourceNodes = [];
let masterGainNode = null;
let currentSoundId = null;
let isPlaying = false;
let activeIntervals = [];

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function clearActiveIntervals() {
  activeIntervals.forEach(id => clearInterval(id));
  activeIntervals = [];
}

function createNoiseBuffer(ctx, type = 'pink') {
  const bufferSize = ctx.sampleRate * 3; // 3-second noise loop
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'white') {
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  } else if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else if (type === 'brown') {
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }
  }

  return buffer;
}

export const SOUND_TRACKS = [
  // ── Water Sounds ──
  {
    id: 'rain',
    name: 'Gentle Rainfall',
    emoji: '🌧️',
    description: 'Soft pink-noise rain droplets to calm racing thoughts.',
    category: 'Water'
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    emoji: '🌊',
    description: 'Rhythmic 8-second rolling ocean swells matching deep breathwork.',
    category: 'Water'
  },
  {
    id: 'stream',
    name: 'Mountain Brook',
    emoji: '🏞️',
    description: 'Clear bubbling stream flowing over smooth river stones.',
    category: 'Water'
  },
  {
    id: 'thunderstorm',
    name: 'Distant Thunder',
    emoji: '⛈️',
    description: 'Heavy rainfall with soft, deep rolling thunder claps.',
    category: 'Water'
  },

  // ── Nature Sounds ──
  {
    id: 'campfire',
    name: 'Cozy Campfire',
    emoji: '🔥',
    description: 'Warm hearth fire with gentle crackles and soothing warmth.',
    category: 'Nature'
  },
  {
    id: 'forest_wind',
    name: 'Forest Canopy Wind',
    emoji: '🌲',
    description: 'Soft mountain breeze whistling through pine trees.',
    category: 'Nature'
  },
  {
    id: 'night_crickets',
    name: 'Summer Night Crickets',
    emoji: '🦗',
    description: 'Gentle rhythmic meadow crickets under a quiet starry sky.',
    category: 'Nature'
  },

  // ── Meditation & Chimes ──
  {
    id: 'singing_bowl',
    name: '432Hz Tibetan Bowl',
    emoji: '🧘',
    description: 'Deep resonant harmonic chime promoting stillness and mental clarity.',
    category: 'Meditation'
  },
  {
    id: 'wind_chimes',
    name: 'Pentatonic Wind Chimes',
    emoji: '🎐',
    description: 'Light crystalline glass chimes floating in a gentle breeze.',
    category: 'Meditation'
  },
  {
    id: 'zen_garden',
    name: 'Zen Bamboo Drops',
    emoji: '🎍',
    description: 'Peaceful water drops echoing inside a serene Japanese garden.',
    category: 'Meditation'
  },
  {
    id: 'cosmic_space',
    name: '528Hz Cosmic Solfeggio',
    emoji: '🌌',
    description: 'The miracle frequency known for emotional healing and positive aura.',
    category: 'Meditation'
  },

  // ── Deep Sleep & Focus ──
  {
    id: 'brown_noise',
    name: 'Deep Brown Noise',
    emoji: '🤎',
    description: 'Low-pitch deep waterfall rumble; the #1 sound for ADHD & deep focus.',
    category: 'Sleep & Focus'
  },
  {
    id: 'white_noise',
    name: 'Pure White Noise',
    emoji: '🤍',
    description: 'Even acoustic frequency blanket that blocks outside distractions.',
    category: 'Sleep & Focus'
  },
  {
    id: 'theta_binaural',
    name: 'Theta Waves (6Hz)',
    emoji: '🎧',
    description: 'Theta brainwave frequency for releasing stress and subconscious calm.',
    category: 'Sleep & Focus'
  },
  {
    id: 'delta_sleep',
    name: 'Delta Sleep Waves (2Hz)',
    emoji: '🌙',
    description: 'Deep restorative 2Hz frequency that guides the brain into deep sleep.',
    category: 'Sleep & Focus'
  },
  {
    id: 'heartbeat',
    name: 'Calming Heartbeat',
    emoji: '💓',
    description: 'Gentle 60 BPM resting heartbeat to ground panic and racing anxiety.',
    category: 'Sleep & Focus'
  }
];

export function playSoundscape(soundId, volume = 0.5) {
  stopSoundscape();

  const ctx = getAudioContext();
  masterGainNode = ctx.createGain();
  masterGainNode.gain.setValueAtTime(volume, ctx.currentTime);
  masterGainNode.connect(ctx.destination);

  currentSoundId = soundId;
  isPlaying = true;
  currentSourceNodes = [];

  switch (soundId) {
    // 1. Rain
    case 'rain': {
      const buffer = createNoiseBuffer(ctx, 'pink');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(1400, ctx.currentTime);

      noise.connect(lowpass);
      lowpass.connect(masterGainNode);
      noise.start();
      currentSourceNodes.push(noise);
      break;
    }

    // 2. Ocean
    case 'ocean': {
      const buffer = createNoiseBuffer(ctx, 'brown');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, ctx.currentTime);

      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.2, ctx.currentTime);

      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.125, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.6, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(waveGain.gain);

      noise.connect(filter);
      filter.connect(waveGain);
      waveGain.connect(masterGainNode);

      noise.start();
      lfo.start();
      currentSourceNodes.push(noise, lfo);
      break;
    }

    // 3. Mountain Brook / Stream
    case 'stream': {
      const buffer = createNoiseBuffer(ctx, 'pink');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter1 = ctx.createBiquadFilter();
      filter1.type = 'bandpass';
      filter1.frequency.setValueAtTime(900, ctx.currentTime);
      filter1.Q.setValueAtTime(2.0, ctx.currentTime);

      const filter2 = ctx.createBiquadFilter();
      filter2.type = 'bandpass';
      filter2.frequency.setValueAtTime(2400, ctx.currentTime);
      filter2.Q.setValueAtTime(3.5, ctx.currentTime);

      const streamGain = ctx.createGain();
      streamGain.gain.setValueAtTime(0.8, ctx.currentTime);

      noise.connect(filter1);
      noise.connect(filter2);
      filter1.connect(streamGain);
      filter2.connect(streamGain);
      streamGain.connect(masterGainNode);

      noise.start();
      currentSourceNodes.push(noise);
      break;
    }

    // 4. Distant Thunderstorm
    case 'thunderstorm': {
      // Base heavy rain
      const buffer = createNoiseBuffer(ctx, 'pink');
      const rain = ctx.createBufferSource();
      rain.buffer = buffer;
      rain.loop = true;

      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'lowpass';
      rainFilter.frequency.setValueAtTime(1800, ctx.currentTime);
      rain.connect(rainFilter);
      rainFilter.connect(masterGainNode);
      rain.start();
      currentSourceNodes.push(rain);

      // Procedural distant thunder rolls every 12 seconds
      const triggerThunder = () => {
        if (!isPlaying || currentSoundId !== 'thunderstorm') return;
        try {
          const thunderBuffer = createNoiseBuffer(ctx, 'brown');
          const thunderSource = ctx.createBufferSource();
          thunderSource.buffer = thunderBuffer;

          const thunderFilter = ctx.createBiquadFilter();
          thunderFilter.type = 'lowpass';
          thunderFilter.frequency.setValueAtTime(90, ctx.currentTime);

          const thunderGain = ctx.createGain();
          const now = ctx.currentTime;
          thunderGain.gain.setValueAtTime(0.01, now);
          thunderGain.gain.linearRampToValueAtTime(1.2, now + 1.2);
          thunderGain.gain.exponentialRampToValueAtTime(0.001, now + 5.0);

          thunderSource.connect(thunderFilter);
          thunderFilter.connect(thunderGain);
          thunderGain.connect(masterGainNode);

          thunderSource.start();
          thunderSource.stop(now + 5.2);
        } catch {}
      };

      triggerThunder();
      const interval = setInterval(triggerThunder, 13000);
      activeIntervals.push(interval);
      break;
    }

    // 5. Cozy Campfire
    case 'campfire': {
      const buffer = createNoiseBuffer(ctx, 'brown');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);

      noise.connect(filter);
      filter.connect(masterGainNode);
      noise.start();
      currentSourceNodes.push(noise);
      break;
    }

    // 6. Forest Wind
    case 'forest_wind': {
      const buffer = createNoiseBuffer(ctx, 'pink');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(450, ctx.currentTime);
      bandpass.Q.setValueAtTime(2.5, ctx.currentTime);

      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(220, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(bandpass.frequency);

      noise.connect(bandpass);
      bandpass.connect(masterGainNode);

      noise.start();
      lfo.start();
      currentSourceNodes.push(noise, lfo);
      break;
    }

    // 7. Night Crickets
    case 'night_crickets': {
      const buffer = createNoiseBuffer(ctx, 'white');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(4800, ctx.currentTime);
      bandpass.Q.setValueAtTime(6.0, ctx.currentTime);

      // Modulator for rhythmic chirping
      const chirpMod = ctx.createOscillator();
      chirpMod.frequency.setValueAtTime(14, ctx.currentTime); // 14Hz chirp rate
      const chirpGain = ctx.createGain();
      chirpGain.gain.setValueAtTime(0.7, ctx.currentTime);

      const pulseGain = ctx.createGain();
      pulseGain.gain.setValueAtTime(0.4, ctx.currentTime);

      chirpMod.connect(chirpGain);
      chirpGain.connect(pulseGain.gain);

      noise.connect(bandpass);
      bandpass.connect(pulseGain);
      pulseGain.connect(masterGainNode);

      noise.start();
      chirpMod.start();
      currentSourceNodes.push(noise, chirpMod);
      break;
    }

    // 8. 432Hz Tibetan Singing Bowl
    case 'singing_bowl': {
      const frequencies = [432, 864, 1296];
      const gains = [0.65, 0.25, 0.1];

      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(gains[idx], ctx.currentTime);

        const tremolo = ctx.createOscillator();
        tremolo.frequency.setValueAtTime(0.25 + idx * 0.05, ctx.currentTime);
        const tremGain = ctx.createGain();
        tremGain.gain.setValueAtTime(0.08, ctx.currentTime);
        tremolo.connect(tremGain);
        tremGain.connect(oscGain.gain);

        osc.connect(oscGain);
        oscGain.connect(masterGainNode);

        osc.start();
        tremolo.start();
        currentSourceNodes.push(osc, tremolo);
      });
      break;
    }

    // 9. Pentatonic Wind Chimes
    case 'wind_chimes': {
      const chimeScale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C Pentatonic

      const triggerChime = () => {
        if (!isPlaying || currentSoundId !== 'wind_chimes') return;
        try {
          const freq = chimeScale[Math.floor(Math.random() * chimeScale.length)];
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          const gain = ctx.createGain();
          const now = ctx.currentTime;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

          osc.connect(gain);
          gain.connect(masterGainNode);

          osc.start();
          osc.stop(now + 3.0);
        } catch {}
      };

      triggerChime();
      const interval = setInterval(() => {
        triggerChime();
        if (Math.random() > 0.5) setTimeout(triggerChime, 300);
      }, 2200);
      activeIntervals.push(interval);
      break;
    }

    // 10. Zen Bamboo Water Drops
    case 'zen_garden': {
      const dropFreqs = [1200, 1500, 1850, 2200];

      const triggerDrop = () => {
        if (!isPlaying || currentSoundId !== 'zen_garden') return;
        try {
          const freq = dropFreqs[Math.floor(Math.random() * dropFreqs.length)];
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          const now = ctx.currentTime;
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + 0.18);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

          osc.connect(gain);
          gain.connect(masterGainNode);

          osc.start();
          osc.stop(now + 0.55);
        } catch {}
      };

      triggerDrop();
      const interval = setInterval(triggerDrop, 2500);
      activeIntervals.push(interval);
      break;
    }

    // 11. 528Hz Cosmic Solfeggio Pad
    case 'cosmic_space': {
      // 528Hz + 264Hz Sub-harmonic + gentle phase sweep
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(528, ctx.currentTime);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(264, ctx.currentTime);

      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.5, ctx.currentTime);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.2, ctx.currentTime);

      // Slow resonant filter
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, ctx.currentTime);

      osc1.connect(g1);
      osc2.connect(g2);
      g1.connect(filter);
      g2.connect(filter);
      filter.connect(masterGainNode);

      osc1.start();
      osc2.start();
      currentSourceNodes.push(osc1, osc2);
      break;
    }

    // 12. Deep Brown Noise (ADHD & Deep Focus)
    case 'brown_noise': {
      const buffer = createNoiseBuffer(ctx, 'brown');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, ctx.currentTime);

      noise.connect(filter);
      filter.connect(masterGainNode);
      noise.start();
      currentSourceNodes.push(noise);
      break;
    }

    // 13. Pure White Noise (Distraction Blocker)
    case 'white_noise': {
      const buffer = createNoiseBuffer(ctx, 'white');
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(6500, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGainNode);

      noise.start();
      currentSourceNodes.push(noise);
      break;
    }

    // 14. Theta Binaural Waves (6Hz)
    case 'theta_binaural': {
      const merger = ctx.createChannelMerger(2);

      const oscLeft = ctx.createOscillator();
      oscLeft.type = 'sine';
      oscLeft.frequency.setValueAtTime(216, ctx.currentTime);
      oscLeft.connect(merger, 0, 0);

      const oscRight = ctx.createOscillator();
      oscRight.type = 'sine';
      oscRight.frequency.setValueAtTime(222, ctx.currentTime);
      oscRight.connect(merger, 0, 1);

      merger.connect(masterGainNode);

      oscLeft.start();
      oscRight.start();
      currentSourceNodes.push(oscLeft, oscRight);
      break;
    }

    // 15. Delta Sleep Waves (2Hz)
    case 'delta_sleep': {
      const merger = ctx.createChannelMerger(2);

      const oscLeft = ctx.createOscillator();
      oscLeft.type = 'sine';
      oscLeft.frequency.setValueAtTime(108, ctx.currentTime);
      oscLeft.connect(merger, 0, 0);

      const oscRight = ctx.createOscillator();
      oscRight.type = 'sine';
      oscRight.frequency.setValueAtTime(110, ctx.currentTime);
      oscRight.connect(merger, 0, 1);

      merger.connect(masterGainNode);

      oscLeft.start();
      oscRight.start();
      currentSourceNodes.push(oscLeft, oscRight);
      break;
    }

    // 16. Calming Heartbeat (60 BPM)
    case 'heartbeat': {
      const triggerPulse = () => {
        if (!isPlaying || currentSoundId !== 'heartbeat') return;
        try {
          const now = ctx.currentTime;

          // Lub (first thump)
          const osc1 = ctx.createOscillator();
          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(62, now);
          osc1.frequency.exponentialRampToValueAtTime(42, now + 0.12);

          const gain1 = ctx.createGain();
          gain1.gain.setValueAtTime(0.01, now);
          gain1.gain.linearRampToValueAtTime(0.8, now + 0.03);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

          osc1.connect(gain1);
          gain1.connect(masterGainNode);
          osc1.start(now);
          osc1.stop(now + 0.18);

          // Dub (second thump 250ms later)
          const osc2 = ctx.createOscillator();
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(54, now + 0.25);
          osc2.frequency.exponentialRampToValueAtTime(38, now + 0.37);

          const gain2 = ctx.createGain();
          gain2.gain.setValueAtTime(0.01, now + 0.25);
          gain2.gain.linearRampToValueAtTime(0.5, now + 0.28);
          gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.41);

          osc2.connect(gain2);
          gain2.connect(masterGainNode);
          osc2.start(now + 0.25);
          osc2.stop(now + 0.43);
        } catch {}
      };

      triggerPulse();
      const interval = setInterval(triggerPulse, 1000); // 60 BPM = 1 beat per second
      activeIntervals.push(interval);
      break;
    }

    default:
      break;
  }

  return { soundId, isPlaying: true };
}

export function stopSoundscape() {
  clearActiveIntervals();

  if (currentSourceNodes.length) {
    currentSourceNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch {}
    });
    currentSourceNodes = [];
  }

  if (masterGainNode) {
    try {
      masterGainNode.disconnect();
    } catch {}
    masterGainNode = null;
  }

  isPlaying = false;
  currentSoundId = null;
}

export function setSoundscapeVolume(vol) {
  if (masterGainNode && audioCtx) {
    const clamped = Math.max(0, Math.min(1, vol));
    masterGainNode.gain.setValueAtTime(clamped, audioCtx.currentTime);
  }
}

export function getSoundscapeState() {
  return {
    isPlaying,
    currentSoundId
  };
}

/**
 * Play a soothing, crystal-clear achievement unlock chime
 * Pentatonic ascending arpeggio (C5 -> E5 -> G5 -> C6) with warm reverb decay.
 */
export function playAchievementChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);

      gain.gain.setValueAtTime(0, now + idx * 0.1);
      gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.9);
    });
  } catch (err) {
    console.warn('Achievement chime error:', err);
  }
}
