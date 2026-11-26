import {
  W as T,
  w as V,
  q as D,
  E as O,
  $ as p,
  a as n,
  l as U,
  r as i,
  z as W,
  b as C,
  s as l,
  ae as j,
  af as H,
  ag as R,
  ah as Q,
  d as e,
  t as r,
  a2 as G,
  c as B,
  e as F,
  a3 as z,
  a1 as J,
  ab as A,
  m as K,
  aa as X,
  at as Y,
} from "./index-0evPGM2y.js";
import { A as f } from "./AppIcon-dDZGc5Lv.js";
import { A as Z } from "./AvatarCropModal-CTZav2Op.js";
import { _ as aa } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const ea = ["disabled"],
  ta = { class: "body" },
  sa = { class: "avatar" },
  oa = ["src"],
  na = { key: 1 },
  la = { class: "cam" },
  ra = { class: "card id-card" },
  ia = { class: "id-label" },
  ca = { class: "id-value" },
  ua = ["disabled"],
  da = { class: "card name-card" },
  va = ["placeholder"],
  pa = { class: "display-row" },
  fa = { class: "muted" },
  ma = { class: "display-val" },
  _a = { class: "sec-label" },
  ha = { class: "card bio-card" },
  ya = ["placeholder"],
  ba = { class: "card action-card" },
  ga = { class: "action-text" },
  wa = { class: "action-title" },
  Ca = { class: "action-sub" },
  ka = { class: "action-text" },
  Ia = { class: "action-title" },
  xa = {
    __name: "MyInfoPage",
    setup(Sa) {
      const { t: s } = K(),
        k = W(),
        y = T(),
        I = i(null),
        m = i(!1),
        g = i(!1),
        d = i(null),
        w = i(!1),
        v = i(""),
        _ = i(""),
        c = i(""),
        b = i(""),
        h = U(() => y.selfInfo || {}),
        L = U(() => v.value.trim() || c.value || s("notSet")),
        x = () => {
          ((v.value = h.value.nickname || ""),
            (_.value = h.value.bio || ""),
            (c.value = h.value.username || ""),
            (b.value = h.value.faceURL || ""));
        };
      V(h, () => x(), { deep: !0 });
      const u = async (t, a = "dark") => {
          await (
            await Y.create({ message: t, duration: 1400, color: a })
          ).present();
        },
        S = (t, a) => {
          const o = String(
            (t == null ? void 0 : t.errMsg) ||
              (t == null ? void 0 : t.message) ||
              "",
          );
          return /nil pointer|invalid memory address|runtime error/i.test(o)
            ? a || s("saveFailed")
            : o || a || s("saveFailed");
        },
        M = () => {
          var t;
          return (t = I.value) == null ? void 0 : t.click();
        },
        $ = () => {
          if (((g.value = !1), d.value && String(d.value).startsWith("blob:")))
            try {
              URL.revokeObjectURL(d.value);
            } catch {}
          d.value = null;
        },
        q = (t) => {
          var o;
          const a = (o = t.target.files) == null ? void 0 : o[0];
          ((t.target.value = ""), a && ((d.value = a), (g.value = !0)));
        },
        E = async ({ file: t }) => {
          if (!(!t || w.value)) {
            w.value = !0;
            try {
              const a = await X(t, "avatar"),
                o =
                  (a == null ? void 0 : a.url) || (a == null ? void 0 : a.path);
              if (!o) throw new Error(s("uploadFailed"));
              (await A({ faceURL: o }),
                y.updateSelfInfo({ faceURL: o }),
                (b.value = o),
                await u(s("avatarUpdated"), "success"));
            } catch (a) {
              await u(S(a, s("uploadFailed")), "danger");
            } finally {
              w.value = !1;
            }
          }
        },
        N = async () => {
          if (c.value)
            try {
              (await navigator.clipboard.writeText(`@${c.value}`),
                await u(s("usernameCopied"), "success"));
            } catch {
              await u(s("copyFailed"), "danger");
            }
        },
        P = async () => {
          if (m.value) return;
          const t = v.value.trim();
          if (!t) {
            await u(s("nicknameRequired"), "danger");
            return;
          }
          m.value = !0;
          try {
            (await A({ nickname: t, bio: _.value.trim() }),
              y.updateSelfInfo({ nickname: t, bio: _.value.trim() }),
              await u(s("saved"), "success"),
              window.history.length > 1 ? k.back() : k.replace("/tabs/mine"));
          } catch (a) {
            await u(S(a, s("saveFailed")), "danger");
          } finally {
            m.value = !1;
          }
        };
      return (
        D(async () => {
          (await y.getSelfInfoByReq().catch(() => {}), x());
        }),
        (t, a) => (
          C(),
          O(n(J), null, {
            default: p(() => [
              l(
                n(j),
                { class: "ion-no-border" },
                {
                  default: p(() => [
                    l(
                      n(H),
                      { class: "info-toolbar" },
                      {
                        default: p(() => [
                          l(
                            n(R),
                            { slot: "start" },
                            {
                              default: p(() => [
                                l(n(Q), {
                                  "default-href": "/tabs/mine",
                                  text: "",
                                }),
                              ]),
                              _: 1,
                            },
                          ),
                          l(
                            n(R),
                            { slot: "end" },
                            {
                              default: p(() => [
                                e(
                                  "button",
                                  {
                                    type: "button",
                                    class: "done-btn",
                                    disabled: m.value,
                                    onClick: P,
                                  },
                                  r(m.value ? "…" : n(s)("done")),
                                  9,
                                  ea,
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                  _: 1,
                },
              ),
              l(
                n(G),
                { class: "page-bg", "force-overscroll": !1 },
                {
                  default: p(() => [
                    e("div", ta, [
                      e(
                        "button",
                        { type: "button", class: "avatar-wrap", onClick: M },
                        [
                          e("div", sa, [
                            b.value
                              ? (C(),
                                B(
                                  "img",
                                  { key: 0, src: b.value, alt: "" },
                                  null,
                                  8,
                                  oa,
                                ))
                              : (C(),
                                B(
                                  "span",
                                  na,
                                  r((v.value || c.value || "?").slice(0, 1)),
                                  1,
                                )),
                          ]),
                          e("span", la, [
                            l(f, { name: "camera", size: 18, color: "#fff" }),
                          ]),
                        ],
                      ),
                      e("div", ra, [
                        e("span", ia, r(n(s)("userIdLabel")), 1),
                        e(
                          "span",
                          ca,
                          r(c.value ? `@${c.value}` : n(s)("notSet")),
                          1,
                        ),
                        e(
                          "button",
                          {
                            type: "button",
                            class: "copy-btn",
                            disabled: !c.value,
                            onClick: N,
                          },
                          [
                            l(f, {
                              name: "copy",
                              size: 22,
                              color: "var(--c-primary, #6366f1)",
                            }),
                          ],
                          8,
                          ua,
                        ),
                      ]),
                      e("div", da, [
                        F(
                          e(
                            "input",
                            {
                              "onUpdate:modelValue":
                                a[0] || (a[0] = (o) => (v.value = o)),
                              class: "name-input",
                              type: "text",
                              maxlength: "20",
                              placeholder: n(s)("nickname"),
                            },
                            null,
                            8,
                            va,
                          ),
                          [[z, v.value]],
                        ),
                        a[4] ||
                          (a[4] = e("div", { class: "divider" }, null, -1)),
                        e("div", pa, [
                          e("span", fa, r(n(s)("displayName")), 1),
                          e("span", ma, r(L.value), 1),
                        ]),
                      ]),
                      e("div", _a, r(n(s)("bio")), 1),
                      e("div", ha, [
                        F(
                          e(
                            "textarea",
                            {
                              "onUpdate:modelValue":
                                a[1] || (a[1] = (o) => (_.value = o)),
                              class: "bio-input",
                              rows: "3",
                              maxlength: "120",
                              placeholder: n(s)("pleaseEnter"),
                            },
                            null,
                            8,
                            ya,
                          ),
                          [[z, _.value]],
                        ),
                      ]),
                      e("div", ba, [
                        e(
                          "button",
                          {
                            type: "button",
                            class: "action-row",
                            onClick:
                              a[2] ||
                              (a[2] = (o) => t.$router.push("/mine/qrcode")),
                          },
                          [
                            l(f, {
                              name: "qrcode",
                              size: 24,
                              color: "var(--c-primary, #6366f1)",
                            }),
                            e("span", ga, [
                              e("span", wa, r(n(s)("personalQrCode")), 1),
                              e("span", Ca, r(n(s)("scanToAddFriend")), 1),
                            ]),
                            l(f, {
                              name: "chevronRight",
                              size: 22,
                              color: "#C7C7CC",
                            }),
                          ],
                        ),
                        a[5] ||
                          (a[5] = e(
                            "div",
                            { class: "divider inset" },
                            null,
                            -1,
                          )),
                        e(
                          "button",
                          {
                            type: "button",
                            class: "action-row",
                            onClick:
                              a[3] ||
                              (a[3] = (o) =>
                                t.$router.push("/mine/personalization")),
                          },
                          [
                            l(f, {
                              name: "palette",
                              size: 24,
                              color: "var(--c-primary, #6366f1)",
                            }),
                            e("span", ka, [
                              e("span", Ia, r(n(s)("yourColor")), 1),
                            ]),
                            l(f, {
                              name: "chevronRight",
                              size: 22,
                              color: "#C7C7CC",
                            }),
                          ],
                        ),
                      ]),
                    ]),
                    e(
                      "input",
                      {
                        ref_key: "avatarInput",
                        ref: I,
                        class: "hidden",
                        type: "file",
                        accept: "image/*",
                        onChange: q,
                      },
                      null,
                      544,
                    ),
                    l(
                      Z,
                      {
                        open: g.value,
                        source: d.value,
                        title: "裁剪头像",
                        onClose: $,
                        onCropped: E,
                      },
                      null,
                      8,
                      ["open", "source"],
                    ),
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
  za = aa(xa, [["__scopeId", "data-v-0817e84b"]]);
export { za as default };
