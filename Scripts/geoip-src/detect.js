/* Run from a node's event-interaction menu. Only the chosen node is queried. */
(function () {
  var helpers = QXGeoIPHelpers();
  var tag = typeof $environment === 'object' && $environment ? $environment.params : '';
  var finished = false;
  function finish(title, message) {
    if (finished) return;
    finished = true;
    $done({ title: title, message: message });
  }
  function description() {
    return $configuration.sendMessage({ action: 'get_server_description', content: tag }).then(function (response) {
      if (!response || response.error || !response.ret || typeof response.ret[tag] !== 'string') throw new Error('description');
      var id = helpers.identity(response.ret[tag]);
      if (!id) throw new Error('description');
      return id;
    });
  }
  if (typeof tag !== 'string' || !tag || typeof $configuration === 'undefined' ||
      typeof $configuration.sendMessage !== 'function' || typeof $task === 'undefined' ||
      typeof $task.fetch !== 'function' || typeof $prefs === 'undefined') {
    finish('地区检测未运行', '请保持圈 X VPN 开启，从节点的操作菜单选择“识别地区并缓存”。');
    return;
  }
  Promise.resolve().then(description).then(function (before) {
    return $task.fetch({
      url: 'https://api.ip.sb/geoip',
      headers: { 'User-Agent': 'Quantumult-X-GeoIP/1.0', 'Accept': 'application/json' },
      opts: { policy: tag }, timeout: 6000
    }).then(function (response) {
      if (!response || Number(response.statusCode) !== 200) throw new Error('lookup');
      var body;
      try { body = JSON.parse(response.body); } catch (error) { throw new Error('lookup'); }
      var code = helpers.country(body.country_code);
      if (!code) throw new Error('lookup');
      return description().then(function (after) {
        if (after !== before) throw new Error('changed');
        var now = Math.floor(Date.now() / 1000);
        var saved = helpers.cache($prefs.valueForKey(helpers.CACHE_KEY), now);
        if (!saved[before] && Object.keys(saved).length >= helpers.MAX_ENTRIES) {
          delete saved[Object.keys(saved)[Object.keys(saved).length - 1]];
        }
        saved[before] = { country: code, checkedAt: now };
        saved = helpers.cache(saved, now);
        if (!$prefs.setValueForKey(JSON.stringify(saved), helpers.CACHE_KEY)) throw new Error('storage');
        finish('已识别并缓存 ' + helpers.flag(code, 1) + ' ' + code,
          '更新使用本地中转的对应订阅后生效。手动 rename 图标优先；缓存有效期 30 天。');
      });
    });
  }).catch(function (error) {
    var messages = {
      description: '无法读取这个节点的信息，未修改已有地区记录。请从节点菜单运行。',
      changed: '检测期间节点配置发生变化，本次结果已丢弃，请重新检测。',
      storage: '无法保存地区记录，请检查圈 X 的本地存储。',
      lookup: '通过该节点查询地区失败，已有名称和地区记录保持原样。稍后可重试。'
    };
    finish('地区检测未完成', messages[error.message] || '检测未完成，未修改已有地区记录。');
  });
})();
