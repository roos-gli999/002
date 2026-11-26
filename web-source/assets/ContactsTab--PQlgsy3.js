import {
  ak as j,
  au as Q,
  aK as Z,
  E as ee,
  $ as y,
  a as i,
  r as b,
  z as te,
  b as a,
  s as l,
  ae as oe,
  af as se,
  d as s,
  t as c,
  a2 as ne,
  aw as ae,
  ax as re,
  c as r,
  F as h,
  f as p,
  B as g,
  a5 as $,
  x as F,
  n as le,
  a1 as ie,
  m as ce,
  l as k,
} from "./index-0evPGM2y.js";
import { A as _ } from "./AppIcon-dDZGc5Lv.js";
import { J as ue } from "./JyxActionSheet-B6d4E-8s.js";
import { R as de } from "./RoundIconButton-CgBMkTBs.js";
import { S as pe, a as me } from "./SectionTabs-CUPmirCN.js";
import { u as ve } from "./useConversationNav-DxB-oP6W.js";
import { f as Ce, L as T, g as he } from "./pinyinLetter-CTNyEfmE.js";
import { _ as ke } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const _e = { class: "header-panel" },
  fe = { class: "header-top" },
  ye = { class: "page-title" },
  be = { class: "right-actions" },
  ge = { class: "search-wrap" },
  Ie = { class: "quick-icon" },
  we = { class: "quick-icon" },
  Ae = { key: 0, class: "app-badge" },
  Re = { class: "quick-icon" },
  $e = { key: 0, class: "app-badge" },
  Se = { key: 0, class: "empty" },
  De = { class: "empty-title" },
  Le = { key: 0, class: "empty-sub sub-text" },
  Ve = ["data-letter"],
  Ee = { class: "letter" },
  Ne = ["onClick"],
  qe = ["onClick"],
  Ue = ["src"],
  xe = { key: 1 },
  ze = { key: 2, class: "online-dot" },
  Fe = { class: "contact-name" },
  Te = ["onClick"],
  Be = { class: "group-section-card" },
  Pe = { class: "group-section-title" },
  Ge = { key: 0, class: "group-section-card muted" },
  Me = ["onClick"],
  Oe = ["onClick"],
  Je = ["src"],
  He = { key: 1 },
  Ke = { class: "contact-name" },
  We = {
    __name: "ContactsTab",
    setup(Xe) {
      const { t: S } = ce(),
        d = te(),
        u = j(),
        { openSingleChat: B } = ve(),
        I = b(0),
        m = b(""),
        P = b(null),
        w = b(!1),
        D = b(0);
      let f = null;
      const G = [
          { id: "contact", icon: "personAdd", title: "新建联系人" },
          { id: "scan", icon: "scan", title: "扫一扫" },
          { id: "group", icon: "groupAdd", title: "新建群组" },
          { id: "encrypted", icon: "lock", title: "新建加密群组" },
        ],
        M = (o) => {
          if (o.id === "contact") {
            d.push("/search-users");
            return;
          }
          if (o.id === "scan") {
            d.push("/contacts/scan");
            return;
          }
          if (o.id === "encrypted") {
            d.push("/contacts/create-group?encrypted=1");
            return;
          }
          d.push("/contacts/create-group");
        },
        L = [
          "#E17076",
          "#ECA749",
          "#7BC862",
          "#65AADD",
          "#A695E7",
          "#EE7AAE",
          "#6EC9CB",
          "#FAA774",
        ],
        V = (o = "") => {
          const e = [...String(o)].reduce((t, n) => t + n.charCodeAt(0), 0);
          return L[e % L.length];
        },
        v = (o) => o.remark || o.nickname || o.username || o.userID || "",
        E = (o) => {
          D.value;
          const e = Ce(o.lastSeen, o.isOnline);
          return e || o.bio || "";
        },
        N = k(() => u.friendList || []),
        q = k(() => u.groupList || []),
        U = k(() => {
          const o = m.value.trim().toLowerCase();
          return o
            ? N.value.filter((e) =>
                `${v(e)} ${e.userID || ""} ${e.username || ""}`
                  .toLowerCase()
                  .includes(o),
              )
            : N.value;
        }),
        A = k(() => {
          const o = m.value.trim().toLowerCase();
          return o
            ? q.value.filter((e) =>
                String(e.groupName || e.showName || "")
                  .toLowerCase()
                  .includes(o),
              )
            : q.value;
        }),
        R = k(() => {
          const o = new Map();
          return (
            U.value.forEach((e) => {
              const t = he(v(e));
              (o.has(t) || o.set(t, []), o.get(t).push(e));
            }),
            [...o.entries()]
              .sort(([e], [t]) =>
                e === "#" ? 1 : t === "#" ? -1 : e.localeCompare(t),
              )
              .map(([e, t]) => ({
                letter: e,
                items: t.sort((n, C) => v(n).localeCompare(v(C), "zh-CN")),
              }))
          );
        }),
        O = k(() => {
          const o = new Set(R.value.map((e) => e.letter));
          return T.filter((e) => o.has(e));
        }),
        J = (o) => {
          B(o.userID);
        },
        H = (o) => {
          d.push(`/user/${encodeURIComponent(o.userID)}`);
        },
        K = (o) => {
          const e = o.groupID || o.conversationID;
          e && d.push(`/chat/${encodeURIComponent(e)}`);
        },
        W = (o) => {
          const e = o.groupID || o.conversationID;
          e && d.push(`/group/${encodeURIComponent(e)}`);
        },
        x = async (o) => {
          var t;
          const e = document.querySelector(`.letter-group[data-letter="${o}"]`);
          (t = e == null ? void 0 : e.scrollIntoView) == null ||
            t.call(e, { behavior: "smooth", block: "start" });
        },
        X = (o) => {
          var C, z;
          const e = (C = o.touches) == null ? void 0 : C[0];
          if (!e) return;
          const t = document.elementFromPoint(e.clientX, e.clientY),
            n =
              (z = t == null ? void 0 : t.textContent) == null
                ? void 0
                : z.trim();
          n && T.includes(n) && x(n);
        },
        Y = async (o) => {
          var e, t;
          try {
            await u.initContacts();
          } finally {
            (t =
              (e = o == null ? void 0 : o.target) == null
                ? void 0
                : e.complete) == null || t.call(e);
          }
        };
      return (
        Q(() => {
          (u.initContacts(),
            f ||
              (f = setInterval(() => {
                D.value += 1;
              }, 6e4)));
        }),
        Z(() => {
          f && (clearInterval(f), (f = null));
        }),
        (o, e) => (
          a(),
          ee(
            i(ie),
            { class: "contacts-page" },
            {
              default: y(() => [
                l(
                  i(oe),
                  { class: "ion-no-border" },
                  {
                    default: y(() => [
                      l(
                        i(se),
                        { class: "contacts-toolbar" },
                        {
                          default: y(() => [
                            s("div", _e, [
                              s("div", fe, [
                                e[8] ||
                                  (e[8] = s(
                                    "div",
                                    { class: "spacer" },
                                    null,
                                    -1,
                                  )),
                                s("div", ye, c(i(S)("tabContacts")), 1),
                                s("div", be, [
                                  l(de, {
                                    icon: "add",
                                    label: "新建",
                                    onClick:
                                      e[0] || (e[0] = (t) => (w.value = !0)),
                                  }),
                                ]),
                              ]),
                              s("div", ge, [
                                l(
                                  pe,
                                  {
                                    modelValue: m.value,
                                    "onUpdate:modelValue":
                                      e[1] || (e[1] = (t) => (m.value = t)),
                                    editable: "",
                                    placeholder: i(S)("search"),
                                  },
                                  null,
                                  8,
                                  ["modelValue", "placeholder"],
                                ),
                              ]),
                              l(
                                me,
                                {
                                  modelValue: I.value,
                                  "onUpdate:modelValue":
                                    e[2] || (e[2] = (t) => (I.value = t)),
                                  labels: ["联系人", "群组"],
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                            ]),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  },
                ),
                l(
                  ue,
                  {
                    modelValue: w.value,
                    "onUpdate:modelValue":
                      e[3] || (e[3] = (t) => (w.value = t)),
                    items: G,
                    onSelect: M,
                  },
                  null,
                  8,
                  ["modelValue"],
                ),
                l(
                  i(ne),
                  { class: "contacts-content", ref_key: "contentRef", ref: P },
                  {
                    default: y(() => [
                      l(
                        i(ae),
                        {
                          slot: "fixed",
                          onIonRefresh: e[4] || (e[4] = (t) => Y(t)),
                        },
                        { default: y(() => [l(i(re))]), _: 1 },
                      ),
                      I.value === 0
                        ? (a(),
                          r(
                            h,
                            { key: 0 },
                            [
                              s(
                                "button",
                                {
                                  type: "button",
                                  class: "quick-row",
                                  onClick:
                                    e[5] ||
                                    (e[5] = (t) =>
                                      o.$router.push("/search-users")),
                                },
                                [
                                  s("div", Ie, [
                                    l(_, {
                                      name: "personAdd",
                                      size: 24,
                                      color: "#111111",
                                    }),
                                  ]),
                                  e[9] ||
                                    (e[9] = s(
                                      "span",
                                      { class: "quick-title" },
                                      "好友推荐",
                                      -1,
                                    )),
                                  l(_, {
                                    name: "chevronRight",
                                    size: 22,
                                    color: "#C7C7CC",
                                  }),
                                ],
                              ),
                              s(
                                "button",
                                {
                                  type: "button",
                                  class: "quick-row",
                                  onClick:
                                    e[6] ||
                                    (e[6] = (t) =>
                                      o.$router.push("/contacts/new-friends")),
                                },
                                [
                                  s("div", we, [
                                    l(_, {
                                      name: "mailUnread",
                                      size: 24,
                                      color: "#111111",
                                    }),
                                  ]),
                                  e[10] ||
                                    (e[10] = s(
                                      "span",
                                      { class: "quick-title" },
                                      "好友申请",
                                      -1,
                                    )),
                                  i(u).friendApplicationCount
                                    ? (a(),
                                      r(
                                        "span",
                                        Ae,
                                        c(i(u).friendApplicationCount),
                                        1,
                                      ))
                                    : p("", !0),
                                  l(_, {
                                    name: "chevronRight",
                                    size: 22,
                                    color: "#C7C7CC",
                                  }),
                                ],
                              ),
                              s(
                                "button",
                                {
                                  type: "button",
                                  class: "quick-row",
                                  onClick:
                                    e[7] ||
                                    (e[7] = (t) =>
                                      o.$router.push("/contacts/new-groups")),
                                },
                                [
                                  s("div", Re, [
                                    l(_, {
                                      name: "groupAdd",
                                      size: 24,
                                      color: "#111111",
                                    }),
                                  ]),
                                  e[11] ||
                                    (e[11] = s(
                                      "span",
                                      { class: "quick-title" },
                                      "群申请",
                                      -1,
                                    )),
                                  i(u).groupApplicationCount
                                    ? (a(),
                                      r(
                                        "span",
                                        $e,
                                        c(i(u).groupApplicationCount),
                                        1,
                                      ))
                                    : p("", !0),
                                  l(_, {
                                    name: "chevronRight",
                                    size: 22,
                                    color: "#C7C7CC",
                                  }),
                                ],
                              ),
                              U.value.length
                                ? (a(!0),
                                  r(
                                    h,
                                    { key: 1 },
                                    g(
                                      R.value,
                                      (t) => (
                                        a(),
                                        r(
                                          "div",
                                          {
                                            key: t.letter,
                                            class: "letter-group",
                                            "data-letter": t.letter,
                                          },
                                          [
                                            s("div", Ee, c(t.letter), 1),
                                            (a(!0),
                                            r(
                                              h,
                                              null,
                                              g(
                                                t.items,
                                                (n) => (
                                                  a(),
                                                  r(
                                                    "button",
                                                    {
                                                      key: n.userID,
                                                      type: "button",
                                                      class: "contact-row",
                                                      onClick: (C) => J(n),
                                                    },
                                                    [
                                                      s(
                                                        "div",
                                                        {
                                                          class:
                                                            "app-avatar sm-round",
                                                          style: F({
                                                            background: V(
                                                              n.userID,
                                                            ),
                                                          }),
                                                          onClick: $(
                                                            (C) => H(n),
                                                            ["stop"],
                                                          ),
                                                        },
                                                        [
                                                          n.faceURL
                                                            ? (a(),
                                                              r(
                                                                "img",
                                                                {
                                                                  key: 0,
                                                                  src: n.faceURL,
                                                                  alt: "",
                                                                },
                                                                null,
                                                                8,
                                                                Ue,
                                                              ))
                                                            : (a(),
                                                              r(
                                                                "span",
                                                                xe,
                                                                c(
                                                                  v(n).slice(
                                                                    0,
                                                                    1,
                                                                  ),
                                                                ),
                                                                1,
                                                              )),
                                                          n.isOnline
                                                            ? (a(), r("i", ze))
                                                            : p("", !0),
                                                        ],
                                                        12,
                                                        qe,
                                                      ),
                                                      s("span", Fe, [
                                                        s(
                                                          "b",
                                                          null,
                                                          c(v(n)),
                                                          1,
                                                        ),
                                                        E(n)
                                                          ? (a(),
                                                            r(
                                                              "small",
                                                              {
                                                                key: 0,
                                                                class: le({
                                                                  online:
                                                                    n.isOnline,
                                                                }),
                                                              },
                                                              c(E(n)),
                                                              3,
                                                            ))
                                                          : p("", !0),
                                                      ]),
                                                    ],
                                                    8,
                                                    Ne,
                                                  )
                                                ),
                                              ),
                                              128,
                                            )),
                                          ],
                                          8,
                                          Ve,
                                        )
                                      ),
                                    ),
                                    128,
                                  ))
                                : (a(),
                                  r("div", Se, [
                                    s(
                                      "div",
                                      De,
                                      c(
                                        m.value
                                          ? "未找到联系人"
                                          : "还没有联系人",
                                      ),
                                      1,
                                    ),
                                    m.value
                                      ? p("", !0)
                                      : (a(),
                                        r(
                                          "div",
                                          Le,
                                          " 点击右上角 + 新建联系人 ",
                                        )),
                                  ])),
                              R.value.length
                                ? (a(),
                                  r(
                                    "div",
                                    {
                                      key: 2,
                                      class: "index-bar",
                                      onTouchmove: $(X, ["prevent"]),
                                    },
                                    [
                                      (a(!0),
                                      r(
                                        h,
                                        null,
                                        g(
                                          O.value,
                                          (t) => (
                                            a(),
                                            r(
                                              "button",
                                              {
                                                key: t,
                                                type: "button",
                                                class: "index-letter",
                                                onClick: (n) => x(t),
                                              },
                                              c(t),
                                              9,
                                              Te,
                                            )
                                          ),
                                        ),
                                        128,
                                      )),
                                    ],
                                    32,
                                  ))
                                : p("", !0),
                            ],
                            64,
                          ))
                        : (a(),
                          r(
                            h,
                            { key: 1 },
                            [
                              s("div", Be, [
                                s(
                                  "div",
                                  Pe,
                                  " 我的群组 (" + c(A.value.length) + ") ",
                                  1,
                                ),
                              ]),
                              A.value.length
                                ? p("", !0)
                                : (a(),
                                  r("div", Ge, [
                                    ...(e[12] ||
                                      (e[12] = [
                                        s(
                                          "div",
                                          { class: "group-section-title" },
                                          "我加入的群组 (0)",
                                          -1,
                                        ),
                                      ])),
                                  ])),
                              (a(!0),
                              r(
                                h,
                                null,
                                g(
                                  A.value,
                                  (t) => (
                                    a(),
                                    r(
                                      "button",
                                      {
                                        key: t.groupID || t.conversationID,
                                        type: "button",
                                        class: "contact-row",
                                        onClick: (n) => K(t),
                                      },
                                      [
                                        s(
                                          "div",
                                          {
                                            class: "app-avatar sm-round",
                                            style: F({
                                              background: V(
                                                t.groupID || t.conversationID,
                                              ),
                                            }),
                                            onClick: $((n) => W(t), ["stop"]),
                                          },
                                          [
                                            t.faceURL
                                              ? (a(),
                                                r(
                                                  "img",
                                                  {
                                                    key: 0,
                                                    src: t.faceURL,
                                                    alt: "",
                                                  },
                                                  null,
                                                  8,
                                                  Je,
                                                ))
                                              : (a(),
                                                r(
                                                  "span",
                                                  He,
                                                  c(
                                                    (
                                                      t.groupName ||
                                                      t.showName ||
                                                      "?"
                                                    ).slice(0, 1),
                                                  ),
                                                  1,
                                                )),
                                          ],
                                          12,
                                          Oe,
                                        ),
                                        s("span", Ke, [
                                          s(
                                            "b",
                                            null,
                                            c(t.groupName || t.showName),
                                            1,
                                          ),
                                        ]),
                                      ],
                                      8,
                                      Me,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ],
                            64,
                          )),
                      e[13] ||
                        (e[13] = s("div", { class: "nav-spacer" }, null, -1)),
                    ]),
                    _: 1,
                  },
                  512,
                ),
              ]),
              _: 1,
            },
          )
        )
      );
    },
  },
  nt = ke(We, [["__scopeId", "data-v-2ae52287"]]);
export { nt as default };
