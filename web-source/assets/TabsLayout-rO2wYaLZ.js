import {
  aj as z,
  ak as B,
  q as R,
  w as U,
  E as _,
  $ as n,
  a,
  al as D,
  am as M,
  r as h,
  m as O,
  an as C,
  l as E,
  z as N,
  D as V,
  b as l,
  s as o,
  ao as q,
  ap as A,
  aq as L,
  ar as i,
  d as t,
  n as u,
  c as g,
  t as c,
  f as p,
  a1 as $,
} from "./index-0evPGM2y.js";
import { A as b } from "./AppIcon-dDZGc5Lv.js";
import { _ as j } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const F = { class: "tab-icon-wrap" },
  G = { key: 0, class: "tab-badge" },
  H = { class: "tab-label" },
  J = { class: "tab-icon-wrap" },
  K = { key: 0, class: "tab-badge" },
  Q = { class: "tab-label" },
  W = { class: "tab-icon-wrap" },
  X = { class: "tab-label" },
  Y = { class: "tab-icon-wrap" },
  Z = ["src"],
  aa = { class: "tab-label" },
  ta = { class: "tab-icon-wrap" },
  sa = { class: "tab-label" },
  P = "/tabs/conversation",
  ea = {
    __name: "TabsLayout",
    setup(oa) {
      const { t: r } = O(),
        S = V(),
        x = N(),
        y = z(),
        k = B(),
        d = h(!1),
        I = h("网站"),
        m = h(""),
        v = E(() => S.path || ""),
        e = (s) => v.value.includes(`/tabs/${s}`),
        T = (s) => (s > 99 ? "99+" : String(s)),
        f = () => {
          if (!d.value && v.value.includes("/tabs/portal")) {
            x.replace(P);
            return;
          }
          !C.discover && v.value.includes("/tabs/discover") && x.replace(P);
        };
      return (
        R(async () => {
          try {
            const s = await D(),
              w = String(s.customPortalUrl || "").trim();
            ((d.value = !!(s.customPortalEnabled && w)),
              (I.value =
                String(s.customPortalTitle || "").trim() ||
                r("tabPortal") ||
                "网站"),
              (m.value = s.customPortalIconUrl ? M(s.customPortalIconUrl) : ""),
              f());
          } catch {
            ((d.value = !1), f());
          }
        }),
        U(() => v.value, f),
        (s, w) => (
          l(),
          _(
            a($),
            { class: "tabs-page" },
            {
              default: n(() => [
                o(a(q), null, {
                  default: n(() => [
                    o(a(A), { animated: !1 }),
                    o(
                      a(L),
                      { slot: "bottom", class: "fx-tab-bar" },
                      {
                        default: n(() => [
                          o(
                            a(i),
                            {
                              tab: "contacts",
                              href: "/tabs/contacts",
                              class: "fx-tab-btn",
                            },
                            {
                              default: n(() => [
                                t(
                                  "div",
                                  {
                                    class: u([
                                      "tab-inner",
                                      { active: e("contacts") },
                                    ]),
                                  },
                                  [
                                    t("div", F, [
                                      o(
                                        b,
                                        {
                                          name: e("contacts")
                                            ? "person"
                                            : "personOutline",
                                          size: 26,
                                          color: "#111111",
                                        },
                                        null,
                                        8,
                                        ["name"],
                                      ),
                                      a(k).unhandledCount > 0
                                        ? (l(),
                                          g(
                                            "span",
                                            G,
                                            c(T(a(k).unhandledCount)),
                                            1,
                                          ))
                                        : p("", !0),
                                    ]),
                                    t("span", H, c(a(r)("tabContacts")), 1),
                                  ],
                                  2,
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          o(
                            a(i),
                            {
                              tab: "conversation",
                              href: "/tabs/conversation",
                              class: "fx-tab-btn",
                            },
                            {
                              default: n(() => [
                                t(
                                  "div",
                                  {
                                    class: u([
                                      "tab-inner",
                                      { active: e("conversation") },
                                    ]),
                                  },
                                  [
                                    t("div", J, [
                                      o(
                                        b,
                                        {
                                          name: e("conversation")
                                            ? "chatFilled"
                                            : "chat",
                                          size: 26,
                                          color: "#111111",
                                        },
                                        null,
                                        8,
                                        ["name"],
                                      ),
                                      a(y).unReadCount > 0
                                        ? (l(),
                                          g(
                                            "span",
                                            K,
                                            c(T(a(y).unReadCount)),
                                            1,
                                          ))
                                        : p("", !0),
                                    ]),
                                    t("span", Q, c(a(r)("tabMessages")), 1),
                                  ],
                                  2,
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          a(C).discover
                            ? (l(),
                              _(
                                a(i),
                                {
                                  key: 0,
                                  tab: "discover",
                                  href: "/tabs/discover",
                                  class: "fx-tab-btn",
                                },
                                {
                                  default: n(() => [
                                    t(
                                      "div",
                                      {
                                        class: u([
                                          "tab-inner",
                                          { active: e("discover") },
                                        ]),
                                      },
                                      [
                                        t("div", W, [
                                          o(
                                            b,
                                            {
                                              name: e("discover")
                                                ? "explore"
                                                : "exploreOutline",
                                              size: 26,
                                              color: "#111111",
                                            },
                                            null,
                                            8,
                                            ["name"],
                                          ),
                                        ]),
                                        t("span", X, c(a(r)("tabDiscover")), 1),
                                      ],
                                      2,
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ))
                            : p("", !0),
                          d.value
                            ? (l(),
                              _(
                                a(i),
                                {
                                  key: 1,
                                  tab: "portal",
                                  href: "/tabs/portal",
                                  class: "fx-tab-btn",
                                },
                                {
                                  default: n(() => [
                                    t(
                                      "div",
                                      {
                                        class: u([
                                          "tab-inner",
                                          { active: e("portal") },
                                        ]),
                                      },
                                      [
                                        t("div", Y, [
                                          m.value
                                            ? (l(),
                                              g(
                                                "img",
                                                {
                                                  key: 0,
                                                  class: "portal-icon",
                                                  src: m.value,
                                                  alt: "",
                                                },
                                                null,
                                                8,
                                                Z,
                                              ))
                                            : (l(),
                                              _(
                                                b,
                                                {
                                                  key: 1,
                                                  name:
                                                    (e("portal"), "language"),
                                                  size: 26,
                                                  color: "#111111",
                                                },
                                                null,
                                                8,
                                                ["name"],
                                              )),
                                        ]),
                                        t("span", aa, c(I.value), 1),
                                      ],
                                      2,
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ))
                            : p("", !0),
                          o(
                            a(i),
                            {
                              tab: "mine",
                              href: "/tabs/mine",
                              class: "fx-tab-btn",
                            },
                            {
                              default: n(() => [
                                t(
                                  "div",
                                  {
                                    class: u([
                                      "tab-inner",
                                      { active: e("mine") },
                                    ]),
                                  },
                                  [
                                    t("div", ta, [
                                      o(
                                        b,
                                        {
                                          name: e("mine")
                                            ? "settings"
                                            : "settingsOutline",
                                          size: 26,
                                          color: "#111111",
                                        },
                                        null,
                                        8,
                                        ["name"],
                                      ),
                                    ]),
                                    t("span", sa, c(a(r)("tabMine")), 1),
                                  ],
                                  2,
                                ),
                              ]),
                              _: 1,
                            },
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
          )
        )
      );
    },
  },
  ia = j(ea, [["__scopeId", "data-v-0630759b"]]);
export { ia as default };
