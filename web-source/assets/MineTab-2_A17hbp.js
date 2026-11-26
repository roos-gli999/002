import {
  W as V,
  r as g,
  aO as f,
  au as U,
  E,
  $ as C,
  a as l,
  al as W,
  z as q,
  b as u,
  s as o,
  ae as H,
  af as J,
  d as t,
  t as c,
  a2 as Q,
  x as A,
  c as m,
  a5 as G,
  a1 as K,
  m as X,
  l as p,
  aH as B,
  aP as y,
  aI as Y,
  aQ as Z,
  ab as ee,
  aR as te,
  aS as se,
  a0 as oe,
  aT as ne,
} from "./index-0evPGM2y.js";
import { A as n } from "./AppIcon-dDZGc5Lv.js";
import { R as ae } from "./RoundIconButton-CgBMkTBs.js";
import { _ as le } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ie = { class: "header-top" },
  re = { class: "page-title" },
  ce = { class: "right-actions" },
  ue = ["src"],
  de = { key: 1 },
  me = { class: "info" },
  pe = { class: "name-row" },
  Ce = { key: 0, class: "emoji-status" },
  ve = { key: 0, class: "username" },
  ge = { key: 1, class: "username muted" },
  fe = { class: "group" },
  ye = { class: "group" },
  he = { class: "group" },
  be = { class: "tile-sub" },
  Ie = { class: "tile-sub" },
  ke = { class: "group" },
  Ee = { class: "group logout-group" },
  Ae = { class: "version" },
  Be = {
    __name: "MineTab",
    setup(Se) {
      const S = [
          "😀",
          "😎",
          "🤩",
          "😴",
          "🤔",
          "💪",
          "🎉",
          "❤️",
          "🔥",
          "🙏",
          "✈️",
          "🏠",
        ],
        z = [
          "#3390EC",
          "#4FAE4E",
          "#F5A623",
          "#E05656",
          "#9B7CE0",
          "#50B6C5",
          "#FF7EB3",
          "#7D8B99",
          ["#5B9EE1", "#54C7A6"],
          ["#54C7A6", "#B8E986"],
          ["#F5A623", "#E05656"],
          ["#9B7CE0", "#50B6C5"],
          ["#50B6C5", "#5B9EE1"],
          ["#FF7EB3", "#F5A623"],
          ["#5B9EE1", "#9B7CE0"],
          ["#E05656", "#9B7CE0"],
        ],
        { t: r, localeTick: $ } = X(),
        R = q(),
        a = V(),
        d = g(f()),
        h = g(""),
        b = g(""),
        w = p(() =>
          (a.selfInfo.nickname || a.selfInfo.userID || "?").slice(0, 1),
        ),
        I = [
          "#E17076",
          "#ECA749",
          "#7BC862",
          "#65AADD",
          "#A695E7",
          "#EE7AAE",
          "#6EC9CB",
          "#FAA774",
        ],
        F = (s = "") => {
          const e = [...String(s)].reduce((i, v) => i + v.charCodeAt(0), 0);
          return I[e % I.length];
        },
        N = (s = "") => {
          const e = String(s)
            .split(",")
            .find((v) => v.startsWith("name:"));
          if (!e) return -1;
          const i = Number(e.slice(5));
          return Number.isFinite(i) ? i : -1;
        },
        _ = p(() => {
          const s = N(a.selfInfo.nicknameColor),
            e = z[s];
          return e
            ? Array.isArray(e)
              ? {
                  backgroundImage: `linear-gradient(90deg, ${e[0]}, ${e[1]})`,
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }
              : { color: e }
            : {};
        }),
        L = p(() => ($.value, te())),
        D = p(() => se(d.value)),
        M = p(() => {
          const s = b.value || oe,
            e = h.value || ne;
          return `${s} v${e}`;
        }),
        x = async () => {
          try {
            const s = await W();
            ((h.value = s.systemVersion || ""),
              (b.value = s.displayName || s.systemName || ""));
          } catch {}
        };
      U(() => {
        ((d.value = f()), a.getSelfInfoByReq().catch(() => {}), x());
      });
      const T = () => void R.push("/mine/my-info"),
        P = async () => {
          await (
            await B.create({
              header: "状态表情",
              buttons: [
                ...S.map((e) => ({ text: e, handler: () => void k(e) })),
                {
                  text: "清除状态",
                  role: "destructive",
                  handler: () => void k(""),
                },
                { text: r("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        k = async (s) => {
          try {
            (await ee({ userID: a.selfInfo.userID, emojiAvatar: s }),
              a.updateSelfInfo({ emojiAvatar: s }));
          } catch {}
        },
        j = async () => {
          const s = f();
          await (
            await B.create({
              header: "外观",
              buttons: [
                {
                  text: "跟随系统",
                  handler: () => {
                    d.value = y("system");
                  },
                  cssClass: s === "system" ? "action-selected" : void 0,
                },
                {
                  text: "浅色",
                  handler: () => {
                    d.value = y("light");
                  },
                },
                {
                  text: "深色",
                  handler: () => {
                    d.value = y("dark");
                  },
                },
                { text: r("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        O = async () => {
          await (
            await Y.create({
              header: r("logout"),
              message: r("confirmLogout"),
              buttons: [
                { text: r("cancel"), role: "cancel" },
                {
                  text: r("logout"),
                  role: "destructive",
                  handler: async () => {
                    const e = await Z.create({ message: r("loggingOut") });
                    await e.present();
                    try {
                      await a.userLogout();
                    } finally {
                      await e.dismiss();
                    }
                  },
                },
              ],
            })
          ).present();
        };
      return (s, e) => (
        u(),
        E(
          l(K),
          { class: "settings-page" },
          {
            default: C(() => [
              o(
                l(H),
                { class: "ion-no-border" },
                {
                  default: C(() => [
                    o(
                      l(J),
                      { class: "settings-toolbar" },
                      {
                        default: C(() => [
                          t("div", ie, [
                            e[8] ||
                              (e[8] = t("div", { class: "spacer" }, null, -1)),
                            t("div", re, c(l(r)("settings")), 1),
                            t("div", ce, [
                              o(ae, {
                                icon: "qrcode",
                                label: "个人二维码",
                                onClick:
                                  e[0] ||
                                  (e[0] = (i) =>
                                    s.$router.push("/mine/qrcode")),
                              }),
                            ]),
                          ]),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                  _: 1,
                },
              ),
              o(
                l(Q),
                { class: "settings-content" },
                {
                  default: C(() => [
                    t("div", { class: "profile-card", onClick: T }, [
                      t(
                        "div",
                        {
                          class: "app-avatar xl",
                          style: A({ background: F(l(a).selfInfo.userID) }),
                        },
                        [
                          l(a).selfInfo.faceURL
                            ? (u(),
                              m(
                                "img",
                                { key: 0, src: l(a).selfInfo.faceURL, alt: "" },
                                null,
                                8,
                                ue,
                              ))
                            : (u(), m("span", de, c(w.value), 1)),
                        ],
                        4,
                      ),
                      t("div", me, [
                        t("div", pe, [
                          t(
                            "span",
                            { class: "name", style: A(_.value) },
                            c(l(a).selfInfo.nickname || l(r)("unsetNickname")),
                            5,
                          ),
                          t(
                            "button",
                            {
                              type: "button",
                              class: "emoji-hit",
                              onClick: G(P, ["stop"]),
                            },
                            [
                              l(a).selfInfo.emojiAvatar
                                ? (u(),
                                  m(
                                    "span",
                                    Ce,
                                    c(l(a).selfInfo.emojiAvatar),
                                    1,
                                  ))
                                : (u(),
                                  E(n, {
                                    key: 1,
                                    name: "emoji",
                                    size: 22,
                                    color: "#6366F1",
                                  })),
                            ],
                          ),
                        ]),
                        l(a).selfInfo.username
                          ? (u(),
                            m("div", ve, " @" + c(l(a).selfInfo.username), 1))
                          : (u(),
                            m(
                              "div",
                              ge,
                              "ID " + c(l(a).selfInfo.userID || "-"),
                              1,
                            )),
                      ]),
                      o(n, {
                        name: "chevronRight",
                        size: 24,
                        color: "#C7C7CC",
                      }),
                    ]),
                    t("div", fe, [
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[1] ||
                            (e[1] = (i) =>
                              s.$router.push("/mine/notification")),
                        },
                        [
                          o(n, {
                            name: "notifications",
                            size: 24,
                            color: "#111",
                          }),
                          e[9] ||
                            (e[9] = t(
                              "span",
                              { class: "tile-title" },
                              "通知和声音",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[2] ||
                            (e[2] = (i) => s.$router.push("/mine/privacy")),
                        },
                        [
                          o(n, { name: "lock", size: 24, color: "#111" }),
                          e[10] ||
                            (e[10] = t(
                              "span",
                              { class: "tile-title" },
                              "隐私",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[3] ||
                            (e[3] = (i) =>
                              s.$router.push("/mine/data-storage")),
                        },
                        [
                          o(n, { name: "cloud", size: 24, color: "#111" }),
                          e[11] ||
                            (e[11] = t(
                              "span",
                              { class: "tile-title" },
                              "数据和存储",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                    ]),
                    t("div", ye, [
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[4] ||
                            (e[4] = (i) =>
                              s.$router.push("/mine/chat-settings")),
                        },
                        [
                          o(n, { name: "chat", size: 24, color: "#111" }),
                          e[12] ||
                            (e[12] = t(
                              "span",
                              { class: "tile-title" },
                              "聊天设置",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                    ]),
                    t("div", he, [
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[5] ||
                            (e[5] = (i) => s.$router.push("/mine/language")),
                        },
                        [
                          o(n, { name: "language", size: 24, color: "#111" }),
                          e[13] ||
                            (e[13] = t(
                              "span",
                              { class: "tile-title" },
                              "语言",
                              -1,
                            )),
                          t("span", be, c(L.value), 1),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                      t(
                        "button",
                        { type: "button", class: "tile", onClick: j },
                        [
                          o(n, { name: "brightness", size: 24, color: "#111" }),
                          e[14] ||
                            (e[14] = t(
                              "span",
                              { class: "tile-title" },
                              "外观",
                              -1,
                            )),
                          t("span", Ie, c(D.value), 1),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                    ]),
                    t("div", ke, [
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[6] ||
                            (e[6] = (i) => s.$router.push("/mine/stickers")),
                        },
                        [
                          o(n, { name: "emoji", size: 24, color: "#111" }),
                          e[15] ||
                            (e[15] = t(
                              "span",
                              { class: "tile-title" },
                              "贴纸和表情",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                      t(
                        "button",
                        {
                          type: "button",
                          class: "tile",
                          onClick:
                            e[7] ||
                            (e[7] = (i) => s.$router.push("/mine/about")),
                        },
                        [
                          o(n, { name: "info", size: 24, color: "#111" }),
                          e[16] ||
                            (e[16] = t(
                              "span",
                              { class: "tile-title" },
                              "关于",
                              -1,
                            )),
                          o(n, {
                            name: "chevronRight",
                            size: 22,
                            color: "#C7C7CC",
                          }),
                        ],
                      ),
                    ]),
                    t("div", Ee, [
                      t(
                        "button",
                        { type: "button", class: "logout-btn", onClick: O },
                        [
                          o(n, { name: "logout", size: 21, color: "#FF453A" }),
                          t("span", null, c(l(r)("logout")), 1),
                        ],
                      ),
                    ]),
                    t("div", Ae, c(M.value), 1),
                    e[17] ||
                      (e[17] = t("div", { class: "nav-spacer" }, null, -1)),
                  ]),
                  _: 1,
                },
              ),
            ]),
            _: 1,
          },
        )
      );
    },
  },
  Fe = le(Be, [["__scopeId", "data-v-03868722"]]);
export { Fe as default };
