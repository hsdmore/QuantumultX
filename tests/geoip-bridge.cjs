'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const assert = require('assert/strict');
const repo = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(repo, file), 'utf8');
const countries = JSON.parse(read('Scripts/geoip-src/country-codes.json'));
const library = read('Scripts/geoip-src/common.js').replace('__QX_COUNTRY_CODES__', countries.join(' '));
const helpers = vm.runInNewContext(library + '\nQXGeoIPHelpers();');
const parser = read('Scripts/resource-parser.js');
const backend = read('Scripts/geoip-backend.js');
const detector = read('Scripts/geoip-detect.js');
const token = 'A'.repeat(32);
const root = 'http://127.0.0.1:9999/qxgeoip/' + token + '/';
const now = Math.floor(Date.now() / 1000);
const secret = 'NODE_PASSWORD_MUST_NOT_APPEAR_IN_CACHE';
const row = `shadowsocks=node.example.com:443, method=aes-128-gcm, password=${secret}, udp-relay=true, tag=AI JUST FOR AGENT`;
const reordered = `shadowsocks=NODE.EXAMPLE.COM.:00443, fast-open=false, tag=🇺🇸 AI JUST FOR AGENT, password=${secret}, method=aes-128-gcm`;
let checks = 0;
function equal(actual, expected, message) { assert.deepEqual(actual, expected, message); checks++; }
function ok(actual, message) { assert.ok(actual, message); checks++; }
const plain = value => JSON.parse(JSON.stringify(value));

for (const text of ['', 'abc', 'hello world', '节点 🧠 🇺🇸', 'a'.repeat(10000), ...Array.from({length:40},(_,i)=>'日本'+String(i).repeat(i)+'🧠'.repeat(i%9))]) {
  equal(helpers.sha256(text), crypto.createHash('sha256').update(text).digest('hex'), 'SHA-256 reference vector');
}
equal(helpers.identity(row), helpers.identity(reordered), 'Name, order, case and port formatting must not change identity');
ok(helpers.identity(row) !== helpers.identity(row.replace(secret, secret + 'different')), 'Different accounts must not share a record');
ok(helpers.identity(row) !== helpers.identity(row.replace('node.example.com','another.example.com')), 'Different endpoints must not share a record');
ok(helpers.identity(row + ', obfs=ws, obfs-uri=/one') !== helpers.identity(row + ', obfs=ws, obfs-uri=/two'), 'Routes must remain distinct');
equal(helpers.identity('invalid'), '');
equal(helpers.identity(row.replace(':443', ':99999')), '');
const uuid = 'AABBCCDD-1234-5678-9012-AABBCCDDEEFF';
const vless = `vless=[2001:db8::1]:443, password=${uuid}, obfs=reality, tls-host=EXAMPLE.COM, tag=AI JUST FOR AGENT`;
equal(helpers.identity(vless), helpers.identity(vless.replace(uuid,uuid.toLowerCase()).replace('EXAMPLE.COM','example.com').replace('AI JUST FOR AGENT','Renamed')), 'VLESS UUID and SNI case normalization');
ok(helpers.identity(row.replace(secret,uuid)) !== helpers.identity(row.replace(secret,uuid.toLowerCase())), 'SS passwords remain case-sensitive even when they resemble a UUID');
equal(helpers.flag('TW',1), '🇹🇼'); equal(helpers.flag('TW',2), '🇨🇳');
equal(helpers.country('ZZ'), ''); equal(helpers.country('us'), 'US');
const id = helpers.identity(row);
const stale = {[id]:{country:'JP',checkedAt:now-helpers.MAX_AGE-10}};
equal(Object.keys(helpers.cache(stale,now)).length,0);
equal(Object.keys(helpers.cache({[id]:{country:'US',checkedAt:now+9999}},now)).length,0);
equal(Object.keys(helpers.cache({[id]:{country:'ZZ',checkedAt:now}},now)).length,0);
equal(Object.keys(helpers.cache('{bad json',now)).length,0);
equal(Object.keys(helpers.cache(JSON.parse('{"__proto__":{"country":"US","checkedAt":1}}'),now)).length,0);

