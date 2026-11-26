import {
  W as R,
  q as U,
  E as b,
  $ as u,
  a,
  l as g,
  r as k,
  z as V,
  b as l,
  s as d,
  ae as W,
  af as H,
  ag as L,
  ah as T,
  ai as q,
  A as G,
  t as r,
  a2 as j,
  d as t,
  x as p,
  c as C,
  F,
  B as A,
  n as w,
  f as I,
  a1 as J,
  m as K,
  ab as O,
  at as Q,
} from "./index-0evPGM2y.js";
import { A as $ } from "./AppIcon-dDZGc5Lv.js";
import { _ as X } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Y = { class: "body" },
  Z = { class: "preview-avatar" },
  ee = ["src"],
  ae = { key: 1 },
  te = { class: "sec-title" },
  se = { class: "swatch-card" },
  ne = ["onClick"],
  oe = { class: "hint" },
  re = { class: "sec-title" },
  le = { class: "swatch-card" },
  ce = ["onClick"],
  ie = { class: "hint" },
  ue = { class: "bottom-bar" },
  de = ["disabled"],
  ve = {
    __name: "PersonalizationPage",
    setup(fe) {
      const { t: s } = K(),
        x = V(),
        h = R(),
        v = k(!1),
        c = k(0),
        i = k(0),
        _ = [
          ["#5B9EE1", "#2575BC"],
          ["#43C6AC", "#1D976C"],
          ["#FFB347", "#FF8008"],
          ["#FF6B6B", "#EE0979"],
          ["#A18CD1", "#6A3093"],
          ["#4ECDC4", "#009688"],
          ["#FF9A9E", "#FECFEF"],
          ["#8E9AAF", "#5C6B7A"],
        ],
        B = [
          "#3390EC",
          "#4FAE4E",
          "#F5A623",
          "#E05656",
          "#9B7CE0",
          "#50B6C5",
          "#FF7EB3",
          "#7D8B99",
          ["#5B9EE1", "#54C7A6"],
          ["#54C7A6", "#B8E986"],
          ["#F5A623", "#E05656"],
          ["#9B7CE0", "#50B6C5"],
          ["#50B6C5", "#5B9EE1"],
          ["#FF7EB3", "#F5A623"],
          ["#5B9EE1", "#9B7CE0"],
          ["#E05656", "#9B7CE0"],
        ],
        f = g(() => h.selfInfo || {}),
        y = g(() => f.value.nickname || f.value.username || s("notSet")),
        S = g(() => {
          const e = _[c.value] || _[0];
          return `linear-gradient(135deg, ${e[0]}, ${e[1]})`;
        }),
        z = g(() => {
          const e = B[i.value];
          return Array.isArray(e)
            ? {
                backgroundImage: `linear-gradient(90deg, ${e[0]}, ${e[1]})`,
                WebkitBackgroundClip: "text",
                color: "transparent",
              }
            : { color: e || "#111" };
        }),
        N = (e) =>
          Array.isArray(e)
            ? { background: `linear-gradient(135deg, ${e[0]}, ${e[1]})` }
            : { background: e },
        M = () => {
          const m = String(f.value.nicknameColor || "").split(",");
          for (const n of m)
            n.startsWith("bg:")
              ? (c.value = Math.min(
                  _.length - 1,
                  Math.max(0, Number(n.slice(3)) || 0),
                ))
              : n.startsWith("name:") &&
                (i.value = Math.min(
                  B.length - 1,
                  Math.max(0, Number(n.slice(5)) || 0),
                ));
        },
        E = async (e, m = "dark") => {
          await (
            await Q.create({ message: e, duration: 1400, color: m })
          ).present();
        },
        D = async () => {
          if (!v.value) {
            v.value = !0;
            try {
              const e = `bg:${c.value},name:${i.value}`;
              (await O({ nicknameColor: e }),
                h.updateSelfInfo({ nicknameColor: e }),
                await E(s("saved"), "success"),
                x.back());
            } catch (e) {
              await E(
                (e == null ? void 0 : e.errMsg) || s("saveFailed"),
                "danger",
              );
            } finally {
              v.value = !1;
            }
          }
        };
      return (
        U(async () => {
          (await h.getSelfInfoByReq().catch(() => {}), M());
        }),
        (e, m) => (
          l(),
          b(a(J), null, {
            default: u(() => [
              d(
                a(W),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    d(a(H), null, {
                      default: u(() => [
                        d(
                          a(L),
                          { slot: "start" },
                          {
                            default: u(() => [
                              d(a(T), {
                                "default-href": "/mine/my-info",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        d(a(q), null, {
                          default: u(() => [
                            G(r(a(s)("personalizationSettings")), 1),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              d(
                a(j),
                { class: "page-bg" },
                {
                  default: u(() => [
                    t("div", Y, [
                      t(
                        "div",
                        { class: "preview", style: p({ background: S.value }) },
                        [
                          t("div", Z, [
                            f.value.faceURL
                              ? (l(),
                                C(
                                  "img",
                                  { key: 0, src: f.value.faceURL, alt: "" },
                                  null,
                                  8,
                                  ee,
                                ))
                              : (l(),
                                C(
                                  "span",
                                  ae,
                                  r((y.value || "?").slice(0, 1)),
                                  1,
                                )),
                          ]),
                          t(
                            "div",
                            { class: "preview-name", style: p(z.value) },
                            r(y.value),
                            5,
                          ),
                        ],
                        4,
                      ),
                      t("div", te, r(a(s)("profileBackground")), 1),
                      t("div", se, [
                        (l(),
                        C(
                          F,
                          null,
                          A(_, (n, o) =>
                            t(
                              "button",
                              {
                                key: `bg_${o}`,
                                type: "button",
                                class: w(["swatch", { on: c.value === o }]),
                                style: p({
                                  background: `linear-gradient(135deg, ${n[0]}, ${n[1]})`,
                                }),
                                onClick: (P) => (c.value = o),
                              },
                              [
                                c.value === o
                                  ? (l(),
                                    b($, {
                                      key: 0,
                                      name: "doneAll",
                                      size: 20,
                                      color: "#fff",
                                    }))
                                  : I("", !0),
                              ],
                              14,
                              ne,
                            ),
                          ),
                          64,
                        )),
                      ]),
                      t("p", oe, r(a(s)("profileBackgroundHint")), 1),
                      t("div", re, r(a(s)("nicknameColor")), 1),
                      t("div", le, [
                        (l(),
                        C(
                          F,
                          null,
                          A(B, (n, o) =>
                            t(
                              "button",
                              {
                                key: `name_${o}`,
                                type: "button",
                                class: w(["swatch", { on: i.value === o }]),
                                style: p(N(n)),
                                onClick: (P) => (i.value = o),
                              },
                              [
                                i.value === o
                                  ? (l(),
                                    b($, {
                                      key: 0,
                                      name: "doneAll",
                                      size: 20,
                                      color: "#fff",
                                    }))
                                  : I("", !0),
                              ],
                              14,
                              ce,
                            ),
                          ),
                          64,
                        )),
                      ]),
                      t("p", ie, r(a(s)("nicknameColorHint")), 1),
                    ]),
                  ]),
                  _: 1,
                },
              ),
              t("div", ue, [
                t(
                  "button",
                  {
                    type: "button",
                    class: "save",
                    disabled: v.value,
                    onClick: D,
                  },
                  r(v.value ? a(s)("saving") : a(s)("save")),
                  9,
                  de,
                ),
              ]),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  pe = X(ve, [["__scopeId", "data-v-bb5626af"]]);
export { pe as default };
