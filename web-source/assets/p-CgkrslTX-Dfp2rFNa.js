import { dR as m, dS as w, dT as S } from "./index-0evPGM2y.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */ const y = (o, p, X, f, v) => {
  const s = o.ownerDocument.defaultView;
  let r = m(o);
  const d = (t) => (r ? -t.deltaX : t.deltaX);
  return w({
    el: o,
    gestureName: "goback-swipe",
    gesturePriority: 101,
    threshold: 10,
    canStart: (t) => (
      (r = m(o)),
      ((e) => {
        const { startX: n } = e;
        return r ? n >= s.innerWidth - 50 : n <= 50;
      })(t) && p()
    ),
    onStart: X,
    onMove: (t) => {
      const e = d(t);
      f(e / s.innerWidth);
    },
    onEnd: (t) => {
      const e = d(t),
        n = s.innerWidth,
        a = e / n,
        c = ((i) => (r ? -i.velocityX : i.velocityX))(t),
        l = c >= 0 && (c > 0.2 || e > n / 2),
        u = (l ? 1 - a : a) * n;
      let h = 0;
      if (u > 5) {
        const i = u / Math.abs(c);
        h = Math.min(i, 540);
      }
      v(l, a <= 0 ? 0.01 : S(0, a, 0.9999), h);
    },
  });
};
export { y as createSwipeBackGesture };
