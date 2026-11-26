import {
  q as v,
  I,
  E as b,
  $ as s,
  a,
  D as k,
  r as f,
  b as o,
  s as e,
  ae as x,
  af as y,
  ag as B,
  ah as D,
  ai as F,
  A as w,
  t as r,
  a2 as G,
  d as c,
  c as u,
  a1 as N,
  m as Q,
  l as R,
} from "./index-0evPGM2y.js";
import { b as q } from "./browser-CjSdxGTc.js";
import { a as C } from "./qrScheme-CtQ_B2S2.js";
import { _ as S } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const T = { class: "card" },
  U = { class: "user" },
  L = { class: "app-avatar" },
  P = ["src"],
  V = { key: 1 },
  E = { class: "name" },
  H = { class: "hint sub-text" },
  M = ["src"],
  $ = { key: 1, class: "empty sub-text" },
  A = {
    __name: "GroupQrcodePage",
    setup(J) {
      const { t: i } = Q(),
        g = k(),
        t = String(g.params.groupID || ""),
        m = `/group/${t}`,
        d = f(""),
        _ = f(""),
        p = f(""),
        h = R(() => (d.value || t || "?").slice(0, 1));
      return (
        v(async () => {
          try {
            const { data: n } = await I.getSpecifiedGroupsInfo([t]),
              l = n == null ? void 0 : n[0];
            l && ((d.value = l.groupName || ""), (_.value = l.faceURL || ""));
          } catch {}
          p.value = await q.toDataURL(C(t), {
            width: 220,
            margin: 1,
            color: { dark: "#0C1C33", light: "#FFFFFF" },
          });
        }),
        (n, l) => (
          o(),
          b(a(N), null, {
            default: s(() => [
              e(
                a(x),
                { class: "ion-no-border" },
                {
                  default: s(() => [
                    e(a(y), null, {
                      default: s(() => [
                        e(
                          a(B),
                          { slot: "start" },
                          {
                            default: s(() => [
                              e(a(D), { "default-href": m, text: "" }),
                            ]),
                            _: 1,
                          },
                        ),
                        e(a(F), null, {
                          default: s(() => [w(r(a(i)("groupQrcode")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              e(
                a(G),
                { class: "page-bg" },
                {
                  default: s(() => [
                    c("div", T, [
                      c("div", U, [
                        c("div", L, [
                          _.value
                            ? (o(),
                              u("img", { key: 0, src: _.value }, null, 8, P))
                            : (o(), u("span", V, r(h.value), 1)),
                        ]),
                        c("div", E, r(d.value || a(t)), 1),
                      ]),
                      c("p", H, r(a(i)("scanQrToJoinGroup")), 1),
                      p.value
                        ? (o(),
                          u(
                            "img",
                            {
                              key: 0,
                              class: "qr",
                              src: p.value,
                              alt: "qrcode",
                            },
                            null,
                            8,
                            M,
                          ))
                        : (o(), u("div", $, r(a(i)("generating")), 1)),
                    ]),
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
  W = S(A, [["__scopeId", "data-v-a763a4f0"]]);
export { W as default };
