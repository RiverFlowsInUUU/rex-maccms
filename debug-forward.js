/* 调试 1.8.0：只查 4 个主力源，看 list 条数 / 精确匹配条数 / 分集数 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：4主力源明细",
  version: "1.8.0",
  requiredVersion: "0.0.1",
  description: "调试模块：依次查 巨量/暴风/非凡/光速 四个源，显示 list、标题精确命中、分集数",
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

var UA3 = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

function nz(s) { return String(s || "").toLowerCase().replace(/[\s:：·\-_—–（）()【】\[\]《》"'“”‘’,.，。！!？?]/g, "").replace(/第[一二三四五六七八九十0-9]+季/g, ""); }

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var picks = [0, 1, 2, 5]; // 巨量 暴风 非凡 光速
  var out = [];
  for (var p = 0; p < picks.length; p++) {
    var src = SOURCES[picks[p]];
    try {
      var r = await Widget.http.get(src.base, { headers: { "User-Agent": UA3 }, timeout: 8000, params: { ac: "videolist", wd: kw } });
      var d = r && r.data;
      var lst = (d && typeof d === "object" && d.list) || [];
      var exact = 0, play = 0, ex = "";
      for (var i = 0; i < lst.length; i++) {
        var nm = String(lst[i].vod_name || "");
        if (nz(nm).indexOf(nz(kw)) >= 0) {
          exact++;
          if (lst[i].vod_play_url) play++;
          if (!ex) ex = nm;
        }
      }
      out.push({ name: src.name + ": list=" + lst.length + " 命中=" + exact + " 有线路=" + play + (ex ? " 例:" + ex : ""), description: src.name, url: "https://example.com/x?" + p, playerType: "system" });
    } catch (e) {
      out.push({ name: src.name + " ERR " + String((e && e.message) || e).slice(0, 60), description: src.name, url: "https://example.com/x?" + p, playerType: "system" });
    }
  }
  return out;
}
