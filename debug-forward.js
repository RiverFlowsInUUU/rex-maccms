/* 调试 1.11.0：同一个接口，params 写法 vs 手动 URL 编码写法，同一次调用里对比；并显示收到的片名 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：两种写法同轮对比",
  version: "1.11.0",
  requiredVersion: "0.0.1",
  description: "调试模块：同一次调用里同时用 params 和 encodeURIComponent 查巨量，并显示片名原文",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var UAX = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
var BASE = "https://api.juliang.live/api/provide/vod";

function nOf(d) { return (d && typeof d === "object" && d.list) ? d.list.length : -2; }

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "");
  var out = [];
  out.push({ name: "kw=[" + kw + "] len=" + kw.length, description: "K", url: "https://example.com/e?k", playerType: "system" });

  try {
    var r1 = await Widget.http.get(BASE, { headers: { "User-Agent": UAX }, timeout: 8000, params: { ac: "videolist", wd: kw } });
    out.push({ name: "params: list=" + nOf(r1 && r1.data), description: "P", url: "https://example.com/e?p", playerType: "system" });
  } catch (e) { out.push({ name: "params ERR " + String((e && e.message) || e).slice(0, 50), description: "P", url: "https://example.com/e?p2", playerType: "system" }); }

  try {
    var u2 = BASE + "?ac=videolist&wd=" + encodeURIComponent(kw);
    var r2 = await Widget.http.get(u2, { headers: { "User-Agent": UAX }, timeout: 8000 });
    out.push({ name: "encodeURIComponent: list=" + nOf(r2 && r2.data), description: "E", url: "https://example.com/e?e", playerType: "system" });
  } catch (e2) { out.push({ name: "enc ERR " + String((e2 && e2.message) || e2).slice(0, 50), description: "E", url: "https://example.com/e?e2", playerType: "system" }); }

  try {
    var u3 = BASE + "?ac=videolist&wd=" + kw;
    var r3 = await Widget.http.get(u3, { headers: { "User-Agent": UAX }, timeout: 8000 });
    out.push({ name: "rawChinese: list=" + nOf(r3 && r3.data), description: "R", url: "https://example.com/e?r", playerType: "system" });
  } catch (e3) { out.push({ name: "raw ERR " + String((e3 && e3.message) || e3).slice(0, 50), description: "R", url: "https://example.com/e?r2", playerType: "system" }); }

  return out;
}
