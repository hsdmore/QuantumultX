/* Read-only event-interaction probe. Reports API types only. No network,
 * storage access, node description, source URL or configuration changes.
 * An exposed API does not by itself prove that a connection can be made.
 */
(function () {
  var types = {};
  function inspect(name, get) {
    try { types[name] = get(); } catch (ignore) { types[name] = 'inaccessible'; }
  }
  inspect('WebSocket', function () { return typeof WebSocket; });
  inspect('WebAssembly', function () { return typeof WebAssembly; });
  inspect('crypto', function () { return typeof crypto; });
  inspect('crypto.subtle', function () { return typeof crypto === 'object' && crypto ? typeof crypto.subtle : 'undefined'; });
  inspect('XMLHttpRequest', function () { return typeof XMLHttpRequest; });
  inspect('fetch', function () { return typeof fetch; });
  inspect('TCPSocket', function () { return typeof TCPSocket; });
  inspect('UDPSocket', function () { return typeof UDPSocket; });
  inspect('Socket', function () { return typeof Socket; });
  inspect('Worker', function () { return typeof Worker; });
  inspect('SharedWorker', function () { return typeof SharedWorker; });
  inspect('Blob', function () { return typeof Blob; });
  inspect('URL.createObjectURL', function () { return typeof URL === 'function' ? typeof URL.createObjectURL : 'undefined'; });
  inspect('MessageChannel', function () { return typeof MessageChannel; });
  inspect('window', function () { return typeof window; });
  inspect('document', function () { return typeof document; });
  inspect('ReadableStream', function () { return typeof ReadableStream; });
  inspect('TextEncoder', function () { return typeof TextEncoder; });
  inspect('TextDecoder', function () { return typeof TextDecoder; });
  inspect('$task.fetch', function () { return typeof $task === 'object' && $task ? typeof $task.fetch : 'undefined'; });
  inspect('$task.connect', function () { return typeof $task === 'object' && $task ? typeof $task.connect : 'undefined'; });
  inspect('$task.openSocket', function () { return typeof $task === 'object' && $task ? typeof $task.openSocket : 'undefined'; });
  inspect('$iCloud.readFile', function () { return typeof $iCloud === 'object' && $iCloud ? typeof $iCloud.readFile : 'undefined'; });
  var report = {probe: 'qx-normal-script-transport-v1', context: 'event-interaction',
    evidence: 'API types only; presence does not prove a working transport', types: types};
  $done({title: '方案1接口检查', message: JSON.stringify(report, null, 2)});
})();
