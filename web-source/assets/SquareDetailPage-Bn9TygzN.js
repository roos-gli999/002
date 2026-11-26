import {
  au as T,
  E as q,
  $ as d,
  a as c,
  D as E,
  r as v,
  at as K,
  m as P,
  z as R,
  b as o,
  s as m,
  ae as H,
  af as O,
  ag as W,
  ah as j,
  ai as G,
  A as D,
  a2 as J,
  c as n,
  t as i,
  F as p,
  d as l,
  x as L,
  f as C,
  n as N,
  B as w,
  e as Q,
  be as X,
  a5 as Y,
  a3 as Z,
  a1 as ee,
} from "./index-0evPGM2y.js";
import {
  a as te,
  b as ae,
  t as se,
  c as oe,
  m as S,
} from "./moment-DI0_R-xz.js";
import { _ as ne } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const le = { key: 0, class: "empty sub-text" },
  ie = { key: 1, class: "empty sub-text" },
  re = { class: "card" },
  ce = { class: "card-head" },
  ue = ["src"],
  de = { key: 1 },
  ve = { class: "meta" },
  me = { class: "time sub-text" },
  _e = { key: 0, class: "content" },
  fe = ["src", "onClick"],
  he = { key: 2, class: "topics" },
  pe = { class: "card-foot" },
  ge = { class: "action muted" },
  ke = { key: 0, class: "empty sub-text" },
  ye = { key: 1, class: "empty sub-text" },
  be = { key: 2, class: "comments" },
  Ce = ["src"],
  we = { key: 1 },
  xe = { class: "c-body" },
  Ie = { class: "c-name" },
  Me = { class: "c-text" },
  Fe = { class: "c-time sub-text" },
  Ae = { class: "composer" },
  De = ["onKeydown"],
  Le = ["disabled"],
  Ne = {
    __name: "SquareDetailPage",
    setup(Se) {
      const { t: x } = P(),
        $ = E(),
        B = R(),
        _ = String($.params.momentId || ""),
        t = v(null),
        r = v([]),
        g = v(!0),
        k = v(!1),
        f = v(""),
        h = v(!1);
      let y = !1;
      const b = async (s, e = "dark") => {
          await (
            await K.create({ message: s, duration: 1400, color: e })
          ).present();
        },
        I = (s) => {
          const e = ["#6366F1", "#0A84FF", "#30D158", "#FF9F0A", "#FF375F"];
          let a = 0;
          for (const u of String(s || "")) a = (a + u.charCodeAt(0)) % e.length;
          return e[a];
        },
        M = (s) => {
          const e = Date.now() - Number(s || 0);
          if (e < 6e4) return "刚刚";
          if (e < 36e5) return `${Math.floor(e / 6e4)}分钟前`;
          if (e < 864e5) return `${Math.floor(e / 36e5)}小时前`;
          if (e < 7 * 864e5) return `${Math.floor(e / 864e5)}天前`;
          const a = new Date(s);
          return `${a.getMonth() + 1}月${a.getDate()}日`;
        },
        U = async () => {
          if (_) {
            g.value = !0;
            try {
              t.value = await te(_);
            } catch (s) {
              ((t.value = null),
                await b(
                  (s == null ? void 0 : s.errMsg) || x("fetchFailed"),
                  "danger",
                ));
            } finally {
              g.value = !1;
            }
            k.value = !0;
            try {
              const s = await ae(_, { page: 1, pageSize: 50 });
              r.value = s.list;
            } catch {
              r.value = [];
            } finally {
              k.value = !1;
            }
          }
        },
        F = () => {
          var s;
          (s = t.value) != null &&
            s.userId &&
            B.push(`/user/${encodeURIComponent(t.value.userId)}`);
        },
        V = (s) => {
          s && window.open(s, "_blank", "noopener");
        },
        z = async () => {
          if (!t.value || y) return;
          y = !0;
          const s = t.value.isLiked,
            e = t.value.likeCount;
          t.value = {
            ...t.value,
            isLiked: !s,
            likeCount: Math.max(0, e + (s ? -1 : 1)),
          };
          try {
            await se(_, s);
          } catch (a) {
            ((t.value = { ...t.value, isLiked: s, likeCount: e }),
              await b((a == null ? void 0 : a.errMsg) || "操作失败", "danger"));
          } finally {
            y = !1;
          }
        },
        A = async () => {
          const s = f.value.trim();
          if (!(!s || h.value)) {
            h.value = !0;
            try {
              const e = await oe(_, s),
                a = (e == null ? void 0 : e.data) ?? e ?? {},
                u = S(a);
              (u.id
                ? (r.value = [...r.value, u])
                : (r.value = [
                    ...r.value,
                    S({ content: s, created_at: new Date().toISOString() }),
                  ]),
                t.value &&
                  (t.value = {
                    ...t.value,
                    commentCount: Number(t.value.commentCount || 0) + 1,
                  }),
                (f.value = ""));
            } catch (e) {
              await b(
                (e == null ? void 0 : e.errMsg) ||
                  (e == null ? void 0 : e.message) ||
                  "评论失败",
                "danger",
              );
            } finally {
              h.value = !1;
            }
          }
        };
      return (
        T(() => {
          U();
        }),
        (s, e) => (
          o(),
          q(c(ee), null, {
            default: d(() => [
              m(
                c(H),
                { class: "ion-no-border" },
                {
                  default: d(() => [
                    m(c(O), null, {
                      default: d(() => [
                        m(
                          c(W),
                          { slot: "start" },
                          {
                            default: d(() => [
                              m(c(j), {
                                "default-href": "/discover/square",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        m(c(G), null, {
                          default: d(() => [
                            ...(e[1] || (e[1] = [D("动态详情", -1)])),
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
              m(
                c(J),
                { class: "page-bg" },
                {
                  default: d(() => [
                    g.value
                      ? (o(), n("div", le, i(c(x)("loading")), 1))
                      : t.value
                        ? (o(),
                          n(
                            p,
                            { key: 2 },
                            [
                              l("article", re, [
                                l("header", ce, [
                                  l(
                                    "div",
                                    {
                                      class: "avatar",
                                      style: L({
                                        background: I(t.value.userId),
                                      }),
                                      onClick: F,
                                    },
                                    [
                                      t.value.userAvatar
                                        ? (o(),
                                          n(
                                            "img",
                                            {
                                              key: 0,
                                              src: t.value.userAvatar,
                                              alt: "",
                                            },
                                            null,
                                            8,
                                            ue,
                                          ))
                                        : (o(),
                                          n(
                                            "span",
                                            de,
                                            i(
                                              (t.value.userName || "?").slice(
                                                0,
                                                1,
                                              ),
                                            ),
                                            1,
                                          )),
                                    ],
                                    4,
                                  ),
                                  l("div", ve, [
                                    l(
                                      "div",
                                      { class: "name", onClick: F },
                                      i(t.value.userName || "用户"),
                                      1,
                                    ),
                                    l("div", me, i(M(t.value.createdAt)), 1),
                                  ]),
                                ]),
                                t.value.content
                                  ? (o(), n("p", _e, i(t.value.content), 1))
                                  : C("", !0),
                                t.value.mediaUrls.length
                                  ? (o(),
                                    n(
                                      "div",
                                      {
                                        key: 1,
                                        class: N([
                                          "media-grid",
                                          `cols-${Math.min(3, t.value.mediaUrls.length)}`,
                                        ]),
                                      },
                                      [
                                        (o(!0),
                                        n(
                                          p,
                                          null,
                                          w(
                                            t.value.mediaUrls.slice(0, 9),
                                            (a, u) => (
                                              o(),
                                              n(
                                                "img",
                                                {
                                                  key: u,
                                                  class: "media",
                                                  src: a,
                                                  alt: "",
                                                  onClick: ($e) => V(a),
                                                },
                                                null,
                                                8,
                                                fe,
                                              )
                                            ),
                                          ),
                                          128,
                                        )),
                                      ],
                                      2,
                                    ))
                                  : C("", !0),
                                t.value.topics.length
                                  ? (o(),
                                    n("div", he, [
                                      (o(!0),
                                      n(
                                        p,
                                        null,
                                        w(
                                          t.value.topics,
                                          (a) => (
                                            o(),
                                            n(
                                              "span",
                                              { key: a, class: "topic" },
                                              "#" + i(a),
                                              1,
                                            )
                                          ),
                                        ),
                                        128,
                                      )),
                                    ]))
                                  : C("", !0),
                                l("footer", pe, [
                                  l(
                                    "button",
                                    {
                                      type: "button",
                                      class: "action",
                                      onClick: z,
                                    },
                                    [
                                      l(
                                        "span",
                                        { class: N({ on: t.value.isLiked }) },
                                        i(t.value.isLiked ? "♥" : "♡"),
                                        3,
                                      ),
                                      D(" " + i(t.value.likeCount || 0), 1),
                                    ],
                                  ),
                                  l(
                                    "span",
                                    ge,
                                    "💬 " + i(t.value.commentCount || 0),
                                    1,
                                  ),
                                ]),
                              ]),
                              e[2] ||
                                (e[2] = l(
                                  "div",
                                  { class: "section-title" },
                                  "评论",
                                  -1,
                                )),
                              k.value
                                ? (o(), n("div", ke, "加载评论…"))
                                : r.value.length
                                  ? (o(),
                                    n("div", be, [
                                      (o(!0),
                                      n(
                                        p,
                                        null,
                                        w(
                                          r.value,
                                          (a) => (
                                            o(),
                                            n(
                                              "div",
                                              { key: a.id, class: "comment" },
                                              [
                                                l(
                                                  "div",
                                                  {
                                                    class: "avatar sm",
                                                    style: L({
                                                      background: I(a.userId),
                                                    }),
                                                  },
                                                  [
                                                    a.userAvatar
                                                      ? (o(),
                                                        n(
                                                          "img",
                                                          {
                                                            key: 0,
                                                            src: a.userAvatar,
                                                            alt: "",
                                                          },
                                                          null,
                                                          8,
                                                          Ce,
                                                        ))
                                                      : (o(),
                                                        n(
                                                          "span",
                                                          we,
                                                          i(
                                                            (
                                                              a.userName || "?"
                                                            ).slice(0, 1),
                                                          ),
                                                          1,
                                                        )),
                                                  ],
                                                  4,
                                                ),
                                                l("div", xe, [
                                                  l(
                                                    "div",
                                                    Ie,
                                                    i(a.userName || "用户"),
                                                    1,
                                                  ),
                                                  l("div", Me, i(a.content), 1),
                                                  l(
                                                    "div",
                                                    Fe,
                                                    i(M(a.createdAt)),
                                                    1,
                                                  ),
                                                ]),
                                              ],
                                            )
                                          ),
                                        ),
                                        128,
                                      )),
                                    ]))
                                  : (o(), n("div", ye, "暂无评论")),
                              l("div", Ae, [
                                Q(
                                  l(
                                    "input",
                                    {
                                      "onUpdate:modelValue":
                                        e[0] || (e[0] = (a) => (f.value = a)),
                                      class: "input",
                                      type: "text",
                                      maxlength: "500",
                                      placeholder: "写评论…",
                                      onKeydown: X(Y(A, ["prevent"]), [
                                        "enter",
                                      ]),
                                    },
                                    null,
                                    40,
                                    De,
                                  ),
                                  [[Z, f.value]],
                                ),
                                l(
                                  "button",
                                  {
                                    type: "button",
                                    class: "send",
                                    disabled: !f.value.trim() || h.value,
                                    onClick: A,
                                  },
                                  " 发送 ",
                                  8,
                                  Le,
                                ),
                              ]),
                            ],
                            64,
                          ))
                        : (o(), n("div", ie, "动态不存在")),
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
  ze = ne(Ne, [["__scopeId", "data-v-b7d29b4d"]]);
export { ze as default };
