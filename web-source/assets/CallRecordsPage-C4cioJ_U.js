import {
  u as N,
  q as F,
  E as v,
  $ as l,
  a as s,
  dG as O,
  r as k,
  b as r,
  s as c,
  ae as $,
  af as y,
  ag as R,
  ah as U,
  ai as V,
  A as C,
  t as o,
  bS as A,
  f as w,
  d as u,
  n as p,
  a2 as P,
  c as f,
  dH as z,
  F as E,
  B as G,
  ay as j,
  az as q,
  c3 as J,
  aF as K,
  aG as Q,
  a1 as W,
  m as X,
  aI as Y,
  dI as Z,
  l as aa,
  aH as ea,
  dJ as d,
  bg as ta,
  dK as sa,
  at as la,
} from "./index-0evPGM2y.js";
import { _ as na } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const oa = { class: "tabs" },
  ca = { key: 0, class: "empty sub-text" },
  ra = { slot: "start", class: "app-avatar sm" },
  da = ["src"],
  ua = { key: 1 },
  ia = { class: "sub-text" },
  fa = { key: 0 },
  _a = { slot: "end", class: "time sub-text" },
  va = {
    __name: "CallRecordsPage",
    setup(Ca) {
      const { t: e } = X(),
        x = N(),
        _ = k([]),
        i = k("all"),
        b = (a) => {
          const n = Number(a.status);
          return n === d.Timeout || n === d.Canceled || n === d.Refused;
        },
        m = aa(() => (i.value === "missed" ? _.value.filter(b) : _.value)),
        S = (a) => {
          switch (Number(a)) {
            case d.Refused:
              return e("callStatusRefused");
            case d.Canceled:
              return e("callStatusCanceled");
            case d.Timeout:
              return e("callStatusMissed");
            case d.Successed:
              return e("callStatusConnected");
            case d.HandleByOtherDevice:
              return e("callStatusOtherDevice");
            default:
              return e("callLabel");
          }
        },
        D = (a) => (a.incoming ? e("callIncoming") : e("callOutgoing")),
        T = (a) => (a ? ta(a).format("MM-DD HH:mm") : ""),
        I = async () => {
          _.value = await O();
        },
        g = async (a, n = "dark") => {
          await (
            await la.create({ message: a, duration: 1400, color: n })
          ).present();
        },
        B = async (a) => {
          if (a.groupID) {
            await g(e("groupCallFromChatHint"));
            return;
          }
          if (!a.userID) return;
          await (
            await ea.create({
              header: a.nickname || a.userID,
              buttons: [
                { text: e("voiceCall"), handler: () => void h(a, "audio") },
                { text: e("videoCall"), handler: () => void h(a, "video") },
                { text: e("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        h = async (a, n) => {
          try {
            await x.startCall({
              mediaType: n,
              userID: a.userID,
              nickname: a.nickname || a.userID,
              faceURL: a.faceURL || "",
            });
          } catch (t) {
            await g(
              (t == null ? void 0 : t.errMsg) ||
                (t == null ? void 0 : t.message) ||
                e("startFailed"),
              "danger",
            );
          }
        },
        L = async (a) => {
          (await sa(a.id), await I());
        },
        M = async () => {
          await (
            await Y.create({
              header: e("confirmClearCallRecords"),
              buttons: [
                { text: e("cancel"), role: "cancel" },
                {
                  text: e("clear"),
                  role: "destructive",
                  handler: async () => {
                    (await Z(), await I());
                  },
                },
              ],
            })
          ).present();
        };
      return (
        F(() => {
          I();
        }),
        (a, n) => (
          r(),
          v(s(W), null, {
            default: l(() => [
              c(
                s($),
                { class: "ion-no-border" },
                {
                  default: l(() => [
                    c(s(y), null, {
                      default: l(() => [
                        c(
                          s(R),
                          { slot: "start" },
                          {
                            default: l(() => [
                              c(s(U), {
                                "default-href": "/tabs/contacts",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        c(s(V), null, {
                          default: l(() => [C(o(s(e)("callRecords")), 1)]),
                          _: 1,
                        }),
                        c(
                          s(R),
                          { slot: "end" },
                          {
                            default: l(() => [
                              _.value.length
                                ? (r(),
                                  v(
                                    s(A),
                                    { key: 0, onClick: M },
                                    {
                                      default: l(() => [
                                        C(o(s(e)("clear")), 1),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : w("", !0),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                      _: 1,
                    }),
                    c(s(y), null, {
                      default: l(() => [
                        u("div", oa, [
                          u(
                            "button",
                            {
                              type: "button",
                              class: p(["tab", { active: i.value === "all" }]),
                              onClick:
                                n[0] || (n[0] = (t) => (i.value = "all")),
                            },
                            o(s(e)("callTabAll")),
                            3,
                          ),
                          u(
                            "button",
                            {
                              type: "button",
                              class: p([
                                "tab",
                                { active: i.value === "missed" },
                              ]),
                              onClick:
                                n[1] || (n[1] = (t) => (i.value = "missed")),
                            },
                            o(s(e)("callTabMissed")),
                            3,
                          ),
                        ]),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              c(
                s(P),
                { class: "page-bg" },
                {
                  default: l(() => [
                    m.value.length
                      ? (r(),
                        v(
                          s(z),
                          { key: 1, class: "list" },
                          {
                            default: l(() => [
                              (r(!0),
                              f(
                                E,
                                null,
                                G(
                                  m.value,
                                  (t) => (
                                    r(),
                                    v(
                                      s(j),
                                      { key: t.id },
                                      {
                                        default: l(() => [
                                          c(
                                            s(q),
                                            {
                                              button: "",
                                              detail: !1,
                                              lines: "none",
                                              class: "row",
                                              onClick: (H) => B(t),
                                            },
                                            {
                                              default: l(() => [
                                                u("div", ra, [
                                                  t.faceURL
                                                    ? (r(),
                                                      f(
                                                        "img",
                                                        {
                                                          key: 0,
                                                          src: t.faceURL,
                                                        },
                                                        null,
                                                        8,
                                                        da,
                                                      ))
                                                    : (r(),
                                                      f(
                                                        "span",
                                                        ua,
                                                        o(
                                                          (
                                                            t.nickname || "?"
                                                          ).slice(0, 1),
                                                        ),
                                                        1,
                                                      )),
                                                ]),
                                                c(
                                                  s(J),
                                                  null,
                                                  {
                                                    default: l(() => [
                                                      u(
                                                        "div",
                                                        {
                                                          class: p([
                                                            "name",
                                                            { miss: b(t) },
                                                          ]),
                                                        },
                                                        o(
                                                          t.nickname ||
                                                            t.userID ||
                                                            s(e)("callLabel"),
                                                        ),
                                                        3,
                                                      ),
                                                      u("div", ia, [
                                                        C(
                                                          o(D(t)) +
                                                            " · " +
                                                            o(
                                                              t.mediaType ===
                                                                "video"
                                                                ? s(e)("video")
                                                                : s(e)(
                                                                    "voiceShort",
                                                                  ),
                                                            ) +
                                                            " · " +
                                                            o(S(t.status)) +
                                                            " ",
                                                          1,
                                                        ),
                                                        t.duration
                                                          ? (r(),
                                                            f(
                                                              "span",
                                                              fa,
                                                              " · " +
                                                                o(t.duration),
                                                              1,
                                                            ))
                                                          : w("", !0),
                                                      ]),
                                                    ]),
                                                    _: 2,
                                                  },
                                                  1024,
                                                ),
                                                u(
                                                  "div",
                                                  _a,
                                                  o(T(t.createdAt)),
                                                  1,
                                                ),
                                              ]),
                                              _: 2,
                                            },
                                            1032,
                                            ["onClick"],
                                          ),
                                          c(
                                            s(K),
                                            { side: "end" },
                                            {
                                              default: l(() => [
                                                c(
                                                  s(Q),
                                                  {
                                                    color: "danger",
                                                    onClick: (H) => L(t),
                                                  },
                                                  {
                                                    default: l(() => [
                                                      C(o(s(e)("delete")), 1),
                                                    ]),
                                                    _: 1,
                                                  },
                                                  8,
                                                  ["onClick"],
                                                ),
                                              ]),
                                              _: 2,
                                            },
                                            1024,
                                          ),
                                        ]),
                                        _: 2,
                                      },
                                      1024,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ]),
                            _: 1,
                          },
                        ))
                      : (r(), f("div", ca, o(s(e)("noCallRecords")), 1)),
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
  ba = na(va, [["__scopeId", "data-v-efe17adf"]]);
export { ba as default };
