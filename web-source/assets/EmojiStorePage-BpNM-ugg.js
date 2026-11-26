import {
  q as V,
  bt as M,
  bs as T,
  E as D,
  $ as u,
  a as c,
  r as d,
  b as s,
  s as v,
  ae as L,
  af as j,
  ag as q,
  ah as J,
  ai as O,
  A as z,
  d as n,
  c as a,
  F as _,
  B as p,
  n as A,
  t as h,
  a2 as H,
  e as U,
  a3 as G,
  f as B,
  a1 as K,
  l as C,
  aa as Q,
  dB as R,
  at as W,
} from "./index-0evPGM2y.js";
import { _ as X } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Y = { class: "tabs" },
  Z = ["onClick"],
  tt = { class: "search-wrap" },
  et = { key: 0, class: "empty sub-text" },
  st = { key: 1, class: "empty sub-text" },
  at = { key: 2, class: "list" },
  lt = { class: "preview" },
  ot = ["src"],
  nt = { key: 1 },
  it = { class: "meta" },
  ct = { class: "name" },
  rt = { class: "sub-text" },
  ut = { key: 0, type: "button", class: "btn ghost", disabled: "" },
  dt = ["onClick"],
  vt = { key: 0, class: "empty sub-text" },
  _t = { key: 1, class: "list" },
  ht = { class: "preview" },
  mt = ["src"],
  yt = { key: 1 },
  ft = { class: "meta" },
  pt = { class: "name" },
  gt = ["onClick"],
  kt = { key: 2, class: "section" },
  wt = { key: 3, class: "custom-grid" },
  bt = ["src"],
  Ct = { key: 2, class: "make" },
  It = {
    __name: "EmojiStorePage",
    setup(St) {
      const m = d(0),
        g = d(""),
        k = d(!1),
        y = d([]),
        i = d([]),
        r = d([]),
        I = d(null),
        S = C(() => new Set(i.value)),
        x = C(() => {
          const t = g.value.trim().toLowerCase();
          return t
            ? y.value.filter((l) =>
                `${l.name} ${l.id}`.toLowerCase().includes(t),
              )
            : y.value;
        }),
        E = C(() => y.value.filter((t) => S.value.has(t.id))),
        f = async (t, l = "dark") => {
          await (
            await W.create({ message: t, duration: 1400, color: l })
          ).present();
        },
        w = async () => {
          try {
            localStorage.setItem(
              "installed_sticker_packs",
              JSON.stringify(i.value),
            );
          } catch {}
          try {
            await R({
              installedPackIds: i.value,
              customEmojis: r.value.map((t) => ({
                id: t.id,
                remote_url: t.url,
                path: t.path || "",
              })),
            });
          } catch {}
        },
        F = async (t) => {
          !(t != null && t.id) ||
            i.value.includes(t.id) ||
            ((i.value = [...i.value, t.id]),
            await w(),
            await f("已添加", "success"));
        },
        P = async (t) => {
          ((i.value = i.value.filter((l) => l !== t.id)),
            await w(),
            await f("已移除", "success"));
        },
        $ = () => {
          var t;
          return (t = I.value) == null ? void 0 : t.click();
        },
        N = async (t) => {
          var e;
          const l = (e = t.target.files) == null ? void 0 : e[0];
          if (((t.target.value = ""), !!l))
            try {
              const o = await Q(l, "emoji"),
                b =
                  (o == null ? void 0 : o.url) || (o == null ? void 0 : o.path);
              if (!b) throw new Error("upload failed");
              ((r.value = [
                {
                  id: `${Date.now()}`,
                  url: b,
                  path: (o == null ? void 0 : o.path) || "",
                },
                ...r.value,
              ]),
                await w(),
                (m.value = 1),
                await f("已添加自定义表情", "success"));
            } catch (o) {
              await f((o == null ? void 0 : o.errMsg) || "添加失败", "danger");
            }
        };
      return (
        V(async () => {
          k.value = !0;
          try {
            y.value = await M().catch(() => []);
            const t = await T().catch(() => null);
            if (t)
              ((i.value = (t.installedPackIds || []).map(String)),
                (r.value = t.customEmojis || []));
            else
              try {
                const l = localStorage.getItem("installed_sticker_packs");
                l && (i.value = JSON.parse(l).map(String));
              } catch {}
          } finally {
            k.value = !1;
          }
        }),
        (t, l) => (
          s(),
          D(c(K), null, {
            default: u(() => [
              v(
                c(L),
                { class: "ion-no-border" },
                {
                  default: u(() => [
                    v(c(j), null, {
                      default: u(() => [
                        v(
                          c(q),
                          { slot: "start" },
                          {
                            default: u(() => [
                              v(c(J), {
                                "default-href": "/mine/stickers",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        v(c(O), null, {
                          default: u(() => [
                            ...(l[1] || (l[1] = [z("表情商店", -1)])),
                          ]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                    v(c(j), null, {
                      default: u(() => [
                        n("div", Y, [
                          (s(),
                          a(
                            _,
                            null,
                            p(["商店", "我的表情", "制作表情"], (e, o) =>
                              n(
                                "button",
                                {
                                  key: e,
                                  type: "button",
                                  class: A(["tab", { on: m.value === o }]),
                                  onClick: (b) => (m.value = o),
                                },
                                h(e),
                                11,
                                Z,
                              ),
                            ),
                            64,
                          )),
                        ]),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              v(
                c(H),
                { class: "page-bg" },
                {
                  default: u(() => [
                    m.value === 0
                      ? (s(),
                        a(
                          _,
                          { key: 0 },
                          [
                            n("div", tt, [
                              U(
                                n(
                                  "input",
                                  {
                                    "onUpdate:modelValue":
                                      l[0] || (l[0] = (e) => (g.value = e)),
                                    class: "search",
                                    type: "search",
                                    placeholder: "搜索表情包",
                                  },
                                  null,
                                  512,
                                ),
                                [[G, g.value]],
                              ),
                            ]),
                            k.value
                              ? (s(), a("div", et, "加载中…"))
                              : x.value.length
                                ? (s(),
                                  a("div", at, [
                                    (s(!0),
                                    a(
                                      _,
                                      null,
                                      p(
                                        x.value,
                                        (e) => (
                                          s(),
                                          a(
                                            "div",
                                            { key: e.id, class: "pack" },
                                            [
                                              n("div", lt, [
                                                e.previewFile
                                                  ? (s(),
                                                    a(
                                                      "img",
                                                      {
                                                        key: 0,
                                                        src: e.previewFile,
                                                        alt: "",
                                                      },
                                                      null,
                                                      8,
                                                      ot,
                                                    ))
                                                  : (s(),
                                                    a(
                                                      "span",
                                                      nt,
                                                      h(e.previewEmoji || "😀"),
                                                      1,
                                                    )),
                                              ]),
                                              n("div", it, [
                                                n("div", ct, h(e.name), 1),
                                                n(
                                                  "div",
                                                  rt,
                                                  h(
                                                    e.stickerFiles.length || 0,
                                                  ) + " 个贴纸 ",
                                                  1,
                                                ),
                                              ]),
                                              S.value.has(e.id)
                                                ? (s(),
                                                  a("button", ut, " 已添加 "))
                                                : (s(),
                                                  a(
                                                    "button",
                                                    {
                                                      key: 1,
                                                      type: "button",
                                                      class: "btn",
                                                      onClick: (o) => F(e),
                                                    },
                                                    " 添加 ",
                                                    8,
                                                    dt,
                                                  )),
                                            ],
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]))
                                : (s(), a("div", st, " 暂无表情包 ")),
                          ],
                          64,
                        ))
                      : m.value === 1
                        ? (s(),
                          a(
                            _,
                            { key: 1 },
                            [
                              E.value.length
                                ? (s(),
                                  a("div", _t, [
                                    (s(!0),
                                    a(
                                      _,
                                      null,
                                      p(
                                        E.value,
                                        (e) => (
                                          s(),
                                          a(
                                            "div",
                                            { key: e.id, class: "pack" },
                                            [
                                              n("div", ht, [
                                                e.previewFile
                                                  ? (s(),
                                                    a(
                                                      "img",
                                                      {
                                                        key: 0,
                                                        src: e.previewFile,
                                                        alt: "",
                                                      },
                                                      null,
                                                      8,
                                                      mt,
                                                    ))
                                                  : (s(),
                                                    a(
                                                      "span",
                                                      yt,
                                                      h(e.previewEmoji || "😀"),
                                                      1,
                                                    )),
                                              ]),
                                              n("div", ft, [
                                                n("div", pt, h(e.name), 1),
                                              ]),
                                              n(
                                                "button",
                                                {
                                                  type: "button",
                                                  class: "btn ghost",
                                                  onClick: (o) => P(e),
                                                },
                                                " 移除 ",
                                                8,
                                                gt,
                                              ),
                                            ],
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]))
                                : (s(), a("div", vt, "还没有表情包")),
                              r.value.length
                                ? (s(), a("div", kt, "自定义表情"))
                                : B("", !0),
                              r.value.length
                                ? (s(),
                                  a("div", wt, [
                                    (s(!0),
                                    a(
                                      _,
                                      null,
                                      p(
                                        r.value,
                                        (e) => (
                                          s(),
                                          a(
                                            "img",
                                            { key: e.id, src: e.url, alt: "" },
                                            null,
                                            8,
                                            bt,
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]))
                                : B("", !0),
                            ],
                            64,
                          ))
                        : (s(),
                          a("div", Ct, [
                            l[2] ||
                              (l[2] = n(
                                "p",
                                { class: "sub-text" },
                                "从相册选择图片制作专属表情",
                                -1,
                              )),
                            n(
                              "button",
                              { type: "button", class: "btn wide", onClick: $ },
                              " 选择照片 ",
                            ),
                            n(
                              "input",
                              {
                                ref_key: "fileInput",
                                ref: I,
                                class: "hidden",
                                type: "file",
                                accept: "image/*",
                                onChange: N,
                              },
                              null,
                              544,
                            ),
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
  jt = X(It, [["__scopeId", "data-v-78c77325"]]);
export { jt as default };
