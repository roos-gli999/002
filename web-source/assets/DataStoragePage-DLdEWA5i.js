import {
  aj as X,
  bB as Y,
  y as k,
  d8 as Z,
  d9 as ee,
  da as se,
  r as p,
  db as te,
  q as ae,
  E as oe,
  $ as v,
  a as l,
  b as le,
  s as i,
  ae as ne,
  af as ie,
  ag as re,
  ah as de,
  ai as ce,
  A as ue,
  a2 as ge,
  d as s,
  t as d,
  dc as c,
  x as h,
  bE as b,
  a1 as ve,
  l as y,
  aI as A,
  dd as me,
  de as we,
  df as pe,
  I as fe,
  m as ke,
  dg as he,
  at as be,
  dh as ye,
} from "./index-0evPGM2y.js";
import { J as N } from "./JyxActionSheet-B6d4E-8s.js";
import { _ as xe } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import "./AppIcon-dDZGc5Lv.js";
const Ie = { class: "mine-menu single block" },
  Ce = { class: "row between" },
  Me = { class: "value" },
  _e = { class: "usage-bar" },
  Se = { class: "chips" },
  Ae = { class: "right" },
  Ne = { class: "value" },
  De = { class: "mine-menu single block" },
  Te = { class: "row switch-row" },
  Oe = { class: "row switch-row" },
  Ve = { class: "row switch-row" },
  Be = { class: "mine-menu single block" },
  Fe = { class: "right" },
  Ee = { class: "value" },
  je = { class: "right" },
  He = { class: "value" },
  Ue = { class: "right" },
  Le = { class: "value" },
  Pe = { class: "mine-menu single block" },
  $e = { class: "row switch-row" },
  We = { class: "mine-menu single block" },
  Ge = { class: "right" },
  Re = { class: "value" },
  qe = { class: "mine-menu single block" },
  Je = {
    __name: "DataStoragePage",
    setup(Ke) {
      const { t: u } = ke(),
        D = X(),
        E = Y(),
        m = k({ ...Z() }),
        f = k({ ...ee() }),
        g = k({ ...se() }),
        x = p(te()),
        o = k({ images: 0, videos: 0, files: 0, cache: 0 }),
        I = p(!1),
        C = p(!1),
        M = p(!1),
        T = p("wifi"),
        j = y(() => o.images + o.videos + o.files + o.cache),
        H = y(() => [
          {
            id: "clear",
            icon: "delete",
            iconColor: "#FF3B30",
            title: "清除所有缓存",
            subtitle: `缓存 ${c(o.cache)}`,
          },
        ]),
        U = y(() => ye.map((a) => ({ id: a, icon: "cloud", title: a }))),
        L = y(() => [
          { id: "sent", icon: "cloud", title: "发送数据", subtitle: c(g.sent) },
          {
            id: "recv",
            icon: "cloud",
            title: "接收数据",
            subtitle: c(g.received),
          },
          {
            id: "total",
            icon: "cloud",
            title: "总计",
            subtitle: c(g.sent + g.received),
          },
          {
            id: "reset",
            icon: "info",
            title: "上次重置",
            subtitle: g.resetDate ? g.resetDate.slice(0, 10) : "从未重置",
          },
        ]),
        w = async (a, e = "dark") => {
          await (
            await be.create({ message: a, duration: 1500, color: e })
          ).present();
        },
        P = () => {
          let a = 0;
          try {
            for (let e = 0; e < localStorage.length; e += 1) {
              const t = localStorage.key(e) || "",
                r = localStorage.getItem(t) || "";
              a += (t.length + r.length) * 2;
            }
          } catch {
            return 0;
          }
          return a;
        },
        $ = async () => {
          var a;
          if (!((a = globalThis.caches) != null && a.keys)) return 0;
          try {
            const e = await caches.keys();
            let t = 0;
            for (const r of e) {
              const n = await caches.open(r),
                z = await n.keys();
              for (const Q of z) {
                const B = await n.match(Q);
                if (!B) continue;
                const F = await B.clone()
                  .arrayBuffer()
                  .catch(() => null);
                F && (t += F.byteLength);
              }
            }
            return t;
          } catch {
            return 0;
          }
        },
        W = async () => {
          var a;
          try {
            if ((a = navigator.storage) != null && a.estimate) {
              const e = await navigator.storage.estimate();
              return Number((e == null ? void 0 : e.usage) || 0);
            }
          } catch {}
          return 0;
        },
        O = async () => {
          const a = P(),
            e = await $(),
            t = await W(),
            r = Math.max(a + e, Math.round(t * 0.15)),
            n = Math.max(t - r, 0);
          ((o.images = Math.round(n * 0.5)),
            (o.videos = Math.round(n * 0.3)),
            (o.files = Math.round(n * 0.2)),
            (o.cache = r),
            !t &&
              !e &&
              ((o.cache = a), (o.images = 0), (o.videos = 0), (o.files = 0)));
        },
        _ = (a, e) => {
          ((m[a] = e.detail.checked), me({ ...m }));
        },
        G = (a) => {
          ((x.value = a.detail.checked), we(x.value));
        },
        S = (a) => {
          ((T.value = a), (C.value = !0));
        },
        R = (a) => {
          Object.assign(f, he(T.value, a.id || a.title));
        },
        q = (a) => {
          a.id === "clear" && V();
        },
        V = async () => {
          await (
            await A.create({
              header: "清除缓存",
              message: `确定要清除所有缓存数据吗？

这将删除临时文件，但不会影响你的聊天记录。`,
              buttons: [
                { text: u("cancel"), role: "cancel" },
                {
                  text: "清除",
                  role: "destructive",
                  handler: async () => {
                    try {
                      const e = new Set([
                          "deviceId",
                          "IM_AREA_CODE",
                          "IM_PHONE_NUM",
                          "IM_EMAIL",
                          "IM_LOGIN_METHOD",
                          "IM_CHAT_FONT_FACTOR",
                          "hjx_theme_mode",
                          "hjx_auto_download",
                          "storage_wifi_mode",
                          "storage_mobile_mode",
                          "storage_roaming_mode",
                          "storage_save_gallery",
                          "storage_network_sent",
                          "storage_network_received",
                          "storage_network_reset_date",
                        ]),
                        t = [];
                      for (let r = 0; r < localStorage.length; r += 1) {
                        const n = localStorage.key(r);
                        !n ||
                          e.has(n) ||
                          ((n.startsWith("hjx_draft_") ||
                            n.startsWith("svc_disc_") ||
                            n.includes("cache") ||
                            n.includes("Cache")) &&
                            t.push(n));
                      }
                      (t.forEach((r) => localStorage.removeItem(r)),
                        O(),
                        await w(u("cleared"), "success"));
                    } catch (e) {
                      await w(
                        (e == null ? void 0 : e.errMsg) || u("clearFailed"),
                        "danger",
                      );
                    }
                  },
                },
              ],
            })
          ).present();
        },
        J = async () => {
          await (
            await A.create({
              header: "重置数据统计",
              message:
                "确定要重置网络使用统计吗？这将清除所有已记录的流量数据。",
              buttons: [
                { text: u("cancel"), role: "cancel" },
                {
                  text: "重置",
                  role: "destructive",
                  handler: async () => {
                    (Object.assign(g, pe()), await w("统计已重置", "success"));
                  },
                },
              ],
            })
          ).present();
        },
        K = async () => {
          await (
            await A.create({
              header: u("confirmClearAllChats"),
              message: u("clearAllChatsMessage"),
              buttons: [
                { text: u("cancel"), role: "cancel" },
                {
                  text: u("clear"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      if (E) {
                        const e = [...D.conversationList];
                        for (const t of e)
                          await D.clearConversationHistory(t).catch(() => {});
                      } else await fe.deleteAllMsgFromLocalAndSvr();
                      await w(u("cleared"), "success");
                    } catch (e) {
                      await w(
                        (e == null ? void 0 : e.errMsg) || u("clearFailed"),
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
        ae(() => {
          O();
        }),
        (a, e) => (
          le(),
          oe(l(ve), null, {
            default: v(() => [
              i(
                l(ne),
                { class: "ion-no-border" },
                {
                  default: v(() => [
                    i(l(ie), null, {
                      default: v(() => [
                        i(
                          l(re),
                          { slot: "start" },
                          {
                            default: v(() => [
                              i(l(de), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        i(l(ce), null, {
                          default: v(() => [
                            ...(e[12] || (e[12] = [ue("数据和存储", -1)])),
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
              i(
                l(ge),
                { class: "page-bg" },
                {
                  default: v(() => [
                    e[29] ||
                      (e[29] = s(
                        "div",
                        { class: "section-title" },
                        "存储",
                        -1,
                      )),
                    s("div", Ie, [
                      s("div", Ce, [
                        e[13] ||
                          (e[13] = s("span", null, "已使用存储空间", -1)),
                        s("span", Me, d(l(c)(j.value)), 1),
                      ]),
                      s("div", _e, [
                        s(
                          "span",
                          {
                            class: "seg images",
                            style: h({ flex: Math.max(o.images, 1) }),
                          },
                          null,
                          4,
                        ),
                        s(
                          "span",
                          {
                            class: "seg videos",
                            style: h({ flex: Math.max(o.videos, 1) }),
                          },
                          null,
                          4,
                        ),
                        s(
                          "span",
                          {
                            class: "seg files",
                            style: h({ flex: Math.max(o.files, 1) }),
                          },
                          null,
                          4,
                        ),
                        s(
                          "span",
                          {
                            class: "seg cache",
                            style: h({ flex: Math.max(o.cache, 1) }),
                          },
                          null,
                          4,
                        ),
                      ]),
                      s("div", Se, [
                        s("span", null, "图片 " + d(l(c)(o.images)), 1),
                        s("span", null, "视频 " + d(l(c)(o.videos)), 1),
                        s("span", null, "文件 " + d(l(c)(o.files)), 1),
                        s("span", null, "缓存 " + d(l(c)(o.cache)), 1),
                      ]),
                      s(
                        "div",
                        {
                          class: "row between",
                          onClick: e[0] || (e[0] = (t) => (I.value = !0)),
                        },
                        [
                          ...(e[14] ||
                            (e[14] = [
                              s("span", null, "管理存储空间", -1),
                              s("span", { class: "app-arrow" }, null, -1),
                            ])),
                        ],
                      ),
                      s("div", { class: "row between", onClick: V }, [
                        e[16] || (e[16] = s("span", null, "清除缓存", -1)),
                        s("div", Ae, [
                          s("span", Ne, d(l(c)(o.cache)), 1),
                          e[15] ||
                            (e[15] = s(
                              "span",
                              { class: "app-arrow" },
                              null,
                              -1,
                            )),
                        ]),
                      ]),
                    ]),
                    e[30] ||
                      (e[30] = s(
                        "div",
                        { class: "section-title" },
                        "自动下载媒体",
                        -1,
                      )),
                    s("div", De, [
                      s("div", Te, [
                        e[17] || (e[17] = s("span", null, "图片", -1)),
                        i(
                          l(b),
                          {
                            checked: m.images,
                            onIonChange: e[1] || (e[1] = (t) => _("images", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      s("div", Oe, [
                        e[18] || (e[18] = s("span", null, "视频", -1)),
                        i(
                          l(b),
                          {
                            checked: m.videos,
                            onIonChange: e[2] || (e[2] = (t) => _("videos", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      s("div", Ve, [
                        e[19] || (e[19] = s("span", null, "文件", -1)),
                        i(
                          l(b),
                          {
                            checked: m.files,
                            onIonChange: e[3] || (e[3] = (t) => _("files", t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    e[31] ||
                      (e[31] = s(
                        "div",
                        { class: "hint-box sub-text" },
                        " 选择是否在 Wi-Fi 和移动网络下自动下载媒体文件 ",
                        -1,
                      )),
                    e[32] ||
                      (e[32] = s(
                        "div",
                        { class: "section-title" },
                        "网络",
                        -1,
                      )),
                    s("div", Be, [
                      s(
                        "div",
                        {
                          class: "row between",
                          onClick: e[4] || (e[4] = (t) => S("wifi")),
                        },
                        [
                          e[21] ||
                            (e[21] = s("span", null, "使用 Wi-Fi 时", -1)),
                          s("div", Fe, [
                            s("span", Ee, d(f.wifi), 1),
                            e[20] ||
                              (e[20] = s(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      s(
                        "div",
                        {
                          class: "row between",
                          onClick: e[5] || (e[5] = (t) => S("mobile")),
                        },
                        [
                          e[23] ||
                            (e[23] = s("span", null, "使用移动网络时", -1)),
                          s("div", je, [
                            s("span", He, d(f.mobile), 1),
                            e[22] ||
                              (e[22] = s(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      s(
                        "div",
                        {
                          class: "row between",
                          onClick: e[6] || (e[6] = (t) => S("roaming")),
                        },
                        [
                          e[25] || (e[25] = s("span", null, "使用漫游时", -1)),
                          s("div", Ue, [
                            s("span", Le, d(f.roaming), 1),
                            e[24] ||
                              (e[24] = s(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                    ]),
                    e[33] ||
                      (e[33] = s(
                        "div",
                        { class: "section-title" },
                        "保存",
                        -1,
                      )),
                    s("div", Pe, [
                      s("div", $e, [
                        e[26] ||
                          (e[26] = s(
                            "div",
                            { class: "col" },
                            [
                              s("div", null, "保存到相册"),
                              s(
                                "div",
                                { class: "hint sub-text" },
                                "自动将收到的图片和视频保存到相册",
                              ),
                            ],
                            -1,
                          )),
                        i(
                          l(b),
                          {
                            checked: x.value,
                            onIonChange: e[7] || (e[7] = (t) => G(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    e[34] ||
                      (e[34] = s(
                        "div",
                        { class: "section-title" },
                        "数据使用",
                        -1,
                      )),
                    s("div", We, [
                      s(
                        "div",
                        {
                          class: "row between",
                          onClick: e[8] || (e[8] = (t) => (M.value = !0)),
                        },
                        [
                          e[28] ||
                            (e[28] = s("span", null, "网络使用统计", -1)),
                          s("div", Ge, [
                            s(
                              "span",
                              Re,
                              " 发送 " +
                                d(l(c)(g.sent)) +
                                " / 接收 " +
                                d(l(c)(g.received)),
                              1,
                            ),
                            e[27] ||
                              (e[27] = s(
                                "span",
                                { class: "app-arrow" },
                                null,
                                -1,
                              )),
                          ]),
                        ],
                      ),
                      s(
                        "div",
                        { class: "row danger", onClick: J },
                        "重置网络使用统计",
                      ),
                    ]),
                    e[35] ||
                      (e[35] = s(
                        "div",
                        { class: "section-title" },
                        "聊天数据",
                        -1,
                      )),
                    s("div", qe, [
                      s(
                        "div",
                        { class: "row danger", onClick: K },
                        d(l(u)("clearChatHistory")),
                        1,
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
              i(
                N,
                {
                  modelValue: I.value,
                  "onUpdate:modelValue": e[9] || (e[9] = (t) => (I.value = t)),
                  items: H.value,
                  onSelect: q,
                },
                null,
                8,
                ["modelValue", "items"],
              ),
              i(
                N,
                {
                  modelValue: C.value,
                  "onUpdate:modelValue":
                    e[10] || (e[10] = (t) => (C.value = t)),
                  items: U.value,
                  onSelect: R,
                },
                null,
                8,
                ["modelValue", "items"],
              ),
              i(
                N,
                {
                  modelValue: M.value,
                  "onUpdate:modelValue":
                    e[11] || (e[11] = (t) => (M.value = t)),
                  items: L.value,
                  onSelect: () => {},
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
  Ze = xe(Je, [["__scopeId", "data-v-a9df7832"]]);
export { Ze as default };
