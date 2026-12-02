const _AC = window.AudioContext || window.webkitAudioContext;
let _ctx;
function actx() { _ctx = _ctx || new _AC(); if (_ctx.state === 'suspended') _ctx.resume(); return _ctx; }
function snd(f = 440, d = 0.1, type = 'sine', v = 0.15, slide = 0) {
  try {
    const c = actx(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + d);
  } catch (e) {}
}
function vib(ms = 15) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }
