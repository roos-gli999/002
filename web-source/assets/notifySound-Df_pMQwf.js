import { W as f, ci as p, cj as d, ck as v } from "./index-0evPGM2y.js";
let a = null,
  s = null,
  n = null;
const g = "/audio/live_ring.wav",
  y = () => {
    const t = v();
    return t != null && t.src ? `/${t.src}` : "";
  },
  i = () => {
    try {
      const t = window.AudioContext || window.webkitAudioContext;
      if (!t) return;
      (a || (a = new t()), a.state === "suspended" && a.resume());
      const e = a.createOscillator(),
        o = a.createGain();
      ((e.type = "sine"),
        (e.frequency.value = 880),
        (o.gain.value = 0.05),
        e.connect(o),
        o.connect(a.destination),
        e.start(),
        setTimeout(() => {
          try {
            e.stop();
          } catch {}
        }, 120));
    } catch {}
  },
  r = (t) => {
    try {
      (n || (n = new Audio()),
        n.pause(),
        (n.currentTime = 0),
        (n.loop = !1),
        (n.src = t),
        (n.volume = 0.85));
      const e = n.play();
      e != null && e.catch && e.catch(() => i());
    } catch {
      i();
    }
  },
  b = () => {
    try {
      navigator.vibrate && navigator.vibrate(40);
    } catch {}
  },
  m = ({ inApp: t = !0 } = {}) => {
    const e = f().selfInfo || {};
    if (Number(e.globalRecvMsgOpt || 0) === p.NotNotify) return;
    const o = d(),
      l =
        o.soundEnabled &&
        Number(e.allowBeep ?? 1) === 1 &&
        (!t || o.inAppSound),
      u =
        o.vibrateEnabled &&
        Number(e.allowVibration ?? 1) === 1 &&
        (!t || o.inAppVibrate);
    if (l) {
      const c = y();
      c && r(c);
    }
    u && b();
  },
  h = (t = 0) => {
    const e = ["audio/message_ring.wav", "audio/live_ring.wav", ""],
      o = e[Number(t)] ?? e[0];
    o && r(`/${o}`);
  },
  A = () => {
    try {
      (s || (s = new Audio()),
        s.pause(),
        (s.loop = !0),
        (s.src = g),
        (s.volume = 0.9));
      const t = s.play();
      t != null && t.catch && t.catch(() => {});
    } catch {}
  },
  N = () => {
    try {
      s && (s.pause(), (s.currentTime = 0), (s.loop = !1));
    } catch {}
  };
export { A as a, m as n, h as p, N as s };
