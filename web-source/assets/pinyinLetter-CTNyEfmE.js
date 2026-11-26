const s = [
    ["A", "吖"],
    ["B", "八"],
    ["C", "嚓"],
    ["D", "哒"],
    ["E", "蛾"],
    ["F", "发"],
    ["G", "旮"],
    ["H", "哈"],
    ["J", "讥"],
    ["K", "咔"],
    ["L", "垃"],
    ["M", "妈"],
    ["N", "拿"],
    ["O", "哦"],
    ["P", "啪"],
    ["Q", "期"],
    ["R", "然"],
    ["S", "撒"],
    ["T", "塌"],
    ["W", "挖"],
    ["X", "昔"],
    ["Y", "压"],
    ["Z", "匝"],
  ],
  a = (e) => /[\u4e00-\u9fff]/.test(e),
  c = (e = "") => {
    const r = String(e || "").trim();
    if (!r) return "#";
    const t = r[0];
    if (/[A-Za-z]/.test(t)) return t.toUpperCase();
    if (!a(t)) return "#";
    let o = "Z";
    for (let n = s.length - 1; n >= 0; n -= 1) {
      const [f, i] = s[n];
      if (t.localeCompare(i, "zh-CN") >= 0) {
        o = f;
        break;
      }
    }
    return o;
  },
  _ = "ABCDEFGHJKLMNOPQRSTWXYZ#".split(""),
  u = (e) => {
    if (!e) return "";
    const r = new Date(e).getTime();
    if (!Number.isFinite(r) || r <= 0) return "";
    const t = Date.now() - r;
    return t < 6e4
      ? "刚刚"
      : t < 36e5
        ? `${Math.floor(t / 6e4)}分钟前`
        : t < 864e5
          ? `${Math.floor(t / 36e5)}小时前`
          : t < 7 * 864e5
            ? `${Math.floor(t / 864e5)}天前`
            : "很久以前";
  },
  l = (e, r) => {
    if (r) return "在线";
    const t = u(e);
    return t ? `最近在线 ${t}` : "";
  };
export { _ as L, l as f, c as g };
