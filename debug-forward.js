/* 调试用 1.4.0：对比 Forward 里三种中文查询写法哪种能查出 list */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：中文查询三种写法",
  version: "1.4.0",
  requiredVersion: "0.0.1",
  description: "调试模块：对比 params / 原始中文 URL / encodeURIComponent 三种写法",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

function stat(d) {
  if (typeof d === "string") return "string len=" + d.length + " head=" + d.slice(0, 50);
  if (d && typeof d === "object") return "object total=" + d.total + " list=" + ((d.list || []).length) + " msg=" + d.msg;
  return "data=" + d;
}

async function loadResource(params) {
  var ua = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
  var base = "https://api.juliang.live/api/provide/vod";
  var kw = "琅琊榜";
  var out = [];
  var tries = [
    ["D params", function () { return Widget.http.get(base, { headers: { "User-Agent": ua }, timeout: 10000, params: { ac: "videolist", wd: kw } }); }],
    ["E rawURL", function () { return Widget.http.get(base + "?ac=videolist&wd=" + kw, { headers: { "User-Agent": ua }, timeout: 10000 }); }],
    ["F encodeURIComponent", function () { return Widget.http.get(base + "?ac=videolist&wd=" + encodeURIComponent(kw), { headers: { "User-Agent": ua }, timeout: 10000 }); }]
  ];
  for (var i = 0; i < tries.length; i++) {
    try {
      var r = await tries[i][1]();
      out.push({
        name: tries[i][0] + " → " + stat(r && r.data),
        description: tries[i][0],
        url: "https://example.com/debug.m3u8?t=" + i,
        playerType: "system"
      });
    } catch (e) {
      out.push({ name: tries[i][0] + " ERR " + String((e && e.message) || e), description: tries[i][0], url: "https://example.com/debug.m3u8?t=" + i + "e", playerType: "system" });
    }
  }
  return out;
}
