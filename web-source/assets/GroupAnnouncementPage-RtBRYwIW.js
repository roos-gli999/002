import {
  W as $,
  bB as j,
  q as O,
  E as x,
  $ as l,
  a as e,
  D as R,
  bc as q,
  bd as z,
  bC as D,
  I as P,
  r as d,
  at as K,
  m as W,
  b as s,
  s as f,
  ae as J,
  af as Q,
  ag as G,
  ah as X,
  ai as Y,
  A as S,
  t as u,
  bS as E,
  f as N,
  a2 as Z,
  c as v,
  F as ee,
  bV as ae,
  d as te,
  a1 as se,
  cP as ne,
  l as oe,
  cH as le,
} from "./index-0evPGM2y.js";
import { _ as ue } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const re = { key: 0, class: "empty sub-text" },
  ce = { key: 0, class: "card" },
  ie = { key: 0, class: "content" },
  de = { key: 1, class: "empty-inner sub-text" },
  fe = { key: 2, class: "meta sub-text" },
  ve = { key: 1, class: "card edit" },
  me = { class: "count sub-text" },
  pe = {
    __name: "GroupAnnouncementPage",
    setup(_e) {
      const { t } = W(),
        F = R(),
        A = $(),
        r = String(F.params.groupID || ""),
        T = j(),
        M = d(!0),
        I = d(!1),
        b = d(!1),
        c = d(""),
        m = d(""),
        g = d(0),
        y = d(!1),
        C = oe(() => (g.value ? le(g.value) : "")),
        w = async (a, n = "dark") => {
          await (
            await K.create({ message: a, duration: 1500, color: n })
          ).present();
        },
        U = async () => {
          var a, n, p;
          M.value = !0;
          try {
            if (T) {
              const [h, k] = await Promise.all([
                  q(r, { page: 1, pageSize: 1 }),
                  z(r).catch(() => []),
                ]),
                _ = (a = h.list) == null ? void 0 : a[0];
              ((c.value = (_ == null ? void 0 : _.content) || ""),
                (m.value = c.value),
                (g.value = (_ == null ? void 0 : _.createTime) || 0));
              const B = k.find((L) => L.userID === A.selfInfo.userID),
                V = Number((B == null ? void 0 : B.roleLevel) || 0);
              y.value = V === D.Owner || V === D.Admin;
              return;
            }
            const { data: i } = await P.getSpecifiedGroupsInfo([r]),
              o = i == null ? void 0 : i[0];
            ((c.value = (o == null ? void 0 : o.notification) || ""),
              (m.value = c.value),
              (g.value = (o == null ? void 0 : o.notificationUpdateTime) || 0));
            try {
              const h = await P.getSpecifiedGroupMembersInfo({
                  groupID: r,
                  userIDList: [A.selfInfo.userID],
                }),
                k =
                  (p =
                    (n = h == null ? void 0 : h.data) == null
                      ? void 0
                      : n[0]) == null
                    ? void 0
                    : p.roleLevel;
              y.value = k === D.Owner || k === D.Admin;
            } catch {
              y.value =
                (o == null ? void 0 : o.ownerUserID) === A.selfInfo.userID;
            }
          } catch (i) {
            await w(
              (i == null ? void 0 : i.errMsg) || t("fetchFailed"),
              "danger",
            );
          } finally {
            M.value = !1;
          }
        },
        H = async () => {
          b.value = !0;
          try {
            const a = m.value.trim();
            if (T) {
              if (!a) {
                await w(t("announcementPlaceholder"), "danger");
                return;
              }
              await ne(r, a);
            } else await P.setGroupInfo({ groupID: r, notification: a });
            ((c.value = a),
              (g.value = Date.now()),
              (I.value = !1),
              await w(t("announcementPublished"), "success"));
          } catch (a) {
            await w(
              (a == null ? void 0 : a.errMsg) || t("publishFailed"),
              "danger",
            );
          } finally {
            b.value = !1;
          }
        };
      return (
        O(() => void U()),
        (a, n) => (
          s(),
          x(e(se), null, {
            default: l(() => [
              f(
                e(J),
                { class: "ion-no-border" },
                {
                  default: l(() => [
                    f(e(Q), null, {
                      default: l(() => [
                        f(
                          e(G),
                          { slot: "start" },
                          {
                            default: l(() => [
                              f(
                                e(X),
                                { "default-href": `/group/${e(r)}`, text: "" },
                                null,
                                8,
                                ["default-href"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        f(e(Y), null, {
                          default: l(() => [
                            S(u(e(t)("groupAnnouncement")), 1),
                          ]),
                          _: 1,
                        }),
                        y.value
                          ? (s(),
                            x(
                              e(G),
                              { key: 0, slot: "end" },
                              {
                                default: l(() => [
                                  I.value
                                    ? (s(),
                                      x(
                                        e(E),
                                        {
                                          key: 1,
                                          disabled: b.value,
                                          onClick: H,
                                        },
                                        {
                                          default: l(() => [
                                            S(
                                              u(
                                                b.value
                                                  ? e(t)("publishing")
                                                  : e(t)("publish"),
                                              ),
                                              1,
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                        8,
                                        ["disabled"],
                                      ))
                                    : (s(),
                                      x(
                                        e(E),
                                        {
                                          key: 0,
                                          onClick:
                                            n[0] ||
                                            (n[0] = (p) => (I.value = !0)),
                                        },
                                        {
                                          default: l(() => [
                                            S(u(e(t)("edit")), 1),
                                          ]),
                                          _: 1,
                                        },
                                      )),
                                ]),
                                _: 1,
                              },
                            ))
                          : N("", !0),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              f(
                e(Z),
                { class: "page-bg" },
                {
                  default: l(() => [
                    M.value
                      ? (s(), v("div", re, u(e(t)("loading")), 1))
                      : (s(),
                        v(
                          ee,
                          { key: 1 },
                          [
                            I.value
                              ? (s(),
                                v("div", ve, [
                                  f(
                                    e(ae),
                                    {
                                      modelValue: m.value,
                                      "onUpdate:modelValue":
                                        n[1] || (n[1] = (p) => (m.value = p)),
                                      "auto-grow": "",
                                      rows: 8,
                                      placeholder: e(t)(
                                        "announcementPlaceholder",
                                      ),
                                      maxlength: 500,
                                    },
                                    null,
                                    8,
                                    ["modelValue", "placeholder"],
                                  ),
                                  te("div", me, u(m.value.length) + "/500", 1),
                                ]))
                              : (s(),
                                v("div", ce, [
                                  c.value
                                    ? (s(), v("div", ie, u(c.value), 1))
                                    : (s(),
                                      v(
                                        "div",
                                        de,
                                        u(e(t)("noGroupAnnouncement")),
                                        1,
                                      )),
                                  C.value
                                    ? (s(),
                                      v(
                                        "div",
                                        fe,
                                        u(e(t)("updatedAt", { time: C.value })),
                                        1,
                                      ))
                                    : N("", !0),
                                ])),
                          ],
                          64,
                        )),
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
  Ie = ue(pe, [["__scopeId", "data-v-11383f93"]]);
export { Ie as default };
