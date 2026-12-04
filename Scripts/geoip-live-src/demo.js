// One-time event-interaction action: clone the chosen real working node locally.
// Credentials stay in the phone's local store and are never uploaded or logged.
(function () {
  var key = 'qx.geoip.live.v2.demo', tag = typeof $environment === 'object' && $environment ? $environment.params : '';
  if (typeof tag !== 'string' || !tag || typeof $configuration !== 'object' || !$configuration ||
      typeof $configuration.sendMessage !== 'function' || typeof $prefs !== 'object' || !$prefs) {
    $done({title: '准备自动换旗测试', message: '请从一个可用节点的操作菜单运行此动作。'}); return;
  }
  Promise.resolve().then(function () { return $configuration.sendMessage({action: 'get_server_description', content: tag}); }).then(function (value) {
    var line = value && value.ret && value.ret[tag];
    var at = typeof line === 'string' ? QXGeoIPLive().tagAt(line) : -1;
    if (at < 0 || !QXGeoIPLive().identity(line)) throw Error('node');
    var demo = line.slice(0, at) + ', tag=GeoIP Demo Node';
    if (!$prefs.setValueForKey(demo, key)) throw Error('store');
    $done({title: '测试节点已在手机本地准备好', message: '添加测试订阅后更新两次：第一次导入，第二次通过此节点检测并显示国旗。'});
  }).catch(function () { $done({title: '未准备测试节点', message: '无法读取此节点，请从一个可用节点的操作菜单重新运行。'}); });
})();
