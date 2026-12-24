/* ForwardWidget 模块：苹果CMS v10 采集站聚合播放资源（Forward 版）
 * 与同仓库的 Rex 版 maccms.js 共用同一份 22 个采集站 SOURCES 和匹配逻辑；
 * 区别只在网络层：Forward 规范是 Widget.http.get(url, { headers, timeout: 毫秒 })，
 * 模块入口是 modules 里 id/functionName 都为 loadResource、type 为 stream 的模块。
 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：findInSource 逐源",
  version: "1.7.0",
  requiredVersion: "0.0.1",
  description: "调试模块：用正式版同一套 findInSource 查琅琊榜，显示每个源返回几条资源",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    {
      id: "loadResource",
      title: "影视资源",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
  ],
  search: {
    title: "搜索采集站",
    functionName: "search",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

// 苹果CMS v10 采集站接口（2026-12-24 实测能返回结果、且有片可查的）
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

var UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

function normTitle(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[\s:：·\-_—–（）()【】\[\]《》"'“”‘’,.，。！!？?]/g, "")
    .replace(/第[一二三四五六七八九十0-9]+季/g, "")
    .replace(/(电影解说|影视解说|解说|预告片|花絮|完整版|国语|粤语|中字)/g, "");
}

function cnNum(s) {
  var map = { "一": 1, "二": 2, "两": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10 };
  if (/^\d+$/.test(s)) return Number(s);
  if (s === "十") return 10;
  if (s.length === 2 && s[0] === "十") return 10 + (map[s[1]] || 0);
  if (s.length === 2 && s[1] === "十") return (map[s[0]] || 0) * 10;
  return map[s] || 0;
}

function seasonOf(vodName) {
  var m = String(vodName || "").match(/第\s*([一二两三四五六七八九十0-9]+)\s*季/);
  return m ? cnNum(m[1]) : 0;
}

var BAD_CAT = /(短剧|爽文|听书|有声|小说|音乐|MV|直播|福利|伦理|理论|情色|写真|成人|无码|有码|偷拍|巨乳|做爱|萝莉|解说|影评|预告|花絮|速看|一口气|拉片|混剪|片段|盘点|拆解|剧情解析)/i;

function isBadEntry(vod) {
  return BAD_CAT.test(String(vod.type_name || "")) || BAD_CAT.test(String(vod.vod_name || ""));
}

function matchTitle(vodName, want) {
  var a = normTitle(vodName);
  var b = normTitle(want);
  if (!a || !b) return 0;
  if (a === b) return 3;
  if (a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return 2;
  return 0;
}

// 剧集要卡季数：片名里写明了另一季的跳过（没写季数的算通用）
function seasonOk(vodName, season, type) {
  if (type !== "tv" || season <= 1) {
    var s0 = seasonOf(vodName);
    return !(s0 > 1 && season <= 1);
  }
  var s = seasonOf(vodName);
  return s === 0 || s === season;
}

function parseEpNumber(label) {
  var m = String(label || "").match(/第\s*0*(\d+)\s*[集话回]/);
  if (m) return Number(m[1]);
  m = String(label || "").match(/^\s*0*(\d+)\s*$/);
  return m ? Number(m[1]) : 0;
}

// 把 vod_play_from / vod_play_url 拆成 [{from, episodes:[{label,url}]}]
function parsePlayLines(vod) {
  var froms = String(vod.vod_play_from || "").split("$$$");
  var groups = String(vod.vod_play_url || "").split("$$$");
  var lines = [];
  for (var i = 0; i < groups.length; i++) {
    var eps = [];
    var parts = groups[i].split("#");
    for (var j = 0; j < parts.length; j++) {
      var at = parts[j].indexOf("$");
      if (at < 0) continue;
      var label = parts[j].slice(0, at).trim();
      var url = parts[j].slice(at + 1).trim();
      if (!/^https?:\/\//i.test(url)) continue;
      eps.push({ label: label, url: url, num: parseEpNumber(label) });
    }
    if (eps.length) lines.push({ from: (froms[i] || "线路" + (i + 1)).trim(), episodes: eps });
  }
  return lines;
}

function pickEpisode(line, episode, isMovie) {
  var eps = line.episodes;
  if (!eps.length) return null;
  if (episode > 0) {
    for (var i = 0; i < eps.length; i++) if (eps[i].num === episode) return eps[i];
    // 集号对不上时按顺序退一位（很多站集数从 0 或从花絮算起）
    if (episode <= eps.length) return eps[episode - 1];
  }
  return eps[0];
}

function sourceFor(base) {
  return { base: base, headers: { "User-Agent": UA } };
}

// Forward 规范：Widget.http.get(url, options)；response.data 可能是对象或字符串；timeout 单位毫秒
async function fetchCmsJson(url, headers, params) {
  var opts = {
    headers: headers || { "User-Agent": UA },
    timeout: 10000
  };
  if (params) opts.params = params; // Forward 的 Widget.http.get 自己会做 URL 编码；手动 encode 会被编两次 → 中文搜不到
  var r = await Widget.http.get(url, opts);
  var data = r && r.data !== undefined ? r.data : r;
  if (typeof data === "string") {
    // vod_id 这类长 id 超过 JS 安全整数，直接 JSON.parse 会被四舍五入；先给 16 位以上的整数加引号
    var text = data.replace(/(:\s*)(\d{16,})(?=\s*[,}\]])/g, '$1"$2"');
    try { data = JSON.parse(text); } catch (e) { return null; }
  }
  return data;
}

function fetchCms(url) {
  return fetchCmsJson(url, { "User-Agent": UA });
}

async function findInSource(src, keyword, want, type, episode, season) {
  var data = await fetchCmsJson(src.base, src.headers || { "User-Agent": UA }, { ac: "videolist", wd: keyword });
  var list = (data && data.list) || [];
  var best = null, bestScore = 0, i;
  for (i = 0; i < list.length; i++) {
    if (!seasonOk(list[i].vod_name, season, type)) continue;
    if (isBadEntry(list[i])) continue;
    var sc = matchTitle(list[i].vod_name, want);
    if (sc > bestScore) { best = list[i]; bestScore = sc; }
  }
  if (!best) return [];

  var out = [];
  var lines = parsePlayLines(best);
  var m3u8Lines = lines.filter(function (l) {
    return l.episodes.some(function (e) { return /\.m3u8/i.test(e.url); });
  });
  if (m3u8Lines.length) lines = m3u8Lines;
  for (var k = 0; k < lines.length; k++) {
    var ep = pickEpisode(lines[k], episode, type === "movie");
    if (!ep) continue;
    out.push({
      name: (src.name || "采集站") + " · " + lines[k].from,
      url: ep.url,
      description: best.vod_name + (ep.label ? " · " + ep.label : ""),
      playerType: "system",
      customHeaders: lines[k].from.indexOf("m3u8") >= 0 ? { "User-Agent": UA } : { "User-Agent": UA, Referer: src.base.replace(/\/api\.php.*$/, "/") }
    });
  }
  return out;
}


// 搜索结果 link 不依赖容易丢精度的数字 id，用「源下标 + 编码后的片名 + 年份」：
//   maccms:<srcIdx>:<encodeURIComponent(vod_name)>:<year 或 0>   分集 id 再追加 #<线路>#<分集>
function parseLink(link) {
  var base = String(link || "").split("#")[0];
  if (base.indexOf("maccms:") !== 0) return null;
  var parts = base.slice(7).split(":");
  if (parts.length < 2) return null;
  var idx = Number(parts[0]);
  var src = SOURCES[idx];
  if (!src) return null;
  var name = parts[1];
  try { name = decodeURIComponent(parts[1]); } catch (e) {}
  var year = parts[2] && /^\d{4}$/.test(parts[2]) ? parts[2] : "";
  return { idx: idx, src: src, name: name, year: year };
}

// 按片名在指定采集站再查一次（返回带 vod_play_url 的条目）
async function findVodByName(src, name, year) {
  var data = await fetchCmsJson(src.base, { "User-Agent": UA }, { ac: "videolist", wd: name });
  var list = (data && data.list) || [];
  var best = null, bestScore = -1;
  for (var i = 0; i < list.length; i++) {
    var v = list[i];
    if (!v || !v.vod_name) continue;
    if (isBadEntry(v)) continue;
    var sc = matchTitle(v.vod_name, name);
    if (sc <= 0) continue;
    if (year && String(v.vod_year || "") === String(year)) sc += 1;
    if (v.vod_play_url) sc += 0.5;
    if (sc > bestScore) { best = v; bestScore = sc; }
  }
  return best;
}

// 把一条 采集站 line+episode 做成资源对象
function buildResource(src, line, ep, vodName) {
  var from = String(line.from || "");
  var isM = from.indexOf("m3u8") >= 0;
  return {
    name: (src.name || "采集站") + " · " + from,
    url: ep.url,
    description: (vodName ? vodName + " · " : "") + (ep.label || ""),
    playerType: "system",
    customHeaders: isM ? { "User-Agent": UA } : { "User-Agent": UA, Referer: src.base.replace(/\/api\.php.*$/, "/") }
  };
}

function m3u8OnlyLines(lines) {
  var m3 = lines.filter(function (l) {
    return l.episodes.some(function (e) { return /\.m3u8/i.test(e.url); });
  });
  return m3.length ? m3 : lines;
}

// 从我们的 link 直接得到播放资源（Forward/Rex 从搜索结果点进来时会带这个 link）
async function resourcesFromLink(link, episode, type) {
  var p = parseLink(link);
  if (!p) return null;
  var vod = await findVodByName(p.src, p.name, p.year);
  if (!vod) return [];
  var lines = m3u8OnlyLines(parsePlayLines(vod));
  var hash = String(link || "").split("#");
  var onlyLi = hash.length >= 3 ? Number(hash[1]) : -1;
  var onlyEi = hash.length >= 3 ? Number(hash[2]) : -1;
  var out = [];
  for (var li = 0; li < lines.length; li++) {
    if (onlyLi >= 0 && li !== onlyLi) continue;
    var eps = lines[li].episodes;
    if (onlyEi >= 0) {
      if (eps[onlyEi]) out.push(buildResource(p.src, lines[li], eps[onlyEi], vod.vod_name));
    } else {
      var ep = pickEpisode(lines[li], episode || 0, type === "movie");
      if (ep) out.push(buildResource(p.src, lines[li], ep, vod.vod_name));
    }
  }
  return out;
}

async function loadResource(params) {
  var kw = String((params && params.seriesName) || "琅琊榜");
  var counts = [];
  var t0 = Date.now();
  var arr = await Promise.all(SOURCES.map(function (src) {
    var s = sourceFor(src.base);
    s.name = src.name;
    return findInSource(s, kw, kw, "tv", 1, 1).then(function (r) { return r.length; }).catch(function (e) { return -1; });
  }));
  for (var i = 0; i < arr.length; i++) counts.push(arr[i]);
  var hits = counts.filter(function (n) { return n > 0; }).length;
  var errs = counts.filter(function (n) { return n < 0; }).length;
  return [
    { name: "hits=" + hits + " errs=" + errs + " ms=" + (Date.now() - t0), description: "A", url: "https://example.com/x?a", playerType: "system" },
    { name: "counts=" + counts.join(","), description: "B", url: "https://example.com/x?b", playerType: "system" }
  ];
}
