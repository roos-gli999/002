import {
  q as F,
  E as g,
  $ as c,
  a as e,
  H as N,
  P as U,
  Q as A,
  r as t,
  b as w,
  s as o,
  ae as V,
  af as q,
  ag as $,
  ah as L,
  ai as H,
  A as K,
  t as _,
  a2 as D,
  d as i,
  bE as b,
  c as M,
  F as Q,
  f as R,
  a1 as X,
  m as j,
  V as h,
  S as z,
  c_ as G,
  dN as J,
  X as O,
  U as W,
  at as Y,
} from "./index-0evPGM2y.js";
import { S as C } from "./ScreenLockPad-BDjNmDV-.js";
import { _ as Z } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ee = { class: "card" },
  ae = { class: "row" },
  te = { class: "label" },
  se = { class: "row" },
  oe = { class: "label" },
  le = {
    __name: "UnlockSetupPage",
    setup(ne) {
      const { t: s } = j(),
        l = t(!1),
        n = t(!1),
        p = t(!1),
        u = t(""),
        d = t(!1),
        v = t(!1),
        a = t(!1),
        k = t(0),
        f = t(0),
        y = async (r, m = "dark") => {
          await (
            await Y.create({ message: r, duration: 1400, color: m })
          ).present();
        },
        B = async () => {
          ((u.value = (await N()) || ""),
            (l.value = !!u.value),
            (n.value = await U()),
            (p.value = await A()));
        },
        P = () => {
          a.value ||
            d.value ||
            v.value ||
            ((k.value += 1), l.value ? (v.value = !0) : (d.value = !0));
        },
        x = () => {
          d.value = !1;
        },
        I = async (r) => {
          (await J(r),
            O(),
            (u.value = r),
            (a.value = !0),
            (l.value = !0),
            (d.value = !1),
            requestAnimationFrame(() => {
              a.value = !1;
            }));
        },
        S = () => {
          v.value = !1;
        },
        T = async () => {
          (await W(),
            await h(),
            (u.value = ""),
            (a.value = !0),
            (l.value = !1),
            (n.value = !1),
            (v.value = !1),
            requestAnimationFrame(() => {
              a.value = !1;
            }));
        },
        E = async () => {
          if (a.value) return;
          if (n.value) {
            (await h(),
              (a.value = !0),
              (n.value = !1),
              (f.value += 1),
              requestAnimationFrame(() => {
                a.value = !1;
              }));
            return;
          }
          if (((f.value += 1), !(await z(s("biometricAuthReason"))))) {
            await y(s("biometricFailed"), "danger");
            return;
          }
          (await G(),
            (a.value = !0),
            (n.value = !0),
            (f.value += 1),
            requestAnimationFrame(() => {
              a.value = !1;
            }));
        };
      return (
        F(() => {
          B();
        }),
        (r, m) => (
          w(),
          g(e(X), null, {
            default: c(() => [
              o(
                e(V),
                { class: "ion-no-border" },
                {
                  default: c(() => [
                    o(e(q), null, {
                      default: c(() => [
                        o(
                          e($),
                          { slot: "start" },
                          {
                            default: c(() => [
                              o(e(L), {
                                "default-href": "/mine/privacy",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        o(e(H), null, {
                          default: c(() => [K(_(e(s)("unlockSettings")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              o(
                e(D),
                { class: "page-bg" },
                {
                  default: c(() => [
                    i("div", ee, [
                      i("div", ae, [
                        i("span", te, _(e(s)("password")), 1),
                        (w(),
                        g(
                          e(b),
                          {
                            key: `pwd-${l.value}-${k.value}`,
                            checked: l.value,
                            onIonChange: P,
                          },
                          null,
                          8,
                          ["checked"],
                        )),
                      ]),
                      l.value && p.value
                        ? (w(),
                          M(
                            Q,
                            { key: 0 },
                            [
                              m[0] ||
                                (m[0] = i(
                                  "div",
                                  { class: "divider" },
                                  null,
                                  -1,
                                )),
                              i("div", se, [
                                i("span", oe, _(e(s)("biometrics")), 1),
                                (w(),
                                g(
                                  e(b),
                                  {
                                    key: `bio-${n.value}-${f.value}`,
                                    checked: n.value,
                                    onIonChange: E,
                                  },
                                  null,
                                  8,
                                  ["checked"],
                                )),
                              ]),
                            ],
                            64,
                          ))
                        : R("", !0),
                    ]),
                  ]),
                  _: 1,
                },
              ),
              o(
                C,
                {
                  visible: d.value,
                  mode: "create",
                  "title-text": e(s)("plsEnterNewPwd"),
                  "confirm-title-text": e(s)("plsConfirmNewPwd"),
                  "show-cancel": !0,
                  onCancel: x,
                  onConfirmed: I,
                },
                null,
                8,
                ["visible", "title-text", "confirm-title-text"],
              ),
              o(
                C,
                {
                  visible: v.value,
                  mode: "verify",
                  "correct-string": u.value,
                  "title-text": e(s)("plsEnterPwd"),
                  "show-cancel": !0,
                  onCancel: S,
                  onUnlocked: T,
                },
                null,
                8,
                ["visible", "correct-string", "title-text"],
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  de = Z(le, [["__scopeId", "data-v-f28bda8f"]]);
export { de as default };
