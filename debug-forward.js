/* 调试 1.6.0：对比 并发4 / 串行(间隔) 时 22 个源有多少能返回 list */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：低并发扫描",
  version: "1.6.0",
  requiredVersion: "0.0.1",
  description: "调试模块：并发4 vs 串行依次查 22 个采集站，看返回 list 的源数",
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
    if (d && typeof d === "object") return { n: (d.list || []).length, total: d.total };
    return { n: 0, total: -1 };
  } catch (e) { return { n: -1, total: -1 }; }
}

function sleep(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];

  // A: 并发4
  var t0 = Date.now();
  var res4 = [];
  var next = 0;
  async function worker() {
    while (next < SOURCES.length) {
      var i = next++;
      res4[i] = await one(SOURCES[i], kw);
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  var hits4 = res4.filter(function (x) { return x.n > 0; }).length;
  var errs4 = res4.filter(function (x) { return x.n < 0; }).length;
  out.push({ name: "并发4: hits=" + hits4 + " errs=" + errs4 + " ms=" + (Date.now() - t0) + " | " + res4.map(function (x) { return x.n; }).join(","), description: "A", url: "https://example.com/dbg.m3u8?A", playerType: "system" });

  // B: 串行（间隔 200ms），最多 8 个源控制耗时
  var t1 = Date.now();
  var arr = [];
  for (var k = 0; k < 8; k++) {
    arr.push((await one(SOURCES[k], kw)).n);
    await sleep(200);
  }
  out.push({ name: "串行8: " + arr.join(",") + " ms=" + (Date.now() - t1), description: "B", url: "https://example.com/dbg.m3u8?B", playerType: "system" });

  // C: 单源（巨量）再打一次
  var c = await one(SOURCES[0], kw);
  out.push({ name: "再测巨量: n=" + c.n + " total=" + c.total, description: "C", url: "https://example.com/dbg.m3u8?C", playerType: "system" });
  return out;
}
