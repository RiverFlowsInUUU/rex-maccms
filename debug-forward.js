/* 调试 1.16.0：请求头对比（Accept / Referer / Accept-Encoding），看巨量接口挑哪一项 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：请求头对比",
  version: "1.16.0",
  requiredVersion: "0.0.1",
  description: "调试模块：同一次调用里对比不同 Accept/Referer 请求头拿到的 list 数",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var BASE = "https://api.juliang.live/api/provide/vod";
var IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1";

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var sets = [
    ["base", { "User-Agent": IPHONE_UA }],
    ["accept-html", { "User-Agent": IPHONE_UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" }],
    ["referer", { "User-Agent": IPHONE_UA, "Referer": "https://api.juliang.live/" }],
    ["accept-json", { "User-Agent": IPHONE_UA, "Accept": "application/json,text/plain,*/*" }],
    ["gzip-only", { "User-Agent": IPHONE_UA, "Accept-Encoding": "gzip" }]
  ];
  var out = [];
  for (var i = 0; i < sets.length; i++) {
    try {
      var r = await Widget.http.get(BASE, { headers: sets[i][1], timeout: 8000, params: { ac: "videolist", wd: kw } });
      var d = r && r.data;
      var n = d && typeof d === "object" ? ((d.list || []).length) : -2;
      out.push({ name: sets[i][0] + ": list=" + n, description: "h" + i, url: "https://example.com/h?" + i, playerType: "system" });
    } catch (e) {
      out.push({ name: sets[i][0] + " ERR " + String((e && e.message) || e).slice(0, 30), description: "h" + i, url: "https://example.com/h?" + i + "e", playerType: "system" });
    }
  }
  return out;
}
