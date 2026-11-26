import {
  ak as w,
  q as x,
  E as B,
  $ as c,
  a,
  b as n,
  s as r,
  ae as C,
  af as G,
  ag as T,
  ah as q,
  ai as D,
  A as d,
  t as l,
  a2 as b,
  aw as N,
  ax as F,
  c as u,
  F as g,
  B as L,
  d as p,
  f as S,
  bS as I,
  a1 as $,
  m as A,
  l as M,
  at as E,
} from "./index-0evPGM2y.js";
import { _ as V } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const P = { key: 0, class: "list" },
  z = { class: "app-avatar sm" },
  U = ["src"],
  j = { key: 1 },
  H = { class: "meta" },
  J = { class: "name" },
  K = { class: "sub-text" },
  O = { class: "actions" },
  Q = { key: 1, class: "sub-text" },
  W = { key: 1, class: "empty sub-text" },
  X = {
    __name: "NewGroupsPage",
    setup(Y) {
      const { t: o } = A(),
        i = w(),
        h = M(() => {
          const s = [...i.recvGroupApplications];
          return (
            s.sort((t, e) => {
              const f = t.reqTime || t.createTime,
                y = e.reqTime || e.createTime;
              return t.handleResult === 0 && e.handleResult === 0
                ? y - f
                : t.handleResult === 0
                  ? -1
                  : e.handleResult === 0
                    ? 1
                    : y - f;
            }),
            s
          );
        }),
        k = (s) =>
          o(s === 1 ? "agreed" : s === -1 ? "declinedStatus" : "handled");
      x(() => void i.getRecvGroupApplicationListByReq());
      const v = async (s) => {
          try {
            await i.getRecvGroupApplicationListByReq();
          } finally {
            s.target.complete();
          }
        },
        _ = async (s, t = "danger") => {
          await (
            await E.create({ message: s, duration: 1800, color: t })
          ).present();
        },
        R = async (s) => {
          try {
            (await i.acceptGroup(s.groupID, s.userID),
              await _(o("agreed"), "success"));
          } catch (t) {
            await _((t == null ? void 0 : t.errMsg) || o("operationFailed"));
          }
        },
        m = async (s) => {
          try {
            (await i.refuseGroup(s.groupID, s.userID),
              await _(o("declinedStatus"), "medium"));
          } catch (t) {
            await _((t == null ? void 0 : t.errMsg) || o("operationFailed"));
          }
        };
      return (s, t) => (
        n(),
        B(a($), null, {
          default: c(() => [
            r(
              a(C),
              { class: "ion-no-border" },
              {
                default: c(() => [
                  r(a(G), null, {
                    default: c(() => [
                      r(
                        a(T),
                        { slot: "start" },
                        {
                          default: c(() => [
                            r(a(q), {
                              "default-href": "/tabs/contacts",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      r(a(D), null, {
                        default: c(() => [d(l(a(o)("newGroups")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            r(
              a(b),
              { class: "page-bg" },
              {
                default: c(() => [
                  r(
                    a(N),
                    {
                      slot: "fixed",
                      onIonRefresh: t[0] || (t[0] = (e) => v(e)),
                    },
                    { default: c(() => [r(a(F))]), _: 1 },
                  ),
                  h.value.length
                    ? (n(),
                      u("div", P, [
                        (n(!0),
                        u(
                          g,
                          null,
                          L(
                            h.value,
                            (e) => (
                              n(),
                              u(
                                "div",
                                {
                                  key: `${e.groupID}_${e.userID}_${e.reqTime || e.createTime}`,
                                  class: "app-cell",
                                },
                                [
                                  p("div", z, [
                                    e.userFaceURL
                                      ? (n(),
                                        u(
                                          "img",
                                          { key: 0, src: e.userFaceURL },
                                          null,
                                          8,
                                          U,
                                        ))
                                      : (n(),
                                        u(
                                          "span",
                                          j,
                                          l((e.nickname || "?").slice(0, 1)),
                                          1,
                                        )),
                                  ]),
                                  p("div", H, [
                                    p("div", J, l(e.nickname || e.userID), 1),
                                    p("div", K, [
                                      d(
                                        l(
                                          a(o)("applyJoinGroup", {
                                            name: e.groupName || e.groupID,
                                          }),
                                        ) + " ",
                                        1,
                                      ),
                                      e.reqMsg
                                        ? (n(),
                                          u(
                                            g,
                                            { key: 0 },
                                            [d(" · " + l(e.reqMsg), 1)],
                                            64,
                                          ))
                                        : S("", !0),
                                    ]),
                                  ]),
                                  p("div", O, [
                                    e.handleResult === 0
                                      ? (n(),
                                        u(
                                          g,
                                          { key: 0 },
                                          [
                                            r(
                                              a(I),
                                              {
                                                size: "small",
                                                fill: "outline",
                                                color: "medium",
                                                onClick: (f) => m(e),
                                              },
                                              {
                                                default: c(() => [
                                                  d(l(a(o)("reject")), 1),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["onClick"],
                                            ),
                                            r(
                                              a(I),
                                              {
                                                size: "small",
                                                onClick: (f) => R(e),
                                              },
                                              {
                                                default: c(() => [
                                                  d(l(a(o)("agree")), 1),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["onClick"],
                                            ),
                                          ],
                                          64,
                                        ))
                                      : (n(),
                                        u("span", Q, l(k(e.handleResult)), 1)),
                                  ]),
                                ],
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : (n(), u("div", W, l(a(o)("noGroupRequests")), 1)),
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
  te = V(X, [["__scopeId", "data-v-ff2267a5"]]);
export { te as default };
