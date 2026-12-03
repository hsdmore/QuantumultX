/* Local subscription bridge. Configure an unguessable /qxgeoip/<token>/ path
 * in [http_backend]. Source URLs stay in the device's $prefs, never in GitHub.
 */
(function () {
  var helpers = QXGeoIPHelpers();
  var request = typeof $request === 'object' && $request ? $request : {};
  var path = String(request.path || '').split('?')[0];
  var match = path.match(/^\/qxgeoip\/([A-Za-z0-9_-]{32,64})\/(health|setup|sub)(?:\/([a-z0-9_-]{1,32}))?\/?$/);
  var done = false;
  function reply(code, body, type, headers) {
    if (done) return;
    done = true;
    var statuses = { 200: 'OK', 400: 'Bad Request', 403: 'Forbidden', 404: 'Not Found',
      405: 'Method Not Allowed', 502: 'Bad Gateway', 503: 'Service Unavailable' };
    $done({ status: 'HTTP/1.1 ' + code + ' ' + statuses[code], body: body,
      headers: Object.assign({ 'Content-Type': type || 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store', 'Connection': 'Close', 'X-Content-Type-Options': 'nosniff',
        // A no-referrer policy makes browser form POSTs send Origin: null.
        // Keep the local form's origin while withholding referrers from other sites.
        'Referrer-Policy': 'same-origin' }, headers || {}) });
  }
  function header(name) {
    var values = request.headers || {};
    var key = Object.keys(values).filter(function (key) { return key.toLowerCase() === name.toLowerCase(); })[0];
    return key ? String(values[key]) : '';
  }
  function page(title, content) {
    return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + helpers.escapeHTML(title) + '</title><style>body{font:16px system-ui;max-width:640px;margin:40px auto;padding:0 20px;line-height:1.7}' +
      'input,textarea,button{box-sizing:border-box;width:100%;padding:12px;font:inherit;margin:10px 0}button{background:#1677ff;color:white;border:0;border-radius:8px}' +
      'textarea{min-height:150px}small{color:#666}</style><h1>' + helpers.escapeHTML(title) + '</h1>' + content + '</html>';
  }
  if (!match) { reply(404, '找不到此本地服务。'); return; }
  if (typeof $prefs === 'undefined' || typeof $task === 'undefined') { reply(503, '当前环境没有提供本地中转所需的接口。'); return; }
  var token = match[1], action = match[2], id = match[3] || 'main';
  var base = '/qxgeoip/' + token + '/';
  var sourceKey = 'qx.geoip.source.v1.' + token + '.' + id;
  var method = String(request.method || (request.body ? 'POST' : 'GET')).toUpperCase();
  var authority = String(request.url || '').match(/^https?:\/\/(?:127\.0\.0\.1|localhost|quantumult-x|\[::1\])(?::(\d+))?(?:\/|$)/i);
  if (!authority) { reply(403, '请通过手机本机地址访问。'); return; }
  var origin = 'http://127.0.0.1:' + (authority[1] || '9999');
  var requestOrigin = header('Origin');
  if (requestOrigin && requestOrigin !== origin && requestOrigin !== origin.replace('127.0.0.1', 'localhost')) {
    reply(403, '请求来源不匹配。'); return;
  }

  if (action === 'health') {
    if (method !== 'GET') { reply(405, '请使用 GET。'); return; }
    var testKey = 'qx.geoip.health.v1.' + token + '.' + Date.now() + '.' + Math.random();
    var roundtrip = false;
    try {
      var probe = 'qx-geoip-check';
      roundtrip = Boolean($prefs.setValueForKey(probe, testKey)) && $prefs.valueForKey(testKey) === probe;
      $prefs.removeValueForKey(testKey);
    } catch (error) {}
    reply(200, JSON.stringify({ service: 'qx-geoip-bridge-v1', storage: roundtrip,
      fetch: typeof $task.fetch === 'function',
      cachedNodes: Object.keys(helpers.cache($prefs.valueForKey(helpers.CACHE_KEY), Math.floor(Date.now() / 1000))).length }), 'application/json; charset=utf-8');
    return;
  }

  if (action === 'setup') {
    if (method === 'GET') {
      reply(200, page('节点地区助手', '<p>把原始节点订阅地址保存在本机，再生成本地中转地址。</p>' +
        '<form method="post" action="' + base + 'setup/' + id + '"><label>原始订阅地址（可保留 # 后的参数）</label>' +
        '<input name="source" type="url" required autocomplete="off" placeholder="https://…"><button>保存在手机并生成地址</button></form>' +
        '<small>地址只保存在圈 X 本地。中转访问原订阅服务；地区检测通过所选节点访问 IP.SB。</small>'), 'text/html; charset=utf-8');
      return;
    }
    if (method !== 'POST') { reply(405, '不支持此操作。'); return; }
    var form = String(request.body || '');
    if (form.length > 32768) { reply(400, '输入内容过长。'); return; }
    var values = Object.create(null);
    try {
      form.split('&').forEach(function (pair) {
        var split = pair.indexOf('=');
        if (split < 0) return;
        values[decodeURIComponent(pair.slice(0, split).replace(/\+/g, ' '))] = decodeURIComponent(pair.slice(split + 1).replace(/\+/g, ' '));
      });
    } catch (error) { reply(400, '无法读取输入地址。'); return; }
    var source = String(values.source || '').trim();
    if (source.length > 8192 || /[\r\n\x00\\]/.test(source) || !/^https?:\/\/[^\s/?#]+(?:[/?#]|$)/i.test(source) ||
        /^https?:\/\/(?:127\.0\.0\.1|localhost|quantumult-x|\[::1\])(?::\d+)?(?:[/?#]|$)/i.test(source)) {
      reply(400, '请填写有效的原始 HTTP(S) 节点订阅地址。'); return;
    }
    var hashIndex = source.indexOf('#');
    var url = hashIndex < 0 ? source : source.slice(0, hashIndex);
    var hash = hashIndex < 0 ? '' : source.slice(hashIndex + 1);
    if (!$prefs.setValueForKey(JSON.stringify({ url: url, hash: hash }), sourceKey)) { reply(503, '本地保存失败。'); return; }
    if (!/(?:^|&)emoji=/.test(hash)) hash += (hash ? '&' : '') + 'emoji=2';
    var local = origin + base + 'sub/' + id + (hash ? '#' + hash : '');
    reply(200, page('订阅地址已保存在本机', '<p>长按复制下面的地址，在圈 X 中编辑原来的这份订阅，用它替换原地址，并保持资源解析器开启。</p>' +
      '<textarea readonly spellcheck="false">' + helpers.escapeHTML(local) + '</textarea>' +
      '<p>以后从节点操作菜单运行“识别地区并缓存”，再更新对应订阅，即可应用检测结果。</p>' +
      '<small>手动 rename 图标优先。缓存有效期 30 天；未检测或过期时沿用名称识别。</small>'), 'text/html; charset=utf-8');
    return;
  }

  if (method !== 'GET') { reply(405, '请使用 GET。'); return; }
  var saved;
  try { saved = JSON.parse($prefs.valueForKey(sourceKey) || 'null'); } catch (error) {}
  if (!saved || typeof saved.url !== 'string' || !/^https?:\/\//i.test(saved.url)) {
    reply(404, '尚未设置这份订阅，请先访问对应 setup 页面。'); return;
  }
  var fetchHeaders = { 'Accept': '*/*' };
  var userAgent = header('User-Agent');
  if (userAgent && !/[\r\n]/.test(userAgent)) fetchHeaders['User-Agent'] = userAgent;
  Promise.resolve().then(function () {
    return $task.fetch({ url: saved.url, headers: fetchHeaders, timeout: 12000 });
  }).then(function (response) {
    if (!response || Number(response.statusCode) !== 200 || typeof response.body !== 'string' || !response.body.trim()) {
      reply(502, '上游订阅下载失败，本次不返回空订阅。'); return;
    }
    var now = Math.floor(Date.now() / 1000);
    var packet = { qx_geoip_bridge: 1, content: response.body,
      cache: helpers.cache($prefs.valueForKey(helpers.CACHE_KEY), now) };
    var forward = {};
    Object.keys(response.headers || {}).some(function (name) {
      var value = String(response.headers[name]);
      if (name.toLowerCase() === 'subscription-userinfo' && !/[\r\n]/.test(value)) {
        forward['Subscription-Userinfo'] = value; return true;
      }
      return false;
    });
    var encoded = JSON.stringify(packet);
    if (encoded.length > 8 * 1024 * 1024) {
      reply(502, '订阅内容超过本地中转的处理上限，本次不返回空订阅。'); return;
    }
    reply(200, encoded, 'application/json; charset=utf-8', forward);
  }).catch(function () { reply(502, '上游订阅暂时无法访问，本次不返回空订阅。'); });
})();
