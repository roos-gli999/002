import {
  o as M,
  E as x,
  $ as C,
  a,
  z as U,
  b as g,
  s as B,
  a2 as F,
  d as e,
  t as i,
  e as y,
  a3 as k,
  a4 as R,
  c as P,
  f as I,
  a1 as $,
  m as D,
  r as n,
  ac as N,
  ad as S,
} from "./index-0evPGM2y.js";
import { b as T } from "./ic_back_black-UwDL2L8h.js";
import { e as H, a as z } from "./ic_eye_open-BSq9PShK.js";
import { _ as O } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const j = { class: "page" },
  q = { class: "header" },
  A = ["src"],
  G = { class: "header-title" },
  J = { class: "desc" },
  K = { class: "field" },
  L = ["placeholder"],
  Q = { class: "field code-row" },
  W = ["placeholder"],
  X = ["disabled"],
  Y = { class: "field" },
  Z = ["type", "placeholder"],
  ee = ["src"],
  se = { key: 0, class: "error" },
  te = { key: 1, class: "success" },
  ae = ["disabled"],
  oe = {
    __name: "ForgotPasswordPage",
    setup(le) {
      const { t: s } = D(),
        b = U(),
        u = n(""),
        v = n(""),
        c = n(""),
        p = n(!1),
        m = n(!1),
        w = n(!1),
        d = n(0),
        l = n(""),
        f = n("");
      let _ = 0;
      const h = () => {
          ((l.value = ""), (f.value = ""));
        },
        V = async () => {
          if (!u.value.trim()) {
            l.value = s("plsEnterPhone");
            return;
          }
          ((w.value = !0), (l.value = ""));
          try {
            (await N({ phone: u.value.trim() }),
              (d.value = 60),
              (_ = window.setInterval(() => {
                ((d.value -= 1), d.value <= 0 && window.clearInterval(_));
              }, 1e3)));
          } catch (t) {
            l.value =
              (t == null ? void 0 : t.errMsg) ||
              (t == null ? void 0 : t.message) ||
              s("sendCodeFailed");
          } finally {
            w.value = !1;
          }
        },
        E = async () => {
          if (!u.value.trim()) return (l.value = s("plsEnterPhone"));
          if (!v.value.trim()) return (l.value = s("plsEnterVerifyCode"));
          if (!c.value || c.value.length < 6)
            return (l.value = s("passwordMin6"));
          ((m.value = !0), (l.value = ""));
          try {
            (await S({
              phone: u.value.trim(),
              code: v.value.trim(),
              password: c.value,
            }),
              (f.value = s("passwordResetSuccess")),
              setTimeout(() => b.replace("/login"), 1200));
          } catch (t) {
            l.value =
              (t == null ? void 0 : t.errMsg) ||
              (t == null ? void 0 : t.message) ||
              s("passwordResetFailed");
          } finally {
            m.value = !1;
          }
        };
      return (
        M(() => {
          _ && window.clearInterval(_);
        }),
        (t, o) => (
          g(),
          x(a($), null, {
            default: C(() => [
              B(
                a(F),
                { fullscreen: !0, class: "forgot-page", "scroll-y": !0 },
                {
                  default: C(() => [
                    e("div", j, [
                      e("div", q, [
                        e(
                          "button",
                          {
                            type: "button",
                            class: "back",
                            onClick: o[0] || (o[0] = (r) => a(b).back()),
                          },
                          [
                            e(
                              "img",
                              { class: "back-img", src: a(T), alt: "" },
                              null,
                              8,
                              A,
                            ),
                          ],
                        ),
                        e("div", G, i(a(s)("forgetPassword")), 1),
                        o[5] ||
                          (o[5] = e(
                            "div",
                            { class: "header-spacer" },
                            null,
                            -1,
                          )),
                      ]),
                      e("div", J, i(a(s)("forgotPasswordHint")), 1),
                      e("div", K, [
                        y(
                          e(
                            "input",
                            {
                              "onUpdate:modelValue":
                                o[1] || (o[1] = (r) => (u.value = r)),
                              class: "input",
                              type: "tel",
                              inputmode: "numeric",
                              placeholder: a(s)("plsEnterPhone"),
                              onInput: h,
                            },
                            null,
                            40,
                            L,
                          ),
                          [[k, u.value]],
                        ),
                      ]),
                      e("div", Q, [
                        y(
                          e(
                            "input",
                            {
                              "onUpdate:modelValue":
                                o[2] || (o[2] = (r) => (v.value = r)),
                              class: "input",
                              inputmode: "numeric",
                              placeholder: a(s)("verifyCode"),
                              onInput: h,
                            },
                            null,
                            40,
                            W,
                          ),
                          [[k, v.value]],
                        ),
                        e(
                          "button",
                          {
                            type: "button",
                            class: "code-btn",
                            disabled: d.value > 0 || w.value,
                            onClick: V,
                          },
                          i(
                            d.value > 0
                              ? `${d.value}s`
                              : a(s)("sendVerifyCode"),
                          ),
                          9,
                          X,
                        ),
                      ]),
                      e("div", Y, [
                        y(
                          e(
                            "input",
                            {
                              "onUpdate:modelValue":
                                o[3] || (o[3] = (r) => (c.value = r)),
                              class: "input",
                              type: p.value ? "text" : "password",
                              placeholder: a(s)("passwordHint6To20"),
                              onInput: h,
                            },
                            null,
                            40,
                            Z,
                          ),
                          [[R, c.value]],
                        ),
                        e(
                          "button",
                          {
                            type: "button",
                            class: "eye",
                            onClick:
                              o[4] || (o[4] = (r) => (p.value = !p.value)),
                          },
                          [
                            e(
                              "img",
                              { src: p.value ? a(H) : a(z), alt: "" },
                              null,
                              8,
                              ee,
                            ),
                          ],
                        ),
                      ]),
                      l.value ? (g(), P("div", se, i(l.value), 1)) : I("", !0),
                      f.value ? (g(), P("div", te, i(f.value), 1)) : I("", !0),
                      e(
                        "button",
                        {
                          type: "button",
                          class: "primary-btn",
                          disabled: m.value,
                          onClick: E,
                        },
                        i(m.value ? a(s)("submitting") : a(s)("resetPassword")),
                        9,
                        ae,
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  ie = O(oe, [["__scopeId", "data-v-ad33f56c"]]);
export { ie as default };
