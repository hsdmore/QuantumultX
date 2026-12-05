// Expand only the opt-in helper template. Ordinary resources keep their parameters.
function QXGeoIPConfig() {
  function hosts(value) {
    if (typeof value !== 'string' || !value) throw Error('hosts');
    var result = [], seen = Object.create(null);
    value.split('+').forEach(function (item) {
      var host = item.trim().toLowerCase();
      if (host.length > 253 || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/.test(host)) throw Error('hosts');
      if (!seen[host]) { seen[host] = true; result.push(host); }
    });
    return result;
  }
  function apply(content, params) {
    var seedMarker = 'QXGEO_SEED', hostMarker = 'QXGEO_HOST_PATTERN', nameMarker = 'qxgeo-subscription.invalid';
    if (content.indexOf('#seed=' + seedMarker) < 0 || !params.has('geoip-key')) throw Error('template');
    var needsHosts = content.indexOf(hostMarker) >= 0;
    if (needsHosts !== (content.indexOf(nameMarker) >= 0) || needsHosts !== params.has('geoip-host')) throw Error('template');
    var live = QXGeoIPLive(), key = live.compactSeed(decodeURIComponent(params.get('geoip-key')));
    // A compact representation must still identify the existing public key.
    live.seal({test: true}, key);
    var domains = needsHosts ? hosts(decodeURIComponent(params.get('geoip-host'))) : [];
    content = content.split(seedMarker).join(key);
    if (needsHosts) {
      var pattern = domains.map(function (host) { return host.replace(/\./g, '\\.'); }).join('|');
      content = content.split(hostMarker).join(pattern).split(nameMarker).join(domains.join(', '));
    }
    return content;
  }
  return {apply: apply};
}
