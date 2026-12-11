/* Scheme 2: a new node is imported first; a later update queries its registered
 * tag. No strategy selection, node configuration or original URL is changed.
 * Install as script-analyze-echo-response, with the internal-header exclusion.
 */
(function () {
  var live = QXGeoIPLive(), helpers = QXGeoIPHelpers();
  var DEMO = 'http://example.com/?qx_geoip_live_demo=1';
  var STORE = 'qx.geoip.live.v2.', DEMO_KEY = STORE + 'demo';
  var GEOIP_URL = 'http://ip-api.com/json?fields=status,countryCode';
  var RATE_KEY = STORE + 'ip-api.pause-until';
  var REFRESH_COUNTRY_AFTER = 86400, MAX_COUNTRY_AGE = 30 * 86400;
  // Fast mode probes measured and unlabelled nodes while the source downloads,
  // then waits at most this long after the download for unfinished probes.
  var PREFETCH_GRACE = 500, PREFETCH_NODE_TIMEOUT = 3000, BODY_CACHE_MAX = 1024 * 1024;
  var finished = false, timers = [], started = Date.now();
  function cancel(timer) { if (typeof clearTimeout === 'function') clearTimeout(timer); }
  function finish(value) {
    if (finished) return;
    finished = true;
    timers.forEach(cancel);
    $done(value);
  }
  function deadline(promise, ms) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () { if (!settled) { settled = true; reject(Error('timeout')); } }, ms);
      timers.push(timer);
      Promise.resolve(promise).then(function (value) {
        if (!settled) { settled = true; cancel(timer); resolve(value); }
      }, function () { if (!settled) { settled = true; cancel(timer); reject(Error('fetch')); } });
    });
  }
  function header(headers, key) {
    var found = Object.keys(headers || {}).find(function (name) { return name.toLowerCase() === key; });
    return found ? String(headers[found]) : '';
  }
  function variables() {
    var result = Object.create(null);
    var environment = typeof $environment === 'object' && $environment ? $environment : {};
    var path = String(environment.sourcePath || '');
    live.fragment(path).split('&').forEach(function (item) {
      var at = item.indexOf('=');
      if (at > 0) { try { result[item.slice(0, at)] = decodeURIComponent(item.slice(at + 1)); } catch (ignore) {} }
    });
    Object.keys(environment.variables || {}).forEach(function (key) { result[key] = environment.variables[key]; });
    return result;
  }
  function read(key) { try { return JSON.parse($prefs.valueForKey(key) || 'null'); } catch (ignore) { return null; } }
  function write(key, value) { if (!$prefs.setValueForKey(JSON.stringify(value), key)) throw Error('storage'); }
  function response(body, headers, status, modified) {
    var result = {};
    Object.keys(headers || {}).forEach(function (name) {
      if (!/^(content-length|content-encoding|transfer-encoding|connection)$/i.test(name) &&
          !(modified && /^(content-type|etag|last-modified)$/i.test(name))) result[name] = headers[name];
    });
    if (modified) {
      result['Content-Type'] = 'text/plain; charset=utf-8';
      result['Cache-Control'] = 'no-store';
    }
    return {body: body, headers: result, status: 'HTTP/1.1 ' + status + (status === 200 ? ' OK' : ' Subscription Response')};
  }
  function error(message) {
    // A fixed error preserves existing imported nodes. Never echo credentials,
    // URL, response body, policy names or native error messages to logs/UI.
    finish(response(JSON.stringify({error: message}), {}, 502, true));
  }
  var request = typeof $request === 'object' && $request ? $request : {};
  var url = String(request.url || '').split('#')[0];
  if (!/^https?:\/\/[^\s#]+$/i.test(url) || String(request.method || 'GET').toUpperCase() !== 'GET') { finish({}); return; }
  if (header(request.headers, 'x-qx-geo-internal') === '1') { finish({}); return; }
  if (typeof $task !== 'object' || !$task || typeof $task.fetch !== 'function' ||
      typeof $prefs !== 'object' || !$prefs || typeof setTimeout !== 'function') { error('自动地区检测的脚本环境不完整。'); return; }
  var settings = variables(), seedParts = String(settings.seed || '').split('.');
  var seed = seedParts.shift(), fast = seedParts.indexOf('fast') !== -1;
  var notify = (String(settings.notify) === '1' || seedParts.indexOf('notify') !== -1) && seedParts.indexOf('quiet') === -1;
  try {
    // Verify configuration before fetching or accepting a retry marker.
    if (seedParts.some(function (option) { return option !== 'quiet' && option !== 'fast' && option !== 'notify'; })) throw Error('option');
    live.seal({test: true}, seed);
  } catch (ignore) { error('自动地区检测尚未配置本机签名密钥。'); return; }
  var now = Math.floor(Date.now() / 1000), source = live.source(url);
  var pendingKey = STORE + 'pending.' + source;
  var snapshotKey = STORE + 'snapshot.' + source;
  var bodyKey = STORE + 'body.' + source;
  var ua = header(request.headers, 'user-agent'), retry = null, originalUA = '', prefetched = false, firstRound = null;
  function forget(key) {
    try { if (typeof $prefs.removeValueForKey === 'function') $prefs.removeValueForKey(key); else $prefs.setValueForKey('', key); } catch (ignore) {}
  }
  var pending = read(pendingKey);
  if (!Array.isArray(pending)) pending = [];
  pending = pending.filter(function (item) { return item && typeof item.at === 'number' && item.at >= now - 300 && item.at <= now + 60; }).slice(-8);
  try {
    if (ua.indexOf(live.PREFIX) === 0) {
      retry = live.readRetry(ua);
      var matching = pending.find(function (item) { return item.nonce === retry.nonce; });
      if (!matching) throw Error('nonce');
      originalUA = typeof matching.ua === 'string' ? matching.ua : '';
      prefetched = typeof matching.probed === 'number' && matching.probed >= 0 ? matching.probed : false;
      firstRound = {total: Number(matching.total) || 0, download: Number(matching.download) || 0};
      pending = pending.filter(function (item) { return item.nonce !== retry.nonce; });
      write(pendingKey, pending);
    }
  } catch (ignore) { error('自动地区检测的更新握手已失效，请重新更新订阅。'); return; }
  var sourceHeaders = {};
  Object.keys(request.headers || {}).forEach(function (name) {
    if (!/^(host|content-length|connection|transfer-encoding|accept-encoding|if-none-match|if-modified-since|range|user-agent|x-qx-geo-internal)$/i.test(name)) sourceHeaders[name] = request.headers[name];
  });
  sourceHeaders['User-Agent'] = retry ? (retry.ua || originalUA || 'Quantumult-X-GeoIP-Subscription/2') : (ua || 'Quantumult-X-GeoIP-Subscription/2');
  sourceHeaders['X-QX-Geo-Internal'] = '1';
  sourceHeaders['Cache-Control'] = 'no-cache';
  var sourceBudget = Number(settings.sourceTimeout) || 10000;
  sourceBudget = Math.min(20000, Math.max(2000, sourceBudget));
  function origin(value) { var match = value.match(/^(https?):\/\/([^/]+)/i); return match ? match[1].toLowerCase() + '://' + match[2].toLowerCase() : ''; }
  function redirect(base, value) {
    if (/^https?:\/\//i.test(value)) return value;
    var root = origin(base);
    if (/^\/\//.test(value)) return base.split(':')[0] + ':' + value;
    if (value.charAt(0) === '/') return root + value;
    if (value.charAt(0) === '?') return base.split('?')[0] + value;
    return base.split('?')[0].replace(/[^/]*$/, '') + value;
  }
  function download(target, headers, depth) {
    if (url === DEMO) {
      var demo = $prefs.valueForKey(DEMO_KEY);
      if (typeof demo !== 'string' || !live.identity(demo)) return Promise.reject(Error('demo'));
      return Promise.resolve({statusCode: 200, headers: {}, body: demo});
    }
    return deadline(Promise.resolve().then(function () { return $task.fetch({url: target, method: 'GET', headers: headers,
      opts: {redirection: false, 'auto-cookie': false}, timeout: sourceBudget}); }), sourceBudget).then(function (value) {
      if (!value || typeof value.body !== 'string') throw Error('source');
      if ([301,302,303,307,308].indexOf(Number(value.statusCode)) !== -1) {
        var location = header(value.headers, 'location');
        if (!location || depth >= 3 || /[\r\n\x00]/.test(location)) throw Error('redirect');
        var next = redirect(target, location), nextHeaders = {};
        if (!/^https?:\/\/[^\s#]+$/i.test(next) || (/^https:/i.test(target) && !/^https:/i.test(next))) throw Error('redirect');
        Object.keys(headers).forEach(function (key) {
          if (origin(next) === origin(target) || /^(user-agent|accept|accept-language|cache-control|x-qx-geo-internal)$/i.test(key)) nextHeaders[key] = headers[key];
        });
        return download(next, nextHeaders, depth + 1);
      }
      return value;
    });
  }
  function inspect(raw, info, params, tag, countries, firstAttempt) {
    return QXGeoIPParse({link: url + (params ? '#' + params : ''), content: raw, info: info, tag: tag,
      type: 'server', user_agent: firstAttempt ? '' : 'QXGeoIPInternal/2', __qx_geoip_live_plan: {countries: countries || {}}},
      {version: 'Quantumult X build' + (retry ? retry.build : 973)});
  }
  function parse(raw, info, params, tag, countries) {
    var result = inspect(raw, info, params, tag, countries, false);
    if (!result || result.retry || result.error || typeof result.content !== 'string' || !Array.isArray(result.geoipNodes) ||
        (result.content && !result.geoipNodes.length)) throw Error('parse');
    return result;
  }
  function seal(stage, raw, info, nonce, result) {
    var packet = {stage: stage, source: source, at: Math.floor(Date.now() / 1000), nonce: nonce, content: raw, info: info};
    if (result) {
      packet.params = helpers.sha256(retry.params); packet.tag = helpers.sha256(retry.tag);
      packet.result = {content: result.content};
      if (result.info !== undefined) packet.result.info = result.info;
    }
    return live.seal(packet, seed);
  }
  function snapshotNodes(value) {
    var entries = Object.create(null), tags = Object.create(null);
    if (!value || value.version !== 2 || typeof value.at !== 'number' || value.at < now - MAX_COUNTRY_AGE ||
        value.at > now + 60 || !Array.isArray(value.nodes)) return entries;
    value.nodes.slice(0, 512).forEach(function (node) {
      if (!node || !/^[0-9a-f]{64}$/.test(node.id) || typeof node.tag !== 'string' || !node.tag || node.tag.length > 512 ||
          /[\r\n\x00]/.test(node.tag) || /^(direct|reject|proxy)$/i.test(node.tag)) return;
      if (tags[node.tag] && tags[node.tag] !== node.id) { entries[tags[node.tag]] = null; entries[node.id] = null; return; }
      tags[node.tag] = node.id;
      if (Object.prototype.hasOwnProperty.call(entries, node.id)) return;
      var record = {tag: node.tag};
      var country = helpers.country(node.country);
      if (country && typeof node.checkedAt === 'number' &&
          node.checkedAt >= now - MAX_COUNTRY_AGE && node.checkedAt <= now + 60) {
        record.country = country;
        record.checkedAt = node.checkedAt;
      }
      entries[node.id] = record;
    });
    return entries;
  }
  function geoIPPaused() {
    var until = read(RATE_KEY), time = Date.now();
    return typeof until === 'number' && until > time && until <= time + 3600000;
  }
  function geoIPRateLimit(reply) {
    var remaining = header(reply.headers, 'x-rl').trim();
    if (Number(reply.statusCode) !== 429 && !(/^\d+$/.test(remaining) && Number(remaining) === 0)) return;
    var ttl = header(reply.headers, 'x-ttl').trim();
    var seconds = /^\d+$/.test(ttl) ? Number(ttl) : 60;
    if (!isFinite(seconds)) seconds = 60;
    var time = Date.now(), until = time + Math.max(1, Math.min(3600, seconds)) * 1000;
    var previous = read(RATE_KEY);
    if (typeof previous === 'number' && previous > until && previous <= time + 3600000) until = previous;
    // Exit IPs are not stored, so a quota exhaustion conservatively pauses
    // further queries across subscriptions, including possibly shared exits.
    write(RATE_KEY, until);
  }
  // Query each queued node through its own registered tag, at most four at a
  // time. stopped() lets the prefetch abandon its queue once the update moves on.
  function measure(queue, nodeBudget, until, found, stopped) {
    var at = 0;
    function worker() {
      if (finished || stopped() || at >= queue.length || Date.now() >= until || geoIPPaused()) return Promise.resolve();
      var node = queue[at++];
      return deadline(Promise.resolve().then(function () { return $task.fetch({url: GEOIP_URL, method: 'GET',
        headers: {'User-Agent': 'Quantumult-X-GeoIP-Live/2', 'Accept': 'application/json', 'Cache-Control': 'no-cache'},
        opts: {policy: node.tag, redirection: false, 'auto-cookie': false}, timeout: nodeBudget}); }), Math.min(nodeBudget, Math.max(1, until - Date.now()))).then(function (reply) {
        if (!reply) return;
        geoIPRateLimit(reply);
        if (Number(reply.statusCode) !== 200 || typeof reply.body !== 'string' || reply.body.length > 65536) return;
        var value = JSON.parse(reply.body);
        if (!value || value.status !== 'success') return;
        var code = helpers.country(value.countryCode);
        if (code && !stopped()) found(node, code);
      }).catch(function () {}).then(worker);
    }
    var promises = [];
    for (var i = 0; i < Math.min(4, queue.length); i++) promises.push(worker());
    return Promise.all(promises);
  }
  function detect(nodes, previous) {
    var countries = Object.create(null), measurements = Object.create(null), seen = Object.create(null), queue = [];
    nodes.forEach(function (node) {
      var record = previous[node.id];
      if (!record || seen[node.id]) return;
      seen[node.id] = true;
      if (fast) {
        if (record.country) {
          countries[node.id] = record.country;
          // The first round already refreshed what it could while downloading.
          if (prefetched !== false || now - record.checkedAt < REFRESH_COUNTRY_AFTER) return;
        } else if (node.tag.indexOf('🏴‍☠️') === -1) {
          return;
        }
        // A never-measured unlabelled node whose probe missed the first round
        // gets the full per-node timeout here, so slow routes still converge.
      }
      queue.push({id: node.id, tag: record.tag});
    });
    var nodeBudget = fast ? 3000 : Math.min(12000, Math.max(1500, Number(settings.nodeTimeout) || 6500));
    var totalBudget = fast ? 12000 : Math.min(90000, Math.max(5000, Number(settings.budget) || 45000));
    return measure(queue, nodeBudget, Date.now() + totalBudget, function (node, code) {
      countries[node.id] = measurements[node.id] = code;
    }, function () { return false; }).then(function () { return {countries: countries, measurements: measurements}; });
  }
  // Fast mode, first round: the previous update's registered tags are already
  // known, so measured and unlabelled nodes are probed during the download,
  // least recently checked first. Results go into the snapshot for the retry.
  function prefetch() {
    if (retry || !fast || !/Quantumult(?:%20|[ _-])?X(?:[ /]|$)/i.test(ua) || geoIPPaused()) return null;
    var previous = snapshotNodes(read(snapshotKey)), queue = [];
    Object.keys(previous).forEach(function (id) {
      var record = previous[id];
      if (record && (record.country || record.tag.indexOf('🏴‍☠️') !== -1)) {
        queue.push({id: id, tag: record.tag, checkedAt: record.country ? record.checkedAt : 0});
      }
    });
    if (!queue.length) return null;
    queue.sort(function (a, b) { return a.checkedAt - b.checkedAt; });
    var state = {closed: false, measurements: Object.create(null)};
    state.done = measure(queue, PREFETCH_NODE_TIMEOUT, started + 12000, function (node, code) {
      state.measurements[node.id] = code;
    }, function () { return state.closed; });
    return state;
  }
  function settle(state) {
    if (!state) return Promise.resolve(-1);
    return Promise.race([state.done, new Promise(function (resolve) { timers.push(setTimeout(resolve, PREFETCH_GRACE)); })]).then(function () {
      state.closed = true;
      var ids = Object.keys(state.measurements);
      try {
        var snapshot = read(snapshotKey);
        if (ids.length && snapshot && Array.isArray(snapshot.nodes)) {
          snapshot.nodes.forEach(function (node) {
            if (node && state.measurements[node.id]) { node.country = state.measurements[node.id]; node.checkedAt = now; }
          });
          write(snapshotKey, snapshot);
        }
      } catch (ignore) { return -1; }
      return ids.length;
    });
  }
  // Retry round without a UA change: reuse the first round's download.
  function cachedSource() {
    if (!retry) return null;
    var slot = read(bodyKey);
    if (!slot || slot.nonce !== retry.nonce) return null;
    forget(bodyKey);
    if (retry.ua || typeof slot.at !== 'number' || slot.at < now - 300 || slot.at > now + 60 || typeof slot.box !== 'string') return null;
    try {
      var value = live.cacheOpen(slot.box, seed, retry.nonce);
      if (value && typeof value.body === 'string' && value.headers && typeof value.headers === 'object') {
        return {statusCode: 200, headers: value.headers, body: value.body};
      }
    } catch (ignore) {}
    return null;
  }
  function keepSource(nonce, reply) {
    try {
      if (reply.body.length > BODY_CACHE_MAX) throw Error('size');
      write(bodyKey, {nonce: nonce, at: now, box: live.cacheSeal({body: reply.body, headers: reply.headers || {}}, seed, nonce)});
    } catch (ignore) { forget(bodyKey); }
  }
  var probes = prefetch(), cached = cachedSource();
  var downloaded = 0;
  (cached ? Promise.resolve(cached) : download(url, sourceHeaders, 0)).then(function (reply) {
    downloaded = Date.now() - started;
    var status = Number(reply.statusCode);
    if (status !== 200 || reply.body.length > live.MAX_BODY) { finish(response(reply.body, reply.headers, status || 502)); return; }
    var raw = reply.body, info = header(reply.headers, 'subscription-userinfo');
    if (!retry) {
      // Normal browser pages pass through. A QX request requiring automatic UA
      // retry must be wrapped before native spends its one retry, so the retry
      // can also carry the original parser parameters locally.
      try { parse(raw, info, '', '', {}); }
      catch (ignore) {
        var candidate = /Quantumult(?:%20|[ _-])?X(?:[ /]|$)/i.test(ua) && inspect(raw, info, '', '', {}, true);
        if (!candidate || !candidate.retry) { finish(response(raw, reply.headers, 200)); return; }
      }
      var nonce = helpers.sha256(seed + String(Date.now()) + String(Math.random())).slice(0, 32);
      keepSource(nonce, reply);
      return settle(probes).then(function (probed) {
        pending.push({nonce: nonce, at: now, ua: sourceHeaders['User-Agent'], probed: probed,
          total: Date.now() - started, download: downloaded}); write(pendingKey, pending.slice(-8));
        finish(response(seal('prepare', raw, info, nonce), reply.headers, 200, true));
      });
    }
    var plan = parse(raw, info, retry.params, retry.tag, {});
    var previous = snapshotNodes(read(snapshotKey));
    return detect(plan.geoipNodes, previous).then(function (detected) {
      var final = Object.keys(detected.countries).length ? parse(raw, info, retry.params, retry.tag, detected.countries) : plan;
      var prior = read(snapshotKey);
      if (!prior || !prior.at || prior.at <= now) {
        var recorded = snapshotNodes(prior);
        var nodes = final.geoipNodes.map(function (node) {
          var country = detected.measurements[node.id], previousRecord = recorded[node.id];
          if (country) return {id: node.id, tag: node.tag, country: country, checkedAt: now};
          if (previousRecord && previousRecord.country) {
            return {id: node.id, tag: node.tag, country: previousRecord.country, checkedAt: previousRecord.checkedAt};
          }
          return node;
        });
        write(snapshotKey, {version: 2, at: now, nodes: nodes});
      }
      var body = seal('result', raw, info, retry.nonce, final);
      if (notify) {
        // Opt-in diagnostics (notify=1): timings, and why any node shows the unknown flag.
        try {
          var seconds = function (ms) { return (Math.round(ms / 100) / 10).toFixed(1); };
          var measured = Object.keys(detected.measurements).length + (prefetched || 0);
          var reused = Math.max(0, Object.keys(detected.countries).length - measured);
          var unknown = final.geoipNodes.filter(function (node) { return node.tag.indexOf('🏴‍☠️') !== -1; });
          var lines = [];
          if (firstRound) lines.push('第1步 ' + seconds(firstRound.total) + ' 秒（下载订阅 ' + seconds(firstRound.download) + ' 秒' +
            (prefetched !== false ? '，同时查询' : '') + '）');
          lines.push('第2步 ' + seconds(Date.now() - started) + ' 秒（' + (cached ? '复用第1步的下载' : '重新下载订阅') + '）');
          lines.push('实测记录里有 ' + Object.keys(previous).length + ' 个节点');
          unknown.slice(0, 4).forEach(function (node) {
            var record = previous[node.id];
            lines.push('🏴‍☠️ ' + node.tag.replace('🏴‍☠️', '').trim() + '：' +
              (record ? '有记录，还没测出' : '记录里没有这个连接配置'));
          });
          $notify('节点地区检测', '实测 ' + measured + ' · 沿用记录 ' + reused + ' · 未知 ' + unknown.length, lines.join('\n'));
        } catch (ignore) {}
      }
      finish(response(body, reply.headers, 200, true));
    });
  }).catch(function () { error('自动地区检测未完成，已有订阅节点保留。请稍后重试。'); });
})();
