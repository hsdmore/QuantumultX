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
    var seedFragment = '#seed=' + seedMarker;
    if (content.indexOf(seedFragment) < 0 || !params.has('geoip-key')) throw Error('template');
    var needsHosts = content.indexOf(hostMarker) >= 0;
    if (needsHosts !== (content.indexOf(nameMarker) >= 0) || needsHosts !== params.has('geoip-host')) throw Error('template');
    var live = QXGeoIPLive(), key = live.compactSeed(decodeURIComponent(params.get('geoip-key')));
    // A compact representation must still identify the existing public key.
    live.seal({test: true}, key);
    var domains = needsHosts ? hosts(decodeURIComponent(params.get('geoip-host'))) : [];
    if (params.get('notify') === '0') {
      content = content.split(seedFragment).join('#notify=0&seed=' + seedMarker);
    }
    var scriptSeed = params.get('fast') === '1' ? key + '&budget=12000&nodeTimeout=3000' : key;
    content = content.split(seedMarker).join(scriptSeed);
    if (needsHosts) {
      var pattern = domains.map(function (host) { return host.replace(/\./g, '\\.'); }).join('|');
      content = content.split(hostMarker).join(pattern).split(nameMarker).join(domains.join(', '));
    }
    return content;
  }
  return {apply: apply};
}
