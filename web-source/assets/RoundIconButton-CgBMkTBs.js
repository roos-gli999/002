import { A as l } from "./AppIcon-dDZGc5Lv.js";
import { _ as c } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import { b as n, c as r, aU as i, E as s, f as u } from "./index-0evPGM2y.js";
const m = ["aria-label"],
  d = {
    __name: "RoundIconButton",
    props: {
      icon: { type: String, default: "" },
      label: { type: String, default: "" },
      iconColor: { type: String, default: "#111111" },
    },
    emits: ["click"],
    setup(o) {
      return (t, e) => (
        n(),
        r(
          "button",
          {
            type: "button",
            class: "jyx-round-btn",
            "aria-label": o.label,
            onClick: e[0] || (e[0] = (a) => t.$emit("click", a)),
          },
          [
            i(t.$slots, "default", {}, () => [
              o.icon
                ? (n(),
                  s(
                    l,
                    { key: 0, name: o.icon, size: 25, color: o.iconColor },
                    null,
                    8,
                    ["name", "color"],
                  ))
                : u("", !0),
            ]),
          ],
          8,
          m,
        )
      );
    },
  },
  k = c(d, [["__scopeId", "data-v-e94b3fdb"]]);
export { k as R };
