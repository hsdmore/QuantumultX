/* Phone-only inventory and one direct-protocol trial. Reads descriptions locally
 * using official event-interaction APIs. No source link/password/UUID/IP/tag is
 * displayed, logged, persisted or sent to an external conversion service.
 * Only one compatible node's own endpoint receives its VLESS authentication.
 */
(function () {
  var client = QXVlessWebSocket(), finished = false, timers = [], candidate = '', at = 0;
  var report = {probe: 'qx-first-import-vless-ws-v1', checked: 0, compatible: 0, skipped: {}, outcome: 'NOT_RUN'};
  function finish(outcome) {
    if (finished) return;
    finished = true; report.outcome = outcome;
    timers.forEach(function (timer) { clearTimeout(timer); });
    $done({title: '方案1节点测试', message: JSON.stringify(report, null, 2)});
  }
  function timeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () { if (!settled) { settled = true; reject(Error('timeout')); } }, ms);
      timers.push(timer);
      Promise.resolve(promise).then(function (value) { if (!settled) { settled = true; clearTimeout(timer); resolve(value); } },
        function () { if (!settled) { settled = true; clearTimeout(timer); reject(Error('api')); } });
    });
  }
  if (typeof $configuration !== 'object' || !$configuration || typeof $configuration.sendMessage !== 'function') { finish('NO_CONFIGURATION_API'); return; }
  if (typeof WebSocket !== 'function') { finish('NO_WEBSOCKET'); return; }
  timers.push(setTimeout(function () { finish('OVERALL_TIMEOUT'); }, 25000));
  function api(action, content) {
    return timeout(Promise.resolve().then(function () {
      var message = {action: action}; if (content) message.content = content;
      return $configuration.sendMessage(message);
    }), 1800);
  }
  function inspect(tag) {
    if (finished) return Promise.resolve();
    return api('get_server_description', tag).then(function (value) {
      if (finished) return;
      var line = value && value.ret && value.ret[tag];
      if (typeof line !== 'string' || !line) { report.skipped.NO_DESCRIPTION = (report.skipped.NO_DESCRIPTION || 0) + 1; return; }
      report.checked++;
      var result = client.classify(line);
      if (result.supported) { report.compatible++; if (!candidate) candidate = line; }
      else report.skipped[result.reason] = (report.skipped[result.reason] || 0) + 1;
    }).catch(function () { report.skipped.API_UNAVAILABLE = (report.skipped.API_UNAVAILABLE || 0) + 1; });
  }
  var selected = typeof $environment === 'object' && $environment && typeof $environment.params === 'string' ? $environment.params : '';
  api('get_customized_policy').then(function (value) {
    var policies = value && value.ret, tags = [], seen = Object.create(null);
    function add(tag) {
      if (typeof tag !== 'string' || !tag || tag.length > 512 || seen[tag] || /^(direct|proxy|reject|reject-tinygif|reject-drop)$/i.test(tag)) return;
      if (policies && Object.prototype.hasOwnProperty.call(policies, tag)) return;
      seen[tag] = true; tags.push(tag);
    }
    add(selected);
    Object.keys(policies || {}).forEach(function (key) {
      var list = policies[key] && policies[key].candidates;
      if (Array.isArray(list)) list.forEach(add);
    });
    if (tags.length > 128) report.limited = true;
    tags = tags.slice(0, 128);
    var until = Date.now() + 14000;
    function worker() {
      if (finished || at >= tags.length || Date.now() >= until) return Promise.resolve();
      return inspect(tags[at++]).then(worker);
    }
    var workers = [];
    for (var i = 0; i < Math.min(4, tags.length); i++) workers.push(worker());
    return Promise.all(workers);
  }).catch(function () { return selected ? inspect(selected) : Promise.resolve(); }).then(function () {
    if (finished) return;
    if (!candidate) { finish('NO_COMPATIBLE_NODE'); return; }
    // query() never calls $task.fetch or opts.policy. Being in the existing node
    // list is irrelevant to this direct-protocol trial; wrong-auth control is
    // tested against independent local Xray, never against a provider account.
    return client.query(candidate, {timeout: 6500}).then(function (value) {
      candidate = '';
      if (finished) return;
      if (value.country) report.country = value.country;
      finish(value.outcome === 'OK' ? 'DIRECT_PROTOCOL_OK' : value.outcome);
    });
  }).catch(function () { candidate = ''; finish('TEST_ERROR'); });
})();
