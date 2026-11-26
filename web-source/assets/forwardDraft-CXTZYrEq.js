let n = [],
  a = { mode: "forward" };
const t = (e = [], r = {}) => {
    ((n = Array.isArray(e) ? [...e] : []),
      (a = {
        mode: r.mode || "forward",
        card: r.card || null,
        meeting: r.meeting || null,
        remark: r.remark || "",
      }));
  },
  d = (e, r = "") => {
    ((n = []),
      (a = {
        mode: "recommend",
        card: e || null,
        meeting: null,
        remark: r || "",
      }));
  },
  o = (e, r = "") => {
    ((n = []),
      (a = {
        mode: "meeting",
        card: null,
        meeting: e || null,
        remark: r || "",
      }));
  },
  s = () => {
    const e = n;
    return ((n = []), e);
  },
  l = () => {
    const e = a;
    return (
      (a = { mode: "forward", card: null, meeting: null, remark: "" }),
      e
    );
  };
export { t as a, l as b, d as c, o as s, s as t };
