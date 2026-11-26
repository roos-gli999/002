import {
  bB as H,
  E as N,
  $ as n,
  a as t,
  D as F,
  z as V,
  b as c,
  s as o,
  ae as E,
  af as P,
  ag as y,
  ah as T,
  ai as $,
  A as I,
  t as d,
  bS as j,
  a2 as R,
  d as r,
  c as m,
  F as q,
  B as z,
  f as b,
  e as A,
  a3 as G,
  a1 as K,
  l as w,
  m as L,
  bv as U,
  bu as J,
  I as O,
  r as M,
  at as Q,
} from "./index-0evPGM2y.js";
import { _ as W } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const X = { class: "tip sub-text" },
  Y = { class: "mine-menu single block" },
  Z = ["onClick"],
  ee = { key: 0, class: "check" },
  ae = { class: "mine-menu single block" },
  te = { key: 0, class: "check" },
  se = { key: 0, class: "custom" },
  le = ["placeholder"],
  ne = {
    __name: "MuteMemberPage",
    setup(oe) {
      const { t: a } = L(),
        g = F(),
        D = V(),
        x = H(),
        i = String(g.params.groupID || ""),
        v = String(g.query.userID || ""),
        B = w(() => `/group/${i}/members`),
        h = w(() => [
          { label: a("mute10Minutes"), value: 10 * 60 },
          { label: a("mute1Hour"), value: 60 * 60 },
          { label: a("mute12Hours"), value: 12 * 60 * 60 },
          { label: a("mute1Day"), value: 24 * 60 * 60 },
          { label: a("cancelMute"), value: 0 },
        ]),
        u = M(4),
        f = M(""),
        _ = M(!1),
        C = (s) => {
          u.value = s;
        },
        p = async (s, l = "dark") => {
          await (
            await Q.create({ message: s, duration: 1600, color: l })
          ).present();
        },
        S = async () => {
          var l;
          if (!i || !v) return p(a("operationFailed"), "danger");
          let s = 0;
          if (u.value < 5)
            s = ((l = h.value[u.value]) == null ? void 0 : l.value) || 0;
          else {
            const e = Number(f.value);
            if (!Number.isFinite(e) || e < 0)
              return p(a("plsEnterMuteDays"), "danger");
            s = Math.floor(e * 24 * 60 * 60);
          }
          _.value = !0;
          try {
            (x
              ? s <= 0
                ? await U(i, v)
                : await J(i, v, Math.max(1, Math.ceil(s / 60)))
              : await O.changeGroupMemberMute({
                  groupID: i,
                  userID: v,
                  mutedSeconds: s,
                }),
              await p(a("setSuccessfully"), "success"),
              await D.back());
          } catch (e) {
            await p(
              (e == null ? void 0 : e.errMsg) ||
                (e == null ? void 0 : e.message) ||
                a("setFailed"),
              "danger",
            );
          } finally {
            _.value = !1;
          }
        };
      return (s, l) => (
        c(),
        N(t(K), null, {
          default: n(() => [
            o(
              t(E),
              { class: "ion-no-border" },
              {
                default: n(() => [
                  o(t(P), null, {
                    default: n(() => [
                      o(
                        t(y),
                        { slot: "start" },
                        {
                          default: n(() => [
                            o(
                              t(T),
                              { "default-href": B.value, text: "" },
                              null,
                              8,
                              ["default-href"],
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                      o(t($), null, {
                        default: n(() => [I(d(t(a)("setMute")), 1)]),
                        _: 1,
                      }),
                      o(
                        t(y),
                        { slot: "end" },
                        {
                          default: n(() => [
                            o(
                              t(j),
                              { disabled: _.value, onClick: S },
                              {
                                default: n(() => [I(d(t(a)("done")), 1)]),
                                _: 1,
                              },
                              8,
                              ["disabled"],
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
            o(
              t(R),
              { class: "page-bg" },
              {
                default: n(() => [
                  r("div", X, d(t(a)("setMuteHint")), 1),
                  r("div", Y, [
                    (c(!0),
                    m(
                      q,
                      null,
                      z(
                        h.value,
                        (e, k) => (
                          c(),
                          m(
                            "div",
                            {
                              key: e.value,
                              class: "row between",
                              onClick: (ue) => C(k),
                            },
                            [
                              r("span", null, d(e.label), 1),
                              u.value === k
                                ? (c(), m("span", ee, "✓"))
                                : b("", !0),
                            ],
                            8,
                            Z,
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                  r("div", ae, [
                    r(
                      "div",
                      {
                        class: "row between",
                        onClick: l[0] || (l[0] = (e) => (u.value = 10)),
                      },
                      [
                        r("span", null, d(t(a)("customMuteDays")), 1),
                        u.value === 10 ? (c(), m("span", te, "✓")) : b("", !0),
                      ],
                    ),
                    u.value === 10
                      ? (c(),
                        m("div", se, [
                          A(
                            r(
                              "input",
                              {
                                "onUpdate:modelValue":
                                  l[1] || (l[1] = (e) => (f.value = e)),
                                class: "input",
                                type: "number",
                                min: "0",
                                step: "0.5",
                                placeholder: t(a)("plsEnterMuteDays"),
                              },
                              null,
                              8,
                              le,
                            ),
                            [[G, f.value]],
                          ),
                        ]))
                      : b("", !0),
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
  ie = W(ne, [["__scopeId", "data-v-afdf14e5"]]);
export { ie as default };
