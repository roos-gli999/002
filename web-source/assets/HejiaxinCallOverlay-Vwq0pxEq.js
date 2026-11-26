const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/index-0evPGM2y.js", "assets/index-k4d1X571.css"]),
) => i.map((i) => d[i]);
import {
  p as tt,
  w as y,
  q as et,
  a as e,
  b as i,
  c,
  d as n,
  s as v,
  f as m,
  n as k,
  e as b,
  v as w,
  t as s,
  F as C,
  x as nt,
  j as ot,
  _ as st,
  l as p,
  r as H,
  m as at,
  y as T,
} from "./index-0evPGM2y.js";
import {
  h as x,
  p as it,
  a as A,
  m as R,
  s as ct,
  b as lt,
} from "./ic_live_speaker_on-DdlHbqAz.js";
import { A as _ } from "./AppIcon-dDZGc5Lv.js";
import { a as X, s as F } from "./notifySound-Df_pMQwf.js";
import { _ as rt } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ut = { key: 0, class: "rtc-root" },
  dt = { key: 0, class: "profile" },
  mt = { class: "avatar-ring" },
  pt = { class: "avatar" },
  ft = ["src"],
  gt = { key: 1 },
  vt = { class: "name" },
  _t = { key: 0, class: "provider-tag" },
  ht = { key: 1, class: "err" },
  yt = { key: 1, class: "timer top-timer" },
  kt = { class: "rtc-actions" },
  bt = ["src"],
  wt = ["src"],
  Ct = ["src"],
  xt = ["src"],
  Vt = { class: "ico-circle" },
  Ot = ["src"],
  zt = ["src"],
  It = { class: "ico-circle" },
  Mt = ["src"],
  Pt = { class: "float-avatar" },
  Ht = ["src"],
  Tt = { key: 1 },
  At = { class: "float-meta" },
  Rt = { class: "float-name" },
  Xt = { class: "float-hint" },
  S = 96,
  Y = 128,
  Ft = {
    __name: "HejiaxinCallOverlay",
    setup(St) {
      const { t: u } = at(),
        t = tt(),
        f = H(null),
        V = H(null),
        d = T({ x: 0, y: 0 }),
        D = p(() => ({ left: `${d.x}px`, top: `${d.y}px` })),
        a = T({
          active: !1,
          moved: !1,
          startX: 0,
          startY: 0,
          originX: 0,
          originY: 0,
          pointerId: null,
        }),
        j = p(
          () =>
            t.status === "outgoing" ||
            t.status === "connecting" ||
            t.status === "connected",
        ),
        N = p(
          () =>
            t.isVideo &&
            !t.camOff &&
            (t.status === "outgoing" ||
              t.status === "connecting" ||
              t.status === "connected"),
        ),
        U = p(
          () =>
            !t.isVideo ||
            t.status === "incoming" ||
            t.status === "outgoing" ||
            t.status === "connecting",
        ),
        E = p(() => {
          switch (t.status) {
            case "outgoing":
              return u("waitingVoiceCallHint") || "正在等待对方接听…";
            case "incoming":
              return t.isVideo ? u("inviteVideoCall") : u("inviteVoiceCall");
            case "connecting":
              return u("connecting") || "连接中…";
            case "connected":
              return t.isVideo ? "" : t.formatDuration();
            default:
              return "";
          }
        }),
        L = p(() =>
          t.status === "connected"
            ? t.formatDuration()
            : t.status === "outgoing"
              ? "等待接听"
              : t.status === "connecting"
                ? "连接中"
                : "通话中",
        ),
        O = (o, l) => {
          const r = Math.max(8, window.innerWidth - S - 8),
            g = Math.max(8, window.innerHeight - Y - 8);
          return {
            x: Math.min(r, Math.max(8, o)),
            y: Math.min(g, Math.max(8, l)),
          };
        },
        h = () => {
          const o = O(window.innerWidth - S - 16, window.innerHeight - Y - 120);
          ((d.x = o.x), (d.y = o.y));
        },
        z = async () => {
          if (
            (await ot(),
            t.bindMediaViews({ localView: f.value, remoteView: V.value }),
            t.isVideo &&
              !t.camOff &&
              f.value &&
              (t.status === "outgoing" ||
                t.status === "connecting" ||
                t.status === "connected"))
          )
            try {
              const { setRtcVideoEnabled: o } = await st(
                async () => {
                  const { setRtcVideoEnabled: l } = await import(
                    "./index-0evPGM2y.js"
                  ).then((r) => r.ed);
                  return { setRtcVideoEnabled: l };
                },
                __vite__mapDeps([0, 1]),
              );
              await o(!0, f.value);
            } catch (o) {
              console.warn("[HJX-Call] rebind local video", o);
            }
        };
      (y(
        () => t.visible,
        async (o) => {
          o
            ? (h(),
              await z(),
              (t.status === "incoming" || t.status === "outgoing") && X())
            : F();
        },
      ),
        y(
          () => t.status,
          (o) => {
            ((o === "connected" || o === "idle") && F(),
              (o === "incoming" || o === "outgoing") && X(),
              o === "connected" && z(),
              o === "incoming" && t.expandUi());
          },
        ),
        y(
          () => t.minimized,
          (o) => {
            o && h();
          },
        ));
      const B = () => t.minimizeUi(),
        W = () => void t.accept(),
        $ = () => void t.reject({ reason: "decline" }),
        q = () => void t.cancel(),
        J = () => void t.hangup({ reason: "hangup" }),
        I = () => void t.toggleMute(),
        M = () => void t.toggleCamera(),
        G = () => void t.switchCamera(),
        K = () => void t.toggleSpeaker(),
        Q = (o) => {
          var l, r;
          (o.button != null && o.button !== 0) ||
            ((a.active = !0),
            (a.moved = !1),
            (a.startX = o.clientX),
            (a.startY = o.clientY),
            (a.originX = d.x),
            (a.originY = d.y),
            (a.pointerId = o.pointerId),
            (r = (l = o.currentTarget).setPointerCapture) == null ||
              r.call(l, o.pointerId));
        },
        Z = (o) => {
          if (!a.active) return;
          const l = o.clientX - a.startX,
            r = o.clientY - a.startY;
          (Math.abs(l) > 6 || Math.abs(r) > 6) && (a.moved = !0);
          const g = O(a.originX + l, a.originY + r);
          ((d.x = g.x), (d.y = g.y));
        },
        P = (o) => {
          var l, r;
          if (a.active) {
            a.active = !1;
            try {
              (r = (l = o.currentTarget).releasePointerCapture) == null ||
                r.call(l, a.pointerId);
            } catch {}
            a.moved || t.expandUi();
          }
        };
      return (
        et(() => {
          h();
        }),
        (o, l) =>
          e(t).visible
            ? (i(),
              c("div", ut, [
                n(
                  "div",
                  {
                    class: k(["rtc-overlay", { collapsed: e(t).minimized }]),
                    "aria-hidden": "false",
                  },
                  [
                    j.value && !e(t).minimized
                      ? (i(),
                        c(
                          "button",
                          {
                            key: 0,
                            type: "button",
                            class: "minimize-btn",
                            "aria-label": "缩小为浮窗",
                            onClick: B,
                          },
                          [v(_, { name: "pip", size: 22, color: "#fff" })],
                        ))
                      : m("", !0),
                    N.value && !e(t).minimized
                      ? (i(),
                        c(
                          "button",
                          {
                            key: 1,
                            type: "button",
                            class: "flip-cam-btn",
                            "aria-label": "切换摄像头",
                            onClick: G,
                          },
                          [
                            v(_, {
                              name: "flipCamera",
                              size: 22,
                              color: "#fff",
                            }),
                          ],
                        ))
                      : m("", !0),
                    n(
                      "div",
                      {
                        class: k([
                          "rtc-stage",
                          {
                            video: e(t).isVideo && e(t).status === "connected",
                          },
                        ]),
                      },
                      [
                        b(
                          n(
                            "div",
                            {
                              ref_key: "remoteViewRef",
                              ref: V,
                              class: "remote-video",
                            },
                            null,
                            512,
                          ),
                          [[w, e(t).isVideo && e(t).status === "connected"]],
                        ),
                        b(
                          n(
                            "div",
                            {
                              ref_key: "localViewRef",
                              ref: f,
                              class: "local-video",
                            },
                            null,
                            512,
                          ),
                          [
                            [
                              w,
                              e(t).isVideo &&
                                e(t).status !== "incoming" &&
                                e(t).status !== "idle",
                            ],
                          ],
                        ),
                        U.value
                          ? (i(),
                            c("div", dt, [
                              n("div", mt, [
                                n("div", pt, [
                                  e(t).peerAvatar
                                    ? (i(),
                                      c(
                                        "img",
                                        {
                                          key: 0,
                                          src: e(t).peerAvatar,
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        ft,
                                      ))
                                    : (i(),
                                      c(
                                        "span",
                                        gt,
                                        s((e(t).peerName || "?").slice(0, 1)),
                                        1,
                                      )),
                                ]),
                              ]),
                              n("div", vt, s(e(t).peerName), 1),
                              n(
                                "div",
                                {
                                  class: k([
                                    "hint",
                                    { connected: e(t).status === "connected" },
                                  ]),
                                },
                                s(E.value),
                                3,
                              ),
                              e(t).mediaProviderLabel
                                ? (i(),
                                  c("div", _t, s(e(t).mediaProviderLabel), 1))
                                : m("", !0),
                              e(t).errorText
                                ? (i(), c("div", ht, s(e(t).errorText), 1))
                                : m("", !0),
                            ]))
                          : m("", !0),
                        e(t).status === "connected" && e(t).isVideo
                          ? (i(), c("div", yt, s(e(t).formatDuration()), 1))
                          : m("", !0),
                      ],
                      2,
                    ),
                    n("div", kt, [
                      e(t).status === "incoming"
                        ? (i(),
                          c(
                            C,
                            { key: 0 },
                            [
                              n(
                                "button",
                                { type: "button", class: "act", onClick: $ },
                                [
                                  n(
                                    "img",
                                    { class: "ico-img", src: e(x), alt: "" },
                                    null,
                                    8,
                                    bt,
                                  ),
                                  n("span", null, s(e(u)("reject")), 1),
                                ],
                              ),
                              n(
                                "button",
                                { type: "button", class: "act", onClick: W },
                                [
                                  n(
                                    "img",
                                    { class: "ico-img", src: e(it), alt: "" },
                                    null,
                                    8,
                                    wt,
                                  ),
                                  n("span", null, s(e(u)("accept")), 1),
                                ],
                              ),
                            ],
                            64,
                          ))
                        : e(t).status === "outgoing" ||
                            e(t).status === "connecting"
                          ? (i(),
                            c(
                              C,
                              { key: 1 },
                              [
                                n(
                                  "button",
                                  { type: "button", class: "act", onClick: I },
                                  [
                                    n(
                                      "img",
                                      {
                                        class: "ico-img",
                                        src: e(t).muted ? e(A) : e(R),
                                        alt: "",
                                      },
                                      null,
                                      8,
                                      Ct,
                                    ),
                                    n(
                                      "span",
                                      null,
                                      s(
                                        e(t).muted
                                          ? "取消静音"
                                          : e(u)("microphone"),
                                      ),
                                      1,
                                    ),
                                  ],
                                ),
                                n(
                                  "button",
                                  { type: "button", class: "act", onClick: q },
                                  [
                                    n(
                                      "img",
                                      { class: "ico-img", src: e(x), alt: "" },
                                      null,
                                      8,
                                      xt,
                                    ),
                                    n("span", null, s(e(u)("cancel")), 1),
                                  ],
                                ),
                                e(t).isVideo
                                  ? (i(),
                                    c(
                                      "button",
                                      {
                                        key: 0,
                                        type: "button",
                                        class: "act",
                                        onClick: M,
                                      },
                                      [
                                        n("span", Vt, [
                                          v(
                                            _,
                                            {
                                              name: e(t).camOff
                                                ? "videocamOutline"
                                                : "video",
                                              size: 26,
                                              color: "#fff",
                                            },
                                            null,
                                            8,
                                            ["name"],
                                          ),
                                        ]),
                                        n(
                                          "span",
                                          null,
                                          s(
                                            e(t).camOff
                                              ? "打开摄像头"
                                              : "关闭摄像头",
                                          ),
                                          1,
                                        ),
                                      ],
                                    ))
                                  : m("", !0),
                              ],
                              64,
                            ))
                          : (i(),
                            c(
                              C,
                              { key: 2 },
                              [
                                n(
                                  "button",
                                  { type: "button", class: "act", onClick: I },
                                  [
                                    n(
                                      "img",
                                      {
                                        class: "ico-img",
                                        src: e(t).muted ? e(A) : e(R),
                                        alt: "",
                                      },
                                      null,
                                      8,
                                      Ot,
                                    ),
                                    n(
                                      "span",
                                      null,
                                      s(
                                        e(t).muted
                                          ? "取消静音"
                                          : e(u)("microphone"),
                                      ),
                                      1,
                                    ),
                                  ],
                                ),
                                e(t).isVideo
                                  ? (i(),
                                    c(
                                      "button",
                                      {
                                        key: 1,
                                        type: "button",
                                        class: "act",
                                        onClick: M,
                                      },
                                      [
                                        n("span", It, [
                                          v(
                                            _,
                                            {
                                              name: e(t).camOff
                                                ? "videocamOutline"
                                                : "video",
                                              size: 26,
                                              color: "#fff",
                                            },
                                            null,
                                            8,
                                            ["name"],
                                          ),
                                        ]),
                                        n(
                                          "span",
                                          null,
                                          s(
                                            e(t).camOff
                                              ? "打开摄像头"
                                              : "关闭摄像头",
                                          ),
                                          1,
                                        ),
                                      ],
                                    ))
                                  : (i(),
                                    c(
                                      "button",
                                      {
                                        key: 0,
                                        type: "button",
                                        class: "act",
                                        onClick: K,
                                      },
                                      [
                                        n(
                                          "img",
                                          {
                                            class: "ico-img",
                                            src: e(t).speakerOn ? e(ct) : e(lt),
                                            alt: "",
                                          },
                                          null,
                                          8,
                                          zt,
                                        ),
                                        n(
                                          "span",
                                          null,
                                          s(
                                            e(t).speakerOn
                                              ? "关闭扬声器"
                                              : e(u)("speaker"),
                                          ),
                                          1,
                                        ),
                                      ],
                                    )),
                                n(
                                  "button",
                                  { type: "button", class: "act", onClick: J },
                                  [
                                    n(
                                      "img",
                                      { class: "ico-img", src: e(x), alt: "" },
                                      null,
                                      8,
                                      Mt,
                                    ),
                                    n("span", null, s(e(u)("hangup")), 1),
                                  ],
                                ),
                              ],
                              64,
                            )),
                    ]),
                  ],
                  2,
                ),
                b(
                  n(
                    "div",
                    {
                      class: "rtc-float",
                      style: nt(D.value),
                      onPointerdown: Q,
                      onPointermove: Z,
                      onPointerup: P,
                      onPointercancel: P,
                    },
                    [
                      n("div", Pt, [
                        e(t).peerAvatar
                          ? (i(),
                            c(
                              "img",
                              { key: 0, src: e(t).peerAvatar, alt: "" },
                              null,
                              8,
                              Ht,
                            ))
                          : (i(),
                            c(
                              "span",
                              Tt,
                              s((e(t).peerName || "?").slice(0, 1)),
                              1,
                            )),
                      ]),
                      n("div", At, [
                        n("div", Rt, s(e(t).peerName || "通话中"), 1),
                        n("div", Xt, s(L.value), 1),
                      ]),
                    ],
                    36,
                  ),
                  [[w, e(t).minimized]],
                ),
              ]))
            : m("", !0)
      );
    },
  },
  Et = rt(Ft, [["__scopeId", "data-v-08d761c3"]]);
export { Et as default };
