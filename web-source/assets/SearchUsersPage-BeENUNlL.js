import {
  q as M,
  j as S,
  E as T,
  $ as y,
  a as o,
  r as b,
  z as q,
  b as t,
  s as u,
  ae as P,
  af as E,
  ag as N,
  ah as j,
  ai as V,
  A as G,
  t as r,
  a2 as K,
  d as c,
  e as D,
  be as H,
  a5 as x,
  a3 as L,
  c as n,
  f as k,
  c8 as O,
  F as I,
  B as Q,
  a1 as W,
  m as J,
  c9 as X,
  ca as Y,
  cb as Z,
  at as ee,
} from "./index-0evPGM2y.js";
import { A as h } from "./AppIcon-dDZGc5Lv.js";
import { u as ae } from "./useConversationNav-DxB-oP6W.js";
import { _ as se } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const te = { class: "search-wrap" },
  ne = { class: "search-box" },
  oe = ["placeholder"],
  re = { key: 0, class: "idle" },
  le = { class: "idle-title" },
  ce = { class: "idle-sub" },
  ue = { class: "idle-tip" },
  ie = { key: 1, class: "center" },
  de = { key: 2, class: "center" },
  pe = { class: "idle-title" },
  ve = { key: 3, class: "center" },
  he = { class: "idle-title" },
  _e = { class: "idle-sub" },
  ye = { key: 4, class: "list" },
  fe = ["onClick"],
  be = { class: "avatar-wrap" },
  ke = { class: "avatar" },
  ge = ["src"],
  Ce = { key: 1 },
  me = { key: 0, class: "type-badge" },
  we = { class: "meta" },
  Ie = { class: "name-line" },
  Re = { class: "name" },
  $e = { key: 0, class: "emoji" },
  Se = { key: 0, class: "username" },
  Te = { key: 1, class: "sub" },
  xe = { key: 2, class: "sub bio" },
  Ae = ["onClick"],
  Be = { key: 1, class: "pending" },
  Fe = ["onClick"],
  Ue = ["onClick"],
  ze = {
    __name: "SearchUsersPage",
    setup(Me) {
      const { t: l } = J(),
        g = q(),
        { openSingleChat: A, openGroupChat: B } = ae(),
        C = b(null),
        d = b(""),
        _ = b(!1),
        i = b([]),
        v = b("");
      let R = null,
        f = "";
      const m = async (a, s = "danger") => {
          await (
            await ee.create({ message: a, duration: 1800, color: s })
          ).present();
        },
        $ = async (a) => {
          let s = String(a || "").trim();
          if ((s.startsWith("@") && (s = s.slice(1)), !s)) {
            ((i.value = []), (v.value = ""), (f = ""), (_.value = !1));
            return;
          }
          if (!(s === f && i.value.length)) {
            ((f = s), (_.value = !0), (v.value = ""));
            try {
              const e = await X(s, "all");
              if (d.value.trim().replace(/^@/, "") !== s) return;
              i.value = e.map(Y).filter((p) => p.id);
            } catch (e) {
              if (d.value.trim().replace(/^@/, "") !== s) return;
              ((i.value = []),
                (v.value =
                  (e == null ? void 0 : e.errMsg) || l("searchFailedRetry")));
            } finally {
              d.value.trim().replace(/^@/, "") === s && (_.value = !1);
            }
          }
        },
        F = () => {
          const a = d.value;
          if ((clearTimeout(R), !String(a || "").trim())) {
            ((i.value = []), (v.value = ""), (f = ""), (_.value = !1));
            return;
          }
          R = setTimeout(() => {
            d.value === a && $(a);
          }, 500);
        },
        U = () => {
          ((d.value = ""),
            (i.value = []),
            (v.value = ""),
            (f = ""),
            (_.value = !1),
            S(() => {
              var a;
              return (a = C.value) == null ? void 0 : a.focus();
            }));
        },
        w = async (a) => {
          if (a != null && a.id) {
            if (a.type === "user") {
              if (a.isContact) {
                await A(a.id);
                return;
              }
              g.push({
                path: `/user/${encodeURIComponent(a.id)}`,
                query: {
                  ...(a.name ? { name: a.name } : {}),
                  ...(a.avatar ? { avatar: a.avatar } : {}),
                },
              });
              return;
            }
            if (a.isMember) {
              await B(a.id);
              return;
            }
            if (a.type === "channel") {
              g.push(`/channel/${encodeURIComponent(a.id)}`);
              return;
            }
            g.push(`/group/${encodeURIComponent(a.id)}`);
          }
        },
        z = async (a) => {
          if (a != null && a.id)
            try {
              (await Z(a.id),
                (i.value = i.value.map((s) =>
                  s.id === a.id ? { ...s, hasPendingRequest: !0 } : s,
                )),
                await m(
                  l("friendRequestSentTo", {
                    name: a.name || a.username || "",
                  }),
                  "success",
                ));
            } catch (s) {
              const e = (s == null ? void 0 : s.errMsg) || "";
              if (e.includes("已经是联系人") || e.includes("already")) {
                ((i.value = i.value.map((p) =>
                  p.id === a.id
                    ? { ...p, isContact: !0, hasPendingRequest: !1 }
                    : p,
                )),
                  await m(
                    l("alreadyContact", { name: a.name || "" }),
                    "success",
                  ));
                return;
              }
              await m(e || l("addFailed"));
            }
        };
      return (
        M(async () => {
          var a;
          (await S(), (a = C.value) == null || a.focus());
        }),
        (a, s) => (
          t(),
          T(o(W), null, {
            default: y(() => [
              u(
                o(P),
                { class: "ion-no-border" },
                {
                  default: y(() => [
                    u(
                      o(E),
                      { class: "search-users-toolbar" },
                      {
                        default: y(() => [
                          u(
                            o(N),
                            { slot: "start" },
                            {
                              default: y(() => [
                                u(o(j), {
                                  "default-href": "/tabs/conversation",
                                  text: "",
                                }),
                              ]),
                              _: 1,
                            },
                          ),
                          u(o(V), null, {
                            default: y(() => [G(r(o(l)("search")), 1)]),
                            _: 1,
                          }),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                  _: 1,
                },
              ),
              u(
                o(K),
                { class: "page-bg", "force-overscroll": !1 },
                {
                  default: y(() => [
                    c("div", te, [
                      c("div", ne, [
                        u(h, { name: "search", size: 20, color: "#8E8E93" }),
                        D(
                          c(
                            "input",
                            {
                              ref_key: "inputRef",
                              ref: C,
                              "onUpdate:modelValue":
                                s[0] || (s[0] = (e) => (d.value = e)),
                              class: "search-input",
                              type: "search",
                              enterkeyhint: "search",
                              placeholder: o(l)("searchUserGroupChannel"),
                              onInput: F,
                              onKeydown:
                                s[1] ||
                                (s[1] = H(
                                  x((e) => $(d.value), ["prevent"]),
                                  ["enter"],
                                )),
                            },
                            null,
                            40,
                            oe,
                          ),
                          [[L, d.value]],
                        ),
                        d.value
                          ? (t(),
                            n(
                              "button",
                              {
                                key: 0,
                                type: "button",
                                class: "clear-btn",
                                "aria-label": "clear",
                                onClick: U,
                              },
                              [
                                u(h, {
                                  name: "close",
                                  size: 18,
                                  color: "#8E8E93",
                                }),
                              ],
                            ))
                          : k("", !0),
                      ]),
                    ]),
                    d.value.trim()
                      ? _.value
                        ? (t(), n("div", ie, [u(o(O), { name: "crescent" })]))
                        : v.value
                          ? (t(),
                            n("div", de, [
                              u(h, {
                                name: "info",
                                size: 60,
                                color: "#FF3B30",
                              }),
                              c("p", pe, r(v.value), 1),
                            ]))
                          : i.value.length
                            ? (t(),
                              n("div", ye, [
                                (t(!0),
                                n(
                                  I,
                                  null,
                                  Q(
                                    i.value,
                                    (e) => (
                                      t(),
                                      n(
                                        "div",
                                        {
                                          key: `${e.type}_${e.id}`,
                                          class: "row",
                                          onClick: (p) => w(e),
                                        },
                                        [
                                          c("div", be, [
                                            c("div", ke, [
                                              e.avatar
                                                ? (t(),
                                                  n(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: e.avatar,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    ge,
                                                  ))
                                                : (t(),
                                                  n(
                                                    "span",
                                                    Ce,
                                                    r(
                                                      (e.name || "?").slice(
                                                        0,
                                                        1,
                                                      ),
                                                    ),
                                                    1,
                                                  )),
                                            ]),
                                            e.type === "group" ||
                                            e.type === "channel"
                                              ? (t(),
                                                n("span", me, [
                                                  u(
                                                    h,
                                                    {
                                                      name:
                                                        e.type === "group"
                                                          ? "group"
                                                          : "explore",
                                                      size: 12,
                                                      color:
                                                        "var(--c-primary, #6366f1)",
                                                    },
                                                    null,
                                                    8,
                                                    ["name"],
                                                  ),
                                                ]))
                                              : k("", !0),
                                          ]),
                                          c("div", we, [
                                            c("div", Ie, [
                                              c(
                                                "span",
                                                Re,
                                                r(e.name || e.id),
                                                1,
                                              ),
                                              e.emojiAvatar
                                                ? (t(),
                                                  n(
                                                    "span",
                                                    $e,
                                                    r(e.emojiAvatar),
                                                    1,
                                                  ))
                                                : k("", !0),
                                            ]),
                                            e.type === "user" && e.username
                                              ? (t(),
                                                n(
                                                  "div",
                                                  Se,
                                                  " @" + r(e.username),
                                                  1,
                                                ))
                                              : e.type !== "user" &&
                                                  e.memberCount > 0
                                                ? (t(),
                                                  n(
                                                    "div",
                                                    Te,
                                                    r(
                                                      e.type === "group"
                                                        ? `${e.memberCount} 位成员`
                                                        : `${e.memberCount} 订阅者`,
                                                    ),
                                                    1,
                                                  ))
                                                : k("", !0),
                                            e.bio
                                              ? (t(), n("div", xe, r(e.bio), 1))
                                              : k("", !0),
                                          ]),
                                          c(
                                            "div",
                                            {
                                              class: "actions",
                                              onClick:
                                                s[2] ||
                                                (s[2] = x(() => {}, ["stop"])),
                                            },
                                            [
                                              e.type === "user"
                                                ? (t(),
                                                  n(
                                                    I,
                                                    { key: 0 },
                                                    [
                                                      e.isContact
                                                        ? (t(),
                                                          n(
                                                            "button",
                                                            {
                                                              key: 0,
                                                              type: "button",
                                                              class:
                                                                "btn primary",
                                                              onClick: (p) =>
                                                                w(e),
                                                            },
                                                            r(
                                                              o(l)(
                                                                "chatAction",
                                                              ),
                                                            ),
                                                            9,
                                                            Ae,
                                                          ))
                                                        : e.hasPendingRequest
                                                          ? (t(),
                                                            n(
                                                              "span",
                                                              Be,
                                                              r(
                                                                o(l)(
                                                                  "waitingApproval",
                                                                ),
                                                              ),
                                                              1,
                                                            ))
                                                          : (t(),
                                                            n(
                                                              "button",
                                                              {
                                                                key: 2,
                                                                type: "button",
                                                                class:
                                                                  "btn primary",
                                                                onClick: (p) =>
                                                                  z(e),
                                                              },
                                                              r(
                                                                o(l)(
                                                                  "addFriend",
                                                                ),
                                                              ),
                                                              9,
                                                              Fe,
                                                            )),
                                                    ],
                                                    64,
                                                  ))
                                                : (t(),
                                                  n(
                                                    I,
                                                    { key: 1 },
                                                    [
                                                      e.isMember
                                                        ? (t(),
                                                          T(h, {
                                                            key: 0,
                                                            name: "chevronRight",
                                                            size: 22,
                                                            color: "#C7C7CC",
                                                          }))
                                                        : (t(),
                                                          n(
                                                            "button",
                                                            {
                                                              key: 1,
                                                              type: "button",
                                                              class:
                                                                "btn primary",
                                                              onClick: (p) =>
                                                                w(e),
                                                            },
                                                            r(
                                                              e.type === "group"
                                                                ? o(l)("join")
                                                                : o(l)(
                                                                    "subscribe",
                                                                  ),
                                                            ),
                                                            9,
                                                            Ue,
                                                          )),
                                                    ],
                                                    64,
                                                  )),
                                            ],
                                          ),
                                        ],
                                        8,
                                        fe,
                                      )
                                    ),
                                  ),
                                  128,
                                )),
                              ]))
                            : (t(),
                              n("div", ve, [
                                u(h, {
                                  name: "search",
                                  size: 60,
                                  color: "rgba(0,0,0,0.08)",
                                }),
                                c("p", he, r(o(l)("userNotFound")), 1),
                                c("p", _e, r(o(l)("tryOtherKeywords")), 1),
                              ]))
                      : (t(),
                        n("div", re, [
                          u(h, {
                            name: "personAdd",
                            size: 80,
                            color: "rgba(0,0,0,0.08)",
                          }),
                          c("p", le, r(o(l)("searchUserToChat")), 1),
                          c("p", ce, r(o(l)("searchUserToChatHint")), 1),
                          c("p", ue, r(o(l)("alsoSearchPublicGroups")), 1),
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
  je = se(ze, [["__scopeId", "data-v-1a0b2ad2"]]);
export { je as default };
