const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/web-EbCmoLA5.js",
      "assets/index-0evPGM2y.js",
      "assets/index-k4d1X571.css",
    ]),
) => i.map((i) => d[i]);
import { aN as e, _ as o } from "./index-0evPGM2y.js";
const t = e("Browser", {
  web: () =>
    o(() => import("./web-EbCmoLA5.js"), __vite__mapDeps([0, 1, 2])).then(
      (r) => new r.BrowserWeb(),
    ),
});
export { t as B };
