import {
  z as ae,
  w as ne,
  o as se,
  a as n,
  b as u,
  c as d,
  d as o,
  t as i,
  A,
  f,
  F as N,
  B as R,
  n as oe,
  e as V,
  C as T,
  g as ie,
  h as le,
  i as g,
  m as ce,
  l as B,
  r as h,
  I as j,
  y as re,
  T as H,
} from "./index-0evPGM2y.js";
import { u as ue } from "./meeting-3k5xYCU_.js";
import { s as de } from "./forwardDraft-CXTZYrEq.js";
import { _ as ve } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const me = { key: 0, class: "meeting-overlay" },
  pe = { class: "top" },
  be = { class: "title" },
  fe = { class: "sub" },
  he = { key: 0 },
  ye = { class: "stage" },
  ke = ["muted"],
  ge = { key: 1, class: "avatar" },
  we = { class: "name" },
  Me = { key: 0 },
  _e = ["onClick"],
  Se = { key: 0, class: "empty" },
  Ce = { class: "actions" },
  De = { key: 0, class: "sheet" },
  Le = { class: "sheet-hd" },
  Ie = { class: "ops" },
  Pe = ["onClick"],
  Ue = ["onClick"],
  Ee = { key: 1, class: "sheet" },
  Ve = { class: "sheet-hd" },
  Te = { class: "switch-row" },
  xe = { class: "switch-row" },
  He = { class: "switch-row" },
  Oe = { class: "switch-row" },
  $e = {
    __name: "MeetingOverlay",
    setup(Ae) {
      const { t: s } = ce(),
        K = ae(),
        c = ue(),
        _ = h(!0),
        S = h(!0),
        M = h(!1),
        k = h(!1),
        L = h(!1),
        I = h(0),
        w = h([]),
        P = h(!1),
        C = h(!1),
        m = h([]),
        y = re({
          participantCanUnmuteSelf: !0,
          participantCanEnableVideo: !0,
          onlyHostShareScreen: !0,
          joinDisableMicrophone: !0,
        });
      let l = null,
        U = null;
      const x = new Map(),
        z = B(() => (L.value ? s("inProgress") : s("connecting"))),
        F = B(() => {
          const t = I.value,
            a = Math.floor(t / 60),
            r = t % 60;
          return `${String(a).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
        }),
        p = () => {
          var r;
          if (!l) {
            w.value = [];
            return;
          }
          const t = [],
            a = l.localParticipant;
          if (a) {
            const e = [...(a.tracks || a.videoTracks || new Map()).values()],
              b = e.some(
                (v) => v.track && v.kind === H.Kind.Video && !v.isMuted,
              );
            t.push({
              id: a.identity,
              name: a.name || a.identity || s("meLabel"),
              isLocal: !0,
              videoEl: b,
              track:
                (r = e.find((v) => v.track && v.kind === H.Kind.Video)) == null
                  ? void 0
                  : r.track,
            });
          }
          ((l.participants || new Map()).forEach((e) => {
            const v = [
              ...(e.tracks || e.videoTracks || new Map()).values(),
            ].find((D) => D.track && D.kind === H.Kind.Video && !D.isMuted);
            t.push({
              id: e.identity,
              name: e.name || e.identity,
              isLocal: !1,
              videoEl: !!v,
              track: v == null ? void 0 : v.track,
            });
          }),
            t.sort((e, b) => {
              const v = m.value.includes(e.id) ? 0 : 1,
                D = m.value.includes(b.id) ? 0 : 1;
              return v - D;
            }),
            (w.value = t));
        },
        q = (t, a) => {
          if (!t || !(a != null && a.track)) return;
          const r = a.id;
          x.get(r) !== t && (x.set(r, t), a.track.attach(t));
        },
        O = () => {
          U && (clearInterval(U), (U = null));
        },
        E = async () => {
          if (
            (O(),
            x.clear(),
            (w.value = []),
            (L.value = !1),
            (I.value = 0),
            (M.value = !1),
            (k.value = !1),
            (P.value = !1),
            (C.value = !1),
            (m.value = []),
            l)
          ) {
            try {
              await l.disconnect();
            } catch {}
            l = null;
          }
        },
        G = async () => {
          await E();
          const t = c.authData,
            a = ie((t == null ? void 0 : t.liveURL) || "");
          if (!(!a || !(t != null && t.token))) {
            ((l = new le({ adaptiveStream: !0, dynacast: !0 })),
              l.on(g.Connected, () => {
                ((L.value = !0),
                  (I.value = 0),
                  O(),
                  (U = setInterval(() => {
                    I.value += 1;
                  }, 1e3)),
                  p());
              }),
              l.on(g.Disconnected, () => {
                ((L.value = !1), c.closeMeeting());
              }),
              l.on(g.TrackSubscribed, () => p()),
              l.on(g.TrackUnsubscribed, () => p()),
              l.on(g.ParticipantConnected, () => p()),
              l.on(g.ParticipantDisconnected, () => p()),
              l.on(g.LocalTrackPublished, () => p()),
              l.on(g.LocalTrackUnpublished, () => p()),
              await l.connect(a, t.token));
            try {
              (await l.localParticipant.setMicrophoneEnabled(!0),
                await l.localParticipant.setCameraEnabled(!0),
                (_.value = !0),
                (S.value = !0));
            } catch {}
            p();
          }
        },
        J = async () => {
          l &&
            ((_.value = !_.value),
            await l.localParticipant.setMicrophoneEnabled(_.value));
        },
        Q = async () => {
          l &&
            ((S.value = !S.value),
            await l.localParticipant.setCameraEnabled(S.value),
            p());
        },
        W = async () => {
          if (l)
            try {
              (M.value
                ? (await l.localParticipant.setScreenShareEnabled(!1),
                  (M.value = !1))
                : (await l.localParticipant.setScreenShareEnabled(!0),
                  (M.value = !0)),
                p());
            } catch (t) {
              (console.warn("[meeting] screen share failed", t),
                (M.value = !1));
            }
        },
        X = async () => {
          var a;
          const t = (a = c.authData) == null ? void 0 : a.roomID;
          if (t) {
            k.value = !k.value;
            try {
              await j.signalingOperateStream({
                streamType: "audio",
                roomID: t,
                mute: k.value,
                muteAll: !0,
              });
            } catch (r) {
              try {
                await c.updateMeetingInfo({ isMuteAllMicrophone: k.value });
              } catch (e) {
                (console.warn("[meeting] muteAll failed", r || e),
                  (k.value = !k.value));
              }
            }
          }
        },
        Y = async (t) => {
          var r;
          const a = (r = c.authData) == null ? void 0 : r.roomID;
          if (!(!a || !t))
            try {
              await j.signalingOperateStream({
                streamType: "audio",
                roomID: a,
                userID: t,
                mute: !0,
                muteAll: !1,
              });
            } catch (e) {
              try {
                await c.updateMeetingInfo({
                  addDisableMicrophoneUserIDList: [t],
                });
              } catch (b) {
                console.warn("[meeting] muteOne failed", e || b);
              }
            }
        },
        $ = async (t) => {
          if (!t) return;
          const a = m.value.includes(t);
          try {
            (a
              ? (await c.updateMeetingInfo({ reducePinedUserIDList: [t] }),
                (m.value = m.value.filter((r) => r !== t)))
              : (await c.updateMeetingInfo({ addPinedUserIDList: [t] }),
                (m.value = [...m.value, t])),
              p());
          } catch (r) {
            console.warn("[meeting] pin failed", r);
          }
        },
        Z = async () => {
          try {
            (await c.updateMeetingInfo({ ...y }), (C.value = !1));
          } catch (t) {
            console.warn("[meeting] save settings failed", t);
          }
        },
        ee = async () => {
          (await E(), c.closeMeeting());
        },
        te = () => {
          var a;
          const t = (a = c.authData) == null ? void 0 : a.roomID;
          t &&
            (de({
              roomID: t,
              meetingName: c.meetingName || s("videoMeeting"),
              startTime: Math.floor(Date.now() / 1e3),
              duration: 3600,
            }),
            K.push("/chat/forward"));
        };
      return (
        ne(
          () => {
            var t;
            return c.visible && ((t = c.authData) == null ? void 0 : t.token);
          },
          async (t) => {
            t ? await G() : await E();
          },
        ),
        se(() => {
          E();
        }),
        (t, a) => {
          var r;
          return n(c).visible
            ? (u(),
              d("div", me, [
                o("div", pe, [
                  o("div", be, i(n(c).meetingName || n(s)("videoMeeting")), 1),
                  o("div", fe, [
                    A(i(z.value) + " · " + i(F.value) + " ", 1),
                    (r = n(c).authData) != null && r.roomID
                      ? (u(), d("span", he, " · " + i(n(c).authData.roomID), 1))
                      : f("", !0),
                  ]),
                ]),
                o("div", ye, [
                  (u(!0),
                  d(
                    N,
                    null,
                    R(
                      w.value,
                      (e) => (
                        u(),
                        d(
                          "div",
                          {
                            key: e.id,
                            class: oe([
                              "tile",
                              { pinned: m.value.includes(e.id) },
                            ]),
                          },
                          [
                            e.videoEl
                              ? (u(),
                                d(
                                  "video",
                                  {
                                    key: 0,
                                    ref_for: !0,
                                    ref: (b) => q(b, e),
                                    class: "vid",
                                    autoplay: "",
                                    playsinline: "",
                                    muted: e.isLocal,
                                  },
                                  null,
                                  8,
                                  ke,
                                ))
                              : (u(),
                                d(
                                  "div",
                                  ge,
                                  i((e.name || "?").slice(0, 1)),
                                  1,
                                )),
                            o("div", we, [
                              A(
                                i(e.name) +
                                  i(e.isLocal ? n(s)("meSuffix") : "") +
                                  " ",
                                1,
                              ),
                              m.value.includes(e.id)
                                ? (u(), d("span", Me, "📌"))
                                : f("", !0),
                            ]),
                            n(c).isHost && !e.isLocal
                              ? (u(),
                                d(
                                  "button",
                                  {
                                    key: 2,
                                    type: "button",
                                    class: "pin-btn",
                                    onClick: (b) => $(e.id),
                                  },
                                  i(
                                    m.value.includes(e.id)
                                      ? n(s)("unpinMember")
                                      : n(s)("pinMember"),
                                  ),
                                  9,
                                  _e,
                                ))
                              : f("", !0),
                          ],
                          2,
                        )
                      ),
                    ),
                    128,
                  )),
                  w.value.length
                    ? f("", !0)
                    : (u(), d("div", Se, i(n(s)("connectingPlain")), 1)),
                ]),
                o("div", Ce, [
                  o(
                    "button",
                    { type: "button", class: "act", onClick: J },
                    i(_.value ? n(s)("muteMic") : n(s)("unmuteMic")),
                    1,
                  ),
                  o(
                    "button",
                    { type: "button", class: "act hang", onClick: ee },
                    i(n(s)("leave")),
                    1,
                  ),
                  o(
                    "button",
                    { type: "button", class: "act", onClick: Q },
                    i(S.value ? n(s)("cameraOff") : n(s)("cameraOn")),
                    1,
                  ),
                  o(
                    "button",
                    { type: "button", class: "act", onClick: W },
                    i(M.value ? n(s)("stopScreenShare") : n(s)("screenShare")),
                    1,
                  ),
                  o(
                    "button",
                    { type: "button", class: "act", onClick: te },
                    i(n(s)("inviteToMeeting")),
                    1,
                  ),
                  o(
                    "button",
                    {
                      type: "button",
                      class: "act",
                      onClick: a[0] || (a[0] = (e) => (P.value = !0)),
                    },
                    i(n(s)("meetingMembers")) + " (" + i(w.value.length) + ") ",
                    1,
                  ),
                  n(c).isHost
                    ? (u(),
                      d(
                        "button",
                        { key: 0, type: "button", class: "act", onClick: X },
                        i(k.value ? n(s)("unmuteAll") : n(s)("muteAll")),
                        1,
                      ))
                    : f("", !0),
                  n(c).isHost
                    ? (u(),
                      d(
                        "button",
                        {
                          key: 1,
                          type: "button",
                          class: "act",
                          onClick: a[1] || (a[1] = (e) => (C.value = !0)),
                        },
                        i(n(s)("meetingSettings")),
                        1,
                      ))
                    : f("", !0),
                ]),
                P.value
                  ? (u(),
                    d("div", De, [
                      o("div", Le, [
                        o("span", null, i(n(s)("meetingMembers")), 1),
                        o(
                          "button",
                          {
                            type: "button",
                            class: "link",
                            onClick: a[2] || (a[2] = (e) => (P.value = !1)),
                          },
                          i(n(s)("close")),
                          1,
                        ),
                      ]),
                      (u(!0),
                      d(
                        N,
                        null,
                        R(
                          w.value,
                          (e) => (
                            u(),
                            d(
                              "div",
                              { key: `m-${e.id}`, class: "member-row" },
                              [
                                o(
                                  "span",
                                  null,
                                  i(e.name) +
                                    i(e.isLocal ? n(s)("meSuffix") : ""),
                                  1,
                                ),
                                o("span", Ie, [
                                  n(c).isHost && !e.isLocal
                                    ? (u(),
                                      d(
                                        "button",
                                        {
                                          key: 0,
                                          type: "button",
                                          class: "mini",
                                          onClick: (b) => $(e.id),
                                        },
                                        i(
                                          m.value.includes(e.id)
                                            ? n(s)("unpinMember")
                                            : n(s)("pinMember"),
                                        ),
                                        9,
                                        Pe,
                                      ))
                                    : f("", !0),
                                  n(c).isHost && !e.isLocal
                                    ? (u(),
                                      d(
                                        "button",
                                        {
                                          key: 1,
                                          type: "button",
                                          class: "mini",
                                          onClick: (b) => Y(e.id),
                                        },
                                        i(n(s)("muteMic")),
                                        9,
                                        Ue,
                                      ))
                                    : f("", !0),
                                ]),
                              ],
                            )
                          ),
                        ),
                        128,
                      )),
                    ]))
                  : f("", !0),
                C.value
                  ? (u(),
                    d("div", Ee, [
                      o("div", Ve, [
                        o("span", null, i(n(s)("meetingSettings")), 1),
                        o(
                          "button",
                          {
                            type: "button",
                            class: "link",
                            onClick: a[3] || (a[3] = (e) => (C.value = !1)),
                          },
                          i(n(s)("close")),
                          1,
                        ),
                      ]),
                      o("label", Te, [
                        o("span", null, i(n(s)("allowUnmuteSelf")), 1),
                        V(
                          o(
                            "input",
                            {
                              "onUpdate:modelValue":
                                a[4] ||
                                (a[4] = (e) =>
                                  (y.participantCanUnmuteSelf = e)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[T, y.participantCanUnmuteSelf]],
                        ),
                      ]),
                      o("label", xe, [
                        o("span", null, i(n(s)("allowEnableVideo")), 1),
                        V(
                          o(
                            "input",
                            {
                              "onUpdate:modelValue":
                                a[5] ||
                                (a[5] = (e) =>
                                  (y.participantCanEnableVideo = e)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[T, y.participantCanEnableVideo]],
                        ),
                      ]),
                      o("label", He, [
                        o("span", null, i(n(s)("onlyHostShareScreen")), 1),
                        V(
                          o(
                            "input",
                            {
                              "onUpdate:modelValue":
                                a[6] ||
                                (a[6] = (e) => (y.onlyHostShareScreen = e)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[T, y.onlyHostShareScreen]],
                        ),
                      ]),
                      o("label", Oe, [
                        o("span", null, i(n(s)("joinMuteMic")), 1),
                        V(
                          o(
                            "input",
                            {
                              "onUpdate:modelValue":
                                a[7] ||
                                (a[7] = (e) => (y.joinDisableMicrophone = e)),
                              type: "checkbox",
                            },
                            null,
                            512,
                          ),
                          [[T, y.joinDisableMicrophone]],
                        ),
                      ]),
                      o(
                        "button",
                        { type: "button", class: "save", onClick: Z },
                        i(n(s)("done")),
                        1,
                      ),
                    ]))
                  : f("", !0),
              ]))
            : f("", !0);
        }
      );
    },
  },
  Ke = ve($e, [["__scopeId", "data-v-6e855297"]]);
export { Ke as default };
