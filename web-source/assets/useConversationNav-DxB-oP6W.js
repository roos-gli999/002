import {
  aj as C,
  at as g,
  bB as h,
  c0 as f,
  c5 as m,
  I as S,
  z as l,
  aJ as p,
} from "./index-0evPGM2y.js";
function L() {
  const d = l(),
    o = C(),
    v = async (t, e) => {
      const n = o.conversationList.find(
        (c) => c.userID === t || c.groupID === t,
      );
      if (n) return n;
      if (h()) {
        if (e !== p.Single)
          return (
            await o.getConversationListByReq(),
            o.conversationList.find(
              (u) => u.conversationID === t || u.groupID === t,
            )
          );
        const s = await f({ type: 1, memberIds: [t] }),
          a = (s == null ? void 0 : s.chat) || s;
        return m({
          ...a,
          chat_id: a.chat_id || a.id,
          target_uuid: a.target_uuid || t,
          target_id: a.target_id || t,
          type: 1,
        });
      }
      const { data: r } = await S.getOneConversation({
        sourceID: t,
        sessionType: e,
      });
      return r;
    },
    i = async (t, e) => {
      try {
        const n = await v(t, e);
        if (!n) return;
        (o.setCurrentConversation(n),
          o.conversationList.some(
            (r) => r.conversationID === n.conversationID,
          ) || o.updateConversationList([n]),
          await d.push(`/chat/${encodeURIComponent(n.conversationID)}`));
      } catch (n) {
        await (
          await g.create({
            message: (n == null ? void 0 : n.errMsg) || "打开会话失败",
            duration: 1800,
            color: "danger",
          })
        ).present();
      }
    };
  return {
    openConversation: i,
    openSingleChat: (t) => i(t, p.Single),
    openGroupChat: (t) => i(t, p.WorkingGroup),
  };
}
export { L as u };
