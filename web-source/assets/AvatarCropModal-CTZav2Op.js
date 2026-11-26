import {
  w as Q,
  b as Z,
  E as tt,
  $ as et,
  d as i,
  t as _,
  a5 as at,
  e as ot,
  a3 as nt,
  a as st,
  as as lt,
  r,
  j as it,
} from "./index-0evPGM2y.js";
import { _ as ct } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const rt = { class: "crop-page" },
  ut = { class: "bar" },
  dt = { class: "bar-title" },
  vt = ["disabled"],
  ft = { class: "zoom-row" },
  mt = {
    __name: "AvatarCropModal",
    props: {
      open: { type: Boolean, default: !1 },
      source: { type: [Object, String], default: null },
      title: { type: String, default: "裁剪头像" },
      size: { type: Number, default: 512 },
      fileName: { type: String, default: "avatar.jpg" },
    },
    emits: ["close", "cropped"],
    setup(w, { emit: X }) {
      const u = w,
        m = X,
        I = r(null),
        S = r(null),
        p = r(!1),
        f = r(!1),
        l = r(1),
        d = r(0),
        v = r(0);
      let s = null,
        y = 1,
        x = !1,
        b = 0,
        M = 0,
        n = 320;
      const B = (t) =>
          new Promise((e, a) => {
            const o = new Image();
            if (
              ((o.onload = () => e(o)), (o.onerror = a), typeof t == "string")
            ) {
              o.src = t;
              return;
            }
            o.src = URL.createObjectURL(t);
          }),
        P = () => Math.min(n * 0.78, n - 24),
        N = () => {
          if (!s) return;
          const t = P(),
            e = s.width * l.value,
            a = s.height * l.value,
            o = Math.max(0, (e - t) / 2),
            c = Math.max(0, (a - t) / 2);
          ((d.value = Math.min(o, Math.max(-o, d.value))),
            (v.value = Math.min(c, Math.max(-c, v.value))));
        },
        g = () => {
          const t = S.value,
            e = I.value;
          if (!t || !e || !s) return;
          const a = window.devicePixelRatio || 1;
          ((n = Math.min(e.clientWidth || 320, e.clientHeight || 320)),
            (t.width = n * a),
            (t.height = n * a),
            (t.style.width = `${n}px`),
            (t.style.height = `${n}px`));
          const o = t.getContext("2d");
          (o.setTransform(a, 0, 0, a, 0, 0),
            o.clearRect(0, 0, n, n),
            (o.fillStyle = "#000"),
            o.fillRect(0, 0, n, n),
            N());
          const c = s.width * l.value,
            h = s.height * l.value,
            R = n / 2 - c / 2 + d.value,
            k = n / 2 - h / 2 + v.value;
          o.drawImage(s, R, k, c, h);
        },
        U = () => {
          if (!s) return;
          const t = P();
          ((y = Math.max(t / s.width, t / s.height)),
            (l.value = Math.max(1, y)),
            (d.value = 0),
            (v.value = 0),
            g());
        },
        W = async () => {
          if (((p.value = !1), (s = null), !!u.source))
            try {
              ((s = await B(u.source)), await it(), U(), (p.value = !0));
            } catch (t) {
              (console.warn("[AvatarCrop] load failed", t), (p.value = !1));
            }
        };
      Q(
        () => [u.open, u.source],
        ([t]) => {
          t && W();
        },
      );
      const C = (t) => {
          const e = Math.min(4, Math.max(y, l.value * t));
          ((l.value = Number(e.toFixed(3))), g());
        },
        A = (t) => {
          C(t.deltaY > 0 ? 0.95 : 1.05);
        },
        T = (t) => {
          var e, a;
          ((x = !0),
            (b = t.clientX),
            (M = t.clientY),
            (a = (e = t.currentTarget).setPointerCapture) == null ||
              a.call(e, t.pointerId));
        },
        $ = (t) => {
          x &&
            ((d.value += t.clientX - b),
            (v.value += t.clientY - M),
            (b = t.clientX),
            (M = t.clientY),
            g());
        },
        j = () => {
          x = !1;
        },
        H = () => m("close"),
        L = () => m("close"),
        E = async () => {
          if (!(!s || f.value)) {
            f.value = !0;
            try {
              const t = document.createElement("canvas"),
                e = Math.max(128, Number(u.size) || 512);
              ((t.width = e), (t.height = e));
              const a = t.getContext("2d"),
                o = P(),
                c = s.width * l.value,
                h = s.height * l.value,
                R = n / 2 - c / 2 + d.value,
                k = n / 2 - h / 2 + v.value,
                O = n / 2 - o / 2,
                V = n / 2 - o / 2,
                F = (O - R) / l.value,
                q = (V - k) / l.value,
                z = o / l.value;
              (a.beginPath(),
                a.arc(e / 2, e / 2, e / 2, 0, Math.PI * 2),
                a.closePath(),
                a.clip(),
                (a.fillStyle = "#fff"),
                a.fillRect(0, 0, e, e),
                a.drawImage(s, F, q, z, z, 0, 0, e, e));
              const D = await new Promise((J, K) => {
                  t.toBlob(
                    (Y) => (Y ? J(Y) : K(new Error("crop failed"))),
                    "image/jpeg",
                    0.92,
                  );
                }),
                G = new File([D], u.fileName || "avatar.jpg", {
                  type: "image/jpeg",
                });
              (m("cropped", {
                file: G,
                blob: D,
                dataUrl: t.toDataURL("image/jpeg", 0.92),
              }),
                m("close"));
            } catch (t) {
              console.warn("[AvatarCrop] export failed", t);
            } finally {
              f.value = !1;
            }
          }
        };
      return (t, e) => (
        Z(),
        tt(
          st(lt),
          { "is-open": w.open, onDidDismiss: L },
          {
            default: et(() => [
              i("div", rt, [
                i("div", ut, [
                  i(
                    "button",
                    { type: "button", class: "bar-btn", onClick: H },
                    "取消",
                  ),
                  i("div", dt, _(w.title), 1),
                  i(
                    "button",
                    {
                      type: "button",
                      class: "bar-btn primary",
                      disabled: f.value || !p.value,
                      onClick: E,
                    },
                    _(f.value ? "…" : "保存"),
                    9,
                    vt,
                  ),
                ]),
                i(
                  "div",
                  {
                    ref_key: "stageRef",
                    ref: I,
                    class: "stage",
                    onPointerdown: T,
                    onPointermove: $,
                    onPointerup: j,
                    onPointercancel: j,
                    onWheel: at(A, ["prevent"]),
                  },
                  [
                    i(
                      "canvas",
                      { ref_key: "canvasRef", ref: S, class: "canvas" },
                      null,
                      512,
                    ),
                    e[3] || (e[3] = i("div", { class: "mask" }, null, -1)),
                    e[4] || (e[4] = i("div", { class: "ring" }, null, -1)),
                  ],
                  544,
                ),
                e[5] ||
                  (e[5] = i(
                    "div",
                    { class: "hint" },
                    "拖动和缩放来调整头像",
                    -1,
                  )),
                i("div", ft, [
                  i(
                    "button",
                    {
                      type: "button",
                      class: "zoom",
                      onClick: e[0] || (e[0] = (a) => C(0.9)),
                    },
                    "－",
                  ),
                  ot(
                    i(
                      "input",
                      {
                        "onUpdate:modelValue":
                          e[1] || (e[1] = (a) => (l.value = a)),
                        class: "slider",
                        type: "range",
                        min: "1",
                        max: "4",
                        step: "0.01",
                        onInput: g,
                      },
                      null,
                      544,
                    ),
                    [[nt, l.value, void 0, { number: !0 }]],
                  ),
                  i(
                    "button",
                    {
                      type: "button",
                      class: "zoom",
                      onClick: e[2] || (e[2] = (a) => C(1.1)),
                    },
                    "＋",
                  ),
                ]),
              ]),
            ]),
            _: 1,
          },
          8,
          ["is-open"],
        )
      );
    },
  },
  ht = ct(mt, [["__scopeId", "data-v-7f52a4d2"]]);
export { ht as A };
