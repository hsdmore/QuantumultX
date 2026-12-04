/*
 * Isolated v3 diagnostic: only http://example.com/?qx_probe=20261204.
 * Compares direct, an installed dummy, an absent tag, an inline dummy, and US.
 * US is an EXISTING policy; this script never adds or changes real policies.
 * The GeoIP reply is reduced to its country code. No IP, name, credentials,
 * raw response body, or raw error message is written to the diagnostic report.
 */
(function () {
  var TARGET = 'http://example.com/?qx_probe=20261204';
  if (typeof $request !== 'object' || !$request || $request.url !== TARGET) { $done({}); return; }
  var started = Date.now(), finished = false, scheduled = false;
  var timer = typeof setTimeout === 'function';
  var fetchAvailable = typeof $task === 'object' && $task && typeof $task.fetch === 'function';
  var variables = typeof $environment === 'object' && $environment && $environment.variables;
  var realPolicy = variables && typeof variables.policy === 'string' ? variables.policy : 'US';
  if (!realPolicy || realPolicy.length > 256 || /[\r\n\x00]/.test(realPolicy)) realPolicy = 'US';
  var nonce = String(started) + '_' + String(Math.floor(Math.random() * 1000000));
  var base = 'shadowsocks=192.0.2.1:1,method=aes-128-gcm,password=QX_PROBE_ONLY,tag=';
  var result = Object.create(null), remaining = 6;
  var keys = ['DIRECT', 'KNOWN', 'MISSING', 'INLINE', 'REAL_HTTP', 'REAL_GEO'];
  var report = { probe: 'qx-subscription-route-v3', timerAvailable: timer,
    fetchAvailable: Boolean(fetchAvailable), requests: result, conclusion: 'INCONCLUSIVE' };

  function replace(text, value, replacement) { return value ? text.split(value).join(replacement) : text; }
  function errorInfo(reason, policy, url) {
    var error = reason && reason.error !== undefined ? reason.error : reason;
    var text = typeof error === 'string' ? error : '';
    if (error && typeof error === 'object') {
      text = typeof error.message === 'string' ? error.message : '';
      if (!text && typeof error.localizedDescription === 'string') text = error.localizedDescription;
    }
    if (!text && reason && typeof reason.message === 'string') text = reason.message;
    if (!text) text = 'opaque-' + typeof error;
    // Remove the supplied descriptor before classifying; it can be long and can
    // contain words that are unrelated to the native failure itself.
    text = replace(text, policy, '<policy>');
    text = replace(text, encodeURIComponent(policy), '<policy>');
    text = replace(text, url, '<url>');
    text = replace(text, encodeURIComponent(url), '<url>');
    var code = 'FE';
    if (/(?:unknown|unsupported).{0,32}protocol/i.test(text)) code = 'UP';
    else if (/(?:invalid|unsupported).{0,64}(?:policy|server|node)|(?:policy|server|node).{0,80}(?:invalid|not\s+supported)|(?:策略|节点).{0,24}无效/i.test(text)) code = 'PI';
    else if (/(?:unknown|missing|cannot\s+find|can(?:no|')t\s+find|not\s+found|no\s+such).{0,64}(?:policy|server|node)|(?:policy|server|node).{0,80}(?:not\s+found|not\s+exist|doesn.t\s+exist|unknown|missing)|(?:策略|节点).{0,24}(?:不存在|未找到)|(?:未找到|找不到|不存在).{0,24}(?:策略|节点)/i.test(text)) code = 'NF';
    else if (/timed?\s*out|timeout|超时|\b-1001\b/i.test(text)) code = 'TO';
    else if (/connect|refused|unreachable|无法连接|拒绝连接|无法访问/i.test(text)) code = 'CN';
    // Compare only normalized error fingerprints, never raw native error text.
    var hash = 2166136261;
    for (var i = 0; i < text.length; i++) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 16777619) >>> 0; }
    return { outcome: code, fingerprint: ('00000000' + hash.toString(16)).slice(-8) };
  }
  function finish() {
    if (finished) return;
    finished = true;
    report.elapsedMs = Math.max(0, Date.now() - started);
    keys.forEach(function (key) { if (!result[key]) result[key] = { outcome: 'WL' }; });
    var realOK = result.DIRECT.outcome === 'OK' && result.REAL_HTTP.outcome === 'OK';
    if (realOK && result.REAL_GEO.outcome === 'OK') report.conclusion = 'EXISTING_POLICY_GEOIP_VERIFIED';
    if (realOK && result.MISSING.outcome === 'NF' && result.INLINE.outcome === 'NF') {
      report.inlineResult = 'INLINE_STRING_REJECTED_AS_UNKNOWN_POLICY';
    } else report.inlineResult = 'INCONCLUSIVE';
    var geo = result.REAL_GEO.outcome === 'OK' ? result.REAL_GEO.country : result.REAL_GEO.outcome;
    var names = ['QX_SUB_REWRITE_OK', timer ? 'QX_V3_ASYNC_OK' : 'QX_V3_NO_TIMER',
      'QX_V3_D_' + result.DIRECT.outcome + '_R_' + result.REAL_HTTP.outcome + '_G_' + geo];
    ['KNOWN', 'MISSING', 'INLINE'].forEach(function (key) {
      names.push('QX_V3_' + key.charAt(0) + '_' + result[key].outcome +
        (result[key].fingerprint ? '_E' + result[key].fingerprint : ''));
    });
    try { $notify('订阅线路验证 v3', '只输出国家、状态与错误摘要', JSON.stringify(report)); } catch (error) {}
    $done({ body: names.map(function (name) { return base + name; }).join('\n') });
  }
  function receive(key, value) {
    if (finished || result[key]) return;
    value.elapsedMs = Math.max(0, Date.now() - started);
    result[key] = value;
    remaining--;
    if (!remaining && !scheduled) {
      scheduled = true;
      var delay = Math.max(0, 600 - (Date.now() - started));
      if (delay && timer) setTimeout(finish, delay); else finish();
    }
  }
  function request(key, policy, geo) {
    // Neither URL matches TARGET, preventing recursion into this rewrite.
    var url = geo ? 'https://api.ip.sb/geoip' : 'http://example.com/?qx_route_probe=' + nonce + '&case=' + key;
    try {
      var promise = $task.fetch({ url: url, method: 'GET',
        headers: { 'Cache-Control': 'no-cache', 'User-Agent': 'Quantumult-X-Subscription-Route-Probe/3' },
        opts: { policy: policy, redirection: false } });
      if (!promise || typeof promise.then !== 'function') { receive(key, { outcome: 'NP' }); return; }
      promise.then(function (response) {
        if (finished || result[key]) return;
        var status = response ? Number(response.statusCode) : 0;
        if (status !== 200) { receive(key, { outcome: status >= 100 && status <= 599 ? 'H' + status : 'BR' }); return; }
        if (geo) {
          try {
            var data = JSON.parse(response.body);
            var country = typeof data.country_code === 'string' ? data.country_code.toUpperCase() : '';
            receive(key, /^[A-Z]{2}$/.test(country) ? { outcome: 'OK', country: country } : { outcome: 'NC' });
          } catch (error) { receive(key, { outcome: 'BJ' }); }
        } else receive(key, { outcome: typeof response.body === 'string' && response.body.indexOf('Example Domain') !== -1 ? 'OK' : 'BR' });
      }, function (reason) { receive(key, errorInfo(reason, policy, url)); });
    } catch (error) { receive(key, { outcome: 'CE' }); }
  }
  if (!timer || !fetchAvailable) { if (timer) setTimeout(finish, 600); else finish(); return; }
  setTimeout(finish, 6000);
  request('DIRECT', 'direct', false);
  request('KNOWN', 'QX_SUB_REWRITE_OK', false);
  request('MISSING', 'QX_MISSING_' + nonce, false);
  request('INLINE', base + 'QX_NEVER_IMPORTED_' + nonce, false);
  request('REAL_HTTP', realPolicy, false);
  request('REAL_GEO', realPolicy, true);
})();
