/* One read-only WebSocket echo check. Sends only a generated test string to
 * the public service documented at websocket.org/tools/websocket-echo-server/.
 * No node descriptor, account data, source URL, IP or response content is logged.
 */
(function () {
  var finished = false, socket = null, timer = null;
  var started = Date.now(), payload = 'QX_TRANSPORT_ONLY_' + started + '_' + Math.floor(Math.random() * 1000000);
  var report = {probe: 'qx-websocket-roundtrip-v1', connected: false, sent: false,
    echoed: false, outcome: 'NOT_RUN', elapsedMs: 0};
  function finish(outcome) {
    if (finished) return;
    finished = true;
    report.outcome = outcome;
    report.elapsedMs = Math.max(0, Date.now() - started);
    if (timer !== null && typeof clearTimeout === 'function') clearTimeout(timer);
    if (socket) {
      socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
      try { socket.close(); } catch (ignore) {}
    }
    $done({title: '方案1连接测试', message: JSON.stringify(report, null, 2)});
  }
  if (typeof WebSocket !== 'function') { finish('NO_WEBSOCKET'); return; }
  if (typeof setTimeout !== 'function') { finish('NO_TIMER'); return; }
  timer = setTimeout(function () { finish('TIMEOUT'); }, 6000);
  try {
    socket = new WebSocket('wss://echo.websocket.org');
    socket.onopen = function () {
      if (finished) return;
      report.connected = true;
      try { socket.send(payload); report.sent = true; } catch (ignore) { finish('SEND_ERROR'); }
    };
    socket.onmessage = function (event) {
      if (!finished && event && event.data === payload) { report.echoed = true; finish('ECHO_OK'); }
    };
    socket.onerror = function () { finish('CONNECTION_ERROR'); };
    socket.onclose = function () { finish('CLOSED_WITHOUT_ECHO'); };
  } catch (ignore) { finish('CONSTRUCTOR_ERROR'); }
})();
