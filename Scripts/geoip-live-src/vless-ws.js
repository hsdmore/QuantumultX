/* Experimental first-import transport. No registered policy/tag is used.
 * Supports only VLESS without flow/encryption over representable WS/WSS.
 * Browser WebSocket cannot override Host/SNI or implement Reality/raw TCP.
 * Credentials go only to the configured proxy endpoint; never log errors/URLs.
 */
function QXVlessWebSocket() {
  var MAX = 65536;
  function fail(code) { throw Error(code); }
  function fields(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) fail('CONFIG');
    var out = Object.create(null), quote = '', escape = false, start = 0, parts = [];
    for (var i = 0; i <= line.length; i++) {
      var c = line.charAt(i);
      if (escape) { escape = false; continue; }
      if (quote && c === '\\') { escape = true; continue; }
      if (quote) { if (c === quote) quote = ''; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === ',' || i === line.length) { parts.push(line.slice(start, i).trim()); start = i + 1; }
    }
    if (quote) fail('CONFIG');
    parts.forEach(function (part) {
      var at = part.indexOf('=');
      if (at < 1) fail('CONFIG');
      var k = part.slice(0, at).trim().toLowerCase(), v = part.slice(at + 1).trim();
      if (Object.prototype.hasOwnProperty.call(out, k)) fail('CONFIG');
      if (/^["']/.test(v)) {
        if (v.charAt(v.length - 1) !== v.charAt(0)) fail('CONFIG');
        v = v.slice(1, -1).replace(/\\([\\"'])/g, '$1');
      }
      out[k] = v;
    });
    return out;
  }
  function uuid(value) {
    if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) fail('UUID');
    var compact = value.replace(/-/g, ''), out = new Uint8Array(16);
    for (var i = 0; i < 16; i++) out[i] = parseInt(compact.slice(i * 2, i * 2 + 2), 16);
    return out;
  }
  function classify(line) {
    try {
      var f = fields(line);
      if (!f.vless) return {supported: false, reason: 'OTHER_PROTOCOL'};
      if (f['reality-base64-pubkey'] || f['reality-hex-shortid']) return {supported: false, reason: 'REALITY'};
      if (f.obfs !== 'ws' && f.obfs !== 'wss') return {supported: false, reason: 'NOT_WEBSOCKET'};
      var allowed = 'vless password method obfs obfs-host obfs-uri tls-host tls-verification tag fast-open udp-relay udp-over-tcp check-url server_check_url';
      if (Object.keys(f).some(function (key) { return allowed.split(' ').indexOf(key) < 0; })) return {supported: false, reason: 'UNREPRESENTABLE_OPTIONS'};
      if (f.method && f.method !== 'none') return {supported: false, reason: 'ENCRYPTION'};
      uuid(f.password);
      var endpoint = f.vless.match(/^(\[[0-9a-f:]+\]|[a-z0-9._-]+):(\d{1,5})$/i);
      if (!endpoint || Number(endpoint[2]) < 1 || Number(endpoint[2]) > 65535) fail('CONFIG');
      var host = endpoint[1].toLowerCase(), port = Number(endpoint[2]);
      if (f['obfs-host'] && f['obfs-host'].toLowerCase() !== host && f['obfs-host'].toLowerCase() !== host + ':' + port) return {supported: false, reason: 'CUSTOM_HOST'};
      if (f['tls-host'] && f['tls-host'].toLowerCase() !== host) return {supported: false, reason: 'CUSTOM_SNI'};
      if (f['tls-verification'] && f['tls-verification'] !== 'true') return {supported: false, reason: 'TLS_SETTINGS'};
      var path = f['obfs-uri'] || '/';
      if (path.charAt(0) !== '/' || /[\s#\x00-\x1f\x7f]/.test(path) || /[?&]ed=/i.test(path)) return {supported: false, reason: 'WS_PATH'};
      return {supported: true, transport: f.obfs, endpoint: (f.obfs === 'wss' ? 'wss://' : 'ws://') + host + ':' + port + path, uuid: f.password};
    } catch (ignore) { return {supported: false, reason: 'INVALID_CONFIG'}; }
  }
  function ascii(value) {
    if (/[^\x00-\x7f]/.test(value)) fail('ASCII');
    var out = new Uint8Array(value.length);
    for (var i = 0; i < value.length; i++) out[i] = value.charCodeAt(i);
    return out;
  }
  function concat(a, b) {
    if (a.length + b.length > MAX) fail('SIZE');
    var out = new Uint8Array(a.length + b.length); out.set(a); out.set(b, a.length); return out;
  }
  function request(id, target) {
    if (!target || !/^[a-z0-9][a-z0-9.-]{0,252}$/i.test(target.host) || !Number.isInteger(target.port) || target.port < 1 || target.port > 65535 ||
        typeof target.path !== 'string' || target.path.charAt(0) !== '/' || /[\s#\x00-\x1f\x7f]/.test(target.path)) fail('TARGET');
    var auth = uuid(id), host = ascii(target.host), header = new Uint8Array(23 + host.length);
    header.set(auth, 1); header[17] = 0; header[18] = 1;
    header[19] = target.port >>> 8; header[20] = target.port & 255;
    // VLESS address families: IPv4=1, domain=2, IPv6=3. Port precedes address.
    header[21] = 2; header[22] = host.length; header.set(host, 23);
    var http = 'GET ' + target.path + ' HTTP/1.1\r\nHost: ' + target.host + (target.port === 80 ? '' : ':' + target.port) +
      '\r\nAccept: application/json\r\nAccept-Encoding: identity\r\nConnection: close\r\n\r\n';
    return concat(header, ascii(http));
  }
  function text(data) {
    var s = '';
    for (var i = 0; i < data.length; i += 4096) s += String.fromCharCode.apply(null, data.subarray(i, i + 4096));
    return s;
  }
  function body(data, ended) {
    var s = text(data), at = s.indexOf('\r\n\r\n');
    if (at < 0) { if (s.length > 8192 || ended) fail('HTTP_HEADERS'); return null; }
    if (at > 8192) fail('HTTP_HEADERS');
    var lines = s.slice(0, at).split('\r\n'), h = Object.create(null);
    if (!/^HTTP\/1\.[01] 200(?: |$)/.test(lines.shift())) fail('HTTP_STATUS');
    lines.forEach(function (line) {
      var match = line.match(/^([!#$%&'*+.^_`|~0-9a-z-]+):[\t ]*([^\x00-\x1f\x7f]*)$/i);
      if (!match) fail('HTTP_HEADERS');
      var key = match[1].toLowerCase();
      if (h[key] !== undefined) fail('HTTP_HEADERS');
      h[key] = match[2].trim();
    });
    if (h['content-encoding'] && h['content-encoding'] !== 'identity') fail('HTTP_ENCODING');
    s = s.slice(at + 4);
    if (h['transfer-encoding']) {
      if (h['content-length'] || h['transfer-encoding'].toLowerCase() !== 'chunked') fail('HTTP_FRAMING');
      var out = '', pos = 0;
      while (true) {
        var end = s.indexOf('\r\n', pos);
        if (end < 0) break;
        var size = s.slice(pos, end);
        if (!/^[0-9a-f]{1,8}(?:;[^\r\n]*)?$/i.test(size)) fail('HTTP_CHUNK');
        var n = parseInt(size, 16); if (n > MAX) fail('SIZE');
        pos = end + 2;
        if (n === 0) {
          if (s.slice(pos, pos + 2) === '\r\n') return out;
          if (s.indexOf('\r\n\r\n', pos) >= pos) return out;
          break;
        }
        if (s.length < pos + n + 2) break;
        if (s.slice(pos + n, pos + n + 2) !== '\r\n') fail('HTTP_CHUNK');
        out += s.slice(pos, pos + n); pos += n + 2;
      }
      if (ended) fail('HTTP_TRUNCATED'); return null;
    }
    if (h['content-length'] !== undefined) {
      if (!/^\d{1,6}$/.test(h['content-length']) || Number(h['content-length']) > MAX) fail('HTTP_LENGTH');
      if (s.length >= Number(h['content-length'])) return s.slice(0, Number(h['content-length']));
      if (ended) fail('HTTP_TRUNCATED'); return null;
    }
    return ended ? s : null;
  }
  function decoder() {
    var buffer = new Uint8Array(0), responseHeader = false;
    return function (data, ended) {
      buffer = concat(buffer, data);
      if (!responseHeader) {
        if (buffer.length && buffer[0] !== 0) fail('VLESS_VERSION');
        if (buffer.length < 2 || buffer.length < 2 + buffer[1]) { if (ended) fail('VLESS_TRUNCATED'); return null; }
        buffer = buffer.slice(2 + buffer[1]); responseHeader = true;
      }
      var value = body(buffer, ended);
      if (value === null) return null;
      var parsed; try { parsed = JSON.parse(value); } catch (ignore) { fail('GEOIP_JSON'); }
      if (!parsed || parsed.status !== 'success' || !/^[A-Z]{2}$/.test(parsed.countryCode)) fail('GEOIP_RESULT');
      return parsed.countryCode;
    };
  }
  function query(config, options) {
    options = options || {};
    var node = classify(config);
    if (!node.supported) return Promise.resolve({outcome: 'UNSUPPORTED', reason: node.reason});
    return new Promise(function (resolve) {
      var socket, timer, finished = false, decode = decoder(), chain = Promise.resolve();
      function done(outcome, country) {
        if (finished) return;
        finished = true;
        if (timer !== undefined) clearTimeout(timer);
        if (socket) {
          socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
          try { socket.close(); } catch (ignore) {}
        }
        var value = {outcome: outcome}; if (country) value.country = country; resolve(value);
      }
      function consume(data, ended) {
        if (finished) return;
        try { var country = decode(data, ended); if (country) done('OK', country); }
        catch (ignore) { done('INVALID_RESPONSE'); }
      }
      try {
        var Socket = options.WebSocket || (typeof WebSocket === 'function' ? WebSocket : null);
        if (!Socket || typeof setTimeout !== 'function' || typeof clearTimeout !== 'function') { done('NO_TRANSPORT'); return; }
        var payload = request(node.uuid, options.target || {host: 'ip-api.com', port: 80, path: '/json/?fields=status,countryCode'});
        timer = setTimeout(function () { done('TIMEOUT'); }, Math.max(100, Math.min(15000, Number(options.timeout) || 6500)));
        socket = new Socket(node.endpoint); socket.binaryType = 'arraybuffer';
        socket.onopen = function () { try { socket.send(payload); } catch (ignore) { done('SEND_ERROR'); } };
        socket.onmessage = function (event) {
          chain = chain.then(function () {
            if (finished) return;
            var data = event && event.data;
            if (data && typeof data.arrayBuffer === 'function') return data.arrayBuffer().then(function (value) { consume(new Uint8Array(value), false); });
            if (Object.prototype.toString.call(data) === '[object ArrayBuffer]') { consume(new Uint8Array(data), false); return; }
            if (typeof ArrayBuffer === 'function' && ArrayBuffer.isView(data)) { consume(new Uint8Array(data.buffer, data.byteOffset, data.byteLength), false); return; }
            done('INVALID_RESPONSE');
          }).catch(function () { done('INVALID_RESPONSE'); });
        };
        socket.onerror = function () { done('CONNECTION_ERROR'); };
        socket.onclose = function () { chain.then(function () { consume(new Uint8Array(0), true); if (!finished) done('CLOSED'); }); };
      } catch (ignore) { done('CONNECTION_ERROR'); }
    });
  }
  return {classify: classify, request: request, decoder: decoder, query: query};
}
