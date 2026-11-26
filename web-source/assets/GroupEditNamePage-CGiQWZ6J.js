import {
  ak as L,
  aj as E,
  W as T,
  bB as q,
  q as H,
  bb as R,
  I as p,
  E as U,
  $ as i,
  a as t,
  D as V,
  l as f,
  r as y,
  z as j,
  b as F,
  s as c,
  ae as P,
  af as $,
  ag as b,
  ah as z,
  ai as A,
  A as S,
  t as _,
  bS as K,
  a2 as W,
  d as m,
  e as J,
  a3 as O,
  a1 as Q,
  cF as X,
  m as Y,
  at as Z,
} from "./index-0evPGM2y.js";
import { _ as ee } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ae = { class: "form-card" },
  te = { class: "field" },
  se = { class: "field-label" },
  ne = ["placeholder"],
  oe = { class: "hint sub-text" },
  re = 20,
  ue = {
    __name: "GroupEditNamePage",
    setup(ie) {
      const { t: a } = Y(),
        w = V(),
        x = j(),
        k = L(),
        D = E(),
        g = T(),
        v = q(),
        r = String(w.params.groupID || ""),
        l = f(() =>
          String(w.query.type || "group") === "nickname" ? "nickname" : "group",
        ),
        N = f(() =>
          l.value === "nickname" ? a("myGroupNickname") : a("editGroupName"),
        ),
        G = f(() =>
          l.value === "nickname"
            ? a("inputGroupNickname")
            : a("inputGroupName"),
        ),
        B = f(() =>
          l.value === "nickname"
            ? a("groupNicknameHint")
            : a("groupNameChangeHint"),
        ),
        u = y(""),
        I = y(!1),
        C = f(() => u.value.trim().length > 0),
        h = async (s, n = "dark") => {
          await (
            await Z.create({ message: s, duration: 1500, color: n })
          ).present();
        };
      H(async () => {
        var s, n, d;
        if (l.value === "group") {
          const e = k.groupList.find((o) => o.groupID === r);
          if (((u.value = (e == null ? void 0 : e.groupName) || ""), v)) {
            try {
              const o = await R(r);
              o != null && o.name && (u.value = o.name);
            } catch {}
            return;
          }
          try {
            const { data: o } = await p.getSpecifiedGroupsInfo([r]);
            (s = o == null ? void 0 : o[0]) != null &&
              s.groupName &&
              (u.value = o[0].groupName);
          } catch {}
          return;
        }
        if (((u.value = g.selfInfo.nickname || ""), !v))
          try {
            const { data: e } = await p.getSpecifiedGroupMembersInfo({
              groupID: r,
              userIDList: [g.selfInfo.userID],
            });
            (n = e == null ? void 0 : e[0]) != null &&
              n.nickname &&
              (u.value = e[0].nickname);
          } catch {
            try {
              const { data: e } = await p.getGroupMembersInfo({
                groupID: r,
                userIDList: [g.selfInfo.userID],
              });
              (d = e == null ? void 0 : e[0]) != null &&
                d.nickname &&
                (u.value = e[0].nickname);
            } catch {}
          }
      });
      const M = async () => {
        const s = u.value.trim();
        if (s) {
          I.value = !0;
          try {
            if (l.value === "group")
              (v
                ? (await X(r, { name: s }),
                  D.patchConversation(r, { showName: s }),
                  await k.getGroupListByReq().catch(() => {}))
                : (await p.setGroupInfo({ groupID: r, groupName: s }),
                  await k.getGroupListByReq().catch(() => {})),
                await h(a("groupNameUpdated"), "success"));
            else if (v) {
              await h(a("operationFailed"), "danger");
              return;
            } else
              (await p.setGroupMemberInfo({
                groupID: r,
                userID: g.selfInfo.userID,
                nickname: s,
              }),
                await h(a("groupNicknameUpdated"), "success"));
            await x.back();
          } catch (n) {
            await h(
              (n == null ? void 0 : n.errMsg) || a("saveFailed"),
              "danger",
            );
          } finally {
            I.value = !1;
          }
        }
      };
      return (s, n) => (
        F(),
        U(t(Q), null, {
          default: i(() => [
            c(
              t(P),
              { class: "ion-no-border" },
              {
                default: i(() => [
                  c(t($), null, {
                    default: i(() => [
                      c(
                        t(b),
                        { slot: "start" },
                        {
                          default: i(() => [
                            c(
                              t(z),
                              { "default-href": `/group/${t(r)}`, text: "" },
                              null,
                              8,
                              ["default-href"],
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                      c(t(A), null, {
                        default: i(() => [S(_(N.value), 1)]),
                        _: 1,
                      }),
                      c(
                        t(b),
                        { slot: "end" },
                        {
                          default: i(() => [
                            c(
                              t(K),
                              { disabled: I.value || !C.value, onClick: M },
                              {
                                default: i(() => [
                                  S(
                                    _(I.value ? t(a)("saving") : t(a)("done")),
                                    1,
                                  ),
                                ]),
                                _: 1,
                              },
                              8,
                              ["disabled"],
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            c(
              t(W),
              { class: "page-bg" },
              {
                default: i(() => [
                  m("div", ae, [
                    m("div", te, [
                      m("div", se, _(N.value), 1),
                      J(
                        m(
                          "input",
                          {
                            "onUpdate:modelValue":
                              n[0] || (n[0] = (d) => (u.value = d)),
                            class: "field-input",
                            type: "text",
                            placeholder: G.value,
                            maxlength: re,
                          },
                          null,
                          8,
                          ne,
                        ),
                        [[O, u.value]],
                      ),
                    ]),
                  ]),
                  m("div", oe, _(B.value), 1),
                ]),
                _: 1,
              },
            ),
          ]),
          _: 1,
        })
      );
    },
  },
  de = ee(ue, [["__scopeId", "data-v-0642f0cf"]]);
export { de as default };
