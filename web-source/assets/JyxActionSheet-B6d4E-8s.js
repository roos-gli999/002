import {
  b as o,
  E as b,
  s as i,
  $ as k,
  c as n,
  a5 as g,
  d as a,
  F as j,
  B as C,
  x as V,
  t as d,
  f as u,
  cm as $,
  aV as B,
} from "./index-0evPGM2y.js";
import { A as S } from "./AppIcon-dDZGc5Lv.js";
import { _ as v } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const A = { class: "jyx-sheet-card", role: "dialog", "aria-modal": "true" },
  I = ["onClick"],
  w = { class: "jyx-sheet-text" },
  J = { class: "jyx-sheet-title" },
  N = { key: 0, class: "jyx-sheet-sub" },
  T = {
    __name: "JyxActionSheet",
    props: {
      modelValue: { type: Boolean, default: !1 },
      items: { type: Array, default: () => [] },
    },
    emits: ["update:modelValue", "select"],
    setup(c, { emit: p }) {
      const l = p,
        y = () => l("update:modelValue", !1),
        f = (t) => {
          (l("update:modelValue", !1), l("select", t));
        },
        h = (t) => {
          const s = t.iconColor || "#111111";
          return {
            background: t.iconColor ? m(s, 0.15) : "#f0f0f2",
            borderRadius: t.iconColor ? "12px" : "50%",
          };
        },
        m = (t, s) => {
          const e = String(t).replace("#", "");
          if (e.length !== 6) return `rgba(0,0,0,${s})`;
          const r = parseInt(e.slice(0, 2), 16),
            x = parseInt(e.slice(2, 4), 16),
            _ = parseInt(e.slice(4, 6), 16);
          return `rgba(${r},${x},${_},${s})`;
        };
      return (t, s) => (
        o(),
        b(B, { to: "body" }, [
          i(
            $,
            { name: "jyx-sheet" },
            {
              default: k(() => [
                c.modelValue
                  ? (o(),
                    n(
                      "div",
                      {
                        key: 0,
                        class: "jyx-sheet-root",
                        onClick: g(y, ["self"]),
                      },
                      [
                        a("div", A, [
                          s[0] ||
                            (s[0] = a(
                              "div",
                              { class: "jyx-sheet-handle" },
                              null,
                              -1,
                            )),
                          (o(!0),
                          n(
                            j,
                            null,
                            C(
                              c.items,
                              (e) => (
                                o(),
                                n(
                                  "button",
                                  {
                                    key: e.id || e.title,
                                    type: "button",
                                    class: "jyx-sheet-item",
                                    onClick: (r) => f(e),
                                  },
                                  [
                                    a(
                                      "span",
                                      {
                                        class: "jyx-sheet-icon",
                                        style: V(h(e)),
                                      },
                                      [
                                        i(
                                          S,
                                          {
                                            name: e.icon,
                                            size: 22,
                                            color: e.iconColor || "#111111",
                                          },
                                          null,
                                          8,
                                          ["name", "color"],
                                        ),
                                      ],
                                      4,
                                    ),
                                    a("span", w, [
                                      a("span", J, d(e.title), 1),
                                      e.subtitle
                                        ? (o(), n("span", N, d(e.subtitle), 1))
                                        : u("", !0),
                                    ]),
                                  ],
                                  8,
                                  I,
                                )
                              ),
                            ),
                            128,
                          )),
                        ]),
                      ],
                    ))
                  : u("", !0),
              ]),
              _: 1,
            },
          ),
        ])
      );
    },
  },
  R = v(T, [["__scopeId", "data-v-3b9af48b"]]);
export { R as J };
