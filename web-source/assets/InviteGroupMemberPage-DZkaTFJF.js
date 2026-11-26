import {
  ak as L,
  q as $,
  E as V,
  $ as r,
  a as t,
  D as E,
  r as d,
  bd as P,
  at as R,
  m as T,
  z as G,
  b as c,
  s as l,
  ae as N,
  af as C,
  ag as w,
  ah as U,
  ai as q,
  A as x,
  t as i,
  bS as z,
  bP as A,
  a2 as H,
  c as u,
  F as B,
  d as g,
  B as W,
  c4 as j,
  a5 as J,
  a1 as K,
  cL as O,
  l as Q,
} from "./index-0evPGM2y.js";
import { _ as X } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Y = { key: 0, class: "empty sub-text" },
  Z = { class: "section-title" },
  ee = { key: 0, class: "list" },
  ae = ["onClick"],
  te = { class: "app-avatar sm", style: { "margin-left": "10px" } },
  se = ["src"],
  ne = { key: 1 },
  le = { class: "label" },
  oe = { key: 1, class: "empty sub-text" },
  re = {
    __name: "InviteGroupMemberPage",
    setup(ce) {
      const { t: o } = T(),
        D = E(),
        S = G(),
        f = L(),
        h = String(D.params.groupID || ""),
        _ = d(""),
        n = d([]),
        I = d(new Set()),
        k = d(!0),
        v = d(!1),
        b = Q(() => {
          const a = _.value.trim().toLowerCase(),
            s = [...f.friendList]
              .filter((e) => !I.value.has(e.userID))
              .sort((e, m) =>
                (e.remark || e.nickname || "").localeCompare(
                  m.remark || m.nickname || "",
                  "zh",
                ),
              );
          return a
            ? s.filter((e) =>
                `${e.remark || ""}${e.nickname || ""}${e.userID}`
                  .toLowerCase()
                  .includes(a),
              )
            : s;
        }),
        p = async (a, s = "dark") => {
          await (
            await R.create({ message: a, duration: 1600, color: s })
          ).present();
        },
        F = async () => {
          const a = new Set();
          ((await P(h)).forEach((e) => a.add(e.userID)), (I.value = a));
        },
        y = (a) => {
          n.value.includes(a)
            ? (n.value = n.value.filter((s) => s !== a))
            : (n.value = [...n.value, a]);
        },
        M = async () => {
          if (n.value.length) {
            v.value = !0;
            try {
              (await O(h, n.value),
                await p(o("inviteSent"), "success"),
                await S.back());
            } catch (a) {
              await p(
                (a == null ? void 0 : a.errMsg) || o("inviteFailed"),
                "danger",
              );
            } finally {
              v.value = !1;
            }
          }
        };
      return (
        $(async () => {
          k.value = !0;
          try {
            await Promise.all([f.getFriendListByReq().catch(() => {}), F()]);
          } catch (a) {
            await p(
              (a == null ? void 0 : a.errMsg) || o("fetchFailed"),
              "danger",
            );
          } finally {
            k.value = !1;
          }
        }),
        (a, s) => (
          c(),
          V(t(K), null, {
            default: r(() => [
              l(
                t(N),
                { class: "ion-no-border" },
                {
                  default: r(() => [
                    l(t(C), null, {
                      default: r(() => [
                        l(
                          t(w),
                          { slot: "start" },
                          {
                            default: r(() => [
                              l(
                                t(U),
                                { "default-href": `/group/${t(h)}`, text: "" },
                                null,
                                8,
                                ["default-href"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        l(t(q), null, {
                          default: r(() => [x(i(t(o)("inviteToGroup")), 1)]),
                          _: 1,
                        }),
                        l(
                          t(w),
                          { slot: "end" },
                          {
                            default: r(() => [
                              l(
                                t(z),
                                {
                                  disabled: v.value || n.value.length === 0,
                                  onClick: M,
                                },
                                {
                                  default: r(() => [
                                    x(
                                      i(
                                        v.value
                                          ? t(o)("inviting")
                                          : t(o)("doneWithCount", {
                                              n: n.value.length,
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
                    l(t(C), null, {
                      default: r(() => [
                        l(
                          t(A),
                          {
                            modelValue: _.value,
                            "onUpdate:modelValue":
                              s[0] || (s[0] = (e) => (_.value = e)),
                            placeholder: t(o)("searchFriends"),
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
              l(
                t(H),
                { class: "page-bg" },
                {
                  default: r(() => [
                    k.value
                      ? (c(), u("div", Y, i(t(o)("loading")), 1))
                      : (c(),
                        u(
                          B,
                          { key: 1 },
                          [
                            g(
                              "div",
                              Z,
                              i(
                                t(o)("selectableFriendsSelected", {
                                  n: n.value.length,
                                }),
                              ),
                              1,
                            ),
                            b.value.length
                              ? (c(),
                                u("div", ee, [
                                  (c(!0),
                                  u(
                                    B,
                                    null,
                                    W(
                                      b.value,
                                      (e) => (
                                        c(),
                                        u(
                                          "div",
                                          {
                                            key: e.userID,
                                            class: "app-cell",
                                            onClick: (m) => y(e.userID),
                                          },
                                          [
                                            l(
                                              t(j),
                                              {
                                                checked: n.value.includes(
                                                  e.userID,
                                                ),
                                                onIonChange: (m) => y(e.userID),
                                                onClick:
                                                  s[1] ||
                                                  (s[1] = J(() => {}, [
                                                    "stop",
                                                  ])),
                                              },
                                              null,
                                              8,
                                              ["checked", "onIonChange"],
                                            ),
                                            g("div", te, [
                                              e.faceURL
                                                ? (c(),
                                                  u(
                                                    "img",
                                                    { key: 0, src: e.faceURL },
                                                    null,
                                                    8,
                                                    se,
                                                  ))
                                                : (c(),
                                                  u(
                                                    "span",
                                                    ne,
                                                    i(
                                                      (
                                                        e.remark ||
                                                        e.nickname ||
                                                        "?"
                                                      ).slice(0, 1),
                                                    ),
                                                    1,
                                                  )),
                                            ]),
                                            g(
                                              "div",
                                              le,
                                              i(
                                                e.remark ||
                                                  e.nickname ||
                                                  e.userID,
                                              ),
                                              1,
                                            ),
                                          ],
                                          8,
                                          ae,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ]))
                              : (c(),
                                u("div", oe, i(t(o)("noFriendsToInvite")), 1)),
                          ],
                          64,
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
  de = X(re, [["__scopeId", "data-v-45bc4ef0"]]);
export { de as default };