function prefs(seed={}) {
  const state=new Map(Object.entries(seed)), writes=[];
  return {state,writes,api:{valueForKey:key=>state.has(key)?state.get(key):null,
    setValueForKey:(value,key)=>{state.set(key,value);writes.push([key,value]);return true;},
    removeValueForKey:key=>{state.delete(key);return true;}}};
}
async function script(source, globals) {
  let resolve, reject;
  const done = new Promise((yes,no)=>{resolve=yes;reject=no;});
  let calls=0;
  const context=vm.createContext({...globals, console:{log(){}}, $done:value=>{calls++;resolve(value);}});
  const timer=setTimeout(()=>reject(new Error('Script did not finish')),2000);
  try { vm.runInContext(source,context,{timeout:1000}); const result=await done; await new Promise(resolve=>setImmediate(resolve)); equal(calls,1,'Exactly one $done'); return plain(result); }
  finally { clearTimeout(timer); }
}
async function callBackend(request, store, fetch) {
  return script(backend,{$request:request,$prefs:store.api,$task:{fetch:fetch||(()=>{throw Error('Unexpected network call');})}});
}
function request(action,extra={}) {return {url:root+action,path:'/qxgeoip/'+token+'/'+action,headers:{},...extra};}
function parse(content, params='emoji=2', cache, link=root+'sub/main', source=parser) {
  let done;
  const notices=[];
  const context=vm.createContext({$resource:{type:'server',tag:'Test',link:link+'#'+params,
    content:cache===undefined?content:JSON.stringify({qx_geoip_bridge:1,content,cache}),info:'upload=1; download=2; total=100; expire=1999999999'},
    $environment:{version:'Quantumult X build 973'}, $done:r=>done=r,
    $notify:(...args)=>notices.push(args),console:{log(){}}});
  vm.runInContext(source,context,{timeout:5000});
  return {result:plain(done),content:done?.content?Buffer.from(done.content,'base64').toString('utf8'):'',notices};
}

