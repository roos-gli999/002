import {
  q as T,
  E as j,
  $ as c,
  a as s,
  bR as x,
  r as p,
  b as d,
  s as i,
  ae as P,
  af as z,
  ag as w,
  ah as M,
  ai as E,
  A as y,
  t as f,
  bS as N,
  a2 as V,
  d as v,
  c as g,
  F as $,
  B as D,
  n as O,
  f as h,
  a1 as A,
  m as q,
  I as H,
  bj as K,
  bT as I,
  at as G,
} from "./index-0evPGM2y.js";
import { _ as J } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Q = { class: "grid" },
  W = ["onClick"],
  X = ["src"],
  Y = { key: 0, class: "empty sub-text" },
  Z = { key: 0, class: "bottom" },
  ee = ["disabled"],
  te = {
    __name: "FavoriteManagePage",
    setup(ae) {
      const { t: l } = q(),
        u = p([]),
        r = p(!1),
        o = p(new Set()),
        m = p(null),
        _ = async (t, e = "dark") => {
          await (
            await G.create({ message: t, duration: 1400, color: e })
          ).present();
        },
        C = async () => {
          ((u.value = await x()), (o.value = new Set()));
        },
        B = () => {
          var t;
          return (t = m.value) == null ? void 0 : t.click();
        },
        F = (t) =>
          new Promise((e) => {
            const n = URL.createObjectURL(t),
              a = new Image();
            ((a.onload = () => {
              (e({ width: a.width || 120, height: a.height || 120 }),
                URL.revokeObjectURL(n));
            }),
              (a.onerror = () => {
                (e({ width: 120, height: 120 }), URL.revokeObjectURL(n));
              }),
              (a.src = n));
          }),
        S = async (t) => {
          var n;
          const e = (n = t.target.files) == null ? void 0 : n[0];
          if (((t.target.value = ""), !!e))
            try {
              const { width: a, height: b } = await F(e),
                {
                  data: { url: R },
                } = await H.uploadFile({
                  name: e.name,
                  contentType: e.type || "image/png",
                  uuid: K(),
                  file: e,
                }),
                k = [...u.value, { url: R, path: "", width: a, height: b }];
              (await I(k),
                (u.value = k),
                await _(l("addedToFavorites"), "success"));
            } catch (a) {
              await _(
                (a == null ? void 0 : a.errMsg) || l("addFailed"),
                "danger",
              );
            }
        },
        U = (t) => {
          if (!r.value) return;
          const e = new Set(o.value);
          (e.has(t) ? e.delete(t) : e.add(t), (o.value = e));
        },
        L = async () => {
          if (!o.value.size) return;
          const t = u.value.filter((e, n) => !o.value.has(n));
          (await I(t),
            (u.value = t),
            (o.value = new Set()),
            await _(l("deletedSuccess"), "success"));
        };
      return (
        T(() => void C()),
        (t, e) => (
          d(),
          j(s(A), null, {
            default: c(() => [
              i(
                s(P),
                { class: "ion-no-border" },
                {
                  default: c(() => [
                    i(s(z), null, {
                      default: c(() => [
                        i(
                          s(w),
                          { slot: "start" },
                          {
                            default: c(() => [
                              i(s(M), {
                                "default-href": "/tabs/conversation",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        i(s(E), null, {
                          default: c(() => [y(f(s(l)("favoriteFace")), 1)]),
                          _: 1,
                        }),
                        i(
                          s(w),
                          { slot: "end" },
                          {
                            default: c(() => [
                              i(
                                s(N),
                                {
                                  onClick:
                                    e[0] ||
                                    (e[0] = (n) => (r.value = !r.value)),
                                },
                                {
                                  default: c(() => [
                                    y(
                                      f(
                                        r.value ? s(l)("done") : s(l)("manage"),
                                      ),
                                      1,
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
              ),
              i(
                s(V),
                { class: "page-bg" },
                {
                  default: c(() => [
                    v("div", Q, [
                      v(
                        "button",
                        { type: "button", class: "cell add", onClick: B },
                        [...(e[1] || (e[1] = [v("span", null, "+", -1)]))],
                      ),
                      (d(!0),
                      g(
                        $,
                        null,
                        D(
                          u.value,
                          (n, a) => (
                            d(),
                            g(
                              "button",
                              {
                                key: n.url + a,
                                type: "button",
                                class: "cell",
                                onClick: (b) => U(a),
                              },
                              [
                                v("img", { src: n.url, alt: "" }, null, 8, X),
                                r.value
                                  ? (d(),
                                    g(
                                      "span",
                                      {
                                        key: 0,
                                        class: O([
                                          "check",
                                          { on: o.value.has(a) },
                                        ]),
                                      },
                                      "✓",
                                      2,
                                    ))
                                  : h("", !0),
                              ],
                              8,
                              W,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                    u.value.length
                      ? h("", !0)
                      : (d(), g("div", Y, f(s(l)("noFavorites")), 1)),
                    v(
                      "input",
                      {
                        ref_key: "fileInput",
                        ref: m,
                        class: "hidden",
                        type: "file",
                        accept: "image/*",
                        onChange: S,
                      },
                      null,
                      544,
                    ),
                  ]),
                  _: 1,
                },
              ),
              r.value
                ? (d(),
                  g("div", Z, [
                    v(
                      "button",
                      {
                        type: "button",
                        class: "danger",
                        disabled: !o.value.size,
                        onClick: L,
                      },
                      f(s(l)("delete")) +
                        f(o.value.size ? `(${o.value.size})` : ""),
                      9,
                      ee,
                    ),
                  ]))
                : h("", !0),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  oe = J(te, [["__scopeId", "data-v-4c0eac29"]]);
export { oe as default };
