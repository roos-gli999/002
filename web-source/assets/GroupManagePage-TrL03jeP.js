import {
  bB as ne,
  q as oe,
  E as le,
  $ as w,
  a as o,
  D as re,
  bb as ie,
  I as b,
  r as D,
  at as ce,
  m as de,
  z as ue,
  b as g,
  s as r,
  ae as ve,
  af as pe,
  ag as fe,
  ah as he,
  ai as ge,
  A as E,
  t as d,
  a2 as we,
  c as m,
  F as $,
  d as t,
  bE as f,
  f as A,
  a1 as me,
  l as c,
  cF as C,
  cM as x,
  cN as _,
  aH as L,
  cO as y,
} from "./index-0evPGM2y.js";
import { _ as _e } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ke = { key: 0, class: "empty sub-text" },
  be = { class: "mine-menu single block" },
  ye = { class: "row switch-row" },
  Me = { class: "col" },
  Ie = { class: "hint sub-text" },
  Ne = { class: "row switch-row" },
  Ae = { class: "row switch-row" },
  Ce = { class: "row switch-row" },
  xe = { class: "row switch-row" },
  Fe = { class: "row switch-row" },
  Be = { class: "mine-menu single block" },
  Te = { key: 0, class: "row switch-row" },
  Ve = { class: "col" },
  Ge = { key: 1, class: "row switch-row" },
  je = { class: "col" },
  Se = { class: "value" },
  Pe = { class: "mine-menu single block" },
  He = { key: 2, class: "empty sub-text" },
  De = {
    __name: "GroupManagePage",
    setup(Ee) {
      const { t: n } = de(),
        F = re(),
        B = ue(),
        i = String(F.params.groupID || F.params.channelID || ""),
        p = ne(),
        M = D(!0),
        l = D(null),
        T = c(() => {
          var e;
          return Number((e = l.value) == null ? void 0 : e.type) === 3;
        }),
        O = c(() => (T.value ? `/channel/${i}` : `/group/${i}`)),
        R = c(() => (T.value ? "频道管理" : n("groupManage"))),
        V = c(() => {
          var e, a;
          return p
            ? ((e = l.value) == null ? void 0 : e.can_send_message) === !1
            : Number((a = l.value) == null ? void 0 : a.status) === x.Muted;
        }),
        q = c(() => {
          var e;
          return ((e = l.value) == null ? void 0 : e.can_send_media) !== !1;
        }),
        z = c(() => {
          var e;
          return ((e = l.value) == null ? void 0 : e.can_send_links) !== !1;
        }),
        J = c(() => {
          var e;
          return ((e = l.value) == null ? void 0 : e.can_add_members) !== !1;
        }),
        K = c(() => {
          var e;
          return !!((e = l.value) != null && e.can_pin_messages);
        }),
        Q = c(() => {
          var e;
          return !!((e = l.value) != null && e.member_protection);
        }),
        G = c(() => {
          var e;
          return (
            Number((e = l.value) == null ? void 0 : e.lookMemberInfo) ===
            _.NotAllowed
          );
        }),
        j = c(() => {
          var e;
          return (
            Number((e = l.value) == null ? void 0 : e.applyMemberFriend) ===
            _.NotAllowed
          );
        }),
        U = c(() => {
          var a, s;
          if (p)
            return (a = l.value) != null && a.join_approval
              ? n("verifyNeedMessage")
              : n("verifyAnyone");
          const e = Number((s = l.value) == null ? void 0 : s.needVerification);
          return e === y.AllNot
            ? n("verifyAnyone")
            : e === y.AllNeed
              ? n("verifyNeedMessage")
              : n("verifyInviteNoCheck");
        }),
        u = async (e, a = "dark") => {
          await (
            await ce.create({ message: e, duration: 1500, color: a })
          ).present();
        },
        h = (e) => {
          l.value = { ...l.value, ...e };
        },
        W = async () => {
          M.value = !0;
          try {
            if (p) l.value = (await ie(i)) || null;
            else {
              const { data: e } = await b.getSpecifiedGroupsInfo([i]);
              l.value = (e == null ? void 0 : e[0]) || null;
            }
          } catch (e) {
            ((l.value = null),
              await u(
                (e == null ? void 0 : e.errMsg) || n("fetchFailed"),
                "danger",
              ));
          } finally {
            M.value = !1;
          }
        },
        X = async (e) => {
          const a = e.detail.checked;
          if (a !== V.value)
            try {
              p
                ? (await C(i, { can_send_message: !a }),
                  h({ can_send_message: !a }))
                : (await b.changeGroupMute({ groupID: i, isMute: a }),
                  h({ status: a ? x.Muted : x.Ok }));
            } catch (s) {
              await u(
                (s == null ? void 0 : s.errMsg) || n("setFailed"),
                "danger",
              );
            }
        },
        k = async (e, a) => {
          var P, H;
          const s = !!a.detail.checked,
            v = !!((P = l.value) != null && P[e]),
            te = [
              "can_send_media",
              "can_send_links",
              "can_add_members",
            ].includes(e)
              ? ((H = l.value) == null ? void 0 : H[e]) !== !1
              : v;
          if (s !== te)
            try {
              (await C(i, { [e]: s }), h({ [e]: s }));
            } catch (N) {
              await u(
                (N == null ? void 0 : N.errMsg) || n("setFailed"),
                "danger",
              );
            }
        },
        Y = async (e) => {
          const a = e.detail.checked;
          if (a === G.value) return;
          const s = a ? _.NotAllowed : _.Allowed;
          try {
            (await b.setGroupInfo({ groupID: i, lookMemberInfo: s }),
              h({ lookMemberInfo: s }));
          } catch (v) {
            await u(
              (v == null ? void 0 : v.errMsg) || n("setFailed"),
              "danger",
            );
          }
        },
        Z = async (e) => {
          const a = e.detail.checked;
          if (a === j.value) return;
          const s = a ? _.NotAllowed : _.Allowed;
          try {
            (await b.setGroupInfo({ groupID: i, applyMemberFriend: s }),
              h({ applyMemberFriend: s }));
          } catch (v) {
            await u(
              (v == null ? void 0 : v.errMsg) || n("setFailed"),
              "danger",
            );
          }
        },
        ee = async () => {
          if (p) {
            await (
              await L.create({
                header: n("joinVerification"),
                buttons: [
                  { text: n("verifyNeedMessage"), handler: () => void S(!0) },
                  { text: n("verifyAnyone"), handler: () => void S(!1) },
                  { text: n("cancel"), role: "cancel" },
                ],
              })
            ).present();
            return;
          }
          await (
            await L.create({
              header: n("joinVerification"),
              buttons: [
                {
                  text: n("verifyInviteNoCheck"),
                  handler: () => void I(y.ApplyNeedInviteNot),
                },
                {
                  text: n("verifyNeedMessage"),
                  handler: () => void I(y.AllNeed),
                },
                { text: n("verifyAnyone"), handler: () => void I(y.AllNot) },
                { text: n("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        S = async (e) => {
          var a;
          if (!!((a = l.value) != null && a.join_approval) !== e)
            try {
              (await C(i, { join_approval: e }),
                h({ join_approval: e }),
                await u(n("updated"), "success"));
            } catch (s) {
              await u(
                (s == null ? void 0 : s.errMsg) || n("setFailed"),
                "danger",
              );
            }
        },
        I = async (e) => {
          var a;
          if (Number((a = l.value) == null ? void 0 : a.needVerification) !== e)
            try {
              (await b.setGroupInfo({ groupID: i, needVerification: e }),
                h({ needVerification: e }),
                await u(n("updated"), "success"));
            } catch (s) {
              await u(
                (s == null ? void 0 : s.errMsg) || n("setFailed"),
                "danger",
              );
            }
        },
        ae = () => {
          B.push(`/group/${i}/members?mode=admin`);
        },
        se = () => {
          B.push(`/group/${i}/members?mode=transfer`);
        };
      return (
        oe(() => void W()),
        (e, a) => (
          g(),
          le(o(me), null, {
            default: w(() => [
              r(
                o(ve),
                { class: "ion-no-border" },
                {
                  default: w(() => [
                    r(o(pe), null, {
                      default: w(() => [
                        r(
                          o(fe),
                          { slot: "start" },
                          {
                            default: w(() => [
                              r(
                                o(he),
                                { "default-href": O.value, text: "" },
                                null,
                                8,
                                ["default-href"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        r(o(ge), null, {
                          default: w(() => [E(d(R.value), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              r(
                o(we),
                { class: "page-bg" },
                {
                  default: w(() => [
                    M.value
                      ? (g(), m("div", ke, d(o(n)("loading")), 1))
                      : l.value
                        ? (g(),
                          m(
                            $,
                            { key: 1 },
                            [
                              t("div", be, [
                                t("div", ye, [
                                  t("div", Me, [
                                    t("div", null, d(o(n)("muteAll")), 1),
                                    t("div", Ie, d(o(n)("muteAllHint")), 1),
                                  ]),
                                  r(
                                    o(f),
                                    {
                                      checked: V.value,
                                      onIonChange: a[0] || (a[0] = (s) => X(s)),
                                    },
                                    null,
                                    8,
                                    ["checked"],
                                  ),
                                ]),
                                o(p)
                                  ? (g(),
                                    m(
                                      $,
                                      { key: 0 },
                                      [
                                        t("div", Ne, [
                                          a[8] ||
                                            (a[8] = t(
                                              "div",
                                              { class: "col" },
                                              [
                                                t(
                                                  "div",
                                                  null,
                                                  "允许发送图片/视频",
                                                ),
                                                t(
                                                  "div",
                                                  { class: "hint sub-text" },
                                                  "关闭后成员无法发送媒体",
                                                ),
                                              ],
                                              -1,
                                            )),
                                          r(
                                            o(f),
                                            {
                                              checked: q.value,
                                              onIonChange:
                                                a[1] ||
                                                (a[1] = (s) =>
                                                  k("can_send_media", s)),
                                            },
                                            null,
                                            8,
                                            ["checked"],
                                          ),
                                        ]),
                                        t("div", Ae, [
                                          a[9] ||
                                            (a[9] = t(
                                              "div",
                                              { class: "col" },
                                              [t("div", null, "允许发送链接")],
                                              -1,
                                            )),
                                          r(
                                            o(f),
                                            {
                                              checked: z.value,
                                              onIonChange:
                                                a[2] ||
                                                (a[2] = (s) =>
                                                  k("can_send_links", s)),
                                            },
                                            null,
                                            8,
                                            ["checked"],
                                          ),
                                        ]),
                                        t("div", Ce, [
                                          a[10] ||
                                            (a[10] = t(
                                              "div",
                                              { class: "col" },
                                              [t("div", null, "允许添加成员")],
                                              -1,
                                            )),
                                          r(
                                            o(f),
                                            {
                                              checked: J.value,
                                              onIonChange:
                                                a[3] ||
                                                (a[3] = (s) =>
                                                  k("can_add_members", s)),
                                            },
                                            null,
                                            8,
                                            ["checked"],
                                          ),
                                        ]),
                                        t("div", xe, [
                                          a[11] ||
                                            (a[11] = t(
                                              "div",
                                              { class: "col" },
                                              [t("div", null, "允许置顶消息")],
                                              -1,
                                            )),
                                          r(
                                            o(f),
                                            {
                                              checked: K.value,
                                              onIonChange:
                                                a[4] ||
                                                (a[4] = (s) =>
                                                  k("can_pin_messages", s)),
                                            },
                                            null,
                                            8,
                                            ["checked"],
                                          ),
                                        ]),
                                        t("div", Fe, [
                                          a[12] ||
                                            (a[12] = t(
                                              "div",
                                              { class: "col" },
                                              [
                                                t("div", null, "成员保护"),
                                                t(
                                                  "div",
                                                  { class: "hint sub-text" },
                                                  "开启后限制查看资料/加好友",
                                                ),
                                              ],
                                              -1,
                                            )),
                                          r(
                                            o(f),
                                            {
                                              checked: Q.value,
                                              onIonChange:
                                                a[5] ||
                                                (a[5] = (s) =>
                                                  k("member_protection", s)),
                                            },
                                            null,
                                            8,
                                            ["checked"],
                                          ),
                                        ]),
                                      ],
                                      64,
                                    ))
                                  : A("", !0),
                              ]),
                              t("div", Be, [
                                o(p)
                                  ? A("", !0)
                                  : (g(),
                                    m("div", Te, [
                                      t("div", Ve, [
                                        t(
                                          "div",
                                          null,
                                          d(o(n)("forbidViewMemberProfile")),
                                          1,
                                        ),
                                      ]),
                                      r(
                                        o(f),
                                        {
                                          checked: G.value,
                                          onIonChange:
                                            a[6] || (a[6] = (s) => Y(s)),
                                        },
                                        null,
                                        8,
                                        ["checked"],
                                      ),
                                    ])),
                                o(p)
                                  ? A("", !0)
                                  : (g(),
                                    m("div", Ge, [
                                      t("div", je, [
                                        t(
                                          "div",
                                          null,
                                          d(o(n)("forbidAddMemberAsFriend")),
                                          1,
                                        ),
                                      ]),
                                      r(
                                        o(f),
                                        {
                                          checked: j.value,
                                          onIonChange:
                                            a[7] || (a[7] = (s) => Z(s)),
                                        },
                                        null,
                                        8,
                                        ["checked"],
                                      ),
                                    ])),
                                t(
                                  "div",
                                  { class: "row between", onClick: ee },
                                  [
                                    t(
                                      "span",
                                      null,
                                      d(o(n)("joinVerification")),
                                      1,
                                    ),
                                    t("span", Se, [
                                      E(d(U.value) + " ", 1),
                                      a[13] ||
                                        (a[13] = t(
                                          "span",
                                          { class: "app-arrow" },
                                          null,
                                          -1,
                                        )),
                                    ]),
                                  ],
                                ),
                              ]),
                              t("div", Pe, [
                                t(
                                  "div",
                                  { class: "row between", onClick: ae },
                                  [
                                    t("span", null, d(o(n)("setAdmins")), 1),
                                    a[14] ||
                                      (a[14] = t(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                                t(
                                  "div",
                                  { class: "row between", onClick: se },
                                  [
                                    t(
                                      "span",
                                      null,
                                      d(o(n)("transferOwner")),
                                      1,
                                    ),
                                    a[15] ||
                                      (a[15] = t(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      )),
                                  ],
                                ),
                              ]),
                            ],
                            64,
                          ))
                        : (g(), m("div", He, d(o(n)("groupLoadFailed")), 1)),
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
  Re = _e(De, [["__scopeId", "data-v-59de1e4c"]]);
export { Re as default };
