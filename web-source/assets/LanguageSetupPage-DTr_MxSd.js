import {
  r as _,
  dL as f,
  E as k,
  $ as n,
  a as e,
  b as u,
  s as o,
  ae as m,
  af as v,
  ag as I,
  ah as h,
  ai as x,
  A as C,
  t as r,
  a2 as w,
  d as s,
  c as d,
  f as i,
  a1 as y,
  m as B,
  dM as b,
  at as L,
} from "./index-0evPGM2y.js";
import { _ as S } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const $ = { class: "mine-menu single block" },
  N = { key: 0, class: "check" },
  V = { key: 0, class: "check" },
  P = { key: 0, class: "check" },
  T = { key: 0, class: "check" },
  E = {
    __name: "LanguageSetupPage",
    setup(A) {
      const { t } = B(),
        l = _(f()),
        c = async (p) => {
          ((l.value = p),
            b(p),
            await (
              await L.create({ message: t("languageUpdated"), duration: 1200 })
            ).present());
        };
      return (p, a) => (
        u(),
        k(e(y), null, {
          default: n(() => [
            o(
              e(m),
              { class: "ion-no-border" },
              {
                default: n(() => [
                  o(e(v), null, {
                    default: n(() => [
                      o(
                        e(I),
                        { slot: "start" },
                        {
                          default: n(() => [
                            o(e(h), { "default-href": "/tabs/mine", text: "" }),
                          ]),
                          _: 1,
                        },
                      ),
                      o(e(x), null, {
                        default: n(() => [C(r(e(t)("languageSetup")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            o(
              e(w),
              { class: "page-bg" },
              {
                default: n(() => [
                  s("div", $, [
                    s(
                      "div",
                      { class: "row", onClick: a[0] || (a[0] = (g) => c(0)) },
                      [
                        s("span", null, r(e(t)("followSystem")), 1),
                        l.value === 0 ? (u(), d("span", N, "✓")) : i("", !0),
                      ],
                    ),
                    s(
                      "div",
                      { class: "row", onClick: a[1] || (a[1] = (g) => c(1)) },
                      [
                        s("span", null, r(e(t)("chinese")), 1),
                        l.value === 1 ? (u(), d("span", V, "✓")) : i("", !0),
                      ],
                    ),
                    s(
                      "div",
                      { class: "row", onClick: a[2] || (a[2] = (g) => c(2)) },
                      [
                        s("span", null, r(e(t)("traditionalChinese")), 1),
                        l.value === 2 ? (u(), d("span", P, "✓")) : i("", !0),
                      ],
                    ),
                    s(
                      "div",
                      { class: "row", onClick: a[3] || (a[3] = (g) => c(3)) },
                      [
                        s("span", null, r(e(t)("english")), 1),
                        l.value === 3 ? (u(), d("span", T, "✓")) : i("", !0),
                      ],
                    ),
                  ]),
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
  M = S(E, [["__scopeId", "data-v-19fa86a7"]]);
export { M as default };
