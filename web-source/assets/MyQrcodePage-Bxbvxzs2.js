import {
  W as f,
  q as u,
  E as m,
  $ as a,
  a as e,
  r as p,
  b as o,
  s as t,
  ae as I,
  af as h,
  ag as g,
  ah as b,
  ai as k,
  A as v,
  t as n,
  a2 as y,
  d as r,
  c,
  a1 as x,
  m as F,
  l as B,
} from "./index-0evPGM2y.js";
import { b as D } from "./browser-CjSdxGTc.js";
import { b as Q } from "./qrScheme-CtQ_B2S2.js";
import { _ as U } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const q = { class: "card" },
  w = { class: "user" },
  C = { class: "app-avatar" },
  R = ["src"],
  T = { key: 1 },
  L = { class: "name" },
  M = { class: "hint sub-text" },
  N = ["src"],
  P = { key: 1, class: "empty sub-text" },
  S = {
    __name: "MyQrcodePage",
    setup(V) {
      const { t: l } = F(),
        s = f(),
        d = p(""),
        _ = B(() =>
          (s.selfInfo.nickname || s.selfInfo.userID || "?").slice(0, 1),
        );
      return (
        u(async () => {
          const i = s.selfInfo.userID;
          i &&
            (d.value = await D.toDataURL(Q(i), {
              width: 220,
              margin: 1,
              color: { dark: "#0C1C33", light: "#FFFFFF" },
            }));
        }),
        (i, A) => (
          o(),
          m(e(x), null, {
            default: a(() => [
              t(
                e(I),
                { class: "ion-no-border" },
                {
                  default: a(() => [
                    t(e(h), null, {
                      default: a(() => [
                        t(
                          e(g),
                          { slot: "start" },
                          {
                            default: a(() => [
                              t(e(b), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        t(e(k), null, {
                          default: a(() => [v(n(e(l)("myQrcode")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              t(
                e(y),
                { class: "page-bg" },
                {
                  default: a(() => [
                    r("div", q, [
                      r("div", w, [
                        r("div", C, [
                          e(s).selfInfo.faceURL
                            ? (o(),
                              c(
                                "img",
                                { key: 0, src: e(s).selfInfo.faceURL },
                                null,
                                8,
                                R,
                              ))
                            : (o(), c("span", T, n(_.value), 1)),
                        ]),
                        r(
                          "div",
                          L,
                          n(e(s).selfInfo.nickname || e(s).selfInfo.userID),
                          1,
                        ),
                      ]),
                      r("p", M, n(e(l)("scanQrToAddFriend")), 1),
                      d.value
                        ? (o(),
                          c(
                            "img",
                            {
                              key: 0,
                              class: "qr",
                              src: d.value,
                              alt: "qrcode",
                            },
                            null,
                            8,
                            N,
                          ))
                        : (o(), c("div", P, n(e(l)("generating")), 1)),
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
  j = U(S, [["__scopeId", "data-v-db7f1271"]]);
export { j as default };
