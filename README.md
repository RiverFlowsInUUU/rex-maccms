# rex-yingxia-cms

给 [Rex 播放器](https://rexnow.tv) 用的**苹果 CMS 采集站聚合资源模块**。

装上之后，Rex 首页（rextmdb）点开任意电影 / 剧集，详情页的「影视资源」一栏里会多出
「巨量 · xxx」「暴风 · xxx」这样的线路。Rex 原生就会聚合多个资源模块，和 Emby 服并列显示，
不用改首页、也不用自己建服务器。

## 怎么装

1. 打开 https://modules.rexnow.app ，**把 `yingxia-cms.js` 的内容整个粘贴进去**。
2. 左边选 `映匣资源` 入口，参数随便填一个片名（比如 `流浪地球2`）运行，看「返回数据」有没有线路。
3. 没问题的话，把这份源码导进 Rex App（或先加密再导）即可。

> 也可以用模块测试页的「从链接导入」直接拉这个仓库的 raw 文件。

## 它做什么

- 名字叫「映匣」，但源不是映匣那 502 个 TVBox JS/Python 爬虫，而是**一批
  苹果 CMS v10 采集站 API**（`api.php/provide/vod?ac=videolist&wd=片名`）。
  那些爬虫要在 TVBox/映匣的 JS/Python 宿主里才跑得起来，Rex 单文件 JS 模块带不动。
- 并发查询下面 22 个实测能用的采集站接口，按片名归一化做**精确匹配**，
  从 `vod_play_url` 里按季、集号挑出那一集，**只留 m3u8 线路**，每部最多返回 20 条。
- 只收影视（电影 / 剧集 / 纪录片 / 动漫 / 综艺）：`type_name` 命中
  短剧、听书、有声、小说、音乐、直播、福利、伦理、写真 之类就直接跳过。
- 返回的线路带 `customHeaders`（UA / 部分站带 Referer），解决部分站 403。

## 参数

Rex 的 stream 模块会被传入这些上下文（全部是字符串）：

| 参数 | 用途 |
|---|---|
| `seriesName` | 片名（电影就是片名），用它去搜 |
| `type` | `movie` / `tv` |
| `season` / `episode` | 剧集用来挑季、集号 |
| `tmdbId` 等 | 没有用到 |

## 数据源

22 个采集站（2026-12-24 实测可用），见 `yingxia-cms.js` 顶部的 `SOURCES`：

```
巨量 api.juliang.live                暴风 app.bfzyapi.com            非凡 api.ffzyapi.com
长长 api.changzhang.tv               电影天堂 api.dyttcj.com          光速 api.guangsuapi.com
新蓝 api.xinlangapi.com              豪华 hhzyapi.com                金鹰 jinyingzy.com
极速 jszyapi.com                     红牛 www.hongniuzy2.com          速播 subocaiji.com
虎牙 www.huyaapi.com                 量子 cj.lziapi.com               大峥 cdn.dzzyapi.com
如意 cj.rycjapi.com                  百度 api.apibdzy.com             360  360zy.com
乐丹 lovedan.net                     风启 fqzy.me                    麦田 www.mdzyapi.com
爱看 ikunzyapi.com
```

这些接口本身来自公开的采集站清单（参考了
[`WDXwang/maccms-source-checker`](https://github.com/WDXwang/maccms-source-checker)
每天自动收集并验证的结果，以及社区里流传的苹果 CMS 采集源汇总），
再由本项目逐个实测、去重挑出来。

## 已知边界

- 采集站是公开站点，跑路、换域名、限速是常态；失效的源会被跳过，不影响其它源。
- 采集站的片库以主流影视为主，冷门片 / 无源片可能搜不到，这是 PC 端采集站的常态。
- 同一片库有很多换域名的镜像，源清单没必要堆太多；按片库聚类后独立片库大约 25 家。
- 采集站接口没在 router / 本地缓存，全靠 Rex 模块发异步请求；单次 22 个并发请求，超时 10s。

## 开发 / 自测

用的是 [Rex 模块 skill](https://modules.rexnow.app/skill/) 里的测试脚本：

```bash
node validate.mjs yingxia-cms.js
node run-module.mjs yingxia-cms.js loadResource --mode live \
  --params '{"type":"tv","seriesName":"庆余年","season":"2","episode":"3"}'
```

## 许可

MIT
