import {
  ak as B,
  q as T,
  E as L,
  $ as c,
  a as s,
  b as r,
  s as i,
  ae as N,
  af as q,
  ag as D,
  ah as U,
  ai as $,
  A as p,
  t as n,
  a2 as A,
  aw as M,
  ax as S,
  d as l,
  c as d,
  F as v,
  B as k,
  n as E,
  bS as I,
  a1 as z,
  m as P,
  l as m,
  r as V,
  at as j,
} from "./index-0evPGM2y.js";
import { _ as H } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const O = { class: "summary" },
  G = { class: "filters" },
  J = ["onClick"],
  K = { key: 0, class: "list" },
  Q = { class: "app-avatar sm" },
  W = ["src"],
  X = { key: 1 },
  Y = { class: "meta" },
  Z = { class: "name" },
  ee = { class: "sub-text" },
  te = { class: "actions" },
  ae = { key: 1, class: "sub-text" },
  se = { key: 1, class: "empty sub-text" },
  ne = {
    __name: "NewFriendsPage",
    setup(le) {
      const { t: o } = P(),
        u = B(),
        _ = V("all"),
        F = [
          { id: "all", label: "全部" },
          { id: "pending", label: "待处理" },
          { id: "handled", label: "已处理" },
        ],
        f = m(() => {
          const t = [...u.recvFriendApplications];
          return (
            t.sort((a, e) =>
              a.handleResult === 0 && e.handleResult === 0
                ? e.createTime - a.createTime
                : a.handleResult === 0
                  ? -1
                  : e.handleResult === 0
                    ? 1
                    : e.createTime - a.createTime,
            ),
            t
          );
        }),
        h = m(() => {
          const t = f.value.length,
            a = f.value.filter((e) => e.handleResult === 0).length;
          return { all: t, pending: a, handled: t - a };
        }),
        g = m(() =>
          _.value === "pending"
            ? f.value.filter((t) => t.handleResult === 0)
            : _.value === "handled"
              ? f.value.filter((t) => t.handleResult !== 0)
              : f.value,
        ),
        b = (t) =>
          o(t === 1 ? "agreed" : t === -1 ? "declinedStatus" : "handled");
      T(() => void u.getRecvFriendApplicationListByReq());
      const w = async (t) => {
          try {
            await u.getRecvFriendApplicationListByReq();
          } finally {
            t.target.complete();
          }
        },
        y = async (t, a = "danger") => {
          await (
            await j.create({ message: t, duration: 1800, color: a })
          ).present();
        },
        x = async (t) => {
          try {
            await u.acceptFriend(t.fromUserID);
          } catch (a) {
            await y((a == null ? void 0 : a.errMsg) || o("operationFailed"));
          }
        },
        C = async (t) => {
          try {
            await u.refuseFriend(t.fromUserID);
          } catch (a) {
            await y((a == null ? void 0 : a.errMsg) || o("operationFailed"));
          }
        };
      return (t, a) => (
        r(),
        L(s(z), null, {
          default: c(() => [
            i(
              s(N),
              { class: "ion-no-border" },
              {
                default: c(() => [
                  i(s(q), null, {
                    default: c(() => [
                      i(
                        s(D),
                        { slot: "start" },
                        {
                          default: c(() => [
                            i(s(U), {
                              "default-href": "/tabs/contacts",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      i(s($), null, {
                        default: c(() => [p(n(s(o)("newFriends")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            i(
              s(A),
              { class: "page-bg" },
              {
                default: c(() => [
                  i(
                    s(M),
                    {
                      slot: "fixed",
                      onIonRefresh: a[0] || (a[0] = (e) => w(e)),
                    },
                    { default: c(() => [i(s(S))]), _: 1 },
                  ),
                  l("div", O, [
                    l("span", null, "全部 " + n(h.value.all), 1),
                    l("span", null, "待处理 " + n(h.value.pending), 1),
                    l("span", null, "已处理 " + n(h.value.handled), 1),
                  ]),
                  l("div", G, [
                    (r(),
                    d(
                      v,
                      null,
                      k(F, (e) =>
                        l(
                          "button",
                          {
                            key: e.id,
                            type: "button",
                            class: E(["filter-chip", { on: _.value === e.id }]),
                            onClick: (R) => (_.value = e.id),
                          },
                          n(e.label),
                          11,
                          J,
                        ),
                      ),
                      64,
                    )),
                  ]),
                  g.value.length
                    ? (r(),
                      d("div", K, [
                        (r(!0),
                        d(
                          v,
                          null,
                          k(
                            g.value,
                            (e) => (
                              r(),
                              d(
                                "div",
                                {
                                  key: `${e.fromUserID}_${e.createTime}`,
                                  class: "app-cell",
                                },
                                [
                                  l("div", Q, [
                                    e.fromFaceURL
                                      ? (r(),
                                        d(
                                          "img",
                                          { key: 0, src: e.fromFaceURL },
                                          null,
                                          8,
                                          W,
                                        ))
                                      : (r(),
                                        d(
                                          "span",
                                          X,
                                          n(
                                            (e.fromNickname || "?").slice(0, 1),
                                          ),
                                          1,
                                        )),
                                  ]),
                                  l("div", Y, [
                                    l(
                                      "div",
                                      Z,
                                      n(e.fromNickname || e.fromUserID),
                                      1,
                                    ),
                                    l(
                                      "div",
                                      ee,
                                      n(
                                        e.reqMsg ||
                                          s(o)("friendRequestMsgDefault"),
                                      ),
                                      1,
                                    ),
                                  ]),
                                  l("div", te, [
                                    e.handleResult === 0
                                      ? (r(),
                                        d(
                                          v,
                                          { key: 0 },
                                          [
                                            i(
                                              s(I),
                                              {
                                                size: "small",
                                                fill: "outline",
                                                color: "medium",
                                                onClick: (R) => C(e),
                                              },
                                              {
                                                default: c(() => [
                                                  p(n(s(o)("reject")), 1),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["onClick"],
                                            ),
                                            i(
                                              s(I),
                                              {
                                                size: "small",
                                                onClick: (R) => x(e),
                                              },
                                              {
                                                default: c(() => [
                                                  p(n(s(o)("agree")), 1),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["onClick"],
                                            ),
                                          ],
                                          64,
                                        ))
                                      : (r(),
                                        d("span", ae, n(b(e.handleResult)), 1)),
                                  ]),
                                ],
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : (r(), d("div", se, n(s(o)("noFriendRequests")), 1)),
                ]),
                _: 1,
              },
            ),
          ]),
          _: 1,
        })
      );
    },
  },
  ie = H(ne, [["__scopeId", "data-v-01765816"]]);
export { ie as default };
