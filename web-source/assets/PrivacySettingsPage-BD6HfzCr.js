import {
  W as Q,
  r as u,
  cU as B,
  au as X,
  E as V,
  $ as m,
  a as r,
  H as Y,
  P as Z,
  Q as G,
  cV as ee,
  cW as te,
  cX as se,
  y as ae,
  z as ne,
  b as L,
  s as c,
  ae as oe,
  af as le,
  ag as ie,
  ah as re,
  ai as ce,
  A as v,
  a2 as de,
  d as t,
  t as g,
  bE as k,
  c as ue,
  f as pe,
  a1 as we,
  aH as A,
  cY as _,
  aI as y,
  cZ as D,
  l as M,
  V as ve,
  S as ge,
  c_ as be,
  c$ as he,
  d0 as me,
  d1 as fe,
  m as ke,
  at as ye,
  d2 as Se,
  d3 as Ee,
  d4 as Ce,
} from "./index-0evPGM2y.js";
import { _ as Ie } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const xe = { class: "mine-menu single block" },
  Te = { class: "value" },
  Le = { class: "value" },
  Pe = { class: "value" },
  $e = { class: "row switch-row" },
  Be = { class: "row switch-row" },
  Ve = { class: "mine-menu single block" },
  Ae = { class: "row switch-row" },
  _e = { class: "row switch-row" },
  De = { class: "col" },
  Me = { class: "hint sub-text" },
  Fe = { key: 0, class: "row switch-row" },
  Oe = { class: "value" },
  Ne = { class: "mine-menu single block" },
  Ue = { class: "value" },
  He = { class: "mine-menu single block" },
  We = { class: "value" },
  qe = {
    __name: "PrivacySettingsPage",
    setup(Ke) {
      const { t: i } = ke(),
        F = ne(),
        O = Q(),
        n = ae({
          lastSeenVisibility: "所有人",
          phoneVisibility: "联系人",
          groupInvitePermission: "所有人",
          allowPhoneSearch: !0,
          allowShortIdSearch: !0,
          deviceLockEnabled: !1,
          twoStepEnabled: !1,
        }),
        b = u(0),
        C = u(0),
        I = u(B()),
        S = u(!1),
        h = u(!1),
        P = u(!1),
        E = u(0),
        f = u(!1),
        N = M(() => (S.value ? "已设置" : "未设置")),
        U = M(() => (b.value > 0 ? `${b.value} 台设备` : "...")),
        o = async (a, e = "dark") => {
          await (
            await ye.create({ message: a, duration: 1400, color: e })
          ).present();
        },
        H = async () => {
          if (f.value || !S.value) return;
          if (h.value) {
            (await ve(),
              (f.value = !0),
              (h.value = !1),
              (E.value += 1),
              requestAnimationFrame(() => {
                f.value = !1;
              }));
            return;
          }
          if (((E.value += 1), !(await ge(i("biometricAuthReason"))))) {
            await o(i("biometricFailed"), "danger");
            return;
          }
          (await be(),
            (f.value = !0),
            (h.value = !0),
            (E.value += 1),
            requestAnimationFrame(() => {
              f.value = !1;
            }));
        },
        W = async () => {
          ((I.value = B()),
            (S.value = !!(await Y())),
            (h.value = await Z()),
            (P.value = await G()));
          try {
            const a = await ee();
            Object.assign(n, a);
          } catch {}
          try {
            const a = await te();
            b.value = a.length || 0;
          } catch {
            b.value = 0;
          }
          try {
            const a = await se();
            C.value = a.length || 0;
          } catch {
            C.value = 0;
          }
        },
        q = async () => {
          await (
            await A.create({
              header: "自动锁定时间",
              buttons: [
                ...he.map((e) => ({
                  text: e,
                  handler: () => {
                    ((I.value = me(e)), o("已更新自动锁定设置"));
                  },
                })),
                { text: i("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        x = async (a) => {
          const s = {
            lastSeen: {
              title: "在线状态",
              key: "last_seen_visibility",
              field: "lastSeenVisibility",
            },
            phone: {
              title: "手机号",
              key: "phone_visibility",
              field: "phoneVisibility",
            },
            group: {
              title: "群组",
              key: "group_invite_permission",
              field: "groupInvitePermission",
            },
          }[a];
          if (!s) return;
          const l = ["所有人", "联系人", "无"];
          await (
            await A.create({
              header: s.title,
              buttons: [
                ...l.map((p) => ({ text: p, handler: () => void K(s, p) })),
                { text: i("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        K = async (a, e) => {
          const s = n[a.field];
          n[a.field] = e;
          try {
            await _({ [a.key]: e });
          } catch (l) {
            ((n[a.field] = s),
              await o(
                (l == null ? void 0 : l.errMsg) || i("settingsFailed"),
                "danger",
              ));
          }
        },
        T = async (a, e) => {
          const s = e.detail.checked,
            d = {
              allow_phone_search: "allowPhoneSearch",
              allow_short_id_search: "allowShortIdSearch",
              device_lock_enabled: "deviceLockEnabled",
            }[a];
          if (!d) return;
          const p = n[d];
          n[d] = s;
          try {
            await _({ [a]: s });
          } catch (w) {
            ((n[d] = p),
              await o(
                (w == null ? void 0 : w.errMsg) || i("settingsFailed"),
                "danger",
              ));
          }
        },
        R = async () => {
          await (
            await y.create({
              header: "设置两步验证密码",
              inputs: [
                {
                  name: "password",
                  type: "password",
                  placeholder: "密码（至少6位）",
                },
                { name: "confirm", type: "password", placeholder: "确认密码" },
                { name: "hint", type: "text", placeholder: "密码提示（可选）" },
              ],
              buttons: [
                {
                  text: i("cancel"),
                  role: "cancel",
                  handler: () => {
                    n.twoStepEnabled = !1;
                  },
                },
                {
                  text: "确定",
                  handler: async (e) => {
                    const s = String((e == null ? void 0 : e.password) || ""),
                      l = String((e == null ? void 0 : e.confirm) || ""),
                      d = String((e == null ? void 0 : e.hint) || "").trim();
                    if (s.length < 6)
                      return (
                        await o("密码至少6位", "danger"),
                        (n.twoStepEnabled = !1),
                        !1
                      );
                    if (s !== l)
                      return (
                        await o("两次密码不一致", "danger"),
                        (n.twoStepEnabled = !1),
                        !1
                      );
                    const p = Se.SHA256(s).toString();
                    try {
                      await D({ password_hash: p, hint: d });
                      try {
                        (localStorage.setItem("two_step_password_hash", p),
                          d &&
                            localStorage.setItem("two_step_password_hint", d));
                      } catch {}
                      ((n.twoStepEnabled = !0),
                        await o("已开启两步验证", "success"));
                    } catch (w) {
                      return (
                        (n.twoStepEnabled = !1),
                        await o(
                          (w == null ? void 0 : w.errMsg) ||
                            i("settingsFailed"),
                          "danger",
                        ),
                        !1
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        j = async (a) => {
          const e = a.detail.checked;
          if (e === n.twoStepEnabled) return;
          if (e) {
            ((n.twoStepEnabled = !0), await R());
            return;
          }
          await (
            await y.create({
              header: "关闭两步验证",
              message: "确定要关闭两步验证吗？这将降低账号的安全性。",
              buttons: [
                {
                  text: i("cancel"),
                  role: "cancel",
                  handler: () => {
                    n.twoStepEnabled = !0;
                  },
                },
                {
                  text: "关闭",
                  role: "destructive",
                  handler: async () => {
                    try {
                      await D({ enabled: !1 });
                      try {
                        (localStorage.removeItem("two_step_password_hash"),
                          localStorage.removeItem("two_step_password_hint"));
                      } catch {}
                      ((n.twoStepEnabled = !1), await o("已关闭两步验证"));
                    } catch (l) {
                      ((n.twoStepEnabled = !0),
                        await o(
                          (l == null ? void 0 : l.errMsg) ||
                            i("settingsFailed"),
                          "danger",
                        ));
                    }
                  },
                },
              ],
            })
          ).present();
        },
        z = async () => {
          await (
            await y.create({
              header: "终止所有其他设备",
              message: "其他设备将立即退出登录",
              buttons: [
                { text: i("cancel"), role: "cancel" },
                {
                  text: "终止",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await fe(),
                        (b.value = Math.min(b.value, 1)),
                        await o("已终止其他设备", "success"));
                    } catch (e) {
                      await o(
                        (e == null ? void 0 : e.errMsg) || i("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        J = async () => {
          await (
            await y.create({
              header: "删除我的账号",
              message: "删除后聊天记录、联系人与个人资料将无法恢复。确认继续？",
              buttons: [
                { text: i("cancel"), role: "cancel" },
                {
                  text: "继续",
                  role: "destructive",
                  handler: () => {
                    $();
                  },
                },
              ],
            })
          ).present();
        },
        $ = async () => {
          await (
            await y.create({
              header: "确认删除账号",
              message: '请输入 "DELETE" 和短信验证码确认删除账号',
              inputs: [
                { name: "confirm", type: "text", placeholder: "输入 DELETE" },
                { name: "code", type: "text", placeholder: "验证码" },
              ],
              buttons: [
                { text: i("cancel"), role: "cancel" },
                {
                  text: "发送验证码",
                  handler: async () => {
                    try {
                      (await Ee(), await o("验证码已发送", "success"));
                    } catch (e) {
                      await o(
                        (e == null ? void 0 : e.errMsg) || "发送失败",
                        "danger",
                      );
                    }
                    return ($(), !1);
                  },
                },
                {
                  text: "删除",
                  role: "destructive",
                  handler: async (e) => {
                    if (
                      String((e == null ? void 0 : e.confirm) || "").trim() !==
                      "DELETE"
                    )
                      return (await o("请正确输入 DELETE", "danger"), !1);
                    const s = String(
                      (e == null ? void 0 : e.code) || "",
                    ).trim();
                    if (!s) return (await o("请输入验证码", "danger"), !1);
                    try {
                      (await Ce(s),
                        await o("账号已删除", "success"),
                        await O.userLogout(!0),
                        await F.replace("/login"));
                    } catch (l) {
                      return (
                        await o(
                          (l == null ? void 0 : l.errMsg) ||
                            i("operationFailed"),
                          "danger",
                        ),
                        !1
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        };
      return (
        X(() => {
          W();
        }),
        (a, e) => (
          L(),
          V(r(we), null, {
            default: m(() => [
              c(
                r(oe),
                { class: "ion-no-border" },
                {
                  default: m(() => [
                    c(r(le), null, {
                      default: m(() => [
                        c(
                          r(ie),
                          { slot: "start" },
                          {
                            default: m(() => [
                              c(r(re), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        c(r(ce), null, {
                          default: m(() => [
                            ...(e[11] || (e[11] = [v("隐私", -1)])),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              c(
                r(de),
                { class: "page-bg" },
                {
                  default: m(() => [
                    e[32] ||
                      (e[32] = t(
                        "div",
                        { class: "section-title" },
                        "隐私",
                        -1,
                      )),
                    t("div", xe, [
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick: e[0] || (e[0] = (s) => x("lastSeen")),
                        },
                        [
                          e[13] || (e[13] = t("span", null, "在线状态", -1)),
                          t("span", Te, [
                            v(g(n.lastSeenVisibility) + " ", 1),
                            e[12] ||
                              (e[12] = t(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick: e[1] || (e[1] = (s) => x("phone")),
                        },
                        [
                          e[15] || (e[15] = t("span", null, "手机号", -1)),
                          t("span", Le, [
                            v(g(n.phoneVisibility) + " ", 1),
                            e[14] ||
                              (e[14] = t(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick: e[2] || (e[2] = (s) => x("group")),
                        },
                        [
                          e[17] || (e[17] = t("span", null, "群组", -1)),
                          t("span", Pe, [
                            v(g(n.groupInvitePermission) + " ", 1),
                            e[16] ||
                              (e[16] = t(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      t("div", $e, [
                        e[18] ||
                          (e[18] = t(
                            "div",
                            { class: "col" },
                            [
                              t("div", null, "允许手机号搜索"),
                              t(
                                "div",
                                { class: "hint sub-text" },
                                "关闭后无法通过手机号搜到你",
                              ),
                            ],
                            -1,
                          )),
                        c(
                          r(k),
                          {
                            checked: n.allowPhoneSearch,
                            onIonChange:
                              e[3] ||
                              (e[3] = (s) => T("allow_phone_search", s)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      t("div", Be, [
                        e[19] ||
                          (e[19] = t(
                            "div",
                            { class: "col" },
                            [
                              t("div", null, "允许平台短号搜索"),
                              t(
                                "div",
                                { class: "hint sub-text" },
                                "关闭后无法通过短号搜到你",
                              ),
                            ],
                            -1,
                          )),
                        c(
                          r(k),
                          {
                            checked: n.allowShortIdSearch,
                            onIonChange:
                              e[4] ||
                              (e[4] = (s) => T("allow_short_id_search", s)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    e[33] ||
                      (e[33] = t(
                        "div",
                        { class: "hint-box sub-text" },
                        "选择谁可以看到你的在线状态、手机号等信息",
                        -1,
                      )),
                    e[34] ||
                      (e[34] = t(
                        "div",
                        { class: "section-title" },
                        "安全",
                        -1,
                      )),
                    t("div", Ve, [
                      t("div", Ae, [
                        e[20] ||
                          (e[20] = t(
                            "div",
                            { class: "col" },
                            [
                              t("div", null, "两步验证"),
                              t(
                                "div",
                                { class: "hint sub-text" },
                                "为账号添加额外保护",
                              ),
                            ],
                            -1,
                          )),
                        c(
                          r(k),
                          {
                            checked: n.twoStepEnabled,
                            onIonChange: e[5] || (e[5] = (s) => j(s)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      t("div", _e, [
                        e[21] ||
                          (e[21] = t(
                            "div",
                            { class: "col" },
                            [
                              t("div", null, "设备锁"),
                              t(
                                "div",
                                { class: "hint sub-text" },
                                "新设备登录需要短信验证手机号",
                              ),
                            ],
                            -1,
                          )),
                        c(
                          r(k),
                          {
                            checked: n.deviceLockEnabled,
                            onIonChange:
                              e[6] ||
                              (e[6] = (s) => T("device_lock_enabled", s)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick:
                            e[7] ||
                            (e[7] = (s) => a.$router.push("/mine/unlock")),
                        },
                        [
                          t("div", De, [
                            e[22] ||
                              (e[22] = t("div", null, "应用锁定密码", -1)),
                            t("div", Me, g(N.value), 1),
                          ]),
                          e[23] ||
                            (e[23] = t(
                              "span",
                              { class: "app-arrow" },
                              null,
                              -1,
                            )),
                        ],
                      ),
                      S.value && P.value
                        ? (L(),
                          ue("div", Fe, [
                            e[24] ||
                              (e[24] = t(
                                "div",
                                { class: "col" },
                                [
                                  t("div", null, "面容 / 指纹解锁"),
                                  t(
                                    "div",
                                    { class: "hint sub-text" },
                                    "使用生物识别快速解锁应用",
                                  ),
                                ],
                                -1,
                              )),
                            (L(),
                            V(
                              r(k),
                              {
                                key: `bio-${h.value}-${E.value}`,
                                checked: h.value,
                                onIonChange: H,
                              },
                              null,
                              8,
                              ["checked"],
                            )),
                          ]))
                        : pe("", !0),
                      t("div", { class: "row between", onClick: q }, [
                        e[26] || (e[26] = t("span", null, "自动锁定", -1)),
                        t("span", Oe, [
                          v(g(I.value) + " ", 1),
                          e[25] ||
                            (e[25] = t(
                              "span",
                              { class: "app-arrow" },
                              null,
                              -1,
                            )),
                        ]),
                      ]),
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick:
                            e[8] ||
                            (e[8] = (s) =>
                              a.$router.push("/mine/change-password")),
                        },
                        [
                          ...(e[27] ||
                            (e[27] = [
                              t("span", null, "短信修改登录密码", -1),
                              t("span", { class: "app-arrow" }, null, -1),
                            ])),
                        ],
                      ),
                    ]),
                    e[35] ||
                      (e[35] = t(
                        "div",
                        { class: "section-title" },
                        "已登录设备",
                        -1,
                      )),
                    t("div", Ne, [
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick:
                            e[9] ||
                            (e[9] = (s) => a.$router.push("/mine/devices")),
                        },
                        [
                          e[29] || (e[29] = t("span", null, "已登录设备", -1)),
                          t("span", Ue, [
                            v(g(U.value) + " ", 1),
                            e[28] ||
                              (e[28] = t(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      t(
                        "div",
                        { class: "row danger", onClick: z },
                        "终止所有其他设备",
                      ),
                    ]),
                    t("div", He, [
                      t(
                        "div",
                        {
                          class: "row between",
                          onClick:
                            e[10] ||
                            (e[10] = (s) => a.$router.push("/mine/blacklist")),
                        },
                        [
                          e[31] || (e[31] = t("span", null, "已屏蔽用户", -1)),
                          t("span", We, [
                            v(g(C.value) + " ", 1),
                            e[30] ||
                              (e[30] = t(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                    ]),
                    t("div", { class: "mine-menu single block" }, [
                      t(
                        "div",
                        { class: "row danger", onClick: J },
                        "删除我的账号",
                      ),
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
  ze = Ie(qe, [["__scopeId", "data-v-381bf9f8"]]);
export { ze as default };
