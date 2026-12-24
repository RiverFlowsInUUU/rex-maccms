// Forward 版 maccms-forward.js 本地校验：
// 1) 按官方 ForwardWidget 规范校验 WidgetMetadata 结构与函数
// 2) 用 Node fetch 模拟 Widget.http.get（Forward 只暴露 get/post），真实调用 loadResource
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const defaultFile = fileURLToPath(new URL("../maccms-forward.js", import.meta.url));
const file = process.argv[2] || defaultFile;
const src = fs.readFileSync(file, "utf8");

let httpGetCalls = 0;
const logs = [];

const sandbox = {
  console: { log: (...a) => logs.push(a.join(" ")), error: (...a) => logs.push(a.join(" ")) },
  Widget: {
    http: {
      // Forward 规范 API：get(url, options) / post(url, body, options)
      async get(url, options = {}) {
        httpGetCalls++;
        // 模拟 Forward 规范：options.params 由宿主拼到 URL 上（带 URL 编码）
        let full = url;
        if (options.params && typeof options.params === "object") {
          const qs = new URLSearchParams();
          for (const k of Object.keys(options.params)) {
            if (options.params[k] !== undefined && options.params[k] !== null) qs.set(k, String(options.params[k]));
          }
          const q = qs.toString();
          if (q) full = url + (url.indexOf("?") >= 0 ? "&" : "?") + q;
        }
        const r = await fetch(full, {
          method: "GET",
          headers: options.headers || {},
          signal: AbortSignal.timeout(options.timeout || 15000),
        });
        const text = await r.text();
        let data = text;
        try { data = JSON.parse(text); } catch (e) {}
        return { data, status: r.status };
      },
      async post() { throw new Error("post not expected"); },
    },
  },
  fetch,
  AbortSignal,
  setTimeout,
  clearTimeout,
  URL,
  encodeURIComponent,
  JSON,
  Number,
  String,
  Array,
  Object,
  Math,
  RegExp,
  Error,
  Promise,
};
vm.createContext(sandbox);
vm.runInContext(src, sandbox, { filename: file });

const meta = sandbox.WidgetMetadata;
const problems = [];
function check(cond, msg) { if (!cond) problems.push(msg); }

check(!!meta, "WidgetMetadata 未定义");
if (meta) {
  check(typeof meta.id === "string" && meta.id.length > 0, "WidgetMetadata.id 缺失");
  check(typeof meta.title === "string" && meta.title.length > 0, "WidgetMetadata.title 缺失");
  check(typeof meta.description === "string", "WidgetMetadata.description 缺失");
  check(typeof meta.author === "string", "WidgetMetadata.author 缺失");
  check(typeof meta.version === "string", "WidgetMetadata.version 缺失");
  check(meta.requiredVersion === "0.0.1", "requiredVersion 应为 0.0.1");
  check(Array.isArray(meta.modules) && meta.modules.length > 0, "modules 缺失");

  const stream = (meta.modules || []).find((m) => m.type === "stream");
  check(!!stream, "缺少 type: stream 的模块");
  if (stream) {
    check(stream.id === "loadResource", "stream 模块 id 必须是 loadResource");
    check(stream.functionName === "loadResource", "stream 模块 functionName 必须是 loadResource");
    check(typeof sandbox[stream.functionName] === "function", "WidgetMetadata 里的 functionName 没有对应全局函数");
  }
  for (const m of meta.modules || []) {
    if (m.functionName) check(typeof sandbox[m.functionName] === "function", `模块 ${m.id} 的 functionName=${m.functionName} 没有对应全局函数`);
  }
}

console.log("== metadata ==");
console.log(JSON.stringify(meta, null, 2));
console.log("\n== structure problems ==");
console.log(problems.length ? problems.join("\n") : "(none)");

// 2) live 调用
const cases = [
  { label: "tv 庆余年 S2E3", params: { type: "tv", seriesName: "庆余年", season: "2", episode: "3", tmdbId: "123456" } },
  { label: "movie 流浪地球2", params: { type: "movie", seriesName: "流浪地球2", tmdbId: "842675" } },
  { label: "tv 三体 S1E1 (season 缺省)", params: { type: "tv", seriesName: "三体", episode: "1" } },
];

let liveProblems = [];
for (const c of cases) {
  httpGetCalls = 0;
  logs.length = 0;
  const t0 = Date.now();
  let out;
  try {
    out = await sandbox.loadResource(c.params);
  } catch (e) {
    liveProblems.push(`${c.label}: loadResource threw ${e.message}`);
    console.log(`\n== ${c.label} == THREW: ${e.message}`);
    continue;
  }
  const dt = Date.now() - t0;
  console.log(`\n== ${c.label} == ${Array.isArray(out) ? out.length : typeof out} 条, ${httpGetCalls} 次 http.get, ${dt}ms`);
  if (!Array.isArray(out)) { liveProblems.push(`${c.label}: 返回不是数组`); continue; }
  for (const r of out.slice(0, 5)) console.log(JSON.stringify(r));
  if (httpGetCalls === 0) liveProblems.push(`${c.label}: 没有发请求`);
  for (const r of out) {
    if (!r.name) liveProblems.push(`${c.label}: 资源缺 name`);
    if (!r.url || !/^https?:\/\//i.test(r.url)) liveProblems.push(`${c.label}: 资源 url 非法 ${r.url}`);
    if (!/\.m3u8/i.test(r.url)) liveProblems.push(`${c.label}: 资源不是 m3u8 ${r.url}`);
    if (!r.description) liveProblems.push(`${c.label}: 资源缺 description`);
    if (r.playerType && !["system", "app"].includes(r.playerType)) liveProblems.push(`${c.label}: playerType 非法 ${r.playerType}`);
    if (!r.customHeaders) liveProblems.push(`${c.label}: 资源缺 customHeaders`);
  }
  if (logs.length) console.log("logs:", logs.join(" | "));
}

console.log("\n== live problems ==");
console.log(liveProblems.length ? liveProblems.join("\n") : "(none)");
process.exit(problems.length || liveProblems.length ? 1 : 0);
