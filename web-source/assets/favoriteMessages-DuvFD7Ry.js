const A = "favorite_messages_v1",
  h = (e = "") => {
    const t = String(e || "").trim();
    return t ? `${A}_${t}` : A;
  },
  T = (e) => {
    const t = Number(e || 1);
    return t === 2
      ? "image"
      : t === 3
        ? "video"
        : t === 4
          ? "voice"
          : t === 5
            ? "file"
            : t === 6
              ? "location"
              : t === 10
                ? "contact"
                : "text";
  },
  $ = (e) => {
    const t = String(e.content || "").trim();
    switch (e.messageType) {
      case "image":
        return t || "[图片]";
      case "video":
        return "[视频]";
      case "voice":
        return t || "[语音]";
      case "file":
        return e.fileName ? `[文件] ${e.fileName}` : "[文件]";
      case "location":
        return e.locationTitle || e.locationAddress || "[位置]";
      case "contact":
        return t || "[名片]";
      default:
        return t || "[文本消息]";
    }
  },
  D = (e) => {
    const t = String(e.chatId || "").trim(),
      r = String(e.messageId || "").trim();
    return r
      ? `${t}::msg:${r}`
      : e.messageSeq
        ? `${t}::seq:${e.messageSeq}`
        : `${t}::time:${e.createdAt}`;
  },
  c = (e) => {
    try {
      const t = localStorage.getItem(h(e));
      if (!t) return [];
      const r = JSON.parse(t);
      return Array.isArray(r) ? r : [];
    } catch {
      return [];
    }
  },
  o = (e, t) => {
    try {
      localStorage.setItem(h(e), JSON.stringify(t));
    } catch {}
  },
  s = (e) =>
    c(e)
      .map((r) => ({ ...r, previewText: $(r) }))
      .sort(
        (r, i) =>
          new Date(i.collectedAt || 0).getTime() -
          new Date(r.collectedAt || 0).getTime(),
      ),
  x = (e, t) => {
    const r = String(t || "").trim();
    return r ? s(e).some((i) => i.messageId === r) : !1;
  },
  F = (e, { chatName: t = "", accountKey: r = "" } = {}) => {
    var l, d, u, m, f, g, S, I, v, p, N, E, w;
    const i = String(e.serverMsgID || e.clientMsgID || "").trim();
    if (!i) return null;
    const n = T(e.messageType);
    let a = ((l = e.textElem) == null ? void 0 : l.content) || "";
    return (
      (n === "image" || n === "video") &&
        (a =
          ((d = e.pictureElem) == null ? void 0 : d.sourcePath) ||
          e.mediaUrl ||
          a),
      n === "file" &&
        (a = ((u = e.fileElem) == null ? void 0 : u.fileName) || a),
      n === "contact" &&
        (a =
          ((m = e.cardElem) == null ? void 0 : m.nickname) ||
          ((S =
            (g = (f = e._raw) == null ? void 0 : f.content) == null
              ? void 0
              : g.contact) == null
            ? void 0
            : S.nickname) ||
          a),
      {
        messageId: i,
        messageSeq: Number(e.seq || 0) || null,
        chatId: String(e.conversationID || ""),
        chatName: String(t || ""),
        senderId: String(e.sendID || ""),
        senderName: String(e.senderNickname || e.sendID || ""),
        senderAvatar: String(e.senderFaceUrl || ""),
        messageType: n,
        content: String(a || ""),
        mediaUrl: String(
          e.mediaUrl ||
            ((I = e.pictureElem) == null ? void 0 : I.sourcePath) ||
            "",
        ),
        fileName: String(
          ((v = e.fileElem) == null ? void 0 : v.fileName) || "",
        ),
        mediaDuration:
          Number(((p = e.soundElem) == null ? void 0 : p.duration) || 0) ||
          null,
        locationLatitude:
          ((N = e.locationElem) == null ? void 0 : N.latitude) ?? null,
        locationLongitude:
          ((E = e.locationElem) == null ? void 0 : E.longitude) ?? null,
        locationTitle:
          ((w = e.locationElem) == null ? void 0 : w.description) || "",
        locationAddress: "",
        createdAt: new Date(e.sendTime || Date.now()).toISOString(),
        collectedAt: new Date().toISOString(),
        accountKey: r,
      }
    );
  },
  M = (e, t) => {
    if (!(t != null && t.messageId)) return { added: !1, list: s(e) };
    const r = c(e),
      i = D(t),
      n = r.findIndex((a) => D(a) === i);
    return n >= 0
      ? (r.splice(n, 1), o(e, r), { added: !1, list: s(e) })
      : (r.unshift(t), o(e, r.slice(0, 500)), { added: !0, list: s(e) });
  },
  O = (e, t) => {
    const r = String(t || "").trim(),
      i = c(e).filter((n) => n.messageId !== r);
    return (o(e, i), s(e));
  };
export { F as f, x as i, s as l, O as r, M as t };
