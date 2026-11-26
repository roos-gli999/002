import {
  q as C,
  I as _,
  bz as k,
  o as N,
  E as P,
  $ as a,
  a as e,
  D as T,
  r as g,
  b as l,
  s as t,
  ae as U,
  af as D,
  ag as V,
  ah as q,
  ai as w,
  A as m,
  t as n,
  c1 as E,
  c2 as L,
  c3 as B,
  a2 as F,
  c as r,
  f as H,
  F as O,
  B as $,
  d as M,
  a1 as z,
  l as x,
  m as A,
} from "./index-0evPGM2y.js";
import { _ as K } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const j = { key: 0, class: "empty sub-text" },
  J = { key: 1, class: "empty sub-text" },
  Q = { class: "app-avatar sm" },
  W = ["src"],
  X = { key: 1 },
  Y = { class: "name" },
  Z = {
    __name: "GroupReadListPage",
    setup(ee) {
      const { t: c } = A(),
        R = T(),
        u = String(R.query.conversationID || ""),
        i = String(R.query.clientMsgID || ""),
        G = x(() =>
          u ? `/chat/${encodeURIComponent(u)}` : "/tabs/conversation",
        ),
        p = g(0),
        I = g(!1),
        f = g([]),
        v = g([]),
        h = x(() => (p.value === 0 ? v.value : f.value)),
        S = (o) => {
          p.value = Number(o.detail.value) || 0;
        },
        b = async () => {
          if (!(!u || !i)) {
            I.value = !0;
            try {
              const [o, d] = await Promise.all([
                _.getGroupMessageReaderList({
                  conversationID: u,
                  clientMsgID: i,
                  filter: 0,
                  offset: 0,
                  count: 1e5,
                }),
                _.getGroupMessageReaderList({
                  conversationID: u,
                  clientMsgID: i,
                  filter: 1,
                  offset: 0,
                  count: 1e5,
                }),
              ]);
              ((f.value = o.data || []), (v.value = d.data || []));
            } catch {
              ((f.value = []), (v.value = []));
            } finally {
              I.value = !1;
            }
          }
        },
        y = ({ data: o } = {}) => {
          if (!o || o.conversationID !== u) return;
          (o.groupMessageReadInfo || []).some((s) => s.clientMsgID === i) &&
            b();
        };
      return (
        C(() => {
          (b(), _.on(k.OnRecvGroupReadReceipt, y));
        }),
        N(() => {
          _.off(k.OnRecvGroupReadReceipt, y);
        }),
        (o, d) => (
          l(),
          P(e(z), null, {
            default: a(() => [
              t(
                e(U),
                { class: "ion-no-border" },
                {
                  default: a(() => [
                    t(e(D), null, {
                      default: a(() => [
                        t(
                          e(V),
                          { slot: "start" },
                          {
                            default: a(() => [
                              t(
                                e(q),
                                { "default-href": G.value, text: "" },
                                null,
                                8,
                                ["default-href"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        t(e(w), null, {
                          default: a(() => [m(n(e(c)("messageRead")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    t(e(D), null, {
                      default: a(() => [
                        t(
                          e(E),
                          {
                            value: String(p.value),
                            onIonChange: d[0] || (d[0] = (s) => S(s)),
                          },
                          {
                            default: a(() => [
                              t(
                                e(L),
                                { value: "0" },
                                {
                                  default: a(() => [
                                    t(e(B), null, {
                                      default: a(() => [
                                        m(
                                          n(e(c)("unread")) +
                                            " " +
                                            n(v.value.length),
                                          1,
                                        ),
                                      ]),
                                      _: 1,
                                    }),
                                  ]),
                                  _: 1,
                                },
                              ),
                              t(
                                e(L),
                                { value: "1" },
                                {
                                  default: a(() => [
                                    t(e(B), null, {
                                      default: a(() => [
                                        m(
                                          n(e(c)("read")) +
                                            " " +
                                            n(f.value.length),
                                          1,
                                        ),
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
                          ["value"],
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              t(
                e(F),
                { class: "page-bg" },
                {
                  default: a(() => [
                    I.value
                      ? (l(), r("div", j, n(e(c)("loading")), 1))
                      : h.value.length
                        ? H("", !0)
                        : (l(), r("div", J, n(e(c)("noMembers")), 1)),
                    (l(!0),
                    r(
                      O,
                      null,
                      $(
                        h.value,
                        (s) => (
                          l(),
                          r("div", { key: s.userID, class: "row" }, [
                            M("div", Q, [
                              s.faceURL
                                ? (l(),
                                  r(
                                    "img",
                                    { key: 0, src: s.faceURL },
                                    null,
                                    8,
                                    W,
                                  ))
                                : (l(),
                                  r(
                                    "span",
                                    X,
                                    n(
                                      (s.nickname || s.userID || "?").slice(
                                        0,
                                        1,
                                      ),
                                    ),
                                    1,
                                  )),
                            ]),
                            M("div", Y, n(s.nickname || s.userID), 1),
                          ])
                        ),
                      ),
                      128,
                    )),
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
  se = K(Z, [["__scopeId", "data-v-2c3ef1c7"]]);
export { se as default };
