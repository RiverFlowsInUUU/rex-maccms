/* 调试用 1.3.0：在 Forward 里实测 Widget.http.get 能否访问采集站接口 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：loadResource 网络自检",
  version: "1.3.0",
  requiredVersion: "0.0.1",
  description: "调试模块：在 loadResource 里实测 Widget.http.get 访问采集站接口的结果",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

function brief(v) {
  var s;
  if (v === null || v === undefined) s = String(v);
  else if (typeof v === "object") { try { s = JSON.stringify(v); } catch (e) { s = "[obj]"; } }
  else s = String(v);
  if (s.length > 160) s = s.slice(0, 160) + "…";
  return s;
}

async function loadResource(params) {
  var out = [];
  var ua = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
  var url = "https://api.juliang.live/api/provide/vod?ac=videolist&wd=" + encodeURIComponent(String((params && params.seriesName) || "琅琊榜"));

  // A: 带 headers + timeout:10000（我们正式模块的写法）
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": ua }, timeout: 10000 });
    var d = r && r.data;
    var desc;
    if (typeof d === "string") { desc = "typeof string len=" + d.length + " head=" + d.slice(0, 60); }
    else if (d && typeof d === "object") { desc = "typeof object list=" + ((d.list || []).length) + " keys=" + Object.keys(d).slice(0, 5).join(","); }
    else desc = "data=" + brief(d);
    out.push({ name: "A ok status=" + (r && r.status) + " | " + desc, description: "A", url: "https://example.com/debug.m3u8?a=1", playerType: "system" });
  } catch (e) {
    out.push({ name: "A ERR " + String((e && e.message) || e), description: "A", url: "https://example.com/debug.m3u8?a=2", playerType: "system" });
  }

  // B: 只带 headers（不带 timeout）
  try {
    var r2 = await Widget.http.get(url, { headers: { "User-Agent": ua } });
    var d2 = r2 && r2.data;
    out.push({ name: "B ok " + (typeof d2 === "string" ? ("string len=" + d2.length) : ("object list=" + ((d2 && d2.list) || []).length)), description: "B", url: "https://example.com/debug.m3u8?b=1", playerType: "system" });
  } catch (e2) {
    out.push({ name: "B ERR " + String((e2 && e2.message) || e2), description: "B", url: "https://example.com/debug.m3u8?b=2", playerType: "system" });
  }

  // C: 换个站点（百度）
  try {
    var r3 = await Widget.http.get("https://www.baidu.com/", { headers: { "User-Agent": ua } });
    out.push({ name: "C baidu ok status=" + (r3 && r3.status) + " " + (typeof (r3 && r3.data)) + " len=" + String((r3 && r3.data && r3.data.length) || 0), description: "C", url: "https://example.com/debug.m3u8?c=1", playerType: "system" });
  } catch (e3) {
    out.push({ name: "C ERR " + String((e3 && e3.message) || e3), description: "C", url: "https://example.com/debug.m3u8?c=2", playerType: "system" });
  }
  return out;
}
