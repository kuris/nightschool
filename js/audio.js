/* =========================================================
 *  Web Audio API 절차적 효과음 — 외부 음원 파일 없음
 * ========================================================= */
window.Sound = (() => {
  let ctx = null, master = null, sfxBus = null, ambBus = null;
  let muted = false, ambientOn = true, ambientRunning = false;
  let cricketTimer = null, windSrc = null, noiseBuf = null;

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.9;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
    ambBus = ctx.createGain(); ambBus.gain.value = ambientOn ? 1 : 0; ambBus.connect(master);
    noiseBuf = makeNoise(2);
  }
  function resume() {
    init();
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }
  function makeNoise(sec) {
    const len = ctx.sampleRate * sec;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  const ok = () => ctx && !muted;

  function env(g, t, a, peak, d, end = 0.0001) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(end, t + a + d);
  }
  function noiseBurst({ t = 0, dur = 0.2, type = 'bandpass', freq = 2000, q = 1, peak = 0.4, attack = 0.005, bus = sfxBus }) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    const st = ctx.currentTime + t;
    env(g, st, attack, peak, dur);
    s.connect(f); f.connect(g); g.connect(bus);
    s.start(st, Math.random()); s.stop(st + attack + dur + 0.05);
    return f;
  }
  function tone({ t = 0, freq = 440, to = null, type = 'sine', dur = 0.3, peak = 0.3, attack = 0.005, bus = sfxBus }) {
    const o = ctx.createOscillator(); o.type = type;
    const st = ctx.currentTime + t;
    o.frequency.setValueAtTime(freq, st);
    if (to) o.frequency.exponentialRampToValueAtTime(to, st + dur);
    const g = ctx.createGain();
    env(g, st, attack, peak, dur);
    o.connect(g); g.connect(bus);
    o.start(st); o.stop(st + attack + dur + 0.05);
    return o;
  }

  /* ---------- 효과음 ---------- */
  function paper() {
    if (!ok()) return;
    noiseBurst({ dur: 0.18, freq: 3200, q: 0.6, peak: 0.25, attack: 0.01 });
    noiseBurst({ t: 0.09, dur: 0.22, freq: 1800, q: 0.8, peak: 0.18, attack: 0.02 });
  }
  function paperSoft() {
    if (!ok()) return;
    noiseBurst({ dur: 0.12, freq: 2600, q: 0.5, peak: 0.08, attack: 0.01 });
  }
  function stamp() {
    if (!ok()) return;
    tone({ freq: 140, to: 38, dur: 0.32, peak: 0.9, attack: 0.002 });
    tone({ freq: 70, to: 30, type: 'triangle', dur: 0.4, peak: 0.5, attack: 0.002 });
    noiseBurst({ dur: 0.08, type: 'lowpass', freq: 900, q: 0.7, peak: 0.6, attack: 0.001 });
    noiseBurst({ t: 0.01, dur: 0.05, freq: 3000, q: 1, peak: 0.15, attack: 0.001 });
  }
  function knock() {
    if (!ok()) return;
    [0, 0.18].forEach(t => {
      tone({ t, freq: 520, to: 300, dur: 0.08, peak: 0.35, attack: 0.001, type: 'triangle' });
      noiseBurst({ t, dur: 0.04, freq: 1200, q: 2, peak: 0.2, attack: 0.001 });
    });
  }
  function click() {
    if (!ok()) return;
    tone({ freq: 900, to: 600, dur: 0.05, peak: 0.12, attack: 0.001, type: 'triangle' });
  }
  function blip() {
    if (!ok()) return;
    tone({ freq: 260 + Math.random() * 60, dur: 0.04, peak: 0.03, attack: 0.002, type: 'triangle' });
  }
  /* 요괴 발각 — 해금/가야금풍 현악기 불협화음 */
  function eerie() {
    if (!ok()) return;
    const st = ctx.currentTime;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.Q.value = 3;
    const out = ctx.createGain(); out.gain.value = 0.0001;
    out.gain.exponentialRampToValueAtTime(0.32, st + 0.25);
    out.gain.exponentialRampToValueAtTime(0.0001, st + 3.2);
    lp.connect(out); out.connect(sfxBus);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.5;
    const lfoG = ctx.createGain(); lfoG.gain.value = 9;
    lfo.connect(lfoG); lfo.start(st); lfo.stop(st + 3.3);
    [196, 207.65, 293.66, 311.13, 415.3].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i % 2 ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(f * 1.06, st);
      o.frequency.exponentialRampToValueAtTime(f * 0.94, st + 3);
      lfoG.connect(o.frequency);
      const g = ctx.createGain(); g.gain.value = 0.18;
      o.connect(g); g.connect(lp);
      o.start(st + i * 0.04); o.stop(st + 3.3);
    });
    // 높은 유리 같은 소리
    tone({ t: 0.2, freq: 1760, to: 1661, dur: 2.2, peak: 0.05, attack: 0.3 });
    noiseBurst({ dur: 1.2, freq: 600, q: 4, peak: 0.08, attack: 0.3 });
  }
  function reveal() {
    if (!ok()) return;
    tone({ freq: 500, to: 1400, dur: 0.5, peak: 0.08, attack: 0.05 });
    tone({ t: 0.05, freq: 750, to: 2100, dur: 0.5, peak: 0.05, attack: 0.05, type: 'triangle' });
  }
  function wrong() {
    if (!ok()) return;
    tone({ freq: 180, dur: 0.9, peak: 0.25, attack: 0.005 });
    tone({ freq: 191, dur: 0.9, peak: 0.18, attack: 0.005 });
    tone({ freq: 272, dur: 0.7, peak: 0.1, attack: 0.005, type: 'triangle' });
  }
  function good() {
    if (!ok()) return;
    tone({ freq: 660, dur: 0.25, peak: 0.08, attack: 0.005, type: 'triangle' });
    tone({ t: 0.08, freq: 880, dur: 0.35, peak: 0.07, attack: 0.005, type: 'triangle' });
  }
  function coin() {
    if (!ok()) return;
    for (let i = 0; i < 5; i++) {
      tone({ t: i * 0.06, freq: 2200 + Math.random() * 1400, dur: 0.18, peak: 0.07, attack: 0.002 });
    }
  }
  function gong() {
    if (!ok()) return;
    [110, 166.5, 231, 297].forEach((f, i) => tone({ freq: f, dur: 3.2 - i * 0.5, peak: 0.25 / (i + 1), attack: 0.01 }));
    noiseBurst({ dur: 0.3, type: 'lowpass', freq: 500, q: 0.5, peak: 0.2, attack: 0.002 });
  }
  function wisp() {
    if (!ok()) return;
    tone({ freq: 300, to: 1200, dur: 0.6, peak: 0.1, attack: 0.02, type: 'sine' });
    noiseBurst({ dur: 0.6, type: 'highpass', freq: 3000, q: 0.5, peak: 0.08, attack: 0.05 });
  }

  /* ---------- 배경음: 귀뚜라미 + 산바람 ---------- */
  function chirp(pitch) {
    const pulses = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < pulses; i++) {
      tone({ t: i * 0.045, freq: pitch, dur: 0.025, peak: 0.022, attack: 0.004, bus: ambBus });
    }
  }
  function startAmbient() {
    init();
    if (!ctx || ambientRunning) return;
    ambientRunning = true;
    // 바람
    windSrc = ctx.createBufferSource(); windSrc.buffer = noiseBuf; windSrc.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 380; wf.Q.value = 0.8;
    const wg = ctx.createGain(); wg.gain.value = 0.05;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08;
    const lg = ctx.createGain(); lg.gain.value = 180;
    lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
    windSrc.connect(wf); wf.connect(wg); wg.connect(ambBus);
    windSrc.start();
    windSrc._lfo = lfo;
    const loop = () => {
      if (!ambientRunning) return;
      if (ctx.state === 'running') {
        chirp(4300 + Math.random() * 200);
        if (Math.random() < 0.5) setTimeout(() => ambientRunning && chirp(4900 + Math.random() * 150), 220);
      }
      cricketTimer = setTimeout(loop, 380 + Math.random() * 700);
    };
    loop();
  }
  function stopAmbient() {
    ambientRunning = false;
    clearTimeout(cricketTimer);
    if (windSrc) { try { windSrc.stop(); windSrc._lfo.stop(); } catch (e) {} windSrc = null; }
  }

  function setMuted(m) {
    muted = m;
    if (master) master.gain.setTargetAtTime(m ? 0 : 0.9, ctx.currentTime, 0.05);
  }
  function setAmbient(on) {
    ambientOn = on;
    if (ambBus) ambBus.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.1);
  }

  function vibrate(p) {
    try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {}
  }

  return {
    resume, paper, paperSoft, stamp, knock, click, blip, eerie, reveal, wrong, good, coin, gong, wisp,
    startAmbient, stopAmbient, setMuted, setAmbient, vibrate,
    get muted() { return muted; }, get ambientOn() { return ambientOn; }
  };
})();

