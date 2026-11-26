import {
  cd as he,
  r as k,
  ce as be,
  W as Ie,
  ak as _e,
  aj as xe,
  q as De,
  E as T,
  $ as i,
  a as s,
  D as Re,
  m as Fe,
  a_ as Se,
  cf as $e,
  l as F,
  c0 as Me,
  bD as Be,
  z as Te,
  b as c,
  s as u,
  ae as E,
  af as A,
  ag as L,
  ah as Le,
  ai as G,
  A as f,
  t as o,
  bS as h,
  cg as Ne,
  f as C,
  a2 as j,
  c as w,
  F as z,
  d as n,
  n as O,
  as as Z,
  bV as Ue,
  B as He,
  a1 as Pe,
  aH as W,
  aI as N,
  ch as qe,
  cb as Ve,
  bI as Ee,
  bJ as ee,
  at as Ae,
  bH as Ge,
} from "./index-0evPGM2y.js";
import { e as je } from "./index-Tj8r5zlQ.js";
import { u as ze } from "./useConversationNav-DxB-oP6W.js";
import { c as Oe } from "./forwardDraft-CXTZYrEq.js";
import { f as We } from "./pinyinLetter-CTNyEfmE.js";
import { _ as Je } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Ke = he("appConfig", () => {
    const b = k({}),
      a = k(!1);
    return {
      config: b,
      loaded: a,
      needInvitationCodeRegister: () => {
        var y;
        const v = (y = b.value) == null ? void 0 : y.needInvitationCodeRegister;
        return v === !0 || v === "true" || v === 1 || v === "1";
      },
      allowSendMsgNotFriend: () => {
        var y;
        const v = (y = b.value) == null ? void 0 : y.allowSendMsgNotFriend;
        return v === !0 || v === "true" || v === 1 || v === "1";
      },
      fetchClientConfig: async () => {
        try {
          ((b.value = (await be()) || {}), (a.value = !0));
        } catch {
          ((b.value = {}), (a.value = !0));
        }
        return b.value;
      },
    };
  }),
  Qe = { key: 0, class: "empty sub-text" },
  Xe = { class: "base" },
  Ye = { class: "app-avatar lg" },
  Ze = ["src"],
  ea = { key: 1 },
  aa = { class: "meta" },
  ta = { class: "nickname" },
  sa = { class: "copy" },
  na = { class: "copy" },
  la = { key: 0, class: "mine-menu single block" },
  oa = { class: "bio-box" },
  ra = { class: "mine-menu single block" },
  ia = { class: "row info-row" },
  ua = { class: "label" },
  ca = { class: "label" },
  da = { class: "right" },
  va = { class: "value" },
  fa = { class: "row info-row" },
  pa = { class: "label" },
  ma = { class: "value" },
  wa = { key: 1, class: "mine-menu single block" },
  ga = { class: "value" },
  ka = { class: "value" },
  ya = { class: "value" },
  Ca = { class: "value" },
  ha = { key: 2, class: "empty sub-text" },
  ba = { key: 3, class: "bottom-bar" },
  Ia = { key: 4, class: "bottom-bar" },
  _a = { class: "mine-menu single block" },
  xa = ["onClick"],
  Da = {
    __name: "UserProfilePage",
    setup(b) {
      const { t: a } = Fe(),
        J = Re(),
        I = Te(),
        U = Ie(),
        v = _e(),
        y = xe(),
        H = Ke(),
        { openSingleChat: ae } = ze(),
        d = String(J.params.userID || ""),
        P = k(!0),
        r = k(null),
        x = k(!1),
        S = k(!1),
        M = k(!1),
        q = k(a("friendRequestDefault")),
        K = k(!1),
        p = k(""),
        D = k({ media: 0, file: 0, link: 0, voice: 0 }),
        $ = k([]),
        g = F(() => d === U.selfInfo.userID),
        R = F(() => v.friendList.some((t) => t.userID === d)),
        Q = F(() => {
          var t, e;
          return (
            ((t = r.value) == null ? void 0 : t.remark) ||
            ((e = r.value) == null ? void 0 : e.nickname) ||
            d ||
            "-"
          );
        }),
        te = F(() => (Q.value || "?").slice(0, 1)),
        se = F(() => {
          var e;
          const t = Number(((e = r.value) == null ? void 0 : e.gender) || 0);
          return t === 1 ? a("male") : t === 2 ? a("female") : "-";
        }),
        ne = F(() => {
          if (!r.value) return "";
          const t = We(r.value.lastSeen, r.value.isOnline);
          return t || (r.value.isOnline ? a("online") : a("offline"));
        }),
        m = async (t, e = "dark") => {
          await (
            await Ae.create({ message: t, duration: 1500, color: e })
          ).present();
        },
        le = async () => {
          const t = y.conversationList.find((e) => e.userID === d);
          if (t != null && t.conversationID)
            return ((p.value = t.conversationID), p.value);
          if (g.value) return "";
          try {
            const e = await Me({ type: 1, memberIds: [d] }),
              l = (e == null ? void 0 : e.chat) || e;
            p.value = String(
              (l == null ? void 0 : l.chat_id) ||
                (l == null ? void 0 : l.id) ||
                "",
            );
          } catch {
            p.value = "";
          }
          return p.value;
        },
        oe = async () => {
          if (p.value)
            try {
              D.value = await Be(p.value);
            } catch {
              D.value = { media: 0, file: 0, link: 0, voice: 0 };
            }
        },
        B = (t) => {
          p.value &&
            I.push(`/chat/${encodeURIComponent(p.value)}/search?type=${t}`);
        },
        re = async () => {
          P.value = !0;
          try {
            let t = await Se(d).catch(() => ({}));
            const e = v.friendList.find((l) => l.userID === d);
            (e && (t = { ...t, ...e }),
              t.userID || (t.userID = d),
              !t.nickname && g.value && (t = { ...U.selfInfo, ...t }),
              (r.value = t.nickname || t.userID ? t : null),
              g.value ||
                (await le(),
                await Promise.all([
                  oe(),
                  $e(d)
                    .then((l) => {
                      $.value = l;
                    })
                    .catch(() => {
                      $.value = [];
                    }),
                ])));
          } finally {
            P.value = !1;
          }
        },
        ie = async () => {
          try {
            (await navigator.clipboard.writeText(d), await m(a("copied")));
          } catch {
            await m(a("copyFailed"), "danger");
          }
        },
        ue = async () => {
          var e;
          const t = (e = r.value) == null ? void 0 : e.username;
          if (t)
            try {
              (await navigator.clipboard.writeText(`@${t}`),
                await m(a("usernameCopied")));
            } catch {
              await m(a("copyFailed"), "danger");
            }
        },
        ce = (t) => {
          ((S.value = !1), I.push(`/group/${encodeURIComponent(t.groupID)}`));
        },
        de = () => {
          p.value && I.push(`/chat/${encodeURIComponent(p.value)}/search`);
        },
        ve = async () => {
          if (!p.value) return;
          const t = y.conversationList.find(
            (l) => l.conversationID === p.value,
          ) || {
            conversationID: p.value,
            conversationType: 1,
            userID: d,
            _hejiaxin: !0,
          };
          await (
            await W.create({
              header: a("clearChatHistory"),
              buttons: [
                {
                  text: "仅为我清空",
                  role: "destructive",
                  handler: () => void X(t, !1),
                },
                {
                  text: "为双方清空",
                  role: "destructive",
                  handler: () => void X(t, !0),
                },
                { text: a("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        X = async (t, e) => {
          await (
            await N.create({
              header: a("confirmClearChatHistory"),
              message: e
                ? "将为双方清空此会话记录，清空后不可恢复"
                : a("clearChatHistoryWarning"),
              buttons: [
                { text: a("cancel"), role: "cancel" },
                {
                  text: a("clear"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await y.clearConversationHistory(t, { forBoth: e }),
                        await m(a("cleared"), "success"));
                    } catch (_) {
                      await m(
                        (_ == null ? void 0 : _.errMsg) || a("clearFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        fe = () => ae(d),
        pe = async () => {
          M.value = !0;
          try {
            (await Ve(d, q.value.trim()),
              (x.value = !1),
              await m(a("friendRequestSent"), "success"));
          } catch (t) {
            await m(
              (t == null ? void 0 : t.errMsg) || a("sendFailed"),
              "danger",
            );
          } finally {
            M.value = !1;
          }
        },
        me = async () => {
          await (
            await N.create({
              header: a("confirmRemoveFriend"),
              buttons: [
                { text: a("cancel"), role: "cancel" },
                {
                  text: a("removeFriend"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await ee(d),
                        await v.getFriendListByReq(),
                        await m(a("friendRemoved"), "success"),
                        await I.replace("/tabs/contacts"));
                    } catch (e) {
                      await m(
                        (e == null ? void 0 : e.errMsg) || a("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        we = () => {
          var t;
          (t = r.value) != null &&
            t.userID &&
            (Oe(
              {
                userID: r.value.userID,
                nickname: r.value.nickname || r.value.userID,
                faceURL: r.value.faceURL || "",
              },
              `[${a("personalCard")}]${r.value.nickname || r.value.userID}`,
            ),
            I.push("/chat/forward"));
        },
        ge = async () => {
          await (
            await W.create({
              buttons: [
                { text: a("recommendToFriend"), handler: () => we() },
                { text: a("setRemark"), handler: () => void Y() },
                ...(p.value
                  ? [
                      { text: "搜索消息", handler: () => de() },
                      {
                        text: a("clearChatHistory"),
                        role: "destructive",
                        handler: () => void ve(),
                      },
                    ]
                  : []),
                { text: "举报", role: "destructive", handler: () => void ke() },
                {
                  text: a("addToBlacklist"),
                  role: "destructive",
                  handler: () => void Ce(),
                },
                {
                  text: a("removeFriendRelation"),
                  role: "destructive",
                  handler: () => void me(),
                },
                { text: a("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        ke = async () => {
          const t = [
            { id: "spam", title: "垃圾信息" },
            { id: "fake", title: "虚假信息/诈骗" },
            { id: "violence", title: "暴力或危险内容" },
            { id: "porn", title: "色情内容" },
            { id: "harassment", title: "骚扰或欺凌" },
            { id: "copyright", title: "侵犯版权" },
            { id: "other", title: "其他" },
          ];
          await (
            await W.create({
              header: "选择举报原因",
              buttons: [
                ...t.map((l) => ({
                  text: l.title,
                  handler: () => void ye(l.id),
                })),
                { text: a("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        ye = async (t) => {
          try {
            (await Ge(d, t, { targetType: "user" }),
              await m("举报已提交，我们会尽快处理", "success"));
          } catch (e) {
            await m(
              (e == null ? void 0 : e.errMsg) || a("operationFailed"),
              "danger",
            );
          }
        },
        Y = async () => {
          var e;
          await (
            await N.create({
              header: a("setRemark"),
              inputs: [
                {
                  name: "remark",
                  type: "text",
                  value: ((e = r.value) == null ? void 0 : e.remark) || "",
                  placeholder: a("remarkName"),
                  maxlength: 20,
                },
              ],
              buttons: [
                { text: a("cancel"), role: "cancel" },
                {
                  text: a("save"),
                  handler: async (l) => {
                    const _ = String(l.remark || "").trim();
                    try {
                      (await qe(d, _),
                        (r.value = { ...r.value, remark: _ }),
                        await v.getFriendListByReq().catch(() => {}),
                        await m(a("saved"), "success"));
                    } catch (V) {
                      return (
                        await m(
                          (V == null ? void 0 : V.errMsg) || a("saveFailed"),
                          "danger",
                        ),
                        !1
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        Ce = async () => {
          await (
            await N.create({
              header: a("confirmAddBlacklist"),
              message: a("blacklistMessage"),
              buttons: [
                { text: a("cancel"), role: "cancel" },
                {
                  text: a("joinBlacklist"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await Ee(d),
                        await ee(d).catch(() => {}),
                        await v.getFriendListByReq(),
                        await m(a("addedToBlacklist"), "success"),
                        await I.replace("/tabs/contacts"));
                    } catch (e) {
                      await m(
                        (e == null ? void 0 : e.errMsg) || a("operationFailed"),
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
        De(async () => {
          (v.friendList.length ||
            (await v.getFriendListByReq().catch(() => {})),
            H.loaded || (await H.fetchClientConfig()),
            (K.value = H.allowSendMsgNotFriend()),
            await re());
        }),
        (t, e) => (
          c(),
          T(s(Pe), null, {
            default: i(() => [
              u(
                s(E),
                { class: "ion-no-border" },
                {
                  default: i(() => [
                    u(s(A), null, {
                      default: i(() => [
                        u(
                          s(L),
                          { slot: "start" },
                          {
                            default: i(() => [
                              u(s(Le), {
                                "default-href": "/tabs/contacts",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        u(s(G), null, {
                          default: i(() => [f(o(s(a)("userProfile")), 1)]),
                          _: 1,
                        }),
                        R.value && !g.value
                          ? (c(),
                            T(
                              s(L),
                              { key: 0, slot: "end" },
                              {
                                default: i(() => [
                                  u(
                                    s(h),
                                    { onClick: ge },
                                    {
                                      default: i(() => [
                                        u(
                                          s(Ne),
                                          { slot: "icon-only", icon: s(je) },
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
                          : C("", !0),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              u(
                s(j),
                { class: "page-bg" },
                {
                  default: i(() => [
                    P.value
                      ? (c(), w("div", Qe, o(s(a)("loading")), 1))
                      : r.value
                        ? (c(),
                          w(
                            z,
                            { key: 1 },
                            [
                              n("div", Xe, [
                                n("div", Ye, [
                                  r.value.faceURL
                                    ? (c(),
                                      w(
                                        "img",
                                        { key: 0, src: r.value.faceURL },
                                        null,
                                        8,
                                        Ze,
                                      ))
                                    : (c(), w("span", ea, o(te.value), 1)),
                                ]),
                                n("div", aa, [
                                  n("div", ta, o(Q.value), 1),
                                  g.value
                                    ? C("", !0)
                                    : (c(),
                                      w(
                                        "div",
                                        {
                                          key: 0,
                                          class: O([
                                            "online-line",
                                            { on: r.value.isOnline },
                                          ]),
                                        },
                                        o(ne.value),
                                        3,
                                      )),
                                  r.value.username
                                    ? (c(),
                                      w(
                                        "div",
                                        { key: 1, class: "uid", onClick: ue },
                                        [
                                          f(
                                            " @" + o(r.value.username) + " ",
                                            1,
                                          ),
                                          n("span", sa, o(s(a)("copy")), 1),
                                        ],
                                      ))
                                    : C("", !0),
                                  n("div", { class: "uid", onClick: ie }, [
                                    f(" ID: " + o(r.value.userID) + " ", 1),
                                    n("span", na, o(s(a)("copy")), 1),
                                  ]),
                                ]),
                              ]),
                              r.value.bio
                                ? (c(),
                                  w("div", la, [
                                    n("div", oa, o(r.value.bio), 1),
                                  ]))
                                : C("", !0),
                              n("div", ra, [
                                n("div", ia, [
                                  n("span", ua, o(s(a)("nickname")), 1),
                                  n(
                                    "span",
                                    {
                                      class: O([
                                        "value",
                                        { "pad-arrow": R.value && !g.value },
                                      ]),
                                    },
                                    o(r.value.nickname || "-"),
                                    3,
                                  ),
                                ]),
                                R.value && !g.value
                                  ? (c(),
                                    w(
                                      "div",
                                      {
                                        key: 0,
                                        class: "row info-row",
                                        onClick: Y,
                                      },
                                      [
                                        n("span", ca, o(s(a)("remark")), 1),
                                        n("div", da, [
                                          n(
                                            "span",
                                            va,
                                            o(r.value.remark || s(a)("notSet")),
                                            1,
                                          ),
                                          e[13] ||
                                            (e[13] = n(
                                              "span",
                                              {
                                                class: "app-arrow",
                                                "aria-hidden": "true",
                                              },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ))
                                  : C("", !0),
                                n("div", fa, [
                                  n("span", pa, o(s(a)("gender")), 1),
                                  n(
                                    "span",
                                    {
                                      class: O([
                                        "value",
                                        { "pad-arrow": R.value && !g.value },
                                      ]),
                                    },
                                    o(se.value),
                                    3,
                                  ),
                                ]),
                                !g.value && $.value.length
                                  ? (c(),
                                    w(
                                      "div",
                                      {
                                        key: 1,
                                        class: "row between",
                                        onClick:
                                          e[0] ||
                                          (e[0] = (l) => (S.value = !0)),
                                      },
                                      [
                                        e[15] ||
                                          (e[15] = n(
                                            "span",
                                            null,
                                            "共同群组",
                                            -1,
                                          )),
                                        n("span", ma, [
                                          f(o($.value.length) + " ", 1),
                                          e[14] ||
                                            (e[14] = n(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ))
                                  : C("", !0),
                              ]),
                              p.value && !g.value
                                ? (c(),
                                  w("div", wa, [
                                    n(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[1] || (e[1] = (l) => B("picture")),
                                      },
                                      [
                                        e[17] ||
                                          (e[17] = n(
                                            "span",
                                            null,
                                            "照片和视频",
                                            -1,
                                          )),
                                        n("span", ga, [
                                          f(o(D.value.media) + " ", 1),
                                          e[16] ||
                                            (e[16] = n(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    n(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[2] || (e[2] = (l) => B("link")),
                                      },
                                      [
                                        e[19] ||
                                          (e[19] = n(
                                            "span",
                                            null,
                                            "共享链接",
                                            -1,
                                          )),
                                        n("span", ka, [
                                          f(o(D.value.link) + " ", 1),
                                          e[18] ||
                                            (e[18] = n(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    n(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[3] || (e[3] = (l) => B("file")),
                                      },
                                      [
                                        n("span", null, o(s(a)("file")), 1),
                                        n("span", ya, [
                                          f(o(D.value.file) + " ", 1),
                                          e[20] ||
                                            (e[20] = n(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                    n(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[4] || (e[4] = (l) => B("voice")),
                                      },
                                      [
                                        e[22] ||
                                          (e[22] = n(
                                            "span",
                                            null,
                                            "语音消息",
                                            -1,
                                          )),
                                        n("span", Ca, [
                                          f(o(D.value.voice) + " ", 1),
                                          e[21] ||
                                            (e[21] = n(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                  ]))
                                : C("", !0),
                            ],
                            64,
                          ))
                        : (c(), w("div", ha, o(s(a)("userNotExist")), 1)),
                    r.value && !g.value
                      ? (c(),
                        w("div", ba, [
                          R.value || K.value
                            ? (c(),
                              w(
                                z,
                                { key: 0 },
                                [
                                  u(
                                    s(h),
                                    { expand: "block", onClick: fe },
                                    {
                                      default: i(() => [
                                        f(o(s(a)("sendMessage")), 1),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  R.value
                                    ? C("", !0)
                                    : (c(),
                                      T(
                                        s(h),
                                        {
                                          key: 0,
                                          expand: "block",
                                          fill: "outline",
                                          class: "mt",
                                          onClick:
                                            e[5] ||
                                            (e[5] = (l) => (x.value = !0)),
                                        },
                                        {
                                          default: i(() => [
                                            f(o(s(a)("addToContacts")), 1),
                                          ]),
                                          _: 1,
                                        },
                                      )),
                                ],
                                64,
                              ))
                            : (c(),
                              T(
                                s(h),
                                {
                                  key: 1,
                                  expand: "block",
                                  fill: "outline",
                                  onClick:
                                    e[6] || (e[6] = (l) => (x.value = !0)),
                                },
                                {
                                  default: i(() => [
                                    f(o(s(a)("addToContacts")), 1),
                                  ]),
                                  _: 1,
                                },
                              )),
                        ]))
                      : g.value
                        ? (c(),
                          w("div", Ia, [
                            u(
                              s(h),
                              {
                                expand: "block",
                                fill: "outline",
                                onClick:
                                  e[7] ||
                                  (e[7] = (l) =>
                                    t.$router.push("/mine/my-info")),
                              },
                              {
                                default: i(() => [
                                  f(o(s(a)("editProfile")), 1),
                                ]),
                                _: 1,
                              },
                            ),
                          ]))
                        : C("", !0),
                  ]),
                  _: 1,
                },
              ),
              u(
                s(Z),
                {
                  "is-open": x.value,
                  onDidDismiss: e[10] || (e[10] = (l) => (x.value = !1)),
                },
                {
                  default: i(() => [
                    u(s(E), null, {
                      default: i(() => [
                        u(s(A), null, {
                          default: i(() => [
                            u(s(G), null, {
                              default: i(() => [
                                f(o(s(a)("friendVerification")), 1),
                              ]),
                              _: 1,
                            }),
                            u(
                              s(L),
                              { slot: "end" },
                              {
                                default: i(() => [
                                  u(
                                    s(h),
                                    {
                                      onClick:
                                        e[8] || (e[8] = (l) => (x.value = !1)),
                                    },
                                    {
                                      default: i(() => [
                                        f(o(s(a)("close")), 1),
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
                    u(
                      s(j),
                      { class: "ion-padding" },
                      {
                        default: i(() => [
                          u(
                            s(Ue),
                            {
                              modelValue: q.value,
                              "onUpdate:modelValue":
                                e[9] || (e[9] = (l) => (q.value = l)),
                              label: s(a)("verificationInfo"),
                              "label-placement": "stacked",
                              placeholder: s(a)("verificationPlaceholder"),
                              "auto-grow": !0,
                              maxlength: 50,
                            },
                            null,
                            8,
                            ["modelValue", "label", "placeholder"],
                          ),
                          u(
                            s(h),
                            {
                              expand: "block",
                              disabled: M.value,
                              class: "mt",
                              onClick: pe,
                            },
                            {
                              default: i(() => [
                                f(
                                  o(M.value ? s(a)("sending") : s(a)("send")),
                                  1,
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["disabled"],
                          ),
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
              u(
                s(Z),
                {
                  "is-open": S.value,
                  onDidDismiss: e[12] || (e[12] = (l) => (S.value = !1)),
                },
                {
                  default: i(() => [
                    u(s(E), null, {
                      default: i(() => [
                        u(s(A), null, {
                          default: i(() => [
                            u(s(G), null, {
                              default: i(() => [
                                ...(e[23] || (e[23] = [f("共同群组", -1)])),
                              ]),
                              _: 1,
                            }),
                            u(
                              s(L),
                              { slot: "end" },
                              {
                                default: i(() => [
                                  u(
                                    s(h),
                                    {
                                      onClick:
                                        e[11] ||
                                        (e[11] = (l) => (S.value = !1)),
                                    },
                                    {
                                      default: i(() => [
                                        f(o(s(a)("close")), 1),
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
                    u(
                      s(j),
                      { class: "page-bg" },
                      {
                        default: i(() => [
                          n("div", _a, [
                            (c(!0),
                            w(
                              z,
                              null,
                              He(
                                $.value,
                                (l) => (
                                  c(),
                                  w(
                                    "div",
                                    {
                                      key: l.groupID,
                                      class: "row between",
                                      onClick: (_) => ce(l),
                                    },
                                    [
                                      n(
                                        "span",
                                        null,
                                        o(l.groupName || l.groupID),
                                        1,
                                      ),
                                      e[24] ||
                                        (e[24] = n(
                                          "span",
                                          { class: "app-arrow" },
                                          null,
                                          -1,
                                        )),
                                    ],
                                    8,
                                    xa,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ]),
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
  Ta = Je(Da, [["__scopeId", "data-v-297859ee"]]);
export { Ta as default };
