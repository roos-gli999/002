import {
  q as h,
  E as w,
  $ as n,
  a as o,
  al as P,
  am as k,
  r as s,
  m as I,
  b as r,
  s as c,
  ae as U,
  af as x,
  d as e,
  t as _,
  c as i,
  f as B,
  a2 as C,
  a1 as S,
  l as E,
  aM as N,
} from "./index-0evPGM2y.js";
import { B as T } from "./index-Bx5UXoyE.js";
import { A } from "./AppIcon-dDZGc5Lv.js";
import { _ as M } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const V = { class: "title-row" },
  z = { class: "page-title" },
  F = { key: 0, class: "state sub-text" },
  $ = { key: 1, class: "state" },
  q = { key: 2, class: "frame-wrap" },
  D = ["src"],
  H = {
    __name: "PortalTab",
    setup(j) {
      const { t: d } = I(),
        u = s(!0),
        p = s(!1),
        m = s("网站"),
        f = s(""),
        b = s(""),
        y = (t) => {
          const a = String(t || "").trim();
          return a ? (/^https?:\/\//i.test(a) ? a : `https://${a}`) : "";
        },
        l = E(() => y(f.value)),
        g = async () => {
          u.value = !0;
          try {
            const t = await P({ force: !0 });
            ((p.value = !!(t.customPortalEnabled && t.customPortalUrl)),
              (m.value =
                String(t.customPortalTitle || "").trim() ||
                d("tabPortal") ||
                "网站"),
              (f.value = t.customPortalUrl || ""),
              (b.value = t.customPortalIconUrl
                ? k(t.customPortalIconUrl)
                : ""));
          } catch {
            p.value = !1;
          } finally {
            u.value = !1;
          }
        },
        v = async () => {
          const t = l.value;
          if (t) {
            try {
              if (N.isNativePlatform()) {
                await T.open({ url: t });
                return;
              }
            } catch {}
            window.open(t, "_blank", "noopener,noreferrer");
          }
        };
      return (
        h(g),
        (t, a) => (
          r(),
          w(
            o(S),
            { class: "portal-page" },
            {
              default: n(() => [
                c(
                  o(U),
                  { class: "ion-no-border" },
                  {
                    default: n(() => [
                      c(
                        o(x),
                        { class: "portal-toolbar" },
                        {
                          default: n(() => [
                            e("div", V, [
                              e("div", z, _(m.value), 1),
                              l.value
                                ? (r(),
                                  i(
                                    "button",
                                    {
                                      key: 0,
                                      type: "button",
                                      class: "open-btn",
                                      title: "在新窗口打开",
                                      onClick: v,
                                    },
                                    [
                                      c(A, {
                                        name: "language",
                                        size: 20,
                                        color: "#0A84FF",
                                      }),
                                    ],
                                  ))
                                : B("", !0),
                            ]),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  },
                ),
                c(
                  o(C),
                  { class: "portal-content", fullscreen: !0 },
                  {
                    default: n(() => [
                      u.value
                        ? (r(), i("div", F, _(o(d)("loading")), 1))
                        : !p.value || !l.value
                          ? (r(),
                            i("div", $, [
                              ...(a[0] ||
                                (a[0] = [
                                  e(
                                    "div",
                                    { class: "empty-title" },
                                    "门户暂不可用",
                                    -1,
                                  ),
                                  e(
                                    "div",
                                    { class: "empty-sub sub-text" },
                                    "管理员未开启自定义门户，或未配置网址",
                                    -1,
                                  ),
                                ])),
                            ]))
                          : (r(),
                            i("div", q, [
                              e(
                                "iframe",
                                {
                                  class: "portal-frame",
                                  src: l.value,
                                  title: "portal",
                                  referrerpolicy:
                                    "strict-origin-when-cross-origin",
                                  allow:
                                    "autoplay; camera; clipboard-read; clipboard-write; fullscreen; geolocation; microphone; payment",
                                },
                                null,
                                8,
                                D,
                              ),
                              e(
                                "button",
                                { type: "button", class: "fab", onClick: v },
                                " 新窗口打开 ",
                              ),
                            ])),
                      a[1] ||
                        (a[1] = e("div", { class: "nav-spacer" }, null, -1)),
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
  O = M(H, [["__scopeId", "data-v-f46e7572"]]);
export { O as default };
