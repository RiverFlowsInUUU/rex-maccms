/* 调试 1.13.0：把 Forward 发出去的中文 params 交给 httpbin 回显，看它到底编成了什么 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：httpbin 回显",
  version: "1.13.0",
  requiredVersion: "0.0.1",
  description: "调试模块：请求 httpbin.org/get 回显 Forward 实际发出的 URL 参数",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];
  try {
    var r = await Widget.http.get("https://httpbin.org/get", { headers: { "User-Agent": "ForwardDebug/1" }, timeout: 10000, params: { ac: "videolist", wd: kw } });
    var d = r && r.data;
    var url = d && d.url ? String(d.url) : "(no url)";
    var args = d && d.args ? JSON.stringify(d.args) : "(no args)";
    out.push({ name: "URL: " + url.slice(0, 220), description: "U", url: "https://example.com/z?1", playerType: "system" });
    out.push({ name: "args: " + args.slice(0, 120), description: "A", url: "https://example.com/z?2", playerType: "system" });
    var h = d && d.headers ? d.headers : {};
    out.push({ name: "headers: " + JSON.stringify(h).slice(0, 200), description: "H", url: "https://example.com/z?3", playerType: "system" });
  } catch (e) {
    out.push({ name: "ERR " + String((e && e.message) || e).slice(0, 160), description: "E", url: "https://example.com/z?e", playerType: "system" });
  }
  return out;
}
