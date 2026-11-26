import {
  w as R,
  b as s,
  E as V,
  c as o,
  d as r,
  t as v,
  F as f,
  B as x,
  n as w,
  A as h,
  a as g,
  f as C,
  aV as L,
  l as _,
  r as m,
  m as M,
} from "./index-0evPGM2y.js";
import { _ as F } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const I = { key: 0, class: "lock-overlay" },
  A = { class: "card" },
  D = { class: "title" },
  H = { class: "dots" },
  K = { class: "hint" },
  $ = { class: "pad" },
  j = ["disabled", "onClick"],
  q = {
    key: 2,
    viewBox: "0 0 24 24",
    width: "26",
    height: "26",
    fill: "currentColor",
    "aria-hidden": "true",
  },
  G = { key: 0, class: "footer" },
  J = {
    __name: "ScreenLockPad",
    props: {
      visible: { type: Boolean, default: !1 },
      mode: { type: String, default: "verify" },
      correctString: { type: String, default: "" },
      titleText: { type: String, default: "" },
      confirmTitleText: { type: String, default: "" },
      showCancel: { type: Boolean, default: !0 },
      showBiometric: { type: Boolean, default: !1 },
      maxRetries: { type: Number, default: 0 },
    },
    emits: ["cancel", "unlocked", "confirmed", "max-retries", "biometric"],
    setup(k, { expose: S, emit: B }) {
      const e = k,
        d = B,
        { t: c } = M(),
        a = m(""),
        u = m(""),
        i = m(1),
        p = m(""),
        y = m(0),
        T = _(() => {
          let l = "";
          return (
            e.showBiometric ? (l = "bio") : e.showCancel && (l = "cancel"),
            ["1", "2", "3", "4", "5", "6", "7", "8", "9", l, "0", "del"]
          );
        }),
        P = _(() =>
          e.titleText && (e.mode !== "create" || i.value === 1)
            ? e.titleText
            : e.mode === "create" && i.value === 2
              ? e.confirmTitleText || c("plsConfirmNewPwd")
              : e.mode === "create"
                ? e.titleText || c("plsEnterNewPwd")
                : e.titleText || c("plsEnterPwd"),
        ),
        z = _(() => e.mode === "create" && i.value === 2),
        b = () => {
          ((a.value = ""),
            (u.value = ""),
            (i.value = 1),
            (p.value = ""),
            (y.value = 0));
        };
      R(
        () => e.visible,
        (l) => {
          l && b();
        },
      );
      const N = () => {
          ((a.value = ""), (u.value = ""), (i.value = 1), (p.value = ""));
        },
        E = (l) => {
          if (l === "bio") {
            d("biometric");
            return;
          }
          if (l === "cancel") {
            d("cancel");
            return;
          }
          if (l === "del") {
            a.value = a.value.slice(0, -1);
            return;
          }
          if (a.value.length >= 6 || ((a.value += l), a.value.length < 6))
            return;
          const n = a.value;
          if (e.mode === "create") {
            if (i.value === 1) {
              ((p.value = n), (a.value = ""), (i.value = 2), (u.value = ""));
              return;
            }
            if (n !== p.value) {
              ((u.value = c("pinMismatch")), (a.value = ""));
              return;
            }
            d("confirmed", n);
            return;
          }
          if (n === e.correctString) {
            d("unlocked");
            return;
          }
          ((y.value += 1),
            (u.value = c("lockPwdErrorHint", { count: y.value })),
            (a.value = ""),
            e.maxRetries > 0 && y.value >= e.maxRetries && d("max-retries"));
        };
      return (
        S({ resetState: b }),
        (l, n) => (
          s(),
          V(L, { to: "body" }, [
            k.visible
              ? (s(),
                o("div", I, [
                  r("div", A, [
                    r("div", D, v(P.value), 1),
                    r("div", H, [
                      (s(),
                      o(
                        f,
                        null,
                        x(6, (t) =>
                          r(
                            "span",
                            {
                              key: t,
                              class: w(["dot", { on: a.value.length >= t }]),
                            },
                            null,
                            2,
                          ),
                        ),
                        64,
                      )),
                    ]),
                    r("div", K, v(u.value || " "), 1),
                    r("div", $, [
                      (s(!0),
                      o(
                        f,
                        null,
                        x(
                          T.value,
                          (t) => (
                            s(),
                            o(
                              "button",
                              {
                                key: t || "empty",
                                type: "button",
                                class: w([
                                  "key",
                                  {
                                    empty: t === "",
                                    action:
                                      t === "del" ||
                                      t === "bio" ||
                                      t === "cancel",
                                    "key-cancel": t === "cancel",
                                  },
                                ]),
                                disabled: t === "",
                                onClick: (O) => E(t),
                              },
                              [
                                t === "del"
                                  ? (s(), o(f, { key: 0 }, [h("⌫")], 64))
                                  : t === "cancel"
                                    ? (s(),
                                      o(
                                        f,
                                        { key: 1 },
                                        [h(v(g(c)("cancel")), 1)],
                                        64,
                                      ))
                                    : t === "bio"
                                      ? (s(),
                                        o("svg", q, [
                                          ...(n[0] ||
                                            (n[0] = [
                                              r(
                                                "path",
                                                {
                                                  d: "M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.15 9.88 1.6 12.01 1.6c2.13 0 4.22.56 6.24 1.66.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.27-2.5 3.81-3.27C9.06 4.61 10.81 4.2 12.6 4.2c1.79 0 3.54.4 5.21 1.2 1.54.78 2.82 1.87 3.81 3.27.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.89-1.26-2.04-2.24-3.42-2.94-1.49-.72-3.06-1.08-4.78-1.08-1.72 0-3.29.36-4.78 1.08-1.38.7-2.53 1.68-3.42 2.94-.1.14-.24.21-.4.21zm7.66 11.66c-.08 0-.16-.02-.23-.06-.45-.26-.85-.58-1.2-.97-.34-.38-.62-.81-.84-1.28-.22-.47-.33-.97-.33-1.5 0-.53.11-1.03.33-1.5.22-.47.5-.9.84-1.28.35-.39.75-.71 1.2-.97.23-.13.52-.05.66.18.13.23.05.52-.18.66-.35.2-.66.45-.93.75-.27.3-.48.64-.64 1-.16.37-.24.76-.24 1.16s.08.79.24 1.16c.16.37.37.7.64 1 .27.3.58.55.93.75.23.13.31.43.18.66-.09.16-.26.24-.43.24zm1.84.62c-.53 0-1.03-.1-1.5-.3-.47-.2-.9-.48-1.28-.84-.38-.35-.68-.78-.9-1.26-.21-.48-.32-.99-.32-1.53 0-.54.11-1.05.32-1.53.22-.48.52-.91.9-1.26.38-.36.81-.64 1.28-.84.47-.2.97-.3 1.5-.3.53 0 1.03.1 1.5.3.47.2.9.48 1.28.84.38.35.68.78.9 1.26.21.48.32.99.32 1.53 0 .54-.11 1.05-.32 1.53-.22.48-.52.91-.9 1.26-.38.36-.81.64-1.28.84-.47.2-.97.3-1.5.3zm5.5-6.28c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.27-2.5 3.81-3.27.23-.12.52-.02.64.21.12.23.02.52-.21.64-1.38.7-2.53 1.68-3.42 2.94-.1.14-.24.21-.41.21z",
                                                },
                                                null,
                                                -1,
                                              ),
                                            ])),
                                        ]))
                                      : (s(),
                                        o(f, { key: 3 }, [h(v(t), 1)], 64)),
                              ],
                              10,
                              j,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                    z.value
                      ? (s(),
                        o("div", G, [
                          r(
                            "button",
                            { type: "button", class: "link reset", onClick: N },
                            v(g(c)("reset")),
                            1,
                          ),
                        ]))
                      : C("", !0),
                  ]),
                ]))
              : C("", !0),
          ])
        )
      );
    },
  },
  W = F(J, [["__scopeId", "data-v-67aaea57"]]);
export { W as S };
