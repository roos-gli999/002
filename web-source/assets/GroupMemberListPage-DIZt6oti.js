import {
  W as ne,
  bB as oe,
  q as le,
  E as T,
  $ as v,
  a as t,
  D as ue,
  bd as ie,
  bC as n,
  r as g,
  at as ce,
  m as de,
  z as fe,
  b as o,
  s as f,
  ae as ve,
  af as U,
  ag as E,
  ah as Ie,
  ai as pe,
  A as G,
  t as c,
  bS as me,
  f as w,
  bP as we,
  a2 as he,
  aw as ge,
  ax as ke,
  c as l,
  F as _e,
  B as be,
  d as C,
  n as De,
  bE as ye,
  a5 as A,
  a1 as Me,
  l as k,
  cI as Ce,
  I as P,
  aI as j,
  cJ as Le,
  cK as xe,
} from "./index-0evPGM2y.js";
import { _ as Oe } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Te = { key: 0, class: "tip sub-text" },
  Ae = { key: 1, class: "tip sub-text" },
  Re = { key: 2, class: "list" },
  $e = ["onClick"],
  Ne = { class: "app-avatar sm" },
  Be = ["src"],
  Se = { key: 1 },
  Ve = { class: "label" },
  Fe = { class: "name-row" },
  Ue = { class: "name" },
  Ee = { key: 1, class: "ops" },
  Ge = ["onClick"],
  Pe = ["onClick"],
  je = { key: 2, class: "pick" },
  Ke = { key: 3, class: "empty sub-text" },
  He = {
    __name: "GroupMemberListPage",
    setup(qe) {
      const { t: r } = de(),
        R = ue(),
        b = fe(),
        p = ne(),
        $ = oe(),
        d = String(R.params.groupID || ""),
        u = k(() => {
          const e = String(R.query.mode || "view");
          return e === "admin" || e === "transfer" ? e : "view";
        }),
        K = k(() =>
          u.value === "view" ? `/group/${d}` : `/group/${d}/manage`,
        ),
        H = k(() =>
          u.value === "admin"
            ? r("setAdmin")
            : u.value === "transfer"
              ? r("transferOwner")
              : r("groupMembers"),
        ),
        L = g(""),
        I = g([]),
        _ = g(!1),
        x = g(!0),
        O = g(n.Nomal),
        D = g(!1),
        N = k(() => {
          const e = L.value.trim().toLowerCase();
          let s = [...I.value].sort((a, i) => {
            const h = Number(a.roleLevel || 0),
              F = Number(i.roleLevel || 0);
            return h !== F ? F - h : (i.joinTime || 0) - (a.joinTime || 0);
          });
          return (
            u.value === "transfer" &&
              (s = s.filter((a) => a.userID !== p.selfInfo.userID)),
            u.value === "admin" &&
              (s = s.filter((a) => a.roleLevel !== n.Owner)),
            e
              ? s.filter((a) =>
                  `${a.nickname || ""}${a.userID}`.toLowerCase().includes(e),
                )
              : s
          );
        }),
        y = k(() => O.value === n.Owner),
        B = k(() => O.value === n.Admin),
        m = async (e, s = "dark") => {
          await (
            await ce.create({ message: e, duration: 1500, color: s })
          ).present();
        },
        S = (e) =>
          e.roleLevel === n.Owner
            ? r("groupOwner")
            : e.roleLevel === n.Admin
              ? r("admin")
              : "",
        q = (e) =>
          e.roleLevel === n.Owner
            ? "owner"
            : e.roleLevel === n.Admin
              ? "admin"
              : "",
        z = (e) =>
          !D.value || e.userID === p.selfInfo.userID || e.roleLevel === n.Owner
            ? !1
            : !!(y.value || (B.value && e.roleLevel !== n.Admin)),
        J = (e) =>
          !D.value || e.userID === p.selfInfo.userID || e.roleLevel === n.Owner
            ? !1
            : !!(y.value || (B.value && e.roleLevel === n.Nomal)),
        W = (e) => {
          e != null &&
            e.userID &&
            b.push(
              `/group/${d}/mute-member?userID=${encodeURIComponent(e.userID)}`,
            );
        },
        Q = (e) =>
          y.value && e.userID !== p.selfInfo.userID && e.roleLevel !== n.Owner,
        V = (e) =>
          y.value && e.userID !== p.selfInfo.userID && e.roleLevel !== n.Owner,
        X = (e, s) => {
          I.value = I.value.map((a) => (a.userID === e ? { ...a, ...s } : a));
        },
        M = async (e = !1) => {
          if (!_.value) {
            _.value = !0;
            try {
              const s = await ie(d);
              ((I.value = s),
                (x.value = !1),
                (D.value = I.value.some(
                  (i) => i.userID === p.selfInfo.userID,
                )));
              const a = I.value.find((i) => i.userID === p.selfInfo.userID);
              a && (O.value = a.roleLevel || n.Nomal);
            } catch (s) {
              (e && (I.value = []),
                await m(
                  (s == null ? void 0 : s.errMsg) || r("fetchFailed"),
                  "danger",
                ));
            } finally {
              _.value = !1;
            }
          }
        },
        Y = () => {
          x.value && M(!1);
        },
        Z = async (e) => {
          try {
            await M(!0);
          } finally {
            e.target.complete();
          }
        },
        ee = () => {
          b.push(`/group/${d}/invite`);
        },
        ae = (e) => {
          if (u.value === "transfer") {
            V(e) && se(e);
            return;
          }
          u.value !== "admin" &&
            e != null &&
            e.userID &&
            b.push(`/user/${e.userID}`);
        },
        re = async (e, s) => {
          const a = s.detail.checked,
            i = e.roleLevel === n.Admin;
          if (a !== i)
            try {
              ($
                ? await Ce(d, e.userID, a ? 1 : 0)
                : await P.setGroupMemberInfo({
                    groupID: d,
                    userID: e.userID,
                    roleLevel: a ? n.Admin : n.Nomal,
                  }),
                X(e.userID, { roleLevel: a ? n.Admin : n.Nomal }),
                await m(r("setSuccessfully"), "success"));
            } catch (h) {
              (await m(
                (h == null ? void 0 : h.errMsg) || r("operationFailed"),
                "danger",
              ),
                await M(!0));
            }
        },
        se = async (e) => {
          await (
            await j.create({
              header: r("confirmTransferOwner"),
              message: r("transferOwnerMessage", {
                name: e.nickname || e.userID,
              }),
              buttons: [
                { text: r("cancel"), role: "cancel" },
                {
                  text: r("transfer"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      ($
                        ? await xe(d, e.userID)
                        : await P.transferGroupOwner({
                            groupID: d,
                            newOwnerUserID: e.userID,
                          }),
                        await m(r("ownerTransferred"), "success"),
                        await b.replace(`/group/${d}/manage`));
                    } catch (a) {
                      await m(
                        (a == null ? void 0 : a.errMsg) || r("transferFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        te = async (e) => {
          await (
            await j.create({
              header: r("confirmRemoveMember"),
              message: r("removeMemberMessage", {
                name: e.nickname || e.userID,
              }),
              buttons: [
                { text: r("cancel"), role: "cancel" },
                {
                  text: r("remove"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await Le(d, e.userID),
                        (I.value = I.value.filter(
                          (a) => a.userID !== e.userID,
                        )),
                        await m(r("removed"), "success"));
                    } catch (a) {
                      await m(
                        (a == null ? void 0 : a.errMsg) || r("removeFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        };
      return (
        le(() => void M(!0)),
        (e, s) => (
          o(),
          T(t(Me), null, {
            default: v(() => [
              f(
                t(ve),
                { class: "ion-no-border" },
                {
                  default: v(() => [
                    f(t(U), null, {
                      default: v(() => [
                        f(
                          t(E),
                          { slot: "start" },
                          {
                            default: v(() => [
                              f(
                                t(Ie),
                                { "default-href": K.value, text: "" },
                                null,
                                8,
                                ["default-href"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        f(t(pe), null, {
                          default: v(() => [G(c(H.value), 1)]),
                          _: 1,
                        }),
                        u.value === "view" && D.value
                          ? (o(),
                            T(
                              t(E),
                              { key: 0, slot: "end" },
                              {
                                default: v(() => [
                                  f(
                                    t(me),
                                    { onClick: ee },
                                    {
                                      default: v(() => [
                                        G(c(t(r)("invite")), 1),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ))
                          : w("", !0),
                      ]),
                      _: 1,
                    }),
                    f(t(U), null, {
                      default: v(() => [
                        f(
                          t(we),
                          {
                            modelValue: L.value,
                            "onUpdate:modelValue":
                              s[0] || (s[0] = (a) => (L.value = a)),
                            placeholder: t(r)("searchMembers"),
                            debounce: 200,
                          },
                          null,
                          8,
                          ["modelValue", "placeholder"],
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              f(
                t(he),
                { class: "page-bg" },
                {
                  default: v(() => [
                    f(
                      t(ge),
                      {
                        slot: "fixed",
                        onIonRefresh: s[1] || (s[1] = (a) => Z(a)),
                      },
                      { default: v(() => [f(t(ke))]), _: 1 },
                    ),
                    u.value === "admin"
                      ? (o(), l("div", Te, c(t(r)("adminToggleTip")), 1))
                      : u.value === "transfer"
                        ? (o(), l("div", Ae, c(t(r)("transferOwnerTip")), 1))
                        : w("", !0),
                    N.value.length
                      ? (o(),
                        l("div", Re, [
                          (o(!0),
                          l(
                            _e,
                            null,
                            be(
                              N.value,
                              (a) => (
                                o(),
                                l(
                                  "div",
                                  {
                                    key: a.userID,
                                    class: "app-cell",
                                    onClick: (i) => ae(a),
                                  },
                                  [
                                    C("div", Ne, [
                                      a.faceURL
                                        ? (o(),
                                          l(
                                            "img",
                                            { key: 0, src: a.faceURL },
                                            null,
                                            8,
                                            Be,
                                          ))
                                        : (o(),
                                          l(
                                            "span",
                                            Se,
                                            c((a.nickname || "?").slice(0, 1)),
                                            1,
                                          )),
                                    ]),
                                    C("div", Ve, [
                                      C("div", Fe, [
                                        C(
                                          "span",
                                          Ue,
                                          c(a.nickname || a.userID),
                                          1,
                                        ),
                                        S(a)
                                          ? (o(),
                                            l(
                                              "span",
                                              {
                                                key: 0,
                                                class: De(["badge", q(a)]),
                                              },
                                              c(S(a)),
                                              3,
                                            ))
                                          : w("", !0),
                                      ]),
                                    ]),
                                    u.value === "admin" && Q(a)
                                      ? (o(),
                                        T(
                                          t(ye),
                                          {
                                            key: 0,
                                            checked: a.roleLevel === t(n).Admin,
                                            onClick:
                                              s[2] ||
                                              (s[2] = A(() => {}, ["stop"])),
                                            onIonChange: (i) => re(a, i),
                                          },
                                          null,
                                          8,
                                          ["checked", "onIonChange"],
                                        ))
                                      : u.value === "view"
                                        ? (o(),
                                          l("div", Ee, [
                                            J(a)
                                              ? (o(),
                                                l(
                                                  "span",
                                                  {
                                                    key: 0,
                                                    class: "kick mute",
                                                    onClick: A(
                                                      (i) => W(a),
                                                      ["stop"],
                                                    ),
                                                  },
                                                  c(t(r)("setMute")),
                                                  9,
                                                  Ge,
                                                ))
                                              : w("", !0),
                                            z(a)
                                              ? (o(),
                                                l(
                                                  "span",
                                                  {
                                                    key: 1,
                                                    class: "kick",
                                                    onClick: A(
                                                      (i) => te(a),
                                                      ["stop"],
                                                    ),
                                                  },
                                                  c(t(r)("remove")),
                                                  9,
                                                  Pe,
                                                ))
                                              : w("", !0),
                                          ]))
                                        : u.value === "transfer" && V(a)
                                          ? (o(),
                                            l("span", je, c(t(r)("select")), 1))
                                          : w("", !0),
                                  ],
                                  8,
                                  $e,
                                )
                              ),
                            ),
                            128,
                          )),
                        ]))
                      : (o(),
                        l(
                          "div",
                          Ke,
                          c(_.value ? t(r)("loading") : t(r)("noMembers")),
                          1,
                        )),
                    x.value && !_.value
                      ? (o(),
                        l(
                          "div",
                          { key: 4, class: "load-more sub-text", onClick: Y },
                          c(t(r)("loadMore")),
                          1,
                        ))
                      : w("", !0),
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
  We = Oe(He, [["__scopeId", "data-v-72e2f3dd"]]);
export { We as default };
