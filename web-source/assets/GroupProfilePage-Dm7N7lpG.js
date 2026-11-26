import {
  W as Ue,
  ak as qe,
  aj as Ae,
  r as m,
  q as Se,
  E as N,
  $ as d,
  a as o,
  D as Te,
  m as Be,
  bb as Fe,
  b4 as Ne,
  bd as je,
  cE as Oe,
  bD as Ve,
  l as k,
  z as Je,
  b as r,
  s as u,
  ae as j,
  af as O,
  ag as G,
  ah as ze,
  ai as V,
  A as _,
  t as l,
  bS as h,
  cg as Ee,
  f as p,
  a2 as J,
  c,
  F as z,
  d as s,
  B as ie,
  as as re,
  bV as Pe,
  a1 as He,
  aH as Qe,
  aa as Ke,
  cF as We,
  am as ue,
  aI as ce,
  bK as Xe,
  bL as Ye,
  cG as Ze,
  at as es,
  cH as ss,
  bC as U,
} from "./index-0evPGM2y.js";
import { e as as } from "./index-Tj8r5zlQ.js";
import { A as E } from "./AppIcon-dDZGc5Lv.js";
import { A as ts } from "./AvatarCropModal-CTZav2Op.js";
import { u as os } from "./useConversationNav-DxB-oP6W.js";
import { _ as ns } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ls = { key: 0, class: "empty sub-text" },
  is = { class: "base" },
  rs = ["disabled"],
  us = { class: "app-avatar lg" },
  cs = ["src"],
  ds = { key: 1 },
  vs = { key: 0, class: "avatar-edit" },
  ps = { class: "meta" },
  ms = { class: "nickname" },
  fs = { class: "sub create-time" },
  gs = { key: 0, class: "quick-actions" },
  bs = { class: "members-card" },
  ws = { class: "sub-text" },
  ks = { class: "members-grid" },
  _s = ["onClick"],
  ys = { class: "app-avatar sm" },
  Cs = ["src"],
  hs = { key: 1 },
  Is = { class: "m-name" },
  Ds = { class: "m-name" },
  Ms = { class: "m-name" },
  xs = { class: "mine-menu single block profile-menu" },
  $s = { class: "trailing" },
  Rs = { key: 0, class: "value" },
  Ls = { class: "label" },
  Gs = { class: "trailing" },
  Us = { class: "value" },
  qs = { class: "copy" },
  As = { key: 2, class: "row" },
  Ss = { class: "label" },
  Ts = { class: "trailing" },
  Bs = { class: "value" },
  Fs = { class: "label" },
  Ns = { class: "label" },
  js = { class: "label" },
  Os = { key: 1, class: "mine-menu single block" },
  Vs = { class: "trailing" },
  Js = { class: "value" },
  zs = { class: "trailing" },
  Es = { class: "value" },
  Ps = { class: "trailing" },
  Hs = { class: "value" },
  Qs = { class: "trailing" },
  Ks = { class: "value" },
  Ws = { key: 2, class: "mine-menu single block" },
  Xs = { key: 2, class: "empty sub-text" },
  Ys = { key: 3, class: "bottom-bar" },
  Zs = { key: 4, class: "bottom-spacer" },
  ea = { key: 0, class: "empty sub-text" },
  sa = { key: 1, class: "mine-menu single block" },
  aa = { class: "join-meta" },
  ta = { class: "name" },
  oa = { class: "sub-text" },
  na = {
    __name: "GroupProfilePage",
    setup(la) {
      const { t: n } = Be(),
        de = Te(),
        b = Je(),
        P = Ue(),
        M = qe(),
        I = Ae(),
        { openGroupChat: ve } = os(),
        i = String(de.params.groupID || ""),
        q = m(!0),
        f = m(null),
        y = m([]),
        v = m(!1),
        R = m(null),
        A = m(!1),
        H = m(!1),
        Q = m(n("joinGroupDefaultMsg")),
        x = m(!1),
        w = m([]),
        K = m(!1),
        D = m({ media: 0, file: 0, link: 0, voice: 0 }),
        W = m(null),
        S = m(!1),
        T = m(null),
        pe = () => {
          var a;
          return (a = W.value) == null ? void 0 : a.click();
        },
        me = () => {
          ((S.value = !1), (T.value = null));
        },
        fe = (a) => {
          var t;
          const e = (t = a.target.files) == null ? void 0 : t[0];
          ((a.target.value = ""), e && ((T.value = e), (S.value = !0)));
        },
        ge = async ({ file: a }) => {
          if (a)
            try {
              const e = await Ke(a, "avatar"),
                t =
                  (e == null ? void 0 : e.url) || (e == null ? void 0 : e.path);
              if (!t) throw new Error(n("uploadFailed"));
              (await We(i, { avatar: t }),
                f.value && (f.value = { ...f.value, faceURL: ue(t) }),
                I.patchConversation(i, { faceURL: ue(t) }),
                await g(n("avatarUpdated"), "success"));
            } catch (e) {
              await g(
                (e == null ? void 0 : e.errMsg) ||
                  (e == null ? void 0 : e.message) ||
                  n("uploadFailed"),
                "danger",
              );
            }
        },
        L = (a) => {
          b.push(`/chat/${encodeURIComponent(i)}/search?type=${a}`);
        },
        be = async () => {
          try {
            D.value = await Ve(i);
          } catch {
            D.value = { media: 0, file: 0, link: 0, voice: 0 };
          }
        },
        we = k(() => {
          var a;
          return (
            ((a = f.value) == null ? void 0 : a.groupName) ||
            i ||
            "?"
          ).slice(0, 1);
        }),
        ke = k(() => {
          var a;
          return ss((a = f.value) == null ? void 0 : a.createTime);
        }),
        $ = k(() => {
          var a, e;
          return (
            ((a = f.value) == null ? void 0 : a.ownerUserID) ===
              P.selfInfo.userID ||
            ((e = R.value) == null ? void 0 : e.roleLevel) === U.Owner
          );
        }),
        C = k(() => {
          var a;
          return (
            $.value ||
            ((a = R.value) == null ? void 0 : a.roleLevel) === U.Admin
          );
        }),
        X = k(() => {
          var e;
          const a = (e = R.value) == null ? void 0 : e.roleLevel;
          return a === U.Owner
            ? n("groupOwner")
            : a === U.Admin
              ? n("admin")
              : v.value
                ? n("member")
                : "";
        }),
        _e = k(() => {
          const a = y.value,
            e = v.value ? 5 : 7;
          return a.slice(0, e);
        }),
        ye = k(() => y.value.length > (v.value ? 5 : 7)),
        Y = k(
          () =>
            I.conversationList.find(
              (a) => a.conversationID === i || a.groupID === i,
            ) || null,
        ),
        B = k(() => {
          var a;
          return (
            Number(((a = Y.value) == null ? void 0 : a.recvMsgOpt) || 0) === 2
          );
        }),
        g = async (a, e = "dark") => {
          await (
            await es.create({ message: a, duration: 1500, color: e })
          ).present();
        },
        F = () => {
          b.push(`/group/${i}/members`);
        },
        Z = () => {
          b.push(`/group/${i}/invite`);
        },
        Ce = () => {
          b.push(`/chat/${encodeURIComponent(i)}/search`);
        },
        he = () => {
          b.push(`/group/${encodeURIComponent(i)}/announcement`);
        },
        Ie = () => {
          b.push(`/chat/${encodeURIComponent(i)}/setup`);
        },
        De = () => {
          b.push(`/group/${encodeURIComponent(i)}/manage`);
        },
        ee = () => {
          b.push(`/group/${encodeURIComponent(i)}/edit`);
        },
        Me = () => {
          x.value = !0;
        },
        se = async (a, e) => {
          try {
            (await Ze(i, a.id || a.requestID, e),
              (w.value = w.value.filter(
                (t) => (t.id || t.requestID) !== (a.id || a.requestID),
              )),
              await g(e ? "已同意" : "已拒绝", "success"),
              await ae());
          } catch (t) {
            await g(
              (t == null ? void 0 : t.errMsg) || n("operationFailed"),
              "danger",
            );
          }
        },
        xe = async () => {
          const a = !B.value,
            e = Y.value || {
              conversationID: i,
              groupID: i,
              conversationType: 2,
              recvMsgOpt: 0,
              _hejiaxin: !0,
            };
          try {
            (await I.setRecvMessageOpt(e, a),
              await g(a ? "已静音" : "已取消静音", "success"));
          } catch (t) {
            await g(
              (t == null ? void 0 : t.errMsg) || n("operationFailed"),
              "danger",
            );
          }
        },
        $e = async () => {
          const a = [{ text: "群聊设置", handler: () => Ie() }];
          (C.value &&
            (a.push({ text: "编辑资料", handler: () => ee() }),
            a.push({ text: "群权限管理", handler: () => De() }),
            a.push({ text: "加入请求", handler: () => Me() })),
            a.push(
              {
                text: $.value ? n("dismissGroup") : n("leaveGroup"),
                role: "destructive",
                handler: () => {
                  $.value ? ne() : oe();
                },
              },
              { text: n("cancel"), role: "cancel" },
            ),
            await (await Qe.create({ buttons: a })).present());
        },
        ae = async () => {
          q.value = !0;
          try {
            let a = M.groupList.find((t) => t.groupID === i) || null;
            const e = await Fe(i).catch(() => null);
            if (e) {
              const t = Ne(e);
              ((K.value = !!t.joinApproval),
                (a = {
                  ...e,
                  groupID: i,
                  groupName: e.name || (a == null ? void 0 : a.groupName) || i,
                  faceURL: e.avatar || (a == null ? void 0 : a.faceURL) || "",
                  memberCount: Number(e.member_count || t.memberCount || 0),
                  ownerUserID: String(e.owner_uuid || e.owner_id || ""),
                  createTime: e.created_at
                    ? new Date(e.created_at).getTime()
                    : Date.now(),
                }));
            }
            if (
              ((f.value = a),
              (v.value = M.groupList.some((t) => t.groupID === i)),
              v.value || a)
            )
              try {
                ((y.value = await je(i)),
                  (R.value =
                    y.value.find((t) => t.userID === P.selfInfo.userID) ||
                    null),
                  y.value.length && (v.value = !0));
              } catch {
                y.value = [];
              }
            (v.value && (await be()),
              C.value
                ? (w.value = await Oe(i).catch(() => []))
                : (w.value = []));
          } finally {
            q.value = !1;
          }
        },
        Re = async () => {
          try {
            (await navigator.clipboard.writeText(i), await g(n("copied")));
          } catch {
            await g(n("copyFailed"), "danger");
          }
        },
        Le = () => ve(i),
        Ge = (a) => {
          a && b.push(`/user/${a}`);
        },
        te = async () => {
          await M.getGroupListByReq().catch(() => {});
          const a = I.conversationList.find((e) => e.groupID === i);
          if (a)
            try {
              await I.deleteConversation(a);
            } catch {
              I.removeConversationLocal(a.conversationID);
            }
          await b.replace("/tabs/conversation");
        },
        oe = async () => {
          await (
            await ce.create({
              header: n("confirmLeaveGroup"),
              buttons: [
                { text: n("cancel"), role: "cancel" },
                {
                  text: n("leaveGroupAction"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await Ye(i),
                        await g(n("leftGroup"), "success"),
                        await te());
                    } catch (e) {
                      await g(
                        (e == null ? void 0 : e.errMsg) || n("leaveFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        ne = async () => {
          await (
            await ce.create({
              header: n("confirmDismissGroup"),
              message: n("dismissGroupMessage"),
              buttons: [
                { text: n("cancel"), role: "cancel" },
                {
                  text: n("dismiss"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await Xe(i),
                        await g(n("groupDismissed"), "success"),
                        await te());
                    } catch (e) {
                      await g(
                        (e == null ? void 0 : e.errMsg) || n("dismissFailed"),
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
        Se(async () => {
          (M.groupList.length || (await M.getGroupListByReq().catch(() => {})),
            await ae());
        }),
        (a, e) => (
          r(),
          N(o(He), null, {
            default: d(() => [
              u(
                o(j),
                { class: "ion-no-border" },
                {
                  default: d(() => [
                    u(o(O), null, {
                      default: d(() => [
                        u(
                          o(G),
                          { slot: "start" },
                          {
                            default: d(() => [
                              u(o(ze), {
                                "default-href": "/tabs/contacts",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        u(o(V), null, {
                          default: d(() => [_(l(o(n)("groupProfile")), 1)]),
                          _: 1,
                        }),
                        v.value
                          ? (r(),
                            N(
                              o(G),
                              { key: 0, slot: "end" },
                              {
                                default: d(() => [
                                  u(
                                    o(h),
                                    { onClick: $e },
                                    {
                                      default: d(() => [
                                        u(
                                          o(Ee),
                                          { slot: "icon-only", icon: o(as) },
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
                          : p("", !0),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              u(
                o(J),
                { class: "page-bg" },
                {
                  default: d(() => [
                    q.value
                      ? (r(), c("div", ls, l(o(n)("loading")), 1))
                      : f.value
                        ? (r(),
                          c(
                            z,
                            { key: 1 },
                            [
                              s("div", is, [
                                s(
                                  "button",
                                  {
                                    type: "button",
                                    class: "avatar-btn",
                                    disabled: !C.value,
                                    onClick:
                                      e[0] || (e[0] = (t) => C.value && pe()),
                                  },
                                  [
                                    s("div", us, [
                                      f.value.faceURL
                                        ? (r(),
                                          c(
                                            "img",
                                            { key: 0, src: f.value.faceURL },
                                            null,
                                            8,
                                            cs,
                                          ))
                                        : (r(), c("span", ds, l(we.value), 1)),
                                    ]),
                                    C.value
                                      ? (r(), c("span", vs, "更换"))
                                      : p("", !0),
                                  ],
                                  8,
                                  rs,
                                ),
                                s("div", ps, [
                                  s("div", ms, l(f.value.groupName || o(i)), 1),
                                  s(
                                    "div",
                                    fs,
                                    l(o(n)("createdAt", { time: ke.value })),
                                    1,
                                  ),
                                ]),
                              ]),
                              s(
                                "input",
                                {
                                  ref_key: "avatarInput",
                                  ref: W,
                                  class: "hidden",
                                  type: "file",
                                  accept: "image/*",
                                  onChange: fe,
                                },
                                null,
                                544,
                              ),
                              u(
                                ts,
                                {
                                  open: S.value,
                                  source: T.value,
                                  title: "裁剪群头像",
                                  onClose: me,
                                  onCropped: ge,
                                },
                                null,
                                8,
                                ["open", "source"],
                              ),
                              v.value
                                ? (r(),
                                  c("div", gs, [
                                    s(
                                      "button",
                                      {
                                        type: "button",
                                        class: "quick-btn",
                                        onClick: xe,
                                      },
                                      [
                                        u(
                                          E,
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
                                          l(B.value ? "取消静音" : "静音"),
                                          1,
                                        ),
                                      ],
                                    ),
                                    s(
                                      "button",
                                      {
                                        type: "button",
                                        class: "quick-btn",
                                        onClick: Ce,
                                      },
                                      [
                                        u(E, {
                                          name: "search",
                                          size: 22,
                                          color: "#111",
                                        }),
                                        e[13] ||
                                          (e[13] = s("span", null, "搜索", -1)),
                                      ],
                                    ),
                                    s(
                                      "button",
                                      {
                                        type: "button",
                                        class: "quick-btn",
                                        onClick: he,
                                      },
                                      [
                                        u(E, {
                                          name: "info",
                                          size: 22,
                                          color: "#111",
                                        }),
                                        e[14] ||
                                          (e[14] = s("span", null, "公告", -1)),
                                      ],
                                    ),
                                  ]))
                                : p("", !0),
                              s("div", bs, [
                                s(
                                  "div",
                                  { class: "members-head", onClick: F },
                                  [
                                    s("span", null, l(o(n)("groupMembers")), 1),
                                    s(
                                      "span",
                                      ws,
                                      l(
                                        o(n)("memberCount", {
                                          n:
                                            f.value.memberCount ||
                                            y.value.length,
                                        }),
                                      ),
                                      1,
                                    ),
                                    e[15] ||
                                      (e[15] = s(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                                s("div", ks, [
                                  (r(!0),
                                  c(
                                    z,
                                    null,
                                    ie(
                                      _e.value,
                                      (t) => (
                                        r(),
                                        c(
                                          "div",
                                          {
                                            key: t.userID,
                                            class: "member",
                                            onClick: (le) => Ge(t.userID),
                                          },
                                          [
                                            s("div", ys, [
                                              t.faceURL
                                                ? (r(),
                                                  c(
                                                    "img",
                                                    { key: 0, src: t.faceURL },
                                                    null,
                                                    8,
                                                    Cs,
                                                  ))
                                                : (r(),
                                                  c(
                                                    "span",
                                                    hs,
                                                    l(
                                                      (t.nickname || "?").slice(
                                                        0,
                                                        1,
                                                      ),
                                                    ),
                                                    1,
                                                  )),
                                            ]),
                                            s(
                                              "div",
                                              Is,
                                              l(t.nickname || t.userID),
                                              1,
                                            ),
                                          ],
                                          8,
                                          _s,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                  v.value
                                    ? (r(),
                                      c(
                                        "div",
                                        { key: 0, class: "member", onClick: Z },
                                        [
                                          e[16] ||
                                            (e[16] = s(
                                              "div",
                                              {
                                                class: "app-avatar sm more-dot",
                                              },
                                              "+",
                                              -1,
                                            )),
                                          s("div", Ds, l(o(n)("invite")), 1),
                                        ],
                                      ))
                                    : p("", !0),
                                  ye.value
                                    ? (r(),
                                      c(
                                        "div",
                                        {
                                          key: 1,
                                          class: "member more",
                                          onClick: F,
                                        },
                                        [
                                          e[17] ||
                                            (e[17] = s(
                                              "div",
                                              {
                                                class: "app-avatar sm more-dot",
                                              },
                                              "…",
                                              -1,
                                            )),
                                          s("div", Ms, l(o(n)("more")), 1),
                                        ],
                                      ))
                                    : p("", !0),
                                ]),
                              ]),
                              s("div", xs, [
                                C.value
                                  ? (r(),
                                    c(
                                      "div",
                                      { key: 0, class: "row", onClick: ee },
                                      [
                                        ...(e[18] ||
                                          (e[18] = [
                                            s(
                                              "span",
                                              { class: "label" },
                                              "编辑资料",
                                              -1,
                                            ),
                                            s(
                                              "span",
                                              { class: "trailing" },
                                              [
                                                s("span", {
                                                  class: "app-arrow",
                                                }),
                                              ],
                                              -1,
                                            ),
                                          ])),
                                      ],
                                    ))
                                  : p("", !0),
                                C.value && (K.value || w.value.length)
                                  ? (r(),
                                    c(
                                      "div",
                                      {
                                        key: 1,
                                        class: "row",
                                        onClick:
                                          e[1] ||
                                          (e[1] = (t) => (x.value = !0)),
                                      },
                                      [
                                        e[20] ||
                                          (e[20] = s(
                                            "span",
                                            { class: "label" },
                                            "加入请求",
                                            -1,
                                          )),
                                        s("span", $s, [
                                          w.value.length
                                            ? (r(),
                                              c(
                                                "span",
                                                Rs,
                                                l(w.value.length),
                                                1,
                                              ))
                                            : p("", !0),
                                          e[19] ||
                                            (e[19] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ))
                                  : p("", !0),
                                s("div", { class: "row", onClick: Re }, [
                                  s("span", Ls, l(o(n)("groupId")), 1),
                                  s("span", Gs, [
                                    s("span", Us, l(o(i)), 1),
                                    s("span", qs, l(o(n)("copy")), 1),
                                  ]),
                                ]),
                                v.value && X.value
                                  ? (r(),
                                    c("div", As, [
                                      s("span", Ss, l(o(n)("myRole")), 1),
                                      s("span", Ts, [
                                        s("span", Bs, l(X.value), 1),
                                      ]),
                                    ]))
                                  : p("", !0),
                                v.value
                                  ? (r(),
                                    c(
                                      "div",
                                      {
                                        key: 3,
                                        class: "row",
                                        onClick:
                                          e[2] ||
                                          (e[2] = (t) =>
                                            a.$router.push(
                                              `/group/${o(i)}/qrcode`,
                                            )),
                                      },
                                      [
                                        s(
                                          "span",
                                          Fs,
                                          l(o(n)("groupQrcode")),
                                          1,
                                        ),
                                        e[21] ||
                                          (e[21] = s(
                                            "span",
                                            { class: "trailing" },
                                            [s("span", { class: "app-arrow" })],
                                            -1,
                                          )),
                                      ],
                                    ))
                                  : p("", !0),
                                v.value
                                  ? (r(),
                                    c(
                                      "div",
                                      { key: 4, class: "row", onClick: F },
                                      [
                                        s(
                                          "span",
                                          Ns,
                                          l(o(n)("viewMembers")),
                                          1,
                                        ),
                                        e[22] ||
                                          (e[22] = s(
                                            "span",
                                            { class: "trailing" },
                                            [s("span", { class: "app-arrow" })],
                                            -1,
                                          )),
                                      ],
                                    ))
                                  : p("", !0),
                                v.value
                                  ? (r(),
                                    c(
                                      "div",
                                      { key: 5, class: "row", onClick: Z },
                                      [
                                        s(
                                          "span",
                                          js,
                                          l(o(n)("inviteFriendsToGroup")),
                                          1,
                                        ),
                                        e[23] ||
                                          (e[23] = s(
                                            "span",
                                            { class: "trailing" },
                                            [s("span", { class: "app-arrow" })],
                                            -1,
                                          )),
                                      ],
                                    ))
                                  : p("", !0),
                              ]),
                              v.value
                                ? (r(),
                                  c("div", Os, [
                                    s(
                                      "div",
                                      {
                                        class: "row between",
                                        onClick:
                                          e[3] || (e[3] = (t) => L("picture")),
                                      },
                                      [
                                        e[25] ||
                                          (e[25] = s(
                                            "span",
                                            null,
                                            "照片和视频",
                                            -1,
                                          )),
                                        s("span", Vs, [
                                          s("span", Js, l(D.value.media), 1),
                                          e[24] ||
                                            (e[24] = s(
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
                                          e[4] || (e[4] = (t) => L("link")),
                                      },
                                      [
                                        e[27] ||
                                          (e[27] = s(
                                            "span",
                                            null,
                                            "共享链接",
                                            -1,
                                          )),
                                        s("span", zs, [
                                          s("span", Es, l(D.value.link), 1),
                                          e[26] ||
                                            (e[26] = s(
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
                                          e[5] || (e[5] = (t) => L("file")),
                                      },
                                      [
                                        s("span", null, l(o(n)("file")), 1),
                                        s("span", Ps, [
                                          s("span", Hs, l(D.value.file), 1),
                                          e[28] ||
                                            (e[28] = s(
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
                                          e[6] || (e[6] = (t) => L("voice")),
                                      },
                                      [
                                        e[30] ||
                                          (e[30] = s(
                                            "span",
                                            null,
                                            "语音消息",
                                            -1,
                                          )),
                                        s("span", Qs, [
                                          s("span", Ks, l(D.value.voice), 1),
                                          e[29] ||
                                            (e[29] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ),
                                  ]))
                                : p("", !0),
                              v.value
                                ? (r(),
                                  c("div", Ws, [
                                    s(
                                      "div",
                                      {
                                        class: "row danger",
                                        onClick:
                                          e[7] ||
                                          (e[7] = (t) =>
                                            $.value ? ne() : oe()),
                                      },
                                      l(
                                        $.value
                                          ? o(n)("dismissGroup")
                                          : o(n)("leaveGroup"),
                                      ),
                                      1,
                                    ),
                                  ]))
                                : p("", !0),
                            ],
                            64,
                          ))
                        : (r(), c("div", Xs, l(o(n)("groupNotAccessible")), 1)),
                    f.value
                      ? (r(),
                        c("div", Ys, [
                          v.value
                            ? (r(),
                              N(
                                o(h),
                                { key: 0, expand: "block", onClick: Le },
                                {
                                  default: d(() => [
                                    _(l(o(n)("enterGroupChat")), 1),
                                  ]),
                                  _: 1,
                                },
                              ))
                            : p("", !0),
                        ]))
                      : p("", !0),
                    f.value ? (r(), c("div", Zs)) : p("", !0),
                  ]),
                  _: 1,
                },
              ),
              u(
                o(re),
                {
                  "is-open": A.value,
                  onDidDismiss: e[10] || (e[10] = (t) => (A.value = !1)),
                },
                {
                  default: d(() => [
                    u(o(j), null, {
                      default: d(() => [
                        u(o(O), null, {
                          default: d(() => [
                            u(o(V), null, {
                              default: d(() => [
                                _(l(o(n)("joinVerification")), 1),
                              ]),
                              _: 1,
                            }),
                            u(
                              o(G),
                              { slot: "end" },
                              {
                                default: d(() => [
                                  u(
                                    o(h),
                                    {
                                      onClick:
                                        e[8] || (e[8] = (t) => (A.value = !1)),
                                    },
                                    {
                                      default: d(() => [
                                        _(l(o(n)("close")), 1),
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
                      o(J),
                      { class: "ion-padding" },
                      {
                        default: d(() => [
                          u(
                            o(Pe),
                            {
                              modelValue: Q.value,
                              "onUpdate:modelValue":
                                e[9] || (e[9] = (t) => (Q.value = t)),
                              label: o(n)("verificationInfo"),
                              "label-placement": "stacked",
                              placeholder: o(n)("joinGroupDefaultMsg"),
                              "auto-grow": !0,
                              maxlength: 50,
                            },
                            null,
                            8,
                            ["modelValue", "label", "placeholder"],
                          ),
                          u(
                            o(h),
                            {
                              expand: "block",
                              disabled: H.value,
                              class: "mt",
                              onClick: a.sendJoin,
                            },
                            {
                              default: d(() => [
                                _(
                                  l(
                                    H.value
                                      ? o(n)("submitting")
                                      : o(n)("sendApplication"),
                                  ),
                                  1,
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["disabled", "onClick"],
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
                o(re),
                {
                  "is-open": x.value,
                  onDidDismiss: e[12] || (e[12] = (t) => (x.value = !1)),
                },
                {
                  default: d(() => [
                    u(o(j), null, {
                      default: d(() => [
                        u(o(O), null, {
                          default: d(() => [
                            u(o(V), null, {
                              default: d(() => [
                                ...(e[31] || (e[31] = [_("加入请求", -1)])),
                              ]),
                              _: 1,
                            }),
                            u(
                              o(G),
                              { slot: "end" },
                              {
                                default: d(() => [
                                  u(
                                    o(h),
                                    {
                                      onClick:
                                        e[11] ||
                                        (e[11] = (t) => (x.value = !1)),
                                    },
                                    {
                                      default: d(() => [
                                        _(l(o(n)("close")), 1),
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
                      o(J),
                      { class: "page-bg" },
                      {
                        default: d(() => [
                          w.value.length
                            ? (r(),
                              c("div", sa, [
                                (r(!0),
                                c(
                                  z,
                                  null,
                                  ie(
                                    w.value,
                                    (t) => (
                                      r(),
                                      c(
                                        "div",
                                        {
                                          key: t.id || t.requestID,
                                          class: "join-row",
                                        },
                                        [
                                          s("div", aa, [
                                            s(
                                              "div",
                                              ta,
                                              l(t.nickname || t.userID),
                                              1,
                                            ),
                                            s(
                                              "div",
                                              oa,
                                              l(t.reqMsg || "申请加入"),
                                              1,
                                            ),
                                          ]),
                                          u(
                                            o(h),
                                            {
                                              size: "small",
                                              fill: "outline",
                                              onClick: (le) => se(t, !1),
                                            },
                                            {
                                              default: d(() => [
                                                ...(e[32] ||
                                                  (e[32] = [_(" 拒绝 ", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["onClick"],
                                          ),
                                          u(
                                            o(h),
                                            {
                                              size: "small",
                                              onClick: (le) => se(t, !0),
                                            },
                                            {
                                              default: d(() => [
                                                ...(e[33] ||
                                                  (e[33] = [_(" 同意 ", -1)])),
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
                            : (r(), c("div", ea, "暂无请求")),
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
  pa = ns(na, [["__scopeId", "data-v-8a6c2271"]]);
export { pa as default };
