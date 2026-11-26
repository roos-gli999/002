import {
  W as P,
  au as S,
  al as x,
  o as E,
  E as R,
  $ as n,
  a,
  r as u,
  z as N,
  b as y,
  s as l,
  ae as U,
  af as T,
  ai as q,
  A as b,
  a2 as z,
  d as F,
  c as M,
  f as W,
  az as I,
  bY as h,
  bS as _,
  t as B,
  a1 as $,
  m as A,
  dP as D,
  dQ as H,
  at as Q,
} from "./index-0evPGM2y.js";
import { _ as Y } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const j = { key: 0, class: "warn" },
  G = {
    __name: "BindPhonePage",
    setup(J) {
      const { t: r } = A(),
        g = N(),
        v = P(),
        f = u(""),
        m = u(""),
        p = u(!1),
        w = u(!1),
        c = u(!0),
        o = u(0);
      let d = 0;
      const i = async (t, e = "dark") => {
          await (
            await Q.create({ message: t, duration: 1600, color: e })
          ).present();
        },
        V = () => {
          ((o.value = 60),
            d && window.clearInterval(d),
            (d = window.setInterval(() => {
              ((o.value -= 1),
                o.value <= 0 && (window.clearInterval(d), (d = 0)));
            }, 1e3)));
        },
        C = async () => {
          const t = f.value.trim();
          if (!t) {
            await i(r("plsEnterPhone"), "danger");
            return;
          }
          if (!(!c.value || o.value > 0)) {
            w.value = !0;
            try {
              (await D(t), await i("验证码已发送", "success"), V());
            } catch (e) {
              await i(
                (e == null ? void 0 : e.errMsg) || r("sendCodeFailed"),
                "danger",
              );
            } finally {
              w.value = !1;
            }
          }
        },
        k = async () => {
          const t = f.value.trim(),
            e = m.value.trim();
          if (!t || !e) {
            await i("请填写手机号和验证码", "danger");
            return;
          }
          p.value = !0;
          try {
            (await H(t, e),
              await v.getSelfInfoByReq().catch(() => {}),
              await i("绑定成功", "success"),
              await g.replace("/tabs/conversation"));
          } catch (s) {
            await i(
              (s == null ? void 0 : s.errMsg) || r("operationFailed"),
              "danger",
            );
          } finally {
            p.value = !1;
          }
        };
      return (
        S(async () => {
          var e;
          const t = await x().catch(() => ({ smsBindReady: !1 }));
          ((c.value = !!t.smsBindReady),
            await v.getSelfInfoByReq().catch(() => {}),
            String(
              ((e = v.selfInfo) == null ? void 0 : e.phoneNumber) || "",
            ).trim() && (await g.replace("/tabs/conversation")));
        }),
        E(() => {
          d && window.clearInterval(d);
        }),
        (t, e) => (
          y(),
          R(a($), null, {
            default: n(() => [
              l(
                a(U),
                { class: "ion-no-border" },
                {
                  default: n(() => [
                    l(a(T), null, {
                      default: n(() => [
                        l(a(q), null, {
                          default: n(() => [
                            ...(e[2] || (e[2] = [b("绑定手机号", -1)])),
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
              l(
                a(z),
                { class: "page-bg ion-padding" },
                {
                  default: n(() => [
                    e[3] ||
                      (e[3] = F(
                        "div",
                        { class: "hint" },
                        " 为保障账号安全，请先绑定手机号后继续使用。 ",
                        -1,
                      )),
                    c.value
                      ? W("", !0)
                      : (y(),
                        M(
                          "div",
                          j,
                          " 当前服务器未开启短信服务，无法发送验证码。请在管理后台配置并启用短信网关。 ",
                        )),
                    l(
                      a(I),
                      { lines: "none", class: "field" },
                      {
                        default: n(() => [
                          l(
                            a(h),
                            {
                              modelValue: f.value,
                              "onUpdate:modelValue":
                                e[0] || (e[0] = (s) => (f.value = s)),
                              type: "tel",
                              label: "手机号",
                              "label-placement": "stacked",
                              placeholder: a(r)("plsEnterPhone"),
                              maxlength: "20",
                            },
                            null,
                            8,
                            ["modelValue", "placeholder"],
                          ),
                        ]),
                        _: 1,
                      },
                    ),
                    l(
                      a(I),
                      { lines: "none", class: "field" },
                      {
                        default: n(() => [
                          l(
                            a(h),
                            {
                              modelValue: m.value,
                              "onUpdate:modelValue":
                                e[1] || (e[1] = (s) => (m.value = s)),
                              type: "text",
                              label: "验证码",
                              "label-placement": "stacked",
                              placeholder: a(r)("plsEnterVerifyCode"),
                              maxlength: "8",
                            },
                            null,
                            8,
                            ["modelValue", "placeholder"],
                          ),
                          l(
                            a(_),
                            {
                              slot: "end",
                              fill: "clear",
                              disabled: !c.value || o.value > 0 || w.value,
                              onClick: C,
                            },
                            {
                              default: n(() => [
                                b(
                                  B(
                                    o.value > 0
                                      ? `${o.value}s`
                                      : a(r)("sendVerifyCode"),
                                  ),
                                  1,
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["disabled"],
                          ),
                        ]),
                        _: 1,
                      },
                    ),
                    l(
                      a(_),
                      {
                        expand: "block",
                        class: "mt",
                        disabled: p.value || !c.value,
                        onClick: k,
                      },
                      {
                        default: n(() => [
                          b(B(p.value ? "绑定中…" : "确认绑定"), 1),
                        ]),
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
          })
        )
      );
    },
  },
  O = Y(G, [["__scopeId", "data-v-bcb59d10"]]);
export { O as default };
