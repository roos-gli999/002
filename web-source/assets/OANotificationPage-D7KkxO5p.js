import {
  aj as B,
  q as F,
  I as m,
  bz as C,
  o as P,
  E as q,
  $ as u,
  a as o,
  D as V,
  bA as D,
  r as y,
  b as n,
  s as d,
  ae as H,
  af as j,
  ag as z,
  ah as J,
  ai as K,
  A as $,
  t as r,
  a2 as G,
  c as i,
  F as Q,
  B as W,
  d as f,
  f as p,
  a1 as X,
  l as x,
  m as Y,
  aC as Z,
} from "./index-0evPGM2y.js";
import { _ as ee } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const te = { key: 0, class: "empty sub-text" },
  ae = { key: 1, class: "empty sub-text" },
  se = { key: 2, class: "list" },
  oe = { class: "time sub-text" },
  ne = { class: "card" },
  ie = { class: "head" },
  re = { class: "app-avatar sm" },
  le = ["src"],
  ce = { key: 1 },
  ue = { class: "name" },
  de = { class: "text" },
  fe = ["src"],
  ve = { key: 1, class: "file-row sub-text" },
  _e = { key: 2, class: "file-row sub-text" },
  pe = ["href"],
  me = {
    __name: "OANotificationPage",
    setup(ye) {
      const { t: l } = Y(),
        w = V(),
        h = B(),
        v = decodeURIComponent(String(w.params.conversationID || "")),
        c = y([]),
        _ = y(!1),
        g = y(!0),
        N = y(0),
        I = x(() => {
          var e;
          return ((e = h.currentConversation) == null
            ? void 0
            : e.conversationID) === v
            ? h.currentConversation
            : h.conversationList.find((s) => s.conversationID === v);
        }),
        O = x(() => {
          var e, s;
          return (
            ((e = I.value) == null ? void 0 : e.showName) ||
            ((s = I.value) == null ? void 0 : s.userID) ||
            l("oaNotification")
          );
        }),
        U = (e) => {
          var s;
          try {
            const t =
                (s = e == null ? void 0 : e.notificationElem) == null
                  ? void 0
                  : s.detail,
              a = typeof t == "string" ? JSON.parse(t) : t || {};
            return {
              notificationName: a.notificationName || "",
              notificationFaceURL: a.notificationFaceURL || "",
              text: a.text || "",
              externalUrl: a.externalUrl || "",
              mixType: Number(a.mixType || 0),
              pictureElem: a.pictureElem,
              fileElem: a.fileElem,
              videoElem: a.videoElem,
            };
          } catch {
            return { notificationName: "", text: "", mixType: 0 };
          }
        },
        R = x(() =>
          [...c.value]
            .filter((e) => Number(e.contentType) === D.OANotification)
            .map((e) => ({ ...e, oa: U(e) }))
            .reverse(),
        ),
        b = (e) => {
          var s, t, a, A, E, M;
          return (
            ((t =
              (s = e == null ? void 0 : e.pictureElem) == null
                ? void 0
                : s.sourcePicture) == null
              ? void 0
              : t.url) ||
            ((A =
              (a = e == null ? void 0 : e.pictureElem) == null
                ? void 0
                : a.bigPicture) == null
              ? void 0
              : A.url) ||
            ((M =
              (E = e == null ? void 0 : e.pictureElem) == null
                ? void 0
                : E.snapshotPicture) == null
              ? void 0
              : M.url) ||
            ""
          );
        },
        L = (e) => Z(e),
        k = async (e = !1) => {
          var s;
          if (!_.value) {
            _.value = !0;
            try {
              const { data: t } = await m.getAdvancedHistoryMessageList({
                  conversationID: v,
                  count: 40,
                  startClientMsgID:
                    (e &&
                      ((s = c.value[0]) == null ? void 0 : s.clientMsgID)) ||
                    "",
                  lastMinSeq: e ? N.value : 0,
                }),
                a = (t == null ? void 0 : t.messageList) || [];
              ((N.value = (t == null ? void 0 : t.lastMinSeq) || 0),
                e ? (c.value = [...a, ...c.value]) : (c.value = a),
                (g.value = a.length >= 40));
              try {
                await m.markConversationMessageAsRead(v);
              } catch {}
            } catch (t) {
              console.warn("[OA] load failed", t);
            } finally {
              _.value = !1;
            }
          }
        },
        S = () => {
          g.value && k(!0);
        },
        T = ({ data: e } = {}) => {
          const t = (Array.isArray(e) ? e : e ? [e] : []).filter(
            (a) =>
              (a == null ? void 0 : a.conversationID) === v &&
              Number(a.contentType) === D.OANotification,
          );
          t.length && (c.value = [...c.value, ...t]);
        };
      return (
        F(() => {
          (m.on(C.OnRecvNewMessages, T), k(!1));
        }),
        P(() => {
          m.off(C.OnRecvNewMessages, T);
        }),
        (e, s) => (
          n(),
          q(o(X), null, {
            default: u(() => [
              d(
                o(H),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    d(o(j), null, {
                      default: u(() => [
                        d(
                          o(z),
                          { slot: "start" },
                          {
                            default: u(() => [
                              d(o(J), {
                                "default-href": "/tabs/conversation",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        d(o(K), null, {
                          default: u(() => [$(r(O.value), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              d(
                o(G),
                { class: "page-bg" },
                {
                  default: u(() => [
                    _.value && !c.value.length
                      ? (n(), i("div", te, r(o(l)("loading")), 1))
                      : c.value.length
                        ? (n(),
                          i("div", se, [
                            (n(!0),
                            i(
                              Q,
                              null,
                              W(R.value, (t) => {
                                var a;
                                return (
                                  n(),
                                  i(
                                    "div",
                                    { key: t.clientMsgID, class: "oa-item" },
                                    [
                                      f("div", oe, r(L(t.sendTime)), 1),
                                      f("div", ne, [
                                        f("div", ie, [
                                          f("div", re, [
                                            t.oa.notificationFaceURL
                                              ? (n(),
                                                i(
                                                  "img",
                                                  {
                                                    key: 0,
                                                    src: t.oa
                                                      .notificationFaceURL,
                                                  },
                                                  null,
                                                  8,
                                                  le,
                                                ))
                                              : (n(),
                                                i(
                                                  "span",
                                                  ce,
                                                  r(
                                                    (
                                                      t.oa.notificationName ||
                                                      "OA"
                                                    ).slice(0, 1),
                                                  ),
                                                  1,
                                                )),
                                          ]),
                                          f(
                                            "div",
                                            ue,
                                            r(
                                              t.oa.notificationName ||
                                                o(l)("oaNotification"),
                                            ),
                                            1,
                                          ),
                                        ]),
                                        f("div", de, r(t.oa.text || ""), 1),
                                        t.oa.mixType === 1 && b(t.oa)
                                          ? (n(),
                                            i(
                                              "img",
                                              {
                                                key: 0,
                                                class: "media",
                                                src: b(t.oa),
                                                alt: "",
                                              },
                                              null,
                                              8,
                                              fe,
                                            ))
                                          : p("", !0),
                                        t.oa.mixType === 2
                                          ? (n(),
                                            i("div", ve, r(o(l)("video")), 1))
                                          : p("", !0),
                                        t.oa.mixType === 3
                                          ? (n(),
                                            i(
                                              "div",
                                              _e,
                                              r(
                                                ((a = t.oa.fileElem) == null
                                                  ? void 0
                                                  : a.fileName) || o(l)("file"),
                                              ),
                                              1,
                                            ))
                                          : p("", !0),
                                        t.oa.externalUrl
                                          ? (n(),
                                            i(
                                              "a",
                                              {
                                                key: 3,
                                                class: "link",
                                                href: t.oa.externalUrl,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                              },
                                              r(o(l)("viewDetails")),
                                              9,
                                              pe,
                                            ))
                                          : p("", !0),
                                      ]),
                                    ],
                                  )
                                );
                              }),
                              128,
                            )),
                          ]))
                        : (n(), i("div", ae, r(o(l)("noOANotifications")), 1)),
                    g.value
                      ? (n(),
                        i(
                          "div",
                          { key: 3, class: "load-more sub-text", onClick: S },
                          r(_.value ? o(l)("loading") : o(l)("loadMore")),
                          1,
                        ))
                      : p("", !0),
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
  xe = ee(me, [["__scopeId", "data-v-251a4f2a"]]);
export { xe as default };
