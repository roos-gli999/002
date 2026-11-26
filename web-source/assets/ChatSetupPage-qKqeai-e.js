import {
  bB as He,
  aj as Le,
  ak as Re,
  W as Pe,
  r as F,
  bw as Ae,
  q as Ue,
  E as Oe,
  $ as G,
  a as r,
  D as Ve,
  l as k,
  bd as _e,
  bC as ee,
  I as D,
  bD as je,
  z as Ee,
  b as v,
  s as C,
  ae as qe,
  af as Je,
  ag as We,
  ah as ze,
  ai as Ke,
  A as I,
  t as l,
  a2 as Xe,
  c as p,
  d as s,
  f as b,
  bE as P,
  aB as ae,
  a1 as Ye,
  m as Qe,
  aH as N,
  aI as A,
  bF as Ze,
  aY as ea,
  bG as aa,
  bH as ta,
  bI as sa,
  bJ as na,
  bK as ra,
  bL as oa,
  bM as te,
  at as la,
  aA as ia,
  aJ as q,
} from "./index-0evPGM2y.js";
import { _ as ua } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ca = { key: 0, class: "wrap" },
  da = { class: "base-card" },
  va = { class: "app-avatar" },
  pa = ["src"],
  ga = { key: 1 },
  wa = { class: "name sub-text" },
  ba = { class: "name sub-text" },
  fa = { class: "name sub-text" },
  ha = { class: "name sub-text" },
  ma = { class: "mine-menu single block" },
  ka = { class: "row switch-row" },
  Ca = { class: "row switch-row" },
  ya = { class: "col" },
  Da = { class: "hint sub-text" },
  Ia = { key: 0, class: "row switch-row" },
  Ma = { class: "col" },
  xa = { class: "hint sub-text" },
  Sa = { class: "value" },
  Fa = { key: 2, class: "row switch-row" },
  Ba = { class: "col" },
  $a = { class: "hint sub-text" },
  Ga = { class: "value" },
  Na = { key: 0, class: "mine-menu single block" },
  Ta = { class: "value" },
  Ha = { class: "mine-menu single block" },
  La = { class: "value" },
  Ra = { class: "value" },
  Pa = { class: "value" },
  Aa = { class: "value" },
  Ua = { class: "value" },
  Oa = { key: 1, class: "mine-menu single block" },
  Va = { class: "mine-menu single block" },
  _a = { key: 1, class: "empty sub-text" },
  M = 24 * 60 * 60,
  ja = {
    __name: "ChatSetupPage",
    setup(Ea) {
      const { t } = Qe(),
        m = He(),
        J = k(() => [
          { label: t("burn30Sec"), value: 30 },
          { label: t("burn5Min"), value: 5 * 60 },
          { label: t("burn1Hour"), value: 60 * 60 },
          { label: t("burn1Day"), value: 24 * 60 * 60 },
        ]),
        U = 7 * M,
        O = 30 * M,
        W = k(() => [
          { label: t("nDay", { n: 1 }), value: M },
          { label: t("nDay", { n: 2 }), value: 2 * M },
          { label: t("nDay", { n: 3 }), value: 3 * M },
          { label: t("nWeek", { n: 1 }), value: U },
          { label: t("nMonth", { n: 1 }), value: O },
        ]),
        z = k(() => [
          { label: t("fontSmall"), value: 0.9 },
          { label: t("fontStandard"), value: 1 },
          { label: t("fontLarge"), value: 1.15 },
          { label: t("fontXLarge"), value: 1.3 },
        ]),
        se = Ve(),
        f = Ee(),
        h = Le(),
        V = Re(),
        _ = Pe(),
        c = decodeURIComponent(String(se.params.conversationID || "")),
        ne = `/chat/${encodeURIComponent(c)}`,
        g = F(!1),
        R = F(!1),
        x = F(0),
        T = F(""),
        K = F(null),
        B = F({ media: 0, file: 0, link: 0, voice: 0 }),
        j = F(Ae()),
        re = k(() => {
          const a = z.value.find((e) => Math.abs(e.value - j.value) < 0.01);
          return (a == null ? void 0 : a.label) || `${j.value}`;
        }),
        o = k(() => {
          var a;
          return ((a = h.currentConversation) == null
            ? void 0
            : a.conversationID) === c
            ? h.currentConversation
            : h.conversationList.find((e) => e.conversationID === c);
        }),
        X = k(() => (o.value ? ia(o.value) : t("chatSetup"))),
        oe = k(() => (X.value || "?").slice(0, 1)),
        S = k(() => {
          var a;
          return (
            ((a = o.value) == null ? void 0 : a.conversationType) === q.Single
          );
        }),
        H = k(() => {
          var a, e;
          return (
            !!((a = o.value) != null && a.isChannel) ||
            Number((e = o.value) == null ? void 0 : e.conversationType) === 3
          );
        }),
        $ = k(() => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.conversationType;
          return !H.value && (a === q.WorkingGroup || a === q.Group);
        }),
        le = k(() => {
          var n;
          const a = Number(
              ((n = o.value) == null ? void 0 : n.burnDuration) || 30,
            ),
            e = J.value.find((i) => i.value === a);
          return (e == null ? void 0 : e.label) || t("nSeconds", { n: a });
        }),
        ie = k(() => {
          var n;
          const a = Number(
              ((n = o.value) == null ? void 0 : n.msgDestructTime) || 7 * M,
            ),
            e = W.value.find((i) => i.value === a);
          return e
            ? e.label
            : a % O === 0
              ? t("nMonth", { n: a / O })
              : a % U === 0
                ? t("nWeek", { n: a / U })
                : t("nDay", { n: Math.max(1, Math.round(a / M)) });
        }),
        Y = (a) => {
          if (!a) return 0;
          try {
            const e = typeof a == "string" ? JSON.parse(a) : a,
              n = e == null ? void 0 : e.desiredVirtualMemberCount;
            return Number(n) || 0;
          } catch {
            return 0;
          }
        },
        d = async (a, e = "dark") => {
          await (
            await la.create({ message: a, duration: 1400, color: e })
          ).present();
        },
        Q = () => {
          if (o.value) {
            if (H.value) {
              f.push(`/channel/${encodeURIComponent(o.value.conversationID)}`);
              return;
            }
            if (o.value.userID) {
              f.push(`/user/${o.value.userID}`);
              return;
            }
            o.value.groupID && f.push(`/group/${o.value.groupID}`);
          }
        },
        ue = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/members`);
        },
        Z = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/invite`);
        },
        ce = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/manage`);
        },
        de = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/announcement`);
        },
        ve = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/edit-name?type=group`);
        },
        pe = () => {
          var e;
          const a = (e = o.value) == null ? void 0 : e.groupID;
          a && f.push(`/group/${a}/edit-name?type=nickname`);
        },
        L = (a = "hub") => {
          const e = a && a !== "hub" ? `?type=${a}` : "";
          f.push(`/chat/${encodeURIComponent(c)}/search${e}`);
        },
        ge = () => {
          f.push("/chat/favorite-manage");
        },
        we = async () => {
          var n;
          const a = (n = o.value) == null ? void 0 : n.groupID;
          if (!a) {
            ((g.value = !1), (R.value = !1), (x.value = 0));
            return;
          }
          if (m) {
            try {
              const u = (await _e(a)).find(
                (w) => w.userID === _.selfInfo.userID,
              );
              ((g.value =
                Number(u == null ? void 0 : u.roleLevel) === ee.Owner),
                (R.value =
                  Number(u == null ? void 0 : u.roleLevel) === ee.Admin),
                (x.value = 0));
            } catch {
              ((g.value = !1), (R.value = !1));
            }
            return;
          }
          const e = V.groupList.find((i) => i.groupID === a);
          if (
            e &&
            ((T.value = e.ex || ""),
            (x.value = Y(e.ex)),
            e.ownerUserID === _.selfInfo.userID)
          ) {
            g.value = !0;
            return;
          }
          try {
            const { data: i } = await D.getSpecifiedGroupsInfo([a]),
              u = i == null ? void 0 : i[0];
            ((g.value =
              (u == null ? void 0 : u.ownerUserID) === _.selfInfo.userID),
              (T.value = (u == null ? void 0 : u.ex) || ""),
              (x.value = Y(u == null ? void 0 : u.ex)));
          } catch {
            g.value = !1;
          }
        },
        be = async (a) => {
          if (!o.value) return;
          const e = a.detail.checked;
          if (e !== !!o.value.isMsgDestruct)
            try {
              await D.setConversationIsMsgDestruct({
                conversationID: c,
                isMsgDestruct: e,
              });
              const n = { isMsgDestruct: e };
              (e &&
                !o.value.msgDestructTime &&
                (await D.setConversationMsgDestructTime({
                  conversationID: c,
                  msgDestructTime: 7 * M,
                }),
                (n.msgDestructTime = 7 * M)),
                h.patchConversation(c, n));
            } catch (n) {
              await d(
                (n == null ? void 0 : n.errMsg) || t("setFailed"),
                "danger",
              );
            }
        },
        fe = async () => {
          await (
            await N.create({
              header: t("destructDuration"),
              buttons: [
                ...W.value.map((e) => ({
                  text: e.label,
                  handler: () => void he(e.value),
                })),
                { text: t("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        he = async (a) => {
          try {
            (await D.setConversationMsgDestructTime({
              conversationID: c,
              msgDestructTime: a,
            }),
              h.patchConversation(c, { msgDestructTime: a }));
          } catch (e) {
            await d(
              (e == null ? void 0 : e.errMsg) || t("setFailed"),
              "danger",
            );
          }
        },
        me = async () => {
          var n;
          const a = (n = o.value) == null ? void 0 : n.groupID;
          if (!a) return;
          await (
            await A.create({
              header: t("setVirtualMemberCount"),
              inputs: [
                {
                  name: "count",
                  type: "number",
                  value: String(x.value || 0),
                  min: 0,
                  max: 500,
                  placeholder: t("plsEnterVirtualMemberCount"),
                },
              ],
              buttons: [
                { text: t("cancel"), role: "cancel" },
                {
                  text: t("ok"),
                  handler: async (i) => {
                    const u = Number(i == null ? void 0 : i.count);
                    if (!Number.isFinite(u) || u < 0 || u > 500)
                      return (
                        await d(t("virtualMemberCountInvalid"), "danger"),
                        !1
                      );
                    try {
                      (await Ze({ groupID: a, count: u }), (x.value = u));
                      const w = {};
                      try {
                        const y = T.value ? JSON.parse(T.value) : {};
                        y && typeof y == "object" && Object.assign(w, y);
                      } catch {}
                      ((w.desiredVirtualMemberCount = u),
                        (T.value = JSON.stringify(w)),
                        await d(t("setSuccessfully"), "success"));
                    } catch (w) {
                      return (
                        await d(
                          (w == null ? void 0 : w.errMsg) || t("setFailed"),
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
        ke = async (a) => {
          if (!(!o.value || a.detail.checked === !!o.value.isPinned))
            try {
              await h.pinConversation(o.value);
            } catch (n) {
              await d(
                (n == null ? void 0 : n.errMsg) || t("setFailed"),
                "danger",
              );
            }
        },
        Ce = async (a) => {
          if (!o.value) return;
          const e = a.detail.checked;
          if (e !== ae(o.value))
            try {
              await h.setRecvMessageOpt(o.value, e);
            } catch (n) {
              await d(
                (n == null ? void 0 : n.errMsg) || t("setFailed"),
                "danger",
              );
            }
        },
        ye = async (a) => {
          if (!o.value) return;
          const e = a.detail.checked;
          if (e !== !!o.value.isPrivateChat)
            try {
              (await D.setConversationPrivateChat({
                conversationID: c,
                isPrivate: e,
              }),
                h.patchConversation(c, { isPrivateChat: e }),
                e &&
                  !o.value.burnDuration &&
                  (await D.setConversationBurnDuration({
                    conversationID: c,
                    burnDuration: 30,
                  }),
                  h.patchConversation(c, { burnDuration: 30 })));
            } catch (n) {
              await d(
                (n == null ? void 0 : n.errMsg) || t("setFailed"),
                "danger",
              );
            }
        },
        De = async () => {
          await (
            await N.create({
              header: t("burnDurationTitle"),
              buttons: [
                ...J.value.map((e) => ({
                  text: e.label,
                  handler: () => void Ie(e.value),
                })),
                { text: t("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        Ie = async (a) => {
          try {
            (await D.setConversationBurnDuration({
              conversationID: c,
              burnDuration: a,
            }),
              h.patchConversation(c, { burnDuration: a }),
              await d(t("updated"), "success"));
          } catch (e) {
            await d(
              (e == null ? void 0 : e.errMsg) || t("setFailed"),
              "danger",
            );
          }
        },
        Me = async () => {
          const a = !!(await ea(c)),
            e = [
              {
                text: t("pickFromAlbum"),
                handler: () => {
                  var i;
                  return (i = K.value) == null ? void 0 : i.click();
                },
              },
            ];
          (a &&
            e.push({
              text: t("restoreDefault"),
              role: "destructive",
              handler: () => void Se(),
            }),
            e.push({ text: t("cancel"), role: "cancel" }),
            await (
              await N.create({ header: t("chatBackground"), buttons: e })
            ).present());
        },
        xe = async (a) => {
          var n;
          const e = (n = a.target.files) == null ? void 0 : n[0];
          if (((a.target.value = ""), !!e))
            try {
              const i = new FileReader(),
                u = await new Promise((w, y) => {
                  ((i.onload = () => w(i.result)),
                    (i.onerror = y),
                    i.readAsDataURL(e));
                });
              (await te(c, u), await d(t("backgroundSet"), "success"));
            } catch (i) {
              await d(
                (i == null ? void 0 : i.message) || t("setFailed"),
                "danger",
              );
            }
        },
        Se = async () => {
          (await te(c, ""), await d(t("restoredDefault"), "success"));
        },
        Fe = async () => {
          await (
            await N.create({
              header: t("chatFontSize"),
              buttons: [
                ...z.value.map((e) => ({
                  text: e.label,
                  handler: () => {
                    (aa(e.value),
                      (j.value = e.value),
                      d(t("saved"), "success"));
                  },
                })),
                { text: t("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        Be = async () => {
          var u;
          const a = S.value ? ((u = o.value) == null ? void 0 : u.userID) : c;
          if (!a) return;
          const e = S.value ? "user" : "group",
            n = [
              { id: "spam", title: "垃圾信息" },
              { id: "fake", title: "虚假信息/诈骗" },
              { id: "violence", title: "暴力或危险内容" },
              { id: "porn", title: "色情内容" },
              { id: "harassment", title: "骚扰或欺凌" },
              { id: "other", title: "其他" },
            ];
          await (
            await N.create({
              header: "选择举报原因",
              buttons: [
                ...n.map((w) => ({
                  text: w.title,
                  handler: async () => {
                    try {
                      (await ta(a, w.id, { targetType: e }),
                        await d("举报已提交，我们会尽快处理", "success"));
                    } catch (y) {
                      await d(
                        (y == null ? void 0 : y.errMsg) || t("operationFailed"),
                        "danger",
                      );
                    }
                  },
                })),
                { text: t("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        $e = async () => {
          var n;
          const a = (n = o.value) == null ? void 0 : n.userID;
          if (!a) return;
          await (
            await A.create({
              header: t("confirmAddBlacklist"),
              message: t("blacklistMessage"),
              buttons: [
                { text: t("cancel"), role: "cancel" },
                {
                  text: t("joinBlacklist"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await sa(a),
                        await na(a).catch(() => {}),
                        await V.getFriendListByReq().catch(() => {}),
                        await d(t("addedToBlacklist"), "success"),
                        await f.replace("/tabs/conversation"));
                    } catch (i) {
                      await d(
                        (i == null ? void 0 : i.errMsg) || t("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        Ge = async () => {
          if (o.value) {
            if (m && S.value) {
              await (
                await N.create({
                  header: t("clearChatHistory"),
                  buttons: [
                    {
                      text: "仅为我清空",
                      role: "destructive",
                      handler: () => void E(!1),
                    },
                    {
                      text: "为双方清空",
                      role: "destructive",
                      handler: () => void E(!0),
                    },
                    { text: t("cancel"), role: "cancel" },
                  ],
                })
              ).present();
              return;
            }
            await E(!1);
          }
        },
        E = async (a = !1) => {
          if (!o.value) return;
          await (
            await A.create({
              header: t("confirmClearChatHistory"),
              message: a
                ? "将为双方清空此会话记录，清空后不可恢复"
                : t("clearChatHistoryWarning"),
              buttons: [
                { text: t("cancel"), role: "cancel" },
                {
                  text: t("clear"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await h.clearConversationHistory(o.value, {
                        forBoth: a,
                      }),
                        await d(t("cleared"), "success"));
                    } catch (n) {
                      await d(
                        (n == null ? void 0 : n.errMsg) || t("clearFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        Ne = async () => {
          var n;
          const a = (n = o.value) == null ? void 0 : n.groupID;
          if (!a) return;
          await (
            await A.create({
              header: g.value
                ? t("confirmDismissGroup")
                : t("confirmLeaveGroup"),
              message: g.value ? t("dismissGroupMessage") : void 0,
              buttons: [
                { text: t("cancel"), role: "cancel" },
                {
                  text: g.value ? t("dismiss") : t("leaveGroupAction"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (m
                        ? g.value
                          ? await ra(a)
                          : await oa(a)
                        : g.value
                          ? await D.dismissGroup(a)
                          : await D.quitGroup(a),
                        await V.getGroupListByReq().catch(() => {}));
                      try {
                        await h.deleteConversation(o.value);
                      } catch {
                        h.removeConversationLocal(c);
                      }
                      (await d(
                        g.value ? t("groupDismissed") : t("leftGroup"),
                        "success",
                      ),
                        await f.replace("/tabs/conversation"));
                    } catch (i) {
                      await d(
                        (i == null ? void 0 : i.errMsg) ||
                          (g.value ? t("dismissFailed") : t("leaveFailed")),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        Te = async () => {
          if (!(!m || !c))
            try {
              B.value = await je(c);
            } catch {
              B.value = { media: 0, file: 0, link: 0, voice: 0 };
            }
        };
      return (
        Ue(() => {
          ($.value && we(), Te());
        }),
        (a, e) => (
          v(),
          Oe(r(Ye), null, {
            default: G(() => [
              C(
                r(qe),
                { class: "ion-no-border" },
                {
                  default: G(() => [
                    C(r(Je), null, {
                      default: G(() => [
                        C(
                          r(We),
                          { slot: "start" },
                          {
                            default: G(() => [
                              C(r(ze), { "default-href": ne, text: "" }),
                            ]),
                            _: 1,
                          },
                        ),
                        C(r(Ke), null, {
                          default: G(() => [
                            I(
                              l(
                                H.value
                                  ? "频道设置"
                                  : $.value
                                    ? r(t)("groupChatSetup")
                                    : r(t)("chatSetup"),
                              ),
                              1,
                            ),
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
              C(
                r(Xe),
                { class: "page-bg" },
                {
                  default: G(() => [
                    o.value
                      ? (v(),
                        p("div", ca, [
                          s("div", da, [
                            s("div", { class: "person", onClick: Q }, [
                              s("div", va, [
                                o.value.faceURL
                                  ? (v(),
                                    p(
                                      "img",
                                      { key: 0, src: o.value.faceURL },
                                      null,
                                      8,
                                      pa,
                                    ))
                                  : (v(), p("span", ga, l(oe.value), 1)),
                              ]),
                              s("div", wa, l(X.value), 1),
                            ]),
                            S.value
                              ? (v(),
                                p(
                                  "div",
                                  {
                                    key: 0,
                                    class: "person",
                                    onClick:
                                      e[0] ||
                                      (e[0] = (n) =>
                                        a.$router.push(
                                          "/contacts/create-group",
                                        )),
                                  },
                                  [
                                    e[12] ||
                                      (e[12] = s(
                                        "div",
                                        { class: "app-avatar add" },
                                        "+",
                                        -1,
                                      )),
                                    s("div", ba, l(r(t)("createGroup")), 1),
                                  ],
                                ))
                              : $.value
                                ? (v(),
                                  p(
                                    "div",
                                    { key: 1, class: "person", onClick: Z },
                                    [
                                      e[13] ||
                                        (e[13] = s(
                                          "div",
                                          { class: "app-avatar add" },
                                          "+",
                                          -1,
                                        )),
                                      s("div", fa, l(r(t)("invite")), 1),
                                    ],
                                  ))
                                : b("", !0),
                            $.value || H.value
                              ? (v(),
                                p(
                                  "div",
                                  { key: 2, class: "person", onClick: Q },
                                  [
                                    e[14] ||
                                      (e[14] = s(
                                        "div",
                                        { class: "app-avatar add" },
                                        "ⓘ",
                                        -1,
                                      )),
                                    s(
                                      "div",
                                      ha,
                                      l(
                                        H.value
                                          ? "频道资料"
                                          : r(t)("groupProfile"),
                                      ),
                                      1,
                                    ),
                                  ],
                                ))
                              : b("", !0),
                          ]),
                          s("div", ma, [
                            s("div", ka, [
                              s("span", null, l(r(t)("pinChat")), 1),
                              C(
                                r(P),
                                {
                                  checked: !!o.value.isPinned,
                                  onIonChange: e[1] || (e[1] = (n) => ke(n)),
                                },
                                null,
                                8,
                                ["checked"],
                              ),
                            ]),
                            s("div", Ca, [
                              s("div", ya, [
                                s("div", null, l(r(t)("notDisturb")), 1),
                                s("div", Da, l(r(t)("chatNotDisturbHint")), 1),
                              ]),
                              C(
                                r(P),
                                {
                                  checked: r(ae)(o.value),
                                  onIonChange: e[2] || (e[2] = (n) => Ce(n)),
                                },
                                null,
                                8,
                                ["checked"],
                              ),
                            ]),
                            S.value && !r(m)
                              ? (v(),
                                p("div", Ia, [
                                  s("div", Ma, [
                                    s("div", null, l(r(t)("burnAfterRead")), 1),
                                    s(
                                      "div",
                                      xa,
                                      l(r(t)("burnAfterReadHint")),
                                      1,
                                    ),
                                  ]),
                                  C(
                                    r(P),
                                    {
                                      checked: !!o.value.isPrivateChat,
                                      onIonChange:
                                        e[3] || (e[3] = (n) => ye(n)),
                                    },
                                    null,
                                    8,
                                    ["checked"],
                                  ),
                                ]))
                              : b("", !0),
                            S.value && !r(m) && o.value.isPrivateChat
                              ? (v(),
                                p(
                                  "div",
                                  { key: 1, class: "row between", onClick: De },
                                  [
                                    s("span", null, l(r(t)("burnDuration")), 1),
                                    s("span", Sa, [
                                      I(l(le.value) + " ", 1),
                                      e[15] ||
                                        (e[15] = s(
                                          "span",
                                          { class: "app-arrow" },
                                          null,
                                          -1,
                                        )),
                                    ]),
                                  ],
                                ))
                              : b("", !0),
                            r(m)
                              ? b("", !0)
                              : (v(),
                                p("div", Fa, [
                                  s("div", Ba, [
                                    s(
                                      "div",
                                      null,
                                      l(r(t)("periodicDelete")),
                                      1,
                                    ),
                                    s(
                                      "div",
                                      $a,
                                      l(r(t)("periodicDeleteHint")),
                                      1,
                                    ),
                                  ]),
                                  C(
                                    r(P),
                                    {
                                      checked: !!o.value.isMsgDestruct,
                                      onIonChange:
                                        e[4] || (e[4] = (n) => be(n)),
                                    },
                                    null,
                                    8,
                                    ["checked"],
                                  ),
                                ])),
                            !r(m) && o.value.isMsgDestruct
                              ? (v(),
                                p(
                                  "div",
                                  { key: 3, class: "row between", onClick: fe },
                                  [
                                    s(
                                      "span",
                                      null,
                                      l(r(t)("destructDuration")),
                                      1,
                                    ),
                                    s("span", Ga, [
                                      I(l(ie.value) + " ", 1),
                                      e[16] ||
                                        (e[16] = s(
                                          "span",
                                          { class: "app-arrow" },
                                          null,
                                          -1,
                                        )),
                                    ]),
                                  ],
                                ))
                              : b("", !0),
                          ]),
                          $.value
                            ? (v(),
                              p("div", Na, [
                                s(
                                  "div",
                                  { class: "row between", onClick: de },
                                  [
                                    s(
                                      "span",
                                      null,
                                      l(r(t)("groupAnnouncement")),
                                      1,
                                    ),
                                    e[17] ||
                                      (e[17] = s(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                                s(
                                  "div",
                                  { class: "row between", onClick: ve },
                                  [
                                    s("span", null, l(r(t)("groupName")), 1),
                                    e[18] ||
                                      (e[18] = s(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                                r(m)
                                  ? b("", !0)
                                  : (v(),
                                    p(
                                      "div",
                                      {
                                        key: 0,
                                        class: "row between",
                                        onClick: pe,
                                      },
                                      [
                                        s(
                                          "span",
                                          null,
                                          l(r(t)("myGroupNickname")),
                                          1,
                                        ),
                                        e[19] ||
                                          (e[19] = s(
                                            "span",
                                            { class: "app-arrow" },
                                            null,
                                            -1,
                                          )),
                                      ],
                                    )),
                                s(
                                  "div",
                                  { class: "row between", onClick: ue },
                                  [
                                    s("span", null, l(r(t)("groupMembers")), 1),
                                    e[20] ||
                                      (e[20] = s(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                                s("div", { class: "row between", onClick: Z }, [
                                  s(
                                    "span",
                                    null,
                                    l(r(t)("inviteFriendsToGroup")),
                                    1,
                                  ),
                                  e[21] ||
                                    (e[21] = s(
                                      "span",
                                      { class: "app-arrow" },
                                      null,
                                      -1,
                                    )),
                                ]),
                                g.value && !r(m)
                                  ? (v(),
                                    p(
                                      "div",
                                      {
                                        key: 1,
                                        class: "row between",
                                        onClick: me,
                                      },
                                      [
                                        s(
                                          "span",
                                          null,
                                          l(r(t)("virtualMemberCount")),
                                          1,
                                        ),
                                        s("span", Ta, [
                                          I(l(x.value) + " ", 1),
                                          e[22] ||
                                            (e[22] = s(
                                              "span",
                                              { class: "app-arrow" },
                                              null,
                                              -1,
                                            )),
                                        ]),
                                      ],
                                    ))
                                  : b("", !0),
                                g.value || R.value
                                  ? (v(),
                                    p(
                                      "div",
                                      {
                                        key: 2,
                                        class: "row between",
                                        onClick: ce,
                                      },
                                      [
                                        s(
                                          "span",
                                          null,
                                          l(r(t)("groupManage")),
                                          1,
                                        ),
                                        e[23] ||
                                          (e[23] = s(
                                            "span",
                                            { class: "app-arrow" },
                                            null,
                                            -1,
                                          )),
                                      ],
                                    ))
                                  : b("", !0),
                              ]))
                            : b("", !0),
                          s("div", Ha, [
                            s(
                              "div",
                              {
                                class: "row between",
                                onClick: e[5] || (e[5] = (n) => L()),
                              },
                              [
                                s("span", null, l(r(t)("findChatHistory")), 1),
                                e[24] ||
                                  (e[24] = s(
                                    "span",
                                    { class: "app-arrow" },
                                    null,
                                    -1,
                                  )),
                              ],
                            ),
                            s(
                              "div",
                              {
                                class: "row between",
                                onClick: e[6] || (e[6] = (n) => L("picture")),
                              },
                              [
                                e[26] ||
                                  (e[26] = s("span", null, "照片和视频", -1)),
                                s("span", La, [
                                  I(l(B.value.media) + " ", 1),
                                  e[25] ||
                                    (e[25] = s(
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
                                onClick: e[7] || (e[7] = (n) => L("link")),
                              },
                              [
                                e[28] ||
                                  (e[28] = s("span", null, "共享链接", -1)),
                                s("span", Ra, [
                                  I(l(B.value.link) + " ", 1),
                                  e[27] ||
                                    (e[27] = s(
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
                                onClick: e[8] || (e[8] = (n) => L("file")),
                              },
                              [
                                s("span", null, l(r(t)("file")), 1),
                                s("span", Pa, [
                                  I(l(B.value.file) + " ", 1),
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
                            s(
                              "div",
                              {
                                class: "row between",
                                onClick: e[9] || (e[9] = (n) => L("voice")),
                              },
                              [
                                e[31] ||
                                  (e[31] = s("span", null, "语音消息", -1)),
                                s("span", Aa, [
                                  I(l(B.value.voice) + " ", 1),
                                  e[30] ||
                                    (e[30] = s(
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
                                  e[10] ||
                                  (e[10] = (n) =>
                                    a.$router.push("/chat/favorite-messages")),
                              },
                              [
                                s("span", null, l(r(t)("favorites")), 1),
                                e[32] ||
                                  (e[32] = s(
                                    "span",
                                    { class: "app-arrow" },
                                    null,
                                    -1,
                                  )),
                              ],
                            ),
                            r(m)
                              ? b("", !0)
                              : (v(),
                                p(
                                  "div",
                                  { key: 0, class: "row between", onClick: ge },
                                  [
                                    s("span", null, l(r(t)("favoriteFace")), 1),
                                    e[33] ||
                                      (e[33] = s(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                )),
                            s("div", { class: "row between", onClick: Me }, [
                              s("span", null, l(r(t)("setChatBackground")), 1),
                              e[34] ||
                                (e[34] = s(
                                  "span",
                                  { class: "app-arrow" },
                                  null,
                                  -1,
                                )),
                            ]),
                            s("div", { class: "row between", onClick: Fe }, [
                              s("span", null, l(r(t)("chatFontSize")), 1),
                              s("span", Ua, [
                                I(l(re.value) + " ", 1),
                                e[35] ||
                                  (e[35] = s(
                                    "span",
                                    { class: "app-arrow" },
                                    null,
                                    -1,
                                  )),
                              ]),
                            ]),
                            s(
                              "div",
                              {
                                class: "row between",
                                onClick:
                                  e[11] ||
                                  (e[11] = (n) =>
                                    a.$router.push("/mine/scheduled-messages")),
                              },
                              [
                                ...(e[36] ||
                                  (e[36] = [
                                    s("span", null, "定时消息", -1),
                                    s("span", { class: "app-arrow" }, null, -1),
                                  ])),
                              ],
                            ),
                          ]),
                          r(m)
                            ? (v(),
                              p("div", Oa, [
                                s(
                                  "div",
                                  { class: "row danger", onClick: Be },
                                  "举报",
                                ),
                                S.value
                                  ? (v(),
                                    p(
                                      "div",
                                      {
                                        key: 0,
                                        class: "row danger",
                                        onClick: $e,
                                      },
                                      " 加入黑名单 ",
                                    ))
                                  : b("", !0),
                              ]))
                            : b("", !0),
                          s("div", Va, [
                            s(
                              "div",
                              { class: "row danger", onClick: Ge },
                              l(r(t)("clearChatHistory")),
                              1,
                            ),
                            $.value
                              ? (v(),
                                p(
                                  "div",
                                  { key: 0, class: "row danger", onClick: Ne },
                                  l(
                                    g.value
                                      ? r(t)("dismissGroup")
                                      : r(t)("leaveGroup"),
                                  ),
                                  1,
                                ))
                              : b("", !0),
                          ]),
                        ]))
                      : (v(), p("div", _a, l(r(t)("conversationNotFound")), 1)),
                    s(
                      "input",
                      {
                        ref_key: "bgInput",
                        ref: K,
                        class: "hidden-input",
                        type: "file",
                        accept: "image/*",
                        onChange: xe,
                      },
                      null,
                      544,
                    ),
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
  Wa = ua(ja, [["__scopeId", "data-v-e66650ff"]]);
export { Wa as default };
