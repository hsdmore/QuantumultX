'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');
const net = require('node:net');
const tls = require('node:tls');
const os = require('node:os');
const {spawn,spawnSync} = require('node:child_process');
const source = fs.readFileSync(path.join(__dirname, '../Scripts/geoip-live-src/vless-ws.js'), 'utf8');
const factory = vm.runInNewContext(source + '\nQXVlessWebSocket', {Uint8Array, ArrayBuffer, Promise, setTimeout, clearTimeout, WebSocket});
const client = factory(), id = '3ef5c0ce-7c0e-48d4-b999-a1eb8649d395'; // Synthetic test account only.
const config = extra => 'vless=example.test:443, password=' + id + ', method=none, obfs=wss' + (extra || '');
let checks = 0;
function ok(value) { assert.ok(value); checks++; }
function equal(value, expected) { assert.equal(value, expected); checks++; }
function throws(fn) { assert.throws(fn); checks++; }
const bytes = value => new Uint8Array(Buffer.from(value, 'ascii'));
const json = JSON.stringify({status: 'success', countryCode: 'JP'});
const response = (headers, body) => Buffer.concat([Buffer.from([0,0]), Buffer.from('HTTP/1.1 200 OK\r\n' + headers + '\r\n\r\n' + body)]);

async function unit() {
  ok(client.classify(config()).supported);
  equal(client.classify(config(', obfs-host=example.test, tls-host=example.test')).endpoint, 'wss://example.test:443/');
  ok(client.classify(config(', obfs-uri="/a,b?x=1"')).supported);
  for (const extra of [', obfs-host=cdn.test', ', tls-host=cdn.test', ', tls-verification=false', ', vless-flow=xtls-rprx-vision',
    ', reality-public-key=test', ', tls-cert-sha256=test', ', obfs-uri=/a?ed=2048', ', password=duplicate', ', obfs-uri=/a#b']) {
    ok(!client.classify(config(extra)).supported);
  }
  for (const line of [config().replace('obfs=wss', 'obfs=ws'), config().replace('example.test:443', '[::1]:443')]) ok(client.classify(line).supported);
  for (const line of [config().replace(id, 'bad'), config().replace(':443', ':0'), config().replace(':443', ':65536'), config().replace('obfs=wss', 'obfs=over-tls'), 'vless=abc']) ok(!client.classify(line).supported);
  const request = client.request(id, {host:'example.test', port:8080, path:'/json'});
  equal(request[0], 0); equal(request[17], 0); equal(request[18], 1);
  equal(request[19] * 256 + request[20], 8080); equal(request[21], 2);
  equal(Buffer.from(request.slice(23, 23 + request[22])).toString(), 'example.test');
  throws(() => client.request(id, {host:'example.test\r\nOther:', port:80, path:'/'}));
  throws(() => client.request(id, {host:'example.test', port:80, path:'/\r\nX:'}));
  const fixtures = [
    response('Content-Length: ' + json.length, json),
    response('Transfer-Encoding: chunked', '3\r\n' + json.slice(0,3) + '\r\n' + (json.length-3).toString(16) + '\r\n' + json.slice(3) + '\r\n0\r\n\r\n'),
    response('Transfer-Encoding: chunked', json.length.toString(16) + ';a=b\r\n' + json + '\r\n0\r\nX-Test: yes\r\n\r\n'),
    response('Connection: close', json),
    Buffer.concat([Buffer.from([0,3,1,2,3]), response('Content-Length: ' + json.length, json).subarray(2)])
  ];
  for (const fixture of fixtures) {
    for (let split=0; split<=fixture.length; split++) {
      const decode = client.decoder();
      const first = decode(new Uint8Array(fixture.subarray(0,split)), false);
      const result = first || decode(new Uint8Array(fixture.subarray(split)), true);
      equal(result, 'JP');
    }
    const decode = client.decoder(); let result;
    for (let i=0; i<fixture.length; i++) result = decode(new Uint8Array(fixture.subarray(i,i+1)), i===fixture.length-1) || result;
    equal(result, 'JP');
  }
  for (const invalid of [
    Buffer.from([1,0]), response('Content-Length: 999', json), response('Transfer-Encoding: gzip', json),
    response('Content-Encoding: gzip', json), response('Content-Length: 1\r\nContent-Length: 2', json),
    response('Transfer-Encoding: chunked\r\nContent-Length: 2', json), response('Transfer-Encoding: chunked', 'ff\r\nshort'),
    response('Content-Length: 4', 'nope'), response('Connection: close', '{"status":"fail","countryCode":"JP"}'),
    Buffer.from('HTTP/1.1 200 OK\r\n\r\n' + json), Buffer.from([0])
  ]) throws(() => client.decoder()(new Uint8Array(invalid), true));
  throws(() => client.decoder()(new Uint8Array(65537), false));
  const unsupported = await client.query('vless=example.test:443, password=' + id + ', obfs=over-tls');
  equal(unsupported.outcome, 'UNSUPPORTED');
  let closed = 0;
  class NeverOpens { close() { closed++; } }
  equal((await client.query(config(), {WebSocket:NeverOpens, timeout:100})).outcome, 'TIMEOUT'); equal(closed, 1);
  class ConstructorFails { constructor() { throw Error('private detail'); } }
  equal((await client.query(config(), {WebSocket:ConstructorFails})).outcome, 'CONNECTION_ERROR');
  class TextFrame { constructor() { setImmediate(() => { if(this.onmessage) this.onmessage({data:json}); }); } close() {} }
  equal((await client.query(config(), {WebSocket:TextFrame})).outcome, 'INVALID_RESPONSE');
  console.log('VLESS WS protocol/classifier/lifecycle: ' + checks + ' assertions passed');
}
function listen(server) { return new Promise((resolve,reject) => { server.once('error',reject); server.listen(0,'127.0.0.1',() => resolve(server.address().port)); }); }
async function freePort() { const server = net.createServer(); const port = await listen(server); await new Promise(r=>server.close(r)); return port; }
async function waitReady(port, process) {
  for (let i=0; i<60; i++) {
    if (process.exitCode !== null) throw Error('Xray exited during startup');
    if (await new Promise(resolve => {
      const socket=net.connect({host:'127.0.0.1',port}); socket.once('connect',()=>{socket.destroy();resolve(true);}); socket.once('error',()=>resolve(false));
    })) return;
    await new Promise(r=>setTimeout(r,50));
  }
  throw Error('Xray did not start');
}
async function integration(binary) {
  // Independent upstream Xray validates our bytes and credentials. All listeners
  // are loopback only. HTTP fixtures below are synthetic, not GeoIP evidence.
  const temp = fs.mkdtempSync(path.join(os.tmpdir(),'qx-ws-protocol-'));
  let child, tlsServer, requests=0, chunked=false, log='';
  const target=http.createServer((req,res)=>{
    requests++;
    res.setHeader('Content-Type','application/json');
    if (!chunked) { res.setHeader('Content-Length',Buffer.byteLength(json)); res.end(json); }
    else { res.write(json.slice(0,5)); setTimeout(()=>res.end(json.slice(5)),20); }
  });
  try {
    const targetPort=await listen(target), proxyPort=await freePort();
    const file=path.join(temp,'config.json');
    fs.writeFileSync(file,JSON.stringify({log:{loglevel:process.env.QX_WS_DEBUG ? 'debug' : 'none'},inbounds:[{listen:'127.0.0.1',port:proxyPort,protocol:'vless',
      settings:{clients:[{id}],decryption:'none'},streamSettings:{network:'ws',security:'none',wsSettings:{path:'/qx-test'}}}],
      // Current Xray blocks private targets by default. Permit only this local
      // fixture, in this child process; no system/firewall configuration changes.
      outbounds:[{protocol:'freedom',settings:{finalRules:[{action:'allow',ip:['127.0.0.1'],port:String(targetPort)}]}}]}));
    child=spawn(binary,['run','-c',file],{windowsHide:true,stdio:['ignore','pipe','pipe']});
    child.stdout.on('data',value=>{log=(log+value).slice(-8192);}); child.stderr.on('data',value=>{log=(log+value).slice(-8192);});
    let launchError; child.once('error',error=>{launchError=error;});
    await waitReady(proxyPort,child); if(launchError) throw launchError;
    const line='vless=127.0.0.1:'+proxyPort+', password='+id+', method=none, obfs=ws, obfs-uri=/qx-test, tag=NEVER_REGISTERED';
    const options={target:{host:'127.0.0.1',port:targetPort,path:'/fixture'},timeout:4000};
    let result=await client.query(line,options); equal(result.outcome,'OK'); equal(result.country,'JP'); equal(requests,1);
    chunked=true; result=await client.query(line,options); equal(result.outcome,'OK'); equal(result.country,'JP'); equal(requests,2);
    const bad=line.replace(id,'cf9ea74f-967f-4057-af65-a8b274dfc7c8');
    result=await client.query(bad,options); ok(result.outcome !== 'OK'); equal(requests,2);
    // A wrong WS path must never produce the direct-route fixture as success.
    result=await client.query(line.replace('/qx-test','/wrong-path'),options); ok(result.outcome !== 'OK'); equal(requests,2);
    console.log('Independent Xray loopback: authenticated tunnel + chunked response passed; wrong UUID/path blocked; no registered node used');
    const opensslAt=process.argv.indexOf('--openssl');
    if(opensslAt>=0) {
      const cert=path.join(temp,'cert.pem'), key=path.join(temp,'key.pem');
      const generated=spawnSync(path.resolve(process.argv[opensslAt+1]),['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
        '-keyout',key,'-out',cert,'-subj','/CN=QX-local-test-only','-addext','subjectAltName=IP:127.0.0.1'],
        {windowsHide:true,timeout:10000,stdio:'ignore'});
      assert.equal(generated.status,0,'Local certificate generation failed');
      tlsServer=tls.createServer({key:fs.readFileSync(key),cert:fs.readFileSync(cert)},socket=>{
        const upstream=net.connect({host:'127.0.0.1',port:proxyPort});
        socket.on('error',()=>upstream.destroy());upstream.on('error',()=>socket.destroy());
        socket.on('close',()=>upstream.destroy());upstream.on('close',()=>socket.destroy());
        socket.pipe(upstream).pipe(socket);
      });
      tlsServer.on('tlsClientError',()=>{});
      const tlsPort=await listen(tlsServer);
      const secure=line.replace('127.0.0.1:'+proxyPort,'127.0.0.1:'+tlsPort).replace('obfs=ws,','obfs=wss,');
      result=await client.query(secure,options);ok(result.outcome !== 'OK');equal(requests,2);
      // Trust only in an isolated child, never in OS/user certificate stores.
      const code='const vm=require("node:vm"),fs=require("node:fs");const f=vm.runInNewContext(fs.readFileSync(process.argv[1],"utf8")+"\\nQXVlessWebSocket",{Uint8Array,ArrayBuffer,Promise,setTimeout,clearTimeout,WebSocket});f().query(JSON.parse(process.argv[2]),JSON.parse(process.argv[3])).then(v=>process.stdout.write(JSON.stringify(v)));';
      const output=await new Promise((resolve,reject)=>{
        const verifier=spawn(process.execPath,['-e',code,path.join(__dirname,'../Scripts/geoip-live-src/vless-ws.js'),JSON.stringify(secure),JSON.stringify(options)],
          {windowsHide:true,env:{...process.env,NODE_EXTRA_CA_CERTS:cert},stdio:['ignore','pipe','ignore']});
        let data='';verifier.stdout.on('data',value=>{data+=value;});verifier.once('error',reject);
        verifier.once('exit',code=>code===0?resolve(JSON.parse(data)):reject(Error('WSS verifier failed')));
      });
      equal(output.outcome,'OK');equal(output.country,'JP');equal(requests,3);
      console.log('WSS loopback: untrusted certificate rejected; child-only CA trust allowed authenticated tunnel; OS trust unchanged');
    }
  } catch(error) { if(process.env.QX_WS_DEBUG) console.error(log); throw error; }
  finally {
    if(child && child.exitCode === null) { child.kill(); await Promise.race([new Promise(r=>child.once('exit',r)),new Promise(r=>setTimeout(r,2000))]); }
    if(tlsServer) await new Promise(r=>tlsServer.close(r));
    target.closeAllConnections(); await new Promise(r=>target.close(r));
    fs.rmSync(temp,{recursive:true,force:true});
  }
}
(async()=>{ await unit(); const at=process.argv.indexOf('--xray'); if(at>=0) await integration(path.resolve(process.argv[at+1])); })().catch(error=>{console.error(error);process.exitCode=1;});
