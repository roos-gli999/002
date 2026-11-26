const i = "io.openim.app/addFriend/",
  e = "io.openim.app/joinGroup/",
  r = "onechat://login/",
  s = (n) => `${i}${n}`,
  o = (n) => `${e}${n}`,
  p = (n) => {
    const t = String(n || "").trim();
    return t
      ? t.startsWith(i)
        ? { type: "friend", id: t.slice(i.length) }
        : t.startsWith(e)
          ? { type: "group", id: t.slice(e.length) }
          : t.startsWith(r)
            ? { type: "login", id: t.slice(r.length) }
            : /^[a-zA-Z0-9_-]{1,64}$/.test(t)
              ? { type: "raw", id: t }
              : null
      : null;
  };
export { o as a, s as b, p };
