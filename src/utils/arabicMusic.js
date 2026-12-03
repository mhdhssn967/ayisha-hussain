const NOTES = {
  D2: 73.42,
  A2: 110,
  D3: 146.83,
  A3: 220,
  C4: 261.63,
  D4: 293.66,
  Eb4: 311.13,
  Fs4: 369.99,
  G4: 392,
  A4: 440,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
};

// [note, durationSec, velocity, slideFrom, neyEcho, dafDownbeat]
const SCORE = [
  ['D4', 1.35, 0.55, null, null, 1],
  ['Eb4', 0.65, 0.45],
  ['Fs4', 1.45, 0.62, 'Eb4'],
  ['G4', 0.85, 0.52],
  ['Fs4', 0.75, 0.48],
  ['Eb4', 0.7, 0.42],
  ['D4', 2.1, 0.58, null, 'D4', 1],
  [null, 1.1, 0],
  ['Fs4', 0.75, 0.48, null, null, 1],
  ['G4', 0.75, 0.52],
  ['A4', 1.55, 0.65, 'G4', 'A4'],
  ['Bb4', 0.75, 0.5],
  ['A4', 0.8, 0.54],
  ['G4', 0.85, 0.48],
  ['Fs4', 0.8, 0.45],
  ['G4', 1.85, 0.52, null, null, 1],
  [null, 1.2, 0],
  ['A4', 0.9, 0.55, null, null, 1],
  ['C5', 1.15, 0.6],
  ['Bb4', 0.8, 0.52],
  ['A4', 1.1, 0.56, null, 'A4'],
  ['G4', 0.75, 0.48],
  ['Fs4', 1.15, 0.54, 'G4'],
  ['Eb4', 0.8, 0.44],
  ['Fs4', 1.5, 0.5, null, null, 1],
  [null, 1.0, 0],
  ['G4', 0.8, 0.5, null, null, 1],
  ['Fs4', 0.8, 0.48],
  ['Eb4', 0.95, 0.46],
  ['D4', 1.05, 0.52],
  ['C4', 0.9, 0.42],
  ['D4', 2.8, 0.62, 'C4', 'D4', 1],
  [null, 2.2, 0],
];

