import {
  E as _,
  $ as a,
  a as e,
  D as d,
  b as i,
  s as t,
  ae as f,
  af as m,
  ag as g,
  ah as v,
  ai as y,
  A as I,
  t as h,
  a2 as x,
  d as p,
  a1 as A,
  l as o,
  a0 as B,
  m as P,
} from "./index-0evPGM2y.js";
import { _ as b } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const T = { class: "wrap" },
  H = ["innerHTML"],
  N = {
    __name: "AgreementPage",
    setup(k) {
      const { t: n } = P(),
        l = d(),
        r = o(() => String(l.query.type || "user")),
        c = o(() =>
          r.value === "privacy" ? n("privacyPolicy") : n("userAgreement"),
        ),
        u = o(() => {
          const s = B;
          return r.value === "privacy"
            ? `
      <p>欢迎使用${s}。我们重视您的隐私，并承诺按本政策处理相关信息。</p>
      <p>1. 我们可能收集账号、设备与日志信息，用于登录鉴权、消息同步与安全风控。</p>
      <p>2. 信息仅用于提供即时通讯及相关服务，不会出售给第三方。</p>
      <p>3. 您可在应用内申请注销或联系客服处理个人信息相关请求。</p>
      <p>4. 本政策可能随产品更新调整，继续使用即表示您知悉相关变更。</p>
    `
            : `
    <p>欢迎注册并使用${s}。使用本服务即表示您同意以下条款。</p>
    <p>1. 您应合法使用本应用，不得利用服务从事违法违规活动。</p>
    <p>2. 请妥善保管账号与密码，因保管不善导致的损失由您自行承担。</p>
    <p>3. 禁止骚扰、欺诈、传播违法内容或其他损害平台及用户权益的行为。</p>
    <p>4. 我们有权对违规账号采取限制、封禁等措施。</p>
    <p>5. 本协议未尽事宜，以相关法律法规及产品规则为准。</p>
  `;
        });
      return (s, M) => (
        i(),
        _(e(A), null, {
          default: a(() => [
            t(
              e(f),
              { class: "ion-no-border" },
              {
                default: a(() => [
                  t(e(m), null, {
                    default: a(() => [
                      t(
                        e(g),
                        { slot: "start" },
                        {
                          default: a(() => [
                            t(e(v), { "default-href": "/login", text: "" }),
                          ]),
                          _: 1,
                        },
                      ),
                      t(e(y), null, {
                        default: a(() => [I(h(c.value), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            t(
              e(x),
              { class: "page-bg" },
              {
                default: a(() => [
                  p("div", T, [
                    p("div", { class: "body", innerHTML: u.value }, null, 8, H),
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
  w = b(N, [["__scopeId", "data-v-8f0d64a8"]]);
export { w as default };
