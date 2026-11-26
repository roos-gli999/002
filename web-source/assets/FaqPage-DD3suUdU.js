import {
  au as k,
  al as C,
  E as I,
  $ as u,
  a as t,
  r as _,
  b as n,
  s as r,
  ae as N,
  af as x,
  ag as B,
  ah as P,
  ai as V,
  A as E,
  a2 as F,
  d as o,
  e as L,
  a3 as T,
  c as i,
  F as f,
  B as w,
  t as p,
  f as h,
  n as A,
  a1 as S,
  l as g,
  a0 as $,
} from "./index-0evPGM2y.js";
import { _ as D } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const M = { class: "search-wrap" },
  z = { class: "cat-title" },
  H = { class: "mine-menu single block" },
  U = ["onClick"],
  W = { class: "q-wrap" },
  j = { class: "q" },
  G = { key: 0, class: "a sub-text" },
  J = { key: 0, class: "empty sub-text" },
  K = {
    __name: "FaqPage",
    setup(O) {
      const q = _($),
        d = _(""),
        c = _(""),
        y = (e) => [
          {
            name: "入门指南",
            questions: [
              {
                question: "如何注册账号？",
                answer: `打开${e}，点击「注册」，输入用户名、密码即可完成注册。用户名注册后不可修改，请谨慎填写。`,
              },
              {
                question: "如何添加联系人？",
                answer:
                  "在「联系人」页点击右上角「+」，进入「搜索」后输入用户名或关键词，找到用户后点击「添加」即可。也可通过搜索公开群组、频道加入。",
              },
              {
                question: "如何创建群组？",
                answer:
                  "在聊天页右上角「+」选择「新建群组」，选择联系人并设置群名称即可。创建后可在群资料中管理成员。",
              },
            ],
          },
          {
            name: "聊天与消息",
            questions: [
              {
                question: "消息发送失败怎么办？",
                answer:
                  "请检查网络是否正常。若网络正常仍无法发送，可尝试下拉刷新、重启应用，或确认是否被对方屏蔽。",
              },
              {
                question: "如何撤回 / 编辑消息？",
                answer:
                  "长按消息可选择「撤回」或「编辑」。撤回有时间限制；编辑会保留修改痕迹。",
              },
              {
                question: "如何整理会话？",
                answer:
                  "在聊天列表顶部可切换文件夹（全部 / 联系人 / 群组 / 频道）。长按文件夹栏可进入「编辑文件夹」自定义分类。",
              },
            ],
          },
          {
            name: "隐私与安全",
            questions: [
              {
                question: "如何开启应用锁？",
                answer: "进入「我的 → 隐私」，可设置 PIN / 生物识别应用锁。",
              },
              {
                question: "消息是否端到端加密？",
                answer:
                  "当服务端开启严格加密模式时，支持的消息类型会使用端到端加密发送，其他设备需完成密钥注册后才能解密。",
              },
            ],
          },
          {
            name: "通知",
            questions: [
              {
                question: "收不到新消息提醒？",
                answer:
                  "请在「我的 → 通知」中检查系统通知权限，并确认会话未开启免打扰。浏览器端还需允许站点通知。",
              },
            ],
          },
        ],
        m = g(() => y(q.value)),
        v = g(() => {
          const e = d.value.trim().toLowerCase();
          return e
            ? m.value
                .map((s) => ({
                  ...s,
                  questions: s.questions.filter(
                    (a) =>
                      a.question.toLowerCase().includes(e) ||
                      a.answer.toLowerCase().includes(e),
                  ),
                }))
                .filter((s) => s.questions.length)
            : m.value;
        }),
        b = (e) => {
          c.value = c.value === e ? "" : e;
        };
      return (
        k(() => {
          C()
            .then((e) => {
              (e.displayName || e.systemName) &&
                (q.value = e.displayName || e.systemName);
            })
            .catch(() => {});
        }),
        (e, s) => (
          n(),
          I(t(S), null, {
            default: u(() => [
              r(
                t(N),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    r(t(x), null, {
                      default: u(() => [
                        r(
                          t(B),
                          { slot: "start" },
                          {
                            default: u(() => [
                              r(t(P), {
                                "default-href": "/mine/about",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        r(t(V), null, {
                          default: u(() => [
                            ...(s[1] || (s[1] = [E("常见问题", -1)])),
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
              r(
                t(F),
                { class: "page-bg" },
                {
                  default: u(() => [
                    o("div", M, [
                      L(
                        o(
                          "input",
                          {
                            "onUpdate:modelValue":
                              s[0] || (s[0] = (a) => (d.value = a)),
                            class: "search",
                            type: "search",
                            placeholder: "搜索问题",
                          },
                          null,
                          512,
                        ),
                        [[T, d.value]],
                      ),
                    ]),
                    (n(!0),
                    i(
                      f,
                      null,
                      w(
                        v.value,
                        (a) => (
                          n(),
                          i("div", { key: a.name, class: "cat" }, [
                            o("div", z, p(a.name), 1),
                            o("div", H, [
                              (n(!0),
                              i(
                                f,
                                null,
                                w(
                                  a.questions,
                                  (l) => (
                                    n(),
                                    i(
                                      "button",
                                      {
                                        key: l.question,
                                        type: "button",
                                        class: "row between faq-row",
                                        onClick: (Q) => b(l.question),
                                      },
                                      [
                                        o("div", W, [
                                          o("div", j, p(l.question), 1),
                                          c.value === l.question
                                            ? (n(), i("div", G, p(l.answer), 1))
                                            : h("", !0),
                                        ]),
                                        o(
                                          "span",
                                          {
                                            class: A([
                                              "app-arrow",
                                              { open: c.value === l.question },
                                            ]),
                                          },
                                          null,
                                          2,
                                        ),
                                      ],
                                      8,
                                      U,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ]),
                          ])
                        ),
                      ),
                      128,
                    )),
                    v.value.length
                      ? h("", !0)
                      : (n(), i("div", J, " 没有匹配的问题 ")),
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
  Y = D(K, [["__scopeId", "data-v-0e1cd3e7"]]);
export { Y as default };
