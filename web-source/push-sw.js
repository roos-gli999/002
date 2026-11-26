/* Web Push service worker — shows notification when app is backgrounded. */
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    try {
      data = { body: event.data?.text?.() || "" };
    } catch {
      data = {};
    }
  }
  const title = data.title || data.sender_name || "向晨跑";
  const body =
    data.body || data.content || data.text || data.message || "新消息";
  const chatId =
    data.chat_id || data.conversationID || data.conversation_id || "";
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      tag: chatId || "im",
      data: { conversationID: chatId, ...data },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const chatId =
    event.notification?.data?.conversationID ||
    event.notification?.data?.chat_id ||
    "";
  const target = chatId
    ? `/#/chat/${encodeURIComponent(chatId)}`
    : "/#/tabs/conversation";
  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((list) => {
        for (const client of list) {
          if ("focus" in client) {
            client.postMessage({ type: "push-tap", conversationID: chatId });
            return client.focus();
          }
        }
        if (clients.openWindow) return clients.openWindow(target);
        return undefined;
      }),
  );
});
