import {
  dC as L,
  W as M,
  E as O,
  $ as F,
  a as _,
  b as W,
  s as x,
  ae as Z,
  af as $,
  ag as S,
  ah as G,
  ai as K,
  A as C,
  t as B,
  bS as R,
  a2 as q,
  d as y,
  e as T,
  a3 as I,
  be as J,
  a1 as Q,
  m as X,
  dD as Y,
  cz as b,
  r as P,
  at as j,
} from "./index-0evPGM2y.js";
import { _ as tt } from "./_plugin-vue_export-helper-DlAUqK2U.js";
var k = { exports: {} },
  D = { exports: {} };
(function () {
  var f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    d = {
      rotl: function (s, i) {
        return (s << i) | (s >>> (32 - i));
      },
      rotr: function (s, i) {
        return (s << (32 - i)) | (s >>> i);
      },
      endian: function (s) {
        if (s.constructor == Number)
          return (d.rotl(s, 8) & 16711935) | (d.rotl(s, 24) & 4278255360);
        for (var i = 0; i < s.length; i++) s[i] = d.endian(s[i]);
        return s;
      },
      randomBytes: function (s) {
        for (var i = []; s > 0; s--) i.push(Math.floor(Math.random() * 256));
        return i;
      },
      bytesToWords: function (s) {
        for (var i = [], u = 0, l = 0; u < s.length; u++, l += 8)
          i[l >>> 5] |= s[u] << (24 - (l % 32));
        return i;
      },
      wordsToBytes: function (s) {
        for (var i = [], u = 0; u < s.length * 32; u += 8)
          i.push((s[u >>> 5] >>> (24 - (u % 32))) & 255);
        return i;
      },
      bytesToHex: function (s) {
        for (var i = [], u = 0; u < s.length; u++)
          (i.push((s[u] >>> 4).toString(16)), i.push((s[u] & 15).toString(16)));
        return i.join("");
      },
      hexToBytes: function (s) {
        for (var i = [], u = 0; u < s.length; u += 2)
          i.push(parseInt(s.substr(u, 2), 16));
        return i;
      },
      bytesToBase64: function (s) {
        for (var i = [], u = 0; u < s.length; u += 3)
          for (
            var l = (s[u] << 16) | (s[u + 1] << 8) | s[u + 2], c = 0;
            c < 4;
            c++
          )
            u * 8 + c * 6 <= s.length * 8
              ? i.push(f.charAt((l >>> (6 * (3 - c))) & 63))
              : i.push("=");
        return i.join("");
      },
      base64ToBytes: function (s) {
        s = s.replace(/[^A-Z0-9+\/]/gi, "");
        for (var i = [], u = 0, l = 0; u < s.length; l = ++u % 4)
          l != 0 &&
            i.push(
              ((f.indexOf(s.charAt(u - 1)) & (Math.pow(2, -2 * l + 8) - 1)) <<
                (l * 2)) |
                (f.indexOf(s.charAt(u)) >>> (6 - l * 2)),
            );
        return i;
      },
    };
  D.exports = d;
})();
var rt = D.exports,
  m = {
    utf8: {
      stringToBytes: function (f) {
        return m.bin.stringToBytes(unescape(encodeURIComponent(f)));
      },
      bytesToString: function (f) {
        return decodeURIComponent(escape(m.bin.bytesToString(f)));
      },
    },
    bin: {
      stringToBytes: function (f) {
        for (var d = [], s = 0; s < f.length; s++)
          d.push(f.charCodeAt(s) & 255);
        return d;
      },
      bytesToString: function (f) {
        for (var d = [], s = 0; s < f.length; s++)
          d.push(String.fromCharCode(f[s]));
        return d.join("");
      },
    },
  },
  A = m;
