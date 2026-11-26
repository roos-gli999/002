const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/index-0evPGM2y.js", "assets/index-k4d1X571.css"]),
) => i.map((i) => d[i]);
import {
  bB as u,
  _ as h,
  al as g,
  aM as l,
  cD as m,
} from "./index-0evPGM2y.js";
const w = () => m();
let c = "",
  f = !1,
  d = null;
const v = (t) => {
    const n = "=".repeat((4 - (t.length % 4)) % 4),
      i = (t + n).replace(/-/g, "+").replace(/_/g, "/"),
      e = atob(i),
      o = new Uint8Array(e.length);
    for (let s = 0; s < e.length; s += 1) o[s] = e.charCodeAt(s);
    return o;
  },
  P = () => {
    if (l.isNativePlatform()) {
      const t = l.getPlatform();
      if (t === "ios") return "ios";
      if (t === "android") return "android";
    }
    return "web";
  },
  _ = async (t, { deviceType: n, pushChannel: i }) => (
    await w().post("/user/push-token", {
      push_token: t,
      device_type: n,
      push_channel: i,
    }),
    (c = t),
    !0
  ),
  b = async () => {
    try {
      await w().delete("/user/push-token");
    } catch (t) {
      console.warn("[Push] clear token failed", t);
    }
  },
  k = async (t) => {
    if (
      typeof window > "u" ||
      !("serviceWorker" in navigator) ||
      !("PushManager" in window) ||
      !t ||
      (typeof Notification < "u" && Notification.permission === "denied") ||
      (typeof Notification < "u" &&
        Notification.permission === "default" &&
        (await Notification.requestPermission()) !== "granted")
    )
      return null;
    const n = await navigator.serviceWorker.register("/push-sw.js", {
      scope: "/",
    });
    await navigator.serviceWorker.ready;
    let i = await n.pushManager.getSubscription();
    i ||
      (i = await n.pushManager.subscribe({
        userVisibleOnly: !0,
        applicationServerKey: v(t),
      }));
    const e = i.toJSON();
    return JSON.stringify({ endpoint: e.endpoint, keys: e.keys || {} });
  },
  N = async () => {
    if (!l.isNativePlatform()) return null;
    try {
      const n = await import("@capacitor/push-notifications"),
        i = n.PushNotifications || n.default;
      if (!i) return null;
      const e = await i.requestPermissions();
      return (e == null ? void 0 : e.receive) !== "granted" &&
        (e == null ? void 0 : e.receive) !== "prompt"
        ? null
        : (await i.register(),
          await new Promise((o) => {
            let s = !1;
            const r = (a) => {
              s || ((s = !0), o(a || null));
            };
            (i.addListener("registration", (a) => {
              r((a == null ? void 0 : a.value) || "");
            }),
              i.addListener("registrationError", () => r(null)),
              i.addListener("pushNotificationActionPerformed", (a) => {
                var p;
                const y =
                  ((p = a == null ? void 0 : a.notification) == null
                    ? void 0
                    : p.data) || {};
                d && d(y);
              }),
              window.setTimeout(() => r(null), 8e3));
          }));
    } catch {
      return null;
    }
  },
  S = async ({ onTap: t } = {}) => {
    var n, i;
    if (!u()) return !1;
    if ((t && (d = t), f)) return !!c;
    f = !0;
    try {
      const e = await g().catch(() => ({})),
        o =
          (e == null ? void 0 : e.vapidPublicKey) ||
          ((n = e == null ? void 0 : e.raw) == null
            ? void 0
            : n.vapid_public_key) ||
          ((i = e == null ? void 0 : e.raw) == null
            ? void 0
            : i.web_push_vapid_key) ||
          "",
        s = P();
      let r = null,
        a = "web_push";
      if (
        (l.isNativePlatform() &&
          ((r = await N()), r && (a = s === "ios" ? "apns" : "fcm")),
        !r && o && ((r = await k(o)), (a = "web_push")),
        !r)
      ) {
        if (typeof Notification < "u" && Notification.permission === "default")
          try {
            await Notification.requestPermission();
          } catch {}
        return !1;
      }
      return (
        await _(r, { deviceType: s, pushChannel: a }),
        console.info("[Push] token uploaded", { deviceType: s, channel: a }),
        !0
      );
    } catch (e) {
      return (console.warn("[Push] register failed", e), !1);
    } finally {
      f = !1;
    }
  },
  E = async () => {
    var t, n;
    if (!(!c && !u()))
      try {
        if (((c || u()) && (await b()), "serviceWorker" in navigator)) {
          const i = await navigator.serviceWorker.getRegistration("/"),
            e = await ((n =
              (t = i == null ? void 0 : i.pushManager) == null
                ? void 0
                : t.getSubscription) == null
              ? void 0
              : n.call(t));
          e && (await e.unsubscribe());
        }
      } catch (i) {
        console.warn("[Push] clear failed", i);
      } finally {
        c = "";
      }
  },
  A = async ({ password: t } = {}) => {
    if (u()) {
      try {
        const { fetchSystemSettings: n } = await h(
            async () => {
              const { fetchSystemSettings: r } = await import(
                "./index-0evPGM2y.js"
              ).then((a) => a.ef);
              return { fetchSystemSettings: r };
            },
            __vite__mapDeps([0, 1]),
          ),
          { ensureDeviceKeyRegistered: i } = await h(
            async () => {
              const { ensureDeviceKeyRegistered: r } = await import(
                "./index-0evPGM2y.js"
              ).then((a) => a.eg);
              return { ensureDeviceKeyRegistered: r };
            },
            __vite__mapDeps([0, 1]),
          ),
          e = await n().catch(() => ({})),
          o = (e == null ? void 0 : e.messageCryptoMode) || "plain",
          s = !!(t && String(t).trim());
        (o === "strict" || s) && (await i({ password: t }));
      } catch (n) {
        console.warn("[E2EE] bootstrap skipped", n);
      }
      S();
    }
  };
export {
  A as bootstrapSecurityServices,
  E as clearPushToken,
  S as registerPushToken,
};
