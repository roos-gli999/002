const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/index-BsVXtzxZ.js",
      "assets/index-0evPGM2y.js",
      "assets/index-k4d1X571.css",
    ]),
) => i.map((i) => d[i]);
import {
  au as k,
  al as _,
  E as C,
  $ as l,
  a as e,
  r as m,
  z as N,
  b as v,
  s as r,
  ae as x,
  af as I,
  ag as A,
  ah as P,
  ai as V,
  A as U,
  t as u,
  a2 as $,
  d as t,
  an as B,
  c as E,
  f as S,
  a1 as T,
  m as h,
  a0 as f,
  aM as R,
  _ as L,
  at as D,
  aT as F,
} from "./index-0evPGM2y.js";
import { l as M } from "./ic_splash_logo-BVuUzv6M.js";
import { _ as O } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const q = { class: "hero" },
  z = ["src"],
  H = { class: "name" },
  W = { class: "ver sub-text" },
  j = { class: "actions" },
  G = { class: "mine-menu single block" },
  J = { class: "links sub-text" },
  K = {
    __name: "AboutPage",
    setup(Q) {
      const { t: o } = h(),
        p = N(),
        d = m(f),
        w = m(F);
      k(() => {
        _()
          .then((s) => {
            ((s.displayName || s.systemName) &&
              (d.value = s.displayName || s.systemName),
              s.systemVersion && (w.value = s.systemVersion));
          })
          .catch(() => {});
      });
      const i = async (s, a = "dark") => {
          await (
            await D.create({ message: s, duration: 1600, color: a })
          ).present();
        },
        c = (s) => {
          p.push(`/agreement?type=${s}`);
        },
        y = async () => {
          await i("感谢支持，评分功能即将开放");
        },
        b = async () => {
          const s = d.value || f,
            a = `${s} — 一款简洁、快速、安全的即时通讯应用`;
          try {
            if (navigator.share) {
              await navigator.share({ title: s, text: a });
              return;
            }
          } catch {}
          try {
            (await navigator.clipboard.writeText(a),
              await i("已复制分享文案", "success"));
          } catch {
            await i(a);
          }
        },
        g = async () => {
          if (!R.isNativePlatform()) {
            await i(o("webUseAppForUpdate"));
            return;
          }
          try {
            const { CapacitorUpdater: s } = await L(
                async () => {
                  const { CapacitorUpdater: n } = await import(
                    "./index-BsVXtzxZ.js"
                  );
                  return { CapacitorUpdater: n };
                },
                __vite__mapDeps([0, 1, 2]),
              ),
              a = await s.getLatest();
            if (a != null && a.url) {
              await i(o("newVersionDownloading"), "success");
              const n = await s.download({ url: a.url });
              n != null &&
                n.id &&
                (await s.set({ id: n.id }),
                await i(o("updateAppliedNextLaunch"), "success"));
            } else await i(o("alreadyLatest"));
          } catch (s) {
            await i(
              (s == null ? void 0 : s.message) || o("updateCheckFailed"),
              "danger",
            );
          }
        };
      return (s, a) => (
        v(),
        C(e(T), null, {
          default: l(() => [
            r(
              e(x),
              { class: "ion-no-border" },
              {
                default: l(() => [
                  r(e(I), null, {
                    default: l(() => [
                      r(
                        e(A),
                        { slot: "start" },
                        {
                          default: l(() => [
                            r(e(P), { "default-href": "/tabs/mine", text: "" }),
                          ]),
                          _: 1,
                        },
                      ),
                      r(e(V), null, {
                        default: l(() => [U(u(e(o)("aboutUs")), 1)]),
                        _: 1,
                      }),
                    ]),
                    _: 1,
                  }),
                ]),
                _: 1,
              },
            ),
            r(
              e($),
              { class: "page-bg" },
              {
                default: l(() => [
                  t("div", q, [
                    t("img", { class: "logo", src: e(M), alt: "" }, null, 8, z),
                    t("div", H, u(d.value), 1),
                    a[5] ||
                      (a[5] = t(
                        "div",
                        { class: "tagline sub-text" },
                        "一款简洁、快速、安全的即时通讯应用",
                        -1,
                      )),
                    t("div", W, "v" + u(w.value), 1),
                  ]),
                  t("div", j, [
                    e(B).appStoreRate
                      ? (v(),
                        E(
                          "button",
                          {
                            key: 0,
                            type: "button",
                            class: "action",
                            onClick: y,
                          },
                          " 评分 ",
                        ))
                      : S("", !0),
                    t(
                      "button",
                      { type: "button", class: "action", onClick: b },
                      "分享",
                    ),
                  ]),
                  t("div", G, [
                    t("div", { class: "row between", onClick: g }, [
                      t("span", null, u(e(o)("checkUpdate")), 1),
                      a[6] ||
                        (a[6] = t("span", { class: "app-arrow" }, null, -1)),
                    ]),
                    t(
                      "div",
                      {
                        class: "row between",
                        onClick: a[0] || (a[0] = (n) => e(p).push("/mine/faq")),
                      },
                      [
                        ...(a[7] ||
                          (a[7] = [
                            t("span", null, "常见问题", -1),
                            t("span", { class: "app-arrow" }, null, -1),
                          ])),
                      ],
                    ),
                    t(
                      "div",
                      {
                        class: "row between",
                        onClick: a[1] || (a[1] = (n) => c("user")),
                      },
                      [
                        t("span", null, u(e(o)("userAgreement")), 1),
                        a[8] ||
                          (a[8] = t("span", { class: "app-arrow" }, null, -1)),
                      ],
                    ),
                    t(
                      "div",
                      {
                        class: "row between",
                        onClick: a[2] || (a[2] = (n) => c("privacy")),
                      },
                      [
                        t("span", null, u(e(o)("privacyPolicy")), 1),
                        a[9] ||
                          (a[9] = t("span", { class: "app-arrow" }, null, -1)),
                      ],
                    ),
                  ]),
                  t("div", J, [
                    t(
                      "button",
                      {
                        type: "button",
                        class: "link",
                        onClick: a[3] || (a[3] = (n) => c("user")),
                      },
                      " 用户协议 ",
                    ),
                    a[10] || (a[10] = t("span", { class: "sep" }, "|", -1)),
                    t(
                      "button",
                      {
                        type: "button",
                        class: "link",
                        onClick: a[4] || (a[4] = (n) => c("privacy")),
                      },
                      " 隐私政策 ",
                    ),
                  ]),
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
  aa = O(K, [["__scopeId", "data-v-ce97b35e"]]);
export { aa as default };
