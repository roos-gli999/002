import {
  aj as N,
  bB as E,
  r as i,
  q as A,
  E as U,
  $ as l,
  a,
  D as j,
  bN as q,
  I as F,
  bA as _,
  z as Q,
  b as r,
  s as o,
  ae as z,
  af as D,
  ag as K,
  ah as G,
  ai as J,
  A as O,
  t as u,
  bP as W,
  a2 as X,
  c as d,
  F as Y,
  B as Z,
  d as C,
  bQ as ee,
  aC as se,
  f as ae,
  a1 as te,
  l as oe,
  m as ne,
  aA as le,
} from "./index-0evPGM2y.js";
import { _ as re } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ce = { key: 0, class: "empty sub-text" },
  ie = { key: 1, class: "empty sub-text" },
  ue = { key: 2, class: "list" },
  de = ["onClick"],
  ve = { class: "name" },
  fe = ["innerHTML"],
  pe = { class: "time sub-text" },
  he = {
    __name: "ExpandChatHistoryPage",
    setup(ge) {
      const { t: c } = ne(),
        T = j(),
        L = Q(),
        I = N(),
        w = E(),
        v = decodeURIComponent(String(T.params.conversationID || "")),
        p = i(String(T.query.keyword || "")),
        n = i([]),
        y = i(!1),
        h = i(!1),
        M = i(1),
        g = i(!1),
        B = oe(() => {
          const e = I.conversationList.find((t) => t.conversationID === v);
          return e ? le(e) : c("sectionChatHistory");
        }),
        S = (e) =>
          String(e || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;"),
        H = (e) => {
          const t = S(e),
            s = p.value.trim();
          if (!s) return t;
          const f = new RegExp(
            `(${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
            "ig",
          );
          return t.replace(f, '<span class="hl">$1</span>');
        },
        m = async (e = !1) => {
          var s, f;
          const t = p.value.trim();
          if (!t) {
            n.value = [];
            return;
          }
          e ? (h.value = !0) : (y.value = !0);
          try {
            if (w) {
              if (e) return;
              const $ = await q(v, t);
              ((M.value = 1), (g.value = !1), (n.value = $));
              return;
            }
            const b = e ? M.value + 1 : 1,
              { data: x } = await F.searchLocalMessages({
                conversationID: v,
                keywordList: [t],
                keywordListMatchType: 0,
                senderUserIDList: [],
                messageTypeList: [
                  _.TextMessage,
                  _.AtTextMessage,
                  _.QuoteMessage,
                  _.FileMessage,
                ],
                searchTimePosition: 0,
                searchTimePeriod: 0,
                pageIndex: b,
                count: 30,
              }),
              k =
                ((f =
                  (s = x == null ? void 0 : x.searchResultItems) == null
                    ? void 0
                    : s[0]) == null
                  ? void 0
                  : f.messageList) || [];
            ((M.value = b),
              (g.value = k.length >= 30),
              (n.value = e ? [...n.value, ...k] : k));
          } catch {
            e || (n.value = []);
          } finally {
            ((y.value = !1), (h.value = !1));
          }
        },
        P = () => void m(!1),
        R = () => {
          !g.value || h.value || m(!0);
        },
        V = (e) => {
          const t = I.conversationList.find((s) => s.conversationID === v);
          (t && I.setCurrentConversation(t),
            L.push({
              path: `/chat/${encodeURIComponent(v)}`,
              query:
                e != null && e.clientMsgID
                  ? { focusMsgID: e.clientMsgID }
                  : void 0,
            }));
        };
      return (
        A(() => void m(!1)),
        (e, t) => (
          r(),
          U(a(te), null, {
            default: l(() => [
              o(
                a(z),
                { class: "ion-no-border" },
                {
                  default: l(() => [
                    o(a(D), null, {
                      default: l(() => [
                        o(
                          a(K),
                          { slot: "start" },
                          {
                            default: l(() => [
                              o(a(G), { "default-href": "/search", text: "" }),
                            ]),
                            _: 1,
                          },
                        ),
                        o(a(J), null, {
                          default: l(() => [O(u(B.value), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    o(a(D), null, {
                      default: l(() => [
                        o(
                          a(W),
                          {
                            modelValue: p.value,
                            "onUpdate:modelValue":
                              t[0] || (t[0] = (s) => (p.value = s)),
                            placeholder: a(c)("searchTextMessages"),
                            debounce: 250,
                            onIonInput: P,
                          },
                          null,
                          8,
                          ["modelValue", "placeholder"],
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              o(
                a(X),
                { class: "page-bg" },
                {
                  default: l(() => [
                    y.value
                      ? (r(), d("div", ce, u(a(c)("searching")), 1))
                      : n.value.length
                        ? (r(),
                          d("div", ue, [
                            (r(!0),
                            d(
                              Y,
                              null,
                              Z(
                                n.value,
                                (s) => (
                                  r(),
                                  d(
                                    "div",
                                    {
                                      key: s.clientMsgID,
                                      class: "item",
                                      onClick: (f) => V(s),
                                    },
                                    [
                                      C(
                                        "div",
                                        ve,
                                        u(s.senderNickname || s.sendID),
                                        1,
                                      ),
                                      C(
                                        "div",
                                        {
                                          class: "content",
                                          innerHTML: H(a(ee)(s)),
                                        },
                                        null,
                                        8,
                                        fe,
                                      ),
                                      C("div", pe, u(a(se)(s.sendTime)), 1),
                                    ],
                                    8,
                                    de,
                                  )
                                ),
                              ),
                              128,
                            )),
                            g.value
                              ? (r(),
                                d(
                                  "div",
                                  {
                                    key: 0,
                                    class: "load-more sub-text",
                                    onClick: R,
                                  },
                                  u(
                                    h.value
                                      ? a(c)("loading")
                                      : a(c)("loadMore"),
                                  ),
                                  1,
                                ))
                              : ae("", !0),
                          ]))
                        : (r(), d("div", ie, u(a(c)("noResults")), 1)),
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
  ye = re(he, [["__scopeId", "data-v-5ea16908"]]);
export { ye as default };
