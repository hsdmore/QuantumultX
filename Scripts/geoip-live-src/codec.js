// Local subscription-update protocol. Only the rewrite holds the signing seed.
// The parser contains the public key and never sends URL fragments upstream.
function QXGeoIPLive() {
  var helpers = QXGeoIPHelpers();
  var PUBLIC_KEY = '__QX_GEOIP_LIVE_PUBLIC_KEY__';
  var PREFIX = 'QXGeoIP/2 ';
  var MAX_BODY = 8 * 1024 * 1024;
  var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function bytes(text) {
    var value = unescape(encodeURIComponent(text)), result = new Uint8Array(value.length);
    for (var i = 0; i < value.length; i++) result[i] = value.charCodeAt(i);
    return result;
  }
  function text(value) {
    var result = '';
    for (var i = 0; i < value.length; i += 4096) result += String.fromCharCode.apply(null, value.subarray(i, i + 4096));
    return decodeURIComponent(escape(result));
  }
  function encode(value) {
    var result = '';
    for (var i = 0; i < value.length; i += 3) {
      var n = (value[i] << 16) | ((value[i + 1] || 0) << 8) | (value[i + 2] || 0);
      result += alphabet[(n >>> 18) & 63] + alphabet[(n >>> 12) & 63];
      if (i + 1 < value.length) result += alphabet[(n >>> 6) & 63];
      if (i + 2 < value.length) result += alphabet[n & 63];
    }
    return result;
  }
  function decode(value) {
    if (typeof value !== 'string' || !/^[A-Za-z0-9_-]*$/.test(value) || value.length % 4 === 1) throw Error('encoding');
    var result = new Uint8Array(Math.floor(value.length * 3 / 4)), bits = 0, n = 0, at = 0;
    for (var i = 0; i < value.length; i++) {
      n = (n << 6) | alphabet.indexOf(value.charAt(i)); bits += 6;
      if (bits >= 8) { bits -= 8; result[at++] = (n >>> bits) & 255; }
    }
    if (bits && (n & ((1 << bits) - 1))) throw Error('encoding');
    return result;
  }
  function fromHex(value) {
    if (typeof value !== 'string' || !/^[0-9a-f]{64}$/i.test(value)) throw Error('key');
    var result = new Uint8Array(32);
    for (var i = 0; i < 32; i++) result[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
    return result;
  }
  function hex(value) { return Array.prototype.map.call(value, function (n) { return ('0' + n.toString(16)).slice(-2); }).join(''); }
  function seedBytes(value) {
    if (typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)) return fromHex(value);
    if (typeof value !== 'string' || value.length !== 43) throw Error('key');
    var result = decode(value);
    if (result.length !== 32) throw Error('key');
    return result;
  }
  function compactSeed(value) { return encode(seedBytes(value)); }
  function source(url) { return helpers.sha256(String(url).split('#')[0]); }
  function fragment(url) { var at = String(url).indexOf('#'); return at < 0 ? '' : String(url).slice(at + 1); }
  function stringify(value) { return encode(bytes(JSON.stringify(value))); }
  function parse(value) { return JSON.parse(text(decode(value))); }
  function privateKey(seed) {
    var pair = QXGeoIPSignature().sign.keyPair.fromSeed(seedBytes(seed));
    if (hex(pair.publicKey) !== PUBLIC_KEY) throw Error('key');
    return pair.secretKey;
  }
  function seal(payload, seed) {
    var message = stringify(payload);
    if (message.length > MAX_BODY * 1.5) throw Error('size');
    return JSON.stringify({ qx_geoip_live: 2, payload: message,
      signature: encode(QXGeoIPSignature().sign.detached(bytes(message), privateKey(seed))) });
  }
  function open(body, url, now) {
    if (typeof body !== 'string' || body.length > MAX_BODY * 2) throw Error('packet');
    var envelope = JSON.parse(body);
    if (envelope.qx_geoip_live !== 2 || typeof envelope.payload !== 'string' || envelope.payload.length > MAX_BODY * 1.5 ||
        typeof envelope.signature !== 'string' || envelope.signature.length !== 86 ||
        !QXGeoIPSignature().sign.detached.verify(bytes(envelope.payload), decode(envelope.signature), fromHex(PUBLIC_KEY))) throw Error('signature');
    var packet = parse(envelope.payload);
    if (!packet || packet.source !== source(url) || !/^[0-9a-f]{32}$/.test(packet.nonce) ||
        typeof packet.at !== 'number' || packet.at > now + 60 || packet.at < now - 300 ||
        !/^(prepare|result)$/.test(packet.stage) || typeof packet.content !== 'string' || packet.content.length > MAX_BODY) throw Error('packet');
    if (packet.stage === 'result' && (packet.params !== helpers.sha256(fragment(url)) || !packet.result ||
        typeof packet.result !== 'object' || (typeof packet.result.content !== 'string' && typeof packet.result.error !== 'string'))) throw Error('result');
    return packet;
  }
  // The first download is kept on the device for the retry round only, and
  // encrypted with a key derived from the local seed: the store never holds
  // subscription text or credentials in the clear.
  function cacheBox(seed, nonce) {
    var nacl = QXGeoIPSignature(), material = seedBytes(seed), label = bytes('qxgeo-body-cache/1');
    var input = new Uint8Array(material.length + label.length);
    input.set(material); input.set(label, material.length);
    return {key: nacl.hash(input).subarray(0, 32), nonce: nacl.hash(bytes(String(nonce))).subarray(0, 24), nacl: nacl};
  }
  function cacheSeal(value, seed, nonce) {
    var box = cacheBox(seed, nonce);
    return encode(box.nacl.secretbox(bytes(JSON.stringify(value)), box.nonce, box.key));
  }
  function cacheOpen(value, seed, nonce) {
    var box = cacheBox(seed, nonce), opened = box.nacl.secretbox.open(decode(value), box.nonce, box.key);
    if (!opened) throw Error('cache');
    return JSON.parse(text(opened));
  }
  function retry(packet, link, tag, ua, build) {
    var value = PREFIX + stringify({ nonce: packet.nonce, params: fragment(link), tag: String(tag || ''), ua: String(ua || ''), build: build });
    if (value.length > 12288 || /[\r\n\x00]/.test(value)) throw Error('parameters');
    return value;
  }
  function readRetry(ua) {
    if (typeof ua !== 'string' || ua.indexOf(PREFIX) !== 0 || ua.length > 12288) throw Error('retry');
    var value = parse(ua.slice(PREFIX.length));
    if (!value || !/^[0-9a-f]{32}$/.test(value.nonce) || typeof value.params !== 'string' ||
        value.params.length > 8192 || typeof value.tag !== 'string' || value.tag.length > 512 ||
        typeof value.build !== 'number' || value.build < 921 || value.build > 99999 || value.build % 1 !== 0 ||
        typeof value.ua !== 'string' || value.ua.length > 1024 || /[\x00-\x1f\x7f-\x9f]/.test(value.ua) ||
        value.ua.indexOf(PREFIX) === 0) throw Error('retry');
    return value;
  }
  // All connection fields participate. Display fields and preferences which do
  // not change the TCP route are excluded. A changed account/route starts anew.
  function tagAt(line) {
    var quote = '', escaped = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (quote && ch === '\\') { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',' && /^,\s*tag\s*=/i.test(line.slice(i))) return i;
    }
    return -1;
  }
  function identity(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) return '';
    var split = tagAt(line);
    var head = split < 0 ? line : line.slice(0, split);
    var parts = [], start = 0, quote = '', escaped = false;
    for (var i = 0; i <= head.length; i++) {
      var ch = head.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (quote && ch === '\\') { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',' || i === head.length) { parts.push(head.slice(start, i).trim()); start = i + 1; }
    }
    if (quote || !helpers.identity(head)) return '';
    var route = [], seen = Object.create(null);
    for (var j = 0; j < parts.length; j++) {
      var eq = parts[j].indexOf('=');
      if (eq < 1) return '';
      var key = parts[j].slice(0, eq).trim().toLowerCase(), value = parts[j].slice(eq + 1).trim();
      if (seen[key]) return ''; seen[key] = true;
      if (/^(tag|fast-open|udp-relay|check-url|server_check_url|udp-over-tcp)$/.test(key)) continue;
      route.push([key, value]);
    }
    route.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
    return helpers.sha256(JSON.stringify(route));
  }
  function nodes(content) {
    var result = [];
    String(content || '').split(/\r?\n/).forEach(function (line) {
      var at = tagAt(line), id = identity(line);
      var tag = at < 0 ? '' : line.slice(line.indexOf('=', at) + 1).trim();
      if (id && tag && tag.length <= 512 && !/[\r\n\x00]/.test(tag) && !/^(direct|reject|proxy|reject-tinygif|reject-drop)$/i.test(tag)) result.push({ id: id, tag: tag });
    });
    return result.slice(0, 512);
  }
  return { PUBLIC_KEY: PUBLIC_KEY, PREFIX: PREFIX, MAX_BODY: MAX_BODY, source: source, fragment: fragment,
    seal: seal, open: open, retry: retry, cacheSeal: cacheSeal, cacheOpen: cacheOpen, readRetry: readRetry, identity: identity, nodes: nodes,
    stringify: stringify, parse: parse, hex: hex, fromHex: fromHex, compactSeed: compactSeed, tagAt: tagAt };
}
