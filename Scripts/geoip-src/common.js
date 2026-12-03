// Shared by the parser and local-only GeoIP helpers. Generated copies are built
// by Scripts/build-geoip.cjs. Identity hashes never contain plaintext credentials.
function QXGeoIPHelpers() {
  var CACHE_KEY = 'qx.geoip.country-cache.v1';
  var MAX_AGE = 30 * 24 * 60 * 60;
  var MAX_ENTRIES = 512;
  var codes = '__QX_COUNTRY_CODES__'.split(' ');
  var countrySet = Object.create(null);
  codes.forEach(function (code) { countrySet[code] = true; });

  function country(value) {
    var code = typeof value === 'string' ? value.toUpperCase() : '';
    return countrySet[code] ? code : '';
  }

  function flag(value, mode) {
    var code = country(value);
    if (!code) return '';
    if (code === 'TW' && Number(mode) === 2) code = 'CN';
    return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
  }

  // SHA-256 is used for stable local identifiers, not for authentication.
  var initial = [], constants = [], primes = [];
  for (var candidate = 2; primes.length < 64; candidate++) {
    var prime = true;
    for (var pi = 0; pi < primes.length && primes[pi] * primes[pi] <= candidate; pi++) {
      if (candidate % primes[pi] === 0) { prime = false; break; }
    }
    if (!prime) continue;
    primes.push(candidate);
    if (initial.length < 8) initial.push((Math.sqrt(candidate) * 4294967296) | 0);
    constants.push((Math.pow(candidate, 1 / 3) * 4294967296) | 0);
  }

  function rotate(value, count) { return (value >>> count) | (value << (32 - count)); }
  function sha256(text) {
    var bytes = unescape(encodeURIComponent(String(text)));
    var length = bytes.length;
    var words = [];
    for (var bi = 0; bi < length; bi++) words[bi >> 2] = (words[bi >> 2] || 0) | (bytes.charCodeAt(bi) << (24 - (bi % 4) * 8));
    words[length >> 2] = (words[length >> 2] || 0) | (128 << (24 - (length % 4) * 8));
    var end = (((length + 8) >> 6) + 1) * 16;
    words[end - 2] = Math.floor(length / 536870912);
    words[end - 1] = length * 8;
    var hash = initial.slice();
    for (var block = 0; block < end; block += 16) {
      var w = [], a = hash[0], b = hash[1], c = hash[2], d = hash[3];
      var e = hash[4], f = hash[5], g = hash[6], h = hash[7];
      for (var round = 0; round < 64; round++) {
        if (round < 16) w[round] = words[block + round] | 0;
        else {
          var x = w[round - 15], y = w[round - 2];
          w[round] = ((rotate(x, 7) ^ rotate(x, 18) ^ (x >>> 3)) + w[round - 16] +
            (rotate(y, 17) ^ rotate(y, 19) ^ (y >>> 10)) + w[round - 7]) | 0;
        }
        var first = (h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) +
          ((e & f) ^ (~e & g)) + constants[round] + w[round]) | 0;
        var second = ((rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) +
          ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + first) | 0;
        d = c; c = b; b = a; a = (first + second) | 0;
      }
      [a, b, c, d, e, f, g, h].forEach(function (value, index) { hash[index] = (hash[index] + value) | 0; });
    }
    return hash.map(function (value) { return ('00000000' + (value >>> 0).toString(16)).slice(-8); }).join('');
  }

  function fields(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) return null;
    var parts = [], start = 0, quote = '', escaped = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (ch === '\\' && quote) { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',') { parts.push(line.slice(start, i)); start = i + 1; }
    }
    parts.push(line.slice(start));
    if (quote) return null;
    var result = Object.create(null);
    for (var j = 0; j < parts.length; j++) {
      var eq = parts[j].indexOf('=');
      if (eq < 1) continue;
      var key = parts[j].slice(0, eq).trim().toLowerCase();
      var value = parts[j].slice(eq + 1).trim();
      if (/^".*"$/.test(value)) { try { value = JSON.parse(value); } catch (error) { value = value.slice(1, -1); } }
      else if (/^'.*'$/.test(value)) value = value.slice(1, -1);
      if (!Object.prototype.hasOwnProperty.call(result, key)) result[key] = value;
    }
    return { parts: parts, values: result };
  }

  function identity(line) {
    try {
      var parsed = fields(line);
      if (!parsed || !parsed.parts.length) return '';
      var head = parsed.parts[0].match(/^\s*([a-z][a-z0-9-]*)\s*=\s*(.+?)\s*$/i);
      if (!head || !/^(?:shadowsocks|vmess|vless|trojan|http|socks5|anytls|hysteria2|mieru)$/i.test(head[1])) return '';
      var values = parsed.values;
      var endpoint = head[2].toLowerCase().replace(/\.(?=:\d+$)/, '');
      if (!/^(?:\[[0-9a-f:.]+\]|[^\s,:\[\]]+):\d+$/i.test(endpoint)) return '';
      var portAt = endpoint.lastIndexOf(':');
      var port = Number(endpoint.slice(portAt + 1));
      if (port < 1 || port > 65535) return '';
      endpoint = endpoint.slice(0, portAt) + ':' + port;
      var password = values.password || '';
      if (/^(?:vmess|vless)$/i.test(head[1]) && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(password)) password = password.toLowerCase();
      var material = [head[1].toLowerCase(), endpoint, values.username || values.user || '', password];
      // Names, flags, numbering, fast-open and UDP preferences do not identify a node.
      var routeKeys = ['obfs', 'obfs-host', 'obfs-uri', 'tls-host',
        'reality-base64-pubkey', 'reality-hex-shortid'];
      routeKeys.forEach(function (key) {
        var value = values[key] || '';
        if (key === 'obfs' || key === 'obfs-host' || key === 'tls-host') value = value.toLowerCase();
        material.push(key, value);
      });
      return sha256(JSON.stringify(material));
    } catch (error) { return ''; }
  }

  function cache(value, now) {
    try { if (typeof value === 'string') value = JSON.parse(value); } catch (error) { value = null; }
    var result = Object.create(null);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return result;
    var keys = Object.keys(value).filter(function (key) {
      if (!/^[0-9a-f]{64}$/.test(key)) return false;
      var row = value[key];
      return row && country(row.country) && typeof row.checkedAt === 'number' &&
        isFinite(row.checkedAt) && row.checkedAt <= now + 300 && row.checkedAt >= now - MAX_AGE;
    }).sort(function (a, b) { return value[b].checkedAt - value[a].checkedAt; }).slice(0, MAX_ENTRIES);
    keys.forEach(function (key) { result[key] = { country: country(value[key].country), checkedAt: value[key].checkedAt }; });
    return result;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  return { CACHE_KEY: CACHE_KEY, MAX_AGE: MAX_AGE, MAX_ENTRIES: MAX_ENTRIES, country: country, flag: flag,
    sha256: sha256, identity: identity, cache: cache, escapeHTML: escapeHTML };
}
