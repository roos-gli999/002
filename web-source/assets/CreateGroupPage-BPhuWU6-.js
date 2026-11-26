import {
  ak as z,
  q as j,
  E as L,
  $ as v,
  a as o,
  D as O,
  b as i,
  s as l,
  ae as H,
  af as K,
  ag as N,
  ah as J,
  ai as Q,
  A,
  t as p,
  bS as W,
  a2 as X,
  c as m,
  d as n,
  f as Y,
  e as Z,
  a3 as ee,
  bP as ae,
  F as te,
  B as se,
  c4 as oe,
  a5 as ne,
  a1 as le,
  l as E,
  cc as re,
  aa as ce,
  c0 as ue,
  r as d,
  m as ie,
  at as de,
} from "./index-0evPGM2y.js";
import { A as S } from "./AppIcon-dDZGc5Lv.js";
import { A as ve } from "./AvatarCropModal-CTZav2Op.js";
import { u as pe } from "./useConversationNav-DxB-oP6W.js";
import { _ as me } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const _e = { key: 0, class: "encrypt-banner" },
  he = { class: "form-card" },
  ke = { class: "avatar" },
  ge = ["src"],
  fe = { class: "avatar-hint" },
  ye = { class: "field" },
  Ce = { class: "field-label" },
  Ie = ["placeholder"],
  be = { class: "section-title" },
  we = { class: "search-wrap" },
  Ee = { key: 1, class: "list" },
  Fe = ["onClick"],
  xe = { class: "app-avatar sm" },
  Be = ["src"],
  De = { key: 1 },
  Le = { class: "name" },
  Ne = { key: 2, class: "empty sub-text" },
  Ae = {
    __name: "CreateGroupPage",
    setup(Se) {
      const { t: r } = ie(),
        F = O(),
        h = z(),
        { openGroupChat: G } = pe(),
        y = d(""),
        C = d(""),
        c = d([]),
        k = d(!1),
        x = d(null),
        g = d(null),
        I = d(""),
        b = d(!1),
        w = d(null),
        f = E(() => F.query.encrypted === "1" || F.query.encrypted === "true"),
        V = E(() => (f.value ? "新建加密群组" : "新建群组")),
        B = E(() => {
          const t = C.value.trim().toLowerCase(),
            a = [...h.friendList].sort((e, u) =>
              (e.remark || e.nickname || "").localeCompare(
                u.remark || u.nickname || "",
                "zh",
              ),
            );
          return t
            ? a.filter((e) =>
                `${e.remark || ""}${e.nickname || ""}${e.userID}`
                  .toLowerCase()
                  .includes(t),
              )
            : a;
        });
      j(() => void h.getFriendListByReq());
      const D = (t) => {
          c.value.includes(t)
            ? (c.value = c.value.filter((a) => a !== t))
            : (c.value = [...c.value, t]);
        },
        _ = async (t, a = "danger") => {
          await (
            await de.create({ message: t, duration: 1800, color: a })
          ).present();
        },
        $ = () => {
          var t;
          return (t = x.value) == null ? void 0 : t.click();
        },
        M = () => {
          ((b.value = !1), (w.value = null));
        },
        P = (t) => {
          var e;
          const a = (e = t.target.files) == null ? void 0 : e[0];
          ((t.target.value = ""), a && ((w.value = a), (b.value = !0)));
        },
        R = ({ file: t, dataUrl: a }) => {
          ((g.value = t), (I.value = a || ""));
        },
        T = () => {
          const t = y.value.trim();
          if (t) return t;
          const a = c.value.map((u) => {
              const s = h.friendList.find((U) => U.userID === u);
              return (
                (s == null ? void 0 : s.remark) ||
                (s == null ? void 0 : s.nickname) ||
                u
              );
            }),
            e = a.slice(0, 3).join("、");
          return a.length > 3 ? `${e}…` : e;
        },
        q = async () => {
          if (!c.value.length) return _(r("selectAtLeastOneFriend"));
          const t = T();
          if (!t) return _(r("inputGroupName"));
          k.value = !0;
          try {
            if (f.value)
              try {
                await re();
              } catch (s) {
                (console.warn("[CreateGroup] E2EE register", s),
                  await _(
                    (s == null ? void 0 : s.message) ||
                      "加密密钥注册失败，请检查网络后重试",
                    "danger",
                  ));
                return;
              }
            let a = "";
            if (g.value) {
              const s = await ce(g.value, "avatar");
              a =
                (s == null ? void 0 : s.url) ||
                (s == null ? void 0 : s.path) ||
                "";
            }
            const e = await ue({
              type: 2,
              name: t,
              memberIds: c.value,
              avatar: a || void 0,
            });
            (await h.getGroupListByReq(),
              await _(
                f.value ? "加密群组已创建" : r("groupCreated"),
                "success",
              ));
            const u = String(
              (e == null ? void 0 : e.chat_id) ||
                (e == null ? void 0 : e.id) ||
                (e == null ? void 0 : e.groupID) ||
                "",
            );
            u && (await G(u));
          } catch (a) {
            await _(
              (a == null ? void 0 : a.errMsg) ||
                (a == null ? void 0 : a.message) ||
                r("createFailed"),
            );
          } finally {
            k.value = !1;
          }
        };
      return (t, a) => (
        i(),
        L(o(le), null, {
          default: v(() => [
            l(
              o(H),
              { class: "ion-no-border" },
              {
                default: v(() => [
                  l(o(K), null, {
                    default: v(() => [
                      l(
                        o(N),
                        { slot: "start" },
                        {
                          default: v(() => [
                            l(o(J), {
                              "default-href": "/tabs/contacts",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      l(o(Q), null, {
                        default: v(() => [A(p(V.value), 1)]),
                        _: 1,
                      }),
                      l(
                        o(N),
                        { slot: "end" },
                        {
                          default: v(() => [
                            l(
                              o(W),
                              {
                                class: "done-btn",
                                disabled: k.value || c.value.length === 0,
                                onClick: q,
                              },
                              {
                                default: v(() => [
                                  A(
                                    p(
                                      k.value ? o(r)("creating") : o(r)("done"),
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
                ]),
                _: 1,
              },
            ),
            l(
              o(X),
              { class: "page-bg" },
              {
                default: v(() => [
                  f.value
                    ? (i(),
                      m("div", _e, [
                        l(S, { name: "lock", size: 18, color: "#0A84FF" }),
                        a[2] ||
                          (a[2] = n(
                            "div",
                            null,
                            [
                              n(
                                "div",
                                { class: "encrypt-title" },
                                "端到端加密群组",
                              ),
                              n(
                                "div",
                                { class: "encrypt-sub sub-text" },
                                " 创建前会注册本机加密密钥；群消息在服务端开启严格加密时将强制 E2EE。 ",
                              ),
                            ],
                            -1,
                          )),
                      ]))
                    : Y("", !0),
                  n("div", he, [
                    n(
                      "button",
                      { type: "button", class: "avatar-pick", onClick: $ },
                      [
                        n("div", ke, [
                          I.value
                            ? (i(),
                              m(
                                "img",
                                { key: 0, src: I.value, alt: "" },
                                null,
                                8,
                                ge,
                              ))
                            : (i(),
                              L(S, {
                                key: 1,
                                name: "camera",
                                size: 28,
                                color: "#8E8E93",
                              })),
                        ]),
                        n("span", fe, p(g.value ? "更换头像" : "设置头像"), 1),
                      ],
                    ),
                    n("div", ye, [
                      n("div", Ce, p(o(r)("groupName")), 1),
                      Z(
                        n(
                          "input",
                          {
                            "onUpdate:modelValue":
                              a[0] || (a[0] = (e) => (y.value = e)),
                            class: "field-input",
                            type: "text",
                            placeholder: o(r)("inputGroupName"),
                            maxlength: "20",
                          },
                          null,
                          8,
                          Ie,
                        ),
                        [[ee, y.value]],
                      ),
                    ]),
                  ]),
                  n(
                    "div",
                    be,
                    p(o(r)("selectFriendsSelected", { n: c.value.length })),
                    1,
                  ),
                  n("div", we, [
                    l(
                      o(ae),
                      {
                        modelValue: C.value,
                        "onUpdate:modelValue":
                          a[1] || (a[1] = (e) => (C.value = e)),
                        placeholder: o(r)("searchFriends"),
                        debounce: 200,
                      },
                      null,
                      8,
                      ["modelValue", "placeholder"],
                    ),
                  ]),
                  B.value.length
                    ? (i(),
                      m("div", Ee, [
                        (i(!0),
                        m(
                          te,
                          null,
                          se(
                            B.value,
                            (e) => (
                              i(),
                              m(
                                "div",
                                {
                                  key: e.userID,
                                  class: "row",
                                  onClick: (u) => D(e.userID),
                                },
                                [
                                  l(
                                    o(oe),
                                    {
                                      class: "check",
                                      checked: c.value.includes(e.userID),
                                      onClick: ne((u) => D(e.userID), ["stop"]),
                                    },
                                    null,
                                    8,
                                    ["checked", "onClick"],
                                  ),
                                  n("div", xe, [
                                    e.faceURL
                                      ? (i(),
                                        m(
                                          "img",
                                          { key: 0, src: e.faceURL, alt: "" },
                                          null,
                                          8,
                                          Be,
                                        ))
                                      : (i(),
                                        m(
                                          "span",
                                          De,
                                          p(
                                            (
                                              e.remark ||
                                              e.nickname ||
                                              "?"
                                            ).slice(0, 1),
                                          ),
                                          1,
                                        )),
                                  ]),
                                  n(
                                    "div",
                                    Le,
                                    p(e.remark || e.nickname || e.userID),
                                    1,
                                  ),
                                ],
                                8,
                                Fe,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : (i(), m("div", Ne, p(o(r)("noFriendsToSelect")), 1)),
                  n(
                    "input",
                    {
                      ref_key: "avatarInput",
                      ref: x,
                      class: "hidden",
                      type: "file",
                      accept: "image/*",
                      onChange: P,
                    },
                    null,
                    544,
                  ),
                  l(
                    ve,
                    {
                      open: b.value,
                      source: w.value,
                      title: "裁剪群头像",
                      onClose: M,
                      onCropped: R,
                    },
                    null,
                    8,
                    ["open", "source"],
                  ),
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
  Re = me(Ae, [["__scopeId", "data-v-e4e847c0"]]);
export { Re as default };
