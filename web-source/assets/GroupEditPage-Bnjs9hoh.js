import {
  ak as Z,
  aj as J,
  q as K,
  bb as O,
  b4 as Q,
  E as W,
  $ as r,
  a as n,
  D as X,
  r as o,
  z as Y,
  b as k,
  s as l,
  ae as ee,
  af as ae,
  ag as A,
  ah as te,
  ai as se,
  A as E,
  t as v,
  bS as ne,
  a2 as le,
  c as y,
  F as oe,
  d as t,
  e as B,
  a3 as S,
  n as ue,
  f as ie,
  bE as R,
  a1 as re,
  l as h,
  cF as de,
  m as ce,
  at as ve,
} from "./index-0evPGM2y.js";
import { _ as pe } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const me = { key: 0, class: "empty sub-text" },
  fe = { class: "form-card" },
  ge = { class: "field" },
  he = { class: "field-label" },
  _e = ["placeholder"],
  be = { class: "field" },
  we = ["placeholder"],
  Ie = { class: "field" },
  ke = { class: "username-row" },
  Ce = { class: "mine-menu single block" },
  xe = { class: "row switch-row" },
  ye = { class: "row switch-row" },
  Be = { class: "col" },
  Se = { class: "mine-menu single block" },
  Ue = {
    __name: "GroupEditPage",
    setup(Te) {
      const { t: f } = ce(),
        p = X(),
        U = Y(),
        T = Z(),
        V = J(),
        u = String(p.params.groupID || p.params.channelID || p.query.id || ""),
        i = h(
          () =>
            p.name === "ChannelEdit" ||
            String(p.query.type || "") === "channel" ||
            !!p.params.channelID,
        ),
        P = h(() => (i.value ? "编辑频道" : "编辑群组")),
        $ = h(() =>
          i.value
            ? `/channel/${encodeURIComponent(u)}`
            : `/group/${encodeURIComponent(u)}`,
        ),
        C = o(!0),
        _ = o(!1),
        d = o(""),
        b = o(""),
        m = o(""),
        w = o(!1),
        I = o(!1),
        c = o(""),
        g = o(!1);
      let x = 0;
      const z = h(() => d.value.trim().length > 0 && !c.value && !g.value),
        D = h(() =>
          g.value
            ? "检查用户名…"
            : c.value
              ? c.value
              : m.value.trim()
                ? "用户名可用"
                : "",
        ),
        N = async (a, e = "dark") => {
          await (
            await ve.create({ message: a, duration: 1500, color: e })
          ).present();
        },
        j = (a) =>
          a
            ? a.length < 5
              ? "用户名至少需要 5 个字符"
              : /^[a-zA-Z]/.test(a)
                ? /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(a)
                  ? ""
                  : "仅支持字母、数字、下划线"
                : "用户名必须以字母开头"
            : "",
        q = () => {
          const a = m.value.trim();
          ((c.value = j(a)),
            (g.value = !1),
            x && window.clearTimeout(x),
            !(!a || c.value) &&
              ((g.value = !0),
              (x = window.setTimeout(() => {
                g.value = !1;
              }, 300))));
        },
        F = (a) => {
          var e;
          w.value = !!(
            (e = a == null ? void 0 : a.detail) != null && e.checked
          );
        },
        M = (a) => {
          var e;
          I.value = !!(
            (e = a == null ? void 0 : a.detail) != null && e.checked
          );
        },
        G = () => {
          const a = i.value
            ? `/channel/${encodeURIComponent(u)}/manage`
            : `/group/${encodeURIComponent(u)}/manage`;
          U.push(a);
        };
      K(async () => {
        C.value = !0;
        try {
          const a = T.groupList.find((L) => L.groupID === u);
          a != null && a.groupName && (d.value = a.groupName);
          const e = await O(u),
            s = Q(e || {});
          ((d.value = s.name || d.value),
            (b.value = s.description || ""),
            (m.value = s.username || ""),
            (w.value = !!s.isPublic),
            (I.value = !!s.joinApproval));
        } catch {
        } finally {
          C.value = !1;
        }
      });
      const H = async () => {
        const a = d.value.trim();
        if (!(!a || c.value)) {
          _.value = !0;
          try {
            const e = m.value.trim();
            (await de(u, {
              name: a,
              description: b.value.trim(),
              ...(e ? { username: e } : { username: "" }),
              is_public: w.value,
              join_approval: I.value,
            }),
              V.patchConversation(u, { showName: a }),
              await T.getGroupListByReq().catch(() => {}),
              await N(f("saved") || "已保存", "success"),
              await U.back());
          } catch (e) {
            await N(
              (e == null ? void 0 : e.errMsg) ||
                (e == null ? void 0 : e.message) ||
                f("saveFailed"),
              "danger",
            );
          } finally {
            _.value = !1;
          }
        }
      };
      return (a, e) => (
        k(),
        W(n(re), null, {
          default: r(() => [
            l(
              n(ee),
              { class: "ion-no-border" },
              {
                default: r(() => [
                  l(n(ae), null, {
                    default: r(() => [
                      l(
                        n(A),
                        { slot: "start" },
                        {
                          default: r(() => [
                            l(
                              n(te),
                              { "default-href": $.value, text: "" },
                              null,
                              8,
                              ["default-href"],
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                      l(n(se), null, {
                        default: r(() => [E(v(P.value), 1)]),
                        _: 1,
                      }),
                      l(
                        n(A),
                        { slot: "end" },
                        {
                          default: r(() => [
                            l(
                              n(ne),
                              { disabled: _.value || !z.value, onClick: H },
                              {
                                default: r(() => [
                                  E(
                                    v(_.value ? n(f)("saving") : n(f)("done")),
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
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            l(
              n(le),
              { class: "page-bg" },
              {
                default: r(() => [
                  C.value
                    ? (k(), y("div", me, v(n(f)("loading")), 1))
                    : (k(),
                      y(
                        oe,
                        { key: 1 },
                        [
                          t("div", fe, [
                            t("div", ge, [
                              t(
                                "div",
                                he,
                                v(i.value ? "频道名称" : "群组名称"),
                                1,
                              ),
                              B(
                                t(
                                  "input",
                                  {
                                    "onUpdate:modelValue":
                                      e[0] || (e[0] = (s) => (d.value = s)),
                                    class: "field-input",
                                    type: "text",
                                    placeholder: i.value
                                      ? "输入频道名称"
                                      : "输入群组名称",
                                    maxlength: "64",
                                  },
                                  null,
                                  8,
                                  _e,
                                ),
                                [[S, d.value]],
                              ),
                            ]),
                            t("div", be, [
                              e[5] ||
                                (e[5] = t(
                                  "div",
                                  { class: "field-label" },
                                  "简介",
                                  -1,
                                )),
                              B(
                                t(
                                  "textarea",
                                  {
                                    "onUpdate:modelValue":
                                      e[1] || (e[1] = (s) => (b.value = s)),
                                    class: "field-textarea",
                                    rows: "3",
                                    placeholder: i.value
                                      ? "频道简介（可选）"
                                      : "群组简介（可选）",
                                    maxlength: "500",
                                  },
                                  null,
                                  8,
                                  we,
                                ),
                                [[S, b.value]],
                              ),
                            ]),
                            t("div", Ie, [
                              e[7] ||
                                (e[7] = t(
                                  "div",
                                  { class: "field-label" },
                                  "公开用户名",
                                  -1,
                                )),
                              t("div", ke, [
                                e[6] ||
                                  (e[6] = t("span", { class: "at" }, "@", -1)),
                                B(
                                  t(
                                    "input",
                                    {
                                      "onUpdate:modelValue":
                                        e[2] || (e[2] = (s) => (m.value = s)),
                                      class: "field-input username",
                                      type: "text",
                                      placeholder: "可选，至少 5 个字符",
                                      maxlength: "32",
                                      onInput: q,
                                    },
                                    null,
                                    544,
                                  ),
                                  [[S, m.value]],
                                ),
                              ]),
                              D.value
                                ? (k(),
                                  y(
                                    "div",
                                    {
                                      key: 0,
                                      class: ue([
                                        "field-hint",
                                        { err: !!c.value },
                                      ]),
                                    },
                                    v(D.value),
                                    3,
                                  ))
                                : ie("", !0),
                            ]),
                          ]),
                          t("div", Ce, [
                            t("div", xe, [
                              e[8] ||
                                (e[8] = t(
                                  "div",
                                  { class: "col" },
                                  [
                                    t("div", null, "公开可见"),
                                    t(
                                      "div",
                                      { class: "hint sub-text" },
                                      "开启后可通过用户名搜索发现",
                                    ),
                                  ],
                                  -1,
                                )),
                              l(
                                n(R),
                                {
                                  checked: w.value,
                                  onIonChange: e[3] || (e[3] = (s) => F(s)),
                                },
                                null,
                                8,
                                ["checked"],
                              ),
                            ]),
                            t("div", ye, [
                              t("div", Be, [
                                t(
                                  "div",
                                  null,
                                  v(i.value ? "订阅需审批" : "加入需审批"),
                                  1,
                                ),
                                e[9] ||
                                  (e[9] = t(
                                    "div",
                                    { class: "hint sub-text" },
                                    "开启后新成员需管理员同意",
                                    -1,
                                  )),
                              ]),
                              l(
                                n(R),
                                {
                                  checked: I.value,
                                  onIonChange: e[4] || (e[4] = (s) => M(s)),
                                },
                                null,
                                8,
                                ["checked"],
                              ),
                            ]),
                          ]),
                          t("div", Se, [
                            t("div", { class: "row between", onClick: G }, [
                              t(
                                "span",
                                null,
                                v(i.value ? "权限与管理" : "群权限管理"),
                                1,
                              ),
                              e[10] ||
                                (e[10] = t(
                                  "span",
                                  { class: "app-arrow" },
                                  null,
                                  -1,
                                )),
                            ]),
                          ]),
                        ],
                        64,
                      )),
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
  Ae = pe(Ue, [["__scopeId", "data-v-5e9f9888"]]);
export { Ae as default };
