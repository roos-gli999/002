import {
  W as k,
  au as x,
  E as C,
  $ as a,
  a as s,
  r as b,
  z as y,
  b as n,
  s as o,
  ae as B,
  af as T,
  ag as w,
  ah as F,
  ai as M,
  A as N,
  t as r,
  a2 as D,
  c as d,
  F as V,
  B as $,
  d as c,
  a5 as E,
  a1 as P,
  m as S,
  aC as A,
} from "./index-0evPGM2y.js";
import { l as R, r as U } from "./favoriteMessages-DuvFD7Ry.js";
import { _ as W } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const q = { key: 0, class: "empty sub-text" },
  z = { key: 1, class: "list" },
  H = ["onClick"],
  K = { class: "top" },
  L = { class: "chat" },
  j = ["onClick"],
  G = { class: "preview" },
  J = { class: "meta sub-text" },
  O = {
    __name: "FavoriteMessagesPage",
    setup(Q) {
      const { t: _ } = S(),
        f = y(),
        v = k(),
        l = b([]),
        i = () => v.selfInfo.userID || "",
        m = () => {
          l.value = R(i());
        },
        p = (e) => {
          const u = e ? new Date(e).getTime() : 0;
          return A(u);
        },
        h = (e) => {
          e.chatId &&
            f.push({
              path: `/chat/${encodeURIComponent(e.chatId)}`,
              query: e.messageId ? { focusMsgID: e.messageId } : void 0,
            });
        },
        I = (e) => {
          l.value = U(i(), e.messageId);
        };
      return (
        x(() => m()),
        (e, u) => (
          n(),
          C(s(P), null, {
            default: a(() => [
              o(
                s(B),
                { class: "ion-no-border" },
                {
                  default: a(() => [
                    o(s(T), null, {
                      default: a(() => [
                        o(
                          s(w),
                          { slot: "start" },
                          {
                            default: a(() => [
                              o(s(F), {
                                "default-href": "/mine/chat-settings",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        o(s(M), null, {
                          default: a(() => [N(r(s(_)("favorites")), 1)]),
                          _: 1,
                        }),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              o(
                s(D),
                { class: "page-bg" },
                {
                  default: a(() => [
                    l.value.length
                      ? (n(),
                        d("div", z, [
                          (n(!0),
                          d(
                            V,
                            null,
                            $(
                              l.value,
                              (t) => (
                                n(),
                                d(
                                  "div",
                                  {
                                    key: t.messageId,
                                    class: "item",
                                    onClick: (g) => h(t),
                                  },
                                  [
                                    c("div", K, [
                                      c("span", L, r(t.chatName || "会话"), 1),
                                      c(
                                        "button",
                                        {
                                          type: "button",
                                          class: "rm",
                                          onClick: E((g) => I(t), ["stop"]),
                                        },
                                        " 移除 ",
                                        8,
                                        j,
                                      ),
                                    ]),
                                    c("div", G, r(t.previewText), 1),
                                    c(
                                      "div",
                                      J,
                                      r(t.senderName) +
                                        " · " +
                                        r(p(t.collectedAt)),
                                      1,
                                    ),
                                  ],
                                  8,
                                  H,
                                )
                              ),
                            ),
                            128,
                          )),
                        ]))
                      : (n(), d("div", q, "暂无收藏消息")),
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
  ee = W(O, [["__scopeId", "data-v-1f774348"]]);
export { ee as default };
