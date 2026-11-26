import {
  ak as k,
  q as y,
  E as b,
  $ as s,
  a as t,
  z as x,
  b as r,
  s as o,
  ae as B,
  af as v,
  ag as L,
  ah as G,
  ai as N,
  A as R,
  t as c,
  bP as w,
  a2 as D,
  aw as $,
  ax as V,
  c as l,
  F as P,
  B as S,
  a5 as f,
  d as i,
  a1 as q,
  m as T,
  r as U,
  l as z,
} from "./index-0evPGM2y.js";
import { u as E } from "./useConversationNav-DxB-oP6W.js";
import { _ as F } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const M = { key: 0, class: "list" },
  A = ["onClick", "onContextmenu"],
  H = ["onClick"],
  j = ["src"],
  J = { key: 1 },
  K = { class: "label" },
  O = { class: "sub-text id" },
  Q = ["onClick"],
  W = { key: 1, class: "empty sub-text" },
  X = {
    __name: "GroupListPage",
    setup(Y) {
      const { t: d } = T(),
        I = x(),
        p = k(),
        { openGroupChat: C } = E(),
        _ = U(""),
        m = (a) => {
          I.push(`/group/${a}`);
        },
        h = z(() => {
          const a = _.value.trim().toLowerCase(),
            n = [...p.groupList].sort((e, u) =>
              (e.groupName || "").localeCompare(u.groupName || "", "zh"),
            );
          return a
            ? n.filter((e) =>
                `${e.groupName || ""}${e.groupID}`.toLowerCase().includes(a),
              )
            : n;
        });
      y(() => void p.getGroupListByReq());
      const g = async (a) => {
        try {
          await p.getGroupListByReq();
        } finally {
          a.target.complete();
        }
      };
      return (a, n) => (
        r(),
        b(t(q), null, {
          default: s(() => [
            o(
              t(B),
              { class: "ion-no-border" },
              {
                default: s(() => [
                  o(t(v), null, {
                    default: s(() => [
                      o(
                        t(L),
                        { slot: "start" },
                        {
                          default: s(() => [
                            o(t(G), {
                              "default-href": "/tabs/contacts",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      o(t(N), null, {
                        default: s(() => [R(c(t(d)("myGroups")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                  o(t(v), null, {
                    default: s(() => [
                      o(
                        t(w),
                        {
                          modelValue: _.value,
                          "onUpdate:modelValue":
                            n[0] || (n[0] = (e) => (_.value = e)),
                          placeholder: t(d)("searchGroups"),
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
            o(
              t(D),
              { class: "page-bg" },
              {
                default: s(() => [
                  o(
                    t($),
                    {
                      slot: "fixed",
                      onIonRefresh: n[1] || (n[1] = (e) => g(e)),
                    },
                    { default: s(() => [o(t(V))]), _: 1 },
                  ),
                  h.value.length
                    ? (r(),
                      l("div", M, [
                        (r(!0),
                        l(
                          P,
                          null,
                          S(
                            h.value,
                            (e) => (
                              r(),
                              l(
                                "div",
                                {
                                  key: e.groupID,
                                  class: "app-cell",
                                  onClick: (u) => t(C)(e.groupID),
                                  onContextmenu: f(
                                    (u) => m(e.groupID),
                                    ["right", "prevent"],
                                  ),
                                },
                                [
                                  i(
                                    "div",
                                    {
                                      class: "app-avatar sm",
                                      onClick: f((u) => m(e.groupID), ["stop"]),
                                    },
                                    [
                                      e.faceURL
                                        ? (r(),
                                          l(
                                            "img",
                                            { key: 0, src: e.faceURL },
                                            null,
                                            8,
                                            j,
                                          ))
                                        : (r(),
                                          l(
                                            "span",
                                            J,
                                            c((e.groupName || "?").slice(0, 1)),
                                            1,
                                          )),
                                    ],
                                    8,
                                    H,
                                  ),
                                  i("div", K, [
                                    i(
                                      "div",
                                      null,
                                      c(e.groupName || e.groupID),
                                      1,
                                    ),
                                    i(
                                      "div",
                                      O,
                                      c(
                                        t(d)("memberCount", {
                                          n: e.memberCount || 0,
                                        }),
                                      ),
                                      1,
                                    ),
                                  ]),
                                  i(
                                    "span",
                                    {
                                      class: "app-arrow",
                                      onClick: f((u) => m(e.groupID), ["stop"]),
                                    },
                                    null,
                                    8,
                                    Q,
                                  ),
                                ],
                                40,
                                A,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : (r(), l("div", W, c(t(d)("noGroups")), 1)),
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
  oe = F(X, [["__scopeId", "data-v-e7041569"]]);
export { oe as default };
