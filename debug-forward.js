/* 调试 1.6.1：并发 4（不用 setTimeout）扫描 22 个采集站，看命中数 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：并发4扫描",
  version: "1.6.1",
  requiredVersion: "0.0.1",
  description: "调试模块：并发4 依次查 22 个采集站，看返回 list 的源数",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

var SOURCES = [
  { name: "巨量", base: "https://api.juliang.live/api/provide/vod" },
  { name: "暴风", base: "https://app.bfzyapi.com/api.php/provide/vod" },
  { name: "非凡", base: "https://api.ffzyapi.com/api.php/provide/vod" },
  { name: "长长", base: "https://api.changzhang.tv/api.php/provide/vod" },
  { name: "电影天堂", base: "https://api.dyttcj.com/api.php/provide/vod" },
  { name: "光速", base: "https://api.guangsuapi.com/api.php/provide/vod" },
  { name: "新蓝", base: "https://api.xinlangapi.com/xinlangapi.php/provide/vod" },
  { name: "豪华", base: "https://hhzyapi.com/api.php/provide/vod" },
  { name: "金鹰", base: "https://jinyingzy.com/api.php/provide/vod" },
  { name: "极速", base: "https://jszyapi.com/api.php/provide/vod" },
  { name: "红牛", base: "https://www.hongniuzy2.com/api.php/provide/vod" },
  { name: "速播", base: "https://subocaiji.com/api.php/provide/vod" },
  { name: "虎牙", base: "https://www.huyaapi.com/api.php/provide/vod" },
  { name: "量子", base: "https://cj.lziapi.com/api.php/provide/vod" },
  { name: "大峥", base: "https://cdn.dzzyapi.com/api.php/provide/vod" },
  { name: "如意", base: "https://cj.rycjapi.com/api.php/provide/vod" },
  { name: "百度", base: "https://api.apibdzy.com/api.php/provide/vod" },
  { name: "360", base: "https://360zy.com/api.php/provide/vod" },
  { name: "乐丹", base: "https://lovedan.net/api.php/provide/vod" },
  { name: "风启", base: "https://fqzy.me/api.php/provide/vod" },
  { name: "麦田", base: "https://www.mdzyapi.com/api.php/provide/vod" },
  { name: "爱看", base: "https://ikunzyapi.com/api.php/provide/vod" }
];

var UA2 = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

async function one(src, kw) {
  try {
    var r = await Widget.http.get(src.base, { headers: { "User-Agent": UA2 }, timeout: 8000, params: { ac: "videolist", wd: kw } });
    var d = r && r.data;
    if (d && typeof d === "object") return { n: (d.list || []).length };
    return { n: 0 };
  } catch (e) { return { n: -1 }; }
}

async function scan(pool, kw) {
  var res = new Array(SOURCES.length);
  var idx = 0;
  var worker = async function () {
    while (idx < SOURCES.length) {
      var k = idx; idx = idx + 1;
      res[k] = await one(SOURCES[k], kw);
    }
  };
  var ws = [];
  for (var w = 0; w < pool; w++) ws.push(worker());
  await Promise.all(ws);
  return res.map(function (x) { return x && x.n; });
}

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];
  var t0 = Date.now();
  var a = await scan(4, kw);
  out.push({ name: "并发4: hits=" + a.filter(function (n) { return n > 0; }).length + " err=" + a.filter(function (n) { return n < 0; }).length + " ms=" + (Date.now() - t0), description: "A", url: "https://example.com/dbg.m3u8?A", playerType: "system" });
  out.push({ name: "n: " + a.join(","), description: "B", url: "https://example.com/dbg.m3u8?B", playerType: "system" });
  var t1 = Date.now();
  var b = await scan(1, kw);
  out.push({ name: "串行(并发1): hits=" + b.filter(function (n) { return n > 0; }).length + " ms=" + (Date.now() - t1), description: "C", url: "https://example.com/dbg.m3u8?C", playerType: "system" });
  out.push({ name: "n: " + b.join(","), description: "D", url: "https://example.com/dbg.m3u8?D", playerType: "system" });
  return out;
}
