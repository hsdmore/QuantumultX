/*
 * Isolated diagnostic for a manual Quantumult X subscription update.
 * Matches ONLY http://example.com/?qx_probe=20261204.
 * Four requests go to example.com; no subscription credentials or IP lookup.
 * The documentation-address nodes are intentionally unusable. Do not select them.
 * This diagnostic does not establish support for arbitrary new proxy nodes.
 */
(function () {
  var TARGET = 'http://example.com/?qx_probe=20261204';
  if (typeof $request !== 'object' || !$request || $request.url !== TARGET) {
    $done({});
    return;
  }
  var started = Date.now();
  var finished = false;
  var timer = typeof setTimeout === 'function';
  var fetchAvailable = typeof $task === 'object' && $task && typeof $task.fetch === 'function';
  var result = Object.create(null);
  var remaining = 4;
  var keys = ['DIRECT', 'KNOWN', 'MISSING', 'INLINE'];
  var nonce = String(started) + '_' + String(Math.floor(Math.random() * 1000000));
  var base = 'shadowsocks=192.0.2.1:1,method=aes-128-gcm,password=QX_PROBE_ONLY,tag=';
  var report = {
    probe: 'qx-subscription-rewrite-v2',
    scriptExecuted: true,
    timerAvailable: timer,
    fetchAvailable: Boolean(fetchAvailable),
    requests: result,
    conclusion: 'INCONCLUSIVE',
    note: 'Only fixed diagnostic routes are tested; no real-node or country-detection result.'
  };

  function finish() {
    if (finished) return;
    finished = true;
    report.elapsedMs = Math.max(0, Date.now() - started);
    var names = ['QX_SUB_REWRITE_OK', timer ? 'QX_SCRIPT_ASYNC_OK' : 'QX_SCRIPT_NO_TIMER'];
    if (fetchAvailable && timer) {
      keys.forEach(function (key) {
        if (!result[key]) result[key] = { outcome: 'WAIT_LIMIT', elapsedMs: report.elapsedMs };
        names.push('QX_' + key + '_' + result[key].outcome);
      });
      if (result.DIRECT.outcome === 'OK' && result.KNOWN.outcome !== 'OK' && result.MISSING.outcome === 'OK') {
        report.conclusion = result.INLINE.outcome === 'OK' ? 'INLINE_NOT_USED' : 'INLINE_NEEDS_CONFIRMATION';
      }
    } else {
      names.push(fetchAvailable ? 'QX_FETCH_NEEDS_TIMER' : 'QX_SCRIPT_NO_FETCH');
    }
    var body = names.map(function (name) { return base + name; }).join('\n');
    try { $notify('订阅脚本验证 v2', '仅测试数据；请勿选择这些虚拟节点', JSON.stringify(report)); }
    catch (error) { /* Notification failure must not prevent returning the test subscription. */ }
    $done({ body: body });
  }
  function finishWhenReady() {
    if (finished || remaining > 0) return;
    var delay = Math.max(0, 600 - (Date.now() - started));
    if (delay && timer) setTimeout(finish, delay);
    else finish();
  }
  function receive(key, outcome) {
    if (finished || result[key]) return;
    result[key] = { outcome: outcome, elapsedMs: Math.max(0, Date.now() - started) };
    remaining--;
    finishWhenReady();
  }
  function request(key, policy) {
    // Deliberately differs from TARGET so the diagnostic cannot rewrite its own requests.
    var url = 'http://example.com/?qx_fetch_probe=' + nonce + '&case=' + key;
    try {
      var promise = $task.fetch({
        url: url,
        method: 'GET',
        headers: { 'Cache-Control': 'no-cache', 'User-Agent': 'Quantumult-X-Subscription-Probe/2' },
        opts: { policy: policy, redirection: false }
      });
      if (!promise || typeof promise.then !== 'function') { receive(key, 'NO_PROMISE'); return; }
      promise.then(function (response) {
        var status = response ? Number(response.statusCode) : 0;
        var valid = status === 200 && typeof response.body === 'string' && response.body.indexOf('Example Domain') !== -1;
        receive(key, valid ? 'OK' : (status >= 100 && status <= 599 ? 'HTTP_' + status : 'BAD_RESPONSE'));
      }, function () { receive(key, 'FETCH_ERROR'); });
    } catch (error) { receive(key, 'CALL_ERROR'); }
  }
  if (!timer) { finish(); return; }
  if (!fetchAvailable) { setTimeout(finish, 600); return; }
  // A bounded wait is not proof that an unreachable node was accepted.
  // Late native requests may finish after $done; all their callbacks are ignored.
  setTimeout(finish, 6000);
  request('DIRECT', 'direct');
  request('KNOWN', 'QX_SUB_REWRITE_OK');
  request('MISSING', 'QX_MISSING_' + nonce);
  request('INLINE', base + 'QX_NEVER_IMPORTED_' + nonce);
})();
