'use strict';
// Local-only installer. Never put the output directory inside this repository.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const nacl = require('./geoip-live-src/vendor/nacl-fast.min.js');
const repo = path.resolve(__dirname, '..');
const out = path.resolve(process.argv[2] || '');
if (!process.argv[2] || out === repo || out.startsWith(repo + path.sep)) throw Error('Choose a private output directory outside the Git repository');
fs.mkdirSync(out, {recursive: true});
const privatePath = path.join(out, 'private-setup.json');
const config = fs.existsSync(privatePath) ? JSON.parse(fs.readFileSync(privatePath, 'utf8')) :
  {seed: crypto.randomBytes(32).toString('hex'), hosts: []};
if (process.argv.length > 3) config.hosts = process.argv.slice(3);
if (!/^[0-9a-f]{64}$/.test(config.seed)) throw Error('Invalid local seed');
const publicKey = Buffer.from(nacl.sign.keyPair.fromSeed(Buffer.from(config.seed, 'hex')).publicKey).toString('hex');
fs.writeFileSync(privatePath, JSON.stringify(config, null, 2) + '\n');
fs.writeFileSync(path.join(__dirname, 'geoip-live-src/public-key.json'), JSON.stringify({publicKey}, null, 2) + '\n');
const raw = 'https://raw.githubusercontent.com/hsdmore/QuantumultX/refs/heads/master/Scripts/';
const script = raw + 'geoip-live-rewrite.js?v=20261205-country-name-cleanup#seed=' + config.seed;
const hostPattern = config.hosts.map(value => {
  if (typeof value !== 'string' || !/^[a-z0-9.-]+$/i.test(value)) throw Error('Invalid subscription hostname');
  return value.replace(/\./g, '\\.');
}).join('|');
const lines = ['; 本文件含手机本地签名密钥，请勿公开上传。',
  '[rewrite_local]',
  '^http://example\\.com/\\?qx_geoip_live_demo=1$ (?i)^(?![\\s\\S]*\\bx-qx-geo-internal:\\s*1\\b) url-and-header script-analyze-echo-response ' + script];
if (hostPattern) lines.push('^https?://(?:' + hostPattern + ')(?::[0-9]+)?/ (?i)^(?![\\s\\S]*\\bx-qx-geo-internal:\\s*1\\b) url-and-header script-analyze-echo-response ' + script);
lines.push('', '[mitm]', 'hostname = ' + (config.hosts.length ? config.hosts.join(', ') : '填写订阅域名'), '',
  '; 将以下动作添加到 task_local；从一个可用节点的菜单执行一次。', '[task_local]',
  'event-interaction ' + raw + 'geoip-live-demo.js, tag=准备自动换旗测试', '',
  '; 测试订阅需开启资源解析器，原有真实订阅 URL 与 # 参数均不用改。', '[server_remote]',
  'http://example.com/?qx_geoip_live_demo=1#emoji=2, tag=自动换旗测试, enabled=true');
fs.writeFileSync(path.join(out, '手机配置片段.conf'), lines.join('\n') + '\n');
if (hostPattern) {
  const replacements = ['QXGEO_SEED@' + config.seed, 'QXGEO_HOST_PATTERN@' + encodeURIComponent(hostPattern),
    encodeURIComponent('qxgeo-subscription\\.invalid') + '@' + encodeURIComponent(config.hosts.join(', '))].join('+');
  const rewriteResource = raw + 'geoip-live.snippet#replace=' + replacements + ', opt-parser=true, tag=自动地区检测, enabled=true';
  const testResource = raw + 'geoip-live-test.snippet#replace=QXGEO_SEED@' + config.seed + ', opt-parser=true, tag=自动地区检测测试, enabled=true';
  const links = {
    '01-添加测试规则': 'quantumult-x:///add-resource?remote-resource=' + encodeURIComponent(JSON.stringify({rewrite_remote:[testResource]})),
    '02-添加测试动作': 'quantumult-x:///ui?module=gallery&type=task&action=add&content=' + encodeURIComponent(JSON.stringify([raw + 'geoip-live-gallery.json'])),
    '03-添加测试订阅': 'quantumult-x:///add-resource?remote-resource=' + encodeURIComponent(JSON.stringify({server_remote:[
      'http://example.com/?qx_geoip_live_demo=1#emoji=2, opt-parser=true, tag=自动换旗测试, enabled=true']})),
    '04-添加真实订阅辅助规则-测试通过后再用': 'quantumult-x:///add-resource?remote-resource=' + encodeURIComponent(JSON.stringify({rewrite_remote:[rewriteResource]}))
  };
  fs.writeFileSync(path.join(out, '手机添加链接.json'), JSON.stringify(links, null, 2) + '\n');
}
console.log('Prepared private phone configuration outside Git; public verification key saved.');
