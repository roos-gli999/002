import {
  au as T,
  E as $,
  $ as u,
  a as l,
  al as U,
  r as v,
  at as V,
  m as z,
  z as q,
  b as a,
  s as c,
  ae as E,
  af as j,
  ag as H,
  ah as W,
  ai as G,
  A as F,
  a2 as J,
  aw as K,
  ax as O,
  c as o,
  f,
  t as i,
  F as C,
  B as b,
  d as r,
  x as Q,
  n as S,
  a5 as X,
  di as Y,
  dj as Z,
  a1 as ee,
} from "./index-0evPGM2y.js";
import { f as te, t as se } from "./moment-DI0_R-xz.js";
import { _ as ae } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const oe = { key: 0, class: "banner sub-text" },
  ne = { key: 1, class: "empty sub-text" },
  le = { key: 2, class: "empty sub-text" },
  re = { key: 3, class: "feed" },
  ce = ["onClick"],
  ie = { class: "card-head" },
  de = ["src"],
  ue = { key: 1 },
  fe = { class: "meta" },
  ve = { class: "name" },
  _e = { class: "time sub-text" },
  he = { key: 0, class: "content" },
  ge = { key: 0, class: "media video" },
  ke = ["src"],
  ye = ["src"],
  pe = { key: 2, class: "topics" },
  Ce = ["onClick"],
  be = ["onClick"],
  Ie = { key: 0, class: "empty sub-text" },
  we = { key: 1, class: "empty subtle" },
  xe = {
    __name: "SquarePage",
    setup(Me) {
      const { t: I } = z(),
        L = q(),
        d = v([]),
        g = v(!1),
        h = v(!1),
        _ = v(!0),
        k = v(1),
        w = v(!1),
        y = new Set(),
        x = async (s, t = "dark") => {
          await (
            await V.create({ message: s, duration: 1400, color: t })
          ).present();
        },
        B = (s) => {
          const t = ["#6366F1", "#0A84FF", "#30D158", "#FF9F0A", "#FF375F"];
          let e = 0;
          for (const n of String(s || "")) e = (e + n.charCodeAt(0)) % t.length;
          return t[e];
        },
        A = (s) => {
          const t = Date.now() - Number(s || 0);
          if (t < 6e4) return "刚刚";
          if (t < 36e5) return `${Math.floor(t / 6e4)}分钟前`;
          if (t < 864e5) return `${Math.floor(t / 36e5)}小时前`;
          if (t < 7 * 864e5) return `${Math.floor(t / 864e5)}天前`;
          const e = new Date(s);
          return `${e.getMonth() + 1}月${e.getDate()}日`;
        },
        M = async () => {
          const s = await U().catch(() => ({}));
          w.value = !!(s != null && s.enableMomentPost);
        },
        p = async ({ reset: s = !1 } = {}) => {
          if (s) ((k.value = 1), (_.value = !0), (g.value = !0));
          else {
            if (h.value || !_.value) return;
            h.value = !0;
          }
          try {
            const t = s ? 1 : k.value + 1,
              e = await te({ page: t, pageSize: 20 });
            ((d.value = s ? e.list : [...d.value, ...e.list]),
              (k.value = t),
              (_.value = e.hasMore));
          } catch (t) {
            (s && (d.value = []),
              await x(
                (t == null ? void 0 : t.errMsg) ||
                  (t == null ? void 0 : t.message) ||
                  I("fetchFailed"),
                "danger",
              ));
          } finally {
            ((g.value = !1), (h.value = !1));
          }
        },
        N = async (s) => {
          try {
            await Promise.all([M(), p({ reset: !0 })]);
          } finally {
            s.target.complete();
          }
        },
        P = async (s) => {
          try {
            await p({ reset: !1 });
          } finally {
            s.target.complete();
          }
        },
        m = (s) => {
          s && L.push(`/discover/square/${encodeURIComponent(s)}`);
        },
        D = async (s) => {
          if (!(s != null && s.id) || y.has(s.id)) return;
          y.add(s.id);
          const t = s.isLiked,
            e = s.likeCount;
          ((s.isLiked = !t), (s.likeCount = Math.max(0, e + (t ? -1 : 1))));
          try {
            await se(s.id, t);
          } catch (n) {
            ((s.isLiked = t),
              (s.likeCount = e),
              await x((n == null ? void 0 : n.errMsg) || "操作失败", "danger"));
          } finally {
            y.delete(s.id);
          }
        };
      return (
        T(() => {
          (M(), d.value.length || p({ reset: !0 }));
        }),
        (s, t) => (
          a(),
          $(l(ee), null, {
            default: u(() => [
              c(
                l(E),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    c(l(j), null, {
                      default: u(() => [
                        c(
                          l(H),
                          { slot: "start" },
                          {
                            default: u(() => [
                              c(l(W), {
                                "default-href": "/tabs/discover",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        c(l(G), null, {
                          default: u(() => [
                            ...(t[3] || (t[3] = [F("广场", -1)])),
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
              c(
                l(J),
                { class: "page-bg" },
                {
                  default: u(() => [
                    c(
                      l(K),
                      {
                        slot: "fixed",
                        onIonRefresh: t[0] || (t[0] = (e) => N(e)),
                      },
                      { default: u(() => [c(l(O))]), _: 1 },
                    ),
                    w.value
                      ? f("", !0)
                      : (a(), o("div", oe, " 当前仅支持浏览动态 ")),
                    g.value && !d.value.length
                      ? (a(), o("div", ne, i(l(I)("loading")), 1))
                      : d.value.length
                        ? (a(),
                          o("div", re, [
                            (a(!0),
                            o(
                              C,
                              null,
                              b(
                                d.value,
                                (e) => (
                                  a(),
                                  o(
                                    "article",
                                    {
                                      key: e.id,
                                      class: "card",
                                      onClick: (n) => m(e.id),
                                    },
                                    [
                                      r("header", ie, [
                                        r(
                                          "div",
                                          {
                                            class: "avatar",
                                            style: Q({
                                              background: B(e.userId),
                                            }),
                                          },
                                          [
                                            e.userAvatar
                                              ? (a(),
                                                o(
                                                  "img",
                                                  {
                                                    key: 0,
                                                    src: e.userAvatar,
                                                    alt: "",
                                                  },
                                                  null,
                                                  8,
                                                  de,
                                                ))
                                              : (a(),
                                                o(
                                                  "span",
                                                  ue,
                                                  i(
                                                    (e.userName || "?").slice(
                                                      0,
                                                      1,
                                                    ),
                                                  ),
                                                  1,
                                                )),
                                          ],
                                          4,
                                        ),
                                        r("div", fe, [
                                          r(
                                            "div",
                                            ve,
                                            i(e.userName || "用户"),
                                            1,
                                          ),
                                          r("div", _e, i(A(e.createdAt)), 1),
                                        ]),
                                      ]),
                                      e.content
                                        ? (a(), o("p", he, i(e.content), 1))
                                        : f("", !0),
                                      e.mediaUrls.length
                                        ? (a(),
                                          o(
                                            "div",
                                            {
                                              key: 1,
                                              class: S([
                                                "media-grid",
                                                `cols-${Math.min(3, e.mediaUrls.length)}`,
                                              ]),
                                            },
                                            [
                                              e.contentType === 3
                                                ? (a(),
                                                  o("div", ge, [
                                                    e.videoThumbnail ||
                                                    e.mediaUrls[0]
                                                      ? (a(),
                                                        o(
                                                          "img",
                                                          {
                                                            key: 0,
                                                            src:
                                                              e.videoThumbnail ||
                                                              e.mediaUrls[0],
                                                            alt: "",
                                                          },
                                                          null,
                                                          8,
                                                          ke,
                                                        ))
                                                      : f("", !0),
                                                    t[4] ||
                                                      (t[4] = r(
                                                        "span",
                                                        { class: "play" },
                                                        "▶",
                                                        -1,
                                                      )),
                                                  ]))
                                                : (a(!0),
                                                  o(
                                                    C,
                                                    { key: 1 },
                                                    b(
                                                      e.mediaUrls.slice(0, 9),
                                                      (n, R) => (
                                                        a(),
                                                        o(
                                                          "img",
                                                          {
                                                            key: `${e.id}-${R}`,
                                                            class: "media",
                                                            src: n,
                                                            alt: "",
                                                          },
                                                          null,
                                                          8,
                                                          ye,
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                            ],
                                            2,
                                          ))
                                        : f("", !0),
                                      e.topics.length
                                        ? (a(),
                                          o("div", pe, [
                                            (a(!0),
                                            o(
                                              C,
                                              null,
                                              b(
                                                e.topics,
                                                (n) => (
                                                  a(),
                                                  o(
                                                    "span",
                                                    { key: n, class: "topic" },
                                                    "#" + i(n),
                                                    1,
                                                  )
                                                ),
                                              ),
                                              128,
                                            )),
                                          ]))
                                        : f("", !0),
                                      r(
                                        "footer",
                                        {
                                          class: "card-foot",
                                          onClick:
                                            t[1] ||
                                            (t[1] = X(() => {}, ["stop"])),
                                        },
                                        [
                                          r(
                                            "button",
                                            {
                                              type: "button",
                                              class: "action",
                                              onClick: (n) => D(e),
                                            },
                                            [
                                              r(
                                                "span",
                                                { class: S({ on: e.isLiked }) },
                                                i(e.isLiked ? "♥" : "♡"),
                                                3,
                                              ),
                                              F(" " + i(e.likeCount || ""), 1),
                                            ],
                                            8,
                                            Ce,
                                          ),
                                          r(
                                            "button",
                                            {
                                              type: "button",
                                              class: "action",
                                              onClick: (n) => m(e.id),
                                            },
                                            " 💬 " + i(e.commentCount || ""),
                                            9,
                                            be,
                                          ),
                                        ],
                                      ),
                                    ],
                                    8,
                                    ce,
                                  )
                                ),
                              ),
                              128,
                            )),
                            h.value
                              ? (a(), o("div", Ie, "加载更多…"))
                              : !_.value && d.value.length
                                ? (a(), o("div", we, " 没有更多了 "))
                                : f("", !0),
                            _.value
                              ? (a(),
                                $(
                                  l(Y),
                                  {
                                    key: 2,
                                    onIonInfinite: t[2] || (t[2] = (e) => P(e)),
                                  },
                                  { default: u(() => [c(l(Z))]), _: 1 },
                                ))
                              : f("", !0),
                          ]))
                        : (a(), o("div", le, "暂无动态")),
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
  Se = ae(xe, [["__scopeId", "data-v-a631ec4d"]]);
export { Se as default };
