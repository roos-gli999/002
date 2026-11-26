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
  E as Y,
  $ as N,
  a,
  z as ee,
  b as c,
  s as $,
  a2 as te,
  d as e,
  t as l,
  n as x,
  c as v,
  e as f,
  a3 as S,
  a4 as L,
  f as D,
  C as se,
  A as H,
  a5 as z,
  a1 as ae,
  m as oe,
  r as i,
  a9 as ne,
  a7 as le,
  X as ie,
  a8 as re,
  aa as ue,
  ab as ce,
  _ as de,
} from "./index-0evPGM2y.js";
import { b as ve } from "./ic_back_black-UwDL2L8h.js";
import { e as F, a as O } from "./ic_eye_open-BSq9PShK.js";
import { A as pe } from "./AvatarCropModal-CTZav2Op.js";
import { _ as _e } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const me = { class: "page" },
  fe = { class: "header" },
  ge = ["src"],
  he = { class: "header-title" },
  ke = { class: "steps" },
  ye = { key: 0 },
  be = { key: 1 },
  we = { key: 0, class: "body" },
  Ce = { class: "title" },
  Ie = { class: "desc" },
  Ae = { class: "field" },
  Pe = ["placeholder"],
  Me = { class: "field" },
  Ue = ["type", "placeholder"],
  xe = ["src"],
  Se = { class: "field" },
  Ve = ["type", "placeholder"],
  Re = ["src"],
  Te = { key: 0, class: "error" },
  Be = { key: 1, class: "body" },
  Ee = { class: "title" },
  Ne = { class: "desc" },
  $e = { class: "avatar" },
  Le = ["src"],
  De = { key: 1 },
  He = { class: "avatar-hint" },
  ze = { class: "field" },
  Fe = ["placeholder"],
  Oe = { class: "field" },
  je = ["placeholder"],
  qe = { class: "agree" },
  Xe = { key: 0, class: "error" },
  Ze = ["disabled"],
  Ge = { class: "footer" },
  Je = { class: "muted" },
  Ke = {
    __name: "RegisterPage",
    setup(Qe) {
      const { t: s } = oe(),
        g = ee(),
        d = i(0),
        p = i(""),
        h = i(""),
        _ = i(""),
        C = i(""),
        I = i(""),
        k = i(!1),
        y = i(!1),
        b = i(!1),
        A = i(!1),
        r = i(""),
        V = i(null),
        w = i(null),
        P = i(""),
        M = i(!1),
        U = i(null),
        j = () => {
          var o;
          return (o = V.value) == null ? void 0 : o.click();
        },
        q = () => {
          ((M.value = !1), (U.value = null));
        },
        X = (o) => {
          var n;
          const t = (n = o.target.files) == null ? void 0 : n[0];
          ((o.target.value = ""), t && ((U.value = t), (M.value = !0)));
        },
        Z = ({ file: o, dataUrl: t }) => {
          ((w.value = o), (P.value = t || ""));
        },
        m = () => {
          r.value = "";
        },
        G = () => {
          ((p.value = p.value.replace(/[^a-zA-Z0-9_]/g, "")), m());
        },
        R = (o) => g.push({ path: "/agreement", query: { type: o } }),
        J = () => {
          if (d.value > 0) {
            ((d.value = 0), m());
            return;
          }
          g.back();
        },
        K = () => {
          const o = p.value.trim();
          if (!o) return (r.value = s("plsEnterUsername"));
          if (o.length < 3) return (r.value = s("usernameMinLength"));
          if (!_.value || _.value.length < 6)
            return (r.value = s("passwordMin6"));
          if (_.value !== C.value) return (r.value = s("passwordMismatch"));
          (m(), (d.value = 1));
        },
        Q = async () => {
          if (!A.value) return (r.value = s("pleaseAgreeTerms"));
          if (!h.value.trim()) return (r.value = s("inputNickname"));
          ((b.value = !0), (r.value = ""));
          try {
            const o = await ne({
                username: p.value.trim(),
                password: _.value,
                nickname: h.value.trim(),
                invitationCode: I.value.trim(),
              }),
              t = (o == null ? void 0 : o.data) || {},
              n = t.token,
              T = t.user || {},
              B = String(T.uuid || T.id || "");
            if (!n || !B) {
              ((r.value = s("registerSuccessLogin")),
                await g.replace("/login"));
              return;
            }
            if (
              (localStorage.setItem("IM_USERNAME", p.value.trim()),
              await le({ chatToken: n, imToken: n, userID: B }),
              ie(),
              re(),
              w.value)
            )
              try {
                const u = await ue(w.value, "avatar"),
                  E =
                    (u == null ? void 0 : u.url) ||
                    (u == null ? void 0 : u.path);
                E && (await ce({ faceURL: E }));
              } catch (u) {
                console.warn("[Register] avatar upload skipped", u);
              }
            const { useConnectStore: W } = await de(
              async () => {
                const { useConnectStore: u } = await import(
                  "./connect-eVpcSP7F.js"
                );
                return { useConnectStore: u };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
            );
            (await W().tryLogin(), await g.replace("/tabs/conversation"));
          } catch (o) {
            r.value =
              (o == null ? void 0 : o.errMsg) ||
              (o == null ? void 0 : o.message) ||
              s("registerFailed");
          } finally {
            b.value = !1;
          }
        };
      return (o, t) => (
        c(),
        Y(a(ae), null, {
          default: N(() => [
            $(
              a(te),
              { fullscreen: !0, class: "register-page", "scroll-y": !0 },
              {
                default: N(() => [
                  e("div", me, [
                    e("div", fe, [
                      e(
                        "button",
                        { type: "button", class: "back", onClick: J },
                        [
                          e(
                            "img",
                            { class: "back-img", src: a(ve), alt: "" },
                            null,
                            8,
                            ge,
                          ),
                        ],
                      ),
                      e("div", he, l(a(s)("registerAccount")), 1),
                      t[11] ||
                        (t[11] = e(
                          "div",
                          { class: "header-spacer" },
                          null,
                          -1,
                        )),
                    ]),
                    e("div", ke, [
                      e(
                        "div",
                        { class: x(["dot", { active: d.value >= 0 }]) },
                        [
                          d.value > 0
                            ? (c(), v("span", ye, "?"))
                            : (c(), v("span", be, "1")),
                        ],
                        2,
                      ),
                      e(
                        "div",
                        { class: x(["line", { on: d.value >= 1 }]) },
                        null,
                        2,
                      ),
                      e(
                        "div",
                        { class: x(["dot", { active: d.value >= 1 }]) },
                        "2",
                        2,
                      ),
                    ]),
                    d.value === 0
                      ? (c(),
                        v("div", we, [
                          e("div", Ce, l(a(s)("createAccount")), 1),
                          e("div", Ie, l(a(s)("setLoginAccountPassword")), 1),
                          e("div", Ae, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[0] || (t[0] = (n) => (p.value = n)),
                                  class: "input",
                                  placeholder: a(s)("usernameHint"),
                                  onInput: G,
                                },
                                null,
                                40,
                                Pe,
                              ),
                              [[S, p.value]],
                            ),
                          ]),
                          e("div", Me, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[1] || (t[1] = (n) => (_.value = n)),
                                  class: "input",
                                  type: k.value ? "text" : "password",
                                  placeholder: a(s)("passwordHint6To20"),
                                  onInput: m,
                                },
                                null,
                                40,
                                Ue,
                              ),
                              [[L, _.value]],
                            ),
                            e(
                              "button",
                              {
                                type: "button",
                                class: "eye",
                                onClick:
                                  t[2] || (t[2] = (n) => (k.value = !k.value)),
                              },
                              [
                                e(
                                  "img",
                                  { src: k.value ? a(F) : a(O), alt: "" },
                                  null,
                                  8,
                                  xe,
                                ),
                              ],
                            ),
                          ]),
                          e("div", Se, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[3] || (t[3] = (n) => (C.value = n)),
                                  class: "input",
                                  type: y.value ? "text" : "password",
                                  placeholder: a(s)("confirmPassword"),
                                  onInput: m,
                                },
                                null,
                                40,
                                Ve,
                              ),
                              [[L, C.value]],
                            ),
                            e(
                              "button",
                              {
                                type: "button",
                                class: "eye",
                                onClick:
                                  t[4] || (t[4] = (n) => (y.value = !y.value)),
                              },
                              [
                                e(
                                  "img",
                                  { src: y.value ? a(F) : a(O), alt: "" },
                                  null,
                                  8,
                                  Re,
                                ),
                              ],
                            ),
                          ]),
                          r.value
                            ? (c(), v("div", Te, l(r.value), 1))
                            : D("", !0),
                          e(
                            "button",
                            {
                              type: "button",
                              class: "primary-btn",
                              onClick: K,
                            },
                            l(a(s)("nextStep")),
                            1,
                          ),
                        ]))
                      : (c(),
                        v("div", Be, [
                          e("div", Ee, l(a(s)("completeProfile")), 1),
                          e("div", Ne, l(a(s)("setNicknameHint")), 1),
                          e(
                            "button",
                            {
                              type: "button",
                              class: "avatar-pick",
                              onClick: j,
                            },
                            [
                              e("div", $e, [
                                P.value
                                  ? (c(),
                                    v(
                                      "img",
                                      { key: 0, src: P.value, alt: "" },
                                      null,
                                      8,
                                      Le,
                                    ))
                                  : (c(),
                                    v(
                                      "span",
                                      De,
                                      l((h.value || "?").slice(0, 1)),
                                      1,
                                    )),
                              ]),
                              e(
                                "span",
                                He,
                                l(w.value ? "更换头像" : "设置头像（可选）"),
                                1,
                              ),
                            ],
                          ),
                          e("div", ze, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[5] || (t[5] = (n) => (h.value = n)),
                                  class: "input",
                                  placeholder: a(s)("nickname"),
                                  onInput: m,
                                },
                                null,
                                40,
                                Fe,
                              ),
                              [[S, h.value]],
                            ),
                          ]),
                          e("div", Oe, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[6] || (t[6] = (n) => (I.value = n)),
                                  class: "input",
                                  placeholder: `${a(s)("invitationCode")}?${a(s)("optional")}?`,
                                },
                                null,
                                8,
                                je,
                              ),
                              [[S, I.value]],
                            ),
                          ]),
                          e("label", qe, [
                            f(
                              e(
                                "input",
                                {
                                  "onUpdate:modelValue":
                                    t[7] || (t[7] = (n) => (A.value = n)),
                                  type: "checkbox",
                                },
                                null,
                                512,
                              ),
                              [[se, A.value]],
                            ),
                            e("span", null, [
                              H(l(a(s)("agreeTermsPrefix")) + " ", 1),
                              e(
                                "a",
                                {
                                  href: "javascript:;",
                                  onClick:
                                    t[8] ||
                                    (t[8] = z((n) => R("user"), ["prevent"])),
                                },
                                l(a(s)("userAgreementBracket")),
                                1,
                              ),
                              H(" " + l(a(s)("and")) + " ", 1),
                              e(
                                "a",
                                {
                                  href: "javascript:;",
                                  onClick:
                                    t[9] ||
                                    (t[9] = z(
                                      (n) => R("privacy"),
                                      ["prevent"],
                                    )),
                                },
                                l(a(s)("privacyPolicyBracket")),
                                1,
                              ),
                            ]),
                          ]),
                          r.value
                            ? (c(), v("div", Xe, l(r.value), 1))
                            : D("", !0),
                          e(
                            "button",
                            {
                              type: "button",
                              class: "primary-btn",
                              disabled: b.value,
                              onClick: Q,
                            },
                            l(
                              b.value
                                ? a(s)("submitting")
                                : a(s)("finishRegister"),
                            ),
                            9,
                            Ze,
                          ),
                        ])),
                    e("div", Ge, [
                      e("span", Je, l(a(s)("alreadyHaveAccount")), 1),
                      e(
                        "button",
                        {
                          type: "button",
                          class: "link-btn",
                          onClick:
                            t[10] || (t[10] = (n) => a(g).replace("/login")),
                        },
                        l(a(s)("loginNow")),
                        1,
                      ),
                    ]),
                  ]),
                  e(
                    "input",
                    {
                      ref_key: "avatarInput",
                      ref: V,
                      class: "hidden",
                      type: "file",
                      accept: "image/*",
                      onChange: X,
                    },
                    null,
                    544,
                  ),
                  $(
                    pe,
                    {
                      open: M.value,
                      source: U.value,
                      title: "裁剪头像",
                      onClose: q,
                      onCropped: Z,
                    },
                    null,
                    8,
                    ["open", "source"],
                  ),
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
  at = _e(Ke, [["__scopeId", "data-v-4a322317"]]);
export { at as default };
