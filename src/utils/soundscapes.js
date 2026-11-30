/**
 * Web Audio API Real-time Ambient Soundscapes Synthesizer
 * High-performance, zero-bandwidth, offline-capable procedural sound generator.
 */

let audioCtx = null;
let currentSourceNodes = [];
let masterGainNode = null;
let currentSoundId = null;
let isPlaying = false;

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
      data[i] *= 3.5; // Gain compensation
    }
  }

  return buffer;
}

export const SOUND_TRACKS = [
  {
    id: 'rain',
    name: 'Gentle Rainfall',
    emoji: '🌧️',
    description: 'Soothing rain droplets to calm racing thoughts and relax.',
    category: 'Water'
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    emoji: '🌊',
    description: 'Rhythmic rolling ocean swells matching your breathing cycle.',
    category: 'Water'
  },
  {
    id: 'singing_bowl',
    name: '432Hz Tibetan Bowl',
    emoji: '🧘',
    description: 'Deep resonant harmonic chime promoting inner stillness and clarity.',
    category: 'Meditation'
  },
  {
    id: 'campfire',
    name: 'Cozy Campfire',
    emoji: '🔥',
    description: 'Gentle hearth fire crackle offering grounding warmth.',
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
    id: 'theta_binaural',
    name: 'Theta Binaural Waves',
    emoji: '🎧',
    description: '6Hz brainwave frequency for anxiety release and deep mindfulness.',
    category: 'Binaural'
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
    case 'rain': {
      // 1. Continuous pink noise base (distant rain)
      const buffer = createNoiseBuffer(ctx, 'pink');
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(1400, ctx.currentTime);

      noiseSource.connect(lowpass);
      lowpass.connect(masterGainNode);
      noiseSource.start();
      currentSourceNodes.push(noiseSource);
      break;
    }

    case 'ocean': {
      // Brown noise modulated with rhythmic LFO
      const buffer = createNoiseBuffer(ctx, 'brown');
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, ctx.currentTime);

      // Wave swell gain modulation
      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.2, ctx.currentTime);

      // LFO for wave periodicity (~8 second swell cycles)
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.125, ctx.currentTime); // 8-second cycle
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.6, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(waveGain.gain);

      noiseSource.connect(filter);
      filter.connect(waveGain);
      waveGain.connect(masterGainNode);

      noiseSource.start();
      lfo.start();
      currentSourceNodes.push(noiseSource, lfo);
      break;
    }

    case 'singing_bowl': {
      // Harmonic 432 Hz sine tone with overtones and shimmer
      const frequencies = [432, 864, 1296];
      const gains = [0.6, 0.25, 0.1];

      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(gains[idx], ctx.currentTime);

        // Gentle tremolo shimmer
        const tremolo = ctx.createOscillator();
        tremolo.frequency.setValueAtTime(0.2 + idx * 0.05, ctx.currentTime);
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

    case 'campfire': {
      // Warm low frequency rumble + filtered crackle
      const buffer = createNoiseBuffer(ctx, 'brown');
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, ctx.currentTime);

      noiseSource.connect(filter);
      filter.connect(masterGainNode);
      noiseSource.start();
      currentSourceNodes.push(noiseSource);
      break;
    }

    case 'forest_wind': {
      // Wind through trees: Bandpass filter swept across pink noise
      const buffer = createNoiseBuffer(ctx, 'pink');
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(450, ctx.currentTime);
      bandpass.Q.setValueAtTime(3.0, ctx.currentTime);

      // LFO for gentle wind gusts
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1, ctx.currentTime); // 10s gust cycle
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(200, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(bandpass.frequency);

      noiseSource.connect(bandpass);
      bandpass.connect(masterGainNode);

      noiseSource.start();
      lfo.start();
      currentSourceNodes.push(noiseSource, lfo);
      break;
    }

    case 'theta_binaural': {
      // Left 216Hz, Right 222Hz (6Hz difference creates Theta binaural beat)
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

    default:
      break;
  }

  return { soundId, isPlaying: true };
}

export function stopSoundscape() {
  if (currentSourceNodes.length) {
    currentSourceNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch {
        // Node already stopped
      }
    });
    currentSourceNodes = [];
  }

  if (masterGainNode) {
    try {
      masterGainNode.disconnect();
    } catch {
      // Ignore
    }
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
