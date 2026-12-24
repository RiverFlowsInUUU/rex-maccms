/* 调试用：把一个 stream 模块收到的 params 拆成多张卡片，每字段一张；url 各不相同避免被合并 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：loadResource 参数",
  version: "1.2.0",
  requiredVersion: "0.0.1",
  description: "调试模块：每张资源卡片显示 loadResource 收到的一个参数",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

async function loadResource(params) {
  var p = params || {};
  var keys = Object.keys(p);
  var out = [];
  var i, k, val, text;
  for (i = 0; i < keys.length; i++) {
    k = keys[i];
    val = p[k];
    if (val === null || val === undefined) text = "(空)";
    else if (typeof val === "object") { try { text = JSON.stringify(val); } catch (e) { text = String(val); } }
    else text = String(val);
    if (!text) text = "(空)";
    if (text.length > 90) text = text.slice(0, 90) + "…";
    out.push({
      name: k + " = " + text,
      description: k,
      url: "https://example.com/debug.m3u8?k=" + encodeURIComponent(k) + "&i=" + i,
      playerType: "system"
    });
  }
  if (!out.length) {
    out.push({ name: "params 为空", description: "keys=0", url: "https://example.com/debug.m3u8?empty=1", playerType: "system" });
  }
  return out;
}
