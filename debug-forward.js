/* 调试 1.12.0：换 UA 试巨量接口，看是不是 UA 被那边挡了 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：换 UA 试",
  version: "1.12.0",
  requiredVersion: "0.0.1",
  description: "调试模块：用几种 UA 各查一次巨量接口，看哪种能拿到 list",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var BASE = "https://api.juliang.live/api/provide/vod";

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var uas = [
    ["iphone-safari", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1"],
    ["okhttp", "okhttp/4.9.3"],
    ["desktop-chrome-win", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"],
    ["curl", "curl/8.4.0"]
  ];
  var out = [];
  for (var i = 0; i < uas.length; i++) {
    try {
      var r = await Widget.http.get(BASE, { headers: { "User-Agent": uas[i][1] }, timeout: 8000, params: { ac: "videolist", wd: kw } });
      var d = r && r.data;
      var n = d && typeof d === "object" ? ((d.list || []).length) : -2;
      out.push({ name: uas[i][0] + ": list=" + n, description: "u" + i, url: "https://example.com/u?" + i, playerType: "system" });
    } catch (e) {
      out.push({ name: uas[i][0] + " ERR " + String((e && e.message) || e).slice(0, 40), description: "u" + i, url: "https://example.com/u?" + i + "e", playerType: "system" });
    }
  }
  return out;
}
