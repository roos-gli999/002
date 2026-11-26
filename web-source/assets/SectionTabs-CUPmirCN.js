import {
  b as n,
  c as o,
  s as g,
  a5 as h,
  t as y,
  n as v,
  aK as V,
  F as S,
  B as $,
  d as f,
  f as C,
} from "./index-0evPGM2y.js";
import { A as T } from "./AppIcon-dDZGc5Lv.js";
import { _ as k } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const B = ["value", "placeholder"],
  P = { key: 1, class: "hint" },
  A = {
    __name: "SearchField",
    props: {
      placeholder: { type: String, default: "搜索" },
      modelValue: { type: String, default: "" },
      editable: { type: Boolean, default: !1 },
    },
    emits: ["click", "update:modelValue"],
    setup(e, { emit: m }) {
      const p = e,
        b = m,
        s = (l) => {
          p.editable || b("click", l);
        };
      return (l, t) => (
        n(),
        o(
          "div",
          { class: v(["jyx-search", { editable: e.editable }]), onClick: s },
          [
            g(T, { name: "search", size: 22, color: "#8E8E93" }),
            e.editable
              ? (n(),
                o(
                  "input",
                  {
                    key: 0,
                    class: "input",
                    type: "search",
                    value: e.modelValue,
                    placeholder: e.placeholder,
                    enterkeyhint: "search",
                    onInput:
                      t[0] ||
                      (t[0] = (c) =>
                        l.$emit("update:modelValue", c.target.value)),
                    onClick: t[1] || (t[1] = h(() => {}, ["stop"])),
                  },
                  null,
                  40,
                  B,
                ))
              : (n(), o("span", P, y(e.placeholder), 1)),
          ],
          2,
        )
      );
    },
  },
  z = k(A, [["__scopeId", "data-v-8f520e24"]]),
  N = ["onClick"],
  E = { class: "label-row" },
  F = { key: 0, class: "badge" },
  I = {
    __name: "SectionTabs",
    props: {
      labels: { type: Array, required: !0 },
      modelValue: { type: Number, default: 0 },
      badges: { type: Array, default: () => [] },
    },
    emits: ["update:modelValue", "manage"],
    setup(e, { emit: m }) {
      const p = e,
        b = m;
      let s = null;
      const l = (d) => {
          var r;
          const a = Number(((r = p.badges) == null ? void 0 : r[d]) || 0);
          return a <= 0 ? "" : a > 99 ? "99+" : String(a);
        },
        t = () => {
          s && (clearTimeout(s), (s = null));
        },
        c = () => {
          (t(),
            (s = setTimeout(() => {
              ((s = null), b("manage"));
            }, 520)));
        },
        u = () => t();
      return (
        V(t),
        (d, a) => (
          n(),
          o(
            "div",
            {
              class: "jyx-section-tabs",
              onContextmenu:
                a[0] || (a[0] = h((r) => d.$emit("manage"), ["prevent"])),
            },
            [
              (n(!0),
              o(
                S,
                null,
                $(
                  e.labels,
                  (r, i) => (
                    n(),
                    o(
                      "button",
                      {
                        key: `${r}-${i}`,
                        type: "button",
                        class: v(["tab", { active: i === e.modelValue }]),
                        onClick: (M) => d.$emit("update:modelValue", i),
                        onTouchstartPassive: c,
                        onTouchendPassive: u,
                        onTouchcancelPassive: u,
                        onMousedown: c,
                        onMouseup: u,
                        onMouseleave: u,
                      },
                      [
                        f("span", E, [
                          f("span", null, y(r), 1),
                          l(i) ? (n(), o("span", F, y(l(i)), 1)) : C("", !0),
                        ]),
                        a[1] ||
                          (a[1] = f("span", { class: "indicator" }, null, -1)),
                      ],
                      42,
                      N,
                    )
                  ),
                ),
                128,
              )),
            ],
            32,
          )
        )
      );
    },
  },
  q = k(I, [["__scopeId", "data-v-a8a5580a"]]);
export { z as S, q as a };
