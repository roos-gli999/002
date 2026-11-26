import {
  au as F,
  E as W,
  $ as p,
  a as u,
  cW as Y,
  al as z,
  r as C,
  at as H,
  m as L,
  z as j,
  b as o,
  s as v,
  ae as q,
  af as X,
  ag as G,
  ah as J,
  ai as K,
  A as y,
  a2 as Q,
  aw as U,
  ax as Z,
  c,
  t as l,
  F as m,
  d as a,
  f as g,
  B as ee,
  a1 as te,
  l as k,
  bg as V,
  aI as B,
  d5 as se,
  d1 as ae,
  aT as ne,
} from "./index-0evPGM2y.js";
import { A as D } from "./AppIcon-dDZGc5Lv.js";
import { _ as ie } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const oe = { key: 0, class: "empty sub-text" },
  re = { class: "mine-menu single block" },
  ce = { class: "device-card" },
  le = { class: "device-name" },
  de = { class: "device-meta" },
  ue = { key: 0, class: "device-meta" },
  ve = { class: "device-meta" },
  fe = { class: "mine-menu single block" },
  pe = { class: "link-icon" },
  ye = { class: "section-title" },
  _e = { key: 0, class: "mine-menu single block" },
  me = { class: "device-body" },
  he = { class: "device-name" },
  ge = { class: "device-meta" },
  ke = { class: "device-meta" },
  Ie = ["onClick"],
  be = { key: 1, class: "hint-box sub-text" },
  we = {
    __name: "DevicesPage",
    setup(Ce) {
      const { t: _ } = L(),
        P = j(),
        I = C(!0),
        f = C([]),
        b = C(ne),
        i = k(() => f.value.find((t) => t.isCurrent) || f.value[0] || null),
        w = k(() =>
          f.value.filter((t) => {
            var e;
            return (
              !t.isCurrent &&
              t.deviceId !== ((e = i.value) == null ? void 0 : e.deviceId)
            );
          }),
        ),
        x = () => {
          const t = navigator.userAgent || "";
          return /iPhone|iPad|iPod/i.test(t)
            ? "iOS"
            : /Android/i.test(t)
              ? "Android"
              : /Mac OS X/i.test(t)
                ? "macOS"
                : /Windows/i.test(t)
                  ? "Windows"
                  : "Web";
        },
        M = k(() => {
          var t, e;
          return (
            ((t = i.value) == null ? void 0 : t.deviceName) ||
            ((e = i.value) == null ? void 0 : e.deviceType) ||
            `${x()} 浏览器` ||
            "本机"
          );
        }),
        $ = k(() => {
          var s;
          const t =
              ((s = i.value) == null ? void 0 : s.deviceType) ||
              x().toLowerCase(),
            e = b.value ? `v${b.value}` : "";
          return [t, e, "本机"].filter(Boolean).join(" · ");
        }),
        h = async (t, e = "dark") => {
          await (
            await H.create({ message: t, duration: 1500, color: e })
          ).present();
        },
        A = (t) => t.deviceName || t.deviceType || t.deviceId || "未知设备",
        T = (t) => {
          if (!t) return "-";
          const e = V(t);
          if (!e.isValid()) return String(t);
          const s = V(),
            n = s.diff(e, "minute");
          if (n < 1) return "刚刚";
          if (n < 60) return `${n} 分钟前`;
          const r = s.diff(e, "hour");
          if (r < 24) return `${r} 小时前`;
          const d = s.diff(e, "day");
          return d < 7 ? `${d} 天前` : e.format("YYYY-MM-DD HH:mm");
        },
        S = async () => {
          I.value = !0;
          try {
            const [t, e] = await Promise.all([
              Y(),
              z().catch(() => ({ systemVersion: "" })),
            ]);
            e.systemVersion && (b.value = e.systemVersion);
            const s = new Map();
            (t.forEach((n) => {
              if (!n.deviceId) return;
              const r = s.get(n.deviceId);
              (!r ||
                n.isCurrent ||
                (n.lastActive && n.lastActive > r.lastActive)) &&
                s.set(n.deviceId, n);
            }),
              (f.value = [...s.values()].sort((n, r) =>
                n.isCurrent !== r.isCurrent
                  ? n.isCurrent
                    ? -1
                    : 1
                  : String(r.lastActive).localeCompare(String(n.lastActive)),
              )));
          } catch (t) {
            ((f.value = []),
              await h(
                (t == null ? void 0 : t.errMsg) || _("fetchFailed"),
                "danger",
              ));
          } finally {
            I.value = !1;
          }
        },
        N = async (t) => {
          var e, s;
          try {
            await S();
          } finally {
            (s =
              (e = t == null ? void 0 : t.target) == null
                ? void 0
                : e.complete) == null || s.call(e);
          }
        },
        R = () => {
          P.push({ path: "/contacts/scan", query: { from: "devices" } });
        },
        O = async (t) => {
          await (
            await B.create({
              header: "终止设备会话",
              message: `确定终止「${A(t)}」？`,
              buttons: [
                { text: _("cancel"), role: "cancel" },
                {
                  text: "终止",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await se(t.deviceId),
                        (f.value = f.value.filter(
                          (s) => s.deviceId !== t.deviceId,
                        )),
                        await h("已终止该设备会话", "success"));
                    } catch (s) {
                      await h(
                        (s == null ? void 0 : s.errMsg) || _("operationFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        E = async () => {
          await (
            await B.create({
              header: "终止所有其他设备",
              message: "其他设备将立即退出登录",
              buttons: [
                { text: _("cancel"), role: "cancel" },
                {
                  text: "终止",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await ae(),
                        (f.value = f.value.filter((e) => e.isCurrent)),
                        await h("已终止其他设备", "success"));
                    } catch (e) {
                      await h(
                        (e == null ? void 0 : e.errMsg) || _("operationFailed"),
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
        F(() => {
          S();
        }),
        (t, e) => (
          o(),
          W(u(te), null, {
            default: p(() => [
              v(
                u(q),
                { class: "ion-no-border" },
                {
                  default: p(() => [
                    v(u(X), null, {
                      default: p(() => [
                        v(
                          u(G),
                          { slot: "start" },
                          {
                            default: p(() => [
                              v(u(J), {
                                "default-href": "/mine/privacy",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        v(u(K), null, {
                          default: p(() => [
                            ...(e[0] || (e[0] = [y("已登录设备", -1)])),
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
              v(
                u(Q),
                { class: "page-bg", fullscreen: !0 },
                {
                  default: p(() => {
                    var s, n, r;
                    return [
                      v(
                        u(U),
                        { slot: "fixed", onIonRefresh: N },
                        { default: p(() => [v(u(Z))]), _: 1 },
                      ),
                      I.value
                        ? (o(), c("div", oe, l(u(_)("loading")), 1))
                        : (o(),
                          c(
                            m,
                            { key: 1 },
                            [
                              e[3] ||
                                (e[3] = a(
                                  "div",
                                  { class: "section-title" },
                                  "当前设备",
                                  -1,
                                )),
                              a("div", re, [
                                a("div", ce, [
                                  a("div", le, [
                                    y(l(M.value) + " ", 1),
                                    e[1] ||
                                      (e[1] = a(
                                        "span",
                                        { class: "tag online" },
                                        "在线",
                                        -1,
                                      )),
                                  ]),
                                  a("div", de, l($.value), 1),
                                  ((s = i.value) != null && s.ip) ||
                                  ((n = i.value) != null && n.location)
                                    ? (o(),
                                      c("div", ue, [
                                        i.value.ip
                                          ? (o(),
                                            c(
                                              m,
                                              { key: 0 },
                                              [y(l(i.value.ip), 1)],
                                              64,
                                            ))
                                          : g("", !0),
                                        i.value.location
                                          ? (o(),
                                            c(
                                              m,
                                              { key: 1 },
                                              [
                                                i.value.ip
                                                  ? (o(),
                                                    c(
                                                      m,
                                                      { key: 0 },
                                                      [y(" · ")],
                                                      64,
                                                    ))
                                                  : g("", !0),
                                                y(l(i.value.location), 1),
                                              ],
                                              64,
                                            ))
                                          : g("", !0),
                                      ]))
                                    : g("", !0),
                                  a(
                                    "div",
                                    ve,
                                    " 最近活跃 " +
                                      l(
                                        T(
                                          (r = i.value) == null
                                            ? void 0
                                            : r.lastActive,
                                        ),
                                      ),
                                    1,
                                  ),
                                ]),
                              ]),
                              e[4] ||
                                (e[4] = a(
                                  "div",
                                  { class: "section-title" },
                                  "链接新设备",
                                  -1,
                                )),
                              a("div", fe, [
                                a(
                                  "button",
                                  {
                                    type: "button",
                                    class: "link-tile",
                                    onClick: R,
                                  },
                                  [
                                    a("div", pe, [
                                      v(D, {
                                        name: "scan",
                                        size: 22,
                                        color: "#fff",
                                      }),
                                    ]),
                                    e[2] ||
                                      (e[2] = a(
                                        "div",
                                        { class: "link-body" },
                                        [
                                          a(
                                            "div",
                                            { class: "link-title" },
                                            "扫描二维码",
                                          ),
                                          a(
                                            "div",
                                            { class: "link-sub" },
                                            "登录到其他设备",
                                          ),
                                        ],
                                        -1,
                                      )),
                                    v(D, {
                                      name: "chevronRight",
                                      size: 20,
                                      color: "#C7C7CC",
                                    }),
                                  ],
                                ),
                              ]),
                              e[5] ||
                                (e[5] = a(
                                  "div",
                                  { class: "hint-box sub-text" },
                                  " 在电脑或平板上打开登录页，扫描二维码即可授权登录。 ",
                                  -1,
                                )),
                              a(
                                "div",
                                ye,
                                " 其他设备 (" + l(w.value.length) + ") ",
                                1,
                              ),
                              w.value.length
                                ? (o(),
                                  c("div", _e, [
                                    (o(!0),
                                    c(
                                      m,
                                      null,
                                      ee(
                                        w.value,
                                        (d) => (
                                          o(),
                                          c(
                                            "div",
                                            {
                                              key: d.deviceId,
                                              class: "device-row",
                                            },
                                            [
                                              a("div", me, [
                                                a("div", he, l(A(d)), 1),
                                                a("div", ge, [
                                                  y(
                                                    l(d.deviceType || "-") +
                                                      " ",
                                                    1,
                                                  ),
                                                  d.ip
                                                    ? (o(),
                                                      c(
                                                        m,
                                                        { key: 0 },
                                                        [y(" · " + l(d.ip), 1)],
                                                        64,
                                                      ))
                                                    : g("", !0),
                                                ]),
                                                a(
                                                  "div",
                                                  ke,
                                                  " 最近活跃 " +
                                                    l(T(d.lastActive)),
                                                  1,
                                                ),
                                              ]),
                                              a(
                                                "button",
                                                {
                                                  type: "button",
                                                  class: "terminate",
                                                  onClick: (xe) => O(d),
                                                },
                                                " 终止 ",
                                                8,
                                                Ie,
                                              ),
                                            ],
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]))
                                : (o(), c("div", be, "暂无其他已登录设备")),
                              a("div", { class: "mine-menu single block" }, [
                                a(
                                  "div",
                                  { class: "row danger", onClick: E },
                                  " 终止所有其他设备 ",
                                ),
                              ]),
                            ],
                            64,
                          )),
                    ];
                  }),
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
  Ve = ie(we, [["__scopeId", "data-v-bfe61f04"]]);
export { Ve as default };
