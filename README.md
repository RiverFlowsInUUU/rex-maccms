# rex-maccms

**苹果 CMS 采集站聚合资源模块** —— 同一套逻辑，两个壳：

| 播放器 | 模块文件 | 订阅 / 导入 |
|---|---|---|
| [Rex 播放器](https://rexnow.tv) | `maccms.js` | 粘贴 JS 或「从链接导入」 |
| Forward（Rex 前身） | `maccms-forward.js` | 在「设置 → 模块」里直接加 JS 链接（实测通过；别用 .fwd） |

装上之后，在影片详情页的「影视资源」一栏里会多出「巨量 · xxx」「暴风 · xxx」这样的线路。
Rex 原生就会聚合多个资源模块，和 Emby 服并列显示，不用改首页、也不用自己建服务器。

## 它做什么

- 源不是映匣那 502 个 TVBox JS/Python 爬虫，而是**一批
  苹果 CMS v10 采集站 API**（`api.php/provide/vod?ac=videolist&wd=片名`）。
  那些爬虫要在 TVBox/映匣的 JS/Python 宿主里才跑得起来，Rex 单文件 JS 模块带不动。
- 并发查询下面 22 个实测能用的采集站接口，按片名归一化做**精确匹配**，
  从 `vod_play_url` 里按季、集号挑出那一集，**只留 m3u8 线路**，每部最多返回 20 条。
- 只收影视（电影 / 剧集 / 纪录片 / 动漫 / 综艺）：`type_name` 命中
  短剧、听书、有声、小说、音乐、直播、福利、伦理、写真 之类就直接跳过。
- 返回的线路带 `customHeaders`（UA / 部分站带 Referer），解决部分站 403。

## 给 Rex 装

1. 打开 https://modules.rexnow.app ，**把 `maccms.js` 的内容整个粘贴进去**；
   或者用「从链接导入」直接拉 raw：
   `https://raw.githubusercontent.com/RiverFlowsInUUU/rex-maccms/main/maccms.js`
2. 左边选 `影视资源` 入口，参数随便填一个片名（比如 `流浪地球2`）运行，看「返回数据」有没有线路。
3. 没问题的话，把这份源码导进 Rex App（或先加密再导）即可。

## 给 Forward 装

Forward（Rex 的前身）的模块规范是 `WidgetMetadata` 全局对象 + 顶层处理函数。安装方式：在 Forward 的「设置 → 模块」里输入下面的 JS 地址添加（实测可用）。Forward 里的 `.fwd` 是首页配置，不是模块订阅清单，用来导模块会报「模块信息校验失败」。

- 直接加 JS 模块地址：
  `https://cdn.jsdelivr.net/gh/RiverFlowsInUUU/rex-maccms@4e0e063/maccms-forward.js`

装上后在 Forward 里打开影片详情页，在「影视资源」里选这个模块即可看到线路。

### Forward 版和 Rex 版的差别（只有壳）

- 入口一致：`modules[]` 里 `id` / `functionName` 都是 `loadResource`，`type: "stream"`，`cacheDuration: 0`。
- 网络层：Forward 版按规范用 `Widget.http.get(url, { headers, timeout: 10000 })`（超时单位毫秒）；
  Rex 版用的是 `Widget.http.request({ method: "GET", timeout: 10 })`。
- 模块 id：Forward 版 `com.riverflows.forward.maccms`，Rex 版 `com.riverflows.rex.maccms`。
- 找不到片时：Forward 版返回空数组 `[]`；Rex 版抛 `Error`。
- 其余（`SOURCES`、片名匹配、季/集选择、类目过滤、`customHeaders`、`playerType: "system"`）两边完全一致。

### 搜索

模块还注册了顶层 `search` 入口：在 Rex / Forward 的搜索框里直接输入片名（比如 琅琊榜），会并发查 22 个采集站、同名片去重后在搜索结果里列出；点进结果会调用 `loadDetail` 拉出各线路的分集，点分集即可播放。

## 参数（Forward 的 stream 模块会自动带上）

| 参数 | 用途 |
|---|---|
| `seriesName` | 片名（电影就是片名），用它去搜；缺省回退 `title` / `name` / 去掉集号的 `episodeName` |
| `type` | `tv` / `movie` |
| `season` / `episode` | 剧集用来挑季、集号 |
| `tmdbId` / `imdbId` / `id` | 没有用到 |

## 数据源

53 个采集站（2026-12-24 实测可用），两版共用的源在模块文件顶部的 `SOURCES`：

**原有 22 个**：巨量、暴风、非凡、长长、电影天堂、光速、新蓝、豪华、金鹰、极速、红牛、速播、虎牙、量子、大峥、如意、百度、360、乐丹、风启、麦田、爱看

**新增 32 个**（按片库指纹去重后的备用域名 / 新片库）：

| 片库 | 新增域名 |
|---|---|
| 爱奇艺（新） | iqiyizyapi.com、www.iqiyizyapi.com、www.iqiyizy.com |
| 木子（新） | mujiziyuan00.com、mujiziyuan.com、mujiziyuan01.com |
| YH（新） | yhzy.cc |
| 5o5k（新） | www.5o5k.com |
| 暴风 备用 | bfzyapi.com、bfzy2.tv、bfzy1.tv、apibfzy.com、bfzy.tv |
| 360 备用 | www.360zy.com、360zy.tv、360zy2.com、360zy5.com、360zyzz.com |
| 爱看 备用 | ikunzy.vip、ikunzy.xyz、www.ikunzy.com、www.ikunzy.org |
| 虎牙 备用 | huyazy.com、huyazy.net |
| 麦田 备用 | www.moduzy.com、caiji.moduapi.cc、moduzy.com |
| 红牛 备用 | www.hongniuzy3.com、hongniuzy2.com |
| 金鹰 备用 | jyzyapi.com |
| 如意 备用 | cj.rytvapi.com |

这些接口来自多个公开渠道：`WDXwang/maccms-source-checker` 的每日验证结果、
`greatyingzi/cms-source-health` 的候选源、GitHub 代码搜索里的 TVBox 配置
（`provide/vod` 关键词，100+ 仓库），以及社区流传的采集源汇总。
全部逐个实测（`ac=videolist&wd=庆余年` 能返回 JSON、标题命中、`vod_play_url` 有 m3u8、
且 m3u8 直链 HTTP 200 且正文含 `#EXTM3U`）后才收进 `SOURCES`。

## 已知边界

- 采集站是公开站点，跑路、换域名、限速是常态；失效的源会被跳过，不影响其它源。
- 采集站的片库以主流影视为主，冷门片 / 无源片可能搜不到，这是 PC 端采集站的常态。
- 同一片库有很多换域名的镜像，所以新增里大部分是主域名的备用域名；独立片库大约 30 家。
- 采集站接口没在 router / 本地缓存，全靠模块发异步请求；单次 53 个并发请求，单个超时 4s。
  本地实测（庆余年 S2E1）：loadResource ~4.4s 返回 7–8 条 m3u8 线路；search ~4.4s 返回 33 条。

## 开发 / 自测

Rex 版用的是 [Rex 模块 skill](https://modules.rexnow.app/skill/) 里的测试脚本：

```bash
node validate.mjs maccms.js
node run-module.mjs maccms.js loadResource --mode live \
  --params '{"type":"tv","seriesName":"庆余年","season":"2","episode":"3"}'
```

Forward 版在 Node 里用 VM 加载、模拟 `Widget.http.get` 走真实网络（按 Forward 规范校验元数据 + 实际 `loadResource` 调用）：

```bash
node --check maccms-forward.js
node test/forward-validate.mjs
```

## 许可

MIT
