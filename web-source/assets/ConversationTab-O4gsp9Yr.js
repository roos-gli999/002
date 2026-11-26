import {
  w as Ve,
  b as d,
  E as B,
  $,
  d as a,
  c as f,
  F as N,
  B as le,
  t as y,
  f as T,
  e as ye,
  a3 as qe,
  n as L,
  C as ze,
  a as v,
  as as Ge,
  r as _,
  at as re,
  m as be,
  W as Je,
  aj as He,
  au as je,
  av as We,
  al as Ke,
  z as Qe,
  s as g,
  ae as Ye,
  af as Xe,
  an as Ze,
  a2 as et,
  aw as tt,
  ax as nt,
  ay as st,
  az as at,
  a5 as ge,
  x as ot,
  aA as te,
  aB as M,
  aC as lt,
  A as O,
  aD as Ce,
  aE as rt,
  aF as it,
  aG as j,
  a1 as ct,
  l as U,
  aH as ut,
  aI as ne,
  aJ as dt,
} from "./index-0evPGM2y.js";
import { A as se } from "./AppIcon-dDZGc5Lv.js";
import { J as vt } from "./JyxActionSheet-B6d4E-8s.js";
import { R as ae } from "./RoundIconButton-CgBMkTBs.js";
import { _ as _e } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import { S as pt, a as ft } from "./SectionTabs-CUPmirCN.js";
import { useConnectStore as ht } from "./connect-eVpcSP7F.js";
import "./pushToken-CUBu53sB.js";
import "./notifySound-Df_pMQwf.js";
const ke = "chat_folders",
  R = { private: "private", group: "group", channel: "channel" },
  oe = () => [
    {
      id: "all",
      name: "全部",
      includeTypes: [],
      includeChatIds: [],
      excludeChatIds: [],
      showUnreadOnly: !1,
      isDefault: !0,
      order: 0,
    },
    {
      id: "contacts",
      name: "联系人",
      includeTypes: [R.private],
      includeChatIds: [],
      excludeChatIds: [],
      showUnreadOnly: !1,
      isDefault: !1,
      order: 1,
    },
    {
      id: "groups",
      name: "群组",
      includeTypes: [R.group],
      includeChatIds: [],
      excludeChatIds: [],
      showUnreadOnly: !1,
      isDefault: !1,
      order: 2,
    },
    {
      id: "channels",
      name: "频道",
      includeTypes: [R.channel],
      includeChatIds: [],
      excludeChatIds: [],
      showUnreadOnly: !1,
      isDefault: !1,
      order: 3,
    },
  ],
  ue = (o = {}, s = 0) => ({
    id: String(o.id || `folder_${Date.now()}_${s}`),
    name: String(o.name || "文件夹").trim() || "文件夹",
    includeTypes: Array.isArray(o.includeTypes)
      ? o.includeTypes.map((i) => String(i)).filter(Boolean)
      : [],
    includeChatIds: Array.isArray(o.includeChatIds)
      ? o.includeChatIds.map((i) => String(i))
      : [],
    excludeChatIds: Array.isArray(o.excludeChatIds)
      ? o.excludeChatIds.map((i) => String(i))
      : [],
    showUnreadOnly: !!o.showUnreadOnly,
    isDefault: !!o.isDefault,
    order: Number(o.order ?? s),
  }),
  ie = () => {
    try {
      const o = localStorage.getItem(ke);
      if (!o) {
        const i = oe();
        return (ce(i), i);
      }
      const s = JSON.parse(o);
      if (!Array.isArray(s) || !s.length) {
        const i = oe();
        return (ce(i), i);
      }
      return s.map((i, C) => ue(i, C)).sort((i, C) => i.order - C.order);
    } catch {
      return oe();
    }
  },
  ce = (o) => {
    const s = (o || []).map((i, C) => ue({ ...i, order: C }, C));
    return (localStorage.setItem(ke, JSON.stringify(s)), s);
  },
  Ie = (o, s) => {
    if (!o) return "";
    switch (o.id) {
      case "all":
        return "全部";
      case "contacts":
        return (s == null ? void 0 : s("tabContacts")) || "联系人";
      case "groups":
        return "群组";
      case "channels":
        return "频道";
      default:
        return o.name || "文件夹";
    }
  },
  yt = (o) =>
    o
      ? o.isChannel || Number(o.conversationType) === 3
        ? R.channel
        : Number(o.conversationType) === 2
          ? R.group
          : R.private
      : R.private,
  we = (o, s = []) =>
    !o || (o.isDefault && o.id === "all")
      ? s
      : s.filter((i) => {
          var k, r, p;
          const C = String(i.conversationID || "");
          return ((k = o.excludeChatIds) != null && k.includes(C)) ||
            (o.showUnreadOnly && !(Number(i.unreadCount) > 0))
            ? !1
            : (r = o.includeChatIds) != null && r.length
              ? o.includeChatIds.includes(C)
              : (p = o.includeTypes) != null && p.length
                ? o.includeTypes.includes(yt(i))
                : !0;
        }),
  gt = (o, s = []) =>
    we(o, s).reduce((i, C) => i + Number(C.unreadCount || 0), 0),
  Ct = ({ name: o, includeTypes: s = [], showUnreadOnly: i = !1 } = {}) =>
    ue({
      id: `custom_${Date.now()}`,
      name: o,
      includeTypes: s,
      showUnreadOnly: i,
      isDefault: !1,
    }),
  bt = { class: "sheet" },
  _t = { class: "hd" },
  kt = { class: "list" },
  It = ["onClick"],
  wt = { class: "name" },
  $t = { class: "meta sub-text" },
  mt = { class: "ops" },
  Tt = ["disabled", "onClick"],
  St = ["disabled", "onClick"],
  Dt = ["onClick"],
  Rt = { key: 0, class: "editor" },
  At = { class: "editor-title" },
  Ut = { class: "field" },
  xt = { class: "chips" },
  Ft = ["onClick"],
  Ot = { class: "switch-row" },
  Bt = { class: "editor-actions" },
  Nt = {
    __name: "FolderEditSheet",
    props: { open: { type: Boolean, default: !1 } },
    emits: ["close", "changed"],
    setup(o, { emit: s }) {
      const i = o,
        C = s,
        { t: k } = be(),
        r = _([]),
        p = _(!1),
        S = _(""),
        m = _(""),
        I = _([]),
        h = _(!1),
        x = [
          { id: R.private, label: "私聊" },
          { id: R.group, label: "群组" },
          { id: R.channel, label: "频道" },
        ],
        z = (c) => Ie(c, k),
        V = (c) => {
          var u;
          const l = [];
          return (
            (u = c.includeTypes) != null && u.length
              ? l.push(
                  c.includeTypes
                    .map((b) => {
                      var D;
                      return (
                        ((D = x.find((X) => X.id === b)) == null
                          ? void 0
                          : D.label) || b
                      );
                    })
                    .join("·"),
                )
              : c.id !== "all" && l.push("全部类型"),
            c.showUnreadOnly && l.push("仅未读"),
            l.join(" · ") || "默认"
          );
        },
        q = () => {
          r.value = ie();
        };
      Ve(
        () => i.open,
        (c) => {
          c && (q(), (p.value = !1));
        },
      );
      const A = () => {
          ((r.value = ce(r.value)), C("changed", r.value));
        },
        F = (c, l) => {
          const u = c + l;
          if (u < 0 || u >= r.value.length) return;
          const b = [...r.value],
            [D] = b.splice(c, 1);
          (b.splice(u, 0, D), (r.value = b), A());
        },
        G = async (c) => {
          if (c.isDefault || c.id === "all") return;
          ((r.value = r.value.filter((u) => u.id !== c.id)),
            A(),
            await (
              await re.create({
                message: "已删除",
                duration: 1200,
                color: "dark",
              })
            ).present());
        },
        W = () => {
          ((S.value = ""),
            (m.value = ""),
            (I.value = []),
            (h.value = !1),
            (p.value = !0));
        },
        K = (c) => {
          c.id !== "all" &&
            ((S.value = c.id),
            (m.value = c.name),
            (I.value = [...(c.includeTypes || [])]),
            (h.value = !!c.showUnreadOnly),
            (p.value = !0));
        },
        Q = (c) => {
          I.value.includes(c)
            ? (I.value = I.value.filter((l) => l !== c))
            : (I.value = [...I.value, c]);
        },
        Y = async () => {
          const c = m.value.trim();
          if (!c) {
            await (
              await re.create({
                message: "请输入名称",
                duration: 1400,
                color: "danger",
              })
            ).present();
            return;
          }
          (S.value
            ? (r.value = r.value.map((l) =>
                l.id === S.value
                  ? {
                      ...l,
                      name: c,
                      includeTypes: [...I.value],
                      showUnreadOnly: h.value,
                    }
                  : l,
              ))
            : (r.value = [
                ...r.value,
                Ct({
                  name: c,
                  includeTypes: [...I.value],
                  showUnreadOnly: h.value,
                }),
              ]),
            A(),
            (p.value = !1));
        };
      return (c, l) => (
        d(),
        B(
          v(Ge),
          {
            "is-open": o.open,
            onDidDismiss: l[4] || (l[4] = (u) => c.$emit("close")),
          },
          {
            default: $(() => [
              a("div", bt, [
                l[8] || (l[8] = a("div", { class: "grab" }, null, -1)),
                a("div", _t, [
                  a(
                    "button",
                    {
                      type: "button",
                      class: "link",
                      onClick: l[0] || (l[0] = (u) => c.$emit("close")),
                    },
                    "完成",
                  ),
                  l[5] ||
                    (l[5] = a("div", { class: "title" }, "编辑文件夹", -1)),
                  a(
                    "button",
                    { type: "button", class: "link", onClick: W },
                    "添加",
                  ),
                ]),
                l[9] ||
                  (l[9] = a(
                    "p",
                    { class: "hint sub-text" },
                    "创建 创建文件夹来整理聊天。可按私聊 / 群组 / 频道筛选，或只看未读。 ",
                    -1,
                  )),
                a("div", kt, [
                  (d(!0),
                  f(
                    N,
                    null,
                    le(
                      r.value,
                      (u, b) => (
                        d(),
                        f("div", { key: u.id, class: "row" }, [
                          a(
                            "div",
                            { class: "main", onClick: (D) => K(u) },
                            [
                              a("div", wt, y(z(u)), 1),
                              a("div", $t, y(V(u)), 1),
                            ],
                            8,
                            It,
                          ),
                          a("div", mt, [
                            a(
                              "button",
                              {
                                type: "button",
                                class: "op",
                                disabled: b === 0,
                                onClick: (D) => F(b, -1),
                              },
                              " ↑ ",
                              8,
                              Tt,
                            ),
                            a(
                              "button",
                              {
                                type: "button",
                                class: "op",
                                disabled: b >= r.value.length - 1,
                                onClick: (D) => F(b, 1),
                              },
                              " ↓ ",
                              8,
                              St,
                            ),
                            !u.isDefault && u.id !== "all"
                              ? (d(),
                                f(
                                  "button",
                                  {
                                    key: 0,
                                    type: "button",
                                    class: "op danger",
                                    onClick: (D) => G(u),
                                  },
                                  " 删 ",
                                  8,
                                  Dt,
                                ))
                              : T("", !0),
                          ]),
                        ])
                      ),
                    ),
                    128,
                  )),
                ]),
                p.value
                  ? (d(),
                    f("div", Rt, [
                      a("div", At, y(S.value ? "编辑文件夹" : "新建文件夹"), 1),
                      a("label", Ut, [
                        l[6] || (l[6] = a("span", null, "名称", -1)),
                        ye(
                          a(
                            "input",
                            {
                              "onUpdate:modelValue":
                                l[1] || (l[1] = (u) => (m.value = u)),
                              maxlength: "24",
                              placeholder: "文件夹名称",
                            },
                            null,
                            512,
                          ),
                          [[qe, m.value]],
                        ),
                      ]),
                      a("div", xt, [
                        (d(),
                        f(
                          N,
                          null,
                          le(x, (u) =>
                            a(
                              "button",
                              {
                                key: u.id,
                                type: "button",
                                class: L([
                                  "chip",
                                  { on: I.value.includes(u.id) },
                                ]),
                                onClick: (b) => Q(u.id),
                              },
                              y(u.label),
                              11,
                              Ft,
                            ),
                          ),
                          64,
                        )),
                      ]),
                      a("label", Ot, [
                        l[7] || (l[7] = a("span", null, "只显示未读", -1)),
                        ye(
                          a(
                            "input",
                            {
                              "onUpdate:modelValue":
                                l[2] || (l[2] = (u) => (h.value = u)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[ze, h.value]],
                        ),
                      ]),
                      a("div", Bt, [
                        a(
                          "button",
                          {
                            type: "button",
                            class: "btn ghost",
                            onClick: l[3] || (l[3] = (u) => (p.value = !1)),
                          },
                          " 取消 ",
                        ),
                        a(
                          "button",
                          { type: "button", class: "btn primary", onClick: Y },
                          " 保存 ",
                        ),
                      ]),
                    ]))
                  : T("", !0),
              ]),
            ]),
            _: 1,
          },
          8,
          ["is-open"],
        )
      );
    },
  },
  Pt = _e(Nt, [["__scopeId", "data-v-5296cb9a"]]),
  Et = { class: "header-panel" },
  Mt = { class: "header-top" },
  Lt = { class: "title-wrap" },
  Vt = { class: "page-title" },
  qt = { key: 0, class: "sync" },
  zt = { class: "right-actions" },
  Gt = { class: "search-wrap" },
  Jt = { key: 0, class: "conv-list" },
  Ht = ["onClick"],
  jt = { class: "avatar-wrap" },
  Wt = ["src"],
  Kt = { key: 1 },
  Qt = { class: "body" },
  Yt = { class: "row1" },
  Xt = { class: "name-line" },
  Zt = { class: "name" },
  en = { key: 0, class: "official-badge", title: "官方" },
  tn = { key: 1, class: "type-tag group" },
  nn = { key: 2, class: "type-tag channel" },
  sn = { class: "time" },
  an = { class: "row2" },
  on = { key: 0, class: "draft" },
  ln = { key: 1, class: "empty" },
  rn = { class: "empty-title" },
  cn = { key: 2, class: "edit-bar" },
  un = ["disabled"],
  dn = ["disabled"],
  vn = {
    __name: "ConversationTab",
    setup(o) {
      const { t: s } = be(),
        i = Qe(),
        C = Je(),
        k = ht(),
        r = He(),
        p = _(!1),
        S = _(0),
        m = _(ie()),
        I = _(!1),
        h = _([]),
        x = _(!1),
        z = _([]),
        V = _([]),
        q = _([]);
      let A = null,
        F = !1;
      const G = (e) =>
          !!(e != null && e.pendingRequest) ||
          Number((e == null ? void 0 : e.pendingRequestCount) || 0) > 0,
        W = (e) => {
          const n = Number((e == null ? void 0 : e.pendingRequestCount) || 0);
          return n > 0 ? `待审批 ${n} 条加入请求` : "待审批加入请求";
        },
        K = (e) => {
          if (!e) return !1;
          const n = String(e.userID || e.targetUuid || ""),
            t = String(e.groupID || e.conversationID || "");
          return Number(e.conversationType) === 1
            ? z.value.includes(n)
            : e.isChannel || Number(e.conversationType) === 3
              ? q.value.includes(t) || q.value.includes(n)
              : V.value.includes(t) || V.value.includes(n);
        },
        Q = async () => {
          try {
            const e = await Ke();
            ((z.value = e.officialUsers || []),
              (V.value = e.officialGroups || []),
              (q.value = e.officialChannels || []));
          } catch {}
        },
        Y = U(() => [
          {
            id: "search",
            icon: "search",
            iconColor: "#6366F1",
            title: s("searchUserMenu"),
            subtitle: s("searchUserMenuHint"),
          },
          {
            id: "group",
            icon: "group",
            iconColor: "#4CAF50",
            title: s("createGroup"),
            subtitle: s("createGroupHint"),
          },
          {
            id: "encrypted",
            icon: "lock",
            iconColor: "#0A84FF",
            title: "新建加密群组",
            subtitle: "创建前注册本机端到端加密密钥",
          },
          {
            id: "scan",
            icon: "qrcode",
            iconColor: "#9C27B0",
            title: s("scanQrMenu"),
            subtitle: s("scanQrMenuHint"),
          },
        ]),
        c = (e) => {
          if (e.id === "search") {
            i.push("/search-users");
            return;
          }
          if (e.id === "group") {
            i.push("/contacts/create-group");
            return;
          }
          if (e.id === "encrypted") {
            i.push("/contacts/create-group?encrypted=1");
            return;
          }
          i.push("/contacts/scan");
        },
        l = () => {
          A && (clearTimeout(A), (A = null));
        },
        u = (e) => {
          p.value ||
            ((F = !1),
            l(),
            (A = setTimeout(() => {
              ((A = null), (F = !0), he(e));
            }, 480)));
        },
        b = () => l(),
        D = () => {
          l();
        },
        X = U(() => m.value.map((e) => Ie(e, s))),
        $e = U(() => {
          const e = r.conversationList || [];
          return m.value.map((n) => gt(n, e));
        }),
        me = U(() => m.value[S.value] || m.value[0]),
        P = U(() => {
          const e = r.conversationList || [];
          return we(me.value, e);
        }),
        Te = (e) => {
          ((m.value = e != null && e.length ? e : ie()),
            S.value >= m.value.length && (S.value = 0));
        },
        J = U(() => h.value.length),
        de = U(() => P.value.length > 0 && h.value.length === P.value.length),
        Se = U(() =>
          p.value
            ? J.value
              ? `已选 ${J.value}`
              : "选择聊天"
            : s("tabMessages"),
        ),
        Z = (e) => h.value.includes(e.conversationID),
        De = () => {
          ((p.value = !p.value), p.value || (h.value = []));
        },
        ve = (e) => {
          const n = e.conversationID;
          h.value.includes(n)
            ? (h.value = h.value.filter((t) => t !== n))
            : (h.value = [...h.value, n]);
        },
        Re = () => {
          if (de.value) {
            h.value = [];
            return;
          }
          h.value = P.value.map((e) => e.conversationID);
        },
        pe = () => P.value.filter((e) => h.value.includes(e.conversationID)),
        Ae = (e) => {
          if (F) {
            F = !1;
            return;
          }
          if (p.value) {
            ve(e);
            return;
          }
          Me(e);
        },
        Ue = (e) => {
          r.pinConversation(e);
        },
        xe = (e) => {
          r.setRecvMessageOpt(e, !M(e));
        },
        Fe = (e) => {
          r.toggleConversationUnread(e).catch((n) =>
            H(
              (n == null ? void 0 : n.errMsg) || s("operationFailed"),
              "danger",
            ),
          );
        },
        Oe = async (e) => {
          await (
            await ne.create({
              header: s("delete"),
              buttons: [
                { text: s("cancel"), role: "cancel" },
                {
                  text: s("delete"),
                  role: "destructive",
                  handler: () =>
                    void r
                      .deleteConversation(e)
                      .catch((t) =>
                        H(
                          (t == null ? void 0 : t.errMsg) || s("deleteFailed"),
                          "danger",
                        ),
                      ),
                },
              ],
            })
          ).present();
        },
        Be = async () => {
          for (const e of pe())
            Number(e.unreadCount || 0) > 0 &&
              (await r.markConversationRead(e).catch(() => {}));
          h.value = [];
        },
        Ne = async () => {
          const e = pe();
          if (!e.length) return;
          await (
            await ne.create({
              header: s("delete"),
              message: `删除选中的 ${e.length} 个会话？`,
              buttons: [
                { text: s("cancel"), role: "cancel" },
                {
                  text: s("delete"),
                  role: "destructive",
                  handler: async () => {
                    for (const t of e)
                      await r.deleteConversation(t).catch(() => {});
                    ((h.value = []), (p.value = !1));
                  },
                },
              ],
            })
          ).present();
        },
        Pe = (e) => (e || "?").slice(0, 1),
        fe = [
          "#E17076",
          "#ECA749",
          "#7BC862",
          "#65AADD",
          "#A695E7",
          "#EE7AAE",
          "#6EC9CB",
          "#FAA774",
        ],
        Ee = (e = "") => {
          const n = [...String(e)].reduce((t, w) => t + w.charCodeAt(0), 0);
          return fe[n % fe.length];
        },
        ee = (e) => {
          var n;
          return (
            ((n = k.typingByChat) == null ? void 0 : n[e.conversationID]) || ""
          );
        },
        Me = (e) => {
          if (
            (r.setCurrentConversation(e),
            Number(e == null ? void 0 : e.conversationType) === dt.Notification)
          ) {
            i.push(`/chat/${encodeURIComponent(e.conversationID)}/oa`);
            return;
          }
          i.push(`/chat/${encodeURIComponent(e.conversationID)}`);
        },
        H = async (e, n = "dark") => {
          await (
            await re.create({ message: e, duration: 1200, color: n })
          ).present();
        },
        he = async (e) => {
          await (
            await ut.create({
              header: te(e),
              buttons: [
                {
                  text: e.unreadCount > 0 ? "标为已读" : "标为未读",
                  handler: () =>
                    void r
                      .toggleConversationUnread(e)
                      .catch((t) =>
                        H(
                          (t == null ? void 0 : t.errMsg) ||
                            s("operationFailed"),
                          "danger",
                        ),
                      ),
                },
                {
                  text: M(e) ? "取消静音" : "静音",
                  handler: () => void r.setRecvMessageOpt(e, !M(e)),
                },
                {
                  text: e.isPinned ? "取消置顶" : "置顶",
                  handler: () => void r.pinConversation(e),
                },
                {
                  text: s("delete"),
                  role: "destructive",
                  handler: async () => {
                    await (
                      await ne.create({
                        header: s("delete"),
                        buttons: [
                          { text: s("cancel"), role: "cancel" },
                          {
                            text: s("delete"),
                            role: "destructive",
                            handler: () =>
                              void r
                                .deleteConversation(e)
                                .catch((w) =>
                                  H(
                                    (w == null ? void 0 : w.errMsg) ||
                                      s("deleteFailed"),
                                    "danger",
                                  ),
                                ),
                          },
                        ],
                      })
                    ).present();
                  },
                },
                { text: s("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        Le = async (e) => {
          var n, t;
          try {
            if (k.isSyncing || k.isLogining) return;
            (await r.getConversationListByReq(), await r.getUnReadCountByReq());
          } finally {
            (t =
              (n = e == null ? void 0 : e.target) == null
                ? void 0
                : n.complete) == null || t.call(n);
          }
        };
      let E = 0;
      return (
        je(() => {
          k.isSyncing ||
            k.isLogining ||
            (r.getConversationListByReq(),
            r.getUnReadCountByReq(),
            C.getSelfInfoByReq().catch(() => {}),
            Q(),
            E && window.clearInterval(E),
            (E = window.setInterval(() => {
              k.isSyncing || k.isLogining || r.getConversationListByReq();
            }, 4e3)));
        }),
        We(() => {
          E && (window.clearInterval(E), (E = 0));
        }),
        (e, n) => (
          d(),
          B(
            v(ct),
            { class: "conv-page" },
            {
              default: $(() => [
                g(
                  v(Ye),
                  { class: "ion-no-border" },
                  {
                    default: $(() => [
                      g(
                        v(Xe),
                        { class: "conv-toolbar" },
                        {
                          default: $(() => [
                            a("div", Et, [
                              a("div", Mt, [
                                a(
                                  "button",
                                  {
                                    type: "button",
                                    class: "edit-pill",
                                    onClick: De,
                                  },
                                  y(p.value ? "完成" : "编辑"),
                                  1,
                                ),
                                a("div", Lt, [
                                  a("div", Vt, y(Se.value), 1),
                                  !p.value && v(k).statusText
                                    ? (d(), f("div", qt, y(v(k).statusText), 1))
                                    : T("", !0),
                                ]),
                                a("div", zt, [
                                  p.value
                                    ? (d(),
                                      f(
                                        "button",
                                        {
                                          key: 0,
                                          type: "button",
                                          class: "text-action",
                                          onClick: Re,
                                        },
                                        y(de.value ? "取消全选" : "全选"),
                                        1,
                                      ))
                                    : (d(),
                                      f(
                                        N,
                                        { key: 1 },
                                        [
                                          g(ae, {
                                            icon: "scan",
                                            label: "扫一扫",
                                            onClick:
                                              n[0] ||
                                              (n[0] = (t) =>
                                                e.$router.push(
                                                  "/contacts/scan",
                                                )),
                                          }),
                                          v(Ze).callRecords
                                            ? (d(),
                                              B(ae, {
                                                key: 0,
                                                icon: "call",
                                                label: "通话",
                                                onClick:
                                                  n[1] ||
                                                  (n[1] = (t) =>
                                                    e.$router.push(
                                                      "/contacts/call-records",
                                                    )),
                                              }))
                                            : T("", !0),
                                          g(ae, {
                                            icon: "add",
                                            label: "新建",
                                            onClick:
                                              n[2] ||
                                              (n[2] = (t) => (x.value = !0)),
                                          }),
                                        ],
                                        64,
                                      )),
                                ]),
                              ]),
                              a("div", Gt, [
                                g(
                                  pt,
                                  {
                                    placeholder: v(s)("search"),
                                    onClick:
                                      n[3] ||
                                      (n[3] = (t) => e.$router.push("/search")),
                                  },
                                  null,
                                  8,
                                  ["placeholder"],
                                ),
                              ]),
                              g(
                                ft,
                                {
                                  modelValue: S.value,
                                  "onUpdate:modelValue":
                                    n[4] || (n[4] = (t) => (S.value = t)),
                                  labels: X.value,
                                  badges: $e.value,
                                  onManage:
                                    n[5] || (n[5] = (t) => (I.value = !0)),
                                },
                                null,
                                8,
                                ["modelValue", "labels", "badges"],
                              ),
                            ]),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  },
                ),
                g(
                  Pt,
                  {
                    open: I.value,
                    onClose: n[6] || (n[6] = (t) => (I.value = !1)),
                    onChanged: Te,
                  },
                  null,
                  8,
                  ["open"],
                ),
                g(
                  v(et),
                  { class: "conv-content", fullscreen: !0 },
                  {
                    default: $(() => [
                      g(
                        v(tt),
                        {
                          slot: "fixed",
                          onIonRefresh: n[7] || (n[7] = (t) => Le(t)),
                        },
                        { default: $(() => [g(v(nt))]), _: 1 },
                      ),
                      P.value.length
                        ? (d(),
                          f("div", Jt, [
                            (d(!0),
                            f(
                              N,
                              null,
                              le(
                                P.value,
                                (t) => (
                                  d(),
                                  B(
                                    v(st),
                                    {
                                      key: t.conversationID,
                                      class: "slide-wrap",
                                    },
                                    {
                                      default: $(() => [
                                        g(
                                          v(at),
                                          {
                                            lines: "none",
                                            detail: "false",
                                            class: "slide-item",
                                            onClick: (w) => Ae(t),
                                            onContextmenu: ge(
                                              (w) => !p.value && he(t),
                                              ["prevent"],
                                            ),
                                            onTouchstartPassive: (w) => u(t),
                                            onTouchmovePassive: b,
                                            onTouchendPassive: D,
                                            onTouchcancelPassive: b,
                                          },
                                          {
                                            default: $(() => [
                                              a(
                                                "div",
                                                {
                                                  class: L([
                                                    "conv-row",
                                                    {
                                                      pinned: t.isPinned,
                                                      selected: Z(t),
                                                    },
                                                  ]),
                                                },
                                                [
                                                  p.value
                                                    ? (d(),
                                                      f(
                                                        "button",
                                                        {
                                                          key: 0,
                                                          type: "button",
                                                          class: L([
                                                            "check",
                                                            { on: Z(t) },
                                                          ]),
                                                          onClick: ge(
                                                            (w) => ve(t),
                                                            ["stop"],
                                                          ),
                                                        },
                                                        [
                                                          Z(t)
                                                            ? (d(),
                                                              B(se, {
                                                                key: 0,
                                                                name: "doneAll",
                                                                size: 16,
                                                                color: "#fff",
                                                              }))
                                                            : T("", !0),
                                                        ],
                                                        10,
                                                        Ht,
                                                      ))
                                                    : T("", !0),
                                                  a("div", jt, [
                                                    a(
                                                      "div",
                                                      {
                                                        class: "app-avatar",
                                                        style: ot({
                                                          background: Ee(
                                                            t.userID ||
                                                              t.groupID ||
                                                              t.conversationID,
                                                          ),
                                                        }),
                                                      },
                                                      [
                                                        t.faceURL
                                                          ? (d(),
                                                            f(
                                                              "img",
                                                              {
                                                                key: 0,
                                                                src: t.faceURL,
                                                                alt: "",
                                                              },
                                                              null,
                                                              8,
                                                              Wt,
                                                            ))
                                                          : (d(),
                                                            f(
                                                              "span",
                                                              Kt,
                                                              y(Pe(v(te)(t))),
                                                              1,
                                                            )),
                                                      ],
                                                      4,
                                                    ),
                                                  ]),
                                                  a("div", Qt, [
                                                    a("div", Yt, [
                                                      a("div", Xt, [
                                                        a(
                                                          "span",
                                                          Zt,
                                                          y(v(te)(t)),
                                                          1,
                                                        ),
                                                        K(t)
                                                          ? (d(),
                                                            f("span", en, "✓"))
                                                          : T("", !0),
                                                        Number(
                                                          t.conversationType,
                                                        ) === 2
                                                          ? (d(),
                                                            f(
                                                              "span",
                                                              tn,
                                                              " 群组 ",
                                                            ))
                                                          : Number(
                                                                t.conversationType,
                                                              ) === 3 ||
                                                              t.isChannel
                                                            ? (d(),
                                                              f(
                                                                "span",
                                                                nn,
                                                                " 频道 ",
                                                              ))
                                                            : T("", !0),
                                                        v(M)(t)
                                                          ? (d(),
                                                            B(se, {
                                                              key: 3,
                                                              name: "volumeOff",
                                                              size: 16,
                                                              color:
                                                                "rgba(0,0,0,0.38)",
                                                            }))
                                                          : T("", !0),
                                                      ]),
                                                      a(
                                                        "span",
                                                        sn,
                                                        y(
                                                          v(lt)(
                                                            t.latestMsgSendTime,
                                                          ),
                                                        ),
                                                        1,
                                                      ),
                                                    ]),
                                                    a("div", an, [
                                                      a(
                                                        "span",
                                                        {
                                                          class: L([
                                                            "preview",
                                                            {
                                                              typing: !!ee(t),
                                                              pending: G(t),
                                                            },
                                                          ]),
                                                        },
                                                        [
                                                          ee(t)
                                                            ? (d(),
                                                              f(
                                                                N,
                                                                { key: 0 },
                                                                [
                                                                  O(
                                                                    y(ee(t)),
                                                                    1,
                                                                  ),
                                                                ],
                                                                64,
                                                              ))
                                                            : G(t)
                                                              ? (d(),
                                                                f(
                                                                  N,
                                                                  { key: 1 },
                                                                  [
                                                                    O(
                                                                      y(W(t)),
                                                                      1,
                                                                    ),
                                                                  ],
                                                                  64,
                                                                ))
                                                              : (d(),
                                                                f(
                                                                  N,
                                                                  { key: 2 },
                                                                  [
                                                                    v(Ce)(t)
                                                                      ? (d(),
                                                                        f(
                                                                          "span",
                                                                          on,
                                                                          y(
                                                                            v(
                                                                              Ce,
                                                                            )(
                                                                              t,
                                                                            ),
                                                                          ) +
                                                                            ": ",
                                                                          1,
                                                                        ))
                                                                      : T(
                                                                          "",
                                                                          !0,
                                                                        ),
                                                                    O(
                                                                      " " +
                                                                        y(
                                                                          v(rt)(
                                                                            t,
                                                                          ),
                                                                        ),
                                                                      1,
                                                                    ),
                                                                  ],
                                                                  64,
                                                                )),
                                                        ],
                                                        2,
                                                      ),
                                                      t.unreadCount > 0
                                                        ? (d(),
                                                          f(
                                                            "span",
                                                            {
                                                              key: 0,
                                                              class: L([
                                                                "unread",
                                                                {
                                                                  muted:
                                                                    v(M)(t),
                                                                },
                                                              ]),
                                                            },
                                                            y(
                                                              t.unreadCount >
                                                                999
                                                                ? `${(t.unreadCount / 1e3).toFixed(1)}K`
                                                                : t.unreadCount,
                                                            ),
                                                            3,
                                                          ))
                                                        : t.isPinned
                                                          ? (d(),
                                                            B(se, {
                                                              key: 1,
                                                              name: "pin",
                                                              size: 16,
                                                              color: "#AAAAAA",
                                                            }))
                                                          : T("", !0),
                                                    ]),
                                                  ]),
                                                ],
                                                2,
                                              ),
                                            ]),
                                            _: 2,
                                          },
                                          1032,
                                          [
                                            "onClick",
                                            "onContextmenu",
                                            "onTouchstartPassive",
                                          ],
                                        ),
                                        g(
                                          v(it),
                                          { side: "end" },
                                          {
                                            default: $(() => [
                                              g(
                                                v(j),
                                                {
                                                  color: "primary",
                                                  onClick: (w) => Fe(t),
                                                },
                                                {
                                                  default: $(() => [
                                                    O(
                                                      y(
                                                        t.unreadCount > 0
                                                          ? "已读"
                                                          : "未读",
                                                      ),
                                                      1,
                                                    ),
                                                  ]),
                                                  _: 2,
                                                },
                                                1032,
                                                ["onClick"],
                                              ),
                                              g(
                                                v(j),
                                                {
                                                  color: "warning",
                                                  onClick: (w) => xe(t),
                                                },
                                                {
                                                  default: $(() => [
                                                    O(
                                                      y(
                                                        v(M)(t)
                                                          ? "取消静音"
                                                          : "静音",
                                                      ),
                                                      1,
                                                    ),
                                                  ]),
                                                  _: 2,
                                                },
                                                1032,
                                                ["onClick"],
                                              ),
                                              g(
                                                v(j),
                                                { onClick: (w) => Ue(t) },
                                                {
                                                  default: $(() => [
                                                    O(
                                                      y(
                                                        t.isPinned
                                                          ? "取消置顶"
                                                          : "置顶",
                                                      ),
                                                      1,
                                                    ),
                                                  ]),
                                                  _: 2,
                                                },
                                                1032,
                                                ["onClick"],
                                              ),
                                              g(
                                                v(j),
                                                {
                                                  color: "danger",
                                                  onClick: (w) => Oe(t),
                                                },
                                                {
                                                  default: $(() => [
                                                    O(y(v(s)("delete")), 1),
                                                  ]),
                                                  _: 1,
                                                },
                                                8,
                                                ["onClick"],
                                              ),
                                            ]),
                                            _: 2,
                                          },
                                          1024,
                                        ),
                                      ]),
                                      _: 2,
                                    },
                                    1024,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ]))
                        : (d(),
                          f("div", ln, [
                            a("div", rn, y(v(s)("noConversations")), 1),
                            a(
                              "button",
                              {
                                type: "button",
                                class: "empty-cta",
                                onClick: n[8] || (n[8] = (t) => (x.value = !0)),
                              },
                              " 开始新聊天 ",
                            ),
                          ])),
                      p.value
                        ? (d(),
                          f("div", cn, [
                            a(
                              "button",
                              {
                                type: "button",
                                disabled: !J.value,
                                onClick: Be,
                              },
                              " 标记已读 ",
                              8,
                              un,
                            ),
                            a(
                              "button",
                              {
                                type: "button",
                                class: "danger",
                                disabled: !J.value,
                                onClick: Ne,
                              },
                              " 删除 ",
                              8,
                              dn,
                            ),
                          ]))
                        : T("", !0),
                      a(
                        "div",
                        { class: L(["nav-spacer", { editing: p.value }]) },
                        null,
                        2,
                      ),
                    ]),
                    _: 1,
                  },
                ),
                g(
                  vt,
                  {
                    modelValue: x.value,
                    "onUpdate:modelValue":
                      n[9] || (n[9] = (t) => (x.value = t)),
                    items: Y.value,
                    onSelect: c,
                  },
                  null,
                  8,
                  ["modelValue", "items"],
                ),
              ]),
              _: 1,
            },
          )
        )
      );
    },
  },
  In = _e(vn, [["__scopeId", "data-v-62d1b0ff"]]);
export { In as default };
