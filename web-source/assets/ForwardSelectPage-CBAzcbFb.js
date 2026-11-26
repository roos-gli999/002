import {
  ak as ae,
  aj as te,
  bB as se,
  q as ne,
  E as oe,
  $ as g,
  a as s,
  r as I,
  at as re,
  m as le,
  z as ie,
  b as l,
  s as c,
  ae as ue,
  af as ce,
  ag as j,
  ah as de,
  ai as ve,
  A as w,
  t as d,
  bS as me,
  d as D,
  bP as pe,
  c1 as ge,
  c2 as O,
  c3 as z,
  a2 as fe,
  c as i,
  F as C,
  f as T,
  az as he,
  bY as Ie,
  B as q,
  c4 as E,
  a5 as W,
  a1 as ke,
  bn as _e,
  bl as we,
  I as b,
  l as A,
  c0 as ye,
  c5 as De,
  c6 as Ce,
  aJ as J,
  bQ as be,
} from "./index-0evPGM2y.js";
import { u as Me } from "./meeting-3k5xYCU_.js";
import { t as Fe, b as Se } from "./forwardDraft-CXTZYrEq.js";
import { _ as Le } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const xe = { class: "header-tools" },
  Te = { key: 0, class: "empty sub-text" },
  Be = { key: 1, class: "empty sub-text" },
  Re = { key: 2, class: "empty sub-text" },
  Ve = { class: "tip" },
  Ne = { key: 0 },
  $e = { key: 0, class: "remark-box" },
  Ue = { key: 1, class: "list" },
  Ge = ["onClick"],
  He = { class: "app-avatar sm" },
  Pe = ["src"],
  je = { key: 1 },
  Oe = { class: "name" },
  ze = { key: 0, class: "empty sub-text" },
  qe = { key: 2, class: "list" },
  Ee = ["onClick"],
  We = { class: "app-avatar sm" },
  Ae = ["src"],
  Je = { key: 1 },
  Ke = { class: "name" },
  Qe = { key: 0, class: "empty sub-text" },
  Ye = {
    __name: "ForwardSelectPage",
    setup(Xe) {
      const { t: o } = le(),
        K = ie(),
        F = ae(),
        B = te(),
        Q = Me(),
        $ = se(),
        S = I(""),
        R = I("friend"),
        v = I([]),
        L = I(!1),
        M = I(""),
        k = I([]),
        m = I(null),
        _ = I(null),
        p = I(!1),
        f = I(!1),
        U = A(() => {
          var t;
          const e = S.value.trim().toLowerCase();
          let a = [...F.friendList].sort((n, u) =>
            (n.remark || n.nickname || "").localeCompare(
              u.remark || u.nickname || "",
              "zh",
            ),
          );
          return (
            p.value &&
              (t = m.value) != null &&
              t.userID &&
              (a = a.filter((n) => n.userID !== m.value.userID)),
            e
              ? a.filter((n) =>
                  `${n.remark || ""}${n.nickname || ""}${n.userID}`
                    .toLowerCase()
                    .includes(e),
                )
              : a
          );
        }),
        G = A(() => {
          const e = S.value.trim().toLowerCase(),
            a = [...F.groupList].sort((t, n) =>
              (t.groupName || "").localeCompare(n.groupName || "", "zh"),
            );
          return e
            ? a.filter((t) =>
                `${t.groupName || ""}${t.groupID}`.toLowerCase().includes(e),
              )
            : a;
        }),
        y = async (e, a = "dark") => {
          await (
            await re.create({ message: e, duration: 1600, color: a })
          ).present();
        },
        x = (e, a) => v.value.some((t) => t.type === e && t.id === a),
        H = (e) => {
          x("user", e.userID)
            ? (v.value = v.value.filter(
                (a) => !(a.type === "user" && a.id === e.userID),
              ))
            : (v.value = [
                ...v.value,
                {
                  type: "user",
                  id: e.userID,
                  name: e.remark || e.nickname || e.userID,
                },
              ]);
        },
        P = (e) => {
          x("group", e.groupID)
            ? (v.value = v.value.filter(
                (a) => !(a.type === "group" && a.id === e.groupID),
              ))
            : (v.value = [
                ...v.value,
                {
                  type: "group",
                  id: e.groupID,
                  name: e.groupName || e.groupID,
                },
              ]);
        },
        Y = async () => {
          const e = k.value;
          if (e.length === 1) {
            const { data: n } = await b.createForwardMessage(e[0]);
            return n;
          }
          const a = e
              .slice(0, 4)
              .map((n) => `${n.senderNickname || n.sendID || ""}: ${be(n)}`),
            { data: t } = await b.createMergerMessage({
              messageList: e,
              title: o("chatHistoryTitle"),
              summaryList: a,
            });
          return t;
        },
        X = async (e) => {
          if (e.type === "group") return e.id;
          const a = B.conversationList.find(
            (h) => h.userID === e.id || h.conversationID === e.id,
          );
          if (a != null && a.conversationID) return a.conversationID;
          const t = await ye({ type: 1, memberIds: [e.id] }),
            n = (t == null ? void 0 : t.chat) || t,
            u = De({
              ...n,
              chat_id: n.chat_id || n.id,
              target_uuid: n.target_uuid || e.id,
              target_id: n.target_id || e.id,
              type: 1,
            });
          return (
            u &&
              (B.conversationList.some(
                (h) => h.conversationID === u.conversationID,
              ) ||
                B.updateConversationList([u])),
            (u == null ? void 0 : u.conversationID) || n.chat_id || n.id
          );
        },
        V = async (e, a) => {
          const t = e.type === "user" ? e.id : "",
            n = e.type === "group" ? e.id : "";
          await b.sendMessage({ recvID: t, groupID: n, message: a });
          try {
            await b.getOneConversation({
              sourceID: e.id,
              sessionType: e.type === "user" ? J.Single : J.WorkingGroup,
            });
          } catch {}
        },
        Z = async (e, a) => {
          var u, h;
          const t = String(
              a.conversationID ||
                ((u = a._raw) == null ? void 0 : u.chat_id) ||
                "",
            ),
            n = String(
              a.serverMsgID ||
                a.clientMsgID ||
                ((h = a._raw) == null ? void 0 : h.msg_id) ||
                "",
            );
          if (!t || !n)
            throw Object.assign(new Error(o("forwardFailed")), {
              errMsg: o("forwardFailed"),
            });
          await Ce({ sourceChatId: t, sourceMsgId: n, targetChatId: e });
        },
        ee = async () => {
          if (
            v.value.length &&
            !(p.value && !m.value) &&
            !(f.value && !_.value) &&
            !(!p.value && !f.value && !k.value.length)
          ) {
            if ($ && f.value) {
              await y(o("operationFailed"), "danger");
              return;
            }
            L.value = !0;
            try {
              for (const e of v.value) {
                if ($) {
                  const t = await X(e),
                    n = M.value.trim();
                  if ((n && (await _e({ chatId: t, text: n })), p.value))
                    await we({
                      chatId: t,
                      type: 10,
                      content: {
                        contact: {
                          user_id: m.value.userID,
                          nickname: m.value.nickname || m.value.userID,
                          avatar: m.value.faceURL || "",
                        },
                      },
                    });
                  else for (const u of k.value) await Z(t, u);
                  continue;
                }
                const a = M.value.trim();
                if (a) {
                  const { data: t } = await b.createTextMessage(a);
                  await V(e, t);
                }
                if (f.value)
                  await Q.inviteToConversation({
                    userID: e.type === "user" ? e.id : "",
                    groupID: e.type === "group" ? e.id : "",
                    meeting: _.value,
                  });
                else if (p.value) {
                  const { data: t } = await b.createCardMessage({
                    userID: m.value.userID,
                    nickname: m.value.nickname || m.value.userID,
                    faceURL: m.value.faceURL || "",
                  });
                  await V(e, t);
                } else {
                  const t = await Y();
                  await V(e, t);
                }
              }
              (await y(
                f.value
                  ? o("meetingShared", { n: v.value.length })
                  : p.value
                    ? o("recommendedSuccess", { n: v.value.length })
                    : o("forwardedToSessions", { n: v.value.length }),
                "success",
              ),
                await K.back());
            } catch (e) {
              await y(
                (e == null ? void 0 : e.errMsg) || o("forwardFailed"),
                "danger",
              );
            } finally {
              L.value = !1;
            }
          }
        };
      return (
        ne(async () => {
          const e = Se();
          ((p.value = e.mode === "recommend"),
            (f.value = e.mode === "meeting"),
            (m.value = e.card),
            (_.value = e.meeting),
            (M.value = e.remark || ""),
            (k.value = Fe()),
            await Promise.allSettled([
              F.getFriendListByReq(),
              F.getGroupListByReq(),
            ]),
            !p.value &&
              !f.value &&
              !k.value.length &&
              (await y(o("noForwardMessages"), "danger")),
            p.value && !m.value && (await y(o("operationFailed"), "danger")),
            f.value && !_.value && (await y(o("operationFailed"), "danger")));
        }),
        (e, a) => (
          l(),
          oe(s(ke), null, {
            default: g(() => [
              c(
                s(ue),
                { class: "ion-no-border" },
                {
                  default: g(() => [
                    c(s(ce), null, {
                      default: g(() => [
                        c(
                          s(j),
                          { slot: "start" },
                          {
                            default: g(() => [
                              c(s(de), {
                                "default-href": "/tabs/conversation",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        c(s(ve), null, {
                          default: g(() => [
                            w(
                              d(
                                f.value
                                  ? s(o)("shareMeeting")
                                  : p.value
                                    ? s(o)("recommendToFriend")
                                    : s(o)("selectForwardTarget"),
                              ),
                              1,
                            ),
                          ]),
                          _: 1,
                        }),
                        c(
                          s(j),
                          { slot: "end" },
                          {
                            default: g(() => [
                              c(
                                s(me),
                                {
                                  class: "send-btn",
                                  disabled: L.value || v.value.length === 0,
                                  onClick: ee,
                                },
                                {
                                  default: g(() => [
                                    w(
                                      d(
                                        L.value
                                          ? s(o)("sending")
                                          : s(o)("sendWithCount", {
                                              n: v.value.length,
                                            }),
                                      ),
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
                    }),
                    D("div", xe, [
                      c(
                        s(pe),
                        {
                          modelValue: S.value,
                          "onUpdate:modelValue":
                            a[0] || (a[0] = (t) => (S.value = t)),
                          placeholder: s(o)("searchFriendsOrGroups"),
                          debounce: 200,
                        },
                        null,
                        8,
                        ["modelValue", "placeholder"],
                      ),
                      c(
                        s(ge),
                        {
                          modelValue: R.value,
                          "onUpdate:modelValue":
                            a[1] || (a[1] = (t) => (R.value = t)),
                          mode: "ios",
                          class: "tabs",
                        },
                        {
                          default: g(() => [
                            c(
                              s(O),
                              { value: "friend" },
                              {
                                default: g(() => [
                                  c(s(z), null, {
                                    default: g(() => [
                                      w(d(s(o)("sectionFriends")), 1),
                                    ]),
                                    _: 1,
                                  }),
                                ]),
                                _: 1,
                              },
                            ),
                            c(
                              s(O),
                              { value: "group" },
                              {
                                default: g(() => [
                                  c(s(z), null, {
                                    default: g(() => [
                                      w(d(s(o)("sectionGroups")), 1),
                                    ]),
                                    _: 1,
                                  }),
                                ]),
                                _: 1,
                              },
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue"],
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
              c(
                s(fe),
                { class: "page-bg" },
                {
                  default: g(() => {
                    var t, n, u, h;
                    return [
                      !p.value && !f.value && !k.value.length
                        ? (l(), i("div", Te, d(s(o)("noForwardMessages")), 1))
                        : p.value && !m.value
                          ? (l(), i("div", Be, d(s(o)("operationFailed")), 1))
                          : f.value && !_.value
                            ? (l(), i("div", Re, d(s(o)("operationFailed")), 1))
                            : (l(),
                              i(
                                C,
                                { key: 3 },
                                [
                                  D("div", Ve, [
                                    f.value
                                      ? (l(),
                                        i(
                                          C,
                                          { key: 0 },
                                          [
                                            w(
                                              d(
                                                s(o)("shareMeetingHint", {
                                                  name:
                                                    ((t = _.value) == null
                                                      ? void 0
                                                      : t.meetingName) ||
                                                    ((n = _.value) == null
                                                      ? void 0
                                                      : n.roomID),
                                                }),
                                              ),
                                              1,
                                            ),
                                          ],
                                          64,
                                        ))
                                      : p.value
                                        ? (l(),
                                          i(
                                            C,
                                            { key: 1 },
                                            [
                                              w(
                                                d(
                                                  s(o)("recommendCardHint", {
                                                    name:
                                                      ((u = m.value) == null
                                                        ? void 0
                                                        : u.nickname) ||
                                                      ((h = m.value) == null
                                                        ? void 0
                                                        : h.userID),
                                                  }),
                                                ),
                                                1,
                                              ),
                                            ],
                                            64,
                                          ))
                                        : (l(),
                                          i(
                                            C,
                                            { key: 2 },
                                            [
                                              w(
                                                d(
                                                  s(o)("forwardMessageCount", {
                                                    n: k.value.length,
                                                  }),
                                                ) + " ",
                                                1,
                                              ),
                                              k.value.length > 1
                                                ? (l(),
                                                  i(
                                                    "span",
                                                    Ne,
                                                    d(s(o)("mergeForward")),
                                                    1,
                                                  ))
                                                : T("", !0),
                                            ],
                                            64,
                                          )),
                                  ]),
                                  p.value || f.value || k.value.length > 1
                                    ? (l(),
                                      i("div", $e, [
                                        c(
                                          s(he),
                                          {
                                            lines: "none",
                                            class: "remark-item",
                                          },
                                          {
                                            default: g(() => [
                                              c(
                                                s(Ie),
                                                {
                                                  modelValue: M.value,
                                                  "onUpdate:modelValue":
                                                    a[2] ||
                                                    (a[2] = (r) =>
                                                      (M.value = r)),
                                                  label: s(o)("forwardRemark"),
                                                  "label-placement": "stacked",
                                                  placeholder: s(o)(
                                                    "forwardRemarkOptional",
                                                  ),
                                                  maxlength: 100,
                                                },
                                                null,
                                                8,
                                                [
                                                  "modelValue",
                                                  "label",
                                                  "placeholder",
                                                ],
                                              ),
                                            ]),
                                            _: 1,
                                          },
                                        ),
                                      ]))
                                    : T("", !0),
                                  R.value === "friend"
                                    ? (l(),
                                      i("div", Ue, [
                                        (l(!0),
                                        i(
                                          C,
                                          null,
                                          q(
                                            U.value,
                                            (r) => (
                                              l(),
                                              i(
                                                "div",
                                                {
                                                  key: r.userID,
                                                  class: "row",
                                                  onClick: (N) => H(r),
                                                },
                                                [
                                                  c(
                                                    s(E),
                                                    {
                                                      class: "check",
                                                      checked: x(
                                                        "user",
                                                        r.userID,
                                                      ),
                                                      onClick:
                                                        a[3] ||
                                                        (a[3] = W(() => {}, [
                                                          "stop",
                                                        ])),
                                                      onIonChange: (N) => H(r),
                                                    },
                                                    null,
                                                    8,
                                                    ["checked", "onIonChange"],
                                                  ),
                                                  D("div", He, [
                                                    r.faceURL
                                                      ? (l(),
                                                        i(
                                                          "img",
                                                          {
                                                            key: 0,
                                                            src: r.faceURL,
                                                            alt: "",
                                                          },
                                                          null,
                                                          8,
                                                          Pe,
                                                        ))
                                                      : (l(),
                                                        i(
                                                          "span",
                                                          je,
                                                          d(
                                                            (
                                                              r.remark ||
                                                              r.nickname ||
                                                              "?"
                                                            ).slice(0, 1),
                                                          ),
                                                          1,
                                                        )),
                                                  ]),
                                                  D(
                                                    "div",
                                                    Oe,
                                                    d(
                                                      r.remark ||
                                                        r.nickname ||
                                                        r.userID,
                                                    ),
                                                    1,
                                                  ),
                                                ],
                                                8,
                                                Ge,
                                              )
                                            ),
                                          ),
                                          128,
                                        )),
                                        U.value.length
                                          ? T("", !0)
                                          : (l(),
                                            i(
                                              "div",
                                              ze,
                                              d(s(o)("noFriends")),
                                              1,
                                            )),
                                      ]))
                                    : (l(),
                                      i("div", qe, [
                                        (l(!0),
                                        i(
                                          C,
                                          null,
                                          q(
                                            G.value,
                                            (r) => (
                                              l(),
                                              i(
                                                "div",
                                                {
                                                  key: r.groupID,
                                                  class: "row",
                                                  onClick: (N) => P(r),
                                                },
                                                [
                                                  c(
                                                    s(E),
                                                    {
                                                      class: "check",
                                                      checked: x(
                                                        "group",
                                                        r.groupID,
                                                      ),
                                                      onClick:
                                                        a[4] ||
                                                        (a[4] = W(() => {}, [
                                                          "stop",
                                                        ])),
                                                      onIonChange: (N) => P(r),
                                                    },
                                                    null,
                                                    8,
                                                    ["checked", "onIonChange"],
                                                  ),
                                                  D("div", We, [
                                                    r.faceURL
                                                      ? (l(),
                                                        i(
                                                          "img",
                                                          {
                                                            key: 0,
                                                            src: r.faceURL,
                                                            alt: "",
                                                          },
                                                          null,
                                                          8,
                                                          Ae,
                                                        ))
                                                      : (l(),
                                                        i(
                                                          "span",
                                                          Je,
                                                          d(
                                                            (
                                                              r.groupName || "?"
                                                            ).slice(0, 1),
                                                          ),
                                                          1,
                                                        )),
                                                  ]),
                                                  D(
                                                    "div",
                                                    Ke,
                                                    d(r.groupName || r.groupID),
                                                    1,
                                                  ),
                                                ],
                                                8,
                                                Ee,
                                              )
                                            ),
                                          ),
                                          128,
                                        )),
                                        G.value.length
                                          ? T("", !0)
                                          : (l(),
                                            i(
                                              "div",
                                              Qe,
                                              d(s(o)("noGroups")),
                                              1,
                                            )),
                                      ])),
                                ],
                                64,
                              )),
                    ];
                  }),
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
  sa = Le(Ye, [["__scopeId", "data-v-6ff0e54d"]]);
export { sa as default };
