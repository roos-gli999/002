import {
  q as h,
  E as I,
  $ as i,
  a,
  aL as C,
  r as f,
  at as q,
  m as B,
  z as D,
  b as r,
  s as l,
  ae as F,
  af as R,
  d as t,
  t as d,
  a2 as E,
  aw as M,
  ax as N,
  an as _,
  c as n,
  f as b,
  F as m,
  B as A,
  a1 as S,
  aM as T,
} from "./index-0evPGM2y.js";
import { B as V } from "./index-Bx5UXoyE.js";
import { A as z } from "./AppIcon-dDZGc5Lv.js";
import { _ as L } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const P = { class: "page-title" },
  U = { class: "discover-list" },
  $ = { class: "entry-icon square-icon" },
  H = ["onClick"],
  j = { class: "entry-icon" },
  G = ["src"],
  J = { key: 1 },
  K = { class: "entry-title" },
  O = { key: 0, class: "state sub-text" },
  Q = { key: 2, class: "state sub-text" },
  W = {
    __name: "DiscoverTab",
    setup(X) {
      const { t: u } = B(),
        w = D(),
        c = f([]),
        p = f(!0),
        k = async (e, s = "dark") => {
          await (
            await q.create({ message: e, duration: 1500, color: s })
          ).present();
        },
        v = async () => {
          p.value = !0;
          try {
            c.value = await C();
          } catch (e) {
            ((c.value = []),
              await k(
                (e == null ? void 0 : e.errMsg) || u("fetchFailed"),
                "danger",
              ));
          } finally {
            p.value = !1;
          }
        },
        y = async (e) => {
          try {
            await v();
          } finally {
            e.target.complete();
          }
        },
        g = () => {
          w.push("/discover/square");
        },
        x = async (e) => {
          if (!(e != null && e.url)) return;
          if (String(e.openMode || "webview") === "external") {
            window.open(e.url, "_blank", "noopener,noreferrer");
            return;
          }
          try {
            if (T.isNativePlatform()) {
              await V.open({ url: e.url });
              return;
            }
          } catch {}
          window.open(e.url, "_blank", "noopener,noreferrer");
        };
      return (
        h(() => void v()),
        (e, s) => (
          r(),
          I(
            a(S),
            { class: "discover-page" },
            {
              default: i(() => [
                l(
                  a(F),
                  { class: "ion-no-border" },
                  {
                    default: i(() => [
                      l(
                        a(R),
                        { class: "discover-toolbar" },
                        {
                          default: i(() => [
                            t("div", P, d(a(u)("tabDiscover")), 1),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  },
                ),
                l(
                  a(E),
                  { class: "discover-content" },
                  {
                    default: i(() => [
                      l(
                        a(M),
                        {
                          slot: "fixed",
                          onIonRefresh: s[0] || (s[0] = (o) => y(o)),
                        },
                        { default: i(() => [l(a(N))]), _: 1 },
                      ),
                      t("div", U, [
                        a(_).square
                          ? (r(),
                            n(
                              "button",
                              {
                                key: 0,
                                type: "button",
                                class: "discover-card square",
                                onClick: g,
                              },
                              [
                                t("div", $, [
                                  l(z, {
                                    name: "explore",
                                    size: 24,
                                    color: "#0A84FF",
                                  }),
                                ]),
                                s[1] ||
                                  (s[1] = t(
                                    "div",
                                    { class: "entry-body" },
                                    [
                                      t(
                                        "div",
                                        { class: "entry-title" },
                                        "广场",
                                      ),
                                      t(
                                        "div",
                                        { class: "entry-sub sub-text" },
                                        "动态、点赞与评论",
                                      ),
                                    ],
                                    -1,
                                  )),
                                s[2] ||
                                  (s[2] = t(
                                    "span",
                                    { class: "app-arrow" },
                                    null,
                                    -1,
                                  )),
                              ],
                            ))
                          : b("", !0),
                        p.value
                          ? (r(), n("div", Q, d(a(u)("loading")), 1))
                          : (r(),
                            n(
                              m,
                              { key: 1 },
                              [
                                (r(!0),
                                n(
                                  m,
                                  null,
                                  A(
                                    c.value,
                                    (o) => (
                                      r(),
                                      n(
                                        "button",
                                        {
                                          key: o.id,
                                          type: "button",
                                          class: "discover-card",
                                          onClick: (Y) => x(o),
                                        },
                                        [
                                          t("div", j, [
                                            o.iconUrl
                                              ? (r(),
                                                n(
                                                  "img",
                                                  {
                                                    key: 0,
                                                    src: o.iconUrl,
                                                    alt: "",
                                                  },
                                                  null,
                                                  8,
                                                  G,
                                                ))
                                              : (r(),
                                                n(
                                                  "span",
                                                  J,
                                                  d(o.title.slice(0, 1)),
                                                  1,
                                                )),
                                          ]),
                                          t("div", K, d(o.title), 1),
                                          s[3] ||
                                            (s[3] = t(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ],
                                        8,
                                        H,
                                      )
                                    ),
                                  ),
                                  128,
                                )),
                                !c.value.length && !a(_).square
                                  ? (r(), n("div", O, " 暂无内容 "))
                                  : b("", !0),
                              ],
                              64,
                            )),
                      ]),
                      s[4] ||
                        (s[4] = t("div", { class: "nav-spacer" }, null, -1)),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              _: 1,
            },
          )
        )
      );
    },
  },
  ae = L(W, [["__scopeId", "data-v-4c63884b"]]);
export { ae as default };
