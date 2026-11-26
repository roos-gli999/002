import {
  cd as k,
  r as i,
  l as v,
  g as w,
  W as l,
  I as s,
  cl as y,
} from "./index-0evPGM2y.js";
const R = k("meeting", () => {
  const r = i(!1),
    o = i(null),
    c = i(""),
    a = i(""),
    g = i(""),
    D = v(() => {
      var e;
      return r.value && !!((e = o.value) != null && e.token);
    }),
    f = v(() => {
      var t;
      const e = (t = l().selfInfo) == null ? void 0 : t.userID;
      return !!(e && a.value && e === a.value);
    }),
    m = (e, t = "") => {
      var n;
      ((o.value = {
        liveURL: w(e.liveURL || e.liveUrl || ""),
        token: e.token || "",
        roomID: e.roomID || e.roomId || "",
      }),
        (c.value = t || e.meetingName || "视频会议"),
        (a.value =
          e.hostUserID ||
          e.meetingHostUserID ||
          e.creatorUserID ||
          ((n = l().selfInfo) == null ? void 0 : n.userID) ||
          ""),
        (g.value = ""),
        (r.value = !0));
    };
  return {
    visible: r,
    authData: o,
    meetingName: c,
    hostUserID: a,
    errorText: g,
    isActive: D,
    isHost: f,
    openMeeting: m,
    closeMeeting: () => {
      ((r.value = !1),
        (o.value = null),
        (c.value = ""),
        (a.value = ""),
        (g.value = ""));
    },
    updateMeetingInfo: async (e = {}) => {
      var n;
      const t = (n = o.value) == null ? void 0 : n.roomID;
      t && (await s.signalingUpdateMeetingInfo({ roomID: t, ...e }));
    },
    createQuickMeeting: async () => {
      const e = l().selfInfo,
        { data: t } = await s.signalingCreateMeeting({
          meetingName: `${e.nickname || e.userID || "我"}发起的会议`,
          meetingHostUserID: e.userID,
          startTime: Math.floor(Date.now() / 1e3),
          meetingDuration: 3600,
          inviteeUserIDList: [],
        });
      try {
        await s.signalingUpdateMeetingInfo({
          roomID: t.roomID,
          participantCanUnmuteSelf: !0,
        });
      } catch {}
      return (m(t, t.meetingName), t);
    },
    joinMeeting: async (e) => {
      const { data: t } = await s.signalingJoinMeeting(String(e).trim());
      return (m(t), t);
    },
    inviteToConversation: async ({
      userID: e = "",
      groupID: t = "",
      meeting: n,
    }) => {
      var I;
      const u = l().selfInfo,
        M = n.startTime || Math.floor(Date.now() / 1e3),
        U = n.meetingDuration || n.duration || 3600,
        { data: p } = await s.createCustomMessage({
          data: JSON.stringify({
            customType: y.MeetingInvitation,
            data: {
              inviterUserID: u.userID,
              inviterNickname: u.nickname || u.userID,
              inviterFaceURL: u.faceURL || "",
              subject: n.meetingName || c.value || "视频会议",
              id: n.roomID || ((I = o.value) == null ? void 0 : I.roomID),
              start: M,
              duration: U,
            },
          }),
          extension: "",
          description: "",
        }),
        { data: d } = await s.sendMessage({
          recvID: e || "",
          groupID: t || "",
          message: p,
        });
      return d;
    },
  };
});
export { R as u };
