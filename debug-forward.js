/* 调试用：把一个 stream 模块收到的 params 拆成多张卡片显示，每张卡片一个字段 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：loadResource 参数",
  version: "1.1.0",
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
  out.push({
    name: "keys",
    description: keys.join(", "),
    url: "https://example.com/debug.m3u8",
    playerType: "system"
  });
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var val = p[k];
    var text;
    if (val === null || val === undefined) text = "(空)";
    else if (typeof val === "object") { try { text = JSON.stringify(val); } catch (e) { text = String(val); } }
    else text = String(val);
    if (!text) text = "(空)";
    out.push({
      name: k + " =",
      description: text.slice(0, 300),
      url: "https://example.com/debug.m3u8",
      playerType: "system"
    });
  }
  return out;
}
