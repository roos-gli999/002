import {
  r as i,
  dk as U,
  dl as Y,
  dm as J,
  dn as q,
  d8 as W,
  E as Q,
  $ as r,
  a as n,
  b as X,
  s as l,
  ae as Z,
  af as ee,
  ag as te,
  ah as se,
  ai as ae,
  A as P,
  a2 as ne,
  d as t,
  bE as v,
  x as w,
  t as S,
  e as le,
  a3 as oe,
  a1 as ie,
  l as T,
  aH as p,
  dp as de,
  dq as re,
  m as ue,
  dr as ce,
  dd as ve,
  ds as R,
  dt as m,
  at as pe,
  du as ge,
  dv as we,
  dw as me,
  dx as be,
  dy as ke,
  dz as he,
  dA as fe,
} from "./index-0evPGM2y.js";
import { J as xe } from "./JyxActionSheet-B6d4E-8s.js";
import { _ as Ce } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import "./AppIcon-dDZGc5Lv.js";
const Ie = { class: "mine-menu single block" },
  ye = { class: "row switch-row" },
  Be = { class: "row switch-row" },
  Pe = { class: "mine-menu single block" },
  Se = { class: "right" },
  Te = { class: "value" },
  Re = { class: "font-row" },
  Ee = { class: "font-labels" },
  Ae = { class: "mine-menu single block" },
  Fe = { class: "row switch-row" },
  Ge = { class: "row switch-row" },
  De = { class: "row switch-row" },
  Ve = { class: "mine-menu single block" },
  _e = { class: "value" },
  E = "hjx_msg_preview",
  A = "hjx_link_preview",
  F = "hjx_autoplay_gif",
  Le = {
    __name: "ChatSettingsPage",
    setup(Ne) {
      const { t: o } = ue(),
        b = (s, e = !0) => {
          try {
            const a = localStorage.getItem(s);
            return a == null ? e : a === "1" || a === "true";
          } catch {
            return e;
          }
        },
        k = (s, e) => {
          try {
            localStorage.setItem(s, e ? "1" : "0");
          } catch {}
        },
        h = i(b(E, !0)),
        f = i(b(A, !0)),
        x = i(b(F, !0)),
        u = i(U()),
        C = i(Y()),
        c = i(J()),
        I = i(!1),
        y = i(q()),
        G = T(() => he(y.value)),
        g = i({ images: !0, videos: !1, files: !1, ...W() }),
        D = T(() => {
          const s = fe(c.value);
          return Object.keys(s).length ? s : { background: "#F2F2F7" };
        }),
        V = [
          { id: "pattern", icon: "image", title: "图案壁纸" },
          { id: "gradient", icon: "image", title: "渐变背景" },
          { id: "solid", icon: "palette", title: "纯色背景" },
          {
            id: "clear",
            icon: "delete",
            iconColor: "#FF3B30",
            title: "恢复默认",
          },
        ],
        d = async (s) => {
          await (await pe.create({ message: s, duration: 1200 })).present();
        },
        _ = async () => {
          await (
            await p.create({
              header: "音视频媒体通道",
              buttons: [
                {
                  text: "腾讯 RTC（默认）",
                  handler: () => {
                    ((y.value = R(ge)), d("已切换为腾讯 RTC"));
                  },
                },
                {
                  text: "自建 RTC（LiveKit）",
                  handler: () => {
                    ((y.value = R(we)), d("已切换为自建 RTC，通话双方需一致"));
                  },
                },
                { text: o("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        L = (s) => {
          ((h.value = s.detail.checked), k(E, h.value));
        },
        N = (s) => {
          ((f.value = s.detail.checked), k(A, f.value));
        },
        B = (s, e) => {
          g.value = { ...g.value, ...ve({ [s]: e.detail.checked }) };
        },
        z = (s) => {
          ((x.value = s.detail.checked), k(F, x.value));
        },
        K = () => {
          u.value = ce(u.value);
        },
        $ = async () => {
          await (
            await p.create({
              header: "气泡颜色",
              buttons: [
                ...de.map((e) => ({
                  text: e.name,
                  handler: () => {
                    ((C.value = re(e)), d(o("saved")));
                  },
                })),
                { text: o("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        H = async () => {
          await (
            await p.create({
              header: "图案壁纸",
              buttons: [
                ...me.map((e, a) => ({
                  text: e.name,
                  handler: () => {
                    ((c.value = m({
                      type: "pattern",
                      patternIndex: a,
                      color: "",
                      image: "",
                    })),
                      d(o("saved")));
                  },
                })),
                { text: o("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        j = async () => {
          await (
            await p.create({
              header: "渐变背景",
              buttons: [
                ...be.map((e, a) => ({
                  text: `渐变 ${a + 1}`,
                  handler: () => {
                    ((c.value = m({
                      type: "gradient",
                      gradientIndex: a,
                      color: "",
                      image: "",
                    })),
                      d(o("saved")));
                  },
                })),
                { text: o("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        O = async () => {
          await (
            await p.create({
              header: "纯色背景",
              buttons: [
                ...ke.map((e) => ({
                  text: e,
                  handler: () => {
                    ((c.value = m({ type: "solid", color: e, image: "" })),
                      d(o("saved")));
                  },
                })),
                { text: o("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        M = (s) => {
          (s.id === "pattern" && H(),
            s.id === "gradient" && j(),
            s.id === "solid" && O(),
            s.id === "clear" &&
              ((c.value = m({
                type: "none",
                color: "",
                image: "",
                gradientIndex: 10,
                patternIndex: 0,
              })),
              d(o("saved"))));
        };
      return (s, e) => (
        X(),
        Q(n(ie), null, {
          default: r(() => [
            l(
              n(Z),
              { class: "ion-no-border" },
              {
                default: r(() => [
                  l(n(ee), null, {
                    default: r(() => [
                      l(
                        n(te),
                        { slot: "start" },
                        {
                          default: r(() => [
                            l(n(se), {
                              "default-href": "/tabs/mine",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      l(n(ae), null, {
                        default: r(() => [
                          ...(e[9] || (e[9] = [P("聊天设置", -1)])),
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
              n(ne),
              { class: "page-bg" },
              {
                default: r(() => [
                  e[24] ||
                    (e[24] = t("div", { class: "section-title" }, "消息", -1)),
                  t("div", Ie, [
                    t("div", ye, [
                      e[10] ||
                        (e[10] = t(
                          "div",
                          { class: "col" },
                          [
                            t("div", null, "消息预览"),
                            t(
                              "div",
                              { class: "hint sub-text" },
                              "在通知中显示消息内容",
                            ),
                          ],
                          -1,
                        )),
                      l(
                        n(v),
                        {
                          checked: h.value,
                          onIonChange: e[0] || (e[0] = (a) => L(a)),
                        },
                        null,
                        8,
                        ["checked"],
                      ),
                    ]),
                    t("div", Be, [
                      e[11] ||
                        (e[11] = t(
                          "div",
                          { class: "col" },
                          [
                            t("div", null, "链接预览"),
                            t(
                              "div",
                              { class: "hint sub-text" },
                              "在消息中显示网页预览",
                            ),
                          ],
                          -1,
                        )),
                      l(
                        n(v),
                        {
                          checked: f.value,
                          onIonChange: e[1] || (e[1] = (a) => N(a)),
                        },
                        null,
                        8,
                        ["checked"],
                      ),
                    ]),
                    t(
                      "div",
                      {
                        class: "row between",
                        onClick:
                          e[2] ||
                          (e[2] = (a) =>
                            s.$router.push("/mine/scheduled-messages")),
                      },
                      [
                        ...(e[12] ||
                          (e[12] = [
                            t(
                              "div",
                              { class: "col" },
                              [
                                t("div", null, "定时消息"),
                                t(
                                  "div",
                                  { class: "hint sub-text" },
                                  "退出 App 后仍可按时自动发送",
                                ),
                              ],
                              -1,
                            ),
                            t("span", { class: "app-arrow" }, null, -1),
                          ])),
                      ],
                    ),
                  ]),
                  e[25] ||
                    (e[25] = t("div", { class: "section-title" }, "外观", -1)),
                  t("div", Pe, [
                    t(
                      "div",
                      {
                        class: "row between",
                        onClick: e[3] || (e[3] = (a) => (I.value = !0)),
                      },
                      [
                        e[14] ||
                          (e[14] = t(
                            "div",
                            { class: "col" },
                            [
                              t("div", null, "聊天背景"),
                              t(
                                "div",
                                { class: "hint sub-text" },
                                "自定义聊天背景",
                              ),
                            ],
                            -1,
                          )),
                        t("div", Se, [
                          t(
                            "i",
                            { class: "bg-preview", style: w(D.value) },
                            null,
                            4,
                          ),
                          e[13] ||
                            (e[13] = t(
                              "span",
                              { class: "app-arrow" },
                              null,
                              -1,
                            )),
                        ]),
                      ],
                    ),
                    t("div", { class: "row between", onClick: $ }, [
                      e[16] || (e[16] = t("span", null, "气泡颜色", -1)),
                      t("span", Te, [
                        t(
                          "i",
                          {
                            class: "swatch",
                            style: w({ background: C.value.outgoing }),
                          },
                          null,
                          4,
                        ),
                        t(
                          "i",
                          {
                            class: "swatch peer",
                            style: w({ background: C.value.incoming }),
                          },
                          null,
                          4,
                        ),
                        e[15] ||
                          (e[15] = t("span", { class: "app-arrow" }, null, -1)),
                      ]),
                    ]),
                    t("div", Re, [
                      t("div", Ee, [
                        e[17] || (e[17] = t("span", null, "小", -1)),
                        t("span", null, S(n(o)("chatFontSize")), 1),
                        e[18] || (e[18] = t("span", null, "大", -1)),
                      ]),
                      le(
                        t(
                          "input",
                          {
                            "onUpdate:modelValue":
                              e[4] || (e[4] = (a) => (u.value = a)),
                            class: "font-slider",
                            type: "range",
                            min: "12",
                            max: "24",
                            step: "2",
                            onInput: K,
                          },
                          null,
                          544,
                        ),
                        [[oe, u.value, void 0, { number: !0 }]],
                      ),
                      t(
                        "div",
                        {
                          class: "font-sample",
                          style: w({ fontSize: `${u.value}px` }),
                        },
                        " 预览文字 Aa 12 ",
                        4,
                      ),
                    ]),
                  ]),
                  e[26] ||
                    (e[26] = t("div", { class: "section-title" }, "媒体", -1)),
                  t("div", Ae, [
                    t("div", Fe, [
                      e[19] || (e[19] = t("span", null, "自动下载图片", -1)),
                      l(
                        n(v),
                        {
                          checked: g.value.images,
                          onIonChange: e[5] || (e[5] = (a) => B("images", a)),
                        },
                        null,
                        8,
                        ["checked"],
                      ),
                    ]),
                    t("div", Ge, [
                      e[20] || (e[20] = t("span", null, "自动下载视频", -1)),
                      l(
                        n(v),
                        {
                          checked: g.value.videos,
                          onIonChange: e[6] || (e[6] = (a) => B("videos", a)),
                        },
                        null,
                        8,
                        ["checked"],
                      ),
                    ]),
                    t("div", De, [
                      e[21] || (e[21] = t("span", null, "自动播放GIF", -1)),
                      l(
                        n(v),
                        {
                          checked: x.value,
                          onIonChange: e[7] || (e[7] = (a) => z(a)),
                        },
                        null,
                        8,
                        ["checked"],
                      ),
                    ]),
                  ]),
                  e[27] ||
                    (e[27] = t(
                      "div",
                      { class: "section-title" },
                      "音视频通话",
                      -1,
                    )),
                  t("div", Ve, [
                    t("div", { class: "row between", onClick: _ }, [
                      e[23] ||
                        (e[23] = t(
                          "div",
                          { class: "col" },
                          [
                            t("div", null, "媒体通道"),
                            t(
                              "div",
                              { class: "hint sub-text" },
                              " 默认腾讯 RTC；异常时可改用自建 LiveKit（双方需一致） ",
                            ),
                          ],
                          -1,
                        )),
                      t("span", _e, [
                        P(S(G.value) + " ", 1),
                        e[22] ||
                          (e[22] = t("span", { class: "app-arrow" }, null, -1)),
                      ]),
                    ]),
                  ]),
                ]),
                _: 1,
              },
            ),
            l(
              xe,
              {
                modelValue: I.value,
                "onUpdate:modelValue": e[8] || (e[8] = (a) => (I.value = a)),
                items: V,
                onSelect: M,
              },
              null,
              8,
              ["modelValue"],
            ),
          ]),
          _: 1,
        })
      );
    },
  },
  je = Ce(Le, [["__scopeId", "data-v-44465964"]]);
export { je as default };
