/* 调试 1.9.0：测 Forward 的 HTTP 是否缓存了空结果——同接口 加/不加 随机参数 对比 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：缓存绕过对比",
  version: "1.9.0",
  requiredVersion: "0.0.1",
  description: "调试模块：同一个接口，带随机参数 / 不带，各查一次看 list 数",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var UAX = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
var BASE = "https://api.juliang.live/api/provide/vod";

async function probe(params, tag) {
  try {
    var r = await Widget.http.get(BASE, { headers: { "User-Agent": UAX }, timeout: 8000, params: params });
    var d = r && r.data;
    var n = -1;
    if (d && typeof d === "object") n = (d.list || []).length;
    return tag + " list=" + n;
  } catch (e) { return tag + " ERR " + String((e && e.message) || e).slice(0, 40); }
}

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];
  var a = await probe({ ac: "videolist", wd: kw }, "plain");
  out.push({ name: a, description: "A", url: "https://example.com/c?a", playerType: "system" });
  var cb = "x" + Math.floor(Math.random() * 1e9);
  var b = await probe({ ac: "videolist", wd: kw, cb: cb }, "with cb");
  out.push({ name: b, description: "B", url: "https://example.com/c?b", playerType: "system" });
  var c = await probe({ ac: "videolist", wd: kw, cb: "y" + Date.now() }, "with ts");
  out.push({ name: c, description: "C", url: "https://example.com/c?c", playerType: "system" });
  return out;
}
