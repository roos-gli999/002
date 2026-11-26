import {
  bB as A,
  r as u,
  q as R,
  E as U,
  $ as i,
  a as t,
  m as H,
  D as T,
  z as E,
  b as m,
  s as l,
  ae as z,
  af as S,
  ag as B,
  ah as O,
  ai as J,
  A as D,
  t as c,
  bS as K,
  bP as G,
  a2 as Q,
  d,
  c as I,
  f as W,
  F as X,
  B as Y,
  n as Z,
  a1 as ee,
  bl as ae,
  bj as te,
  c7 as oe,
  I as L,
  at as se,
} from "./index-0evPGM2y.js";
import { _ as ne } from "./_plugin-vue_export-helper-DlAUqK2U.js";
const le = { class: "name" },
  ie = { class: "sub-text" },
  re = { key: 0, class: "empty sub-text" },
  ce = { key: 1, class: "empty sub-text" },
  ue = ["onClick"],
  de = { class: "name" },
  ve = { class: "sub-text" },
  ge = {
    __name: "LocationPickerPage",
    setup(pe) {
      const { t: a } = H(),
        h = T(),
        M = E(),
        P = A(),
        _ = u(""),
        v = u([]),
        g = u(null),
        w = u(!1),
        f = u(!1),
        p = u(a("tapToLocate")),
        y = u(null),
        b = async (s, o = "dark") => {
          await (
            await se.create({ message: s, duration: 1600, color: o })
          ).present();
        },
        k = async () => {
          if (!navigator.geolocation) {
            p.value = a("geolocationUnsupported");
            return;
          }
          try {
            const s = await new Promise((o, e) => {
              navigator.geolocation.getCurrentPosition(o, e, {
                enableHighAccuracy: !0,
                timeout: 12e3,
              });
            });
            ((y.value = {
              latitude: s.coords.latitude,
              longitude: s.coords.longitude,
            }),
              (p.value = `${s.coords.latitude.toFixed(5)}, ${s.coords.longitude.toFixed(5)}`));
          } catch {
            p.value = a("geolocationFailed");
          }
        },
        N = () => {
          if (!y.value) {
            k();
            return;
          }
          g.value = {
            place_id: "current",
            name: a("myLocation"),
            display_name: p.value,
            lat: String(y.value.latitude),
            lon: String(y.value.longitude),
          };
        },
        j = async () => {
          const s = _.value.trim();
          if (!s) {
            v.value = [];
            return;
          }
          w.value = !0;
          try {
            const o = `https://nominatim.openstreetmap.org/search?format=json&limit=20&q=${encodeURIComponent(s)}`,
              r = await (
                await fetch(o, { headers: { Accept: "application/json" } })
              ).json();
            v.value = Array.isArray(r) ? r : [];
          } catch {
            ((v.value = []), await b(a("searchFailed"), "danger"));
          } finally {
            w.value = !1;
          }
        },
        V = async () => {
          const s = g.value;
          if (!s) return;
          const o = Number(s.lat),
            e = Number(s.lon);
          if (!Number.isFinite(o) || !Number.isFinite(e)) {
            await b(a("geolocationFailed"), "danger");
            return;
          }
          const r = s.name || a("myLocation"),
            x = s.display_name || `${o.toFixed(5)}, ${e.toFixed(5)}`,
            F = String(h.query.userID || ""),
            C = String(h.query.groupID || ""),
            $ = decodeURIComponent(String(h.query.conversationID || ""));
          f.value = !0;
          try {
            if (P) {
              const n = $ || C || F;
              if (!n)
                throw Object.assign(new Error(a("sendFailed")), {
                  errMsg: a("sendFailed"),
                });
              await ae({
                chatId: n,
                type: 6,
                msgId: te(),
                content: {
                  location: { latitude: o, longitude: e, title: r, address: x },
                },
              });
            } else {
              const n = JSON.stringify({
                  name: r,
                  addr: x,
                  latitude: o,
                  longitude: e,
                  url: oe(o, e),
                }),
                { data: q } = await L.createLocationMessage({
                  latitude: o,
                  longitude: e,
                  description: n,
                });
              await L.sendMessage({ recvID: F, groupID: C, message: q });
            }
            (await b(a("sent"), "success"), await M.back());
          } catch (n) {
            await b(
              (n == null ? void 0 : n.errMsg) ||
                (n == null ? void 0 : n.message) ||
                a("sendFailed"),
              "danger",
            );
          } finally {
            f.value = !1;
          }
        };
      return (
        R(() => {
          k();
        }),
        (s, o) => (
          m(),
          U(t(ee), null, {
            default: i(() => [
              l(
                t(z),
                { class: "ion-no-border" },
                {
                  default: i(() => [
                    l(t(S), null, {
                      default: i(() => [
                        l(
                          t(B),
                          { slot: "start" },
                          {
                            default: i(() => [
                              l(t(O), {
                                "default-href": "/tabs/conversation",
                                text: "",
                              }),
                            ]),
                            _: 1,
                          },
                        ),
                        l(t(J), null, {
                          default: i(() => [D(c(t(a)("toolboxLocation")), 1)]),
                          _: 1,
                        }),
                        l(
                          t(B),
                          { slot: "end" },
                          {
                            default: i(() => [
                              l(
                                t(K),
                                { disabled: !g.value || f.value, onClick: V },
                                {
                                  default: i(() => [
                                    D(
                                      c(
                                        f.value
                                          ? t(a)("sending")
                                          : t(a)("send"),
                                      ),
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
                    l(t(S), null, {
                      default: i(() => [
                        l(
                          t(G),
                          {
                            modelValue: _.value,
                            "onUpdate:modelValue":
                              o[0] || (o[0] = (e) => (_.value = e)),
                            placeholder: t(a)("searchPlace"),
                            debounce: 400,
                            onIonInput: j,
                          },
                          null,
                          8,
                          ["modelValue", "placeholder"],
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
              l(
                t(Q),
                { class: "page-bg" },
                {
                  default: i(() => [
                    d("div", { class: "current", onClick: N }, [
                      o[1] || (o[1] = d("div", { class: "ico" }, "📍", -1)),
                      d("div", null, [
                        d("div", le, c(t(a)("myLocation")), 1),
                        d("div", ie, c(p.value), 1),
                      ]),
                    ]),
                    w.value
                      ? (m(), I("div", re, c(t(a)("loading")), 1))
                      : _.value.trim() && !v.value.length
                        ? (m(), I("div", ce, c(t(a)("noResults")), 1))
                        : W("", !0),
                    (m(!0),
                    I(
                      X,
                      null,
                      Y(v.value, (e) => {
                        var r;
                        return (
                          m(),
                          I(
                            "div",
                            {
                              key: e.place_id,
                              class: Z([
                                "row",
                                {
                                  active:
                                    ((r = g.value) == null
                                      ? void 0
                                      : r.place_id) === e.place_id,
                                },
                              ]),
                              onClick: (x) => (g.value = e),
                            },
                            [
                              d("div", de, c(e.name || e.display_name), 1),
                              d("div", ve, c(e.display_name), 1),
                            ],
                            10,
                            ue,
                          )
                        );
                      }),
                      128,
                    )),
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
  fe = ne(ge, [["__scopeId", "data-v-0ff12877"]]);
export { fe as default };
