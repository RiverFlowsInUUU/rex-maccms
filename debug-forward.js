/* 调试 1.10.0：把 Forward 从巨量接口拿回来的原始响应内容显示在卡片里 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：原始响应",
  version: "1.10.0",
  requiredVersion: "0.0.1",
  description: "调试模块：显示 Forward 拿到的巨量接口原始响应",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var UAX = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
var BASE = "https://api.juliang.live/api/provide/vod";

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];
  try {
    var r = await Widget.http.get(BASE, { headers: { "User-Agent": UAX }, timeout: 8000, params: { ac: "videolist", wd: kw } });
    var d = r && r.data;
    var keys = "?", head = "?";
    if (d && typeof d === "object") {
      keys = Object.keys(d).join(",");
      try { head = JSON.stringify(d).slice(0, 140); } catch (e) { head = "[stringify err]"; }
    } else if (typeof d === "string") {
      keys = "string len=" + d.length;
      head = d.slice(0, 140);
    } else keys = typeof d;
    out.push({ name: "keys: " + keys, description: "A", url: "https://example.com/d?a", playerType: "system" });
    out.push({ name: "head: " + head, description: "B", url: "https://example.com/d?b", playerType: "system" });
  } catch (e) {
    out.push({ name: "ERR " + String((e && e.message) || e).slice(0, 100), description: "E", url: "https://example.com/d?e", playerType: "system" });
  }
  return out;
}
