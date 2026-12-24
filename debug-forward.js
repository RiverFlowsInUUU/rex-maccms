/* 调试 1.15.0：看 Forward 出网的 IP（origin）与浏览器是否一致 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：出网 IP",
  version: "1.15.0",
  requiredVersion: "0.0.1",
  description: "调试模块：请求 httpbin 看 Forward 的出口 IP/地区",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

async function loadResource(params) {
  var out = [];
  try {
    var r = await Widget.http.get("https://httpbin.org/get", { timeout: 10000 });
    var d = r && r.data;
    var origin = (d && d.origin) || "(none)";
    out.push({ name: "Forward origin: " + String(origin).slice(0, 80), description: "O", url: "https://example.com/ip?o", playerType: "system" });
  } catch (e) {
    out.push({ name: "httpbin ERR " + String((e && e.message) || e).slice(0, 80), description: "E", url: "https://example.com/ip?e", playerType: "system" });
  }
  try {
    var r2 = await Widget.http.get("https://ipapi.co/json/", { timeout: 10000 });
    var d2 = r2 && r2.data;
    var c = d2 && d2.country_name ? (d2.country_name + "/" + d2.region + "/" + d2.city) : "(none)";
    out.push({ name: "ipapi: " + String(c).slice(0, 80), description: "C", url: "https://example.com/ip?c", playerType: "system" });
  } catch (e2) {
    out.push({ name: "ipapi ERR " + String((e2 && e2.message) || e2).slice(0, 80), description: "E2", url: "https://example.com/ip?e2", playerType: "system" });
  }
  return out;
}