/*!
 * Determine if an object is a Buffer
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */ var nt = function (f) {
  return f != null && (N(f) || et(f) || !!f._isBuffer);
};
function N(f) {
  return (
    !!f.constructor &&
    typeof f.constructor.isBuffer == "function" &&
    f.constructor.isBuffer(f)
  );
}
function et(f) {
  return (
    typeof f.readFloatLE == "function" &&
    typeof f.slice == "function" &&
    N(f.slice(0, 0))
  );
}
(function () {
  var f = rt,
    d = A.utf8,
    s = nt,
    i = A.bin,
    u = function (l, c) {
      l.constructor == String
        ? c && c.encoding === "binary"
          ? (l = i.stringToBytes(l))
          : (l = d.stringToBytes(l))
        : s(l)
          ? (l = Array.prototype.slice.call(l, 0))
          : !Array.isArray(l) &&
            l.constructor !== Uint8Array &&
            (l = l.toString());
      for (
        var a = f.bytesToWords(l),
          p = l.length * 8,
          e = 1732584193,
          r = -271733879,
          t = -1732584194,
          n = 271733878,
          o = 0;
        o < a.length;
        o++
      )
        a[o] =
          (((a[o] << 8) | (a[o] >>> 24)) & 16711935) |
          (((a[o] << 24) | (a[o] >>> 8)) & 4278255360);
      ((a[p >>> 5] |= 128 << p % 32), (a[(((p + 64) >>> 9) << 4) + 14] = p));
      for (
        var v = u._ff, w = u._gg, g = u._hh, h = u._ii, o = 0;
        o < a.length;
        o += 16
      ) {
        var U = e,
          V = r,
          z = t,
          H = n;
        ((e = v(e, r, t, n, a[o + 0], 7, -680876936)),
          (n = v(n, e, r, t, a[o + 1], 12, -389564586)),
          (t = v(t, n, e, r, a[o + 2], 17, 606105819)),
          (r = v(r, t, n, e, a[o + 3], 22, -1044525330)),
          (e = v(e, r, t, n, a[o + 4], 7, -176418897)),
          (n = v(n, e, r, t, a[o + 5], 12, 1200080426)),
          (t = v(t, n, e, r, a[o + 6], 17, -1473231341)),
          (r = v(r, t, n, e, a[o + 7], 22, -45705983)),
          (e = v(e, r, t, n, a[o + 8], 7, 1770035416)),
          (n = v(n, e, r, t, a[o + 9], 12, -1958414417)),
          (t = v(t, n, e, r, a[o + 10], 17, -42063)),
          (r = v(r, t, n, e, a[o + 11], 22, -1990404162)),
          (e = v(e, r, t, n, a[o + 12], 7, 1804603682)),
          (n = v(n, e, r, t, a[o + 13], 12, -40341101)),
          (t = v(t, n, e, r, a[o + 14], 17, -1502002290)),
          (r = v(r, t, n, e, a[o + 15], 22, 1236535329)),
          (e = w(e, r, t, n, a[o + 1], 5, -165796510)),
          (n = w(n, e, r, t, a[o + 6], 9, -1069501632)),
          (t = w(t, n, e, r, a[o + 11], 14, 643717713)),
          (r = w(r, t, n, e, a[o + 0], 20, -373897302)),
          (e = w(e, r, t, n, a[o + 5], 5, -701558691)),
          (n = w(n, e, r, t, a[o + 10], 9, 38016083)),
          (t = w(t, n, e, r, a[o + 15], 14, -660478335)),
          (r = w(r, t, n, e, a[o + 4], 20, -405537848)),
          (e = w(e, r, t, n, a[o + 9], 5, 568446438)),
          (n = w(n, e, r, t, a[o + 14], 9, -1019803690)),
          (t = w(t, n, e, r, a[o + 3], 14, -187363961)),
          (r = w(r, t, n, e, a[o + 8], 20, 1163531501)),
          (e = w(e, r, t, n, a[o + 13], 5, -1444681467)),
          (n = w(n, e, r, t, a[o + 2], 9, -51403784)),
          (t = w(t, n, e, r, a[o + 7], 14, 1735328473)),
          (r = w(r, t, n, e, a[o + 12], 20, -1926607734)),
          (e = g(e, r, t, n, a[o + 5], 4, -378558)),
          (n = g(n, e, r, t, a[o + 8], 11, -2022574463)),
          (t = g(t, n, e, r, a[o + 11], 16, 1839030562)),
          (r = g(r, t, n, e, a[o + 14], 23, -35309556)),
          (e = g(e, r, t, n, a[o + 1], 4, -1530992060)),
          (n = g(n, e, r, t, a[o + 4], 11, 1272893353)),
          (t = g(t, n, e, r, a[o + 7], 16, -155497632)),
          (r = g(r, t, n, e, a[o + 10], 23, -1094730640)),
          (e = g(e, r, t, n, a[o + 13], 4, 681279174)),
          (n = g(n, e, r, t, a[o + 0], 11, -358537222)),
          (t = g(t, n, e, r, a[o + 3], 16, -722521979)),
          (r = g(r, t, n, e, a[o + 6], 23, 76029189)),
          (e = g(e, r, t, n, a[o + 9], 4, -640364487)),
          (n = g(n, e, r, t, a[o + 12], 11, -421815835)),
          (t = g(t, n, e, r, a[o + 15], 16, 530742520)),
          (r = g(r, t, n, e, a[o + 2], 23, -995338651)),
          (e = h(e, r, t, n, a[o + 0], 6, -198630844)),
          (n = h(n, e, r, t, a[o + 7], 10, 1126891415)),
          (t = h(t, n, e, r, a[o + 14], 15, -1416354905)),
          (r = h(r, t, n, e, a[o + 5], 21, -57434055)),
          (e = h(e, r, t, n, a[o + 12], 6, 1700485571)),
          (n = h(n, e, r, t, a[o + 3], 10, -1894986606)),
          (t = h(t, n, e, r, a[o + 10], 15, -1051523)),
          (r = h(r, t, n, e, a[o + 1], 21, -2054922799)),
          (e = h(e, r, t, n, a[o + 8], 6, 1873313359)),
          (n = h(n, e, r, t, a[o + 15], 10, -30611744)),
          (t = h(t, n, e, r, a[o + 6], 15, -1560198380)),
          (r = h(r, t, n, e, a[o + 13], 21, 1309151649)),
          (e = h(e, r, t, n, a[o + 4], 6, -145523070)),
          (n = h(n, e, r, t, a[o + 11], 10, -1120210379)),
          (t = h(t, n, e, r, a[o + 2], 15, 718787259)),
          (r = h(r, t, n, e, a[o + 9], 21, -343485551)),
          (e = (e + U) >>> 0),
          (r = (r + V) >>> 0),
          (t = (t + z) >>> 0),
          (n = (n + H) >>> 0));
      }
      return f.endian([e, r, t, n]);
    };
  ((u._ff = function (l, c, a, p, e, r, t) {
    var n = l + ((c & a) | (~c & p)) + (e >>> 0) + t;
    return ((n << r) | (n >>> (32 - r))) + c;
  }),
    (u._gg = function (l, c, a, p, e, r, t) {
      var n = l + ((c & p) | (a & ~p)) + (e >>> 0) + t;
      return ((n << r) | (n >>> (32 - r))) + c;
    }),
    (u._hh = function (l, c, a, p, e, r, t) {
      var n = l + (c ^ a ^ p) + (e >>> 0) + t;
      return ((n << r) | (n >>> (32 - r))) + c;
    }),
    (u._ii = function (l, c, a, p, e, r, t) {
      var n = l + (a ^ (c | ~p)) + (e >>> 0) + t;
      return ((n << r) | (n >>> (32 - r))) + c;
    }),
    (u._blocksize = 16),
    (u._digestsize = 16),
    (k.exports = function (l, c) {
      if (l == null) throw new Error("Illegal argument " + l);
      var a = f.wordsToBytes(u(l, c));
      return c && c.asBytes
        ? a
        : c && c.asString
          ? i.bytesToString(a)
          : f.bytesToHex(a);
    }));
})();
var at = k.exports;
const E = L(at),
  ot = { class: "form-card" },
  st = { class: "field-row" },
  ut = { class: "label" },
  lt = { class: "field-row" },
  it = { class: "label" },
  ft = { class: "field-row" },
  ct = { class: "label" },
  dt = {
    __name: "ChangePasswordPage",
    setup(f) {
      const { t: d } = X(),
        s = M(),
        i = P(""),
        u = P(""),
        l = P(""),
        c = P(!1),
        a = (r) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d\S]{6,20}$/.test(r),
        p = async (r, t = "dark") => {
          await (
            await j.create({ message: r, duration: 1500, color: t })
          ).present();
        },
        e = async () => {
          if (!i.value) return p(d("plsEnterOldPwd"), "danger");
          if (!u.value) return p(d("plsEnterNewPwd"), "danger");
          if (!a(u.value)) return p(d("wrongPasswordFormat"), "danger");
          if (!l.value) return p(d("plsEnterConfirmPwd"), "danger");
          if (u.value !== l.value) return p(d("twicePwdNoSame"), "danger");
          const r = s.selfInfo.userID;
          if (!r) return p(d("settingsFailed"), "danger");
          c.value = !0;
          try {
            (await Y({
              userID: r,
              currentPassword: E(i.value),
              newPassword: E(u.value),
              platform: b(),
            }),
              await p(d("changedSuccessfully"), "success"),
              await s.userLogout());
          } catch (t) {
            await p(
              (t == null ? void 0 : t.errMsg) ||
                (t == null ? void 0 : t.message) ||
                d("changePasswordFailed"),
              "danger",
            );
          } finally {
            c.value = !1;
          }
        };
      return (r, t) => (
        W(),
        O(_(Q), null, {
          default: F(() => [
            x(
              _(Z),
              { class: "ion-no-border" },
              {
                default: F(() => [
                  x(_($), null, {
                    default: F(() => [
                      x(
                        _(S),
                        { slot: "start" },
                        {
                          default: F(() => [
                            x(_(G), {
                              "default-href": "/mine/privacy",
                              text: "",
                            }),
                          ]),
                          _: 1,
                        },
                      ),
                      x(_(K), null, {
                        default: F(() => [C(B(_(d)("changePassword")), 1)]),
                        _: 1,
                      }),
                      x(
                        _(S),
                        { slot: "end" },
                        {
                          default: F(() => [
                            x(
                              _(R),
                              {
                                class: "confirm-btn",
                                disabled: c.value,
                                onClick: e,
                              },
                              { default: F(() => [C(B(_(d)("ok")), 1)]), _: 1 },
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
            x(
              _(q),
              { class: "page-bg" },
              {
                default: F(() => [
                  y("div", ot, [
                    y("div", st, [
                      y("span", ut, B(_(d)("oldPwdLabel")), 1),
                      T(
                        y(
                          "input",
                          {
                            "onUpdate:modelValue":
                              t[0] || (t[0] = (n) => (i.value = n)),
                            class: "input",
                            type: "password",
                            autocomplete: "current-password",
                            autofocus: "",
                          },
                          null,
                          512,
                        ),
                        [[I, i.value]],
                      ),
                    ]),
                    t[3] || (t[3] = y("div", { class: "divider" }, null, -1)),
                    y("div", lt, [
                      y("span", it, B(_(d)("newPwdLabel")), 1),
                      T(
                        y(
                          "input",
                          {
                            "onUpdate:modelValue":
                              t[1] || (t[1] = (n) => (u.value = n)),
                            class: "input",
                            type: "password",
                            autocomplete: "new-password",
                          },
                          null,
                          512,
                        ),
                        [[I, u.value]],
                      ),
                    ]),
                    t[4] || (t[4] = y("div", { class: "divider" }, null, -1)),
                    y("div", ft, [
                      y("span", ct, B(_(d)("confirmNewPwdLabel")), 1),
                      T(
                        y(
                          "input",
                          {
                            "onUpdate:modelValue":
                              t[2] || (t[2] = (n) => (l.value = n)),
                            class: "input",
                            type: "password",
                            autocomplete: "new-password",
                            onKeyup: J(e, ["enter"]),
                          },
                          null,
                          544,
                        ),
                        [[I, l.value]],
                      ),
                    ]),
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
  wt = tt(dt, [["__scopeId", "data-v-3f58c2be"]]);
export { wt as default };
