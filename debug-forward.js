/* 调试 1.5.0：模拟 loadResource 的并发查询，看 22 个源并发时 Forward 能成功几个 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：22 源并发",
  version: "1.5.0",
  requiredVersion: "0.0.1",
  description: "调试模块：并发查 22 个采集站，报告成功数/失败原因",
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

async function one(src, kw, useParams) {
  try {
    var r;
    if (useParams) {
      r = await Widget.http.get(src.base, { headers: { "User-Agent": "Mozilla/5.0" }, timeout: 10000, params: { ac: "videolist", wd: kw } });
    } else {
      r = await Widget.http.get(src.base + "?ac=videolist&wd=" + encodeURIComponent(kw), { headers: { "User-Agent": "Mozilla/5.0" }, timeout: 10000 });
    }
    var d = r && r.data;
    var n = 0, msg = "";
    if (typeof d === "string") { msg = "string len=" + d.length; }
    else if (d && typeof d === "object") { n = (d.list || []).length; msg = "total=" + d.total + " list=" + n + " msg=" + d.msg; }
    return { ok: true, n: n, msg: msg };
  } catch (e) {
    return { ok: false, n: -1, msg: String((e && e.message) || e).slice(0, 80) };
  }
}

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var out = [];
  // A: 22 源并发（params）
  var t0 = Date.now();
  var all = await Promise.all(SOURCES.map(function (s) { return one(s, kw, true); }));
  var ok = all.filter(function (x) { return x.ok; }).length;
  var hit = all.filter(function (x) { return x.n > 0; }).length;
  var errs = all.filter(function (x) { return !x.ok; });
  out.push({
    name: "并发22(params): ok=" + ok + " 有list=" + hit + " ms=" + (Date.now() - t0) + (errs.length ? " | err: " + errs[0].msg : ""),
    description: "A", url: "https://example.com/dbg.m3u8?A", playerType: "system"
  });

  // B: 串行 3 个源
  var t1 = Date.now();
  var seq = [];
  for (var i = 0; i < 3 && i < SOURCES.length; i++) seq.push(await one(SOURCES[i], kw, true));
  out.push({
    name: "串行3: " + seq.map(function (x) { return (x.ok ? "" : "ERR ") + x.n; }).join(" / ") + " ms=" + (Date.now() - t1),
    description: "B", url: "https://example.com/dbg.m3u8?B", playerType: "system"
  });

  // C: 失败源明细（最多 3 个）
  for (var k = 0; k < Math.min(3, errs.length); k++) {
    out.push({ name: "err" + k + ": " + errs[k].msg, description: "C", url: "https://example.com/dbg.m3u8?C" + k, playerType: "system" });
  }
  return out;
}
