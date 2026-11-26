const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/index-0evPGM2y.js", "assets/index-k4d1X571.css"]),
) => i.map((i) => d[i]);
import {
  cd as Se,
  r as j,
  W as N,
  aj as U,
  ak as K,
  bB as se,
  cn as S,
  I as v,
  co as V,
  bz as p,
  cp as oe,
  cq as _e,
  _ as ie,
  cr as Y,
  aB as ae,
  cs as re,
  ct as Z,
  aA as ce,
  cu as le,
  cv as de,
  Y as Ce,
  Z as De,
  cw as Ee,
  cx as Oe,
  cy as xe,
  cz as Ae,
  cA as w,
  cB as W,
  aZ as Me,
  cC as P,
  bk as ke,
  c5 as be,
  b6 as Te,
  b8 as ue,
  b7 as je,
} from "./index-0evPGM2y.js";
import { bootstrapSecurityServices as Pe } from "./pushToken-CUBu53sB.js";
import { n as fe } from "./notifySound-Df_pMQwf.js";
const ge = (u = "") =>
    String(u || "")
      .trim()
      .replace(/\/+$/, ""),
  H = "im_sdk_recover_once",
  X = 45e3,
  Le = 12e3,
  Q = (u, l, d) =>
    Promise.race([
      u,
      new Promise((a, g) => {
        window.setTimeout(() => g(new Error(`${d} timeout ${l}ms`)), l);
      }),
    ]),
  Be = async () => {
    if (typeof indexedDB > "u") return;
    const u = /localforage|keyval|capacitor/i;
    try {
      if (typeof indexedDB.databases != "function") return;
      const l = await Q(indexedDB.databases(), 3e3, "idb.databases");
      await Promise.all(
        (l || []).map(
          (d) =>
            new Promise((a) => {
              const g = (d == null ? void 0 : d.name) || "";
              if (!g || u.test(g)) return a();
              const I = indexedDB.deleteDatabase(g),
                _ = () => a();
              ((I.onsuccess = _),
                (I.onerror = _),
                (I.onblocked = _),
                window.setTimeout(_, 2e3));
            }),
        ),
      );
    } catch (l) {
      console.warn("[IM] clearSdkDatabases failed", l);
    }
  },
  Fe = async () => {
    const u = (await Ce()) || "",
      l = await De();
    return !u || !l
      ? null
      : {
          userID: l,
          token: u,
          platformID: Ae(),
          apiAddr: ge(xe()),
          wsAddr: ge(Oe()),
          logLevel: Ee.Debug,
        };
  },
  m = (u = {}) => {
    const l = u != null && u.data && typeof u.data == "object" ? u.data : {};
    return { ...u, ...l };
  },
  B = j({}),
  we = (u = [], l) => {
    const d = { ...B.value };
    let a = !1;
    (u.forEach((g) => {
      const I = String(g || "").trim();
      I && d[I] !== l && ((d[I] = l), (a = !0));
    }),
      a && (B.value = d));
  },
  Re = (u, l) => {
    const d = { ...m(u), ...(P(u) || {}) };
    let a = Te(d);
    return (
      !a.length && ue(d) && (a = [d]),
      a.forEach((g) => {
        var x;
        const I = ue(g),
          _ = String(
            (g == null ? void 0 : g.id) ||
              (g == null ? void 0 : g.userId) ||
              (g == null ? void 0 : g.numeric_id) ||
              "",
          );
        if (!I && !_) return;
        const O = je(g),
          M = [I, _].filter(Boolean);
        (we(M, O),
          (x = l.patchFriendOnline) == null ||
            x.call(l, M, O, g.last_seen || g.lastSeen));
      }),
      a
    );
  },
  ze = Se("connect", () => {
    const u = j(!1),
      l = j(!1),
      d = j(!1),
      a = j(""),
      g = j({});
    let I = !1,
      _ = !1,
      O = !1,
      M = 0,
      x = [],
      L = null,
      q = 0;
    const A = new Map(),
      k = new Map(),
      G = (n) => {
        const t = U().conversationList.find((s) => s.conversationID === n),
          r = A.get(n),
          c = { ...g.value };
        if (!r || !r.size) delete c[n];
        else if (Number(t == null ? void 0 : t.conversationType) === 1)
          c[n] = "正在输入…";
        else {
          const s = [...r.values()];
          c[n] = `${s[s.length - 1] || "有人"} 正在输入…`;
        }
        g.value = c;
      },
      ve = (n) => {
        var f;
        const i = String((n == null ? void 0 : n.chat_id) || ""),
          t = String(
            (n == null ? void 0 : n.user_id) ||
              (n == null ? void 0 : n.userId) ||
              "",
          ),
          r = String((n == null ? void 0 : n.action) || "start");
        if (!i || !t) return;
        const c = String(
          ((f = N().selfInfo) == null ? void 0 : f.userID) || "",
        );
        if (c && t === c) return;
        if (r === "stop") {
          const h = A.get(i);
          h && (h.delete(t), h.size || A.delete(i));
          const C = `${i}:${t}`;
          (k.has(C) && (window.clearTimeout(k.get(C)), k.delete(C)), G(i));
          return;
        }
        const s =
          String(
            (n == null ? void 0 : n.user_name) ||
              (n == null ? void 0 : n.userName) ||
              "",
          ).trim() || "有人";
        A.has(i) || A.set(i, new Map());
        const o = A.get(i);
        (o.delete(t), o.set(t, s));
        const e = `${i}:${t}`;
        (k.has(e) && window.clearTimeout(k.get(e)),
          k.set(
            e,
            window.setTimeout(() => {
              const h = A.get(i);
              (h && (h.delete(t), h.size || A.delete(i)), k.delete(e), G(i));
            }, 8e3),
          ),
          G(i));
      },
      $ = () => {
        M && (window.clearTimeout(M), (M = 0));
      },
      z = (n) => {
        const i = x;
        ((x = []), i.forEach((t) => t(n)));
      },
      pe = (n = X) =>
        d.value
          ? new Promise((i) => {
              const t = window.setTimeout(() => {
                  ((x = x.filter((c) => c !== r)), i(!1));
                }, n),
                r = (c) => {
                  (window.clearTimeout(t), i(c));
                };
              x.push(r);
            })
          : Promise.resolve(!0),
      b = async (n = !1) => {
        if (L) return L;
        if (!(!n && q && Date.now() - q < 2e3))
          return (
            (L = (async () => {
              const i = N(),
                t = U(),
                r = K();
              (await i.getSelfInfoByReq().catch((c) => {
                console.warn("[IM] getSelfInfoByReq failed", c);
              }),
                await Promise.allSettled([
                  t.getConversationListByReq(),
                  t.getUnReadCountByReq(),
                  r.initContacts(),
                ]));
            })().finally(() => {
              ((L = null), (q = Date.now()));
            })),
            L
          );
      },
      he = async (n) => {
        await Q(v.login(n), Le, "login");
      },
      F = async (n = "unknown") => {
        if (se())
          return (
            console.warn("[IM] hardResetSdk skipped (hejiaxin mode):", n),
            !1
          );
        if (O) return !1;
        ((O = !0),
          (a.value = S("syncing")),
          console.warn("[IM] hardResetSdk:", n));
        try {
          try {
            await Q(v.logout(), 2e3, "logout");
          } catch {}
          await Be();
        } finally {
        }
        return sessionStorage.getItem(H)
          ? (console.error(
              "[IM] hardResetSdk already reloaded once, force logout",
            ),
            (a.value = ""),
            (d.value = !1),
            (O = !1),
            await V(),
            (window.location.hash = "#/login"),
            !1)
          : (sessionStorage.setItem(H, "1"), window.location.reload(), !1);
      },
      me = async (n = "unknown") => F(n),
      ee = () => {
        if (I) return;
        I = !0;
        const n = U(),
          i = K(),
          t = N();
        (v.on(p.OnConnecting, () => {
          ((l.value = !0), d.value || (a.value = S("connecting")));
        }),
          v.on(p.OnConnectSuccess, () => {
            ((l.value = !1), !d.value && !O && (a.value = ""));
          }),
          v.on(p.OnConnectFailed, ({ errCode: e, errMsg: f } = {}) => {
            ((l.value = !1), console.error("[IM] OnConnectFailed", e, f));
            const h = String(f || "");
            (/insecure WebSocket|page loaded over HTTPS/i.test(h)
              ? (a.value = S("connectFailed"))
              : h.length > 48
                ? (a.value = S("connectFailed"))
                : (a.value = h || S("connectFailed")),
              e === 705 && t.userLogout(!0));
          }),
          v.on(p.OnSyncServerStart, () => {
            ((d.value = !0),
              (a.value = S("syncing")),
              $(),
              (M = window.setTimeout(() => {
                d.value &&
                  (console.warn(
                    "[IM] sync timeout, keep session and load local data",
                  ),
                  (d.value = !1),
                  (a.value = ""),
                  z(!1),
                  b());
              }, X)));
          }),
          v.on(p.OnSyncServerFinish, () => {
            ($(), (d.value = !1), O || (a.value = ""), z(!0), b());
          }),
          v.on(p.OnSyncServerFailed, (e = {}) => {
            ($(),
              (d.value = !1),
              console.warn(
                "[IM] OnSyncServerFailed",
                e == null ? void 0 : e.errCode,
                e == null ? void 0 : e.errMsg,
                e,
              ),
              (a.value = ""),
              z(!1),
              b());
          }),
          v.on(p.OnKickedOffline, () => {
            t.userLogout(!0);
          }),
          v.on(p.OnUserTokenExpired, () => {
            t.userLogout(!0);
          }),
          v.on(p.OnConversationChanged, ({ data: e }) => {
            n.updateConversationList(e);
          }),
          v.on(p.OnNewConversation, ({ data: e }) => {
            n.updateConversationList(e);
          }),
          v.on(p.OnTotalUnreadMessageCountChanged, ({ data: e }) => {
            const f = Number(e) || 0;
            (n.updateUnReadCount(f), oe(f));
          }),
          v.on(p.OnSelfInfoUpdated, ({ data: e }) => {
            e && t.updateSelfInfo(e);
          }));
        const r = ({ data: e }) => i.updateRecvFriendApplication(e);
        (v.on(p.OnFriendApplicationAdded, r),
          v.on(p.OnFriendApplicationAccepted, r),
          v.on(p.OnFriendApplicationRejected, r),
          v.on(p.OnFriendAdded, ({ data: e }) => i.pushNewFriend(e)));
        const c = ({ data: e }) => i.updateRecvGroupApplication(e);
        (v.on(p.OnGroupApplicationAdded, c),
          v.on(p.OnGroupApplicationAccepted, c),
          v.on(p.OnGroupApplicationRejected, c),
          v.on(p.OnJoinedGroupAdded, ({ data: e }) => i.pushNewGroup(e)));
        const s = (e) => {
            if (e != null && e.conversationID) {
              const f = n.conversationList.find(
                (h) => h.conversationID === e.conversationID,
              );
              if (f) return f;
            }
            return n.conversationList.find((f) =>
              e != null && e.groupID
                ? f.groupID === e.groupID
                : f.userID === (e == null ? void 0 : e.sendID),
            );
          },
          o = ({ data: e }) => {
            const f = Array.isArray(e) ? e : e ? [e] : [];
            if (!f.length) return;
            const h = t.selfInfo.userID,
              C = f.filter(
                (E) => (E == null ? void 0 : E.sendID) && E.sendID !== h,
              );
            if (!C.length) return;
            const R = C.filter((E) => {
              const T = s(E);
              return T ? (ae(T) ? !1 : re(T)) : !0;
            });
            if (!R.length) return;
            if (Z()) {
              fe({ inApp: !0 });
              return;
            }
            const y = R[0],
              D = s(y),
              J =
                (D && ce(D)) ||
                y.senderNickname ||
                y.sendID ||
                S("tabMessages");
            le({
              title: J,
              body: de(y),
              conversationID:
                (D == null ? void 0 : D.conversationID) ||
                y.conversationID ||
                "",
            });
          };
        (v.on(p.OnRecvNewMessages, o), v.on(p.OnRecvNewMessage, o));
      },
      ye = () => {
        if (_) return;
        _ = !0;
        const n = U(),
          i = K(),
          t = N();
        (w("connected", () => {
          ((l.value = !1), (a.value = ""));
          const s = n.conversationList.map((e) => e.conversationID);
          s.length && W(s);
          const o = i.friendList.map((e) => e.userID).filter(Boolean);
          (o.length && Me(o),
            window.dispatchEvent(new CustomEvent("hjx:ws_connected")));
        }),
          w("disconnected", () => {
            ((l.value = !0), (a.value = S("connecting")));
          }),
          w("force_logout", () => {
            t.userLogout(!0);
          }),
          w("chat_update", (s) => {
            const o = P(s) || m(s);
            n.upsertHejiaxinChat(o);
            const e = String(
              (o == null ? void 0 : o.chat_id) ||
                (o == null ? void 0 : o.id) ||
                "",
            );
            e && W([e]);
          }),
          w("new_chat", (s) => {
            const o = P(s) || m(s);
            n.upsertHejiaxinChat(o);
            const e = String(
              (o == null ? void 0 : o.chat_id) ||
                (o == null ? void 0 : o.id) ||
                "",
            );
            e && W([e]);
          }),
          w("chat_deleted", (s) => {
            const o = m(s),
              e = String(
                (o == null ? void 0 : o.chat_id) ||
                  (o == null ? void 0 : o.id) ||
                  "",
              );
            e && n.removeConversationLocal(e);
          }),
          w("friend_request", () => {
            i.initContacts();
          }),
          w("friend_added", () => {
            i.initContacts();
          }));
        const r = (s) => {
          const o = { ...m(s), ...(P(s) || {}) };
          String(
            (o == null ? void 0 : o.chat_id) ||
              (o == null ? void 0 : o.chatId) ||
              "",
          ) &&
            window.dispatchEvent(
              new CustomEvent("hjx:read_receipt", { detail: o }),
            );
        };
        (w("read_receipt", r),
          w("read", r),
          w("typing", (s) => {
            const o = m(s);
            (ve(o),
              window.dispatchEvent(
                new CustomEvent("hjx:typing", { detail: o }),
              ));
          }));
        const c = (s) => {
          const o = Re(s, i);
          window.dispatchEvent(
            new CustomEvent("hjx:online_status", {
              detail: o.length === 1 ? o[0] : { users: o },
            }),
          );
        };
        (w("online_status", c),
          w("user_status", c),
          w("message_revoked", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:message_revoked", { detail: m(s) }),
            );
          }),
          w("message_edited", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:message_edited", { detail: m(s) }),
            );
          }),
          w("message_burned", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:message_burned", { detail: m(s) }),
            );
          }),
          w("chat_history_cleared", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:chat_history_cleared", { detail: m(s) }),
            );
          }),
          w("chat_permissions_updated", (s) => {
            const o = P(s) || m(s);
            (o && n.upsertHejiaxinChat(o),
              window.dispatchEvent(
                new CustomEvent("hjx:chat_permissions_updated", { detail: o }),
              ));
          }),
          w("chat_announcement", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:chat_announcement", { detail: m(s) }),
            );
          }),
          w("chat_announcement_updated", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:chat_announcement", { detail: m(s) }),
            );
          }),
          w("chat_announcement_deleted", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:chat_announcement_deleted", {
                detail: m(s),
              }),
            );
          }),
          w("message_pinned", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:message_pinned", { detail: m(s) }),
            );
          }),
          w("message_unpinned", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:message_unpinned", { detail: m(s) }),
            );
          }),
          w("reaction", (s) => {
            window.dispatchEvent(
              new CustomEvent("hjx:reaction", { detail: m(s) }),
            );
          }),
          w("new_message", (s) => {
            (async () => {
              var E, T, ne, te;
              const o = P(s);
              if (!o) {
                console.warn("[HJX-WS] new_message missing message payload", s);
                return;
              }
              const e = await ke(o);
              if (!e) return;
              const f = e.conversationID,
                h = String(
                  ((E = t.selfInfo) == null ? void 0 : E.userID) || "",
                ),
                C = h && e.sendID === h,
                R = JSON.stringify({
                  contentType: 101,
                  textElem: {
                    content:
                      ((T = e.textElem) == null ? void 0 : T.content) || "",
                  },
                  senderNickname: e.senderNickname || "",
                }),
                y = n.conversationList.find((Ie) => Ie.conversationID === f),
                D =
                  ((ne = n.currentConversation) == null
                    ? void 0
                    : ne.conversationID) === f,
                J =
                  !C && !D
                    ? Number((y == null ? void 0 : y.unreadCount) || 0) + 1
                    : 0;
              (y
                ? n.patchConversation(f, {
                    latestMsg: R,
                    latestMsgSendTime: e.sendTime,
                    ...(J
                      ? { unreadCount: Number(y.unreadCount || 0) + 1 }
                      : D
                        ? { unreadCount: 0 }
                        : {}),
                  })
                : n.updateConversationList([
                    be({
                      chat_id: f,
                      name: e.senderNickname || f,
                      avatar: e.senderFaceUrl || "",
                      last_msg_text:
                        ((te = e.textElem) == null ? void 0 : te.content) || "",
                      last_msg_time: new Date(e.sendTime).toISOString(),
                      unread_count: C || D ? 0 : 1,
                      type: 1,
                    }),
                  ]),
                f && W([f]),
                window.dispatchEvent(
                  new CustomEvent("hjx:new_message", { detail: e }),
                ),
                !C &&
                  !D &&
                  !ae(y || {}) &&
                  re(y || { conversationType: 1 }) &&
                  (fe({ inApp: Z() }),
                  Z() ||
                    le({
                      title: e.senderNickname || ce(y || {}),
                      body: de(e),
                      conversationID: f,
                    })),
                oe(n.unReadCount));
            })();
          }));
      };
    return {
      isLogining: u,
      isConnecting: l,
      isSyncing: d,
      statusText: a,
      typingByChat: g,
      presenceByUserId: B,
      isUserPresentOnline: (n = []) => {
        const i = B.value || {};
        return (n || []).some((t) => {
          const r = String(t || "").trim();
          return r && i[r] === !0;
        });
      },
      getUserPresence: (n = []) => {
        const i = B.value || {};
        for (const t of n || []) {
          const r = String(t || "").trim();
          if (r && Object.prototype.hasOwnProperty.call(i, r)) return !!i[r];
        }
        return null;
      },
      setUserPresence: (n = [], i) => {
        we(n, !!i);
      },
      tryLogin: async () => {
        const n = await Fe();
        if (!n) return (await V(), !1);
        if (se() || String(n.apiAddr || "").includes("/api/v1")) {
          (console.info(
            "[IM] hejiaxin API mode, skip OpenIM wasm login",
            n.apiAddr,
          ),
            (u.value = !0),
            (a.value = S("loggingIn")));
          try {
            (ye(),
              (l.value = !0),
              (a.value = S("connecting")),
              await _e(n.token),
              await b(!0),
              Pe());
            try {
              const { features: t } = await ie(
                async () => {
                  const { features: r } = await import(
                    "./index-0evPGM2y.js"
                  ).then((c) => c.ec);
                  return { features: r };
                },
                __vite__mapDeps([0, 1]),
              );
              if (t.hejiaxinCall) {
                const { useHejiaxinCallStore: r } = await ie(
                    async () => {
                      const { useHejiaxinCallStore: s } = await import(
                        "./index-0evPGM2y.js"
                      ).then((o) => o.ee);
                      return { useHejiaxinCallStore: s };
                    },
                    __vite__mapDeps([0, 1]),
                  ),
                  c = r();
                (c.bindListeners(), c.restorePending());
              }
            } catch (t) {
              console.warn("[IM] hejiaxin call bootstrap", t);
            }
            return ((a.value = ""), (l.value = !1), !0);
          } catch (t) {
            throw (
              console.error("[IM] hejiaxin bootstrap failed", t),
              (a.value = ""),
              t
            );
          } finally {
            u.value = !1;
          }
        }
        ((u.value = !0),
          (a.value = S("loggingIn")),
          ee(),
          console.info("[IM] login with", {
            apiAddr: n.apiAddr,
            wsAddr: n.wsAddr,
            platformID: n.platformID,
            userID: n.userID,
          }));
        const i = async () => {
          const t = Date.now();
          for (; !d.value && Date.now() - t < 1500; )
            await new Promise((r) => setTimeout(r, 50));
          (d.value && (await pe(X)),
            await new Promise((r) => setTimeout(r, 80)),
            await b());
        };
        try {
          return (
            await he(n),
            await i(),
            (a.value = ""),
            sessionStorage.removeItem(H),
            !0
          );
        } catch (t) {
          if ((t == null ? void 0 : t.errCode) === 10102)
            try {
              return (
                await i(),
                (a.value = ""),
                sessionStorage.removeItem(H),
                !0
              );
            } catch (c) {
              if (
                (console.error("[IM] already-login afterLogin failed", c),
                Y(c) || Y(t))
              )
                return (await F("already-login-broken"), !1);
              throw c;
            }
          if (
            Y(t) ||
            /timeout/i.test(String((t == null ? void 0 : t.message) || ""))
          )
            return (await F("login-crash"), !1);
          (console.error("[IM login failed]", t), await V());
          const r =
            (t == null ? void 0 : t.errMsg) ||
            (t == null ? void 0 : t.message) ||
            S("imLoginFailed");
          throw (
            (a.value = ""),
            Object.assign(new Error(r), {
              errCode: t == null ? void 0 : t.errCode,
              errMsg: r,
            })
          );
        } finally {
          ((u.value = !1),
            !d.value && a.value === S("loggingIn") && (a.value = ""));
        }
      },
      recoverSdk: me,
      hardResetSdk: F,
      bindListeners: ee,
      initStoreData: b,
    };
  });
export { ze as useConnectStore };
