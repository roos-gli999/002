// 修改此文件即可切换自建后端；不要填入原应用节点。
// 安卓真机默认连接当前电脑的 WLAN 地址；网络变化后修改 nativeApiOrigin 再同步 APK。
const isNative =
  window.location.protocol === "capacitor:" ||
  (window.location.hostname === "localhost" && !window.location.port);
const nativeApiOrigin = "https://www.zhujimantou.top";
const webApiOrigin = `${window.location.protocol}//${window.location.hostname}:48180`;

window.__XCP_CONFIG__ = Object.assign(
  {
    apiOrigin: isNative ? nativeApiOrigin : webApiOrigin,
  },
  window.__XCP_CONFIG__ || {},
);