(async()=>{
  const store=prefs();
  let result=await callBackend(request('health'),store);
  equal(result.status,'HTTP/1.1 200 OK');
  equal(JSON.parse(result.body).storage,true); equal(store.state.size,0,'Health check must remove its temporary key');
  result=await callBackend(request('setup/main'),store);
  ok(result.body.includes('<form')); ok(!result.body.includes('https://private.invalid'));
  equal(result.headers['Referrer-Policy'],'same-origin','Local form POSTs must retain a usable Origin header');
  const localForm=prefs();
  result=await callBackend(request('setup/main',{method:'POST',headers:{Origin:'http://127.0.0.1:9999','Content-Type':'application/x-www-form-urlencoded'},
    body:'source='+encodeURIComponent('https://private.invalid/sub#emoji=2')}),localForm);
  equal(result.status,'HTTP/1.1 200 OK','A same-origin browser form must save successfully');
  equal(localForm.state.size,1);
  for(const origin of ['https://unrelated.invalid','null','http://127.0.0.1:8888']) {
    const denied=prefs();
    result=await callBackend(request('setup/main',{method:'POST',headers:{Origin:origin},body:'source='+encodeURIComponent('https://private.invalid/sub')}),denied);
    equal(result.status,'HTTP/1.1 403 Forbidden','Unrelated, opaque and different-port origins remain blocked');
    equal(denied.state.size,0,'A blocked form must not write preferences');
  }
  result=await callBackend(request('setup/main',{method:'POST',body:'source='+encodeURIComponent('https://private.invalid/sub?token=PRIVATE_SUB_TOKEN#emoji=2&sort=🇺🇸>🇯🇵')}),store);
  equal(result.status,'HTTP/1.1 200 OK');
  ok(result.body.includes('sub/main#emoji=2&amp;sort='));
  ok(!result.body.includes('PRIVATE_SUB_TOKEN'),'Setup output must not reveal the source URL');
  result=await callBackend(request('setup/other',{method:'POST',body:'source='+encodeURIComponent('http://127.0.0.1:9999/qxgeoip/'+token+'/sub/main')}),store);
  equal(result.status,'HTTP/1.1 400 Bad Request');
  result=await callBackend(request('setup/main',{method:'POST',headers:{Origin:'https://unrelated.invalid'},body:'source=x'}),store);
  equal(result.status,'HTTP/1.1 403 Forbidden');
  result=await callBackend(request('sub/unknown'),store);
  equal(result.status,'HTTP/1.1 404 Not Found');
  let upstreamCalls=0;
  result=await callBackend(request('sub/main',{headers:{'User-Agent':'Test-UA'}}),store,async r=>{
    upstreamCalls++; equal(r.url,'https://private.invalid/sub?token=PRIVATE_SUB_TOKEN');
    equal(r.headers['User-Agent'],'Test-UA');
    return {statusCode:200,body:row,headers:{'subscription-userinfo':'upload=1; download=2; total=100'}};
  });
  equal(upstreamCalls,1); equal(result.headers['Subscription-Userinfo'],'upload=1; download=2; total=100');
  equal(JSON.parse(result.body).content,row);
  result=await callBackend(request('sub/main'),store,async()=>({statusCode:403,body:'denied'}));
  equal(result.status,'HTTP/1.1 502 Bad Gateway'); ok(!result.body.includes('PRIVATE_SUB_TOKEN'));
  result=await callBackend(request('sub/main'),store,async()=>{throw new Error('PRIVATE_SUB_TOKEN');});
  equal(result.status,'HTTP/1.1 502 Bad Gateway'); ok(!result.body.includes('PRIVATE_SUB_TOKEN'));
  result=await callBackend(request('sub/main'),store,()=>{throw new Error('PRIVATE_SUB_TOKEN');});
  equal(result.status,'HTTP/1.1 502 Bad Gateway','A synchronous fetch failure must also finish cleanly');
  result=await callBackend(request('sub/main'),store,async()=>({statusCode:200,body:'x'.repeat(8*1024*1024),headers:{}}));
  equal(result.status,'HTTP/1.1 502 Bad Gateway','Oversized wrapper must not be returned as a successful subscription');

  const detected=prefs(); let descriptions=0,lookups=0;
  result=await script(detector,{$environment:{params:'🧠 AI JUST FOR AGENT'},$prefs:detected.api,
    $configuration:{sendMessage:async r=>{descriptions++;equal(r.action,'get_server_description');return {ret:{[r.content]:reordered}};}},
    $task:{fetch:async r=>{lookups++;equal(r.opts.policy,'🧠 AI JUST FOR AGENT');equal(r.url,'https://api.ip.sb/geoip');return {statusCode:200,body:'{"country_code":"US","ip":"192.0.2.5"}'};}}});
  ok(result.title.includes('🇺🇸 US')); equal(descriptions,2); equal(lookups,1);
  const cache=JSON.parse(detected.state.get(helpers.CACHE_KEY));
  equal(cache[id].country,'US'); ok(!JSON.stringify(cache).includes(secret)); ok(!JSON.stringify(cache).includes('192.0.2.5'));
  let parsed=parse(row,'emoji=2',cache);
  ok(parsed.content.endsWith('tag=🇺🇸 AI JUST FOR AGENT'));
  parsed=parse(row,'emoji=2&rename=AI%20JUST%20FOR%20AGENT@🧠%20AI%20JUST%20FOR%20AGENT',cache);
  ok(parsed.content.endsWith('tag=🧠 AI JUST FOR AGENT'));
  ok(!parsed.content.includes('🇺🇸 🧠'));
  parsed=parse(row.replace('AI JUST FOR AGENT','🇯🇵 🧠 AI JUST FOR AGENT'),'emoji=2',cache);
  ok(parsed.content.endsWith('tag=🇺🇸 AI JUST FOR AGENT'),'Detected flags must remove existing leading icons');
  parsed=parse(row,'emoji=2',stale); ok(parsed.content.endsWith('tag=🏴‍☠️ AI JUST FOR AGENT'));
  for(const params of ['', 'emoji=-1']) {
    equal(parse(row,params,cache).result,parse(row,params,undefined).result,'Disabling emoji keeps the original behavior');
  }
  ok(!parse(row,'emoji=2',cache,'https://ordinary.invalid/sub').content.includes('AI JUST FOR AGENT'),
    'Ordinary remote resources must not activate the bridge');
  ok(!parse(row,'emoji=2',cache,'http://127.0.0.1:9999/qxgeoip/short/sub/main').content.includes('AI JUST FOR AGENT'),
    'An invalid bridge path must not activate the bridge');
  const debug=parse(row,'emoji=2&geo-debug=1',cache);
  ok(debug.notices.some(n=>n[1]==='命中 1 个节点'),'Optional debug reports the hit count');
  ok(!JSON.stringify(debug.notices).includes(secret),'Debug does not expose node credentials');
  const vlessCache={[helpers.identity(vless)]:{country:'US',checkedAt:now}};
  ok(parse(vless,'emoji=2',vlessCache).content.includes('tag=🇺🇸 AI JUST FOR AGENT'),'VLESS and IPv6 cache integration');
  const twCache={[id]:{country:'TW',checkedAt:now}};
  ok(parse(row,'emoji=1',twCache).content.endsWith('tag=🇹🇼 AI JUST FOR AGENT'));
  ok(parse(row,'emoji=2',twCache).content.endsWith('tag=🇨🇳 AI JUST FOR AGENT'));
  const sorted = row+'\nshadowsocks=japan.example.com:443, method=aes-128-gcm, password=test, tag=JP PrivateNET 01';
  parsed=parse(sorted,'emoji=2&sort=🇺🇸>🇯🇵',cache);
  ok(parsed.content.indexOf('🇺🇸 AI JUST FOR AGENT') < parsed.content.indexOf('🇯🇵 JP PrivateNET 01'));
  const clash='proxies:\n  - name: AI JUST FOR AGENT\n    type: ss\n    server: node.example.com\n    port: 443\n    cipher: aes-128-gcm\n    password: '+secret+'\n';
  ok(parse(clash,'emoji=2',cache).content.includes('tag=🇺🇸 AI JUST FOR AGENT'),'Wrapping must preserve Clash conversion');
  const other=row.replace(secret,secret+'other').replace('AI JUST FOR AGENT','Other Unknown');
  parsed=parse(row+'\n'+other,'emoji=2',cache);
  ok(parsed.content.includes('tag=🏴‍☠️ Other Unknown'),'A different account must not inherit the first node country');

  const savedBefore=detected.state.get(helpers.CACHE_KEY);
  for(const outcome of ['http','invalid','country','changed','absent']) {
    let count=0,network=0;
    await script(detector,{$environment:{params:'Node'},$prefs:detected.api,
      $configuration:{sendMessage:async r=>{count++;return {ret:{Node:outcome==='absent'?'':outcome==='changed'&&count===2?row.replace(secret,'different'):row}};}},
      $task:{fetch:async()=>{network++;return {statusCode:outcome==='http'?500:200,body:outcome==='invalid'?'not json':outcome==='country'?'{"country_code":"ZZ"}':'{"country_code":"JP"}'};}}});
    equal(detected.state.get(helpers.CACHE_KEY),savedBefore,'Failed detection must retain the last valid cache');
    if(outcome==='absent')equal(network,0,'Do not query through a nonexistent node');
  }
  result=await script(detector,{$environment:{},$prefs:detected.api});
  ok(result.title.includes('未运行'));
  const fullCache={};
  for(let i=0;i<helpers.MAX_ENTRIES;i++)fullCache[crypto.createHash('sha256').update('node'+i).digest('hex')]={country:'JP',checkedAt:now};
  const full=prefs({[helpers.CACHE_KEY]:JSON.stringify(fullCache)});
  const globals={$environment:{params:'Node'},$prefs:full.api,
    $configuration:{sendMessage:async()=>({ret:{Node:row}})},
    $task:{fetch:async()=>({statusCode:200,body:'{"country_code":"US"}'})}};
  await script(detector,globals);
  const capped=JSON.parse(full.state.get(helpers.CACHE_KEY));
  equal(Object.keys(capped).length,helpers.MAX_ENTRIES); equal(capped[id].country,'US','Newly detected node must survive a full cache with tied timestamps');
  const failedStore=prefs({[helpers.CACHE_KEY]:savedBefore});
  failedStore.api.setValueForKey=()=>false;
  result=await script(detector,{...globals,$prefs:failedStore.api});
  ok(result.message.includes('无法保存')); equal(failedStore.state.get(helpers.CACHE_KEY),savedBefore);
  result=await script(detector,{...globals,$configuration:{sendMessage(){throw new Error('SECRET');}}});
  ok(!JSON.stringify(result).includes('SECRET'),'A synchronous native API failure does not expose its raw error');

  store.state.set(helpers.CACHE_KEY,savedBefore);
  result=await callBackend(request('sub/main'),store,async()=>({statusCode:200,body:row,headers:{}}));
  const response=JSON.parse(result.body);
  ok(parse(response.content,'emoji=2',response.cache).content.endsWith('tag=🇺🇸 AI JUST FOR AGENT'),
    'End-to-end: node detection -> local preference cache -> HTTP wrapper -> parser country flag');
  console.log(`PASS: ${checks} GeoIP bridge assertions (SHA-256 reference vectors, isolated identity, cache expiry, failures, privacy, backend and full parser integration).`);
})().catch(error=>{console.error(error);process.exitCode=1;});
