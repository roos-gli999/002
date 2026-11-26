import {
  au as E,
  E as N,
  $ as n,
  a,
  d6 as V,
  l as g,
  r as d,
  D as P,
  z,
  b as f,
  s,
  ae as M,
  af as O,
  ag as Q,
  ah as R,
  ai as W,
  A as _,
  a2 as q,
  c as b,
  t as r,
  d as l,
  bS as k,
  a1 as H,
  m as $,
  d7 as j,
  at as F,
} from "./index-0evPGM2y.js";
import { A as G } from "./AppIcon-dDZGc5Lv.js";
import { _ as J } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const K = { key: 0, class: "center sub-text" },
  U = { key: 1, class: "center" },
  X = { class: "err" },
  Y = { key: 2, class: "card" },
  Z = { class: "icon-wrap" },
  ee = { class: "meta" },
  ae = { class: "meta muted" },
  te = { class: "actions" },
  se = {
    __name: "DeviceLoginConfirmPage",
    setup(ne) {
      const { t: w } = $(),
        L = P(),
        x = z(),
        m = g(() => String(L.params.ticket || "").trim()),
        v = d(!0),
        c = d(!1),
        i = d(""),
        o = d("pending"),
        u = d(null),
        S = (e) => {
          switch (String(e || "").toLowerCase()) {
            case "windows":
              return "Windows 设备";
            case "macos":
            case "mac":
              return "macOS 设备";
            case "linux":
              return "Linux 设备";
            case "android":
              return "Android 设备";
            case "ios":
              return "iOS 设备";
            case "web":
              return "网页端";
            default:
              return e || "未知设备";
          }
        },
        B = g(() => {
          var t, p, I, h;
          const e = String(
            ((t = u.value) == null ? void 0 : t.device_name) ||
              ((p = u.value) == null ? void 0 : p.deviceName) ||
              "",
          ).trim();
          return (
            e ||
            S(
              ((I = u.value) == null ? void 0 : I.device_type) ||
                ((h = u.value) == null ? void 0 : h.deviceType),
            )
          );
        }),
        T = g(() => {
          switch (o.value) {
            case "pending":
              return "等待确认";
            case "confirmed":
              return "已确认";
            case "expired":
              return "已过期";
            case "cancelled":
              return "已取消";
            default:
              return o.value || "-";
          }
        }),
        y = async (e, t = "dark") => {
          await (
            await F.create({ message: e, duration: 1600, color: t })
          ).present();
        },
        C = async () => {
          if (!m.value) {
            ((i.value = "无效的登录二维码"), (v.value = !1));
            return;
          }
          ((v.value = !0), (i.value = ""));
          try {
            const e = await V(m.value);
            ((u.value = e),
              (o.value = String((e == null ? void 0 : e.status) || "expired")));
          } catch (e) {
            i.value = (e == null ? void 0 : e.errMsg) || "获取登录信息失败";
          } finally {
            v.value = !1;
          }
        },
        A = async () => {
          if (!(c.value || o.value !== "pending")) {
            c.value = !0;
            try {
              (await j(m.value),
                (o.value = "confirmed"),
                await y("已确认登录桌面设备", "success"),
                x.back());
            } catch (e) {
              await y(
                (e == null ? void 0 : e.errMsg) || "确认登录失败",
                "danger",
              );
            } finally {
              c.value = !1;
            }
          }
        },
        D = () => x.back();
      return (
        E(() => {
          C();
        }),
        (e, t) => (
          f(),
          N(a(H), null, {
            default: n(() => [
              s(
                a(M),
                { class: "ion-no-border" },
                {
                  default: n(() => [
                    s(a(O), null, {
                      default: n(() => [
                        s(
                          a(Q),
                          { slot: "start" },
                          {
                            default: n(() => [
                              s(a(R), {
                                "default-href": "/mine/devices",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        s(a(W), null, {
                          default: n(() => [
                            ...(t[0] || (t[0] = [_("确认登录", -1)])),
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
              s(
                a(q),
                { class: "page-bg" },
                {
                  default: n(() => [
                    v.value
                      ? (f(), b("div", K, r(a(w)("loading")), 1))
                      : i.value
                        ? (f(),
                          b("div", U, [
                            l("div", X, r(i.value), 1),
                            s(
                              a(k),
                              { fill: "outline", onClick: C },
                              {
                                default: n(() => [
                                  ...(t[1] || (t[1] = [_("重试", -1)])),
                                ]),
                                _: 1,
                              },
                            ),
                          ]))
                        : (f(),
                          b("div", Y, [
                            l("div", Z, [
                              s(G, {
                                name: "qrcode",
                                size: 40,
                                color: "#3390EC",
                              }),
                            ]),
                            t[2] ||
                              (t[2] = l(
                                "div",
                                { class: "title" },
                                "授权新设备登录？",
                                -1,
                              )),
                            l("div", ee, r(B.value), 1),
                            l("div", ae, "状态：" + r(T.value), 1),
                            l("div", te, [
                              s(
                                a(k),
                                {
                                  expand: "block",
                                  disabled: c.value || o.value !== "pending",
                                  onClick: A,
                                },
                                {
                                  default: n(() => [
                                    _(r(c.value ? "确认中…" : "确认登录"), 1),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["disabled"],
                              ),
                              s(
                                a(k),
                                { expand: "block", fill: "clear", onClick: D },
                                {
                                  default: n(() => [_(r(a(w)("cancel")), 1)]),
                                  _: 1,
                                },
                              ),
                            ]),
                          ])),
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
  ce = J(se, [["__scopeId", "data-v-10fd46bc"]]);
export { ce as default };
