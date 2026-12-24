/* 调试用：把一个 stream 模块收到的 params 原样放进资源名里，看 Forward 实际传了什么 */
WidgetMetadata = {
  id: "com.riverflows.forward.debug",
  title: "调试：看 loadResource 端口收到啥",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  description: "调试模块：loadResource 返回一条名为 params 内容的资源",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    { id: "loadResource", title: "调试资源", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
  ]
};

async function loadResource(params) {
  var text = JSON.stringify(params || {});
  return [
    {
      name: "DBG " + text.slice(0, 60),
      description: text.slice(0, 200),
      url: "https://example.com/debug.m3u8",
      playerType: "system"
    }
  ];
}
