const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/web-BFuzaCLG.js",
      "assets/index-0evPGM2y.js",
      "assets/index-k4d1X571.css",
      "assets/AppIcon-dDZGc5Lv.js",
      "assets/_plugin-vue_export-helper-DlAUqK2U.js",
      "assets/AppIcon-Bbf4zz0g.css",
      "assets/connect-eVpcSP7F.js",
      "assets/pushToken-CUBu53sB.js",
      "assets/notifySound-Df_pMQwf.js",
      "assets/favoriteMessages-DuvFD7Ry.js",
      "assets/forwardDraft-CXTZYrEq.js",
      "assets/web-CM-AUU3-.js",
    ]),
) => i.map((i) => d[i]);
import {
  aN as Gn,
  _ as Yn,
  aM as is,
  w as vt,
  b as l,
  E as Qn,
  c,
  d,
  a5 as V,
  t as y,
  a as We,
  f as M,
  aV as rs,
  l as $,
  r as h,
  m as Zn,
  at as ea,
  aj as ls,
  W as cs,
  ak as us,
  p as ds,
  au as vs,
  aW as fs,
  j as ke,
  av as ps,
  $ as hs,
  x as Ve,
  D as ys,
  aX as bs,
  aY as ms,
  aZ as gs,
  a_ as Is,
  a$ as Je,
  b0 as ws,
  b1 as Lt,
  b2 as _e,
  b3 as Ke,
  b4 as Fn,
  b5 as On,
  b6 as ks,
  b7 as zn,
  b8 as Hn,
  b9 as Pt,
  ba as _s,
  bb as Ms,
  bc as Ds,
  bd as Ss,
  z as Cs,
  s as A,
  n as Z,
  F as K,
  B as je,
  A as xs,
  e as Ts,
  be as Rs,
  a3 as Es,
  a1 as Ns,
  bf as $s,
  aH as Bt,
  bg as js,
  bh as Ls,
  bi as Ps,
  bj as ct,
  bk as Xe,
  bl as ut,
  bm as Bs,
  bn as Us,
  bo as As,
  aI as qs,
  bp as Fs,
  al as Os,
  bq as zs,
  br as Vn,
  bs as Hs,
  bt as Vs,
  aa as Js,
  am as Ks,
  bu as Xs,
  bv as Ws,
  bw as Gs,
  bx as Ys,
  aA as Qs,
  by as Ut,
} from "./index-0evPGM2y.js";
import { A as q } from "./AppIcon-dDZGc5Lv.js";
import { _ as ta } from "./_plugin-vue_export-helper-DlAUqK2U.js";
import { useConnectStore as Zs } from "./connect-eVpcSP7F.js";
import { i as eo, f as Jn, t as Kn } from "./favoriteMessages-DuvFD7Ry.js";
import { a as Xn } from "./forwardDraft-CXTZYrEq.js";
var At;
(function (g) {
  ((g.Documents = "DOCUMENTS"),
    (g.Data = "DATA"),
    (g.Library = "LIBRARY"),
    (g.Cache = "CACHE"),
    (g.External = "EXTERNAL"),
    (g.ExternalStorage = "EXTERNAL_STORAGE"));
})(At || (At = {}));
var Wn;
(function (g) {
  ((g.UTF8 = "utf8"), (g.ASCII = "ascii"), (g.UTF16 = "utf16"));
})(Wn || (Wn = {}));
const to = Gn("Filesystem", {
    web: () =>
      Yn(
        () => import("./web-BFuzaCLG.js"),
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
      ).then((g) => new g.FilesystemWeb()),
  }),
  no = Gn("Share", {
    web: () =>
      Yn(() => import("./web-CM-AUU3-.js"), __vite__mapDeps([11, 1, 2])).then(
        (g) => new g.ShareWeb(),
      ),
  }),
  ao = (g) =>
    new Promise((I, j) => {
      const R = new FileReader();
      ((R.onloadend = () => {
        const m = String(R.result || ""),
          S = m.includes(",") ? m.split(",")[1] : m;
        I(S);
      }),
        (R.onerror = j),
        R.readAsDataURL(g));
    }),
  so = (g = "", I = "") => {
    if (I.includes("png")) return "png";
    if (I.includes("jpeg") || I.includes("jpg")) return "jpg";
    if (I.includes("gif")) return "gif";
    if (I.includes("webp")) return "webp";
    if (I.includes("mp4")) return "mp4";
    if (I.includes("webm")) return "webm";
    const j = String(g).match(/\.([a-z0-9]{2,5})(?:\?|$)/i);
    return (j == null ? void 0 : j[1]) || "bin";
  },
  oo = async (g) => {
    const I = await fetch(g);
    if (!I.ok) throw new Error(`http_${I.status}`);
    return I.blob();
  },
  io = async (g, { fileName: I } = {}) => {
    if (!g) throw new Error("empty url");
    const j = await oo(g),
      R = so(g, j.type || ""),
      m = I || `im_${Date.now()}.${R}`;
    if (is.isNativePlatform()) {
      const ae = await ao(j),
        O = await to.writeFile({
          path: `IM/${m}`,
          data: ae,
          directory: At.Cache,
          recursive: !0,
        }),
        X = O.uri || O.path;
      return (await no.share({ title: m, url: X, dialogTitle: m }), "shared");
    }
    const S = URL.createObjectURL(j),
      L = document.createElement("a");
    return (
      (L.href = S),
      (L.download = m),
      (L.rel = "noopener"),
      document.body.appendChild(L),
      L.click(),
      L.remove(),
      setTimeout(() => URL.revokeObjectURL(S), 2e3),
      "downloaded"
    );
  },
  ro = ["src"],
  lo = ["src"],
  co = { key: 1, class: "indicator" },
  uo = {
    __name: "MediaViewer",
    props: {
      open: { type: Boolean, default: !1 },
      items: { type: Array, default: () => [] },
      startIndex: { type: Number, default: 0 },
    },
    emits: ["close", "update:startIndex"],
    setup(g, { emit: I }) {
      const j = g,
        R = I,
        { t: m } = Zn(),
        S = h(0),
        L = h(!1);
      let ae = 0;
      const O = $(() => j.items[S.value] || null);
      vt(
        () => [j.open, j.startIndex],
        ([x, w]) => {
          x && (S.value = Math.max(0, Math.min(j.items.length - 1, w || 0)));
        },
      );
      const X = () => R("close"),
        F = (x) => {
          const w = Math.min(j.items.length - 1, Math.max(0, S.value + x));
          ((S.value = w), R("update:startIndex", w));
        },
        r = (x) => {
          var w, P;
          ae =
            ((P = (w = x.changedTouches) == null ? void 0 : w[0]) == null
              ? void 0
              : P.clientX) || 0;
        },
        E = (x) => {
          var ee, te;
          const P =
            (((te = (ee = x.changedTouches) == null ? void 0 : ee[0]) == null
              ? void 0
              : te.clientX) || 0) - ae;
          Math.abs(P) < 48 || F(P < 0 ? 1 : -1);
        },
        re = async (x, w = "dark") => {
          await (
            await ea.create({ message: x, duration: 1500, color: w })
          ).present();
        },
        J = async () => {
          var x;
          if (!(!((x = O.value) != null && x.url) || L.value)) {
            L.value = !0;
            try {
              const w = await io(O.value.url, { fileName: O.value.name });
              await re(
                m(w === "shared" ? "sharedSuccess" : "savedSuccess"),
                "success",
              );
            } catch (w) {
              await re(
                (w == null ? void 0 : w.message) || m("saveFailed"),
                "danger",
              );
            } finally {
              L.value = !1;
            }
          }
        };
      return (x, w) => {
        var P, ee, te;
        return (
          l(),
          Qn(rs, { to: "body" }, [
            g.open
              ? (l(),
                c(
                  "div",
                  {
                    key: 0,
                    class: "media-overlay",
                    onTouchstartPassive: r,
                    onTouchend: E,
                    onClick: X,
                  },
                  [
                    d(
                      "button",
                      {
                        type: "button",
                        class: "btn close",
                        onClick: V(X, ["stop"]),
                      },
                      "×",
                    ),
                    (P = O.value) != null && P.url
                      ? (l(),
                        c(
                          "button",
                          {
                            key: 0,
                            type: "button",
                            class: "btn save",
                            onClick: V(J, ["stop"]),
                          },
                          y(L.value ? "…" : We(m)("save")),
                          1,
                        ))
                      : M("", !0),
                    d(
                      "div",
                      {
                        class: "stage",
                        onClick: w[0] || (w[0] = V(() => {}, ["stop"])),
                      },
                      [
                        ((ee = O.value) == null ? void 0 : ee.type) === "video"
                          ? (l(),
                            c(
                              "video",
                              {
                                key: 0,
                                class: "player",
                                src: O.value.url,
                                controls: "",
                                autoplay: "",
                                playsinline: "",
                              },
                              null,
                              8,
                              ro,
                            ))
                          : (l(),
                            c(
                              "img",
                              {
                                key: 1,
                                class: "img",
                                src: (te = O.value) == null ? void 0 : te.url,
                                alt: "",
                                draggable: "false",
                              },
                              null,
                              8,
                              lo,
                            )),
                      ],
                    ),
                    g.items.length > 1
                      ? (l(),
                        c(
                          "div",
                          co,
                          y(S.value + 1) + " / " + y(g.items.length),
                          1,
                        ))
                      : M("", !0),
                    g.items.length > 1 && S.value > 0
                      ? (l(),
                        c(
                          "button",
                          {
                            key: 2,
                            type: "button",
                            class: "nav prev",
                            onClick:
                              w[1] || (w[1] = V((Ge) => F(-1), ["stop"])),
                          },
                          " ‹ ",
                        ))
                      : M("", !0),
                    g.items.length > 1 && S.value < g.items.length - 1
                      ? (l(),
                        c(
                          "button",
                          {
                            key: 3,
                            type: "button",
                            class: "nav next",
                            onClick: w[2] || (w[2] = V((Ge) => F(1), ["stop"])),
                          },
                          " › ",
                        ))
                      : M("", !0),
                  ],
                  32,
                ))
              : M("", !0),
          ])
        );
      };
    },
  },
  vo = ta(uo, [["__scopeId", "data-v-c86a1f62"]]),
  fo = { class: "top-bar" },
  po = ["src"],
  ho = { key: 1 },
  yo = { class: "peer-meta" },
  bo = { class: "peer-name" },
  mo = { class: "top-actions" },
  go = ["aria-label"],
  Io = ["aria-label"],
  wo = { class: "pin-body" },
  ko = { class: "pin-text" },
  _o = { class: "announce-text" },
  Mo = { key: 0, class: "hint" },
  Do = { key: 1, class: "hint subtle" },
  So = { key: 2, class: "hint" },
  Co = ["data-msg-id", "onClick"],
  xo = ["onClick"],
  To = { key: 1, class: "system-tip" },
  Ro = ["src"],
  Eo = { key: 1 },
  No = { class: "bubble-wrap" },
  $o = { key: 0, class: "sender-name" },
  jo = ["onContextmenu", "onTouchstartPassive"],
  Lo = ["onClick"],
  Po = { key: 0, class: "quote-box" },
  Bo = { class: "quote-name" },
  Uo = { class: "quote-text" },
  Ao = { key: 1, class: "system-text" },
  qo = ["src", "onClick"],
  Fo = ["src", "poster", "onClick"],
  Oo = ["src"],
  zo = ["href"],
  Ho = ["src"],
  Vo = { key: 7, class: "sticker-emoji" },
  Jo = ["onClick"],
  Ko = { class: "card-avatar" },
  Xo = ["onClick"],
  Wo = { class: "bubble-text" },
  Go = ["href"],
  Yo = { class: "link-host" },
  Qo = { class: "link-url" },
  Zo = { key: 11, class: "edited" },
  ei = { key: 0, class: "burn-timer" },
  ti = ["onClick"],
  ni = { key: 0 },
  ai = { key: 2, class: "tool-panel" },
  si = { key: 3, class: "emoji-panel" },
  oi = { class: "emoji-tabs" },
  ii = { key: 0, class: "emoji-grid" },
  ri = ["onClick"],
  li = { key: 1, class: "sticker-grid" },
  ci = { key: 0, class: "sticker-hint" },
  ui = ["onClick"],
  di = ["src"],
  vi = { key: 1 },
  fi = { key: 0, class: "sticker-hint" },
  pi = { key: 4, class: "quote-bar" },
  hi = { class: "quote-bar-body" },
  yi = { class: "quote-bar-name" },
  bi = { class: "quote-bar-text" },
  mi = { key: 5, class: "mention-panel" },
  gi = ["onClick"],
  Ii = ["src"],
  wi = { key: 1 },
  ki = { class: "mention-name" },
  _i = { key: 0, class: "mention-empty" },
  Mi = { key: 0 },
  Di = { key: 1 },
  Si = { key: 7, class: "composer selection-bar" },
  Ci = { class: "sel-count" },
  xi = { class: "sel-actions" },
  Ti = ["disabled"],
  Ri = ["disabled"],
  Ei = ["disabled"],
  Ni = { key: 8, class: "composer muted-bar" },
  $i = { class: "muted-text" },
  ji = { key: 9, class: "composer" },
  Li = { class: "field-wrap" },
  Pi = ["onKeydown"],
  Bi = ["disabled"],
  Ui = "hjx_link_preview",
  dt = 5 * 60 * 1e3,
  Ai = {
    __name: "HejiaxinChatPage",
    setup(g) {
      const { t: I } = Zn(),
        j = ys(),
        R = Cs(),
        m = ls(),
        S = cs(),
        L = us(),
        ae = Zs(),
        O = ds(),
        X = h(null),
        F = h(null),
        r = h([]),
        E = h(""),
        re = h(!1),
        J = h(!1),
        x = h(!1),
        w = h(!1),
        P = h("emoji"),
        ee = h(!1),
        te = h([]),
        Ge = h(!1),
        qt = h(null),
        Ft = h(null),
        Ot = h(null),
        he = h(!1),
        W = h(null),
        G = h(null),
        le = h(!1),
        Ye = h(""),
        ce = h(-1),
        ye = h([]),
        ue = h([]),
        se = h({}),
        B = h({
          memberCount: 0,
          onlineCount: 0,
          myRole: 0,
          canSendMessage: !0,
          canSendMedia: !0,
          canSendLinks: !0,
          canPinMessages: !0,
        }),
        Me = h({ isMuted: !1, muteEndTime: null }),
        ft = h(!1),
        ne = h(0),
        zt = h(0),
        pt = h(!1),
        Y = h(!0);
      let Qe = !1;
      const Q = h(""),
        oe = h(String(j.query.focusMsgID || "")),
        Le = h(!1),
        De = h(0),
        Pe = h({ open: !1, items: [], index: 0 });
      let Se = 0,
        Ce = 0,
        xe = 0,
        ht = !1,
        z = null,
        de = null,
        yt = [],
        bt = 0,
        Ze = null,
        be = 0,
        ie = {},
        Be = !1,
        me = 0;
      const na = [
          "😀",
          "😂",
          "😍",
          "🥰",
          "😎",
          "😭",
          "👍",
          "👏",
          "🎉",
          "❤️",
          "🔥",
          "🙏",
        ],
        aa = ["👍", "❤️", "😂", "😮", "😢", "🙏"],
        mt = (e) => `hjx_draft_${e}`,
        sa = (e) => {
          if (!e) return "";
          try {
            return localStorage.getItem(mt(e)) || "";
          } catch {
            return "";
          }
        },
        et = (e, t) => {
          if (e) {
            try {
              const n = String(t || "");
              n
                ? localStorage.setItem(mt(e), n)
                : localStorage.removeItem(mt(e));
            } catch {}
            m.patchConversation(e, {
              draftText: t ? JSON.stringify({ text: t }) : "",
              draftTextTime: t ? Date.now() : 0,
            });
          }
        },
        gt = () => {
          (be && window.clearTimeout(be),
            (be = window.setTimeout(() => {
              ((be = 0), et(v.value, E.value));
            }, 280)));
        },
        It = (e) => {
          var t;
          return e
            ? e.messageType === 2
              ? "[图片]"
              : e.messageType === 3
                ? "[视频]"
                : e.messageType === 4
                  ? "[语音]"
                  : e.messageType === 5
                    ? `[文件] ${e.fileName || ""}`.trim()
                    : e.messageType === 8
                      ? "[贴纸]"
                      : e.messageType === 10
                        ? "[名片]"
                        : e.messageType === 6
                          ? "[位置]"
                          : ((t = e.textElem) == null ? void 0 : t.content) ||
                            ""
            : "";
        },
        ve = h(!1),
        ge = h(new Set()),
        tt = $(() => ge.value.size),
        nt = (e) =>
          String(
            (e == null ? void 0 : e.serverMsgID) ||
              (e == null ? void 0 : e.clientMsgID) ||
              "",
          ),
        wt = (e) => ge.value.has(nt(e)),
        oa = (e) => {
          ve.value = !0;
          const t = new Set();
          (e && !e.isRevoked && t.add(nt(e)),
            (ge.value = t),
            (x.value = !1),
            (w.value = !1));
        },
        Te = () => {
          ((ve.value = !1), (ge.value = new Set()));
        },
        kt = (e) => {
          if (!e || e.isRevoked) return;
          const t = nt(e),
            n = new Set(ge.value);
          (n.has(t) ? n.delete(t) : n.add(t), (ge.value = n), n.size || Te());
        },
        ia = (e) => {
          ve.value && kt(e);
        },
        at = $(() => r.value.filter((e) => ge.value.has(nt(e)))),
        Ht = $(
          () =>
            tt.value > 0 &&
            !at.value.some((e) => e.burnAfterRead || e.isRevoked),
        ),
        ra = () => {
          Ht.value &&
            (Xn(
              at.value.map((e) => ({
                ...e,
                conversationID: e.conversationID || v.value,
              })),
              { mode: "forward" },
            ),
            Te(),
            R.push("/chat/forward"));
        },
        la = async () => {
          const e = at.value;
          if (!e.length) return;
          let t = 0;
          for (const n of e) {
            const s = Jn(n, { chatName: Ue.value, accountKey: Ae() });
            if (!s) continue;
            const o = Kn(Ae(), s);
            o != null && o.added && (t += 1);
          }
          (Te(), await C(t ? `已收藏 ${t} 条` : I("addedToFavorites")));
        },
        ca = async () => {
          const e = [...at.value];
          if (e.length) {
            Te();
            for (const t of e) await Un(t);
            await C(`已删除 ${e.length} 条`);
          }
        },
        ua = () => {
          try {
            const e = localStorage.getItem(Ui);
            return e == null ? !0 : e === "1" || e === "true";
          } catch {
            return !0;
          }
        },
        da = /https?:\/\/[^\s<>"'{}|\\^`[\]]+/gi,
        Vt = (e = "") => {
          const t = String(e || "").match(da) || [],
            n = new Set(),
            s = [];
          for (const o of t) {
            const a = o.replace(/[),.;!?]+$/g, "");
            if (!(!a || n.has(a)) && (n.add(a), s.push(a), s.length >= 3))
              break;
          }
          return s;
        },
        va = (e) => {
          var t;
          return ua()
            ? (e != null && e.isRevoked) ||
              (e == null ? void 0 : e.messageType) === 99
              ? []
              : Number((e == null ? void 0 : e.messageType) || 1) !== 1
                ? []
                : Vt(
                    ((t = e == null ? void 0 : e.textElem) == null
                      ? void 0
                      : t.content) || "",
                  )
            : [];
        },
        fa = (e) => {
          try {
            return new URL(e).hostname.replace(/^www\./, "");
          } catch {
            return e;
          }
        },
        pa = (e) => {
          (clearTimeout(Ze),
            (Ze = setTimeout(() => {
              if (ve.value) {
                kt(e);
                return;
              }
              Bn(e);
            }, 480)));
        },
        ha = () => {
          (clearTimeout(Ze), (Ze = null));
        },
        v = $(() => decodeURIComponent(String(j.params.conversationID || ""))),
        Jt = h(""),
        ya = $(() => ({ "--chat-font-scale": String(Gs()) })),
        ba = $(() => {
          const e = Ys(Jt.value),
            t = e["--background"];
          return t ? { ...e, background: t } : e;
        }),
        ma = async () => {
          (bs(), (Jt.value = await ms(v.value)));
        },
        b = $(
          () =>
            m.currentConversation ||
            m.conversationList.find((e) => e.conversationID === v.value),
        ),
        Ue = $(() => Qs(b.value || { conversationID: v.value })),
        Re = $(() => {
          var e, t;
          return (
            !!((e = b.value) != null && e.isChannel) ||
            Number((t = b.value) == null ? void 0 : t.conversationType) === 3
          );
        }),
        k = $(() => {
          var e;
          return (
            Number((e = b.value) == null ? void 0 : e.conversationType) === 2 ||
            Re.value
          );
        }),
        Kt = $(() => {
          var e;
          return (
            Number((e = b.value) == null ? void 0 : e.conversationType) === 2 &&
            !Re.value
          );
        }),
        st = $(() => {
          const e = Object.values(se.value || {}).filter(Boolean);
          return e.length
            ? k.value
              ? `${e[e.length - 1]} 正在输入…`
              : I("typing")
            : "";
        }),
        Xt = $(() => {
          if ((zt.value, k.value)) return !1;
          const e = Ke(b.value || {});
          for (const o of r.value || [])
            !(o != null && o.sendID) ||
              T(o) ||
              e.includes(String(o.sendID)) ||
              e.push(String(o.sendID));
          const t = ae.getUserPresence(e);
          if (t === !1) return !1;
          if ((ne.value > 0 && Date.now() - ne.value < dt) || t === !0)
            return !0;
          const s = L.friendList.find((o) => Je(e, o.userID, o.numericID));
          return !!(s != null && s.isOnline);
        }),
        Wt = $(() => {
          if (st.value) return st.value;
          if (Re.value) {
            const e = Number(B.value.memberCount || 0);
            return e > 0 ? `${e} 位订阅者` : "频道";
          }
          if (Kt.value) {
            const e = Number(B.value.memberCount || 0),
              t = Number(B.value.onlineCount || 0);
            return e > 0 && t > 0
              ? `${e} 位成员，${t} 位在线`
              : e > 0
                ? `${e} 位成员`
                : t > 0
                  ? `${t} 位在线`
                  : "";
          }
          return Xt.value ? I("online") : I("offline");
        }),
        D = $(() => {
          var e;
          return String(((e = S.selfInfo) == null ? void 0 : e.userID) || "");
        }),
        T = (e) => D.value && String(e.sendID) === D.value,
        _t = (e) =>
          Number(e == null ? void 0 : e.messageType) === 99 ||
          !!(e != null && e.isRevoked),
        fe = $(() => Number(B.value.myRole || 0) >= 2),
        Mt = $(() => {
          if (!k.value) return "";
          if (Re.value && !fe.value) return "仅管理员可发布内容";
          if (!Re.value && B.value.canSendMessage === !1 && !fe.value)
            return "全员禁言中";
          if (Me.value.isMuted) {
            const e = Me.value.muteEndTime
              ? new Date(Me.value.muteEndTime).getTime()
              : 0;
            if (e && e <= Date.now()) return "";
            if (e > Date.now()) {
              const t = e - Date.now(),
                n = Math.floor(t / 864e5),
                s = Math.floor(t / 36e5),
                o = Math.floor(t / 6e4);
              return n > 0
                ? `您已被禁言，剩余 ${n} 天`
                : s > 0
                  ? `您已被禁言，剩余 ${s} 小时`
                  : `您已被禁言，剩余 ${Math.max(1, o)} 分钟`;
            }
            return "您已被禁言";
          }
          return "";
        }),
        Dt = $(() => !!Mt.value),
        ot = (e = "") => String(e).trim().charAt(0) || "?",
        Gt = [
          "#E17076",
          "#ECA749",
          "#7BC862",
          "#65AADD",
          "#A695E7",
          "#EE7AAE",
          "#6EC9CB",
          "#FAA774",
        ],
        St = (e = "") => {
          const t = [...String(e)].reduce((n, s) => n + s.charCodeAt(0), 0);
          return Gt[t % Gt.length];
        },
        ga = (e) => (e ? js(e).format("HH:mm") : ""),
        Ia = (e = 0) => {
          const t = Number(e || 0);
          return t
            ? t < 1024
              ? `${t} B`
              : t < 1024 * 1024
                ? `${(t / 1024).toFixed(1)} KB`
                : `${(t / 1024 / 1024).toFixed(1)} MB`
            : "";
        },
        wa = () => {
          window.history.length > 1
            ? R.back()
            : R.replace("/tabs/conversation");
        },
        C = async (e) => {
          await (await ea.create({ message: e, duration: 1200 })).present();
        },
        ka = () => {
          var e;
          Re.value
            ? R.push(`/channel/${encodeURIComponent(v.value)}`)
            : Kt.value
              ? R.push(`/group/${encodeURIComponent(v.value)}`)
              : (e = b.value) != null && e.userID
                ? R.push(`/user/${encodeURIComponent(b.value.userID)}`)
                : R.push(`/chat/${encodeURIComponent(v.value)}/setup`);
        },
        Yt = async (e = "voice") => {
          var n, s, o;
          if (k.value) {
            await C(I("singleChatCallOnly"));
            return;
          }
          const t =
            ((n = b.value) == null ? void 0 : n.userID) ||
            ((s = b.value) == null ? void 0 : s.targetUuid) ||
            Ke(b.value || {})[0] ||
            "";
          if (!t) {
            await C(I("startCallFailed"));
            return;
          }
          try {
            (O.bindListeners(),
              await O.startCall({
                targetUserId: t,
                targetName: Ue.value || t,
                targetAvatar:
                  ((o = b.value) == null ? void 0 : o.faceURL) || "",
                mediaType: e === "video" ? "video" : "voice",
              }));
          } catch (a) {
            await C(
              (a == null ? void 0 : a.errMsg) ||
                (a == null ? void 0 : a.message) ||
                I("startCallFailed"),
            );
          }
        },
        _a = () =>
          r.value
            .filter(
              (e) =>
                [2, 3].includes(Number(e.messageType)) &&
                e.mediaUrl &&
                !e.isRevoked,
            )
            .map((e) => ({
              type: Number(e.messageType) === 3 ? "video" : "image",
              url: e.mediaUrl,
              name:
                e.fileName ||
                (Number(e.messageType) === 3
                  ? `video_${e.serverMsgID || e.clientMsgID}.mp4`
                  : `image_${e.serverMsgID || e.clientMsgID}.jpg`),
            })),
        Qt = (e) => {
          const t =
            typeof e == "string" ? e : (e == null ? void 0 : e.mediaUrl) || "";
          if (!t) return;
          const n = _a();
          let s = n.findIndex((o) => o.url === t);
          if (s < 0) {
            const o =
              typeof e == "object" &&
              Number(e == null ? void 0 : e.messageType) === 3;
            (n.push({
              type: o ? "video" : "image",
              url: t,
              name: `media_${Date.now()}.${o ? "mp4" : "jpg"}`,
            }),
              (s = n.length - 1));
          }
          Pe.value = { open: !0, items: n, index: s };
        },
        Zt = () => {
          Pe.value = { open: !1, items: [], index: 0 };
        },
        Ma = () => {
          var e;
          ((x.value = !1),
            R.push({
              path: "/chat/location-picker",
              query: {
                conversationID: v.value,
                userID: ((e = b.value) == null ? void 0 : e.userID) || "",
                groupID: k.value ? v.value : "",
              },
            }));
        },
        Da = (e) => {
          var s, o;
          const t = Number(
              ((s = e == null ? void 0 : e.location) == null
                ? void 0
                : s.latitude) || 0,
            ),
            n = Number(
              ((o = e == null ? void 0 : e.location) == null
                ? void 0
                : o.longitude) || 0,
            );
          (!t && !n) ||
            window.open(
              `https://www.openstreetmap.org/?mlat=${t}&mlon=${n}#map=16/${t}/${n}`,
              "_blank",
              "noopener",
            );
        },
        en = async () => {
          const e = v.value;
          if (e)
            try {
              G.value = await _s(e);
            } catch {
              G.value = null;
            }
        },
        Sa = (e) => {
          const t = oe.value;
          return t ? e.clientMsgID === t || e.serverMsgID === t : !1;
        },
        Ca = async (e) => {
          var n, s;
          await ke();
          const t =
            (s = (n = X.value) == null ? void 0 : n.querySelector) == null
              ? void 0
              : s.call(n, `[data-msg-id="${CSS.escape(String(e))}"]`);
          return t
            ? (t.scrollIntoView({ behavior: "smooth", block: "center" }), !0)
            : !1;
        },
        tn = async (e) => {
          const t = String(e || "");
          if (t) {
            oe.value = t;
            for (let n = 0; n < 12; n += 1) {
              if (
                r.value.some((o) => o.clientMsgID === t || o.serverMsgID === t)
              ) {
                (await Ca(t)) &&
                  (Se && window.clearTimeout(Se),
                  (Se = window.setTimeout(() => {
                    oe.value === t && (oe.value = "");
                  }, 2500)));
                return;
              }
              if (!Y.value) break;
              await wn();
            }
          }
        },
        xa = () => {
          var t;
          const e = (t = G.value) == null ? void 0 : t.messageId;
          e && tn(e);
        },
        Ct = (e) => `hjx_announce_dismiss_${e}`,
        nn = async () => {
          if (!k.value) {
            Q.value = "";
            return;
          }
          const e = v.value;
          try {
            const { list: t } = await Ds(e, { page: 1, pageSize: 1 }),
              n = t == null ? void 0 : t[0];
            if (!(n != null && n.content)) {
              Q.value = "";
              return;
            }
            const s = localStorage.getItem(Ct(e));
            if (s && s === String(n.id || n.content)) {
              Q.value = "";
              return;
            }
            Q.value = n.content;
          } catch {
            Q.value = "";
          }
        },
        Ta = () => {
          k.value &&
            R.push(`/group/${encodeURIComponent(v.value)}/announcement`);
        },
        Ra = () => {
          const e = v.value;
          try {
            localStorage.setItem(Ct(e), String(Q.value || "1"));
          } catch {}
          Q.value = "";
        },
        an = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          if (n && n !== v.value) return;
          const s = String(t.content || t.text || t.announcement || "");
          if (s) {
            try {
              localStorage.removeItem(Ct(v.value));
            } catch {}
            Q.value = s;
            return;
          }
          nn();
        },
        sn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          (n && n !== v.value) || (Q.value = "");
        },
        on = (e) => {
          var a;
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          if (n && n !== v.value) return;
          const s = String(t.msg_id || t.message_id || t.id || ""),
            o =
              ((a = t.content) == null ? void 0 : a.text) ||
              t.text ||
              t.preview ||
              It(
                r.value.find((i) => i.serverMsgID === s || i.clientMsgID === s),
              ) ||
              "[置顶消息]";
          s ? (G.value = { messageId: s, text: String(o) }) : en();
        },
        rn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          (n && n !== v.value) || (G.value = null);
        },
        Ea = async () => {
          try {
            (await $s(v.value), (G.value = null));
          } catch (e) {
            await C((e == null ? void 0 : e.errMsg) || "取消置顶失败");
          }
        },
        Ae = () => {
          var e;
          return ((e = S.selfInfo) == null ? void 0 : e.userID) || "";
        },
        Na = async (e) => {
          const t = Jn(e, { chatName: Ue.value, accountKey: Ae() });
          if (!t) {
            await C("无法收藏该消息");
            return;
          }
          const { added: n } = Kn(Ae(), t);
          await C(I(n ? "addedToFavorites" : "favRemoved"));
        },
        $a = async (e) => {
          var n;
          const t = String(e.serverMsgID || e.clientMsgID || "");
          if (t)
            try {
              (await As(v.value, t),
                (G.value = {
                  messageId: t,
                  text:
                    It(e) ||
                    ((n = e.textElem) == null ? void 0 : n.content) ||
                    "[置顶消息]",
                }),
                await C("已置顶"));
            } catch (s) {
              await C((s == null ? void 0 : s.errMsg) || "置顶失败");
            }
        },
        ln = () => {
          const e = X.value;
          return e ? e.scrollHeight - e.scrollTop - e.clientHeight < 140 : !0;
        },
        pe = async () => {
          await ke();
          const e = X.value;
          (e && (e.scrollTop = e.scrollHeight),
            (Le.value = !1),
            (De.value = 0));
        },
        ja = () => {
          pe();
        },
        it = () => {
          const e = F.value;
          e &&
            ((e.style.height = "auto"),
            (e.style.height = `${Math.min(e.scrollHeight, 120)}px`));
        },
        cn = (e) => {
          const t = new Map();
          for (const n of (e == null ? void 0 : e.reactions) || []) {
            const s = String(n.emoji || "");
            if (!s) continue;
            t.has(s) || t.set(s, { emoji: s, count: 0, mine: !1 });
            const o = t.get(s);
            ((o.count += 1),
              D.value && String(n.userID) === D.value && (o.mine = !0));
          }
          return [...t.values()];
        },
        xt = (e, t, n, s, o) => {
          const a = String(e || "");
          r.value = r.value.map((i) => {
            if (i.serverMsgID !== a && i.clientMsgID !== a) return i;
            const u = [...(i.reactions || [])];
            return n === "remove"
              ? {
                  ...i,
                  reactions: u.filter(
                    (f) => !(String(f.userID) === String(s) && f.emoji === t),
                  ),
                }
              : u.some((f) => String(f.userID) === String(s) && f.emoji === t)
                ? i
                : {
                    ...i,
                    reactions: [
                      ...u,
                      {
                        emoji: t,
                        userID: String(s || ""),
                        userName: String(o || ""),
                      },
                    ],
                  };
          });
        },
        un = async (e, t) => {
          var o;
          const n = String(e.serverMsgID || e.clientMsgID || "");
          if (!n || !t) return;
          const s = (e.reactions || []).some(
            (a) => String(a.userID) === D.value && a.emoji === t,
          );
          try {
            s
              ? (await Ls(v.value, n, t), xt(n, t, "remove", D.value))
              : (await Ps(v.value, n, t),
                xt(
                  n,
                  t,
                  "add",
                  D.value,
                  ((o = S.selfInfo) == null ? void 0 : o.nickname) || "",
                ));
          } catch (a) {
            await C((a == null ? void 0 : a.errMsg) || "表情回复失败");
          }
        },
        dn = $(() => {
          const e = String(Ye.value || "")
              .trim()
              .toLowerCase(),
            t = ye.value.filter((n) => String(n.userID) !== D.value);
          return e
            ? t
                .filter((n) => {
                  const s = String(n.nickname || "").toLowerCase(),
                    o = String(n.userID || "").toLowerCase();
                  return s.includes(e) || o.includes(e);
                })
                .slice(0, 40)
            : t.slice(0, 40);
        }),
        Tt = async () => {
          if (!(!k.value || ye.value.length))
            try {
              ye.value = await Ss(v.value);
            } catch {
              ye.value = [];
            }
        },
        vn = () => {
          if (!k.value) {
            le.value = !1;
            return;
          }
          const e = F.value,
            t = E.value || "",
            n =
              e && typeof e.selectionStart == "number"
                ? e.selectionStart
                : t.length,
            o = t.slice(0, n).match(/(?:^|\s)@([^\s@]*)$/);
          if (!o) {
            ((le.value = !1), (Ye.value = ""), (ce.value = -1));
            return;
          }
          ((ce.value = n - o[1].length - 1),
            (Ye.value = o[1] || ""),
            (le.value = !0),
            Tt());
        },
        rt = (e) => {
          const t = v.value;
          if (t) {
            if (e) {
              (Be || ((Be = !0), Ut(t, !0)),
                me && window.clearTimeout(me),
                (me = window.setTimeout(() => {
                  ((Be = !1), Ut(t, !1), (me = 0));
                }, 2500)));
              return;
            }
            (me && (window.clearTimeout(me), (me = 0)),
              Be && ((Be = !1), Ut(t, !1)));
          }
        },
        La = () => {
          (it(), vn(), gt(), E.value.trim() ? rt(!0) : rt(!1));
        },
        fn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {};
          if (String(t.chat_id || "") !== v.value) return;
          const n = String(t.user_id || t.userId || "");
          if (!n || n === D.value) return;
          const s = String(t.action || "start"),
            o = String(t.user_name || t.userName || "").trim() || n;
          if (
            (s !== "stop" &&
              (Ee(),
              b.value &&
                !Ke(b.value).includes(n) &&
                m.patchConversation(v.value, {
                  userID: b.value.userID || n,
                  targetUuid: b.value.targetUuid || n,
                })),
            s === "stop")
          ) {
            const a = { ...se.value };
            (delete a[n],
              (se.value = a),
              ie[n] && (window.clearTimeout(ie[n]), delete ie[n]));
            return;
          }
          ((se.value = { ...se.value, [n]: o }),
            ie[n] && window.clearTimeout(ie[n]),
            (ie[n] = window.setTimeout(() => {
              const a = { ...se.value };
              (delete a[n], (se.value = a), delete ie[n]);
            }, 8e3)));
        },
        Ie = () => {
          const e = Ke(b.value || {});
          for (const t of r.value || []) {
            if (!t || T(t)) continue;
            const n = String(t.sendID || "").trim();
            n && !e.includes(n) && e.push(n);
          }
          return e;
        },
        Pa = (e) =>
          String(
            (e == null ? void 0 : e.id) ||
              (e == null ? void 0 : e.userId) ||
              "",
          ),
        we = (e, t = []) => {
          if (k.value) return;
          const n = !!e;
          ((ft.value = n), n ? (ne.value = Date.now()) : (ne.value = 0));
          const s = [...Ie(), ...t].filter(Boolean);
          s.length && (ae.setUserPresence(s, n), L.patchFriendOnline(s, n));
        },
        Ee = () => {
          k.value || ((ne.value = Date.now()), (ft.value = !0));
        },
        pn = () => {
          if (k.value) return !1;
          const e = Ie();
          if (!e.length) return null;
          const t = ae.getUserPresence(e);
          if (t !== null) return t;
          const n = L.friendList.find((s) => Je(e, s.userID, s.numericID));
          return n && typeof n.isOnline == "boolean"
            ? n.isOnline
            : ne.value > 0 && Date.now() - ne.value < dt
              ? !0
              : null;
        },
        hn = (e) => {
          const t = Number(e) || 0;
          if (t <= 0) return;
          let n = !1;
          ((r.value = r.value.map((s) =>
            T(s) && Number(s.seq || 0) > 0 && Number(s.seq) <= t
              ? ((!s.isRead || Number(s.status) < 3) && (n = !0),
                { ...s, isRead: !0, status: 3 })
              : s,
          )),
            n && Ee());
        },
        yn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.chatId || "");
          if (n && n !== v.value) return;
          const s = String(t.user_id || t.userId || t.reader_id || "");
          if (s && D.value && s === D.value) return;
          Ee();
          const o = Number(t.msg_seq || t.seq || t.last_read_seq || 0),
            a = String(t.msg_id || t.id || "");
          r.value = r.value.map((i) =>
            T(i)
              ? a && (i.serverMsgID === a || i.clientMsgID === a)
                ? { ...i, isRead: !0, status: 3 }
                : o > 0 && Number(i.seq || 0) > 0 && Number(i.seq) <= o
                  ? { ...i, isRead: !0, status: 3 }
                  : i
              : i,
          );
        },
        bn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = ks(t);
          if (k.value) {
            const a = n.filter((u) => zn(u)).length,
              i = Number(
                (t == null ? void 0 : t.online_count) ??
                  (t == null ? void 0 : t.onlineCount) ??
                  0,
              );
            (a || i || n.length) &&
              (B.value = {
                ...B.value,
                onlineCount: a || i || B.value.onlineCount || 0,
              });
            return;
          }
          const s = Ie();
          if (!s.length) return;
          const o = n.find((a) =>
            Je(
              s,
              Hn(a),
              a == null ? void 0 : a.id,
              a == null ? void 0 : a.userId,
              a == null ? void 0 : a.uuid,
            ),
          );
          o && we(zn(o), [Hn(o), Pa(o)]);
        },
        Ba = () => {
          if (k.value) return;
          const e = pn();
          e === !0 ? we(!0) : e === !1 && we(!1);
        },
        Ne = async () => {
          if (k.value) return;
          if (!Ie().length) {
            const s = (r.value || []).find((o) => o && !T(o) && o.sendID);
            s != null &&
              s.sendID &&
              m.patchConversation(v.value, {
                userID: String(s.sendID),
                targetUuid: String(s.sendID),
              });
          }
          const t = Ie();
          if (!t.length) return;
          const n = pn();
          (n === !0 ? we(!0) : n === !1 && we(!1), gs(t));
          for (const s of t.slice(0, 2))
            try {
              const o = await Is(s);
              if (!o || !Je(Ie(), s, o.userID, o.numericID)) continue;
              const a = [o.userID, o.numericID, s].filter(Boolean);
              if (o.isOnline === !0) {
                we(!0, a);
                break;
              }
              (o.isOnline === !1 &&
                ((ne.value > 0 && Date.now() - ne.value < dt) || we(!1, a)),
                o.userID &&
                  b.value &&
                  m.patchConversation(v.value, {
                    userID: b.value.userID || o.userID,
                    targetUuid: b.value.targetUuid || o.userID,
                    targetId: b.value.targetId || o.numericID || "",
                  }));
            } catch {}
        },
        Rt = async () => {
          var t, n, s;
          const e = v.value;
          if (!(!e || re.value || !r.value.length))
            try {
              const a = ((await Lt(e, { limit: 30 })) || [])
                .map(_e)
                .filter(Boolean);
              if (!a.length) return;
              const i = new Map();
              for (const p of a)
                (i.set(p.clientMsgID, p),
                  p.serverMsgID && i.set(p.serverMsgID, p));
              let u = !1;
              ((r.value = r.value.map((p) => {
                if (!T(p)) return p;
                const _ =
                  i.get(p.clientMsgID) ||
                  (p.serverMsgID ? i.get(p.serverMsgID) : null);
                if (!_) return p;
                const U = Math.max(
                    Number(p.status || 0),
                    Number(_.status || 0),
                  ),
                  H = !!(p.isRead || _.isRead || U >= 3);
                return H === p.isRead && U === Number(p.status || 0)
                  ? p
                  : (H && !p.isRead && (u = !0),
                    { ...p, isRead: H, status: U || p.status });
              })),
                u && Ee());
              const f = Number(
                ((t = b.value) == null ? void 0 : t.peerLastReadSeq) ||
                  ((s = (n = b.value) == null ? void 0 : n._raw) == null
                    ? void 0
                    : s.peer_last_read_seq) ||
                  0,
              );
              f > 0 && hn(f);
            } catch (o) {
              console.warn("[HJX] pull read status failed", o);
            }
        },
        mn = async () => {
          const e = v.value;
          if (e)
            try {
              const t = await Ms(e),
                n = Fn(t || {});
              if (
                ((B.value = {
                  memberCount: Number(
                    n.memberCount ||
                      (t == null ? void 0 : t.member_count) ||
                      (t == null ? void 0 : t.memberCount) ||
                      0,
                  ),
                  onlineCount: Number(
                    (t == null ? void 0 : t.online_count) ||
                      (t == null ? void 0 : t.onlineCount) ||
                      0,
                  ),
                  myRole: Number(n.myRole || 0),
                  canSendMessage: n.canSendMessage !== !1,
                  canSendMedia: n.canSendMedia !== !1,
                  canSendLinks: n.canSendLinks !== !1,
                  canPinMessages: n.canPinMessages !== !1,
                }),
                k.value && D.value)
              ) {
                const s = await On(e, D.value).catch(() => null);
                s && (Me.value = s);
              } else Me.value = { isMuted: !1, muteEndTime: null };
              if (!k.value) {
                Ne();
                const s = Number(
                  (t == null ? void 0 : t.peer_last_read_seq) ||
                    (t == null ? void 0 : t.peerLastReadSeq) ||
                    (t == null ? void 0 : t.other_last_read_seq) ||
                    0,
                );
                s > 0 && hn(s);
              }
            } catch {}
        },
        gn = (e, t) => {
          const s = `@${String(t || e || "").trim() || e} `,
            o = E.value || "",
            a = F.value,
            i =
              a && typeof a.selectionStart == "number"
                ? a.selectionStart
                : o.length;
          let u = ce.value >= 0 ? ce.value : i,
            f = i;
          if (ce.value < 0) ((u = i), (f = i));
          else {
            const p = o.slice(u + 1, i);
            /\s/.test(p) && ((u = i), (f = i));
          }
          ((E.value = `${o.slice(0, u)}${s}${o.slice(f)}`),
            ue.value.includes(String(e)) ||
              (ue.value = [...ue.value, String(e)]),
            (le.value = !1),
            (Ye.value = ""),
            (ce.value = -1),
            ke(() => {
              const p = F.value;
              if (!p) return;
              const _ = u + s.length;
              (p.focus(), p.setSelectionRange(_, _), it());
            }),
            gt());
        },
        Ua = (e) => {
          gn(e.userID, e.nickname || e.userID);
        },
        Aa = async () => {
          await Tt();
          const e = F.value,
            t = E.value || "",
            n =
              e && typeof e.selectionStart == "number"
                ? e.selectionStart
                : t.length;
          ((E.value = `${t.slice(0, n)}@${t.slice(n)}`),
            (ce.value = n),
            ke(() => {
              const s = F.value;
              if (s) {
                const o = n + 1;
                (s.focus(), s.setSelectionRange(o, o));
              }
              (vn(), it());
            }),
            gt());
        },
        In = (e) => {
          const t = (e == null ? void 0 : e.detail) || {};
          if (String(t.chat_id || "") !== v.value) return;
          const n = String(t.action || "add");
          xt(
            t.msg_id || t.id,
            String(t.emoji || ""),
            n === "remove" ? "remove" : "add",
            t.user_id || t.userId,
            t.user_name || t.userName || "",
          );
        },
        qa = async () => {
          var t, n;
          const e = v.value;
          if (e) {
            ((re.value = !0), (Y.value = !0));
            try {
              const o = ((await Lt(e, { limit: 50 })) || [])
                .map(_e)
                .filter(Boolean);
              (o.sort((i, u) => (i.sendTime || 0) - (u.sendTime || 0)),
                (r.value = o),
                (Y.value = o.length >= 50),
                await m.markConversationRead({
                  conversationID: e,
                  unreadCount: 1,
                }));
              const a = Math.max(0, ...o.map((i) => Number(i.seq || 0)));
              if ((a && Pt(e, a).catch(() => {}), !k.value)) {
                const i = o.filter((f) => f && !T(f) && f.sendID),
                  u = i[i.length - 1];
                (u != null &&
                  u.sendID &&
                  (m.patchConversation(e, {
                    userID:
                      ((t = b.value) == null ? void 0 : t.userID) ||
                      String(u.sendID),
                    targetUuid:
                      ((n = b.value) == null ? void 0 : n.targetUuid) ||
                      String(u.sendID),
                  }),
                  Date.now() - Number(u.sendTime || 0) < dt && Ee()),
                  Ne());
              }
              oe.value || (await pe());
            } catch (s) {
              console.warn("[HJX] load messages failed", s);
            } finally {
              re.value = !1;
            }
          }
        },
        wn = async () => {
          const e = v.value;
          if (!e || Qe || !Y.value) return;
          const t = Math.min(
            ...r.value.map((a) => Number(a.seq || 0)).filter((a) => a > 0),
          );
          if (!Number.isFinite(t) || t <= 1) {
            Y.value = !1;
            return;
          }
          ((Qe = !0), (pt.value = !0));
          const n = X.value,
            s = (n == null ? void 0 : n.scrollHeight) || 0,
            o = (n == null ? void 0 : n.scrollTop) || 0;
          try {
            const i = ((await Lt(e, { beforeSeq: t, limit: 50 })) || [])
              .map(_e)
              .filter(Boolean);
            if (
              (i.sort((p, _) => (p.sendTime || 0) - (_.sendTime || 0)),
              !i.length)
            ) {
              Y.value = !1;
              return;
            }
            const u = new Set(r.value.map((p) => p.clientMsgID)),
              f = i.filter((p) => !u.has(p.clientMsgID));
            if (!f.length) {
              Y.value = !1;
              return;
            }
            ((r.value = [...f, ...r.value]),
              (Y.value = i.length >= 50),
              await ke(),
              n && (n.scrollTop = o + (n.scrollHeight - s)));
          } catch (a) {
            console.warn("[HJX] load older messages failed", a);
          } finally {
            ((pt.value = !1), (Qe = !1));
          }
        },
        Fa = () => {
          const e = X.value;
          e &&
            (ln() ? ((Le.value = !1), (De.value = 0)) : (Le.value = !0),
            !(Qe || !Y.value) && e.scrollTop <= 48 && wn());
        },
        kn = async (e = [], { scroll: t = !0 } = {}) => {
          var o, a;
          if (!e.length) return 0;
          const n = new Map();
          for (const i of r.value)
            (n.set(i.clientMsgID, i), i.serverMsgID && n.set(i.serverMsgID, i));
          let s = 0;
          for (const i of e) {
            if (!i) continue;
            const u =
              n.get(i.clientMsgID) ||
              (i.serverMsgID ? n.get(i.serverMsgID) : null);
            if (u) {
              Object.assign(u, {
                isRead: u.isRead || i.isRead,
                status: Math.max(Number(u.status || 0), Number(i.status || 0)),
                isEdited: u.isEdited || i.isEdited,
                isRevoked: u.isRevoked || i.isRevoked,
                textElem:
                  (o = i.textElem) != null && o.content
                    ? i.textElem
                    : u.textElem,
                reactions:
                  (a = i.reactions) != null && a.length
                    ? i.reactions
                    : u.reactions,
                seq: Math.max(Number(u.seq || 0), Number(i.seq || 0)),
              });
              continue;
            }
            (n.set(i.clientMsgID, i),
              i.serverMsgID && n.set(i.serverMsgID, i),
              r.value.push(i),
              (s += 1));
          }
          if (s) {
            r.value = [...r.value].sort(
              (u, f) =>
                Number(u.seq || 0) - Number(f.seq || 0) ||
                (u.sendTime || 0) - (f.sendTime || 0),
            );
            const i = Math.max(0, ...r.value.map((u) => Number(u.seq || 0)));
            (i && Pt(v.value, i).catch(() => {}),
              t && (ln() || s <= 2)
                ? await pe()
                : t && ((Le.value = !0), (De.value += s)));
          } else
            for (const i of e) {
              if (!i || !T(i)) continue;
              const u =
                r.value.find((f) => f.clientMsgID === i.clientMsgID) ||
                (i.serverMsgID
                  ? r.value.find((f) => f.serverMsgID === i.serverMsgID)
                  : null);
              u &&
                ((u.isRead = !!(u.isRead || i.isRead || Number(i.status) >= 3)),
                (u.status = Math.max(
                  Number(u.status || 0),
                  Number(i.status || 0),
                )));
            }
          return s;
        },
        $e = async ({ force: e = !1, expectedSeq: t = 0 } = {}) => {
          const n = v.value;
          if (n && !(re.value && !r.value.length && !e) && !(ht && !e)) {
            ht = !0;
            try {
              let s = Math.max(0, ...r.value.map((a) => Number(a.seq || 0)));
              const o = [150, 400, 900];
              for (let a = 0; a <= o.length; a += 1) {
                const { list: i } = await ws(n, s);
                if (i != null && i.length) {
                  await kn(i, { scroll: !0 });
                  for (const u of i) {
                    const f = Number(u.seq || 0);
                    f > s && (s = f);
                  }
                }
                if (!t || s >= t || a >= o.length) break;
                await new Promise((u) => window.setTimeout(u, o[a]));
              }
            } catch (s) {
              console.warn("[HJX] message sync failed", s);
            } finally {
              ht = !1;
            }
          }
        },
        Oa = async () => {
          await $e({ force: !0 });
        },
        _n = () => {
          (Oa(), Rt(), k.value ? mn() : Ne());
        },
        Mn = () => {
          document.visibilityState === "visible" &&
            ($e({ force: !0 }), Rt(), Ne());
        };
      vt(
        () => {
          const e = Ie(),
            t = L.friendList
              .filter((s) => Je(e, s.userID, s.numericID))
              .map((s) => `${s.userID}:${s.isOnline ? 1 : 0}`)
              .join("|"),
            n = e
              .map((s) => {
                var o;
                return `${s}:${(o = ae.presenceByUserId) != null && o[s] ? 1 : 0}`;
              })
              .join("|");
          return `${t}#${n}`;
        },
        () => {
          Ba();
        },
      );
      const Dn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {};
          if (String(t.chat_id || "") !== String(v.value || "")) return;
          const n = Number(t.last_msg_seq || 0),
            s = Math.max(0, ...r.value.map((o) => Number(o.seq || 0)));
          (n && n <= s) || $e({ force: !0, expectedSeq: n });
        },
        Sn = (e) => {
          const t = v.value,
            n = Number((e == null ? void 0 : e.seq) || 0);
          !t || !n || Pt(t, n).catch(() => {});
        },
        Cn = (e) => {
          const t = e == null ? void 0 : e.detail;
          !t ||
            String(t.conversationID || "") !== String(v.value || "") ||
            (t.sendID &&
              String(t.sendID) !== String(D.value) &&
              (Ee(),
              b.value &&
                !Ke(b.value).includes(String(t.sendID)) &&
                m.patchConversation(v.value, {
                  userID: b.value.userID || String(t.sendID),
                  targetUuid: b.value.targetUuid || String(t.sendID),
                })),
            kn([t], { scroll: !0 }).then(() => {
              (m.markConversationRead({
                conversationID: v.value,
                unreadCount: 1,
              }),
                String(t.sendID) !== String(D.value) && Sn(t));
            }),
            window.setTimeout(() => void $e(), 400));
        },
        xn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {};
          if (String(t.chat_id || "") !== v.value) return;
          const n = String(t.msg_id || t.id || ""),
            s = String(t.revoked_by || t.operator_id || t.user_id || "");
          r.value = r.value.map((o) =>
            o.serverMsgID === n || o.clientMsgID === n
              ? { ...o, isRevoked: !0, ...(s ? { revokedBy: s } : {}) }
              : o,
          );
        },
        Tn = (e) => {
          var a;
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          if (n && n !== v.value) return;
          const s = String(t.msg_id || t.id || t.serverMsgID || "");
          if (!s) return;
          const o =
            ((a = t.content) == null ? void 0 : a.text) ||
            t.text ||
            (typeof t.content == "string" ? t.content : "") ||
            "";
          r.value = r.value.map((i) => {
            var u;
            return i.serverMsgID !== s && i.clientMsgID !== s
              ? i
              : {
                  ...i,
                  isEdited: !0,
                  textElem: {
                    ...(i.textElem || {}),
                    content:
                      o ||
                      ((u = i.textElem) == null ? void 0 : u.content) ||
                      "",
                  },
                };
          });
        },
        qe = new Map(),
        Et = (e) => {
          const t = String(e || ""),
            n = qe.get(t);
          n && (window.clearInterval(n), qe.delete(t));
        },
        Rn = () => {
          (qe.forEach((e) => window.clearInterval(e)), qe.clear());
        },
        Nt = (e) =>
          !!(e != null && e.burnAfterRead) &&
          !!(e != null && e.burnLocked) &&
          !T(e) &&
          !(e != null && e.isRevoked),
        za = async (e) => {
          const t = String(e || "");
          Et(t);
          const n = r.value.find(
            (o) => o.clientMsgID === t || o.serverMsgID === t,
          );
          r.value = r.value.filter(
            (o) => o.clientMsgID !== t && o.serverMsgID !== t,
          );
          const s = (n == null ? void 0 : n.serverMsgID) || t;
          s && v.value && (await Vn(v.value, s).catch(() => {}));
        },
        Ha = (e, t) => {
          const n = String(e || "");
          Et(n);
          let s = Math.max(1, Number(t) || 10);
          ((r.value = r.value.map((o) =>
            o.clientMsgID === n || o.serverMsgID === n
              ? { ...o, burnLocked: !1, burnCountdownSeconds: s }
              : o,
          )),
            qe.set(
              n,
              window.setInterval(() => {
                if (((s -= 1), s <= 0)) {
                  za(n);
                  return;
                }
                r.value = r.value.map((o) =>
                  o.clientMsgID === n || o.serverMsgID === n
                    ? { ...o, burnCountdownSeconds: s }
                    : o,
                );
              }, 1e3),
            ));
        },
        Va = (e) => {
          if (!Nt(e)) return;
          const t =
            Number(e.burnAfterSeconds) > 0 ? Number(e.burnAfterSeconds) : 10;
          (Ha(e.clientMsgID || e.serverMsgID, t), Sn(e));
        },
        En = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || "");
          if (n && n !== v.value) return;
          const s = String(t.msg_id || t.id || t.serverMsgID || "");
          s &&
            (Et(s),
            (r.value = r.value.filter(
              (o) => o.serverMsgID !== s && o.clientMsgID !== s,
            )));
        },
        Nn = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.conversationID || t.id || "");
          (n && n !== v.value) ||
            (Rn(), (r.value = []), (Y.value = !1), (G.value = null));
        },
        $n = (e) => {
          const t = (e == null ? void 0 : e.detail) || {},
            n = String(t.chat_id || t.id || t.conversationID || "");
          if (n && n !== v.value) return;
          const s = Fn(t);
          ((B.value = {
            ...B.value,
            myRole: Number(s.myRole || B.value.myRole || 0),
            canSendMessage: s.canSendMessage !== !1,
            canSendMedia: s.canSendMedia !== !1,
            canSendLinks: s.canSendLinks !== !1,
            canPinMessages: s.canPinMessages !== !1,
            memberCount: Number(s.memberCount || B.value.memberCount || 0),
          }),
            D.value &&
              On(v.value, D.value)
                .then((o) => {
                  o && (Me.value = o);
                })
                .catch(() => {}));
        },
        Ja = () => {
          if (!Dt.value) {
            if (k.value && B.value.canSendMedia === !1 && !fe.value) {
              C("当前群禁止发送媒体");
              return;
            }
            ((x.value = !x.value), (w.value = !1));
          }
        },
        Ka = () => {
          ((w.value = !w.value),
            (x.value = !1),
            w.value && P.value === "sticker" && Ln());
        },
        Xa = (e) => {
          ((E.value += e),
            ke(() => {
              var t;
              return (t = F.value) == null ? void 0 : t.focus();
            }));
        },
        jn = [
          { key: "b1", emoji: "😀", packId: "builtin", stickerId: "grin" },
          { key: "b2", emoji: "😂", packId: "builtin", stickerId: "joy" },
          {
            key: "b3",
            emoji: "😍",
            packId: "builtin",
            stickerId: "heart_eyes",
          },
          {
            key: "b4",
            emoji: "🥰",
            packId: "builtin",
            stickerId: "smiling_hearts",
          },
          { key: "b5", emoji: "😎", packId: "builtin", stickerId: "cool" },
          { key: "b6", emoji: "😭", packId: "builtin", stickerId: "sob" },
          { key: "b7", emoji: "👍", packId: "builtin", stickerId: "thumbsup" },
          { key: "b8", emoji: "👏", packId: "builtin", stickerId: "clap" },
          { key: "b9", emoji: "🎉", packId: "builtin", stickerId: "tada" },
          { key: "b10", emoji: "❤️", packId: "builtin", stickerId: "heart" },
          { key: "b11", emoji: "🔥", packId: "builtin", stickerId: "fire" },
          { key: "b12", emoji: "🙏", packId: "builtin", stickerId: "pray" },
        ],
        Wa = () => {
          ((P.value = "sticker"), Ln());
        },
        Ln = async () => {
          if (!(Ge.value || ee.value)) {
            ee.value = !0;
            try {
              const [e, t] = await Promise.all([
                Hs().catch(() => ({ customEmojis: [], installedPackIds: [] })),
                Vs().catch(() => []),
              ]);
              let n = (e.installedPackIds || []).map(String);
              if (!n.length)
                try {
                  const i = localStorage.getItem("installed_sticker_packs");
                  i && (n = JSON.parse(i).map(String));
                } catch {}
              const s = new Set(n),
                o = (e.customEmojis || []).map((i, u) => ({
                  key: `c_${i.id || u}`,
                  url: i.url,
                  packId: "custom",
                  stickerId: i.id || `custom_${u}`,
                  asImage: !0,
                })),
                a = (t || [])
                  .filter((i) => i.isBuiltIn || s.has(String(i.id)))
                  .flatMap((i) =>
                    (i.stickerFiles || [])
                      .slice(0, 24)
                      .map((u, f) => ({
                        key: `p_${i.id}_${f}`,
                        url: u,
                        packId: i.id,
                        stickerId: `${i.id}_${f}`,
                      })),
                  );
              ((te.value = [...o, ...a, ...jn]), (Ge.value = !0));
            } catch {
              te.value = [...jn];
            } finally {
              ee.value = !1;
            }
          }
        },
        Ga = async (e) => {
          var s, o;
          if (!e || J.value) return;
          const t = v.value,
            n = ct();
          ((J.value = !0), (w.value = !1));
          try {
            if (e.asImage && e.url) {
              const f = { media: { url: e.url, mime_type: "image/png" } },
                p = _e({
                  msg_id: n,
                  chat_id: t,
                  sender_uuid: D.value,
                  sender_name:
                    ((s = S.selfInfo) == null ? void 0 : s.nickname) || "",
                  type: 2,
                  content: f,
                  created_at: new Date().toISOString(),
                });
              p &&
                ((p.mediaUrl = e.url), (r.value = [...r.value, p]), await pe());
              const _ =
                (await Xe(
                  await ut({ chatId: t, type: 2, content: f, msgId: n }),
                )) || p;
              (_ &&
                (r.value = r.value.map((U) => (U.clientMsgID === n ? _ : U))),
                m.patchConversation(t, {
                  latestMsg: JSON.stringify({
                    contentType: 102,
                    textElem: { content: "[图片]" },
                  }),
                  latestMsgSendTime: Date.now(),
                }));
              return;
            }
            const a = {
                sticker: {
                  pack_id: e.packId || "builtin",
                  sticker_id: e.stickerId || e.key,
                  url: e.url || "",
                  emoji: e.emoji || "",
                },
              },
              i = _e({
                msg_id: n,
                chat_id: t,
                sender_uuid: D.value,
                sender_name:
                  ((o = S.selfInfo) == null ? void 0 : o.nickname) || "",
                type: 8,
                content: a,
                created_at: new Date().toISOString(),
              });
            i &&
              ((i.sticker = { url: e.url || "", code: e.emoji || "" }),
              (r.value = [...r.value, i]),
              await pe());
            const u =
              (await Xe(
                await ut({ chatId: t, type: 8, content: a, msgId: n }),
              )) || i;
            (u &&
              (r.value = r.value.map((f) => {
                var p, _;
                return f.clientMsgID === n
                  ? {
                      ...u,
                      sticker: {
                        url:
                          ((p = u.sticker) == null ? void 0 : p.url) ||
                          e.url ||
                          "",
                        code:
                          ((_ = u.sticker) == null ? void 0 : _.code) ||
                          e.emoji ||
                          "",
                      },
                    }
                  : f;
              })),
              m.patchConversation(t, {
                latestMsg: JSON.stringify({
                  contentType: 115,
                  textElem: { content: "[贴纸]" },
                }),
                latestMsgSendTime: Date.now(),
              }));
          } catch (a) {
            ((r.value = r.value.filter((i) => i.clientMsgID !== n)),
              await C((a == null ? void 0 : a.errMsg) || "发送失败"));
          } finally {
            J.value = !1;
          }
        },
        $t = (e) => {
          const t =
            e === "image" ? qt.value : e === "video" ? Ft.value : Ot.value;
          t == null || t.click();
        },
        Pn = async (e, t) => {
          var i, u;
          if (!e || J.value) return;
          const n = v.value,
            s = ct(),
            o = t === "image" ? 2 : t === "video" ? 3 : t === "voice" ? 4 : 5,
            a = t;
          J.value = !0;
          try {
            const f = await Js(
                e,
                a,
                t === "voice" ? { duration: Math.max(1, Date.now() - bt) } : {},
              ),
              p =
                (f == null ? void 0 : f.url) ||
                (f == null ? void 0 : f.path) ||
                "";
            if (!p) throw new Error("上传失败");
            const _ =
                t === "file"
                  ? {
                      file: {
                        url: p,
                        name: e.name,
                        size: e.size,
                        mime_type: e.type || "application/octet-stream",
                      },
                    }
                  : t === "voice"
                    ? {
                        voice: {
                          url: p,
                          duration: Math.max(1, Date.now() - bt),
                          size: e.size,
                        },
                      }
                    : { media: { url: p, size: e.size, mime_type: e.type } },
              U = {
                msg_id: s,
                chat_id: n,
                sender_uuid: D.value,
                sender_name:
                  ((i = S.selfInfo) == null ? void 0 : i.nickname) || "",
                sender_avatar:
                  ((u = S.selfInfo) == null ? void 0 : u.faceURL) || "",
                type: o,
                content: _,
                created_at: new Date().toISOString(),
              },
              H = _e(U);
            H &&
              (t !== "file" && (H.mediaUrl = Ks(p)),
              (r.value = [...r.value, H]),
              await pe());
            const Oe =
              (await Xe(
                await ut({ chatId: n, type: o, content: _, msgId: s }),
              )) || H;
            Oe &&
              (r.value = r.value.map((ze) => (ze.clientMsgID === s ? Oe : ze)));
            const lt =
              o === 2
                ? "[图片]"
                : o === 3
                  ? "[视频]"
                  : o === 4
                    ? "[语音]"
                    : o === 5
                      ? `[文件] ${e.name || ""}`.trim()
                      : "";
            m.patchConversation(n, {
              latestMsg: JSON.stringify({
                contentType: Ya(o),
                textElem: { content: lt },
              }),
              latestMsgSendTime: Date.now(),
            });
          } catch (f) {
            await C(
              (f == null ? void 0 : f.errMsg) ||
                (f == null ? void 0 : f.message) ||
                "发送失败",
            );
          } finally {
            ((J.value = !1), (x.value = !1));
          }
        },
        Ya = (e) => {
          const t = Number(e);
          return t === 2
            ? 102
            : t === 3
              ? 104
              : t === 4
                ? 103
                : t === 5
                  ? 105
                  : t === 8
                    ? 115
                    : t === 10
                      ? 108
                      : 101;
        },
        jt = (e, t) => {
          var s;
          const n = (s = e.target.files) == null ? void 0 : s[0];
          ((e.target.value = ""), n && Pn(n, t));
        },
        Qa = async (e) => {
          var o;
          const t = v.value,
            n = ct(),
            s = {
              contact: {
                user_id: e.userID,
                nickname: e.remark || e.nickname || e.userID,
                avatar: e.faceURL || "",
              },
            };
          try {
            const a = _e({
              msg_id: n,
              chat_id: t,
              sender_uuid: D.value,
              sender_name:
                ((o = S.selfInfo) == null ? void 0 : o.nickname) || "",
              type: 10,
              content: s,
              created_at: new Date().toISOString(),
            });
            ((r.value = [...r.value, a]), await pe());
            const i =
              (await Xe(
                await ut({ chatId: t, type: 10, content: s, msgId: n }),
              )) || a;
            i && (r.value = r.value.map((u) => (u.clientMsgID === n ? i : u)));
          } catch (a) {
            ((r.value = r.value.filter((i) => i.clientMsgID !== n)),
              await C((a == null ? void 0 : a.errMsg) || "发送失败"));
          }
        },
        Za = async () => {
          L.friendList.length || (await L.getFriendListByReq().catch(() => {}));
          const e = L.friendList
            .slice(0, 30)
            .map((n) => ({
              text: n.remark || n.nickname || n.userID,
              handler: () => void Qa(n),
            }));
          (e.push({ text: "取消", role: "cancel" }),
            await (
              await Bt.create({ header: "发送联系人名片", buttons: e })
            ).present());
        },
        es = async () => {
          var e;
          if (he.value) {
            z == null || z.stop();
            return;
          }
          if (
            !((e = navigator.mediaDevices) != null && e.getUserMedia) ||
            typeof MediaRecorder > "u"
          ) {
            await C("当前浏览器不支持录音");
            return;
          }
          try {
            ((de = await navigator.mediaDevices.getUserMedia({ audio: !0 })),
              (yt = []),
              (z = new MediaRecorder(de)),
              (z.ondataavailable = (t) => {
                var n;
                (n = t.data) != null && n.size && yt.push(t.data);
              }),
              (z.onstop = () => {
                const t = (z == null ? void 0 : z.mimeType) || "audio/webm",
                  n = new Blob(yt, { type: t }),
                  s = new File([n], `voice_${Date.now()}.webm`, { type: t });
                (de == null || de.getTracks().forEach((o) => o.stop()),
                  (he.value = !1),
                  Pn(s, "voice"));
              }),
              (bt = Date.now()),
              z.start(),
              (he.value = !0));
          } catch {
            await C("无法使用麦克风");
          }
        },
        Bn = async (e) => {
          var s;
          if (e.isRevoked) return;
          const t = aa.map((o) => ({ text: o, handler: () => void un(e, o) }));
          (t.push({
            text: "回复",
            handler: () => {
              W.value = e;
            },
          }),
            k.value &&
              !T(e) &&
              t.push({
                text: `@${e.senderNickname || "TA"}`,
                handler: () => {
                  ((ce.value = -1), gn(e.sendID, e.senderNickname || e.sendID));
                },
              }),
            t.push({
              text: "转发",
              handler: () => {
                (Xn([{ ...e, conversationID: e.conversationID || v.value }], {
                  mode: "forward",
                }),
                  R.push("/chat/forward"));
              },
            }),
            t.push({ text: "多选", handler: () => oa(e) }),
            (fe.value || B.value.canPinMessages !== !1) &&
              t.push({ text: "置顶", handler: () => void $a(e) }),
            t.push({
              text: eo(Ae(), e.serverMsgID || e.clientMsgID)
                ? "取消收藏"
                : "收藏",
              handler: () => void Na(e),
            }),
            e.messageType === 1 &&
              (s = e.textElem) != null &&
              s.content &&
              t.push({
                text: "复制",
                handler: () =>
                  navigator.clipboard.writeText(e.textElem.content),
              }),
            T(e) &&
              e.messageType === 1 &&
              e.serverMsgID &&
              t.push({ text: "编辑", handler: () => void os(e) }),
            e.serverMsgID &&
              (await ts(e)) &&
              t.push({
                text: T(e) ? "撤回" : "撤回（管理）",
                role: "destructive",
                handler: () => void ss(e),
              }),
            k.value &&
              fe.value &&
              !T(e) &&
              e.sendID &&
              Number(e.messageType) !== 99 &&
              t.push({ text: "禁言该成员", handler: () => void ns(e) }),
            t.push({
              text: I("delete"),
              role: "destructive",
              handler: () => void Un(e),
            }),
            t.push({ text: "取消", role: "cancel" }),
            await (await Bt.create({ buttons: t })).present());
        },
        ts = async (e) => {
          if (
            !(e != null && e.serverMsgID) ||
            e.isRevoked ||
            Number(e.messageType) === 99
          )
            return !1;
          if (k.value && fe.value) return !0;
          if (!T(e)) return !1;
          const t = await Os().catch(() => ({})),
            n = Number((t == null ? void 0 : t.revokeMessageMinutes) ?? 2) || 2;
          return (Date.now() - Number(e.sendTime || 0)) / 6e4 < n;
        },
        ns = async (e) => {
          const t = String((e == null ? void 0 : e.sendID) || "");
          if (!t || !fe.value) return;
          await (
            await Bt.create({
              header: `禁言 ${e.senderNickname || t}`,
              buttons: [
                { text: "10 分钟", handler: () => void Fe(t, 10) },
                { text: "1 小时", handler: () => void Fe(t, 60) },
                { text: "12 小时", handler: () => void Fe(t, 12 * 60) },
                { text: "1 天", handler: () => void Fe(t, 24 * 60) },
                { text: "永久", handler: () => void Fe(t, 0) },
                { text: "解除禁言", handler: () => void as(t) },
                { text: I("cancel"), role: "cancel" },
              ],
            })
          ).present();
        },
        Fe = async (e, t) => {
          try {
            (await Xs(v.value, e, t <= 0 ? 0 : t),
              await C(t <= 0 ? "已永久禁言" : "已禁言"));
          } catch (n) {
            await C(
              (n == null ? void 0 : n.errMsg) ||
                (n == null ? void 0 : n.message) ||
                "禁言失败",
            );
          }
        },
        as = async (e) => {
          try {
            (await Ws(v.value, e), await C("已解除禁言"));
          } catch (t) {
            await C(
              (t == null ? void 0 : t.errMsg) ||
                (t == null ? void 0 : t.message) ||
                "操作失败",
            );
          }
        },
        Un = async (e) => {
          var n;
          const t = String(e.serverMsgID || e.clientMsgID || "");
          if (t) {
            try {
              await Vn(v.value, t);
            } catch (s) {
              console.warn("[HJX] deleteMessageForMe failed", s);
            }
            ((r.value = r.value.filter(
              (s) => s.clientMsgID !== e.clientMsgID && s.serverMsgID !== t,
            )),
              ((n = W.value) == null ? void 0 : n.clientMsgID) ===
                e.clientMsgID && (W.value = null));
          }
        },
        An = (e) => {
          var n;
          if (!(e != null && e.isRevoked)) return "";
          const t = String(
            e.revokedBy || ((n = e._raw) == null ? void 0 : n.revoked_by) || "",
          );
          return t && D.value && t === D.value
            ? "你撤回了一条消息"
            : t && e.sendID && t !== String(e.sendID)
              ? "管理员撤回了一条消息"
              : T(e)
                ? "你撤回了一条消息"
                : "消息已撤回";
        },
        ss = async (e) => {
          try {
            (await zs(v.value, e.serverMsgID),
              (r.value = r.value.map((t) =>
                t.clientMsgID === e.clientMsgID
                  ? { ...t, isRevoked: !0, revokedBy: D.value }
                  : t,
              )));
          } catch (t) {
            await C((t == null ? void 0 : t.errMsg) || "撤回失败");
          }
        },
        os = async (e) => {
          var n;
          await (
            await qs.create({
              header: "编辑消息",
              inputs: [
                {
                  name: "text",
                  type: "textarea",
                  value: ((n = e.textElem) == null ? void 0 : n.content) || "",
                },
              ],
              buttons: [
                { text: "取消", role: "cancel" },
                {
                  text: "保存",
                  handler: async ({ text: s }) => {
                    const o = String(s || "").trim();
                    if (!o) return !1;
                    (await Fs(v.value, e.serverMsgID, o),
                      (r.value = r.value.map((a) =>
                        a.clientMsgID === e.clientMsgID
                          ? { ...a, textElem: { content: o }, isEdited: !0 }
                          : a,
                      )));
                  },
                },
              ],
            })
          ).present();
        },
        qn = async () => {
          var u, f;
          const e = E.value.trim(),
            t = v.value;
          if (!e || !t || J.value) return;
          if (Dt.value) {
            await C(Mt.value || "当前无法发送");
            return;
          }
          if (
            k.value &&
            B.value.canSendLinks === !1 &&
            !fe.value &&
            Vt(e).length
          ) {
            await C("当前群禁止发送链接");
            return;
          }
          J.value = !0;
          const n = ct(),
            s = Bs(W.value),
            o = ue.value.filter((p) => {
              const _ = ye.value.find((H) => String(H.userID) === String(p)),
                U = (_ == null ? void 0 : _.nickname) || p;
              return !!p && e.includes(`@${U}`);
            }),
            a = o.length ? [...o] : void 0;
          ((ue.value = []), (le.value = !1));
          const i = {
            clientMsgID: n,
            serverMsgID: n,
            conversationID: t,
            sendID: D.value,
            senderNickname:
              ((u = S.selfInfo) == null ? void 0 : u.nickname) || "",
            senderFaceUrl:
              ((f = S.selfInfo) == null ? void 0 : f.faceURL) || "",
            contentType: 101,
            messageType: 1,
            textElem: { content: e },
            replyTo: s
              ? {
                  msgID: s.msg_id,
                  senderID: s.sender_id,
                  senderName: s.sender_name,
                  content: s.content,
                }
              : null,
            mentions: a || [],
            reactions: [],
            sendTime: Date.now(),
            status: 1,
            _hejiaxin: !0,
          };
          ((r.value = [...r.value, i]),
            (E.value = ""),
            (W.value = null),
            et(t, ""),
            rt(!1),
            F.value && (F.value.style.height = "40px"),
            await pe());
          try {
            const p = await Us({
                chatId: t,
                text: e,
                msgId: n,
                replyTo: s,
                mentions: a,
              }),
              _ = (await Xe(p)) || i;
            ((r.value = r.value.map((U) =>
              U.clientMsgID === n
                ? { ..._, status: _.status || 2, isRead: !1 }
                : U,
            )),
              m.patchConversation(t, {
                latestMsg: JSON.stringify({
                  contentType: 101,
                  textElem: { content: e },
                }),
                latestMsgSendTime: Date.now(),
                draftText: "",
                draftTextTime: 0,
              }),
              window.setTimeout(() => void $e(), 300));
          } catch (p) {
            (console.warn("[HJX] send failed", p),
              (r.value = r.value.filter((_) => _.clientMsgID !== n)),
              (E.value = e),
              (ue.value = a || []),
              et(t, e));
          } finally {
            J.value = !1;
          }
        };
      return (
        vs(async () => {
          const e = v.value;
          (!m.currentConversation && b.value
            ? m.setCurrentConversation(b.value)
            : m.currentConversation ||
              m.setCurrentConversation({
                conversationID: e,
                showName: e,
                conversationType: 1,
                _hejiaxin: !0,
              }),
            await ma(),
            (E.value = sa(e)),
            E.value &&
              m.patchConversation(e, {
                draftText: JSON.stringify({ text: E.value }),
                draftTextTime: Date.now(),
              }),
            (ye.value = []),
            (ue.value = []),
            (le.value = !1),
            (se.value = {}),
            fs(e),
            Ce && window.clearInterval(Ce),
            (Ce = window.setInterval(() => {
              ((zt.value += 1), Ne());
            }, 8e3)),
            xe && window.clearInterval(xe));
          let t = 0;
          ((xe = window.setInterval(() => {
            ($e(), (t += 1), t % 2 === 0 && Rt());
          }, 2e3)),
            Ne(),
            document.addEventListener("visibilitychange", Mn),
            window.addEventListener("hjx:chat_seq_bump", Dn),
            window.addEventListener("hjx:new_message", Cn),
            window.addEventListener("hjx:message_revoked", xn),
            window.addEventListener("hjx:message_edited", Tn),
            window.addEventListener("hjx:message_burned", En),
            window.addEventListener("hjx:chat_history_cleared", Nn),
            window.addEventListener("hjx:chat_permissions_updated", $n),
            window.addEventListener("hjx:reaction", In),
            window.addEventListener("hjx:typing", fn),
            window.addEventListener("hjx:read_receipt", yn),
            window.addEventListener("hjx:online_status", bn),
            window.addEventListener("hjx:ws_connected", _n),
            window.addEventListener("hjx:chat_announcement", an),
            window.addEventListener("hjx:chat_announcement_deleted", sn),
            window.addEventListener("hjx:message_pinned", on),
            window.addEventListener("hjx:message_unpinned", rn),
            await S.getSelfInfoByReq().catch(() => {}),
            (oe.value = String(j.query.focusMsgID || oe.value || "")),
            await Promise.all([
              qa(),
              en(),
              mn(),
              nn(),
              k.value ? Tt() : Promise.resolve(),
            ]),
            oe.value && (await tn(oe.value)),
            ke(() => it()));
        }),
        ps(() => {
          (et(v.value, E.value),
            rt(!1),
            (ft.value = !1),
            (ne.value = 0),
            Ce && (window.clearInterval(Ce), (Ce = 0)),
            xe && (window.clearInterval(xe), (xe = 0)),
            document.removeEventListener("visibilitychange", Mn),
            window.removeEventListener("hjx:chat_seq_bump", Dn),
            window.removeEventListener("hjx:new_message", Cn),
            window.removeEventListener("hjx:message_revoked", xn),
            window.removeEventListener("hjx:message_edited", Tn),
            window.removeEventListener("hjx:message_burned", En),
            window.removeEventListener("hjx:chat_history_cleared", Nn),
            window.removeEventListener("hjx:chat_permissions_updated", $n),
            window.removeEventListener("hjx:reaction", In),
            window.removeEventListener("hjx:typing", fn),
            window.removeEventListener("hjx:read_receipt", yn),
            window.removeEventListener("hjx:online_status", bn),
            window.removeEventListener("hjx:ws_connected", _n),
            window.removeEventListener("hjx:chat_announcement", an),
            window.removeEventListener("hjx:chat_announcement_deleted", sn),
            window.removeEventListener("hjx:message_pinned", on),
            window.removeEventListener("hjx:message_unpinned", rn),
            Te(),
            Zt(),
            Se && (window.clearTimeout(Se), (Se = 0)),
            Rn(),
            Object.values(ie).forEach((e) => window.clearTimeout(e)),
            (ie = {}),
            be && (window.clearTimeout(be), (be = 0)),
            he.value && (z == null || z.stop()),
            de == null || de.getTracks().forEach((e) => e.stop()));
        }),
        vt(
          () => v.value,
          () => {
            ((ye.value = []),
              (ue.value = []),
              (le.value = !1),
              (se.value = {}));
          },
        ),
        vt(
          () => m.historyClearToken,
          (e) => {
            if (!e) return;
            const t = v.value;
            !t ||
              !String(e).startsWith(`${t}_`) ||
              ((r.value = []), (W.value = null), (G.value = null));
          },
        ),
        (e, t) => (
          l(),
          Qn(
            We(Ns),
            { class: "chat-root", style: Ve(ya.value) },
            {
              default: hs(() => {
                var n, s, o;
                return [
                  d("div", fo, [
                    d(
                      "button",
                      { type: "button", class: "icon-hit", onClick: wa },
                      [A(q, { name: "back", size: 24, color: "#222225" })],
                    ),
                    d(
                      "button",
                      { type: "button", class: "peer-hit", onClick: ka },
                      [
                        d(
                          "div",
                          {
                            class: "peer-avatar",
                            style: Ve({
                              background: St(
                                ((n = b.value) == null ? void 0 : n.userID) ||
                                  v.value,
                              ),
                            }),
                          },
                          [
                            (s = b.value) != null && s.faceURL
                              ? (l(),
                                c(
                                  "img",
                                  { key: 0, src: b.value.faceURL, alt: "" },
                                  null,
                                  8,
                                  po,
                                ))
                              : (l(), c("span", ho, y(ot(Ue.value)), 1)),
                          ],
                          4,
                        ),
                        d("div", yo, [
                          d("div", bo, y(Ue.value), 1),
                          Wt.value
                            ? (l(),
                              c(
                                "div",
                                {
                                  key: 0,
                                  class: Z([
                                    "peer-sub",
                                    {
                                      typing: !!st.value,
                                      online: !st.value && Xt.value,
                                    },
                                  ]),
                                },
                                y(Wt.value),
                                3,
                              ))
                            : M("", !0),
                        ]),
                      ],
                    ),
                    d("div", mo, [
                      k.value
                        ? (l(),
                          c(
                            K,
                            { key: 1 },
                            [
                              d(
                                "button",
                                {
                                  type: "button",
                                  class: "icon-hit",
                                  onClick:
                                    t[2] ||
                                    (t[2] = (a) =>
                                      e.$router.push(
                                        `/chat/${encodeURIComponent(v.value)}/search`,
                                      )),
                                },
                                [
                                  A(q, {
                                    name: "search",
                                    size: 22,
                                    color: "#222225",
                                  }),
                                ],
                              ),
                              d(
                                "button",
                                {
                                  type: "button",
                                  class: "icon-hit",
                                  onClick:
                                    t[3] ||
                                    (t[3] = (a) =>
                                      e.$router.push(
                                        `/chat/${encodeURIComponent(v.value)}/setup`,
                                      )),
                                },
                                [
                                  A(q, {
                                    name: "more",
                                    size: 22,
                                    color: "#222225",
                                  }),
                                ],
                              ),
                            ],
                            64,
                          ))
                        : (l(),
                          c(
                            K,
                            { key: 0 },
                            [
                              d(
                                "button",
                                {
                                  type: "button",
                                  class: "icon-hit",
                                  "aria-label": We(I)("videoCall"),
                                  onClick: t[0] || (t[0] = (a) => Yt("video")),
                                },
                                [
                                  A(q, {
                                    name: "videocamOutline",
                                    size: 24,
                                    color: "#222225",
                                  }),
                                ],
                                8,
                                go,
                              ),
                              d(
                                "button",
                                {
                                  type: "button",
                                  class: "icon-hit",
                                  "aria-label": We(I)("voiceCall"),
                                  onClick: t[1] || (t[1] = (a) => Yt("voice")),
                                },
                                [
                                  A(q, {
                                    name: "callOutline",
                                    size: 22,
                                    color: "#222225",
                                  }),
                                ],
                                8,
                                Io,
                              ),
                            ],
                            64,
                          )),
                    ]),
                  ]),
                  G.value
                    ? (l(),
                      c("div", { key: 0, class: "pin-bar", onClick: xa }, [
                        d("div", wo, [
                          t[14] ||
                            (t[14] = d(
                              "div",
                              { class: "pin-label" },
                              "置顶",
                              -1,
                            )),
                          d("div", ko, y(G.value.text), 1),
                        ]),
                        d(
                          "button",
                          {
                            type: "button",
                            class: "pin-close",
                            onClick: V(Ea, ["stop"]),
                          },
                          "×",
                        ),
                      ]))
                    : M("", !0),
                  Q.value
                    ? (l(),
                      c(
                        "div",
                        { key: 1, class: "announce-banner", onClick: Ta },
                        [
                          t[15] ||
                            (t[15] = d(
                              "div",
                              { class: "announce-title" },
                              "群公告",
                              -1,
                            )),
                          d("div", _o, y(Q.value), 1),
                          d(
                            "button",
                            {
                              type: "button",
                              class: "announce-close",
                              onClick: V(Ra, ["stop"]),
                            },
                            " × ",
                          ),
                        ],
                      ))
                    : M("", !0),
                  d(
                    "div",
                    {
                      class: "msg-scroll",
                      ref_key: "scrollRef",
                      ref: X,
                      style: Ve(ba.value),
                      onScrollPassive: Fa,
                    },
                    [
                      pt.value
                        ? (l(), c("div", Mo, "加载更早消息…"))
                        : !Y.value && r.value.length
                          ? (l(), c("div", Do, " 没有更多消息 "))
                          : M("", !0),
                      re.value && !r.value.length
                        ? (l(), c("div", So, y(We(I)("loading")), 1))
                        : M("", !0),
                      (l(!0),
                      c(
                        K,
                        null,
                        je(r.value, (a) => {
                          var i, u, f, p, _, U, H, Oe, lt, ze;
                          return (
                            l(),
                            c(
                              "div",
                              {
                                key: a.clientMsgID,
                                class: Z([
                                  "msg-row",
                                  {
                                    mine: T(a),
                                    system: _t(a),
                                    selecting: ve.value,
                                    selected: wt(a),
                                    focus: Sa(a),
                                  },
                                ]),
                                "data-msg-id": a.serverMsgID || a.clientMsgID,
                                onClick: (N) => ia(a),
                              },
                              [
                                ve.value && !_t(a)
                                  ? (l(),
                                    c(
                                      "button",
                                      {
                                        key: 0,
                                        type: "button",
                                        class: Z([
                                          "select-check",
                                          { on: wt(a) },
                                        ]),
                                        onClick: V((N) => kt(a), ["stop"]),
                                      },
                                      y(wt(a) ? "✓" : ""),
                                      11,
                                      xo,
                                    ))
                                  : M("", !0),
                                _t(a)
                                  ? (l(),
                                    c(
                                      "div",
                                      To,
                                      y(
                                        a.isRevoked
                                          ? An(a)
                                          : ((i = a.textElem) == null
                                              ? void 0
                                              : i.content) || "",
                                      ),
                                      1,
                                    ))
                                  : (l(),
                                    c(
                                      K,
                                      { key: 2 },
                                      [
                                        T(a)
                                          ? M("", !0)
                                          : (l(),
                                            c(
                                              "div",
                                              {
                                                key: 0,
                                                class: "msg-avatar",
                                                style: Ve({
                                                  background: St(a.sendID),
                                                }),
                                              },
                                              [
                                                a.senderFaceUrl
                                                  ? (l(),
                                                    c(
                                                      "img",
                                                      {
                                                        key: 0,
                                                        src: a.senderFaceUrl,
                                                        alt: "",
                                                      },
                                                      null,
                                                      8,
                                                      Ro,
                                                    ))
                                                  : (l(),
                                                    c(
                                                      "span",
                                                      Eo,
                                                      y(
                                                        ot(
                                                          a.senderNickname ||
                                                            a.sendID,
                                                        ),
                                                      ),
                                                      1,
                                                    )),
                                              ],
                                              4,
                                            )),
                                        d("div", No, [
                                          !T(a) && k.value
                                            ? (l(),
                                              c(
                                                "div",
                                                $o,
                                                y(a.senderNickname || a.sendID),
                                                1,
                                              ))
                                            : M("", !0),
                                          d(
                                            "div",
                                            {
                                              class: Z([
                                                "bubble",
                                                {
                                                  media:
                                                    [2, 3].includes(
                                                      a.messageType,
                                                    ) && !Nt(a),
                                                  burn: a.burnAfterRead,
                                                },
                                              ]),
                                              onContextmenu: V(
                                                (N) => !ve.value && Bn(a),
                                                ["prevent"],
                                              ),
                                              onTouchstartPassive: (N) =>
                                                pa(a, N),
                                              onTouchendPassive: ha,
                                            },
                                            [
                                              Nt(a)
                                                ? (l(),
                                                  c(
                                                    "button",
                                                    {
                                                      key: 0,
                                                      type: "button",
                                                      class: "burn-lock",
                                                      onClick: (N) => Va(a),
                                                    },
                                                    [
                                                      ...(t[16] ||
                                                        (t[16] = [
                                                          d(
                                                            "span",
                                                            {
                                                              class: "burn-ico",
                                                            },
                                                            "🔥",
                                                            -1,
                                                          ),
                                                          d(
                                                            "span",
                                                            null,
                                                            "阅后即焚 · 点击查看",
                                                            -1,
                                                          ),
                                                        ])),
                                                    ],
                                                    8,
                                                    Lo,
                                                  ))
                                                : (l(),
                                                  c(
                                                    K,
                                                    { key: 1 },
                                                    [
                                                      a.replyTo && !a.isRevoked
                                                        ? (l(),
                                                          c("div", Po, [
                                                            d(
                                                              "div",
                                                              Bo,
                                                              y(
                                                                a.replyTo
                                                                  .senderName ||
                                                                  "消息",
                                                              ),
                                                              1,
                                                            ),
                                                            d(
                                                              "div",
                                                              Uo,
                                                              y(
                                                                a.replyTo
                                                                  .content,
                                                              ),
                                                              1,
                                                            ),
                                                          ]))
                                                        : M("", !0),
                                                      a.isRevoked
                                                        ? (l(),
                                                          c(
                                                            "span",
                                                            Ao,
                                                            y(An(a)),
                                                            1,
                                                          ))
                                                        : a.messageType === 2
                                                          ? (l(),
                                                            c(
                                                              "img",
                                                              {
                                                                key: 2,
                                                                class:
                                                                  "message-image",
                                                                src: a.mediaUrl,
                                                                alt: "图片",
                                                                onClick: V(
                                                                  (N) => Qt(a),
                                                                  ["stop"],
                                                                ),
                                                              },
                                                              null,
                                                              8,
                                                              qo,
                                                            ))
                                                          : a.messageType === 3
                                                            ? (l(),
                                                              c(
                                                                "video",
                                                                {
                                                                  key: 3,
                                                                  class:
                                                                    "message-video",
                                                                  src: a.mediaUrl,
                                                                  poster:
                                                                    a.thumbnailUrl,
                                                                  playsinline:
                                                                    "",
                                                                  preload:
                                                                    "metadata",
                                                                  onClick: V(
                                                                    (N) =>
                                                                      Qt(a),
                                                                    ["stop"],
                                                                  ),
                                                                },
                                                                null,
                                                                8,
                                                                Fo,
                                                              ))
                                                            : a.messageType ===
                                                                4
                                                              ? (l(),
                                                                c(
                                                                  "audio",
                                                                  {
                                                                    key: 4,
                                                                    class:
                                                                      "message-audio",
                                                                    src: a.mediaUrl,
                                                                    controls:
                                                                      "",
                                                                    preload:
                                                                      "metadata",
                                                                  },
                                                                  null,
                                                                  8,
                                                                  Oo,
                                                                ))
                                                              : a.messageType ===
                                                                  5
                                                                ? (l(),
                                                                  c(
                                                                    "a",
                                                                    {
                                                                      key: 5,
                                                                      class:
                                                                        "file-card",
                                                                      href: a.mediaUrl,
                                                                      target:
                                                                        "_blank",
                                                                      rel: "noopener",
                                                                    },
                                                                    [
                                                                      A(q, {
                                                                        name: "file",
                                                                        size: 28,
                                                                        color:
                                                                          "#6366F1",
                                                                      }),
                                                                      d(
                                                                        "span",
                                                                        null,
                                                                        [
                                                                          d(
                                                                            "b",
                                                                            null,
                                                                            y(
                                                                              a.fileName ||
                                                                                "文件",
                                                                            ),
                                                                            1,
                                                                          ),
                                                                          d(
                                                                            "small",
                                                                            null,
                                                                            y(
                                                                              Ia(
                                                                                a.fileSize,
                                                                              ),
                                                                            ),
                                                                            1,
                                                                          ),
                                                                        ],
                                                                      ),
                                                                    ],
                                                                    8,
                                                                    zo,
                                                                  ))
                                                                : a.messageType ===
                                                                      8 &&
                                                                    (u =
                                                                      a.sticker) !=
                                                                      null &&
                                                                    u.url
                                                                  ? (l(),
                                                                    c(
                                                                      "img",
                                                                      {
                                                                        key: 6,
                                                                        class:
                                                                          "sticker-image",
                                                                        src: a
                                                                          .sticker
                                                                          .url,
                                                                        alt: "贴纸",
                                                                      },
                                                                      null,
                                                                      8,
                                                                      Ho,
                                                                    ))
                                                                  : a.messageType ===
                                                                      8
                                                                    ? (l(),
                                                                      c(
                                                                        "span",
                                                                        Vo,
                                                                        y(
                                                                          ((f =
                                                                            a.sticker) ==
                                                                          null
                                                                            ? void 0
                                                                            : f.code) ||
                                                                            ((p =
                                                                              a.textElem) ==
                                                                            null
                                                                              ? void 0
                                                                              : p.content) ||
                                                                            "🙂",
                                                                        ),
                                                                        1,
                                                                      ))
                                                                    : a.messageType ===
                                                                        10
                                                                      ? (l(),
                                                                        c(
                                                                          "button",
                                                                          {
                                                                            key: 8,
                                                                            type: "button",
                                                                            class:
                                                                              "contact-card",
                                                                            onClick:
                                                                              (
                                                                                N,
                                                                              ) => {
                                                                                var He;
                                                                                return e.$router.push(
                                                                                  `/user/${(He = a.card) == null ? void 0 : He.userID}`,
                                                                                );
                                                                              },
                                                                          },
                                                                          [
                                                                            d(
                                                                              "span",
                                                                              Ko,
                                                                              y(
                                                                                ot(
                                                                                  (_ =
                                                                                    a.card) ==
                                                                                    null
                                                                                    ? void 0
                                                                                    : _.nickname,
                                                                                ),
                                                                              ),
                                                                              1,
                                                                            ),
                                                                            d(
                                                                              "span",
                                                                              null,
                                                                              y(
                                                                                ((U =
                                                                                  a.card) ==
                                                                                null
                                                                                  ? void 0
                                                                                  : U.nickname) ||
                                                                                  ((H =
                                                                                    a.card) ==
                                                                                  null
                                                                                    ? void 0
                                                                                    : H.userID),
                                                                              ),
                                                                              1,
                                                                            ),
                                                                          ],
                                                                          8,
                                                                          Jo,
                                                                        ))
                                                                      : a.messageType ===
                                                                          6
                                                                        ? (l(),
                                                                          c(
                                                                            "button",
                                                                            {
                                                                              key: 9,
                                                                              type: "button",
                                                                              class:
                                                                                "location-card",
                                                                              onClick:
                                                                                (
                                                                                  N,
                                                                                ) =>
                                                                                  Da(
                                                                                    a,
                                                                                  ),
                                                                            },
                                                                            [
                                                                              t[17] ||
                                                                                (t[17] =
                                                                                  d(
                                                                                    "span",
                                                                                    {
                                                                                      class:
                                                                                        "loc-ico",
                                                                                    },
                                                                                    "📍",
                                                                                    -1,
                                                                                  )),
                                                                              d(
                                                                                "span",
                                                                                null,
                                                                                [
                                                                                  d(
                                                                                    "b",
                                                                                    null,
                                                                                    y(
                                                                                      ((Oe =
                                                                                        a.location) ==
                                                                                      null
                                                                                        ? void 0
                                                                                        : Oe.title) ||
                                                                                        "位置",
                                                                                    ),
                                                                                    1,
                                                                                  ),
                                                                                  d(
                                                                                    "small",
                                                                                    null,
                                                                                    y(
                                                                                      ((lt =
                                                                                        a.location) ==
                                                                                      null
                                                                                        ? void 0
                                                                                        : lt.address) ||
                                                                                        "",
                                                                                    ),
                                                                                    1,
                                                                                  ),
                                                                                ],
                                                                              ),
                                                                            ],
                                                                            8,
                                                                            Xo,
                                                                          ))
                                                                        : (l(),
                                                                          c(
                                                                            K,
                                                                            {
                                                                              key: 10,
                                                                            },
                                                                            [
                                                                              d(
                                                                                "span",
                                                                                Wo,
                                                                                y(
                                                                                  ((ze =
                                                                                    a.textElem) ==
                                                                                  null
                                                                                    ? void 0
                                                                                    : ze.content) ||
                                                                                    "[不支持的消息]",
                                                                                ),
                                                                                1,
                                                                              ),
                                                                              (l(
                                                                                !0,
                                                                              ),
                                                                              c(
                                                                                K,
                                                                                null,
                                                                                je(
                                                                                  va(
                                                                                    a,
                                                                                  ),
                                                                                  (
                                                                                    N,
                                                                                    He,
                                                                                  ) => (
                                                                                    l(),
                                                                                    c(
                                                                                      "a",
                                                                                      {
                                                                                        key: `${a.clientMsgID}-link-${He}`,
                                                                                        class:
                                                                                          "link-card",
                                                                                        href: N,
                                                                                        target:
                                                                                          "_blank",
                                                                                        rel: "noopener noreferrer",
                                                                                        onClick:
                                                                                          t[4] ||
                                                                                          (t[4] =
                                                                                            V(() => {}, [
                                                                                              "stop",
                                                                                            ])),
                                                                                      },
                                                                                      [
                                                                                        d(
                                                                                          "span",
                                                                                          Yo,
                                                                                          y(
                                                                                            fa(
                                                                                              N,
                                                                                            ),
                                                                                          ),
                                                                                          1,
                                                                                        ),
                                                                                        d(
                                                                                          "span",
                                                                                          Qo,
                                                                                          y(
                                                                                            N,
                                                                                          ),
                                                                                          1,
                                                                                        ),
                                                                                      ],
                                                                                      8,
                                                                                      Go,
                                                                                    )
                                                                                  ),
                                                                                ),
                                                                                128,
                                                                              )),
                                                                            ],
                                                                            64,
                                                                          )),
                                                      a.isEdited
                                                        ? (l(),
                                                          c(
                                                            "span",
                                                            Zo,
                                                            "已编辑",
                                                          ))
                                                        : M("", !0),
                                                    ],
                                                    64,
                                                  )),
                                              d(
                                                "span",
                                                {
                                                  class: Z([
                                                    "time",
                                                    { mine: T(a) },
                                                  ]),
                                                },
                                                [
                                                  a.burnAfterRead &&
                                                  !a.isRevoked
                                                    ? (l(),
                                                      c(
                                                        "span",
                                                        ei,
                                                        y(
                                                          a.burnCountdownSeconds >
                                                            0
                                                            ? `${a.burnCountdownSeconds}s`
                                                            : "🔥",
                                                        ),
                                                        1,
                                                      ))
                                                    : M("", !0),
                                                  xs(
                                                    " " +
                                                      y(ga(a.sendTime)) +
                                                      " ",
                                                    1,
                                                  ),
                                                  T(a) && !a.isRevoked
                                                    ? (l(),
                                                      c(
                                                        "span",
                                                        {
                                                          key: 1,
                                                          class: Z([
                                                            "receipt",
                                                            {
                                                              read:
                                                                a.isRead ||
                                                                Number(
                                                                  a.status,
                                                                ) >= 3,
                                                            },
                                                          ]),
                                                        },
                                                        y(
                                                          a.isRead ||
                                                            Number(a.status) >=
                                                              3
                                                            ? "✓✓"
                                                            : "✓",
                                                        ),
                                                        3,
                                                      ))
                                                    : M("", !0),
                                                ],
                                                2,
                                              ),
                                            ],
                                            42,
                                            jo,
                                          ),
                                          cn(a).length && !a.isRevoked
                                            ? (l(),
                                              c(
                                                "div",
                                                {
                                                  key: 1,
                                                  class: Z([
                                                    "reaction-row",
                                                    { mine: T(a) },
                                                  ]),
                                                },
                                                [
                                                  (l(!0),
                                                  c(
                                                    K,
                                                    null,
                                                    je(
                                                      cn(a),
                                                      (N) => (
                                                        l(),
                                                        c(
                                                          "button",
                                                          {
                                                            key: N.emoji,
                                                            type: "button",
                                                            class: Z([
                                                              "reaction-chip",
                                                              { mine: N.mine },
                                                            ]),
                                                            onClick: (He) =>
                                                              un(a, N.emoji),
                                                          },
                                                          [
                                                            d(
                                                              "span",
                                                              null,
                                                              y(N.emoji),
                                                              1,
                                                            ),
                                                            N.count > 1
                                                              ? (l(),
                                                                c(
                                                                  "span",
                                                                  ni,
                                                                  y(N.count),
                                                                  1,
                                                                ))
                                                              : M("", !0),
                                                          ],
                                                          10,
                                                          ti,
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                                ],
                                                2,
                                              ))
                                            : M("", !0),
                                        ]),
                                      ],
                                      64,
                                    )),
                              ],
                              10,
                              Co,
                            )
                          );
                        }),
                        128,
                      )),
                    ],
                    36,
                  ),
                  x.value
                    ? (l(),
                      c("div", ai, [
                        d(
                          "button",
                          {
                            type: "button",
                            onClick: t[5] || (t[5] = (a) => $t("image")),
                          },
                          [
                            A(q, { name: "image", size: 25, color: "#6366F1" }),
                            t[18] || (t[18] = d("span", null, "相册", -1)),
                          ],
                        ),
                        d(
                          "button",
                          {
                            type: "button",
                            onClick: t[6] || (t[6] = (a) => $t("video")),
                          },
                          [
                            A(q, { name: "video", size: 25, color: "#6366F1" }),
                            t[19] || (t[19] = d("span", null, "视频", -1)),
                          ],
                        ),
                        d(
                          "button",
                          {
                            type: "button",
                            onClick: t[7] || (t[7] = (a) => $t("file")),
                          },
                          [
                            A(q, { name: "file", size: 25, color: "#6366F1" }),
                            t[20] || (t[20] = d("span", null, "文件", -1)),
                          ],
                        ),
                        d("button", { type: "button", onClick: Za }, [
                          A(q, { name: "person", size: 25, color: "#6366F1" }),
                          t[21] || (t[21] = d("span", null, "名片", -1)),
                        ]),
                        d("button", { type: "button", onClick: Ma }, [
                          A(q, { name: "explore", size: 25, color: "#6366F1" }),
                          t[22] || (t[22] = d("span", null, "位置", -1)),
                        ]),
                      ]))
                    : M("", !0),
                  w.value
                    ? (l(),
                      c("div", si, [
                        d("div", oi, [
                          d(
                            "button",
                            {
                              type: "button",
                              class: Z({ active: P.value === "emoji" }),
                              onClick:
                                t[8] || (t[8] = (a) => (P.value = "emoji")),
                            },
                            " 表情 ",
                            2,
                          ),
                          d(
                            "button",
                            {
                              type: "button",
                              class: Z({ active: P.value === "sticker" }),
                              onClick: Wa,
                            },
                            " 贴纸 ",
                            2,
                          ),
                        ]),
                        P.value === "emoji"
                          ? (l(),
                            c("div", ii, [
                              (l(),
                              c(
                                K,
                                null,
                                je(na, (a) =>
                                  d(
                                    "button",
                                    {
                                      key: a,
                                      type: "button",
                                      onClick: (i) => Xa(a),
                                    },
                                    y(a),
                                    9,
                                    ri,
                                  ),
                                ),
                                64,
                              )),
                            ]))
                          : (l(),
                            c("div", li, [
                              ee.value
                                ? (l(), c("div", ci, "加载中…"))
                                : (l(),
                                  c(
                                    K,
                                    { key: 1 },
                                    [
                                      (l(!0),
                                      c(
                                        K,
                                        null,
                                        je(
                                          te.value,
                                          (a) => (
                                            l(),
                                            c(
                                              "button",
                                              {
                                                key: a.key,
                                                type: "button",
                                                class: "sticker-item",
                                                onClick: (i) => Ga(a),
                                              },
                                              [
                                                a.url
                                                  ? (l(),
                                                    c(
                                                      "img",
                                                      {
                                                        key: 0,
                                                        src: a.url,
                                                        alt: "",
                                                      },
                                                      null,
                                                      8,
                                                      di,
                                                    ))
                                                  : (l(),
                                                    c(
                                                      "span",
                                                      vi,
                                                      y(a.emoji || "🙂"),
                                                      1,
                                                    )),
                                              ],
                                              8,
                                              ui,
                                            )
                                          ),
                                        ),
                                        128,
                                      )),
                                      te.value.length
                                        ? M("", !0)
                                        : (l(), c("div", fi, "暂无贴纸")),
                                    ],
                                    64,
                                  )),
                            ])),
                      ]))
                    : M("", !0),
                  d(
                    "input",
                    {
                      ref_key: "imagePicker",
                      ref: qt,
                      hidden: "",
                      type: "file",
                      accept: "image/*",
                      onChange: t[9] || (t[9] = (a) => jt(a, "image")),
                    },
                    null,
                    544,
                  ),
                  d(
                    "input",
                    {
                      ref_key: "videoPicker",
                      ref: Ft,
                      hidden: "",
                      type: "file",
                      accept: "video/*",
                      onChange: t[10] || (t[10] = (a) => jt(a, "video")),
                    },
                    null,
                    544,
                  ),
                  d(
                    "input",
                    {
                      ref_key: "filePicker",
                      ref: Ot,
                      hidden: "",
                      type: "file",
                      onChange: t[11] || (t[11] = (a) => jt(a, "file")),
                    },
                    null,
                    544,
                  ),
                  W.value
                    ? (l(),
                      c("div", pi, [
                        d("div", hi, [
                          d(
                            "div",
                            yi,
                            " 回复 " + y(W.value.senderNickname || "消息"),
                            1,
                          ),
                          d(
                            "div",
                            bi,
                            y(
                              ((o = W.value.textElem) == null
                                ? void 0
                                : o.content) || It(W.value),
                            ),
                            1,
                          ),
                        ]),
                        d(
                          "button",
                          {
                            type: "button",
                            class: "quote-close",
                            onClick: t[12] || (t[12] = (a) => (W.value = null)),
                          },
                          "×",
                        ),
                      ]))
                    : M("", !0),
                  le.value && k.value
                    ? (l(),
                      c("div", mi, [
                        (l(!0),
                        c(
                          K,
                          null,
                          je(
                            dn.value,
                            (a) => (
                              l(),
                              c(
                                "button",
                                {
                                  key: a.userID,
                                  type: "button",
                                  class: "mention-item",
                                  onClick: (i) => Ua(a),
                                },
                                [
                                  d(
                                    "span",
                                    {
                                      class: "mention-avatar",
                                      style: Ve({ background: St(a.userID) }),
                                    },
                                    [
                                      a.faceURL
                                        ? (l(),
                                          c(
                                            "img",
                                            { key: 0, src: a.faceURL, alt: "" },
                                            null,
                                            8,
                                            Ii,
                                          ))
                                        : (l(),
                                          c(
                                            "span",
                                            wi,
                                            y(ot(a.nickname || a.userID)),
                                            1,
                                          )),
                                    ],
                                    4,
                                  ),
                                  d("span", ki, y(a.nickname || a.userID), 1),
                                ],
                                8,
                                gi,
                              )
                            ),
                          ),
                          128,
                        )),
                        dn.value.length
                          ? M("", !0)
                          : (l(), c("div", _i, "无匹配成员")),
                      ]))
                    : M("", !0),
                  Le.value
                    ? (l(),
                      c(
                        "button",
                        {
                          key: 6,
                          type: "button",
                          class: "scroll-bottom-btn",
                          onClick: ja,
                        },
                        [
                          De.value
                            ? (l(),
                              c(
                                "span",
                                Mi,
                                y(De.value > 99 ? "99+" : De.value),
                                1,
                              ))
                            : (l(), c("span", Di, "↓")),
                        ],
                      ))
                    : M("", !0),
                  A(
                    vo,
                    {
                      open: Pe.value.open,
                      items: Pe.value.items,
                      "start-index": Pe.value.index,
                      onClose: Zt,
                    },
                    null,
                    8,
                    ["open", "items", "start-index"],
                  ),
                  ve.value
                    ? (l(),
                      c("div", Si, [
                        d(
                          "button",
                          { type: "button", class: "sel-cancel", onClick: Te },
                          " 取消 ",
                        ),
                        d("div", Ci, "已选择 " + y(tt.value) + " 条", 1),
                        d("div", xi, [
                          d(
                            "button",
                            {
                              type: "button",
                              class: "sel-btn",
                              disabled: !Ht.value,
                              onClick: ra,
                            },
                            " 转发 ",
                            8,
                            Ti,
                          ),
                          d(
                            "button",
                            {
                              type: "button",
                              class: "sel-btn",
                              disabled: !tt.value,
                              onClick: la,
                            },
                            " 收藏 ",
                            8,
                            Ri,
                          ),
                          d(
                            "button",
                            {
                              type: "button",
                              class: "sel-btn danger",
                              disabled: !tt.value,
                              onClick: ca,
                            },
                            " 删除 ",
                            8,
                            Ei,
                          ),
                        ]),
                      ]))
                    : Dt.value
                      ? (l(), c("div", Ni, [d("div", $i, y(Mt.value), 1)]))
                      : (l(),
                        c("div", ji, [
                          d(
                            "button",
                            {
                              type: "button",
                              class: "circle-btn",
                              onClick: Ja,
                            },
                            [
                              A(q, {
                                name: "attach",
                                size: 22,
                                color: "#111111",
                                class: "attach-rot",
                              }),
                            ],
                          ),
                          k.value
                            ? (l(),
                              c(
                                "button",
                                {
                                  key: 0,
                                  type: "button",
                                  class: "circle-btn mention-btn",
                                  onClick: Aa,
                                },
                                " @ ",
                              ))
                            : M("", !0),
                          d("div", Li, [
                            Ts(
                              d(
                                "textarea",
                                {
                                  "onUpdate:modelValue":
                                    t[13] || (t[13] = (a) => (E.value = a)),
                                  class: "native-input",
                                  rows: "1",
                                  placeholder: "输入消息",
                                  onKeydown: Rs(V(qn, ["exact", "prevent"]), [
                                    "enter",
                                  ]),
                                  onInput: La,
                                  ref_key: "inputRef",
                                  ref: F,
                                },
                                null,
                                40,
                                Pi,
                              ),
                              [[Es, E.value]],
                            ),
                            d(
                              "button",
                              {
                                type: "button",
                                class: "emoji-btn",
                                onClick: Ka,
                              },
                              [
                                A(q, {
                                  name: "emoji",
                                  size: 22,
                                  color: "#8A8A8A",
                                }),
                              ],
                            ),
                          ]),
                          E.value.trim()
                            ? (l(),
                              c(
                                "button",
                                {
                                  key: 1,
                                  type: "button",
                                  class: "send-circle",
                                  disabled: J.value,
                                  onClick: qn,
                                },
                                [
                                  A(q, {
                                    name: "send",
                                    size: 18,
                                    color: "#ffffff",
                                  }),
                                ],
                                8,
                                Bi,
                              ))
                            : (l(),
                              c(
                                "button",
                                {
                                  key: 2,
                                  type: "button",
                                  class: Z([
                                    "circle-btn",
                                    { recording: he.value },
                                  ]),
                                  onClick: es,
                                },
                                [
                                  A(
                                    q,
                                    {
                                      name: he.value ? "stop" : "mic",
                                      size: 22,
                                      color: he.value ? "#fff" : "#111111",
                                    },
                                    null,
                                    8,
                                    ["name", "color"],
                                  ),
                                ],
                                2,
                              )),
                        ])),
                ];
              }),
              _: 1,
            },
            8,
            ["style"],
          )
        )
      );
    },
  },
  qi = ta(Ai, [["__scopeId", "data-v-c7280c7c"]]),
  Ki = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: qi },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  );
export { Wn as E, Ki as H };
