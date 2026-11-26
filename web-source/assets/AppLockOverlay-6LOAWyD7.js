import {
  D as S,
  w as U,
  q as _,
  o as A,
  b as M,
  E as T,
  a as P,
  G as R,
  H as c,
  J as p,
  K as n,
  L,
  M as d,
  N as I,
  O,
  r as w,
  m as W,
  P as D,
  Q as N,
  S as V,
  U as q,
  V as C,
  W as G,
  X as H,
} from "./index-0evPGM2y.js";
import { S as J } from "./ScreenLockPad-BDjNmDV-.js";
import "./_plugin-vue_export-helper-DlAUqK2U.js";
const z = {
  __name: "AppLockOverlay",
  setup(K, { expose: y }) {
    const { t: v } = W(),
      m = S(),
      t = w(!1),
      l = w(""),
      f = w(!1);
    let o = null;
    const b = (e) =>
        !!e &&
        !e.startsWith("/login") &&
        !e.startsWith("/register") &&
        e !== "/splash" &&
        e !== "/",
      u = async () => {
        const e = await c();
        if (((l.value = e || ""), !e)) {
          t.value = !1;
          return;
        }
        const s = await D();
        ((f.value = s && (await N())), (t.value = !0));
      },
      i = async () => {
        if (!b(m.path)) {
          t.value = !1;
          return;
        }
        if (!(await R())) {
          t.value = !1;
          return;
        }
        const s = await c();
        ((l.value = s || ""), s && !p() ? await u() : ((t.value = !1), n()));
      },
      a = () => {
        (o && clearTimeout(o),
          (o = null),
          (async () => {
            if (!(await c()) || !p()) return;
            const s = I();
            if (s <= 0) return;
            const x = O(),
              B = Math.max(1e3, s - (Date.now() - x));
            o = setTimeout(async () => {
              L() ? (d(), await u()) : a();
            }, B);
          })());
      },
      k = () => {
        if (document.visibilityState === "hidden") {
          n();
          return;
        }
        (async () => (await c()) && (L() ? (d(), await u()) : (n(), a())))();
      },
      r = () => {
        t.value || (n(), a());
      },
      h = () => {
        (H(), n(), (t.value = !1), a());
      },
      E = async () => {
        (await V(v("biometricAuthReason"))) && h();
      },
      g = async () => {
        ((t.value = !1), d(), await q(), await C(), await G().userLogout(!0));
      };
    return (
      U(
        () => m.path,
        () => {
          i();
        },
      ),
      _(() => {
        (i(),
          window.addEventListener("im-lock-refresh", i),
          document.addEventListener("visibilitychange", k),
          window.addEventListener("pointerdown", r, { passive: !0 }),
          window.addEventListener("keydown", r),
          a());
      }),
      A(() => {
        (window.removeEventListener("im-lock-refresh", i),
          document.removeEventListener("visibilitychange", k),
          window.removeEventListener("pointerdown", r),
          window.removeEventListener("keydown", r),
          o && clearTimeout(o));
      }),
      y({ refresh: i }),
      (e, s) => (
        M(),
        T(
          J,
          {
            visible: t.value,
            mode: "verify",
            "correct-string": l.value,
            "title-text": P(v)("plsEnterLockPassword"),
            "show-cancel": !1,
            "show-biometric": f.value,
            "max-retries": 3,
            onUnlocked: h,
            onMaxRetries: g,
            onBiometric: E,
          },
          null,
          8,
          ["visible", "correct-string", "title-text", "show-biometric"],
        )
      )
    );
  },
};
export { z as default };
