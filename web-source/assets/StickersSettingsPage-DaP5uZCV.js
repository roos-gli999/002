import {
  r as c,
  q as K,
  bt as Q,
  bs as W,
  E as X,
  $ as d,
  a,
  b as i,
  s as r,
  ae as Y,
  af as O,
  ag as Z,
  ah as tt,
  ai as et,
  A as J,
  d as n,
  n as A,
  a2 as st,
  c as l,
  F as _,
  B as h,
  t as u,
  f as nt,
  a5 as it,
  bE as b,
  a1 as lt,
  l as p,
  aH as ot,
  dB as at,
  at as rt,
} from "./index-0evPGM2y.js";
import { J as ct } from "./JyxActionSheet-B6d4E-8s.js";
import { _ as ut } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import "./AppIcon-dDZGc5Lv.js";
const dt = { class: "tabs" },
  vt = { class: "emoji-row" },
  mt = ["onClick"],
  _t = { class: "section-title" },
  gt = { key: 0, class: "empty" },
  pt = { key: 1, class: "mine-menu single block" },
  kt = ["onClick"],
  wt = { class: "pack-preview" },
  ft = ["src"],
  yt = { key: 1 },
  ht = { class: "pack-meta" },
  bt = { class: "pack-name" },
  It = { key: 0, class: "badge" },
  St = { class: "sub-text" },
  Ct = ["onClick"],
  Bt = { class: "mine-menu single block" },
  jt = { class: "row switch-row" },
  Ft = { class: "row switch-row" },
  Et = { class: "row switch-row" },
  $t = { key: 0, class: "empty" },
  Pt = { key: 1, class: "mine-menu single block" },
  xt = { class: "pack-preview" },
  Nt = ["src"],
  Ot = { key: 1 },
  Jt = { class: "pack-meta" },
  At = { class: "pack-name" },
  Tt = { class: "sub-text" },
  Vt = ["onClick"],
  Mt = { class: "mine-menu single block mt" },
  Rt = {
    __name: "StickersSettingsPage",
    setup(Lt) {
      const T = [
          "👋",
          "😂",
          "❤️",
          "😎",
          "🤔",
          "👍",
          "🔥",
          "🎉",
          "😍",
          "✨",
          "👏",
          "🙏",
        ],
        I = [
          {
            id: "animated_faces",
            name: "动态笑脸",
            previewEmoji: "😀",
            stickerFiles: [],
            isBuiltIn: !0,
          },
          {
            id: "animated_animals",
            name: "动态动物",
            previewEmoji: "🐱",
            stickerFiles: [],
            isBuiltIn: !0,
          },
          {
            id: "animated_nature",
            name: "动态自然",
            previewEmoji: "🌿",
            stickerFiles: [],
            isBuiltIn: !0,
          },
          {
            id: "animated_gestures",
            name: "动态手势",
            previewEmoji: "👍",
            stickerFiles: [],
            isBuiltIn: !0,
          },
          {
            id: "animated_symbols",
            name: "动态爱心",
            previewEmoji: "❤️",
            stickerFiles: [],
            isBuiltIn: !0,
          },
        ],
        k = (e, t = !0) => {
          try {
            const s = localStorage.getItem(e);
            return s == null ? t : s === "1" || s === "true";
          } catch {
            return t;
          }
        },
        V = (e, t) => {
          try {
            localStorage.setItem(e, t ? "1" : "0");
          } catch {}
        },
        v = c(0),
        S = c([]),
        o = c([]),
        m = c([]),
        C = c(k("show_animation_on_send", !0)),
        B = c(k("auto_play_stickers", !0)),
        j = c(k("emoji_suggestions", !0)),
        w = c(!1),
        F = c(null),
        E = p(() => {
          const e = new Map();
          return ([...I, ...S.value].forEach((t) => e.set(t.id, t)), e);
        }),
        f = p(() => o.value.map((e) => E.value.get(e)).filter(Boolean)),
        $ = p(() => {
          const e = new Set(o.value);
          return [...E.value.values()].filter((t) => !e.has(t.id));
        }),
        M = p(() => [
          { id: "preview", icon: "image", title: "预览" },
          {
            id: "uninstall",
            icon: "delete",
            iconColor: "#FF3B30",
            title: "卸载",
          },
        ]),
        P = async (e, t = "dark") => {
          await (
            await rt.create({ message: e, duration: 1400, color: t })
          ).present();
        },
        R = () => {
          try {
            const e =
              localStorage.getItem("recent_emojis") ||
              localStorage.getItem("hjx_recent_emojis");
            if (e) {
              const t = JSON.parse(e);
              if (Array.isArray(t) && t.length) return t.slice(0, 20);
            }
          } catch {}
          return [...T];
        },
        L = (e) => {
          m.value = e.slice(0, 20);
          try {
            (localStorage.setItem("recent_emojis", JSON.stringify(m.value)),
              localStorage.setItem(
                "hjx_recent_emojis",
                JSON.stringify(m.value),
              ));
          } catch {}
        },
        U = (e) => {
          L([e, ...m.value.filter((t) => t !== e)]);
        },
        x = async (e) => {
          o.value = [...e];
          try {
            localStorage.setItem(
              "installed_sticker_packs",
              JSON.stringify(o.value),
            );
          } catch {}
          try {
            await at({ installedPackIds: o.value });
          } catch {}
        },
        y = (e, t) => {
          const s = t.detail.checked;
          (V(e, s),
            e === "show_animation_on_send" && (C.value = s),
            e === "auto_play_stickers" && (B.value = s),
            e === "emoji_suggestions" && (j.value = s));
        },
        D = async (e) => {
          e != null &&
            e.id &&
            (o.value.includes(e.id) ||
              (await x([...o.value, e.id]), await P("已安装", "success")));
        },
        H = async (e) => {
          e != null &&
            e.id &&
            (await x(o.value.filter((t) => t !== e.id)),
            await P("已卸载", "success"));
        },
        N = async (e) => {
          var s;
          await (
            await ot.create({
              header: `${e.name}（${((s = e.stickerFiles) == null ? void 0 : s.length) || 0} 个贴纸）`,
              buttons: [
                { text: "关闭", role: "cancel" },
                ...(e.stickerFiles || [])
                  .slice(0, 6)
                  .map((g, G) => ({
                    text: `贴纸 ${G + 1}`,
                    handler: () => {},
                  })),
              ],
            })
          ).present();
        },
        q = (e) => {
          ((F.value = e), (w.value = !0));
        },
        z = (e) => {
          const t = F.value;
          t && (e.id === "preview" && N(t), e.id === "uninstall" && H(t));
        };
      return (
        K(async () => {
          var e;
          m.value = R();
          try {
            const t = localStorage.getItem("installed_sticker_packs");
            if (t) {
              const s = JSON.parse(t);
              Array.isArray(s) && s.length && (o.value = s.map(String));
            }
          } catch {}
          try {
            const t = await Q();
            t.length && (S.value = t);
          } catch {}
          try {
            const t = await W();
            (e = t.installedPackIds) != null &&
              e.length &&
              ((o.value = t.installedPackIds.map(String)),
              localStorage.setItem(
                "installed_sticker_packs",
                JSON.stringify(o.value),
              ));
          } catch {}
          o.value.length ||
            ((o.value = I.map((t) => t.id)),
            localStorage.setItem(
              "installed_sticker_packs",
              JSON.stringify(o.value),
            ));
        }),
        (e, t) => (
          i(),
          X(a(lt), null, {
            default: d(() => [
              r(
                a(Y),
                { class: "ion-no-border" },
                {
                  default: d(() => [
                    r(a(O), null, {
                      default: d(() => [
                        r(
                          a(Z),
                          { slot: "start" },
                          {
                            default: d(() => [
                              r(a(tt), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        r(a(et), null, {
                          default: d(() => [
                            ...(t[9] || (t[9] = [J("贴纸和表情", -1)])),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    r(a(O), null, {
                      default: d(() => [
                        n("div", dt, [
                          n(
                            "button",
                            {
                              type: "button",
                              class: A(["tab", { on: v.value === 0 }]),
                              onClick: t[0] || (t[0] = (s) => (v.value = 0)),
                            },
                            " 已安装 ",
                            2,
                          ),
                          n(
                            "button",
                            {
                              type: "button",
                              class: A(["tab", { on: v.value === 1 }]),
                              onClick: t[1] || (t[1] = (s) => (v.value = 1)),
                            },
                            " 发现更多 ",
                            2,
                          ),
                        ]),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              r(
                a(st),
                { class: "page-bg" },
                {
                  default: d(() => [
                    v.value === 0
                      ? (i(),
                        l(
                          _,
                          { key: 0 },
                          [
                            t[14] ||
                              (t[14] = n(
                                "div",
                                { class: "section-title" },
                                "最近使用",
                                -1,
                              )),
                            n("div", vt, [
                              (i(!0),
                              l(
                                _,
                                null,
                                h(
                                  m.value,
                                  (s) => (
                                    i(),
                                    l(
                                      "button",
                                      {
                                        key: s,
                                        type: "button",
                                        class: "emoji",
                                        onClick: (g) => U(s),
                                      },
                                      u(s),
                                      9,
                                      mt,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ]),
                            n(
                              "div",
                              _t,
                              "已安装 (" + u(f.value.length) + ")",
                              1,
                            ),
                            f.value.length
                              ? (i(),
                                l("div", pt, [
                                  (i(!0),
                                  l(
                                    _,
                                    null,
                                    h(
                                      f.value,
                                      (s) => (
                                        i(),
                                        l(
                                          "div",
                                          {
                                            key: s.id,
                                            class: "pack-row",
                                            onClick: (g) => N(s),
                                          },
                                          [
                                            n("div", wt, [
                                              s.previewFile
                                                ? (i(),
                                                  l(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: s.previewFile,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    ft,
                                                  ))
                                                : (i(),
                                                  l(
                                                    "span",
                                                    yt,
                                                    u(s.previewEmoji || "😀"),
                                                    1,
                                                  )),
                                            ]),
                                            n("div", ht, [
                                              n("div", bt, [
                                                J(u(s.name) + " ", 1),
                                                s.isBuiltIn
                                                  ? (i(), l("span", It, "内置"))
                                                  : nt("", !0),
                                              ]),
                                              n(
                                                "div",
                                                St,
                                                u(s.stickerFiles.length || 0) +
                                                  " 个贴纸",
                                                1,
                                              ),
                                            ]),
                                            n(
                                              "button",
                                              {
                                                type: "button",
                                                class: "more",
                                                onClick: it(
                                                  (g) => q(s),
                                                  ["stop"],
                                                ),
                                              },
                                              " ⋯ ",
                                              8,
                                              Ct,
                                            ),
                                          ],
                                          8,
                                          kt,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ]))
                              : (i(),
                                l("div", gt, [
                                  t[10] ||
                                    (t[10] = n(
                                      "p",
                                      null,
                                      "还没有安装贴纸包",
                                      -1,
                                    )),
                                  n(
                                    "button",
                                    {
                                      type: "button",
                                      class: "link",
                                      onClick:
                                        t[2] || (t[2] = (s) => (v.value = 1)),
                                    },
                                    "去发现更多",
                                  ),
                                ])),
                            t[15] ||
                              (t[15] = n(
                                "div",
                                { class: "section-title" },
                                "设置",
                                -1,
                              )),
                            n("div", Bt, [
                              n("div", jt, [
                                t[11] ||
                                  (t[11] = n(
                                    "span",
                                    null,
                                    "发送贴纸时显示动画",
                                    -1,
                                  )),
                                r(
                                  a(b),
                                  {
                                    checked: C.value,
                                    onIonChange:
                                      t[3] ||
                                      (t[3] = (s) =>
                                        y("show_animation_on_send", s)),
                                  },
                                  null,
                                  8,
                                  ["checked"],
                                ),
                              ]),
                              n("div", Ft, [
                                t[12] ||
                                  (t[12] = n(
                                    "span",
                                    null,
                                    "自动播放动态贴纸",
                                    -1,
                                  )),
                                r(
                                  a(b),
                                  {
                                    checked: B.value,
                                    onIonChange:
                                      t[4] ||
                                      (t[4] = (s) =>
                                        y("auto_play_stickers", s)),
                                  },
                                  null,
                                  8,
                                  ["checked"],
                                ),
                              ]),
                              n("div", Et, [
                                t[13] ||
                                  (t[13] = n("span", null, "表情包建议", -1)),
                                r(
                                  a(b),
                                  {
                                    checked: j.value,
                                    onIonChange:
                                      t[5] ||
                                      (t[5] = (s) => y("emoji_suggestions", s)),
                                  },
                                  null,
                                  8,
                                  ["checked"],
                                ),
                              ]),
                            ]),
                          ],
                          64,
                        ))
                      : (i(),
                        l(
                          _,
                          { key: 1 },
                          [
                            t[19] ||
                              (t[19] = n(
                                "div",
                                { class: "section-title" },
                                "可安装",
                                -1,
                              )),
                            $.value.length
                              ? (i(),
                                l("div", Pt, [
                                  (i(!0),
                                  l(
                                    _,
                                    null,
                                    h(
                                      $.value,
                                      (s) => (
                                        i(),
                                        l(
                                          "div",
                                          { key: s.id, class: "pack-row" },
                                          [
                                            n("div", xt, [
                                              s.previewFile
                                                ? (i(),
                                                  l(
                                                    "img",
                                                    {
                                                      key: 0,
                                                      src: s.previewFile,
                                                      alt: "",
                                                    },
                                                    null,
                                                    8,
                                                    Nt,
                                                  ))
                                                : (i(),
                                                  l(
                                                    "span",
                                                    Ot,
                                                    u(s.previewEmoji || "😀"),
                                                    1,
                                                  )),
                                            ]),
                                            n("div", Jt, [
                                              n("div", At, u(s.name), 1),
                                              n(
                                                "div",
                                                Tt,
                                                u(s.stickerFiles.length || 0) +
                                                  " 个贴纸",
                                                1,
                                              ),
                                            ]),
                                            n(
                                              "button",
                                              {
                                                type: "button",
                                                class: "install",
                                                onClick: (g) => D(s),
                                              },
                                              " 安装 ",
                                              8,
                                              Vt,
                                            ),
                                          ],
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ]))
                              : (i(),
                                l("div", $t, [
                                  ...(t[16] ||
                                    (t[16] = [
                                      n("p", null, "已安装全部贴纸包", -1),
                                    ])),
                                ])),
                            n("div", Mt, [
                              n(
                                "div",
                                {
                                  class: "row between",
                                  onClick:
                                    t[6] ||
                                    (t[6] = (s) =>
                                      e.$router.push("/mine/emoji-store")),
                                },
                                [
                                  ...(t[17] ||
                                    (t[17] = [
                                      n(
                                        "div",
                                        { class: "col" },
                                        [
                                          n("div", null, "新建贴纸包"),
                                          n(
                                            "div",
                                            { class: "hint sub-text" },
                                            "使用照片创建专属贴纸",
                                          ),
                                        ],
                                        -1,
                                      ),
                                      n(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      ),
                                    ])),
                                ],
                              ),
                              n(
                                "div",
                                {
                                  class: "row between",
                                  onClick:
                                    t[7] ||
                                    (t[7] = (s) =>
                                      e.$router.push("/mine/emoji-store")),
                                },
                                [
                                  ...(t[18] ||
                                    (t[18] = [
                                      n(
                                        "div",
                                        { class: "col" },
                                        [
                                          n("div", null, "表情商店"),
                                          n(
                                            "div",
                                            { class: "hint sub-text" },
                                            "浏览更多贴纸包",
                                          ),
                                        ],
                                        -1,
                                      ),
                                      n(
                                        "span",
                                        { class: "app-arrow" },
                                        null,
                                        -1,
                                      ),
                                    ])),
                                ],
                              ),
                            ]),
                          ],
                          64,
                        )),
                  ]),
                  _: 1,
                },
              ),
              r(
                ct,
                {
                  modelValue: w.value,
                  "onUpdate:modelValue": t[8] || (t[8] = (s) => (w.value = s)),
                  items: M.value,
                  onSelect: z,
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
  zt = ut(Rt, [["__scopeId", "data-v-c0c85b33"]]);
export { zt as default };
