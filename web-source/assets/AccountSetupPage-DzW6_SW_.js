import {
  W as V,
  aj as H,
  bB as $,
  q as O,
  E as R,
  $ as h,
  a as o,
  b as L,
  s as i,
  ae as T,
  af as j,
  ag as E,
  ah as P,
  ai as q,
  A as U,
  t as l,
  a2 as W,
  d as s,
  bE as v,
  a1 as G,
  m as K,
  ab as b,
  ci as I,
  l as _,
  aI as z,
  I as J,
  at as Q,
} from "./index-0evPGM2y.js";
import { a as p } from "./ic_right_arrow-C5AKl4Fn.js";
import { _ as X } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const Y = { class: "mine-menu single block" },
  Z = { class: "row switch-row" },
  ee = { class: "col" },
  se = { class: "hint sub-text" },
  te = { class: "row switch-row" },
  oe = { class: "col" },
  ae = { class: "hint sub-text" },
  ne = { class: "row switch-row" },
  le = { class: "col" },
  ie = { class: "hint sub-text" },
  re = { class: "row switch-row" },
  ce = { class: "col" },
  de = { class: "hint sub-text" },
  ue = { class: "mine-menu single block" },
  he = { class: "menu-label" },
  we = ["src"],
  ge = { class: "menu-label" },
  fe = ["src"],
  ve = { class: "menu-label" },
  be = ["src"],
  _e = { class: "menu-label" },
  pe = ["src"],
  me = { class: "mine-menu single block" },
  r = 1,
  m = 2,
  Ie = {
    __name: "AccountSetupPage",
    setup(ke) {
      const { t: n } = K(),
        c = V(),
        k = H(),
        B = $(),
        y = _(() => Number(c.selfInfo.globalRecvMsgOpt || 0) === I.NotNotify),
        C = _(() => Number(c.selfInfo.allowAddFriend || r) === m),
        A = _(() => Number(c.selfInfo.allowBeep ?? r) === r),
        S = _(() => Number(c.selfInfo.allowVibration ?? r) === r),
        u = async (a, e = "dark") => {
          await (
            await Q.create({ message: a, duration: 1500, color: e })
          ).present();
        },
        w = (a, e) => {
          const t = String(
            (a == null ? void 0 : a.errMsg) ||
              (a == null ? void 0 : a.message) ||
              "",
          );
          return /nil pointer|invalid memory address|runtime error/i.test(t)
            ? e || n("settingsFailed")
            : t || e || n("settingsFailed");
        },
        g = (a) => {
          c.updateSelfInfo(a);
        },
        f = () => {
          const a = c.selfInfo.userID;
          if (!a)
            throw Object.assign(new Error(n("settingsFailed")), {
              errMsg: n("settingsFailed"),
            });
          return a;
        },
        N = async (a) => {
          const e = a.detail.checked;
          if (e === y.value) return;
          const t = e ? I.NotNotify : I.Normal;
          try {
            (await b({ userID: f(), globalRecvMsgOpt: t }),
              g({ globalRecvMsgOpt: t }));
          } catch (d) {
            await u(w(d), "danger");
          }
        },
        D = async (a) => {
          const e = a.detail.checked;
          if (e === C.value) return;
          const t = e ? m : r;
          try {
            (await b({ userID: f(), allowAddFriend: t }),
              g({ allowAddFriend: t }));
          } catch (d) {
            await u(w(d), "danger");
          }
        },
        F = async (a) => {
          const e = a.detail.checked;
          if (e === A.value) return;
          const t = e ? r : m;
          try {
            (await b({ userID: f(), allowBeep: t }), g({ allowBeep: t }));
          } catch (d) {
            await u(w(d), "danger");
          }
        },
        x = async (a) => {
          const e = a.detail.checked;
          if (e === S.value) return;
          const t = e ? r : m;
          try {
            (await b({ userID: f(), allowVibration: t }),
              g({ allowVibration: t }));
          } catch (d) {
            await u(w(d), "danger");
          }
        },
        M = async () => {
          await (
            await z.create({
              header: n("confirmClearAllChats"),
              message: n("clearAllChatsMessage"),
              buttons: [
                { text: n("cancel"), role: "cancel" },
                {
                  text: n("clear"),
                  role: "destructive",
                  handler: async () => {
                    try {
                      if (B) {
                        const e = [...k.conversationList];
                        for (const t of e)
                          await k.clearConversationHistory(t).catch(() => {});
                      } else await J.deleteAllMsgFromLocalAndSvr();
                      await u(n("cleared"), "success");
                    } catch (e) {
                      await u(w(e, n("clearFailed")), "danger");
                    }
                  },
                },
              ],
            })
          ).present();
        };
      return (
        O(() => {
          c.getSelfInfoByReq().catch(() => {});
        }),
        (a, e) => (
          L(),
          R(o(G), null, {
            default: h(() => [
              i(
                o(T),
                { class: "ion-no-border" },
                {
                  default: h(() => [
                    i(o(j), null, {
                      default: h(() => [
                        i(
                          o(E),
                          { slot: "start" },
                          {
                            default: h(() => [
                              i(o(P), {
                                "default-href": "/tabs/mine",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        i(o(q), null, {
                          default: h(() => [U(l(o(n)("accountSetup")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              i(
                o(W),
                { class: "page-bg" },
                {
                  default: h(() => [
                    s("div", Y, [
                      s("div", Z, [
                        s("div", ee, [
                          s("div", null, l(o(n)("notDisturb")), 1),
                          s("div", se, l(o(n)("notDisturbHint")), 1),
                        ]),
                        i(
                          o(v),
                          {
                            checked: y.value,
                            onIonChange: e[0] || (e[0] = (t) => N(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      s("div", te, [
                        s("div", oe, [
                          s("div", null, l(o(n)("allowRing")), 1),
                          s("div", ae, l(o(n)("allowRingHint")), 1),
                        ]),
                        i(
                          o(v),
                          {
                            checked: A.value,
                            onIonChange: e[1] || (e[1] = (t) => F(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      s("div", ne, [
                        s("div", le, [
                          s("div", null, l(o(n)("allowVibrate")), 1),
                          s("div", ie, l(o(n)("allowVibrateHint")), 1),
                        ]),
                        i(
                          o(v),
                          {
                            checked: S.value,
                            onIonChange: e[2] || (e[2] = (t) => x(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                      s("div", re, [
                        s("div", ce, [
                          s("div", null, l(o(n)("forbidAddFriend")), 1),
                          s("div", de, l(o(n)("forbidAddFriendHint")), 1),
                        ]),
                        i(
                          o(v),
                          {
                            checked: C.value,
                            onIonChange: e[3] || (e[3] = (t) => D(t)),
                          },
                          null,
                          8,
                          ["checked"],
                        ),
                      ]),
                    ]),
                    s("div", ue, [
                      s(
                        "div",
                        {
                          class: "row",
                          onClick:
                            e[4] ||
                            (e[4] = (t) => a.$router.push("/mine/blacklist")),
                        },
                        [
                          s("span", he, l(o(n)("blacklist")), 1),
                          s(
                            "img",
                            { class: "arrow", src: o(p), alt: "" },
                            null,
                            8,
                            we,
                          ),
                        ],
                      ),
                      s(
                        "div",
                        {
                          class: "row",
                          onClick:
                            e[5] ||
                            (e[5] = (t) => a.$router.push("/mine/language")),
                        },
                        [
                          s("span", ge, l(o(n)("languageSetup")), 1),
                          s(
                            "img",
                            { class: "arrow", src: o(p), alt: "" },
                            null,
                            8,
                            fe,
                          ),
                        ],
                      ),
                      s(
                        "div",
                        {
                          class: "row",
                          onClick:
                            e[6] ||
                            (e[6] = (t) => a.$router.push("/mine/unlock")),
                        },
                        [
                          s("span", ve, l(o(n)("unlockSettings")), 1),
                          s(
                            "img",
                            { class: "arrow", src: o(p), alt: "" },
                            null,
                            8,
                            be,
                          ),
                        ],
                      ),
                      s(
                        "div",
                        {
                          class: "row",
                          onClick:
                            e[7] ||
                            (e[7] = (t) =>
                              a.$router.push("/mine/change-password")),
                        },
                        [
                          s("span", _e, l(o(n)("changePassword")), 1),
                          s(
                            "img",
                            { class: "arrow", src: o(p), alt: "" },
                            null,
                            8,
                            pe,
                          ),
                        ],
                      ),
                    ]),
                    s("div", me, [
                      s(
                        "div",
                        { class: "row danger", onClick: M },
                        l(o(n)("clearChatHistory")),
                        1,
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
            ]),
            _: 1,
          })
        )
      );
    },
  },
  Se = X(Ie, [["__scopeId", "data-v-b6156cae"]]);
export { Se as default };
