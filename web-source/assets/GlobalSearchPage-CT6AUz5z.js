import {
  aj as O,
  ak as Z,
  q as J,
  j as P,
  E as W,
  $ as x,
  a as i,
  r as C,
  z as X,
  b as a,
  s as p,
  ae as Y,
  af as ee,
  d as n,
  e as se,
  a3 as te,
  c as o,
  f as u,
  t as c,
  a2 as ae,
  F as f,
  B as R,
  aA as M,
  aE as q,
  n as oe,
  a1 as ne,
  m as re,
  bN as ce,
  bQ as ie,
  aC as le,
} from "./index-0evPGM2y.js";
import { A as S } from "./AppIcon-dDZGc5Lv.js";
import { g as ue } from "./pinyinLetter-CTNyEfmE.js";
import { _ as de } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ve = { class: "header-row" },
  he = { class: "search-box" },
  _e = ["placeholder"],
  me = { key: 0, class: "empty-state" },
  pe = { class: "empty-text" },
  fe = { key: 1, class: "results" },
  ye = { class: "sec-title" },
  ge = ["onClick"],
  ke = { class: "avatar" },
  Ce = ["src"],
  Ie = { key: 1 },
  we = { class: "meta" },
  be = { class: "name" },
  Le = { key: 0, class: "sub" },
  De = { class: "sec-title" },
  xe = ["onClick"],
  Re = { class: "avatar" },
  Me = ["src"],
  Se = { key: 1 },
  Te = { class: "meta" },
  Ne = { class: "name-row" },
  Ue = { class: "name" },
  $e = { key: 0, class: "emoji" },
  Ee = { key: 0, class: "sub" },
  Pe = { class: "sec-title" },
  qe = ["onClick"],
  ze = { class: "avatar" },
  Be = ["src"],
  je = { key: 1 },
  Ae = { class: "meta" },
  Fe = { class: "name-row" },
  Ve = { class: "name" },
  He = { key: 0, class: "time" },
  Ge = { class: "msg-preview" },
  Qe = { key: 0, class: "sender" },
  Ke = { key: 3, class: "empty-state compact" },
  Oe = { class: "empty-text" },
  Ze = {
    __name: "GlobalSearchPage",
    setup(Je) {
      const { t: _ } = re(),
        I = X(),
        w = O(),
        b = Z(),
        T = C(null),
        v = C(""),
        y = C([]),
        g = C([]),
        k = C([]),
        L = C(!1);
      let D = "",
        U = null;
      const N = (s) => s.remark || s.nickname || s.userID || "",
        z = (s = "") =>
          String(s)
            .split("")
            .map((t) =>
              /[A-Za-z]/.test(t)
                ? t.toLowerCase()
                : /[\u4e00-\u9fff]/.test(t)
                  ? ue(t).toLowerCase()
                  : "",
            )
            .join(""),
        m = (s, t) => {
          const e = String(s || "").toLowerCase(),
            r = String(t || "")
              .toLowerCase()
              .trim();
          return r ? (e.includes(r) ? !0 : z(s).includes(r)) : !1;
        },
        B = (s, t) => {
          const e = String(s || ""),
            r = String(t || "").trim();
          if (!r) return [{ text: e, hit: !1 }];
          const h = e.toLowerCase().indexOf(r.toLowerCase());
          return h < 0
            ? [{ text: e, hit: !1 }]
            : [
                { text: e.slice(0, h), hit: !1 },
                { text: e.slice(h, h + r.length), hit: !0 },
                { text: e.slice(h + r.length), hit: !1 },
              ].filter((d) => d.text);
        },
        j = (s) => {
          const t = s.trim().toLowerCase();
          if (!t) {
            ((y.value = []), (g.value = []));
            return;
          }
          ((y.value = w.conversationList
            .filter((e) => {
              const r = M(e);
              return m(r, t) || m(e.userID, t) || m(e.groupID, t);
            })
            .slice(0, 5)),
            (g.value = b.friendList
              .filter((e) => {
                const r = N(e);
                return (
                  m(r, t) || m(e.username, t) || m(e.bio, t) || m(e.userID, t)
                );
              })
              .slice(0, 5)));
        },
        A = async (s) => {
          const t = s.trim();
          if (!t) {
            ((k.value = []), (D = ""));
            return;
          }
          if (t !== D) {
            ((D = t), (L.value = !0));
            try {
              const e = w.conversationList.slice(0, 40),
                r = await Promise.all(
                  e.map(async (l) =>
                    (await ce(l.conversationID, t).catch(() => []))
                      .slice(0, 8)
                      .map((d) => {
                        var E;
                        const $ =
                          ie(d) ||
                          ((E = d.textElem) == null ? void 0 : E.content) ||
                          "";
                        return {
                          key: `${l.conversationID}_${d.clientMsgID}`,
                          conversationID: l.conversationID,
                          clientMsgID: d.clientMsgID,
                          showName: M(l),
                          faceURL: l.faceURL || "",
                          senderName: d.senderNickname || "",
                          preview: $,
                          parts: B($, t),
                          timeStr: le(d.sendTime),
                          sendTime: d.sendTime || 0,
                        };
                      }),
                  ),
                );
              if (v.value.trim() !== t) return;
              k.value = r
                .flat()
                .sort((l, h) => (h.sendTime || 0) - (l.sendTime || 0))
                .slice(0, 50);
            } finally {
              v.value.trim() === t && (L.value = !1);
            }
          }
        },
        F = () => {
          const s = v.value;
          (j(s),
            clearTimeout(U),
            (U = setTimeout(() => {
              A(s);
            }, 280)));
        },
        V = () => {
          ((v.value = ""),
            (y.value = []),
            (g.value = []),
            (k.value = []),
            (D = ""),
            (L.value = !1),
            P(() => {
              var s;
              return (s = T.value) == null ? void 0 : s.focus();
            }));
        },
        H = () => {
          window.history.length > 1
            ? I.back()
            : I.replace("/tabs/conversation");
        },
        G = (s) => {
          (w.setCurrentConversation(s),
            I.replace(`/chat/${encodeURIComponent(s.conversationID)}`));
        },
        Q = (s) => {
          I.push(`/user/${encodeURIComponent(s.userID)}`);
        },
        K = (s) => {
          if (!(s != null && s.conversationID)) return;
          const t = w.conversationList.find(
            (e) => e.conversationID === s.conversationID,
          );
          (t && w.setCurrentConversation(t),
            I.replace({
              path: `/chat/${encodeURIComponent(s.conversationID)}`,
              query: s.clientMsgID ? { focusMsgID: s.clientMsgID } : void 0,
            }));
        };
      return (
        J(async () => {
          var s, t;
          (b.friendList.length ||
            (s = b.getFriendListByReq) == null ||
            s.call(b).catch(() => {}),
            await P(),
            (t = T.value) == null || t.focus());
        }),
        (s, t) => (
          a(),
          W(i(ne), null, {
            default: x(() => [
              p(
                i(Y),
                { class: "ion-no-border" },
                {
                  default: x(() => [
                    p(
                      i(ee),
                      { class: "search-toolbar" },
                      {
                        default: x(() => [
                          n("div", ve, [
                            n("div", he, [
                              p(S, {
                                name: "search",
                                size: 20,
                                color: "#8E8E93",
                              }),
                              se(
                                n(
                                  "input",
                                  {
                                    ref_key: "inputRef",
                                    ref: T,
                                    "onUpdate:modelValue":
                                      t[0] || (t[0] = (e) => (v.value = e)),
                                    class: "search-input",
                                    type: "search",
                                    enterkeyhint: "search",
                                    placeholder: i(_)("search"),
                                    onInput: F,
                                  },
                                  null,
                                  40,
                                  _e,
                                ),
                                [[te, v.value]],
                              ),
                              v.value
                                ? (a(),
                                  o(
                                    "button",
                                    {
                                      key: 0,
                                      type: "button",
                                      class: "clear-btn",
                                      "aria-label": "clear",
                                      onClick: V,
                                    },
                                    [
                                      p(S, {
                                        name: "close",
                                        size: 18,
                                        color: "#8E8E93",
                                      }),
                                    ],
                                  ))
                                : u("", !0),
                            ]),
                            n(
                              "button",
                              {
                                type: "button",
                                class: "cancel-btn",
                                onClick: H,
                              },
                              c(i(_)("cancel")),
                              1,
                            ),
                          ]),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                  _: 1,
                },
              ),
              p(
                i(ae),
                { class: "page-bg", "force-overscroll": !1 },
                {
                  default: x(() => [
                    v.value.trim()
                      ? (a(),
                        o("div", fe, [
                          y.value.length
                            ? (a(),
                              o(
                                f,
                                { key: 0 },
                                [
                                  n("div", ye, c(i(_)("tabMessages")), 1),
                                  (a(!0),
                                  o(
                                    f,
                                    null,
                                    R(
                                      y.value,
                                      (e) => (
                                        a(),
                                        o(
                                          "div",
                                          {
                                            key: e.conversationID,
                                            class: "result-row",
                                            onClick: (r) => G(e),
                                          },
                                          [
                                            n("div", ke, [
                                              e.faceURL
                                                ? (a(),
                                                  o(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: e.faceURL,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    Ce,
                                                  ))
                                                : (a(),
                                                  o(
                                                    "span",
                                                    Ie,
                                                    c(
                                                      (i(M)(e) || "?").slice(
                                                        0,
                                                        1,
                                                      ),
                                                    ),
                                                    1,
                                                  )),
                                            ]),
                                            n("div", we, [
                                              n("div", be, c(i(M)(e)), 1),
                                              i(q)(e)
                                                ? (a(),
                                                  o("div", Le, c(i(q)(e)), 1))
                                                : u("", !0),
                                            ]),
                                          ],
                                          8,
                                          ge,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                                64,
                              ))
                            : u("", !0),
                          g.value.length
                            ? (a(),
                              o(
                                f,
                                { key: 1 },
                                [
                                  n("div", De, c(i(_)("tabContacts")), 1),
                                  (a(!0),
                                  o(
                                    f,
                                    null,
                                    R(
                                      g.value,
                                      (e) => (
                                        a(),
                                        o(
                                          "div",
                                          {
                                            key: e.userID,
                                            class: "result-row",
                                            onClick: (r) => Q(e),
                                          },
                                          [
                                            n("div", Re, [
                                              e.faceURL
                                                ? (a(),
                                                  o(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: e.faceURL,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    Me,
                                                  ))
                                                : (a(),
                                                  o(
                                                    "span",
                                                    Se,
                                                    c(N(e).slice(0, 1)),
                                                    1,
                                                  )),
                                            ]),
                                            n("div", Te, [
                                              n("div", Ne, [
                                                n("span", Ue, c(N(e)), 1),
                                                e.emojiAvatar
                                                  ? (a(),
                                                    o(
                                                      "span",
                                                      $e,
                                                      c(e.emojiAvatar),
                                                      1,
                                                    ))
                                                  : u("", !0),
                                              ]),
                                              e.username
                                                ? (a(),
                                                  o(
                                                    "div",
                                                    Ee,
                                                    "@" + c(e.username),
                                                    1,
                                                  ))
                                                : u("", !0),
                                            ]),
                                          ],
                                          8,
                                          xe,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                                64,
                              ))
                            : u("", !0),
                          k.value.length
                            ? (a(),
                              o(
                                f,
                                { key: 2 },
                                [
                                  n(
                                    "div",
                                    Pe,
                                    c(i(_)("sectionChatHistory")),
                                    1,
                                  ),
                                  (a(!0),
                                  o(
                                    f,
                                    null,
                                    R(
                                      k.value,
                                      (e) => (
                                        a(),
                                        o(
                                          "div",
                                          {
                                            key: e.key,
                                            class: "result-row msg",
                                            onClick: (r) => K(e),
                                          },
                                          [
                                            n("div", ze, [
                                              e.faceURL
                                                ? (a(),
                                                  o(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: e.faceURL,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    Be,
                                                  ))
                                                : (a(),
                                                  o(
                                                    "span",
                                                    je,
                                                    c(
                                                      (e.showName || "?").slice(
                                                        0,
                                                        1,
                                                      ),
                                                    ),
                                                    1,
                                                  )),
                                            ]),
                                            n("div", Ae, [
                                              n("div", Fe, [
                                                n("span", Ve, c(e.showName), 1),
                                                e.timeStr
                                                  ? (a(),
                                                    o(
                                                      "span",
                                                      He,
                                                      c(e.timeStr),
                                                      1,
                                                    ))
                                                  : u("", !0),
                                              ]),
                                              n("div", Ge, [
                                                e.senderName
                                                  ? (a(),
                                                    o(
                                                      "span",
                                                      Qe,
                                                      c(e.senderName) + ": ",
                                                      1,
                                                    ))
                                                  : u("", !0),
                                                (a(!0),
                                                o(
                                                  f,
                                                  null,
                                                  R(
                                                    e.parts,
                                                    (r, l) => (
                                                      a(),
                                                      o(
                                                        "span",
                                                        {
                                                          key: l,
                                                          class: oe({
                                                            hit: r.hit,
                                                          }),
                                                        },
                                                        c(r.text),
                                                        3,
                                                      )
                                                    ),
                                                  ),
                                                  128,
                                                )),
                                              ]),
                                            ]),
                                          ],
                                          8,
                                          qe,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                                64,
                              ))
                            : u("", !0),
                          !y.value.length &&
                          !g.value.length &&
                          !k.value.length &&
                          !L.value
                            ? (a(),
                              o("div", Ke, [
                                p(S, {
                                  name: "search",
                                  size: 48,
                                  color: "rgba(0,0,0,0.08)",
                                }),
                                n("p", Oe, c(i(_)("noSearchResults")), 1),
                              ]))
                            : u("", !0),
                        ]))
                      : (a(),
                        o("div", me, [
                          p(S, {
                            name: "search",
                            size: 64,
                            color: "rgba(0,0,0,0.08)",
                          }),
                          n("p", pe, c(i(_)("searchChatsContactsMessages")), 1),
                        ])),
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
  ss = de(Ze, [["__scopeId", "data-v-2f5a8874"]]);
export { ss as default };
