import {
  u as W,
  w as z,
  R as p,
  o as q,
  a as e,
  b as u,
  c as d,
  d as a,
  e as S,
  v as M,
  t as c,
  f as b,
  n as G,
  F as R,
  r as g,
  g as J,
  h as Q,
  i as y,
  T as k,
  j as X,
  k as Y,
  l as Z,
  m as $,
} from "./index-0evPGM2y.js";
import {
  h as T,
  p as tt,
  m as x,
  a as U,
  s as K,
  b as L,
} from "./ic_live_speaker_on-DdlHbqAz.js";
import { s as D, a as et } from "./notifySound-Df_pMQwf.js";
import { _ as at } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const nt = { key: 0, class: "rtc-overlay" },
  st = { key: 0, class: "profile" },
  ot = { class: "avatar" },
  it = ["src"],
  ct = { key: 1 },
  lt = { class: "name" },
  rt = { class: "hint" },
  ut = { key: 1, class: "timer top-timer" },
  dt = { key: 2, class: "hint audio-duration" },
  pt = { class: "rtc-actions" },
  mt = ["src"],
  vt = ["src"],
  ft = ["src"],
  ht = ["src"],
  gt = ["src"],
  kt = ["src"],
  _t = ["src"],
  yt = ["src"],
  wt = {
    __name: "RtcCallOverlay",
    setup(bt) {
      const { t: o } = $(),
        t = W(),
        C = g(null),
        I = g(null),
        m = g(!0),
        v = g(!0),
        P = g(!0),
        _ = g(!0);
      let l = null;
      const A = Z(() => {
          if (t.errorText) return t.errorText;
          switch (t.status) {
            case p.Outgoing:
              return t.isVideo
                ? o("waitingVideoCallHint")
                : o("waitingVoiceCallHint");
            case p.Incoming:
              return t.isVideo ? o("inviteVideoCall") : o("inviteVoiceCall");
            case p.Connecting:
              return o("connectingEllipsis");
            case p.Connected:
              return t.isVideo ? "" : t.formatDuration();
            default:
              return "";
          }
        }),
        w = async () => {
          if (l) {
            try {
              (l.removeAllListeners(), await l.disconnect(!0));
            } catch {}
            l = null;
          }
        },
        V = (r, s) => {
          !s || !r || r.attach(s);
        },
        F = async () => {
          const r = t.authData.token,
            s = J(t.authData.liveURL);
          if (!s || !r || l) return;
          const i = new Q({ adaptiveStream: !0, dynacast: !0 });
          ((l = i),
            i.on(y.TrackSubscribed, (n) => {
              n.kind === k.Kind.Video
                ? ((_.value = !1), V(n, C.value))
                : n.kind === k.Kind.Audio && n.attach();
            }),
            i.on(y.TrackUnsubscribed, (n) => {
              (n.detach(), n.kind === k.Kind.Video && (_.value = !0));
            }),
            i.on(y.LocalTrackPublished, (n) => {
              var f;
              ((f = n.track) == null ? void 0 : f.kind) === k.Kind.Video &&
                V(n.track, I.value);
            }),
            i.on(y.Disconnected, () => {
              t.onRoomDisconnected();
            }),
            i.on(y.ParticipantDisconnected, () => {
              t.hangup();
            }));
          try {
            (await i.connect(s, r),
              await i.localParticipant.setMicrophoneEnabled(!0),
              t.isVideo && (await i.localParticipant.setCameraEnabled(!0)),
              (m.value = !0),
              (P.value = !!t.isVideo),
              await X(),
              (i.participants || new Map()).forEach((n) => {
                (
                  n.tracks ||
                  new Map([
                    ...(n.audioTracks || new Map()),
                    ...(n.videoTracks || new Map()),
                  ])
                ).forEach((h) => {
                  h.isSubscribed &&
                    h.track &&
                    (h.track.kind === k.Kind.Video
                      ? ((_.value = !1), V(h.track, C.value))
                      : h.track.kind === k.Kind.Audio && h.track.attach());
                });
              }),
              t.onRoomConnected());
          } catch (n) {
            ((t.errorText = Y(n, o("rtcConnectFailed"))),
              await w(),
              await t.hangup());
          }
        };
      z(
        () => [t.visible, t.status, t.authData.token, t.authData.liveURL],
        async ([r, s, i, n]) => {
          if (!r) {
            (D(), await w(), (_.value = !0));
            return;
          }
          (s === p.Outgoing || s === p.Incoming ? et() : D(),
            i && n && s === p.Connecting && !l && (await F()));
        },
      );
      const j = () => void t.accept(),
        B = () => void t.reject(),
        H = () => void t.cancel(),
        N = async () => {
          (await w(), await t.hangup());
        },
        E = async () => {
          ((m.value = !m.value),
            l && (await l.localParticipant.setMicrophoneEnabled(m.value)));
        },
        O = async () => {
          v.value = !v.value;
          try {
            const r = document.querySelectorAll("audio, video.remote-video");
            for (const s of r)
              if (
                ((s.muted = !1),
                (s.volume = v.value ? 1 : 0.35),
                typeof s.setSinkId == "function")
              )
                try {
                  await s.setSinkId("");
                } catch {}
            l &&
              (l.participants || new Map()).forEach((s) => {
                (s.audioTracks || new Map()).forEach((i) => {
                  var f;
                  const n = i.track;
                  if (n)
                    try {
                      (f = n.setVolume) == null ||
                        f.call(n, v.value ? 1 : 0.35);
                    } catch {}
                });
              });
          } catch {}
        };
      return (
        q(() => {
          (D(), w());
        }),
        (r, s) =>
          e(t).visible
            ? (u(),
              d("div", nt, [
                a(
                  "div",
                  {
                    class: G([
                      "rtc-stage",
                      { video: e(t).isVideo && !e(t).isWaiting },
                    ]),
                  },
                  [
                    S(
                      a(
                        "video",
                        {
                          ref_key: "remoteVideoRef",
                          ref: C,
                          class: "remote-video",
                          autoplay: "",
                          playsinline: "",
                        },
                        null,
                        512,
                      ),
                      [[M, e(t).isVideo && !e(t).isWaiting]],
                    ),
                    S(
                      a(
                        "video",
                        {
                          ref_key: "localVideoRef",
                          ref: I,
                          class: "local-video",
                          autoplay: "",
                          playsinline: "",
                          muted: "",
                        },
                        null,
                        512,
                      ),
                      [[M, e(t).isVideo && !e(t).isWaiting]],
                    ),
                    e(t).isWaiting || !e(t).isVideo || _.value
                      ? (u(),
                        d("div", st, [
                          a("div", ot, [
                            e(t).peerFace
                              ? (u(),
                                d(
                                  "img",
                                  { key: 0, src: e(t).peerFace, alt: "" },
                                  null,
                                  8,
                                  it,
                                ))
                              : (u(),
                                d(
                                  "span",
                                  ct,
                                  c((e(t).peerName || "?").slice(0, 1)),
                                  1,
                                )),
                          ]),
                          a("div", lt, c(e(t).peerName), 1),
                          a("div", rt, c(A.value), 1),
                        ]))
                      : b("", !0),
                    e(t).status === "connected" && e(t).isVideo
                      ? (u(), d("div", ut, c(e(t).formatDuration()), 1))
                      : b("", !0),
                    e(t).status === "connected" && !e(t).isVideo
                      ? (u(), d("div", dt, c(e(t).formatDuration()), 1))
                      : b("", !0),
                  ],
                  2,
                ),
                a("div", pt, [
                  e(t).status === "incoming"
                    ? (u(),
                      d(
                        R,
                        { key: 0 },
                        [
                          a(
                            "button",
                            { type: "button", class: "act", onClick: B },
                            [
                              a(
                                "img",
                                { class: "ico-img", src: e(T), alt: "" },
                                null,
                                8,
                                mt,
                              ),
                              a("span", null, c(e(o)("reject")), 1),
                            ],
                          ),
                          a(
                            "button",
                            { type: "button", class: "act", onClick: j },
                            [
                              a(
                                "img",
                                { class: "ico-img", src: e(tt), alt: "" },
                                null,
                                8,
                                vt,
                              ),
                              a("span", null, c(e(o)("accept")), 1),
                            ],
                          ),
                        ],
                        64,
                      ))
                    : e(t).status === "outgoing" || e(t).status === "connecting"
                      ? (u(),
                        d(
                          R,
                          { key: 1 },
                          [
                            a(
                              "button",
                              { type: "button", class: "act", onClick: E },
                              [
                                a(
                                  "img",
                                  {
                                    class: "ico-img",
                                    src: m.value ? e(x) : e(U),
                                    alt: "",
                                  },
                                  null,
                                  8,
                                  ft,
                                ),
                                a("span", null, c(e(o)("microphone")), 1),
                              ],
                            ),
                            a(
                              "button",
                              { type: "button", class: "act", onClick: H },
                              [
                                a(
                                  "img",
                                  { class: "ico-img", src: e(T), alt: "" },
                                  null,
                                  8,
                                  ht,
                                ),
                                a("span", null, c(e(o)("cancel")), 1),
                              ],
                            ),
                            a(
                              "button",
                              { type: "button", class: "act", onClick: O },
                              [
                                a(
                                  "img",
                                  {
                                    class: "ico-img",
                                    src: v.value ? e(K) : e(L),
                                    alt: "",
                                  },
                                  null,
                                  8,
                                  gt,
                                ),
                                a("span", null, c(e(o)("speaker")), 1),
                              ],
                            ),
                          ],
                          64,
                        ))
                      : (u(),
                        d(
                          R,
                          { key: 2 },
                          [
                            a(
                              "button",
                              { type: "button", class: "act", onClick: E },
                              [
                                a(
                                  "img",
                                  {
                                    class: "ico-img",
                                    src: m.value ? e(x) : e(U),
                                    alt: "",
                                  },
                                  null,
                                  8,
                                  kt,
                                ),
                                a("span", null, c(e(o)("microphone")), 1),
                              ],
                            ),
                            a(
                              "button",
                              { type: "button", class: "act", onClick: N },
                              [
                                a(
                                  "img",
                                  { class: "ico-img", src: e(T), alt: "" },
                                  null,
                                  8,
                                  _t,
                                ),
                                a("span", null, c(e(o)("hangup")), 1),
                              ],
                            ),
                            a(
                              "button",
                              { type: "button", class: "act", onClick: O },
                              [
                                a(
                                  "img",
                                  {
                                    class: "ico-img",
                                    src: v.value ? e(K) : e(L),
                                    alt: "",
                                  },
                                  null,
                                  8,
                                  yt,
                                ),
                                a("span", null, c(e(o)("speaker")), 1),
                              ],
                            ),
                          ],
                          64,
                        )),
                ]),
              ]))
            : b("", !0)
      );
    },
  },
  Dt = at(wt, [["__scopeId", "data-v-ee00a390"]]);
export { Dt as default };