export function createArabicMusicController(musicUrl, onStateChange) {
  let ctx = null;
  let master = null;
  let dry = null;
  let wet = null;
  let noiseBuf = null;
  let started = false;
  let playing = false;
  let muted = false;
  let isSupported = Boolean(
    musicUrl || (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext))
  );
  let idx = 0;
  let stepTimer = 0;
  let fadeTimer = 0;
  let aud = null;
  let usingFile = false;
  let disposed = false;

  const notify = () => {
    if (!disposed && onStateChange) {
      onStateChange({ started, isMuted: muted, isSupported });
    }
  };

  function makeReverb(c) {
    const len = Math.floor(c.sampleRate * 2.6);
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.6);
        lp += 0.14 * (Math.random() * 2 - 1 - lp);
        d[i] = lp * env;
      }
    }
    const conv = c.createConvolver();
    conv.buffer = buf;
    return conv;
  }

  function makeNoise(c) {
    const len = c.sampleRate * 2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function initSynth() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      isSupported = false;
      muted = true;
      notify();
      return false;
    }

    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0001;

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2600;
    tone.Q.value = 0.5;

    dry = ctx.createGain();
    dry.gain.value = 0.68;
    wet = ctx.createGain();
    wet.gain.value = 0.52;

    const rev = makeReverb(ctx);
    noiseBuf = makeNoise(ctx);

    dry.connect(tone);
    wet.connect(rev);
    rev.connect(tone);
    tone.connect(master);
    master.connect(ctx.destination);

    const dFilter = ctx.createBiquadFilter();
    dFilter.type = 'lowpass';
    dFilter.frequency.value = 260;
    dFilter.Q.value = 0.7;

    const dGain = ctx.createGain();
    dGain.gain.value = 0.13;

    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoG.gain.value = 0.035;
    lfo.connect(lfoG);
    lfoG.connect(dGain.gain);
    lfo.start();

    [
      [NOTES.D2, 'sine', 0.55, 0],
      [NOTES.A2, 'sine', 0.32, 2],
      [NOTES.D3, 'triangle', 0.22, -3],
    ].forEach(([f, ty, g, det]) => {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = ty;
      o.frequency.value = f;
      o.detune.value = det;
      og.gain.value = g;
      o.connect(og);
      og.connect(dFilter);
      o.start();
    });

    dFilter.connect(dGain);
    dGain.connect(dry);
    dGain.connect(wet);
    return true;
  }

  function pluckOud(freq, dur, vel, slideFrom) {
    const t = ctx.currentTime + 0.02;
    const end = t + Math.max(1.3, dur * 1.25);

    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1650, t);
    f.frequency.exponentialRampToValueAtTime(340, t + 0.45);

    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 320;
    body.gain.value = 3.5;
    body.Q.value = 1.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(vel * 0.26, t + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0008, end);
    env.gain.linearRampToValueAtTime(0, end + 0.04);

    [0, 4.5].forEach((det, k) => {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = k ? 'sine' : 'triangle';
      o.detune.value = det;
      if (slideFrom) {
        o.frequency.setValueAtTime(slideFrom, t);
        o.frequency.exponentialRampToValueAtTime(freq, t + 0.06);
      } else {
        o.frequency.setValueAtTime(freq, t);
      }
      og.gain.value = k ? 0.35 : 0.65;
      o.connect(og);
      og.connect(f);
      o.start(t);
      o.stop(end + 0.06);
    });

    const n = ctx.createBufferSource();
    const nf = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    n.buffer = noiseBuf;
    nf.type = 'bandpass';
    nf.frequency.value = 1100;
    nf.Q.value = 1.5;
    ng.gain.setValueAtTime(vel * 0.05, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
    n.connect(nf);
    nf.connect(ng);
    ng.connect(f);
    n.start(t);
    n.stop(t + 0.035);

    f.connect(body);
    body.connect(env);
    env.connect(dry);
    env.connect(wet);
  }

  function playNey(freq) {
    const t = ctx.currentTime + 0.08;
    const end = t + 3.1;

    const o = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    const env = ctx.createGain();

    o.type = 'sine';
    o.frequency.value = freq;
    o2.type = 'sine';
    o2.frequency.value = freq * 2;
    g2.gain.value = 0.14;

    const vib = ctx.createOscillator();
    const vibG = ctx.createGain();
    vib.frequency.value = 4.6;
    vibG.gain.value = 3.2;
    vib.connect(vibG);
    vibG.connect(o.frequency);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.11, t + 0.65);
    env.gain.setValueAtTime(0.1, t + 1.8);
    env.gain.exponentialRampToValueAtTime(0.0005, end);
    env.gain.linearRampToValueAtTime(0, end + 0.05);

    const br = ctx.createBufferSource();
    const bf = ctx.createBiquadFilter();
    const bg = ctx.createGain();
    br.buffer = noiseBuf;
    br.loop = true;
    bf.type = 'bandpass';
    bf.frequency.value = freq;
    bf.Q.value = 9;
    bg.gain.value = 0.022;
    br.connect(bf);
    bf.connect(bg);
    bg.connect(env);

    o.connect(env);
    o2.connect(g2);
    g2.connect(env);
    env.connect(wet);

    o.start(t);
    o2.start(t);
    vib.start(t);
    br.start(t);
    o.stop(end + 0.07);
    o2.stop(end + 0.07);
    vib.stop(end + 0.07);
    br.stop(end + 0.07);
  }

  function playDaf() {
    const t = ctx.currentTime + 0.02;
    const end = t + 0.55;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const env = ctx.createGain();

    o.type = 'sine';
    o.frequency.setValueAtTime(98, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.16);
    f.type = 'lowpass';
    f.frequency.value = 160;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.14, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0005, end);
    env.gain.linearRampToValueAtTime(0, end + 0.03);

    o.connect(f);
    f.connect(env);
    env.connect(dry);
    env.connect(wet);
    o.start(t);
    o.stop(end + 0.05);
  }

  function step() {
    if (disposed || !playing || muted || document.hidden) return;
    const [note, dur, vel, slide, ney, dum] = SCORE[idx];
    idx = (idx + 1) % SCORE.length;
    if (dum) playDaf();
    if (note && NOTES[note]) pluckOud(NOTES[note], dur, vel, slide ? NOTES[slide] : 0);
    if (ney && NOTES[ney]) playNey(NOTES[ney]);
    const jitter = (Math.random() - 0.5) * 45;
    stepTimer = setTimeout(step, Math.max(220, dur * 1000 + jitter));
  }

  function fadeSynth(target, sec, onDone) {
    if (!ctx || !master) return;
    clearTimeout(fadeTimer);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.linearRampToValueAtTime(target, now + sec);
    if (onDone) fadeTimer = setTimeout(onDone, sec * 1000 + 40);
  }

  function startSynth() {
    if (disposed || !initSynth()) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    playing = true;
    fadeSynth(0.28, 2.2);
    clearTimeout(stepTimer);
    stepTimer = setTimeout(step, 350);
  }

  function pauseSynth() {
    playing = false;
    clearTimeout(stepTimer);
    fadeSynth(0.0001, 0.35, () => {
      if (!disposed && !playing && ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    });
  }

  function start() {
    if (disposed || started) return;
    started = true;
    muted = false;
    notify();

    if (musicUrl) {
      usingFile = true;
      aud = new Audio(musicUrl);
      aud.loop = true;
      aud.volume = 0.25;
      const fallback = () => {
        if (disposed) return;
        usingFile = false;
        aud = null;
        if (!muted) startSynth();
      };
      aud.onerror = fallback;
      const p = aud.play();
      if (p && p.catch) p.catch(fallback);
    } else {
      startSynth();
    }
  }

  function toggle() {
    if (disposed) return;
    if (!started) {
      start();
      return;
    }
    muted = !muted;
    notify();
    if (usingFile && aud) {
      if (muted) aud.pause();
      else aud.play().catch(() => {});
    } else if (muted) {
      pauseSynth();
    } else {
      startSynth();
    }
  }

  function pauseForVisibility() {
    if (disposed || !started || muted) return;
    if (usingFile && aud) aud.pause();
    else pauseSynth();
  }

  function resumeFromVisibility() {
    if (disposed || !started || muted) return;
    if (usingFile && aud) aud.play().catch(() => {});
    else startSynth();
  }

  function dispose() {
    disposed = true;
    playing = false;
    clearTimeout(stepTimer);
    clearTimeout(fadeTimer);
    if (aud) {
      aud.onerror = null;
      aud.pause();
      aud = null;
    }
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
      master = null;
      dry = null;
      wet = null;
    }
  }

  return {
    start,
    toggle,
    pauseForVisibility,
    resumeFromVisibility,
    dispose,
  };
}
