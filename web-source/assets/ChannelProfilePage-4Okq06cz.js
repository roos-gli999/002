import {
  aj as de,
  au as ve,
  E as L,
  $ as u,
  a as n,
  D as pe,
  bb as me,
  al as we,
  b4 as fe,
  bD as be,
  bd as ge,
  cE as ye,
  r as w,
  l as h,
  z as he,
  b as r,
  s as i,
  ae as O,
  af as U,
  ag as q,
  ah as ke,
  ai as V,
  A as m,
  bS as k,
  cg as Ce,
  f,
  a2 as H,
  c,
  t as d,
  F as J,
  d as s,
  x as xe,
  as as _e,
  B as Ie,
  a1 as Me,
  aH as G,
  m as Re,
  bH as $e,
  dO as Ae,
  cG as De,
  at as Be,
  aI as K,
  bL as Se,
  bK as qe,
} from "./index-0evPGM2y.js";
import { e as Ee } from "./index-Tj8r5zlQ.js";
import { A as W } from "./AppIcon-dDZGc5Lv.js";
import { u as je } from "./useConversationNav-DxB-oP6W.js";
import { _ as Fe } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Ne = { key: 0, class: "empty sub-text" },
  Pe = { class: "hero" },
  Te = ["src"],
  ze = { key: 1 },
  Le = { class: "name-row" },
  Oe = { class: "name" },
  Ue = { key: 0, class: "official-badge" },
  Ve = { class: "sub" },
  He = { key: 0, class: "quick-actions" },
  Je = { key: 1, class: "mine-menu single block" },
  Ge = { class: "bio-box" },
  Ke = { key: 2, class: "mine-menu single block" },
  We = { class: "value" },
  Qe = { class: "value" },
  Xe = { class: "value" },
  Ye = { class: "value" },
  Ze = { key: 3, class: "mine-menu single block" },
  ea = { class: "value" },
  aa = { class: "value" },
  sa = { key: 4, class: "bottom-bar" },
  ta = { key: 5, class: "bottom-bar" },
  na = { key: 2, class: "empty sub-text" },
  la = { key: 0, class: "empty sub-text" },
  oa = { key: 1, class: "mine-menu single block" },
  ia = { class: "join-meta" },
  ra = { class: "name" },
  ua = { class: "sub-text" },
  ca = {
    __name: "ChannelProfilePage",
    setup(da) {
      const { t: p } = Re(),
        Q = pe(),
        b = he(),
        C = de(),
        { openGroupChat: X } = je(),
        o = String(Q.params.channelID || ""),
        A = w(!0),
        x = w(!1),
        l = w(null),
        D = w([]),
        y = w([]),
        _ = w(!1),
        I = w({ media: 0, file: 0, link: 0, voice: 0 }),
        E = w([]),
        M = h(() => {
          var a;
          return Number(((a = l.value) == null ? void 0 : a.myRole) || 0) >= 1;
        }),
        R = h(() => {
          var a;
          return Number(((a = l.value) == null ? void 0 : a.myRole) || 0) >= 2;
        }),
        Y = h(() => {
          var a;
          return Number(((a = l.value) == null ? void 0 : a.myRole) || 0) >= 3;
        }),
        Z = h(() => E.value.includes(o)),
        j = h(
          () => C.conversationList.find((a) => a.conversationID === o) || null,
        ),
        B = h(() => {
          var a;
          return (
            Number(((a = j.value) == null ? void 0 : a.recvMsgOpt) || 0) === 2
          );
        }),
        F = [
          "#E17076",
          "#ECA749",
          "#7BC862",
          "#65AADD",
          "#A695E7",
          "#EE7AAE",
          "#6EC9CB",
          "#FAA774",
        ],
        ee = (a = "") => {
          const e = [...String(a)].reduce((t, g) => t + g.charCodeAt(0), 0);
          return F[e % F.length];
        },
        v = async (a, e = "dark") => {
          await (
            await Be.create({ message: a, duration: 1500, color: e })
          ).present();
        },
        S = async () => {
          A.value = !0;
          try {
            const [a, e] = await Promise.all([
              me(o),
              we().catch(() => ({ officialChannels: [] })),
            ]);
            ((l.value = fe(a)),
              (E.value = e.officialChannels || []),
              M.value &&
                (await Promise.all([
                  be(o)
                    .then((t) => {
                      I.value = t;
                    })
                    .catch(() => {}),
                  ge(o)
                    .then((t) => {
                      D.value = t;
                    })
                    .catch(() => {
                      D.value = [];
                    }),
                ])),
              R.value &&
                l.value.joinApproval &&
                (y.value = await ye(o).catch(() => [])));
          } catch {
            l.value = null;
          } finally {
            A.value = !1;
          }
        },
        $ = (a) => {
          b.push(`/chat/${encodeURIComponent(o)}/search?type=${a}`);
        },
        ae = () => {
          b.push(`/chat/${encodeURIComponent(o)}/search`);
        },
        se = () => {
          b.push(`/group/${encodeURIComponent(o)}/members`);
        },
        N = () => {
          b.push(`/channel/${encodeURIComponent(o)}/manage`);
        },
        P = () => {
          b.push(`/channel/${encodeURIComponent(o)}/edit`);
        },
        T = () => X(o),
        te = async () => {
          const a = !B.value,
            e = j.value || {
              conversationID: o,
              conversationType: 3,
              isChannel: !0,
              recvMsgOpt: 0,
              _hejiaxin: !0,
            };
          try {
            (await C.setRecvMessageOpt(e, a),
              await v(a ? "已静音" : "已取消静音", "success"));
          } catch (t) {
            await v(
              (t == null ? void 0 : t.errMsg) || p("operationFailed"),
              "danger",
            );
          }
        },
        ne = async () => {
          var e;
          const a = (e = l.value) == null ? void 0 : e.username;
          if (a)
            try {
              (await navigator.clipboard.writeText(`@${a}`),
                await v(p("copied"), "success"));
            } catch {
              await v(p("copyFailed"), "danger");
            }
        },
        le = async () => {
          var e, t;
          const a =
            ((e = l.value) == null ? void 0 : e.inviteLink) ||
            ((t = l.value) != null && t.username
              ? `t.me/${l.value.username}`
              : o);
          try {
            (await navigator.clipboard.writeText(a),
              await v("已复制", "success"));
          } catch {
            await v(p("copyFailed"), "danger");
          }
        },
        oe = async () => {
          if (!x.value) {
            x.value = !0;
            try {
              const a = await Ae(o);
              if (a.requiresApproval) {
                await v(a.message || "已提交订阅申请，等待管理员审核");
                return;
              }
              (await C.getConversationListByReq().catch(() => {}),
                await S(),
                await v("已订阅频道", "success"),
                T());
            } catch (a) {
              await v((a == null ? void 0 : a.errMsg) || "订阅失败", "danger");
            } finally {
              x.value = !1;
            }
          }
        },
        ie = async () => {
          await (
            await K.create({
              header: "取消订阅？",
              message: "取消后将不再接收此频道消息",
              buttons: [
                { text: p("cancel"), role: "cancel" },
                {
                  text: "取消订阅",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await Se(o),
                        await C.getConversationListByReq().catch(() => {}),
                        await v("已取消订阅", "success"),
                        await b.replace("/tabs/conversation"));
                    } catch (e) {
                      await v(
                        (e == null ? void 0 : e.errMsg) || p("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        re = async () => {
          await (
            await K.create({
              header: "解散频道？",
              message: "解散后频道内容将无法恢复",
              buttons: [
                { text: p("cancel"), role: "cancel" },
                {
                  text: "解散",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await qe(o),
                        await C.getConversationListByReq().catch(() => {}),
                        await v("频道已解散", "success"),
                        await b.replace("/tabs/conversation"));
                    } catch (e) {
                      await v(
                        (e == null ? void 0 : e.errMsg) || p("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        ue = async () => {
          var t;
          const a = [];
          (R.value &&
            (a.push({ text: "编辑资料", handler: () => P() }),
            a.push({ text: "频道管理", handler: () => N() })),
            R.value &&
              (t = l.value) != null &&
              t.joinApproval &&
              a.push({
                text: "订阅请求",
                handler: () => {
                  _.value = !0;
                },
              }),
            Y.value
              ? a.push({
                  text: "解散频道",
                  role: "destructive",
                  handler: () => void re(),
                })
              : a.push({
                  text: "取消订阅",
                  role: "destructive",
                  handler: () => void ie(),
                }),
            a.push({ text: p("cancel"), role: "cancel" }),
            await (await G.create({ buttons: a })).present());
        },
        ce = async () => {
          const a = [
            { id: "spam", title: "垃圾信息" },
            { id: "fake", title: "虚假信息/诈骗" },
            { id: "violence", title: "暴力或危险内容" },
            { id: "porn", title: "色情内容" },
            { id: "other", title: "其他" },
          ];
          await (
            await G.create({
              header: "选择举报原因",
              buttons: [
                ...a.map((t) => ({
                  text: t.title,
                  handler: async () => {
                    try {
                      (await $e(o, t.id, { targetType: "group" }),
                        await v("举报已提交", "success"));
                    } catch (g) {
                      await v(
                        (g == null ? void 0 : g.errMsg) || p("operationFailed"),
                        "danger",
                      );
                    }
                  },
                })),
                { text: p("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        z = async (a, e) => {
          try {
            (await De(o, a.id || a.requestID, e),
              (y.value = y.value.filter((t) => t.id !== a.id)),
              await v(e ? "已同意" : "已拒绝", "success"),
              await S());
          } catch (t) {
            await v(
              (t == null ? void 0 : t.errMsg) || p("operationFailed"),
              "danger",
            );
          }
        };
      return (
        ve(() => {
          S();
        }),
        (a, e) => (
          r(),
          L(n(Me), null, {
            default: u(() => [
              i(
                n(O),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    i(n(U), null, {
                      default: u(() => [
                        i(
                          n(q),
                          { slot: "start" },
                          {
                            default: u(() => [
                              i(n(ke), {
                                "default-href": "/tabs/conversation",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        i(n(V), null, {
                          default: u(() => [
                            ...(e[7] || (e[7] = [m("频道资料", -1)])),
                          ]),
                          _: 1,
                        }),
                        M.value
                          ? (r(),
                            L(
                              n(q),
                              { key: 0, slot: "end" },
                              {
                                default: u(() => [
                                  i(
                                    n(k),
                                    { onClick: ue },
                                    {
                                      default: u(() => [
                                        i(
                                          n(Ce),
                                          { slot: "icon-only", icon: n(Ee) },
                                          null,
                                          8,
                                          ["icon"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ))
                          : f("", !0),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              i(
                n(H),
                { class: "page-bg" },
                {
                  default: u(() => [
                    A.value
                      ? (r(), c("div", Ne, d(n(p)("loading")), 1))
                      : l.value
                        ? (r(),
                          c(
                            J,
                            { key: 1 },
                            [
                              s("div", Pe, [
                                s(
                                  "div",
                                  {
                                    class: "app-avatar xl",
                                    style: xe({ background: ee(n(o)) }),
                                  },
                                  [
                                    l.value.avatar
                                      ? (r(),
                                        c(
                                          "img",
                                          {
                                            key: 0,
                                            src: l.value.avatar,
                                            alt: "",
                                          },
                                          null,
                                          8,
                                          Te,
                                        ))
                                      : (r(),
                                        c(
                                          "span",
                                          ze,
                                          d((l.value.name || "?").slice(0, 1)),
                                          1,
                                        )),
                                  ],
                                  4,
                                ),
                                s("div", Le, [
                                  s("div", Oe, d(l.value.name || n(o)), 1),
                                  Z.value
                                    ? (r(), c("span", Ue, "✓"))
                                    : f("", !0),
                                ]),
                                s(
                                  "div",
                                  Ve,
                                  d(l.value.memberCount || 0) + " 位订阅者",
                                  1,
                                ),
                                l.value.username
                                  ? (r(),
                                    c(
                                      "div",
                                      {
                                        key: 0,
                                        class: "username",
                                        onClick: ne,
                                      },
                                      " @" + d(l.value.username),
                                      1,
                                    ))
                                  : f("", !0),
                              ]),
                              M.value
                                ? (r(),
                                  c("div", He, [
                                    s(
                                      "button",
                                      {
                                        type: "button",
                                        class: "quick-btn",
                                        onClick: te,
                                      },
                                      [
                                        i(
                                          W,
                                          {
                                            name: B.value
                                              ? "notifications"
                                              : "volumeOff",
                                            size: 22,
                                            color: "#111",
                                          },
                                          null,
                                          8,
                                          ["name"],
                                        ),
                                        s(
                                          "span",
                                          null,
                                          d(B.value ? "取消静音" : "静音"),
                                          1,
                                        ),
                                      ],
                                    ),
                                    s(
                                      "button",
                                      {
                                        type: "button",
                                        class: "quick-btn",
                                        onClick: ae,
                                      },
                                      [
                                        i(W, {
                                          name: "search",
                                          size: 22,
                                          color: "#111",
                                        }),
                                        e[8] ||
                                          (e[8] = s("span", null, "搜索", -1)),
                                      ],
                                    ),
                                  ]))
                                : f("", !0),
                              l.value.description
                                ? (r(),
                                  c("div", Je, [
                                    s("div", Ge, d(l.value.description), 1),
                                  ]))
                                : f("", !0),
                              M.value
                                ? (r(),
                                  c("div", Ke, [
                                    s(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[0] || (e[0] = (t) => $("picture")),
                                      },
                                      [
                                        e[10] ||
                                          (e[10] = s(
                                            "span",
                                            null,
                                            "照片和视频",
                                            -1,
                                          )),
                                        s("span", We, [
                                          m(d(I.value.media) + " ", 1),
                                          e[9] ||
                                            (e[9] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    s(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[1] || (e[1] = (t) => $("file")),
                                      },
                                      [
                                        s("span", null, d(n(p)("file")), 1),
                                        s("span", Qe, [
                                          m(d(I.value.file) + " ", 1),
                                          e[11] ||
                                            (e[11] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    s(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[2] || (e[2] = (t) => $("link")),
                                      },
                                      [
                                        e[13] ||
                                          (e[13] = s(
                                            "span",
                                            null,
                                            "共享链接",
                                            -1,
                                          )),
                                        s("span", Xe, [
                                          m(d(I.value.link) + " ", 1),
                                          e[12] ||
                                            (e[12] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    s(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[3] || (e[3] = (t) => $("voice")),
                                      },
                                      [
                                        e[15] ||
                                          (e[15] = s(
                                            "span",
                                            null,
                                            "语音消息",
                                            -1,
                                          )),
                                        s("span", Ye, [
                                          m(d(I.value.voice) + " ", 1),
                                          e[14] ||
                                            (e[14] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                  ]))
                                : f("", !0),
                              R.value
                                ? (r(),
                                  c("div", Ze, [
                                    s(
                                      "div",
                                      { class: "row between", onClick: P },
                                      [
                                        ...(e[16] ||
                                          (e[16] = [
                                            s("span", null, "编辑资料", -1),
                                            s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            ),
                                          ])),
                                      ],
                                    ),
                                    s(
                                      "div",
                                      { class: "row between", onClick: N },
                                      [
                                        ...(e[17] ||
                                          (e[17] = [
                                            s("span", null, "频道管理", -1),
                                            s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            ),
                                          ])),
                                      ],
                                    ),
                                    s(
                                      "div",
                                      { class: "row between", onClick: se },
                                      [
                                        e[19] ||
                                          (e[19] = s(
                                            "span",
                                            null,
                                            "订阅者",
                                            -1,
                                          )),
                                        s("span", ea, [
                                          m(
                                            d(
                                              l.value.memberCount ||
                                                D.value.length,
                                            ) + " ",
                                            1,
                                          ),
                                          e[18] ||
                                            (e[18] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    l.value.joinApproval
                                      ? (r(),
                                        c(
                                          "div",
                                          {
                                            key: 0,
                                            class: "row between",
                                            onClick:
                                              e[4] ||
                                              (e[4] = (t) => (_.value = !0)),
                                          },
                                          [
                                            e[21] ||
                                              (e[21] = s(
                                                "span",
                                                null,
                                                "订阅请求",
                                                -1,
                                              )),
                                            s("span", aa, [
                                              m(
                                                d(y.value.length || "") + " ",
                                                1,
                                              ),
                                              e[20] ||
                                                (e[20] = s(
                                                  "span",
                                                  { class: "app-arrow" },
                                                  null,
                                                  -1,
                                                )),
                                            ]),
                                          ],
                                        ))
                                      : f("", !0),
                                  ]))
                                : f("", !0),
                              s("div", { class: "mine-menu single block" }, [
                                s(
                                  "div",
                                  { class: "row between", onClick: le },
                                  [
                                    ...(e[22] ||
                                      (e[22] = [
                                        s("span", null, "复制邀请链接", -1),
                                        s(
                                          "span",
                                          { class: "app-arrow" },
                                          null,
                                          -1,
                                        ),
                                      ])),
                                  ],
                                ),
                                s(
                                  "div",
                                  { class: "row danger", onClick: ce },
                                  "举报",
                                ),
                              ]),
                              M.value
                                ? (r(),
                                  c("div", ta, [
                                    i(
                                      n(k),
                                      { expand: "block", onClick: T },
                                      {
                                        default: u(() => [
                                          ...(e[23] ||
                                            (e[23] = [m("进入频道", -1)])),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                  ]))
                                : (r(),
                                  c("div", sa, [
                                    i(
                                      n(k),
                                      {
                                        expand: "block",
                                        disabled: x.value,
                                        onClick: oe,
                                      },
                                      {
                                        default: u(() => [
                                          m(
                                            d(x.value ? "订阅中…" : "订阅频道"),
                                            1,
                                          ),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["disabled"],
                                    ),
                                  ])),
                              e[24] ||
                                (e[24] = s(
                                  "div",
                                  { class: "bottom-spacer" },
                                  null,
                                  -1,
                                )),
                            ],
                            64,
                          ))
                        : (r(), c("div", na, "频道不存在或无法访问")),
                  ]),
                  _: 1,
                },
              ),
              i(
                n(_e),
                {
                  "is-open": _.value,
                  onDidDismiss: e[6] || (e[6] = (t) => (_.value = !1)),
                },
                {
                  default: u(() => [
                    i(n(O), null, {
                      default: u(() => [
                        i(n(U), null, {
                          default: u(() => [
                            i(n(V), null, {
                              default: u(() => [
                                ...(e[25] || (e[25] = [m("订阅请求", -1)])),
                              ]),
                              _: 1,
                            }),
                            i(
                              n(q),
                              { slot: "end" },
                              {
                                default: u(() => [
                                  i(
                                    n(k),
                                    {
                                      onClick:
                                        e[5] || (e[5] = (t) => (_.value = !1)),
                                    },
                                    {
                                      default: u(() => [
                                        m(d(n(p)("close")), 1),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    i(
                      n(H),
                      { class: "page-bg" },
                      {
                        default: u(() => [
                          y.value.length
                            ? (r(),
                              c("div", oa, [
                                (r(!0),
                                c(
                                  J,
                                  null,
                                  Ie(
                                    y.value,
                                    (t) => (
                                      r(),
                                      c(
                                        "div",
                                        { key: t.id, class: "join-row" },
                                        [
                                          s("div", ia, [
                                            s(
                                              "div",
                                              ra,
                                              d(t.nickname || t.userID),
                                              1,
                                            ),
                                            s(
                                              "div",
                                              ua,
                                              d(t.reqMsg || "申请订阅"),
                                              1,
                                            ),
                                          ]),
                                          i(
                                            n(k),
                                            {
                                              size: "small",
                                              fill: "outline",
                                              onClick: (g) => z(t, !1),
                                            },
                                            {
                                              default: u(() => [
                                                ...(e[26] ||
                                                  (e[26] = [m(" 拒绝 ", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["onClick"],
                                          ),
                                          i(
                                            n(k),
                                            {
                                              size: "small",
                                              onClick: (g) => z(t, !0),
                                            },
                                            {
                                              default: u(() => [
                                                ...(e[27] ||
                                                  (e[27] = [m("同意", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["onClick"],
                                          ),
                                        ],
                                      )
                                    ),
                                  ),
                                  128,
                                )),
                              ]))
                            : (r(), c("div", la, "暂无请求")),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["is-open"],
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  ba = Fe(ca, [["__scopeId", "data-v-4dce6ae4"]]);
export { ba as default };
