const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/connect-eVpcSP7F.js",
      "assets/index-0evPGM2y.js",
      "assets/index-k4d1X571.css",
      "assets/pushToken-CUBu53sB.js",
      "assets/notifySound-Df_pMQwf.js",
    ]),
) => i.map((i) => d[i]);
import {
  r as p,
  q as g,
  Y as h,
  Z as w,
  _ as l,
  E as f,
  a as o,
  m,
  z as v,
  b as I,
  $ as P,
  d as t,
  t as _,
  a0 as y,
  a1 as E,
} from "./index-0evPGM2y.js";
import { l as B } from "./ic_splash_logo-BVuUzv6M.js";
import { _ as D } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const S = { class: "splash" },
  b = ["src"],
  k = { class: "title" },
  x = { class: "sub" },
  A = {
    __name: "SplashPage",
    setup(C) {
      const { t: n } = m(),
        a = v(),
        r = p(n("starting"));
      return (
        g(async () => {
          const i = await h(),
            c = await w();
          if (!i || !c) {
            await a.replace("/login");
            return;
          }
          r.value = n("loggingIn");
          try {
            const { useConnectStore: s } = await l(
              async () => {
                const { useConnectStore: e } = await import(
                  "./connect-eVpcSP7F.js"
                );
                return { useConnectStore: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
            );
            await s().tryLogin();
            const { needsPhoneBind: u } = await l(
              async () => {
                const { needsPhoneBind: e } = await import(
                  "./index-0evPGM2y.js"
                ).then((d) => d.ei);
                return { needsPhoneBind: e };
              },
              __vite__mapDeps([1, 2]),
            );
            if (await u()) {
              await a.replace("/bind-phone");
              return;
            }
            await a.replace("/tabs/conversation");
          } catch (s) {
            (console.warn("[IM] splash tryLogin failed", s),
              await a.replace("/login"));
          }
        }),
        (i, c) => (
          I(),
          f(o(E), null, {
            default: P(() => [
              t("div", S, [
                t("img", { class: "logo", src: o(B), alt: "logo" }, null, 8, b),
                t("div", k, _(o(y)), 1),
                t("div", x, _(r.value), 1),
              ]),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  T = D(A, [["__scopeId", "data-v-467cd9d5"]]);
export { T as default };
