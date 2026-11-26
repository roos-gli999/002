import {
  ak as h,
  q as I,
  E as v,
  $ as t,
  a as s,
  b as n,
  s as a,
  ae as y,
  af as p,
  ag as g,
  ah as b,
  ai as B,
  A as F,
  t as c,
  bP as L,
  a2 as x,
  aw as C,
  ax as R,
  c as l,
  F as D,
  B as $,
  d as u,
  a1 as w,
  m as V,
  r as P,
  l as S,
} from "./index-0evPGM2y.js";
import { _ as q } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const N = { key: 0, class: "list" },
  T = ["onClick"],
  U = { class: "app-avatar sm" },
  E = ["src"],
  z = { key: 1 },
  A = { class: "label" },
  H = { class: "sub-text id" },
  M = { key: 1, class: "empty sub-text" },
  j = {
    __name: "FriendListPage",
    setup(G) {
      const { t: i } = V(),
        d = h(),
        _ = P(""),
        k = S(() => {
          const r = _.value.trim().toLowerCase(),
            o = [...d.friendList].sort((e, m) =>
              (e.remark || e.nickname || "").localeCompare(
                m.remark || m.nickname || "",
                "zh",
              ),
            );
          return r
            ? o.filter((e) =>
                `${e.remark || ""}${e.nickname || ""}${e.userID}`
                  .toLowerCase()
                  .includes(r),
              )
            : o;
        });
      I(() => void d.getFriendListByReq());
      const f = async (r) => {
        try {
          await d.getFriendListByReq();
        } finally {
          r.target.complete();
        }
      };
      return (r, o) => (
        n(),
        v(s(w), null, {
          default: t(() => [
            a(
              s(y),
              { class: "ion-no-border" },
              {
                default: t(() => [
                  a(s(p), null, {
                    default: t(() => [
                      a(
                        s(g),
                        { slot: "start" },
                        {
                          default: t(() => [
                            a(s(b), {
                              "default-href": "/tabs/contacts",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      a(s(B), null, {
                        default: t(() => [F(c(s(i)("myFriends")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                  a(s(p), null, {
                    default: t(() => [
                      a(
                        s(L),
                        {
                          modelValue: _.value,
                          "onUpdate:modelValue":
                            o[0] || (o[0] = (e) => (_.value = e)),
                          placeholder: s(i)("searchFriends"),
                          debounce: 200,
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
            a(
              s(x),
              { class: "page-bg" },
              {
                default: t(() => [
                  a(
                    s(C),
                    {
                      slot: "fixed",
                      onIonRefresh: o[1] || (o[1] = (e) => f(e)),
                    },
                    { default: t(() => [a(s(R))]), _: 1 },
                  ),
                  k.value.length
                    ? (n(),
                      l("div", N, [
                        (n(!0),
                        l(
                          D,
                          null,
                          $(
                            k.value,
                            (e) => (
                              n(),
                              l(
                                "div",
                                {
                                  key: e.userID,
                                  class: "app-cell",
                                  onClick: (m) =>
                                    r.$router.push(`/user/${e.userID}`),
                                },
                                [
                                  u("div", U, [
                                    e.faceURL
                                      ? (n(),
                                        l(
                                          "img",
                                          { key: 0, src: e.faceURL },
                                          null,
                                          8,
                                          E,
                                        ))
                                      : (n(),
                                        l(
                                          "span",
                                          z,
                                          c(
                                            (
                                              e.remark ||
                                              e.nickname ||
                                              "?"
                                            ).slice(0, 1),
                                          ),
                                          1,
                                        )),
                                  ]),
                                  u("div", A, [
                                    u(
                                      "div",
                                      null,
                                      c(e.remark || e.nickname || e.userID),
                                      1,
                                    ),
                                    u("div", H, "ID: " + c(e.userID), 1),
                                  ]),
                                ],
                                8,
                                T,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : (n(), l("div", M, c(s(i)("noFriends")), 1)),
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
  O = q(j, [["__scopeId", "data-v-a2074597"]]);
export { O as default };
