import { cD as d, am as c } from "./index-0evPGM2y.js";
const m = () => d(),
  r = (e) => (e == null ? void 0 : e.data) ?? e ?? {},
  a = (e) => {
    const t = r(e);
    return Array.isArray(t)
      ? t
      : (t == null ? void 0 : t.list) || (t == null ? void 0 : t.items) || [];
  },
  u = (e = {}) => {
    const t = Number(e.content_type ?? e.contentType ?? 1),
      n = (Array.isArray(e.media_urls) ? e.media_urls : e.mediaUrls || [])
        .map((o) => c(o))
        .filter(Boolean);
    return {
      id: String(e.id || ""),
      userId: String(e.user_id || e.userId || ""),
      userName: String(e.user_name || e.userName || e.nickname || ""),
      userAvatar: c(e.user_avatar || e.userAvatar || ""),
      content: String(e.content || ""),
      contentType: t,
      mediaUrls: n,
      videoThumbnail: c(e.video_thumbnail || e.videoThumbnail || ""),
      topics: Array.isArray(e.topics) ? e.topics.map(String) : [],
      createdAt: e.created_at
        ? new Date(e.created_at).getTime()
        : Number(e.createdAt || Date.now()),
      likeCount: Number(e.like_count ?? e.likeCount ?? 0),
      commentCount: Number(e.comment_count ?? e.commentCount ?? 0),
      shareCount: Number(e.share_count ?? e.shareCount ?? 0),
      isLiked: !!(e.is_liked ?? e.isLiked),
      status: Number(e.status ?? 1),
      reviewReason: String(e.review_reason || e.reviewReason || ""),
      raw: e,
    };
  },
  l = (e = {}) => ({
    id: String(e.id || ""),
    momentId: String(e.moment_id || e.momentId || ""),
    userId: String(e.user_id || e.userId || ""),
    userName: String(e.user_name || e.userName || e.nickname || ""),
    userAvatar: c(e.user_avatar || e.userAvatar || ""),
    content: String(e.content || ""),
    parentId: e.parent_id != null ? String(e.parent_id) : "",
    replyToId: e.reply_to_id != null ? String(e.reply_to_id) : "",
    createdAt: e.created_at
      ? new Date(e.created_at).getTime()
      : Number(e.createdAt || Date.now()),
    raw: e,
  }),
  y = async ({ page: e = 1, pageSize: t = 20, topic: n } = {}) => {
    const o = await m().get("/moment/list", {
        params: { page: e, page_size: t, ...(n ? { topic: n } : {}) },
      }),
      i = r(o),
      s = a(o).map(u);
    return {
      list: s,
      total: Number(i.total || s.length || 0),
      page: Number(i.page || e),
      pageSize: Number(i.page_size || t),
      hasMore: s.length >= t,
    };
  },
  I = async (e) => {
    const t = await m().get(`/moment/${encodeURIComponent(e)}`),
      n = r(t);
    return u((n == null ? void 0 : n.moment) || n || {});
  },
  b = async (e, { page: t = 1, pageSize: n = 20 } = {}) => {
    const o = await m().get(`/moment/${encodeURIComponent(e)}/comments`, {
        params: { page: t, page_size: n },
      }),
      i = r(o),
      s = a(o).map(l);
    return {
      list: s,
      total: Number(i.total || s.length || 0),
      hasMore: s.length >= n,
    };
  },
  p = (e) => m().post(`/moment/${encodeURIComponent(e)}/like`),
  _ = (e) => m().post(`/moment/${encodeURIComponent(e)}/unlike`),
  N = async (e, t) => (t ? await _(e) : await p(e), !t),
  h = (e, t, n = {}) =>
    m().post(`/moment/${encodeURIComponent(e)}/comment`, {
      content: t,
      ...(n.parentId ? { parent_id: Number(n.parentId) || n.parentId } : {}),
      ...(n.replyToId
        ? { reply_to_id: Number(n.replyToId) || n.replyToId }
        : {}),
    });
export { I as a, b, h as c, y as f, l as m, N as t };
