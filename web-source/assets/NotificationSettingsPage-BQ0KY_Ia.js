const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/index-0evPGM2y.js",
      "assets/index-k4d1X571.css",
      "assets/pushToken-CUBu53sB.js",
    ]),
) => i.map((i) => d[i]);
import {
  W as z,
  y as K,
  cj as O,
  q as X,
  E as Y,
  $ as f,
  a as o,
  aM as E,
  _ as b,
  r as V,
  b as N,
  s as a,
  ae as Z,
  af as ss,
  ag as ts,
  ah as es,
  ai as ns,
  A as os,
  a2 as is,
  d as e,
  t as k,
  bE as l,
  an as A,
  c as D,
  f as L,
  a1 as as,
  l as p,
  cQ as m,
  m as ls,
  ab as M,
  ci as P,
  cR as x,
  aI as rs,
  cS as cs,
  at as ds,
  cT as S,
} from "./index-0evPGM2y.js";
import { J as us } from "./JyxActionSheet-B6d4E-8s.js";
import { p as ws } from "./notifySound-Df_pMQwf.js";
import { _ as vs } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import "./AppIcon-dDZGc5Lv.js";
const fs = { class: "mine-menu single block" },
  ps = { class: "col" },
  gs = { class: "hint sub-text" },
  ms = { class: "mine-menu single block" },
  bs = { class: "row switch-row" },
  ks = { class: "row switch-row" },
  hs = { class: "row switch-row" },
  ys = { key: 0, class: "row switch-row" },
  Is = { class: "row switch-row" },
  Ns = { class: "col" },
  Ps = { class: "hint sub-text" },
  Ss = { class: "mine-menu single block" },
  Ts = { class: "row switch-row" },
  _s = { class: "mine-menu single block" },
  Cs = { class: "row switch-row" },
  Os = { class: "right" },
  Es = { class: "value" },
  Vs = { key: 0, class: "row switch-row" },
  As = { class: "row switch-row" },
  Ds = { class: "mine-menu single block" },
  Ls = { class: "row switch-row" },
  Ms = { class: "row switch-row" },
  g = 1,
  B = 2,
  xs = {
    __name: "NotificationSettingsPage",
    setup(Bs) {
      const { t: d } = ls(),
        u = z(),
        i = K({ ...O() }),
        h = V(!1),
        r = V("unknown"),
        R = p(() =>
          r.value === "granted"
            ? "已允许"
            : r.value === "denied"
              ? "已拒绝，点击前往系统设置"
              : "点击检查并开启系统通知",
        ),
        j = async () => {
          try {
            if (E.isNativePlatform()) {
              const { LocalNotifications: n } = await b(
                  async () => {
                    const { LocalNotifications: t } = await import(
                      "./index-0evPGM2y.js"
                    ).then((v) => v.eh);
                    return { LocalNotifications: t };
                  },
                  __vite__mapDeps([0, 1]),
                ),
                s = await n.checkPermissions();
              r.value = (s == null ? void 0 : s.display) || "prompt";
              return;
            }
            if (typeof Notification < "u") {
              r.value = Notification.permission || "default";
              return;
            }
          } catch {}
          r.value = "unknown";
        },
        q = async () => {
          try {
            if (E.isNativePlatform()) {
              const { LocalNotifications: n } = await b(
                  async () => {
                    const { LocalNotifications: t } = await import(
                      "./index-0evPGM2y.js"
                    ).then((v) => v.eh);
                    return { LocalNotifications: t };
                  },
                  __vite__mapDeps([0, 1]),
                ),
                s = await n.checkPermissions();
              if ((s == null ? void 0 : s.display) !== "granted") {
                const t = await n.requestPermissions();
                if (
                  ((r.value = (t == null ? void 0 : t.display) || "prompt"),
                  (t == null ? void 0 : t.display) === "granted")
                ) {
                  await c("已开启系统通知", "success");
                  return;
                }
              }
              await c("请在系统设置中允许通知");
              return;
            }
            if (typeof Notification < "u") {
              if (Notification.permission === "default") {
                const n = await Notification.requestPermission();
                if (((r.value = n), n === "granted"))
                  try {
                    const { registerPushToken: s } = await b(
                      async () => {
                        const { registerPushToken: t } = await import(
                          "./pushToken-CUBu53sB.js"
                        );
                        return { registerPushToken: t };
                      },
                      __vite__mapDeps([2, 0, 1]),
                    );
                    await s();
                  } catch {}
                await c(
                  n === "granted" ? "已开启系统通知" : "未开启系统通知",
                  n === "granted" ? "success" : "danger",
                );
                return;
              }
              if (
                ((r.value = Notification.permission),
                Notification.permission === "granted")
              )
                try {
                  const { registerPushToken: n } = await b(
                    async () => {
                      const { registerPushToken: s } = await import(
                        "./pushToken-CUBu53sB.js"
                      );
                      return { registerPushToken: s };
                    },
                    __vite__mapDeps([2, 0, 1]),
                  );
                  await n();
                } catch {}
              await c(
                Notification.permission === "granted"
                  ? "浏览器已允许通知"
                  : "请在浏览器站点设置中允许通知",
              );
              return;
            }
          } catch (n) {
            await c(
              (n == null ? void 0 : n.message) || d("operationFailed"),
              "danger",
            );
          }
        },
        T = p(() => Number(u.selfInfo.globalRecvMsgOpt || 0) === P.NotNotify),
        y = p(() => Number(u.selfInfo.allowBeep ?? g) === g),
        I = p(() => Number(u.selfInfo.allowVibration ?? g) === g),
        F = p(() => {
          var n;
          return (
            ((n = S[i.soundType]) == null ? void 0 : n.label) || S[0].label
          );
        }),
        U = p(() =>
          S.map((n) => ({
            id: String(n.id),
            icon: "volumeOff",
            title: n.label,
            subtitle: n.id === 2 ? "关闭提示音" : "点击选择并预览",
          })),
        ),
        c = async (n, s = "dark") => {
          await (
            await ds.create({ message: n, duration: 1500, color: s })
          ).present();
        },
        _ = () => {
          const n = u.selfInfo.userID;
          if (!n) throw new Error(d("settingsFailed"));
          return n;
        },
        w = (n, s) => {
          const t = s.detail.checked;
          Object.assign(i, m(n, t));
        },
        H = async (n) => {
          const s = n.detail.checked;
          Object.assign(i, m("showPreview", s));
          try {
            await x({ showPreview: s });
          } catch {}
        },
        C = async (n, s) => {
          try {
            (await M({ userID: _(), [n]: s }), u.updateSelfInfo({ [n]: s }));
          } catch (t) {
            await c(
              (t == null ? void 0 : t.errMsg) || d("settingsFailed"),
              "danger",
            );
          }
        },
        W = async (n) => {
          const s = n.detail.checked;
          Object.assign(i, m("soundEnabled", s));
          const t = s ? g : B;
          (s && y.value) || (!s && !y.value) || (await C("allowBeep", t));
        },
        G = async (n) => {
          const s = n.detail.checked;
          Object.assign(i, m("vibrateEnabled", s));
          const t = s ? g : B;
          (s && I.value) || (!s && !I.value) || (await C("allowVibration", t));
        },
        J = async (n) => {
          const s = n.detail.checked;
          if (s === T.value) return;
          const t = s ? P.NotNotify : P.Normal;
          try {
            (await M({ userID: _(), globalRecvMsgOpt: t }),
              u.updateSelfInfo({ globalRecvMsgOpt: t }));
          } catch (v) {
            await c(
              (v == null ? void 0 : v.errMsg) || d("settingsFailed"),
              "danger",
            );
          }
        },
        $ = (n) => {
          const s = Number(n.id);
          (Object.assign(i, m("soundType", s)), ws(s));
        },
        Q = async () => {
          await (
            await rs.create({
              header: "重置所有通知设置",
              message: "确定要将所有通知设置恢复为默认值吗？",
              buttons: [
                { text: d("cancel"), role: "cancel" },
                {
                  text: "重置",
                  role: "destructive",
                  handler: async () => {
                    Object.assign(i, cs());
                    try {
                      await x({ showPreview: !0 });
                    } catch {}
                    await c("已重置为默认设置", "success");
                  },
                },
              ],
            })
          ).present();
        };
      return (
        X(() => {
          (Object.assign(i, O()), u.getSelfInfoByReq().catch(() => {}), j());
        }),
        (n, s) => (
          N(),
          Y(o(as), null, {
            default: f(() => [
              a(
                o(Z),
                { class: "ion-no-border" },
                {
                  default: f(() => [
                    a(o(ss), null, {
                      default: f(() => [
                        a(
                          o(ts),
                          { slot: "start" },
                          {
                            default: f(() => [
                              a(o(es), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        a(o(ns), null, {
                          default: f(() => [
                            ...(s[13] || (s[13] = [os("通知和声音", -1)])),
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
              a(
                o(is),
                { class: "page-bg" },
                {
                  default: f(() => [
                    s[28] ||
                      (s[28] = e(
                        "div",
                        { class: "section-title" },
                        "系统通知",
                        -1,
                      )),
                    e("div", fs, [
                      e("div", { class: "row between", onClick: q }, [
                        e("div", ps, [
                          s[14] || (s[14] = e("div", null, "系统通知权限", -1)),
                          e("div", gs, k(R.value), 1),
                        ]),
                        s[15] ||
                          (s[15] = e("span", { class: "app-arrow" }, null, -1)),
                      ]),
                    ]),
                    s[29] ||
                      (s[29] = e(
                        "div",
                        { class: "section-title" },
                        "消息通知",
                        -1,
                      )),
                    e("div", ms, [
                      e("div", bs, [
                        s[16] || (s[16] = e("span", null, "私聊消息", -1)),
                        a(
                          o(l),
                          {
                            checked: i.privateMessages,
                            onIonChange:
                              s[0] || (s[0] = (t) => w("privateMessages", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      e("div", ks, [
                        s[17] || (s[17] = e("span", null, "群组消息", -1)),
                        a(
                          o(l),
                          {
                            checked: i.groupMessages,
                            onIonChange:
                              s[1] || (s[1] = (t) => w("groupMessages", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      e("div", hs, [
                        s[18] || (s[18] = e("span", null, "频道消息", -1)),
                        a(
                          o(l),
                          {
                            checked: i.channelMessages,
                            onIonChange:
                              s[2] || (s[2] = (t) => w("channelMessages", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      o(A).square
                        ? (N(),
                          D("div", ys, [
                            s[19] ||
                              (s[19] = e(
                                "div",
                                { class: "col" },
                                [
                                  e("div", null, "动态通知"),
                                  e(
                                    "div",
                                    { class: "hint sub-text" },
                                    "点赞、评论、回复通知",
                                  ),
                                ],
                                -1,
                              )),
                            a(
                              o(l),
                              {
                                checked: i.momentNotification,
                                onIonChange:
                                  s[3] ||
                                  (s[3] = (t) => w("momentNotification", t)),
                              },
                              null,
                              8,
                              ["checked"],
                            ),
                          ]))
                        : L("", !0),
                      e("div", Is, [
                        e("div", Ns, [
                          e("div", null, k(o(d)("notDisturb")), 1),
                          e("div", Ps, k(o(d)("notDisturbHint")), 1),
                        ]),
                        a(
                          o(l),
                          {
                            checked: T.value,
                            onIonChange: s[4] || (s[4] = (t) => J(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    s[30] ||
                      (s[30] = e(
                        "div",
                        { class: "section-title" },
                        "通知内容",
                        -1,
                      )),
                    e("div", Ss, [
                      e("div", Ts, [
                        s[20] ||
                          (s[20] = e(
                            "div",
                            { class: "col" },
                            [
                              e("div", null, "显示消息预览"),
                              e(
                                "div",
                                { class: "hint sub-text" },
                                "在通知中显示消息内容",
                              ),
                            ],
                            -1,
                          )),
                        a(
                          o(l),
                          {
                            checked: i.showPreview,
                            onIonChange: s[5] || (s[5] = (t) => H(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    s[31] ||
                      (s[31] = e(
                        "div",
                        { class: "section-title" },
                        "声音和振动",
                        -1,
                      )),
                    e("div", _s, [
                      e("div", Cs, [
                        s[21] || (s[21] = e("span", null, "通知声音", -1)),
                        a(
                          o(l),
                          {
                            checked: i.soundEnabled && y.value,
                            onIonChange: s[6] || (s[6] = (t) => W(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      e(
                        "div",
                        {
                          class: "row between",
                          onClick: s[7] || (s[7] = (t) => (h.value = !0)),
                        },
                        [
                          s[23] || (s[23] = e("span", null, "提示音", -1)),
                          e("div", Os, [
                            e("span", Es, k(F.value), 1),
                            s[22] ||
                              (s[22] = e(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      o(A).square
                        ? (N(),
                          D("div", Vs, [
                            s[24] ||
                              (s[24] = e(
                                "div",
                                { class: "col" },
                                [
                                  e("div", null, "动态声音"),
                                  e(
                                    "div",
                                    { class: "hint sub-text" },
                                    "点赞、评论时播放声音",
                                  ),
                                ],
                                -1,
                              )),
                            a(
                              o(l),
                              {
                                checked: i.momentSound,
                                onIonChange:
                                  s[8] || (s[8] = (t) => w("momentSound", t)),
                              },
                              null,
                              8,
                              ["checked"],
                            ),
                          ]))
                        : L("", !0),
                      e("div", As, [
                        s[25] || (s[25] = e("span", null, "振动", -1)),
                        a(
                          o(l),
                          {
                            checked: i.vibrateEnabled && I.value,
                            onIonChange: s[9] || (s[9] = (t) => G(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    s[32] ||
                      (s[32] = e(
                        "div",
                        { class: "section-title" },
                        "应用内通知",
                        -1,
                      )),
                    e("div", Ds, [
                      e("div", Ls, [
                        s[26] || (s[26] = e("span", null, "应用内声音", -1)),
                        a(
                          o(l),
                          {
                            checked: i.inAppSound,
                            onIonChange:
                              s[10] || (s[10] = (t) => w("inAppSound", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      e("div", Ms, [
                        s[27] || (s[27] = e("span", null, "应用内振动", -1)),
                        a(
                          o(l),
                          {
                            checked: i.inAppVibrate,
                            onIonChange:
                              s[11] || (s[11] = (t) => w("inAppVibrate", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    e("div", { class: "mine-menu single block mt" }, [
                      e(
                        "div",
                        { class: "row danger", onClick: Q },
                        "重置所有通知设置",
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
              a(
                us,
                {
                  modelValue: h.value,
                  "onUpdate:modelValue":
                    s[12] || (s[12] = (t) => (h.value = t)),
                  items: U.value,
                  onSelect: $,
                },
                null,
                8,
                ["modelValue", "items"],
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  Hs = vs(xs, [["__scopeId", "data-v-173c20a4"]]);
export { Hs as default };
