'use strict';
// Real browser regression for the form POST Origin header. No npm dependencies.
// Set QX_TEST_BROWSER to a Chrome/Chromium/Edge executable when not auto-detected.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const vm = require('node:vm');
const {spawn} = require('node:child_process');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname, '../Scripts/geoip-backend.js'), 'utf8');
const browser = [process.env.QX_TEST_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser'
].find(file => file && fs.existsSync(file));
if (!browser) throw new Error('Set QX_TEST_BROWSER to a Chrome/Chromium/Edge executable.');
const testPath = '/qxgeoip/' + 'F'.repeat(32) + '/setup/main';
const stores = {old: new Map(), fixed: new Map()};
const posts = [];
let port;
const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1:' + port);
  const variant = url.searchParams.get('case') === 'old' ? 'old' : 'fixed';
  const program = variant === 'old' ? source.replace("'Referrer-Policy': 'same-origin'", "'Referrer-Policy': 'no-referrer'") : source;
  let body = '';
  request.setEncoding('utf8');
  request.on('data', chunk => { body += chunk; });
  request.on('end', () => {
    const values = stores[variant];
    const context = vm.createContext({
      $request: {url: url.href, path: url.pathname, method: request.method, headers: request.headers, body},
      $prefs: {valueForKey: key => values.get(key) || null,
        setValueForKey(value, key) { values.set(key, value); return true; },
        removeValueForKey: key => values.delete(key)},
      $task: {fetch() { throw new Error('The form test must not contact any remote subscription.'); }},
      $done(result) {
        const status = Number(result.status.split(' ')[1]);
        if (request.method === 'POST') posts.push({variant, origin: request.headers.origin, status});
        let output = result.body;
        if (request.method === 'GET' && url.pathname === testPath && status === 200) {
          output += '<script>var form=document.forms[0];' +
            'form.elements.source.value="https://subscription.invalid/sub?key=fixture#emoji=2";' +
            'form.action += "?case=' + variant + '";form.submit();</script>';
        }
        response.writeHead(status, result.headers);
        response.end(output);
      }
    });
    try { vm.runInContext(program, context, {timeout:1000}); }
    catch (error) { response.writeHead(500); response.end('Test harness failed'); }
  });
});
async function visit(variant, profile) {
  return new Promise((resolve, reject) => {
    const process = spawn(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      '--disable-background-networking', '--user-data-dir=' + profile, '--dump-dom', '--timeout=10000',
      'http://127.0.0.1:' + port + testPath + '?case=' + variant], {windowsHide:true});
    let output = '';
    process.stdout.on('data', chunk => { output += chunk; });
    process.stderr.resume();
    const timer = setTimeout(() => { process.kill(); reject(new Error('Headless browser timed out')); }, 20000);
    process.on('error', error => { clearTimeout(timer); reject(error); });
    process.on('exit', code => { clearTimeout(timer); code === 0 ? resolve(output) : reject(new Error('Browser exit ' + code)); });
  });
}
(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'qxgeoip-form-'));
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    port = server.address().port;
    const old = await visit('old', profile);
    assert(old.includes('请求来源不匹配'));
    assert.deepEqual(posts[0], {variant:'old', origin:'null', status:403});
    assert.equal(stores.old.size, 0);
    const fixed = await visit('fixed', profile);
    assert(fixed.includes('订阅地址已保存在本机'));
    assert.deepEqual(posts[1], {variant:'fixed', origin:'http://127.0.0.1:' + port, status:200});
    assert.equal(stores.fixed.size, 1);
    console.log('PASS: real browser form reproduces old Origin:null / 403 and saves with fixed same-origin policy / 200.');
  } finally {
    server.closeAllConnections();
    server.close();
    const parent = path.resolve(os.tmpdir());
    if (path.dirname(path.resolve(profile)) === parent && path.basename(profile).startsWith('qxgeoip-form-')) {
      fs.rmSync(profile, {recursive:true, force:true, maxRetries:5, retryDelay:100});
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
