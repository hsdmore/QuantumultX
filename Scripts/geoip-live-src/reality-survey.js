/* Preliminary evidence only: shared Reality settings do not prove that a
 * registered template can be retargeted. No connection or DNS/cache mutation.
 * Descriptions and comparison keys live only in this invocation's memory.
 */
function QXRealityTemplateSurvey() {
  var groups = Object.create(null), skipped = Object.create(null), variants = Object.create(null);
  ['port', 'password', 'publicKey', 'shortId', 'sni', 'vision', 'other'].forEach(function (key) { variants[key] = Object.create(null); });
  var checked = 0, reality = 0, eligible = 0, ipv4 = 0, domain = 0, ipv6 = 0;
  function skip(reason) { skipped[reason] = (skipped[reason] || 0) + 1; }
  function fields(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) throw Error('CONFIG');
    var parts = [], start = 0, quote = '', escape = false, out = Object.create(null);
    for (var i = 0; i <= line.length; i++) {
      var c = line.charAt(i);
      if (escape) { escape = false; continue; }
      if (quote && c === '\\') { escape = true; continue; }
      if (quote) { if (c === quote) quote = ''; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === ',' || i === line.length) { parts.push(line.slice(start, i).trim()); start = i + 1; }
    }
    if (quote) throw Error('CONFIG');
    parts.forEach(function (part) {
      var at = part.indexOf('=');
      if (at < 1) throw Error('CONFIG');
      var key = part.slice(0, at).trim().toLowerCase(), value = part.slice(at + 1).trim();
      if (!/^[a-z][a-z0-9_-]*$/.test(key) || Object.prototype.hasOwnProperty.call(out, key)) throw Error('CONFIG');
      if (/^["']/.test(value)) {
        var delimiter = value.charAt(0), end = -1;
        for (var n = 1; n < value.length; n++) {
          if (value.charAt(n) === '\\') { n++; continue; }
          if (value.charAt(n) === delimiter) { end = n; break; }
        }
        if (end !== value.length - 1) throw Error('CONFIG');
        value = value.slice(1, -1).replace(/\\([\\"'])/g, '$1');
      }
      out[key] = value;
    });
    return out;
  }
  function add(line) {
    checked++;
    try {
      var f = fields(line);
      if (!f.vless || !f['reality-base64-pubkey']) { skip('NOT_VLESS_REALITY'); return; }
      reality++;
      if (f.obfs !== 'over-tls' || (f.method && f.method !== 'none')) { skip('OTHER_TRANSPORT'); return; }
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(f.password || '') ||
          !/^[A-Za-z0-9+/_-]{43}=?$/.test(f['reality-base64-pubkey']) ||
          !/^(?:[0-9a-f]{2}){0,8}$/i.test(f['reality-hex-shortid'] || '')) { skip('INVALID_AUTH_SETTINGS'); return; }
      if (!f['obfs-host'] && !f['tls-host']) { skip('NO_EXPLICIT_SNI'); return; }
      var endpoint = f.vless.match(/^(\[[0-9a-f:]+\]|[a-z0-9._-]+):(\d{1,5})$/i);
      if (!endpoint || Number(endpoint[2]) < 1 || Number(endpoint[2]) > 65535) { skip('INVALID_ENDPOINT'); return; }
      var host = endpoint[1];
      if (host.charAt(0) === '[') ipv6++;
      else if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
        if (host.split('.').some(function (part) { return Number(part) > 255; })) { skip('INVALID_ENDPOINT'); return; }
        ipv4++;
      } else domain++;
      var core = {port: String(Number(endpoint[2])), password: f.password,
        publicKey: f['reality-base64-pubkey'], shortId: f['reality-hex-shortid'] || '',
        sni: JSON.stringify([f['obfs-host'] || '', f['tls-host'] || '']), vision: f['vless-flow'] || ''};
      var excluded = ['vless', 'tag', 'password', 'reality-base64-pubkey', 'reality-hex-shortid', 'obfs-host', 'tls-host', 'vless-flow'];
      core.other = JSON.stringify(Object.keys(f).sort().filter(function (key) { return excluded.indexOf(key) < 0; }).map(function (key) { return [key, f[key]]; }));
      Object.keys(core).forEach(function (key) { variants[key][core[key]] = true; });
      // Compare all settings strictly, except display label and server address.
      // Port, UUID, Reality public key/short ID, SNI, Vision, and unknown future
      // settings all remain part of the comparison. Never output this key.
      f.vless = '<template-host>:' + Number(endpoint[2]);
      delete f.tag;
      var material = Object.keys(f).sort().map(function (key) { return [key, f[key]]; });
      var key = JSON.stringify(material);
      groups[key] = (groups[key] || 0) + 1;
      eligible++;
    } catch (ignore) { skip('INVALID_CONFIG'); }
  }
  function result() {
    var sizes = Object.keys(groups).map(function (key) { return groups[key]; }).sort(function (a, b) { return b - a; });
    var distinct = {};
    Object.keys(variants).forEach(function (key) { distinct[key] = Object.keys(variants[key]).length; });
    // Counts only. No descriptors, credentials, entry IPs/domains, tags or hashes.
    return {checked: checked, reality: reality, comparable: eligible, templateGroups: sizes.length,
      largestGroup: sizes[0] || 0, groupSizes: sizes, ipv4Endpoints: ipv4,
      domainEndpoints: domain, ipv6Endpoints: ipv6, skipped: skipped, distinct: distinct};
  }
  return {add: add, result: result};
}

function QXRealitySurveyMessage(report) {
  var status = {SURVEY_ONLY: '检查完成', PARTIAL: '部分完成', TIMEOUT: '检查超时', NO_API: '无法使用检查接口',
    API_ERROR: '读取失败', NO_NODES: '没有找到可检查的节点'};
  var d = report.distinct || {}, lines = [status[report.outcome] || '检查结果',
    '已检查 ' + report.checked + ' 个；可比较 ' + report.comparable + ' 个',
    '相同设置分组：' + report.templateGroups + ' 组',
    '最大一组：' + report.largestGroup + ' 个节点',
    '入口地址：IPv4 ' + report.ipv4Endpoints + '，域名 ' + report.domainEndpoints + '，IPv6 ' + report.ipv6Endpoints];
  if (report.comparable) {
    lines.push('不同设置数量（不显示具体值）：',
      '端口 ' + d.port + '；密码 ' + d.password + '；公钥 ' + d.publicKey,
      'short ID ' + d.shortId + '；SNI ' + d.sni + '；Vision ' + d.vision,
      '其他设置 ' + d.other);
  }
  var skipped = Object.keys(report.skipped || {}).reduce(function (sum, key) { return sum + report.skipped[key]; }, 0);
  if (skipped || report.apiUnavailable) lines.push('跳过 ' + skipped + ' 个；读取失败 ' + (report.apiUnavailable || 0) + ' 个');
  if (report.limited) lines.push('仅检查前 128 个候选节点');
  lines.push('仅比较设置，尚未验证连接。');
  return lines.join('\n');
}

(function () {
  if (typeof $done !== 'function') return;
  var survey = QXRealityTemplateSurvey(), finished = false, timers = [], at = 0, requested = 0, unavailable = 0, limited = false;
  function finish(outcome) {
    if (finished) return;
    finished = true; timers.forEach(function (timer) { clearTimeout(timer); });
    var report = survey.result(); report.probe = 'qx-reality-template-survey-v2'; report.outcome = outcome;
    report.requested = requested; report.apiUnavailable = unavailable; report.limited = limited;
    report.evidence = 'Settings comparison only; no connection/DNS/configuration changes; template reuse not yet verified';
    $done({title: 'Reality 模板前提检查', message: QXRealitySurveyMessage(report)});
  }
  function api(action, content) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () { if (!settled) { settled = true; reject(Error('timeout')); } }, 1800);
      timers.push(timer);
      Promise.resolve().then(function () {
        var message = {action: action}; if (content) message.content = content;
        return $configuration.sendMessage(message);
      }).then(function (value) {
        if (!settled) { settled = true; clearTimeout(timer); resolve(value); }
      }, function () { if (!settled) { settled = true; clearTimeout(timer); reject(Error('api')); } });
    });
  }
  if (typeof $configuration !== 'object' || !$configuration || typeof $configuration.sendMessage !== 'function') { finish('NO_API'); return; }
  timers.push(setTimeout(function () { finish('TIMEOUT'); }, 20000));
  var selected = typeof $environment === 'object' && $environment && typeof $environment.params === 'string' ? $environment.params : '';
  api('get_customized_policy').then(function (reply) {
    var policies = reply && reply.ret, seen = Object.create(null), tags = [];
    function add(tag) {
      if (typeof tag !== 'string' || !tag || tag.length > 512 || seen[tag] ||
          /^(direct|proxy|reject|reject-tinygif|reject-drop)$/i.test(tag) ||
          policies && Object.prototype.hasOwnProperty.call(policies, tag)) return;
      seen[tag] = true; tags.push(tag);
    }
    add(selected);
    Object.keys(policies || {}).forEach(function (key) {
      var value = policies[key] && policies[key].candidates;
      if (Array.isArray(value)) value.forEach(add);
    });
    limited = tags.length > 128; tags = tags.slice(0, 128);
    var until = Date.now() + 14000;
    function worker() {
      if (finished || at >= tags.length || Date.now() >= until) return Promise.resolve();
      var tag = tags[at++];
      requested++;
      return api('get_server_description', tag).then(function (value) {
        if (!finished) survey.add(value && value.ret && value.ret[tag]);
      }).catch(function () { unavailable++; }).then(worker);
    }
    var jobs = [];
    for (var i = 0; i < Math.min(4, tags.length); i++) jobs.push(worker());
    return Promise.all(jobs).then(function () { finish(!tags.length ? 'NO_NODES' : at < tags.length || limited || unavailable ? 'PARTIAL' : 'SURVEY_ONLY'); });
  }).catch(function () { finish('API_ERROR'); });
})();
