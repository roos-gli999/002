import {
  aj as se,
  ak as le,
  y as oe,
  au as de,
  E as m,
  $ as l,
  a as s,
  bU as ie,
  r as b,
  at as re,
  b as i,
  s as o,
  ae as z,
  af as W,
  ag as x,
  ah as ce,
  ai as A,
  A as p,
  bS as M,
  a2 as F,
  aw as ue,
  ax as ye,
  d as r,
  c,
  F as w,
  B as k,
  t as y,
  f as O,
  bE as fe,
  as as pe,
  bV as ve,
  n as C,
  az as T,
  bW as j,
  bX as P,
  aA as B,
  bY as Y,
  a1 as me,
  bZ as be,
  aI as ge,
  b_ as he,
  l as we,
  b$ as ke,
  c0 as Ie,
} from "./index-0evPGM2y.js";
import { _ as _e } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const De = { key: 0, class: "empty sub-text" },
  Ce = { key: 1, class: "empty" },
  Te = { key: 2, class: "mine-menu single block" },
  Se = { class: "task-main" },
  Ve = { class: "task-to sub-text" },
  $e = { class: "task-content" },
  xe = { class: "task-meta sub-text" },
  Me = { key: 0, class: "err" },
  Oe = ["onClick"],
  Be = { class: "chips" },
  Ee = { class: "chips" },
  Le = ["onClick"],
  Ue = { key: 3, class: "weekdays" },
  Re = ["onClick"],
  Ne = {
    __name: "ScheduledMessagesPage",
    setup(ze) {
      const S = se(),
        V = le(),
        $ = b(!0),
        I = b(!1),
        g = b(!1),
        f = b("contact"),
        v = b([]),
        h = b([]),
        E = we(() => {
          const a = (h.value || []).filter(
              (e) => Number(e.conversationType) === 1,
            ),
            t = new Map(
              a.map((e) => [String(e.userID || ""), e]).filter(([e]) => e),
            );
          return (
            (V.friendList || []).forEach((e) => {
              t.has(e.userID) ||
                t.set(e.userID, {
                  conversationID: `pending:${e.userID}`,
                  conversationType: 1,
                  userID: e.userID,
                  showName: e.remark || e.nickname || e.username || e.userID,
                  faceURL: e.faceURL || "",
                  _pendingContact: !0,
                });
            }),
            [...t.values()]
          );
        }),
        q = (a) => {
          const t = a.chatId || a.chat_id || "",
            e = (h.value || []).find((d) => d.conversationID === t);
          return e ? B(e) : t ? `会话 ${t.slice(0, 8)}…` : "未知会话";
        },
        H = ["", "周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        K = [
          { id: 1, label: "周一" },
          { id: 2, label: "周二" },
          { id: 3, label: "周三" },
          { id: 4, label: "周四" },
          { id: 5, label: "周五" },
          { id: 6, label: "周六" },
          { id: 7, label: "周日" },
        ],
        X = [
          { id: "once", label: "当天一次" },
          { id: "daily", label: "每天" },
          { id: "weekly", label: "指定星期" },
        ],
        _ = (a) => String(a).padStart(2, "0"),
        L = () => {
          const a = new Date();
          return `${a.getFullYear()}-${_(a.getMonth() + 1)}-${_(a.getDate())}`;
        },
        U = () => {
          const a = new Date(Date.now() + 6e4);
          return `${_(a.getHours())}:${_(a.getMinutes())}`;
        },
        R = () => {
          const a = new Date().getDay();
          return a === 0 ? 7 : a;
        },
        n = oe({
          content: "",
          chatId: "",
          repeatType: "once",
          scheduledDate: L(),
          timeOfDay: U(),
          weekdays: [R()],
        }),
        u = async (a, t = "dark") => {
          await (
            await re.create({ message: a, duration: 1400, color: t })
          ).present();
        },
        Z = (a) => {
          const t = a.timeOfDay || "";
          return a.repeatType === "daily"
            ? `每天 ${t}`.trim()
            : a.repeatType === "weekly"
              ? `${
                  (a.weekdays || [])
                    .slice()
                    .sort((d, ne) => d - ne)
                    .map((d) => H[d] || d)
                    .join("、") || "指定星期"
                } ${t}`.trim()
              : `${a.scheduledDate || ""} ${t}`.trim();
        },
        G = (a) => {
          if (n.weekdays.includes(a)) {
            if (n.weekdays.length === 1) return;
            n.weekdays = n.weekdays.filter((t) => t !== a);
          } else n.weekdays = [...n.weekdays, a].sort((t, e) => t - e);
        },
        D = async () => {
          $.value = !0;
          try {
            (S.conversationList.length ||
              (await S.getConversationListByReq().catch(() => {})),
              V.friendList.length ||
                (await V.getFriendListByReq().catch(() => {})),
              (h.value = S.conversationList || []),
              (v.value = await ie()));
          } catch (a) {
            ((v.value = []),
              await u((a == null ? void 0 : a.errMsg) || "加载失败", "danger"));
          } finally {
            $.value = !1;
          }
        },
        J = async (a) => {
          var t, e;
          (await D(),
            (e =
              (t = a == null ? void 0 : a.target) == null
                ? void 0
                : t.complete) == null || e.call(t));
        },
        N = () => {
          var a, t;
          ((n.content = ""),
            (f.value = "contact"),
            (n.chatId =
              ((a = E.value[0]) == null ? void 0 : a.conversationID) ||
              ((t = h.value[0]) == null ? void 0 : t.conversationID) ||
              ""),
            (n.repeatType = "once"),
            (n.scheduledDate = L()),
            (n.timeOfDay = U()),
            (n.weekdays = [R()]),
            (g.value = !0));
        },
        Q = async (a) => {
          if (!String(a || "").startsWith("pending:")) return a;
          const t = String(a).slice(8),
            e = await Ie({ type: 1, memberIds: [t] }),
            d = (e == null ? void 0 : e.chat) || e;
          return String(
            (d == null ? void 0 : d.chat_id) ||
              (d == null ? void 0 : d.id) ||
              "",
          );
        },
        ee = async () => {
          const a = n.content.trim();
          if (!a) {
            await u("请输入消息内容", "danger");
            return;
          }
          if (!n.chatId) {
            await u(
              f.value === "contact" ? "请选择联系人" : "请选择会话",
              "danger",
            );
            return;
          }
          if (n.repeatType === "weekly" && !n.weekdays.length) {
            await u("请选择星期", "danger");
            return;
          }
          I.value = !0;
          try {
            const t = await Q(n.chatId);
            if (!t) {
              await u("无法创建会话", "danger");
              return;
            }
            (await ke({
              chat_id: t,
              content: a,
              repeat_type: n.repeatType,
              scheduled_date: n.repeatType === "once" ? n.scheduledDate : "",
              time_of_day: n.timeOfDay,
              weekdays: n.repeatType === "weekly" ? n.weekdays : [],
              timezone_offset: -new Date().getTimezoneOffset(),
              enabled: !0,
            }),
              (g.value = !1),
              await u("已创建", "success"),
              await D());
          } catch (t) {
            await u((t == null ? void 0 : t.errMsg) || "创建失败", "danger");
          } finally {
            I.value = !1;
          }
        },
        te = async (a, t) => {
          const e = t.detail.checked;
          if (e !== a.enabled)
            try {
              (await be(a.id, {
                chat_id: a.chatId,
                content: a.content,
                repeat_type: a.repeatType,
                scheduled_date: a.scheduledDate,
                time_of_day: a.timeOfDay,
                weekdays: a.weekdays,
                timezone_offset: a.timezoneOffset,
                enabled: e,
              }),
                (a.enabled = e));
            } catch (d) {
              (await u((d == null ? void 0 : d.errMsg) || "更新失败", "danger"),
                await D());
            }
        },
        ae = async (a) => {
          await (
            await ge.create({
              header: "删除定时消息？",
              message: "删除后不会再自动发送，已发送的消息不会受影响。",
              buttons: [
                { text: "取消", role: "cancel" },
                {
                  text: "删除",
                  role: "destructive",
                  handler: async () => {
                    try {
                      (await he(a.id),
                        (v.value = v.value.filter((e) => e.id !== a.id)));
                    } catch (e) {
                      await u(
                        (e == null ? void 0 : e.errMsg) || "删除失败",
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
        de(() => {
          D();
        }),
        (a, t) => (
          i(),
          m(s(me), null, {
            default: l(() => [
              o(
                s(z),
                { class: "ion-no-border" },
                {
                  default: l(() => [
                    o(s(W), null, {
                      default: l(() => [
                        o(
                          s(x),
                          { slot: "start" },
                          {
                            default: l(() => [
                              o(s(ce), {
                                "default-href": "/mine/chat-settings",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        o(s(A), null, {
                          default: l(() => [
                            ...(t[10] || (t[10] = [p("定时消息", -1)])),
                          ]),
                          _: 1,
                        }),
                        o(
                          s(x),
                          { slot: "end" },
                          {
                            default: l(() => [
                              o(
                                s(M),
                                { onClick: N },
                                {
                                  default: l(() => [
                                    ...(t[11] || (t[11] = [p("新建", -1)])),
                                  ]),
                                  _: 1,
                                },
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              o(
                s(F),
                { class: "page-bg" },
                {
                  default: l(() => [
                    o(
                      s(ue),
                      {
                        slot: "fixed",
                        onIonRefresh: t[0] || (t[0] = (e) => J(e)),
                      },
                      { default: l(() => [o(s(ye))]), _: 1 },
                    ),
                    t[13] ||
                      (t[13] = r(
                        "div",
                        { class: "info-card sub-text" },
                        " 任务保存在服务器。即使 App 已退出、手机没网，也会在设定时间自动发送。 ",
                        -1,
                      )),
                    t[14] ||
                      (t[14] = r(
                        "div",
                        { class: "warn-card sub-text" },
                        " 端到端加密会话中的定时消息会以明文形式经服务器发送，请勿用于敏感内容。 ",
                        -1,
                      )),
                    $.value
                      ? (i(), c("div", De, "加载中..."))
                      : v.value.length
                        ? (i(),
                          c("div", Te, [
                            (i(!0),
                            c(
                              w,
                              null,
                              k(
                                v.value,
                                (e) => (
                                  i(),
                                  c("div", { key: e.id, class: "task-row" }, [
                                    r("div", Se, [
                                      r("div", Ve, y(q(e)), 1),
                                      r("div", $e, y(e.content), 1),
                                      r("div", xe, y(Z(e)), 1),
                                      e.lastError
                                        ? (i(),
                                          c(
                                            "div",
                                            Me,
                                            " 暂未发送：" + y(e.lastError),
                                            1,
                                          ))
                                        : O("", !0),
                                    ]),
                                    o(
                                      s(fe),
                                      {
                                        checked: e.enabled,
                                        onIonChange: (d) => te(e, d),
                                      },
                                      null,
                                      8,
                                      ["checked", "onIonChange"],
                                    ),
                                    r(
                                      "button",
                                      {
                                        type: "button",
                                        class: "del",
                                        onClick: (d) => ae(e),
                                      },
                                      " 删除 ",
                                      8,
                                      Oe,
                                    ),
                                  ])
                                ),
                              ),
                              128,
                            )),
                          ]))
                        : (i(),
                          c("div", Ce, [
                            t[12] ||
                              (t[12] = r(
                                "div",
                                { class: "empty-title" },
                                "还没有定时消息",
                                -1,
                              )),
                            r(
                              "button",
                              { type: "button", class: "link", onClick: N },
                              " 新建定时消息 ",
                            ),
                          ])),
                  ]),
                  _: 1,
                },
              ),
              o(
                s(pe),
                {
                  "is-open": g.value,
                  onDidDismiss: t[9] || (t[9] = (e) => (g.value = !1)),
                },
                {
                  default: l(() => [
                    o(s(z), null, {
                      default: l(() => [
                        o(s(W), null, {
                          default: l(() => [
                            o(s(A), null, {
                              default: l(() => [
                                ...(t[15] || (t[15] = [p("新建定时消息", -1)])),
                              ]),
                              _: 1,
                            }),
                            o(
                              s(x),
                              { slot: "end" },
                              {
                                default: l(() => [
                                  o(
                                    s(M),
                                    {
                                      onClick:
                                        t[1] || (t[1] = (e) => (g.value = !1)),
                                    },
                                    {
                                      default: l(() => [
                                        ...(t[16] || (t[16] = [p("关闭", -1)])),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    o(
                      s(F),
                      { class: "ion-padding" },
                      {
                        default: l(() => [
                          o(
                            s(ve),
                            {
                              modelValue: n.content,
                              "onUpdate:modelValue":
                                t[2] || (t[2] = (e) => (n.content = e)),
                              label: "消息内容",
                              "label-placement": "stacked",
                              "auto-grow": !0,
                              maxlength: 2e3,
                              placeholder: "输入到时间后自动发送的文字",
                            },
                            null,
                            8,
                            ["modelValue"],
                          ),
                          t[17] ||
                            (t[17] = r(
                              "div",
                              { class: "field-label" },
                              "发送给",
                              -1,
                            )),
                          r("div", Be, [
                            r(
                              "button",
                              {
                                type: "button",
                                class: C([
                                  "chip",
                                  { on: f.value === "contact" },
                                ]),
                                onClick:
                                  t[3] || (t[3] = (e) => (f.value = "contact")),
                              },
                              " 联系人 ",
                              2,
                            ),
                            r(
                              "button",
                              {
                                type: "button",
                                class: C(["chip", { on: f.value === "chat" }]),
                                onClick:
                                  t[4] || (t[4] = (e) => (f.value = "chat")),
                              },
                              " 会话 ",
                              2,
                            ),
                          ]),
                          f.value === "contact"
                            ? (i(),
                              m(
                                s(T),
                                { key: 0, lines: "none", class: "field" },
                                {
                                  default: l(() => [
                                    o(
                                      s(j),
                                      {
                                        modelValue: n.chatId,
                                        "onUpdate:modelValue":
                                          t[5] ||
                                          (t[5] = (e) => (n.chatId = e)),
                                        label: "选择联系人",
                                        "label-placement": "stacked",
                                        interface: "action-sheet",
                                        placeholder: "选择联系人",
                                      },
                                      {
                                        default: l(() => [
                                          (i(!0),
                                          c(
                                            w,
                                            null,
                                            k(
                                              E.value,
                                              (e) => (
                                                i(),
                                                m(
                                                  s(P),
                                                  {
                                                    key: e.conversationID,
                                                    value: e.conversationID,
                                                  },
                                                  {
                                                    default: l(() => [
                                                      p(y(s(B)(e)), 1),
                                                    ]),
                                                    _: 2,
                                                  },
                                                  1032,
                                                  ["value"],
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ))
                            : (i(),
                              m(
                                s(T),
                                { key: 1, lines: "none", class: "field" },
                                {
                                  default: l(() => [
                                    o(
                                      s(j),
                                      {
                                        modelValue: n.chatId,
                                        "onUpdate:modelValue":
                                          t[6] ||
                                          (t[6] = (e) => (n.chatId = e)),
                                        label: "发送到会话",
                                        "label-placement": "stacked",
                                        interface: "action-sheet",
                                        placeholder: "选择会话",
                                      },
                                      {
                                        default: l(() => [
                                          (i(!0),
                                          c(
                                            w,
                                            null,
                                            k(
                                              h.value,
                                              (e) => (
                                                i(),
                                                m(
                                                  s(P),
                                                  {
                                                    key: e.conversationID,
                                                    value: e.conversationID,
                                                  },
                                                  {
                                                    default: l(() => [
                                                      p(y(s(B)(e)), 1),
                                                    ]),
                                                    _: 2,
                                                  },
                                                  1032,
                                                  ["value"],
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                  ]),
                                  _: 1,
                                },
                              )),
                          t[18] ||
                            (t[18] = r(
                              "div",
                              { class: "field-label" },
                              "发送规则",
                              -1,
                            )),
                          r("div", Ee, [
                            (i(),
                            c(
                              w,
                              null,
                              k(X, (e) =>
                                r(
                                  "button",
                                  {
                                    key: e.id,
                                    type: "button",
                                    class: C([
                                      "chip",
                                      { on: n.repeatType === e.id },
                                    ]),
                                    onClick: (d) => (n.repeatType = e.id),
                                  },
                                  y(e.label),
                                  11,
                                  Le,
                                ),
                              ),
                              64,
                            )),
                          ]),
                          n.repeatType === "once"
                            ? (i(),
                              m(
                                s(T),
                                { key: 2, lines: "none", class: "field" },
                                {
                                  default: l(() => [
                                    o(
                                      s(Y),
                                      {
                                        modelValue: n.scheduledDate,
                                        "onUpdate:modelValue":
                                          t[7] ||
                                          (t[7] = (e) => (n.scheduledDate = e)),
                                        type: "date",
                                        label: "发送日期",
                                        "label-placement": "stacked",
                                      },
                                      null,
                                      8,
                                      ["modelValue"],
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ))
                            : O("", !0),
                          n.repeatType === "weekly"
                            ? (i(),
                              c("div", Ue, [
                                (i(),
                                c(
                                  w,
                                  null,
                                  k(K, (e) =>
                                    r(
                                      "button",
                                      {
                                        key: e.id,
                                        type: "button",
                                        class: C([
                                          "chip",
                                          { on: n.weekdays.includes(e.id) },
                                        ]),
                                        onClick: (d) => G(e.id),
                                      },
                                      y(e.label),
                                      11,
                                      Re,
                                    ),
                                  ),
                                  64,
                                )),
                              ]))
                            : O("", !0),
                          o(
                            s(T),
                            { lines: "none", class: "field" },
                            {
                              default: l(() => [
                                o(
                                  s(Y),
                                  {
                                    modelValue: n.timeOfDay,
                                    "onUpdate:modelValue":
                                      t[8] || (t[8] = (e) => (n.timeOfDay = e)),
                                    type: "time",
                                    label: "发送时间",
                                    "label-placement": "stacked",
                                  },
                                  null,
                                  8,
                                  ["modelValue"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          o(
                            s(M),
                            { expand: "block", disabled: I.value, onClick: ee },
                            {
                              default: l(() => [
                                p(y(I.value ? "创建中..." : "创建定时消息"), 1),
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
                },
                8,
                ["is-open"],
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  Fe = _e(Ne, [["__scopeId", "data-v-b6b6fdd2"]]);
export { Fe as default };
