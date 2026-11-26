import {
  q as h,
  E as y,
  $ as o,
  a as e,
  cX as m,
  r as v,
  at as B,
  m as w,
  b as n,
  s as l,
  ae as b,
  af as x,
  ag as C,
  ah as D,
  ai as R,
  A as p,
  t as d,
  a2 as F,
  aw as E,
  ax as U,
  c,
  F as L,
  B as M,
  d as k,
  bS as N,
  a1 as P,
  aI as T,
  dE as V,
} from "./index-0evPGM2y.js";
import { _ as S } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const $ = { key: 0, class: "list" },
  q = { class: "app-avatar sm" },
  z = ["src"],
  A = { key: 1 },
  H = { class: "label" },
  X = { key: 1, class: "empty sub-text" },
  j = {
    __name: "BlacklistPage",
    setup(G) {
      const { t } = w(),
        r = v([]),
        u = v(!1),
        f = async (s, i = "dark") => {
          await (
            await B.create({ message: s, duration: 1500, color: i })
          ).present();
        },
        _ = async () => {
          u.value = !0;
          try {
            r.value = await m();
          } catch (s) {
            ((r.value = []),
              await f(
                (s == null ? void 0 : s.errMsg) || t("fetchFailed"),
                "danger",
              ));
          } finally {
            u.value = !1;
          }
        },
        I = async (s) => {
          try {
            await _();
          } finally {
            s.target.complete();
          }
        },
        g = async (s) => {
          await (
            await T.create({
              header: t("removeFromBlacklistConfirm"),
              message: s.nickname || s.userID,
              buttons: [
                { text: t("cancel"), role: "cancel" },
                {
                  text: t("remove"),
                  handler: async () => {
                    try {
                      (await V(s.userID),
                        (r.value = r.value.filter(
                          (a) => a.userID !== s.userID,
                        )),
                        await f(t("removed"), "success"));
                    } catch (a) {
                      await f(
                        (a == null ? void 0 : a.errMsg) || t("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        };
      return (
        h(() => void _()),
        (s, i) => (
          n(),
          y(e(P), null, {
            default: o(() => [
              l(
                e(b),
                { class: "ion-no-border" },
                {
                  default: o(() => [
                    l(e(x), null, {
                      default: o(() => [
                        l(
                          e(C),
                          { slot: "start" },
                          {
                            default: o(() => [
                              l(e(D), {
                                "default-href": "/mine/privacy",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        l(e(R), null, {
                          default: o(() => [p(d(e(t)("blacklist")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              l(
                e(F),
                { class: "page-bg" },
                {
                  default: o(() => [
                    l(
                      e(E),
                      {
                        slot: "fixed",
                        onIonRefresh: i[0] || (i[0] = (a) => I(a)),
                      },
                      { default: o(() => [l(e(U))]), _: 1 },
                    ),
                    r.value.length
                      ? (n(),
                        c("div", $, [
                          (n(!0),
                          c(
                            L,
                            null,
                            M(
                              r.value,
                              (a) => (
                                n(),
                                c("div", { key: a.userID, class: "app-cell" }, [
                                  k("div", q, [
                                    a.faceURL
                                      ? (n(),
                                        c(
                                          "img",
                                          { key: 0, src: a.faceURL },
                                          null,
                                          8,
                                          z,
                                        ))
                                      : (n(),
                                        c(
                                          "span",
                                          A,
                                          d((a.nickname || "?").slice(0, 1)),
                                          1,
                                        )),
                                  ]),
                                  k("div", H, d(a.nickname || a.userID), 1),
                                  l(
                                    e(N),
                                    {
                                      size: "small",
                                      fill: "outline",
                                      color: "danger",
                                      onClick: (J) => g(a),
                                    },
                                    {
                                      default: o(() => [
                                        p(d(e(t)("remove")), 1),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["onClick"],
                                  ),
                                ])
                              ),
                            ),
                            128,
                          )),
                        ]))
                      : (n(),
                        c(
                          "div",
                          X,
                          d(u.value ? e(t)("loading") : e(t)("blacklistEmpty")),
                          1,
                        )),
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
  Q = S(j, [["__scopeId", "data-v-c68f2f6e"]]);
export { Q as default };
