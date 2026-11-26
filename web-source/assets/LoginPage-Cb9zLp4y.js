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
  r as u,
  E as x,
  $ as k,
  a,
  z as L,
  b as E,
  s as T,
  a2 as U,
  d as t,
  t as r,
  a0 as N,
  e as f,
  a3 as V,
  a4 as $,
  c as B,
  f as D,
  C as R,
  A as P,
  a5 as I,
  a1 as O,
  m as z,
  a6 as F,
  a7 as j,
  X as q,
  a8 as H,
  _ as A,
} from "./index-0evPGM2y.js";
import { e as Q, a as W } from "./ic_eye_open-BSq9PShK.js";
import { _ as X } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Y = "/assets/ic_login_logo-WQuz6OtN.webp",
  Z = { class: "page" },
  G = ["src"],
  J = { class: "app-name" },
  K = { class: "subtitle" },
  ee = { class: "form" },
  te = { class: "field" },
  se = ["placeholder"],
  ae = { class: "field" },
  oe = ["type", "placeholder"],
  ne = ["src"],
  re = { class: "row-between" },
  le = { class: "hint-left" },
  ie = { key: 0, class: "error" },
  ue = ["disabled"],
  ce = { class: "bottom" },
  de = { class: "register-row" },
  pe = { class: "muted" },
  ve = { class: "agree" },
  _e = {
    __name: "LoginPage",
    setup(ge) {
      const { t: s } = z(),
        p = L(),
        _ = u(localStorage.getItem("IM_USERNAME") || ""),
        i = u(""),
        v = u(!1),
        c = u(!1),
        g = u(!1),
        n = u(""),
        w = () => {
          n.value = "";
        },
        y = (l) => {
          p.push({ path: "/agreement", query: { type: l } });
        },
        C = async () => {
          if (c.value) return;
          if (!g.value) {
            n.value = s("pleaseAgreeTerms");
            return;
          }
          const l = _.value.trim();
          if (!l) {
            n.value = s("plsEnterUsername");
            return;
          }
          if (!/^[a-zA-Z0-9_]+$/.test(l)) {
            n.value = s("usernameFormatError");
            return;
          }
          if (l.length < 3) {
            n.value = s("usernameMinLength");
            return;
          }
          if (!i.value) {
            n.value = s("plsEnterPassword");
            return;
          }
          if (i.value.length < 6) {
            n.value = s("passwordMin6");
            return;
          }
          ((c.value = !0), (n.value = ""));
          try {
            const e = await F({ username: l, password: i.value }),
              o = (e == null ? void 0 : e.data) || {},
              m = o.token,
              h = o.user || {},
              b = String(h.uuid || h.id || "");
            if (!m || !b) {
              n.value = s("loginFailed");
              return;
            }
            (localStorage.setItem("IM_USERNAME", l),
              await j({ chatToken: m, imToken: m, userID: b }),
              q(),
              H());
            const { useConnectStore: M } = await A(
              async () => {
                const { useConnectStore: d } = await import(
                  "./connect-eVpcSP7F.js"
                );
                return { useConnectStore: d };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
            );
            await M().tryLogin();
            try {
              const { bootstrapSecurityServices: d } = await A(
                async () => {
                  const { bootstrapSecurityServices: S } = await import(
                    "./pushToken-CUBu53sB.js"
                  );
                  return { bootstrapSecurityServices: S };
                },
                __vite__mapDeps([3, 1, 2]),
              );
              await d({ password: i.value });
            } catch (d) {
              console.warn("[Login] security bootstrap", d);
            }
            await p.replace("/tabs/conversation");
          } catch (e) {
            n.value =
              (e == null ? void 0 : e.errMsg) ||
              (e == null ? void 0 : e.message) ||
              s("loginFailed");
          } finally {
            c.value = !1;
          }
        };
      return (l, e) => (
        E(),
        x(a(O), null, {
          default: k(() => [
            T(
              a(U),
              { fullscreen: !0, class: "login-page", "scroll-y": !0 },
              {
                default: k(() => [
                  t("div", Z, [
                    t(
                      "img",
                      { class: "logo", src: a(Y), alt: "logo" },
                      null,
                      8,
                      G,
                    ),
                    t("div", J, r(a(N)), 1),
                    t("div", K, r(a(s)("loginToAccount")), 1),
                    t("div", ee, [
                      t("div", te, [
                        f(
                          t(
                            "input",
                            {
                              "onUpdate:modelValue":
                                e[0] || (e[0] = (o) => (_.value = o)),
                              class: "input",
                              autocomplete: "username",
                              placeholder: a(s)("usernameLabel"),
                              onInput: w,
                            },
                            null,
                            40,
                            se,
                          ),
                          [[V, _.value]],
                        ),
                      ]),
                      t("div", ae, [
                        f(
                          t(
                            "input",
                            {
                              "onUpdate:modelValue":
                                e[1] || (e[1] = (o) => (i.value = o)),
                              class: "input",
                              type: v.value ? "text" : "password",
                              autocomplete: "current-password",
                              placeholder: a(s)("plsEnterPassword"),
                              onInput: w,
                            },
                            null,
                            40,
                            oe,
                          ),
                          [[$, i.value]],
                        ),
                        t(
                          "button",
                          {
                            type: "button",
                            class: "eye",
                            onClick:
                              e[2] || (e[2] = (o) => (v.value = !v.value)),
                          },
                          [
                            t(
                              "img",
                              { src: v.value ? a(Q) : a(W), alt: "" },
                              null,
                              8,
                              ne,
                            ),
                          ],
                        ),
                      ]),
                      t("div", re, [
                        t("span", le, r(a(s)("forgotPasswordHintShort")), 1),
                        t(
                          "button",
                          {
                            type: "button",
                            class: "text-btn",
                            onClick:
                              e[3] ||
                              (e[3] = (o) => a(p).push("/forgot-password")),
                          },
                          r(a(s)("forgetPassword")),
                          1,
                        ),
                      ]),
                      n.value ? (E(), B("div", ie, r(n.value), 1)) : D("", !0),
                      t(
                        "button",
                        {
                          type: "button",
                          class: "primary-btn",
                          disabled: c.value,
                          onClick: C,
                        },
                        r(c.value ? a(s)("loggingIn") : a(s)("login")),
                        9,
                        ue,
                      ),
                    ]),
                    t("div", ce, [
                      t("div", de, [
                        t("span", pe, r(a(s)("noAccountYet")), 1),
                        t(
                          "button",
                          {
                            type: "button",
                            class: "link-btn",
                            onClick:
                              e[4] || (e[4] = (o) => a(p).push("/register")),
                          },
                          r(a(s)("registerNow")),
                          1,
                        ),
                      ]),
                      t("label", ve, [
                        f(
                          t(
                            "input",
                            {
                              "onUpdate:modelValue":
                                e[5] || (e[5] = (o) => (g.value = o)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[R, g.value]],
                        ),
                        t("span", null, [
                          P(r(a(s)("agreeTermsPrefix")) + " ", 1),
                          t(
                            "a",
                            {
                              href: "javascript:;",
                              onClick:
                                e[6] ||
                                (e[6] = I((o) => y("user"), ["prevent"])),
                            },
                            r(a(s)("userAgreementBracket")),
                            1,
                          ),
                          P(" " + r(a(s)("and")) + " ", 1),
                          t(
                            "a",
                            {
                              href: "javascript:;",
                              onClick:
                                e[7] ||
                                (e[7] = I((o) => y("privacy"), ["prevent"])),
                            },
                            r(a(s)("privacyPolicyBracket")),
                            1,
                          ),
                        ]),
                      ]),
                    ]),
                  ]),
                ]),
                _: 1,
              },
            ),
          ]),
          _: 1,
        })
      );
    },
  },
  ye = X(_e, [["__scopeId", "data-v-84d6d7d6"]]);
export { ye as default };
