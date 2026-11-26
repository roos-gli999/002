import {
  dY as s,
  dZ as r,
  d_ as a,
  d$ as i,
  e0 as d,
} from "./index-0evPGM2y.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */ const m = () => {
  const e = window;
  e.addEventListener("statusTap", () => {
    s(() => {
      const n = document.elementFromPoint(e.innerWidth / 2, e.innerHeight / 2);
      if (!n) return;
      const t = r(n);
      t &&
        new Promise((o) => a(t, o)).then(() => {
          i(async () => {
            (t.style.setProperty("--overflow", "hidden"),
              await d(t, 300),
              t.style.removeProperty("--overflow"));
          });
        });
    });
  });
};
export { m as startStatusTap };
