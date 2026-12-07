'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const repo = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(repo, name), 'utf8');
// Public RFC 8032 test seed, not the user's local signing secret.
const seed = '9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60';
const compactSeed = Buffer.from(seed, 'hex').toString('base64url');
const testKey = 'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a';
const productionKey = JSON.parse(read('Scripts/geoip-live-src/public-key.json')).publicKey;
const fixture = source => source.split(productionKey).join(testKey);
const parser = fixture(read('Scripts/resource-parser.js'));
const rewrite = fixture(read('Scripts/geoip-live-rewrite.js'))
  .replace("throw Error('parse')", "throw Error(JSON.stringify(result))")
  .replace("}).catch(function () { error('自动地区检测未完成", "}).catch(function (reason) { console.log(reason.stack); error('自动地区检测未完成");
const original = execFileSync('git', ['show', '368113c:Scripts/resource-parser.js'], {cwd:repo, encoding:'utf8', maxBuffer:2e6});
let checks = 0;
const equal = (a,b,message) => {assert.deepEqual(a,b,message); checks++;};
const ok = (a,message) => {assert.ok(a,message); checks++;};
const plain = value => JSON.parse(JSON.stringify(value));
const url = 'https://subscription.example/api/sub?token=PRIVATE_SUB_TOKEN';
const geoIPURL = 'http://ip-api.com/json?fields=status,countryCode';
const rateKey = 'qx.geoip.live.v2.ip-api.pause-until';
const row = (host, name, extra='') => `shadowsocks=${host}:443, method=aes-128-gcm, password=PRIVATE_NODE_PASSWORD${extra}, tag=${name}`;
const decode = result => Buffer.from(result.content || '', 'base64').toString('utf8');
const tags = result => decode(result).split('\n').filter(Boolean).map(line=>line.split('tag=')[1]);
function native(content, params='emoji=2', ua='', source=parser, tag='My Subscription', extra={}) {
  const done=[],notices=[];
  const context = vm.createContext({$resource:{link:url+(params?'#'+params:''),content,type:'server',tag,user_agent:ua,...extra},
    $environment:{version:'Quantumult X build973'},$notify:(...args)=>notices.push(args),
    $done:value=>{done.push(plain(value));return value;},console:{log(){}}});
  const completion = vm.runInContext(source,context,{timeout:6000});
  equal(done.length,1,'native parser returns exactly once');
  equal(plain(completion),done[0],'native evaluateScript completion remains its result');
  return {result:done[0],context,notices};
}
const utility = native(row('sample.example','Sample')).context;
const live = vm.runInContext('QXGeoIPLive()',utility);
const helper = vm.runInContext('QXGeoIPHelpers()',utility);
const publicOnly = vm.runInContext('QXGeoIPSignature().sign.keyPair.fromSeed(QXGeoIPLive().fromHex("'+seed+'")).publicKey',utility);
equal(live.hex(publicOnly),testKey,'RFC 8032 public key');
equal(compactSeed.length,43,'compact key retains all 32 seed bytes');
equal(live.compactSeed(seed),compactSeed,'portable codec agrees with Node base64url');
equal(live.compactSeed(seed.toUpperCase()),compactSeed,'existing hexadecimal keys remain case insensitive');
equal(live.compactSeed(compactSeed),compactSeed,'compact keys stay canonical');
equal(live.seal({test:'same signing identity'},seed),live.seal({test:'same signing identity'},compactSeed),'short and legacy key representations produce identical signatures');
for(const invalid of ['',seed.slice(1),seed+'0',compactSeed.slice(1),compactSeed+'=',
  compactSeed.slice(0,-1)+'B',compactSeed.replace(/./,'+'),compactSeed+'\n','QXGEO_SEED']) {
  assert.throws(()=>live.compactSeed(invalid));checks++;
}
for(const text of ['', '节点 🇺🇸 🧠', 'A'.repeat(12345)]) equal(plain(live.parse(live.stringify({text}))),{text});
const idRow = row('route.example','US');
ok(live.identity(idRow));
equal(live.identity(idRow),live.identity(idRow.replace('tag=US','tag=🇯🇵 New name')));
for(const change of [s=>s.replace('aes-128-gcm','chacha20-ietf-poly1305'),s=>s.replace('PRIVATE_NODE_PASSWORD','OTHER'),
  s=>s.replace('route.example','other.example'),s=>s.replace(':443',':8443'),s=>s.replace(', tag=',', obfs=ws, obfs-uri=/new, tag=')]) {
  ok(live.identity(idRow)!==live.identity(change(idRow)),'connection changes get a new identity');
}
equal(live.identity(idRow),live.identity(idRow.replace(', tag=',', udp-relay=true, fast-open=false, tag=')));
equal(live.identity('invalid'),'');
const quoted = 'shadowsocks=quoted.example:443, method=aes-128-gcm, password="quoted,tag=still-password", tag=Actual name';
equal(live.nodes(quoted)[0].tag,'Actual name','quoted tag-like password text is not a tag');
ok(live.identity(quoted)!==live.identity(quoted.replace('still-password','changed')));
function store() {
  const values=new Map(),writes=[];
  return {values,writes,api:{valueForKey:key=>values.get(key)||null,
    setValueForKey:(value,key)=>{values.set(key,value);writes.push([key,value]);return true;},removeValueForKey:key=>values.delete(key)}};
}
function harness(raw, {params='emoji=2', info='upload=100;download=200;total=10000;expire=1900000000', countries={}}={}) {
  const prefs=store(),registered=new Map(),calls=[],notices=[],logs=[];
  let body=raw, failSource=false, geoFailure=false, geoHang=false, geoReply=null, redirectTo='', active=0, maximum=0, geoDelay=2;
  let settings={seed}, scriptPath='https://scripts.example/geoip-live-rewrite.js';
  async function handle(ua='',requestExtra={}) {
    const done=[],timers=new Set();let resolve;
    const finished=new Promise(yes=>{resolve=yes;});
    const context=vm.createContext({$request:{url,method:'GET',headers:{'User-Agent':ua||'Quantumult X/973',Authorization:'PRIVATE_SOURCE_AUTH',Cookie:'PRIVATE_COOKIE','X-API-Key':'PRIVATE_EXTRA_AUTH'},...requestExtra},
      $environment:{sourcePath:scriptPath,variables:settings},$prefs:prefs.api,
      setTimeout:(fn,ms)=>{const timer=setTimeout(fn,ms);timers.add(timer);return timer;},clearTimeout:timer=>{timers.delete(timer);clearTimeout(timer);},
      $notify:(...args)=>notices.push(args), console:{log:(...args)=>logs.push(args)},
      $done:value=>{done.push(plain(value));resolve(plain(value));},
      $task:{fetch:async request=>{
        calls.push(plain(request));
        if(request.opts&&request.opts.policy) {
          equal(request.url,geoIPURL,'only the selected IP-API caller endpoint is used');
          equal(request.method,'GET');
          equal(Object.keys(request.headers).sort(),['Accept','Cache-Control','User-Agent'],'GeoIP request headers contain no private metadata');
          ok(!request.body&&!request.bodyBytes,'GeoIP query has no subscription or node body');
          ok(!request.headers.Authorization&&!request.headers.Cookie,'no subscription credentials to GeoIP service');
          equal(request.opts.redirection,false,'GeoIP redirects cannot silently select another provider');
          equal(request.opts['auto-cookie'],false);
          ok(typeof request.opts.policy==='string'&&registered.has(request.opts.policy),'only registered exact tags may be measured');
          active++;maximum=Math.max(maximum,active);
          await new Promise(yes=>setTimeout(yes,geoDelay)); active--;
          if(geoFailure)throw Error('PRIVATE_NATIVE_ERROR');
          if(geoHang)return new Promise(()=>{});
          const entry=registered.get(request.opts.policy),country=countries[entry.id]||'US';
          return geoReply || {statusCode:200,body:JSON.stringify({status:'success',countryCode:country,query:'PRIVATE_EXIT_IP'})};
        }
        ok(!request.url.includes('#'),'no fragments upstream');
        ok(!request.headers['User-Agent'].includes(live.PREFIX),'handshake metadata is never sent upstream');
        equal(request.headers['X-QX-Geo-Internal'],'1','recursive fetch bypass marker');
        if(failSource)throw Error('PRIVATE_SOURCE_ERROR');
        if(redirectTo&&request.url===url) return {statusCode:302,headers:{Location:redirectTo},body:''};
        return {statusCode:200,headers:{'subscription-userinfo':info,'Content-Type':'text/html; charset=utf-8'},body:typeof body==='function'?body(request):body};
      }}});
    try {
      vm.runInContext(rewrite,context,{timeout:6000});
      const result=await Promise.race([finished,new Promise((_,no)=>{const timer=setTimeout(()=>no(Error('rewrite timeout')),10000);timers.add(timer);})]);
      await new Promise(yes=>setImmediate(yes));equal(done.length,1,'rewrite completes exactly once');return result;
    } finally {for(const timer of timers)clearTimeout(timer);}
  }
  async function update(nextParams=params) {
    const first=await handle();
    equal(first.status,'HTTP/1.1 200 OK');
    const initial=native(first.body,nextParams);
    let result=initial.result, ua=result.retry&&result.retry.user_agent;
    if(ua) {
      ok(ua.startsWith(live.PREFIX),'one native UA retry carries only local metadata');
      const second=await handle(ua);
      equal(second.status,'HTTP/1.1 200 OK',JSON.stringify(logs));
      result=native(second.body,nextParams,ua).result;
      ok(!result.retry,'no second native retry');
    }
    ok(!result.error,JSON.stringify(result));
    registered.clear();
    for(const node of live.nodes(decode(result)))registered.set(node.tag,plain(node));
    return result;
  }
  return {prefs,registered,calls,notices,logs,handle,update,
    setBody:value=>{body=value;},setSettings:value=>{settings={...settings,...value};},
    setScriptURL:value=>{scriptPath=value;settings={};},
    failSource:value=>{failSource=value;},failGeo:value=>{geoFailure=value;},hangGeo:value=>{geoHang=value;},
    setGeoReply:value=>{geoReply=value;},setGeoDelay:value=>{geoDelay=value;},redirect:value=>{redirectTo=value;},max:()=>maximum};
}
(async()=>{
  let h=harness(row('us.example','AI JUST FOR AGENT'));
  let first=await h.update();equal(tags(first),['🏴‍☠️ AI JUST FOR AGENT']);
  equal(h.calls.filter(c=>c.opts&&c.opts.policy).length,0,'new nodes are not falsely detected through another policy');
  let second=await h.update();equal(tags(second),['🇺🇸 AI JUST FOR AGENT'],'second update displays the actual flag');
  equal(h.calls.filter(c=>c.opts&&c.opts.policy).map(c=>c.opts.policy),['🏴‍☠️ AI JUST FOR AGENT']);
  let third=await h.update();equal(tags(third),['🇺🇸 AI JUST FOR AGENT']);
  equal(h.calls.filter(c=>c.opts&&c.opts.policy).at(-1).opts.policy,'🇺🇸 AI JUST FOR AGENT','flag change updates next exact routing tag');
  for(const secret of ['PRIVATE_NODE_PASSWORD','PRIVATE_SUB_TOKEN','PRIVATE_SOURCE_AUTH','PRIVATE_COOKIE','PRIVATE_EXIT_IP',seed]) {
    ok(!JSON.stringify(h.prefs.writes).includes(secret),'only hashes and final names persisted');
    ok(!JSON.stringify([h.notices,h.logs]).includes(secret),'no credentials or IP in logs/notifications');
  }
  h.failGeo(true);equal(tags(await h.update()),['🏴‍☠️ AI JUST FOR AGENT'],'name fallback stays unknown when there is no country in the name');
  h.failGeo(false);equal(tags(await h.update()),['🇺🇸 AI JUST FOR AGENT']);
  h.setBody(row('new-route.example','AI JUST FOR AGENT'));equal(tags(await h.update()),['🏴‍☠️ AI JUST FOR AGENT'],'changed endpoint needs registration');
  equal(tags(await h.update()),['🇺🇸 AI JUST FOR AGENT']);
  h.setBody(row('new-route.example','AI JUST FOR AGENT',', obfs=ws, obfs-uri=/different'));
  equal(tags(await h.update()),['🏴‍☠️ AI JUST FOR AGENT'],'changed route needs registration');

  const jp=row('jp.example','US PublicNET 10'),us=row('us2.example','JP PrivateNET 02');
  const countries={[live.identity(jp)]:'JP',[live.identity(us)]:'US'};
  h=harness(jp+'\n'+us,{countries});
  equal(tags(await h.update()),['🇺🇸 US PublicNET 10','🇯🇵 JP PrivateNET 02'],'first import uses the original country-name rules');
  equal(h.calls.filter(c=>c.opts.policy).length,0,'first-import name flags do not masquerade as measured exits');
  equal(tags(await h.update('emoji=2&sort=🇺🇸>🇯🇵')),['🇺🇸 JP PrivateNET 02','🇯🇵 US PublicNET 10'],'exit measurements override misleading names and drive sorting');
  h.failGeo(true);
  equal(tags(await h.update('emoji=2&sort=🇺🇸>🇯🇵')),['🇺🇸 US PublicNET 10','🇯🇵 JP PrivateNET 02'],'failed detection uses name rules rather than stale measured countries');
  h.failGeo(false);
  equal(tags(await h.update('emoji=2&rename=US%20PublicNET%2010@🧠%20Same%20Name&sort=🧠>🇺🇸')),['🧠 Same Name','🇺🇸 JP PrivateNET 02'],'manual rename remains strongest');
  equal(tags(await h.update('emoji=2&rename=US%20PublicNET%2010@🧠%20Same%20Name&sort=🧠>🇺🇸')),['🧠 Same Name','🇺🇸 JP PrivateNET 02'],'rename is not applied twice');

  // Live country-name sync is opt-in, applies to names only, and must keep
  // routing to the previous exact tag after both the flag and prefix change.
  const de4=row('de4.example','DE PublicNET 04');
  h=harness(de4,{countries:{[live.identity(de4)]:'AT'}});
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇩🇪 DE PublicNET 04'],'first import retains source code without a measurement');
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇦🇹 AT PublicNET 04'],'measured Austria replaces the DE prefix with AT');
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇦🇹 AT PublicNET 04'],'third update keeps the new exact routing tag');
  equal(h.calls.filter(c=>c.opts.policy).at(-1).opts.policy,'🇦🇹 AT PublicNET 04');
  equal(decode(await h.update('emoji=2&geoip-name=1')).split(', tag=')[0],de4.split(', tag=')[0],'country naming never changes connection fields');
  equal(tags(await h.update('emoji=2')),['🇦🇹 DE PublicNET 04'],'disabling country naming restores the source prefix while retaining measured flag');
  equal(tags(await h.update('emoji=2&geoip-name=0')),['🇦🇹 DE PublicNET 04'],'explicit zero keeps the source prefix');
  h.failGeo(true);
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇩🇪 DE PublicNET 04'],'failed lookup does not reuse a previous measured country to rename');
  h.failGeo(false);
  equal(tags(await h.update('emoji=2&geoip-name=1&rename=DE%20PublicNET%2004@DE%20Manual%2004')),['🇦🇹 DE Manual 04'],'manual rename text has priority over automatic name sync');
  equal(tags(await h.update('emoji=2&geoip-name=1&rename=DE%20PublicNET%2004@🧠%20DE%20PublicNET%2004')),['🧠 DE PublicNET 04'],'manual rename icon and full name stay intact');

  // The user's protocol-label cleanup must not count as an explicit new name.
  const cleanupParams='emoji=2&rename=[V]☠️+FR%20PublicNET01@FR%20PublicNET%2001'+
    '+AI%20JUST%20FOR%20AGENT@🧠%20AI%20JUST%20FOR%20AGENT'+
    '&sort=🇨🇳>🇭🇰>🧠>🇺🇸>🇩🇪>🇫🇷>🇯🇵>🇸🇬&sort-group=PublicNET>PrivateNET&sortx=1&geoip-name=1';
  for(const name of ['[V]DE PublicNET 04','[V] DE PublicNET 04','🇩🇪 [V] DE PublicNET 04',
    '[V][V]DE PublicNET 04','DE PublicNET 04']) {
    const input=row('cleanup.example',name),id=live.identity(input);
    equal(tags(native(input,cleanupParams,'',parser,'Cleanup Test',{
      __qx_geoip_live_plan:{countries:{[id]:'AT'}}
    }).result),['🇦🇹 AT PublicNET 04'],'deletion-only rename permits country sync: '+name);
  }
  const cleanupInput=row('cleanup-explicit.example','[V] DE PublicNET 04');
  for(const rename of ['[V]☠️+DE%20PublicNET%2004@DE%20Manual%2004',
    'DE%20PublicNET%2004@DE%20Manual%2004+[V]☠️']) {
    equal(tags(native(cleanupInput,'emoji=2&geoip-name=1&rename='+rename,'',parser,'Cleanup Test',{
      __qx_geoip_live_plan:{countries:{[live.identity(cleanupInput)]:'AT'}}
    }).result),['🇦🇹 DE Manual 04'],'explicit text rename still wins before or after cleanup');
  }
  equal(tags(native(cleanupInput,'emoji=2&geoip-name=1&rename=[V]☠️+DE%20PublicNET%2004@🧠%20DE%20PublicNET%2004',
    '',parser,'Cleanup Test',{__qx_geoip_live_plan:{countries:{[live.identity(cleanupInput)]:'AT'}}}).result),
    ['🧠 DE PublicNET 04'],'explicit icon override still wins after cleanup');
  equal(tags(native(cleanupInput,cleanupParams.replace('&geoip-name=1',''),'',parser,'Cleanup Test',{
    __qx_geoip_live_plan:{countries:{[live.identity(cleanupInput)]:'AT'}}
  }).result),['🇦🇹 DE PublicNET 04'],'disabled country sync retains original cleanup behavior');
  equal(tags(native(de4,'emoji=2&geoip-name=1&rename=DE☠️','',parser,'Cleanup Test',{
    __qx_geoip_live_plan:{countries:{[live.identity(de4)]:'AT'}}
  }).result),['🇦🇹 PublicNET 04'],'explicitly deleted country codes are not reinserted');
  const cleanupRows=[row('cleanup-de4.example','[V] DE PublicNET 04'),
    row('cleanup-de2.example','[V] DE PublicNET 02'),row('cleanup-fr.example','[V]FR PublicNET01'),
    row('cleanup-ai.example','[V]AI JUST FOR AGENT'),row('cleanup-de1.example','[V] DE PublicNET 01'),
    row('cleanup-de3.example','[V] DE PublicNET 03')].join('\n');
  const cleanupCountries=Object.fromEntries(live.nodes(cleanupRows).map(node=>[node.id,
    node.tag.endsWith('04')?'AT':node.tag.includes('FR')?'FR':node.tag.includes('AI')?'US':'DE']));
  h=harness(cleanupRows,{countries:cleanupCountries});
  await h.update(cleanupParams);
  const cleanedSecond=await h.update(cleanupParams);
  equal(tags(cleanedSecond),['🧠 AI JUST FOR AGENT','🇩🇪 DE PublicNET 01','🇩🇪 DE PublicNET 02',
    '🇩🇪 DE PublicNET 03','🇦🇹 AT PublicNET 04','🇫🇷 FR PublicNET 01'],
    'exact user parameters combine cleanup, manual AI icon, country correction and original sorting');
  equal(tags(await h.update(cleanupParams)),tags(cleanedSecond),'cleanup fix survives a third live update');
  equal(h.calls.filter(call=>call.opts&&call.opts.policy&&call.opts.policy.includes('PublicNET 04')).at(-1).opts.policy,
    '🇦🇹 AT PublicNET 04','corrected cleanup tag is used for the next exact node lookup');
  const cleanupReality='vless=cleanup-reality.example:443, password=11223344-5566-7788-99aa-bbccddeeff00, '+
    'obfs=reality, tls-host=example.com, reality-base64-pubkey=TESTKEY, tag=[V] DE PublicNET 04';
  equal(tags(native(cleanupReality,cleanupParams,'',parser,'Cleanup Test',{
    __qx_geoip_live_plan:{countries:{[live.identity(cleanupReality)]:'AT'}}
  }).result),['🇦🇹 AT PublicNET 04'],'VLESS Reality labels use the same cleanup and country-name fix');
  const namingCases=[
    ['DE PublicNET 04','AT','🇦🇹 AT PublicNET 04'],
    ['JP PrivateNET 02','US','🇺🇸 US PrivateNET 02'],
    ['US PublicNET 01','TW','🇨🇳 TW PublicNET 01'],
    ['🇩🇪 DE-PublicNET 04','AT','🇦🇹 AT-PublicNET 04'],
    ['DE04','AT','🇦🇹 AT04'],
    ['AI JUST FOR AGENT','US','🇺🇸 AI JUST FOR AGENT'],
    ['AI PrivateNET 01','US','🇺🇸 US PrivateNET 01'],
    ['NO LIMIT','AT','🇦🇹 NO LIMIT'],
    ['NODE DE PublicNET 04','AT','🇦🇹 NODE DE PublicNET 04'],
    ['de PublicNET 04','AT','🇦🇹 de PublicNET 04'],
    ['AUT PublicNET 04','DE','🇩🇪 AUT PublicNET 04'],
    ['DEEP PublicNET 04','AT','🇦🇹 DEEP PublicNET 04'],
    ['ZZ PublicNET 04','AT','🇦🇹 ZZ PublicNET 04']
  ];
  for(const [name,country,expected] of namingCases) {
    const input=row('country-name.example',name),id=live.identity(input);
    const result=native(input,'emoji=2&geoip-name=1','',parser,'Name Test',{
      __qx_geoip_live_plan:{countries:{[id]:country}}
    }).result;
    equal(tags(result),[expected],'country naming: '+name);
    equal(live.identity(decode(result)),id,'name-only change retains the complete connection identity');
  }
  const noCountry=native(de4,'emoji=2&geoip-name=1','',parser,'Name Test',{
    __qx_geoip_live_plan:{countries:{[live.identity(de4)]:'ZZ'}}
  }).result;
  equal(tags(noCountry),['🇩🇪 DE PublicNET 04'],'invalid measured country cannot rename');
  equal(tags(native(de4,'emoji=2&geoip-name=1').result),['🇩🇪 DE PublicNET 04'],'ordinary unmeasured subscription remains unchanged');
  const sortedNames=[row('fr.example','FR PublicNET 01'),de4,row('de1.example','DE PublicNET 01')].join('\n');
  const sortedCountries={};
  for(const node of live.nodes(sortedNames)) sortedCountries[node.id]=node.tag.startsWith('FR')?'FR':node.tag.endsWith('04')?'AT':'DE';
  equal(tags(native(sortedNames,'emoji=2&geoip-name=1&sort=🇩🇪>🇦🇹>🇫🇷','',parser,'Name Test',{
    __qx_geoip_live_plan:{countries:sortedCountries}
  }).result),['🇦🇹 AT PublicNET 04','🇩🇪 DE PublicNET 01','🇫🇷 FR PublicNET 01'],
    'automatic country name sync retains original group and source order, even when the detected flag has a separate rank');

  // A corrected prefix must not require adding each detected country to sort.
  // Match the original parser order, including subgroup and number options.
  const orderedRows=[row('de1.example','DE PublicNET 01'),row('de2.example','DE PublicNET 02'),
    row('de3.example','DE PublicNET 03'),de4,row('fr1.example','FR PublicNET 01'),
    row('jp1.example','JP PrivateNET 01'),row('at1.example','AT PublicNET 01')];
  const orderedSource=orderedRows.join('\n');
  const orderedCountries=Object.fromEntries(live.nodes(orderedSource).map(node=>
    [node.id,node.tag==='DE PublicNET 04'?'AT':node.tag.slice(0,2)]));
  const orderedParams='emoji=2&geoip-name=1&sort=🇩🇪>🇫🇷>🇯🇵';
  equal(tags(native(orderedSource,orderedParams,'',parser,'Order Test',{
    __qx_geoip_live_plan:{countries:orderedCountries}
  }).result),['🇩🇪 DE PublicNET 01','🇩🇪 DE PublicNET 02','🇩🇪 DE PublicNET 03',
    '🇦🇹 AT PublicNET 04','🇫🇷 FR PublicNET 01','🇯🇵 JP PrivateNET 01','🇦🇹 AT PublicNET 01'],
    'corrected AT 04 retains the DE position; an original AT node keeps its own unmatched position');
  h=harness(orderedSource,{countries:orderedCountries});
  await h.update(orderedParams);
  const orderSecond=await h.update(orderedParams);
  const orderThird=await h.update(orderedParams);
  equal(tags(orderSecond),tags(orderThird),'preserved order survives a third subscription update');
  equal(tags(orderThird)[3],'🇦🇹 AT PublicNET 04');
  ok(h.calls.some(call=>call.opts&&call.opts.policy==='🇦🇹 AT PublicNET 04'),
    'sort origins never leak into the exact measured routing tag');

  const mixedSource=[row('mix-fr10.example','FR PrivateNET 10'),row('mix-de10.example','DE PublicNET 10'),
    row('mix-jp2.example','JP PrivateNET 02'),row('mix-de2.example','DE PublicNET 02'),
    row('mix-fr2.example','FR PrivateNET 02'),row('mix-de1.example','DE PrivateNET 01')].join('\n');
  const mixedCountries=Object.fromEntries(live.nodes(mixedSource).map(node=>
    [node.id,node.tag.startsWith('DE')?'AT':node.tag.startsWith('FR')?'CA':'US']));
  for(const sorting of ['sort=🇩🇪>🇫🇷>🇯🇵','sort=🇩🇪<🇫🇷<🇯🇵','sort=1','sort=-1','sort=0',
    'sort=🇩🇪>🇫🇷>🇯🇵&sortx=1','sort=🇩🇪>🇫🇷>🇯🇵&sortx=-1',
    'sort=🇩🇪>🇫🇷>🇯🇵&sort-group=PublicNET>PrivateNET&sortx=1',
    'sort=🇩🇪<🇫🇷<🇯🇵&sort-group=PrivateNET>PublicNET&sortx=-1',
    'sort=1&sort-group=PrivateNET>PublicNET&sortx=1',
    'sort=0&sort-group=PublicNET>PrivateNET&sortx=1',
    'sort-group=PrivateNET>PublicNET&sortx=-1',
    'sort=🇩🇪>🇫🇷>🇯🇵&suffix=1','sort=🇩🇪>🇫🇷>🇯🇵&suffix=-1',
    'sort=🇩🇪>🇫🇷>🇯🇵&rrname=@%20$type%20$tag',
    'sort=🇩🇪>🇫🇷>🇯🇵&rrname=@%20$index',
    'sort=🇩🇪>🇫🇷>🇯🇵&rrname=@%20$emoji']) {
    const params='emoji=2&geoip-name=1&'+sorting;
    const baseline=native(mixedSource,params).result;
    const measured=native(mixedSource,params,'',parser,'My Subscription',{
      __qx_geoip_live_plan:{countries:mixedCountries}
    }).result;
    equal(plain(live.nodes(decode(measured))).map(node=>node.id),
      plain(live.nodes(decode(baseline))).map(node=>node.id),'pre-detection ordering retained: '+sorting);
    ok(tags(measured).every(tag=>/AT|CA|US/.test(tag)),'returned names contain detected codes: '+sorting);
  }
  const internationalParams='emoji=1&geoip-name=1&sort=🇩🇪>🇫🇷>🇯🇵';
  const internationalResult=native(orderedSource,internationalParams,'',parser,'Order Test',{
    __qx_geoip_live_plan:{countries:orderedCountries}
  }).result;
  equal(tags(internationalResult)[3],'🇦🇹 AT PublicNET 04','emoji=1 retains the same corrected-node position');
  const failureOrder=native(orderedSource,orderedParams,'',parser,'Order Test',{
    __qx_geoip_live_plan:{countries:{}}
  }).result;
  equal(tags(failureOrder),tags(native(orderedSource,orderedParams).result),
    'failed measurements preserve the complete source-based display and order');
  const manualOrder=native(orderedSource,orderedParams+'&rename=DE%20PublicNET%2004@AT%20Custom%2004',
    '',parser,'Order Test',{__qx_geoip_live_plan:{countries:orderedCountries}}).result;
  equal(tags(manualOrder).slice(-2),['🇦🇹 AT Custom 04','🇦🇹 AT PublicNET 01'],
    'manual rename follows its actual name sort rather than inheriting the DE group');
  const duplicateSource=[de4,de4,row('fr-duplicate.example','FR PublicNET 01')].join('\n');
  const duplicateResult=native(duplicateSource,'emoji=2&geoip-name=1&sort=🇩🇪>🇫🇷','',parser,'Order Test',{
    __qx_geoip_live_plan:{countries:{[live.identity(de4)]:'AT'}}
  }).result;
  equal(tags(duplicateResult).length,3,'duplicate sort keys preserve every row for existing duplicate-name handling');
  ok(tags(duplicateResult).slice(0,2).every(tag=>tag.startsWith('🇦🇹 AT PublicNET 04')),
    'duplicate corrected rows both retain their original country group');
  const nameUI=plain(utility.$parser.hashToUI('emoji=2&geoip-name=1'));
  ok(JSON.stringify(nameUI).includes('geoip-name'),'country naming is exposed in the visual editor');
  equal(utility.$parser.uiToHash({'emoji':'2','geoip-name':'1'}),'emoji=2&geoip-name=1','visual editor serializes the opt-in setting');

  const spaceInput={
    rename:'[V]☠️+FR PublicNET01@FR PublicNET 01+A%2BB%40C@D%2BE',
    sort:'AI JUST>US\\s+PublicNET>US>FR>JP',
    'sort-group':'FOR AGENT>PublicNET>PrivateNET',
    sortx:'1'
  };
  const spaceHash=utility.$parser.uiToHash(spaceInput);
  equal(spaceHash,'rename=[V]☠️+FR%20PublicNET01@FR%20PublicNET%2001+A%2BB%40C@D%2BE'+
    '&sort=AI%20JUST>US\\s+PublicNET>US>FR>JP&sort-group=FOR%20AGENT%3EPublicNET%3EPrivateNET&sortx=1',
    'saving encodes spaces once and preserves delimiters, regex and existing escapes');
  const reopened=utility.$parser.hashToUI(spaceHash);
  equal(Object.fromEntries(reopened.sections.flatMap(section=>section.items.map(item=>[item.key,item.value]))),
    spaceInput,'reopening shows editable spaces and keeps escaped delimiters intact');
  const spaceSource=['US PrivateNET 02','JP PrivateNET 01','[V]US AI JUST FOR AGENT','US PublicNET 10',
    'US PublicNET 02','FR PublicNET01','A+B@C'].map((tag,index)=>row('space-'+index+'.example',tag)).join('\n');
  equal(tags(native(spaceSource,spaceHash).result),
    ['US AI JUST FOR AGENT','US PublicNET 02','US PublicNET 10','US PrivateNET 02','FR PublicNET 01','JP PrivateNET 01','D+E'],
    'the saved fragment can rename and order the subscription in one pass');
  for(const sort of ['AI JUST>US>JP','AI%20JUST>US>JP','AI\\s+JUST>US>JP','JP<US (?:PublicNET|PrivateNET)<AI%20JUST']) {
    const grouped=tags(native(spaceSource,'sort='+sort).result).filter(tag=>/\b(?:US|JP)\b/.test(tag));
    equal(grouped[0],'[V]US AI JUST FOR AGENT','matches the intended sort group: '+sort);
  }
  for(const keyword of ['FOR AGENT','FOR%20AGENT']) {
    equal(tags(native(spaceSource,'sort=US>JP&sort-group='+keyword+'>PublicNET>PrivateNET').result)[0],
      '[V]US AI JUST FOR AGENT','matches the intended sort-group keyword: '+keyword);
  }

  const legacy=row('migration.example','US Old Baseline');h=harness(legacy);await h.update();
  const oldTag='🏴‍☠️ US Old Baseline', oldId=live.identity(legacy);
  for(const [key,value] of h.prefs.values)if(key.includes('.snapshot.')){
    const snapshot=JSON.parse(value);snapshot.nodes[0].tag=oldTag;h.prefs.values.set(key,JSON.stringify(snapshot));
  }
  h.registered.clear();h.registered.set(oldTag,{id:oldId,tag:oldTag});
  equal(tags(await h.update()),['🇺🇸 US Old Baseline'],'old unknown-icon snapshots still route to their previous registered tag');
  equal(h.calls.filter(c=>c.opts.policy).at(-1).opts.policy,oldTag);
  const vless='vless=vless.example:443, password=11223344-5566-7788-99aa-bbccddeeff00, obfs=reality, tls-host=example.com, reality-base64-pubkey=TESTKEY, tag=AI JUST FOR AGENT';
  h=harness(vless);equal(tags(await h.update()),['🏴‍☠️ AI JUST FOR AGENT']);
  equal(tags(await h.update()),['🇺🇸 AI JUST FOR AGENT'],'VLESS real-node mapping');
  equal(tags(await h.update('emoji=2&rename=AI%20JUST%20FOR%20AGENT@🇯🇵%20AI%20JUST%20FOR%20AGENT')),['🇯🇵 AI JUST FOR AGENT'],'manual flag has no duplicate real flag');
  const uri='ss://'+Buffer.from('aes-128-gcm:PRIVATE_NODE_PASSWORD').toString('base64')+'@uri.example:443#Original%20Name';
  for(const input of [uri,Buffer.from(uri).toString('base64'),
    'proxies:\n  - name: YAML Name\n    type: ss\n    server: yaml.example\n    port: 443\n    cipher: aes-128-gcm\n    password: PRIVATE_NODE_PASSWORD']) {
    h=harness(input);equal(tags(await h.update()).length,1);ok(tags(await h.update())[0].startsWith('🇺🇸 '),'URI/Base64/Clash input obtains actual flag');
  }

  const tw=row('tw.example','Any name');h=harness(tw,{countries:{[live.identity(tw)]:'TW'}});await h.update();
  equal(tags(await h.update('emoji=1')),['🇹🇼 Any name']);equal(tags(await h.update('emoji=2')),['🇨🇳 Any name']);
  h=harness(row('off.example','JP Name'));equal(tags(await h.update('emoji=0')),['JP Name']);
  equal(h.calls.length,1,'emoji=0 has no extra retry or detection');
  equal(tags(await h.update('emoji=-1')),['JP Name']);
  h=harness(row('ua.example','Unknown'));await h.update('emoji=2&user-agent=CustomAgent%2F1');
  equal(h.calls.filter(c=>!c.opts.policy).at(-1).headers['User-Agent'],'CustomAgent/1','UA parameter shares the single retry');
  await h.update('emoji=2&UA=1');ok(h.calls.some(c=>c.headers['User-Agent'].startsWith('Shadowrocket/')));
  h=harness(request=>request.headers['User-Agent']==='Stash'?row('ua-gated.example','UA-gated Node'):'<html><title>Please use Stash</title></html>');
  equal(tags(await h.update()),['🇺🇦 UA-gated Node'],'automatic UA retry also preserves the original name fallback');
  equal(tags(await h.update()),['🇺🇸 UA-gated Node'],'UA-gated source obtains actual flag on second update');
  equal(h.calls.filter(c=>!c.opts.policy).map(c=>c.headers['User-Agent']),['Quantumult X/973','Stash','Quantumult X/973','Stash'],'one native retry per update');
  h=harness('<html><title>Please use Stash</title></html>');
  const noAuto=await h.handle();const disabled=native(noAuto.body,'emoji=2&UA=0').result;
  ok(disabled.error&&!disabled.retry,'UA=0 does not spend the GeoIP handshake on a failed import');
  equal(h.calls.length,1);
  h=harness(row('default-ua.example','Default Agent'));await h.update();
  equal(h.calls.filter(c=>!c.opts.policy).map(c=>c.headers['User-Agent']),['Quantumult X/973'],'no override: one source download with the original request UA, reused by the retry');
  ok(![...h.prefs.values.keys()].some(key=>key.includes('.body.')),'the reused download is deleted after the retry');
  // A stale, foreign or tampered cached download falls back to a fresh download.
  for(const tamper of [slot=>({...slot,at:slot.at-400}),slot=>({...slot,box:slot.box.slice(0,-4)+'AAAA'}),slot=>({...slot,nonce:'b'.repeat(32)})]) {
    h=harness(row('cache-fallback.example','Cached Node'));
    const firstRound=await h.handle();
    const retryUA=native(firstRound.body).result.retry.user_agent;
    const bodyKey=[...h.prefs.values.keys()].find(key=>key.includes('.body.'));
    ok(bodyKey,'first round keeps an encrypted copy of the download');
    h.prefs.values.set(bodyKey,JSON.stringify(tamper(JSON.parse(h.prefs.values.get(bodyKey)))));
    const secondRound=await h.handle(retryUA);
    equal(tags(native(secondRound.body,'emoji=2',retryUA).result),['🏴‍☠️ Cached Node'],'fallback download still completes the update');
    equal(h.calls.filter(c=>!c.opts.policy).length,2,'unusable cache triggers the original second download');
  }
  h=harness(row('cache-size.example','Big Node')+'\n#'+'x'.repeat(1024*1024));await h.update();
  equal(h.calls.filter(c=>!c.opts.policy).length,2,'oversized subscriptions are not cached and use the original flow');
  h=harness('<html>Ordinary website</html>');const webpage=await h.handle('',{headers:{'User-Agent':'Mozilla/5.0 Safari/605.1.15'}});equal(webpage.body,'<html>Ordinary website</html>');equal(h.prefs.writes.length,0);
  equal(webpage.headers['Content-Type'],'text/html; charset=utf-8','ordinary webpage content type is preserved');

  h=harness(row('headers.example','One'));h.redirect('https://another.example/new');await h.handle();
  const redirected=h.calls.find(c=>c.url==='https://another.example/new');
  ok(redirected&&!redirected.headers.Authorization&&!redirected.headers.Cookie&&!redirected.headers['X-API-Key'],'cross-origin redirects strip credentials');
  h=harness(row('errors.example','One'));h.failSource(true);equal((await h.handle()).status,'HTTP/1.1 502 Subscription Response');
  h=harness(row('nonce.example','One'));equal((await h.handle(live.PREFIX+live.stringify({nonce:'0'.repeat(32),params:'emoji=2',tag:'My Subscription',ua:''}))).status,'HTTP/1.1 502 Subscription Response');equal(h.calls.length,0);
  h=harness(row('bypass.example','One'));equal(await h.handle('',{headers:{'X-QX-Geo-Internal':'1'}}),{});equal(h.calls.length,0);
  h=harness(row('seed.example','One'));h.setSettings({seed:'0'.repeat(64)});equal((await h.handle()).status,'HTTP/1.1 502 Subscription Response');equal(h.calls.length,0);

  const raw=row('packet.example','JP Packet'), now=Math.floor(Date.now()/1000);
  let packet={stage:'prepare',source:live.source(url),at:now,nonce:'a'.repeat(32),content:raw};
  let signed=live.seal(packet,seed);ok(native(signed).result.retry);
  const spoof=JSON.parse(signed);spoof.signature='A'.repeat(86);ok(native(JSON.stringify(spoof)).result.error,'forged payload cannot cause fragment disclosure');
  for(const value of [{...packet,source:'0'.repeat(64)},{...packet,at:now-400}])ok(native(live.seal(value,seed)).result.error,'wrong source/stale packets rejected');
  packet={...packet,stage:'result',params:helper.sha256('emoji=2'),tag:helper.sha256('My Subscription'),result:{content:Buffer.from(raw).toString('base64')}};
  equal(decode(native(live.seal(packet,seed)).result),raw,'signed final result is returned without processing a second time');
  ok(native(live.seal(packet,seed),'emoji=1').result.error,'changed URL parameters invalidate a final result');

  const many=Array.from({length:13},(_,i)=>row('node'+i+'.example','JP PublicNET '+String(i+1).padStart(2,'0'))).join('\n');
  h=harness(many);await h.update('emoji=2&rename=@$index%20&sort=🇺🇸>🇯🇵&sortx=1');
  const manyResult=await h.update('emoji=2&rename=@$index%20&sort=🇺🇸>🇯🇵&sortx=1');
  equal(tags(manyResult).length,13);ok(tags(manyResult).every(tag=>tag.includes('🇺🇸')));ok(h.max()<=4,'bounded concurrency');
  const queried=h.calls.filter(c=>c.opts.policy).map(c=>c.opts.policy);equal(new Set(queried).size,13,'indexed tags route to each previous node exactly once');

  // IP-API needs a successful status and its own countryCode field; errors or
  // a previous provider's JSON must not silently become measured countries.
  const providerCases=[
    ['failed status',{statusCode:200,body:JSON.stringify({status:'fail',countryCode:'AT',message:'PRIVATE_PROVIDER_ERROR'})}],
    ['missing status',{statusCode:200,body:JSON.stringify({countryCode:'AT'})}],
    ['old provider field',{statusCode:200,body:JSON.stringify({status:'success',country_code:'AT'})}],
    ['invalid country',{statusCode:200,body:JSON.stringify({status:'success',countryCode:'ZZ'})}],
    ['malformed JSON',{statusCode:200,body:'PRIVATE_PROVIDER_ERROR'}],
    ['oversized body',{statusCode:200,body:'X'.repeat(65537)}],
    ['null body object',{statusCode:200,body:'null'}],
    ['redirect',{statusCode:302,headers:{Location:'https://another-provider.invalid/geoip'},body:''}],
    ['HTTP failure',{statusCode:503,body:'PRIVATE_PROVIDER_ERROR'}]
  ];
  for(const [name,reply] of providerCases) {
    h=harness(row('provider.example','JP PublicNET 01'));
    await h.update('emoji=2&geoip-name=1');h.setGeoReply(reply);
    equal(tags(await h.update('emoji=2&geoip-name=1')),['🇯🇵 JP PublicNET 01'],'IP-API failure keeps source name and flag: '+name);
    equal(h.calls.filter(call=>call.opts&&call.opts.policy).length,1,'no silent alternate-provider retry: '+name);
    ok(!JSON.stringify([h.prefs.writes,h.logs,h.notices]).includes('PRIVATE_PROVIDER_ERROR'),'provider failures are not logged or persisted: '+name);
  }
  h=harness(many);await h.update();
  h.setGeoReply({statusCode:429,headers:{'X-Rl':'0','x-TTL':'60'},body:'PRIVATE_PROVIDER_ERROR'});
  equal(tags(await h.update()).length,13,'rate limiting never removes imported nodes');
  const quotaCalls=h.calls.filter(call=>call.opts&&call.opts.policy).length;
  ok(quotaCalls>0&&quotaCalls<=4,'quota exhaustion stops queued queries after the bounded in-flight requests');
  const pauseUntil=JSON.parse(h.prefs.values.get(rateKey));
  ok(pauseUntil>Date.now()+50000&&pauseUntil<=Date.now()+60000,'IP-API reset duration is remembered locally');
  ok(tags(await h.update()).every(tag=>tag.startsWith('🇯🇵 ')),'paused queries use source inference instead of measured flags');
  equal(h.calls.filter(call=>call.opts&&call.opts.policy).length,quotaCalls,'subsequent updates respect the shared cooldown');
  h.setGeoReply(null);h.prefs.values.set(rateKey,JSON.stringify(Date.now()-1));
  ok(tags(await h.update()).every(tag=>tag.startsWith('🇺🇸 ')),'queries resume after the quota window expires');

  h=harness(de4);await h.update('emoji=2&geoip-name=1');
  h.setGeoReply({statusCode:200,headers:{'x-rL':'0','X-TtL':'30'},body:JSON.stringify({status:'success',countryCode:'AT'})});
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇦🇹 AT PublicNET 04'],'last successful quota response still applies its result');
  const lastQuotaCalls=h.calls.filter(call=>call.opts&&call.opts.policy).length;
  equal(tags(await h.update('emoji=2&geoip-name=1')),['🇩🇪 DE PublicNET 04'],'quota pause does not reuse the last measured country as fresh evidence');
  equal(h.calls.filter(call=>call.opts&&call.opts.policy).length,lastQuotaCalls,'case-insensitive zero-remaining headers stop later queries');

  h=harness(row('quota-default.example','JP PublicNET 01'));await h.update();
  h.setGeoReply({statusCode:429,headers:{'X-Ttl':'invalid'},body:''});await h.update();
  const defaultPause=JSON.parse(h.prefs.values.get(rateKey));
  ok(defaultPause>Date.now()+50000&&defaultPause<=Date.now()+60000,'429 without a valid reset header uses a bounded 60-second pause');
  h=harness(row('timeout.example','US Timeout 01'));await h.update();h.setSettings({nodeTimeout:1500});h.hangGeo(true);
  equal(tags(await h.update()),['🇺🇸 US Timeout 01'],'a never-settling lookup completes with the original name fallback');

  // Unwrapped resource behavior, including rrname and filtering, stays identical.
  const examples=[['emoji=2'],['emoji=1'],['emoji=-1'],['emoji=2&rrname=JP@FR'],['emoji=2&rename=JP@🧠%20Node'],
    ['emoji=2&out=PrivateNET&sort=🇺🇸>🇯🇵&sort-group=PublicNET>PrivateNET&sortx=1'],['emoji=2&rename=@$index%20']];
  for(const [params] of examples) {
    const fixtureRaw=[row('a.example','JP PublicNET 10'),row('b.example','US PrivateNET 02'),row('c.example','AI JUST FOR AGENT')].join('\n');
    equal(native(fixtureRaw,params).result,native(fixtureRaw,params,'',original).result,'ordinary parser regression: '+params);
  }
  const installParams='replace=QXGEO_SEED@'+seed+'+QXGEO_HOST_PATTERN@'+encodeURIComponent('subscription\\.example')+
    '+'+encodeURIComponent('qxgeo-subscription\\.invalid')+'@subscription.example';
  const snippet=native(read('Scripts/geoip-live.snippet'),installParams,'',parser,'Install',{type:'rewrite'}).result;
  ok(!snippet.error,'generated rewrite resource parses successfully');
  ok(snippet.content.includes('hostname = subscription.example')||snippet.content.includes('hostname=subscription.example'));
  ok(!/QXGEO_SEED|QXGEO_HOST_PATTERN|qxgeo-subscription/.test(snippet.content),'all local installation placeholders substituted');
  equal((snippet.content.match(/#seed=/g)||[]).length,1,'the formal resource includes one rewrite with its script URL fragment');
  ok(!snippet.content.includes('qx_geoip_live_demo=1'),'the formal resource does not install the demo rule');
  const template=read('Scripts/geoip-live.snippet'),testTemplate=read('Scripts/geoip-live-test.snippet');
  const configParse=(content,params,type='rewrite')=>native(content,params,'',parser,'Install',{type}).result;
  const compactParams='geoip-key='+compactSeed+'&geoip-host=subscription.example';
  const compact=configParse(template,compactParams);
  ok(!compact.error,'compact helper resource parses successfully');
  equal(compact.content,snippet.content.split(seed).join(compactSeed),'compact link expands to the identical scope and rules as legacy replace');
  equal(configParse(template,'geoip-key='+seed+'&geoip-host=subscription.example').content,compact.content,'new parameters also accept existing 64-character keys');
  ok(compactParams.length<installParams.length,'the actual configuration fragment is shorter');
  equal((compactParams.match(/subscription\.example/g)||[]).length,1,'subscription hostname appears only once in the new link');
  const multiple=configParse(template,'geoip-key='+compactSeed+'&geoip-host=Subscription.Example+second.example+subscription.example');
  ok(!multiple.error,'multiple explicit subscription hosts are supported');
  ok(/hostname\s*=\s*subscription\.example,\s*second\.example/.test(multiple.content),'hostname scope is normalized without broadening');
  const rule=multiple.content.split('\n').find(line=>line.startsWith('^https?://'));
  const matchURL=new RegExp(rule.split(' ')[0]);
  for(const candidate of ['https://subscription.example/api/sub?token=PRIVATE','http://second.example:8080/sub']) ok(matchURL.test(candidate));
  for(const candidate of ['https://subscriptionXexample/sub','https://subscription.example.evil/sub','https://other.example/sub']) ok(!matchURL.test(candidate),'hostname pattern does not broaden to other sites');
  const demoConfig=configParse(testTemplate,'geoip-key='+compactSeed);
  ok(!demoConfig.error&&demoConfig.content.includes('#seed='+compactSeed),'test resource needs only the same compact key');
  ok(demoConfig.content.includes('qx_geoip_live_demo=1'),'the demo rule is available through its own resource');
  ok(!demoConfig.content.includes('hostname'),'compact test config does not expand MitM');
  for(const params of ['geoip-key='+compactSeed,'geoip-host=subscription.example',
    'geoip-key=invalid&geoip-host=subscription.example','geoip-key='+'A'.repeat(43)+'&geoip-host=subscription.example',
    'geoip-key=%ZZ&geoip-host=subscription.example',
    ...['','*','*.example','subscription.example|.*','https://subscription.example','subscription.example/path',
      'subscription.example:443','a..example','-a.example','a-.example','subscription.example+',
      'subscription.example%0Ahostname%3D*','subscription.example%2Cevil.example','a'.repeat(64)+'.example']
      .map(host=>'geoip-key='+compactSeed+'&geoip-host='+host)]) {
    const rejected=configParse(template,params);
    ok(rejected.error,'invalid compact settings return an error instead of partially configured rules');
    ok(!rejected.content,'invalid settings never overwrite installed rules with placeholders');
    ok(!JSON.stringify(rejected).includes(compactSeed),'configuration errors do not reveal the key');
  }
  ok(configParse('^https://example.com url reject','geoip-key='+compactSeed).error,'compact parameters only apply to a helper template');
  ok(configParse(testTemplate,compactParams).error,'test-only resource does not silently ignore a subscription hostname');
  const ordinary=row('unrelated.example','US PublicNET 01');
  equal(native(ordinary,'emoji=2&'+compactParams).result,native(ordinary,'emoji=2&'+compactParams,'',original).result,'new rewrite settings do not change ordinary node parameters');
  const compactScriptURL=compact.content.match(/https:\/\/[^\s]+#seed=[A-Za-z0-9_-]+/)[0];
  const legacyScriptURL=snippet.content.match(/https:\/\/[^\s]+#seed=[A-Za-z0-9_-]+/)[0];
  const muted=configParse(template,compactParams+'&notify=0');
  equal(muted.content,compact.content.replace('#seed='+compactSeed,'#seed='+compactSeed+'.quiet'),
    'the mute option is carried inside the single script argument');
  const oldMute=compactParams+'&replace=%23seed=@%23notify=0%26seed=';
  equal(configParse(testTemplate,'geoip-key='+compactSeed+'&notify=0').content,
    demoConfig.content.replace('#seed='+compactSeed,'#seed='+compactSeed+'.quiet'),'test rewrite supports the same mute option');
  const mutedScriptURL=muted.content.match(/https:\/\/\S+#seed=\S+/)[0];
  const fast=configParse(template,compactParams+'&notify=0&fast=1');
  equal(fast.content,muted.content.replace('#seed='+compactSeed+'.quiet','#seed='+compactSeed+'.quiet.fast'),
    'fast mode and mute share one script argument');
  const fastScriptURL=fast.content.match(/https:\/\/\S+#seed=\S+/)[0];
  const previousTemplate=template.replace(/^# geoip-script-options=seed\r?\n/m,'');
  const previousConfig=configParse(previousTemplate,compactParams+'&notify=0&fast=1');
  const previousScriptURL=previousConfig.content.match(/https:\/\/\S+#notify=0&seed=\S+/)[0];
  ok(previousScriptURL.endsWith('&budget=12000&nodeTimeout=3000'),'cached templates retain their original option format');
  const legacyMuteURL=configParse(template,oldMute+'&fast=1').content.match(/https:\/\/\S+#notify=0&seed=\S+/)[0];
  for(const [scriptURL,notified,timeout] of [
    [compactScriptURL,false,6500],
    [legacyScriptURL,false,6500],
    [mutedScriptURL,false,6500],
    [fastScriptURL,false,3000],
    [previousScriptURL,false,3000],
    [legacyMuteURL,false,3000],
    [compactScriptURL+'&notify=1',true,6500],
    [mutedScriptURL+'&notify=1',false,6500]
  ]) {
    h=harness(row('compact-runtime.example','AI JUST FOR AGENT'));
    h.setScriptURL(scriptURL);
    if (scriptURL===fastScriptURL) {
      const [sourcePath,fragment]=scriptURL.split('#');
      h.setScriptURL(sourcePath);
      h.setSettings({seed:fragment.slice('seed='.length)});
    }
    equal(tags(await h.update('emoji=2')),['🏴‍☠️ AI JUST FOR AGENT'],'installed helper retains first-update name fallback');
    equal(tags(await h.update('emoji=2')),['🇺🇸 AI JUST FOR AGENT'],'actual script URL key works for detection and signatures');
    equal(tags(await h.update('emoji=2')),['🇺🇸 AI JUST FOR AGENT'],'legacy and compact installs preserve the measured flag');
    equal(h.notices.some(notice=>notice[0]==='节点地区检测'),notified,'only an explicit request enables the location notification');
    const lookups=h.calls.filter(request=>request.opts.policy);
    ok(lookups.length&&lookups.every(request=>request.timeout===timeout),
      'fast mode shortens the lookup timeout without changing regular updates');
    for(const request of h.calls) ok(!JSON.stringify(request).includes(compactSeed)&&!JSON.stringify(request).includes(seed),'neither key representation is sent on any network request');
  }
  const german=row('needs-only-de.example','DE PublicNET 04');
  const unlabelled=row('needs-only-ai.example','AI JUST FOR AGENT');
  h=harness([german,unlabelled].join('\n'),{countries:{[live.identity(german)]:'AT',[live.identity(unlabelled)]:'US'}});
  h.setScriptURL(fastScriptURL);
  const hybridParams='emoji=2&geoip-name=1';
  const lookedUp=()=>h.calls.filter(request=>request.opts.policy).map(request=>request.opts.policy);
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🏴‍☠️ AI JUST FOR AGENT'],'first import labels known names and registers the unknown node');
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'fast mode trusts DE and measures the unlabelled node');
  equal(lookedUp(),['🏴‍☠️ AI JUST FOR AGENT'],'fast mode does not send a query for the known country');
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'same-route updates keep the measured flag');
  equal(lookedUp(),['🏴‍☠️ AI JUST FOR AGENT','🇺🇸 AI JUST FOR AGENT'],'the unlabelled node is re-measured every fast update; DE is never queried');
  h.setGeoReply({statusCode:200,body:JSON.stringify({status:'success',countryCode:'JP'})});
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇯🇵 AI JUST FOR AGENT'],'an exit change on the unlabelled node shows on the very next update');
  h.setGeoReply(null);
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'and changes back just as quickly');
  ok(h.calls.filter(c=>!c.opts.policy).length===h.calls.filter(c=>!c.opts.policy&&c.headers['User-Agent']==='Quantumult X/973').length,'fast updates download the source once each');
  equal(h.calls.filter(c=>!c.opts.policy).length,5,'five updates, five source downloads');
  h.hangGeo(true);
  const hangStart=Date.now();
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'an unanswered probe keeps the last verified flag');
  ok(Date.now()-hangStart<2000,'an unanswered probe delays the update by at most the short grace period');
  h.hangGeo(false);
  const cachedKey=[...h.prefs.values.keys()].find(key=>key.includes('.snapshot.'));
  const cached=JSON.parse(h.prefs.values.get(cachedKey));
  const cachedAI=cached.nodes.find(node=>node.id===live.identity(unlabelled));
  ok(cachedAI.country==='US'&&Number.isInteger(cachedAI.checkedAt),'only actual measurement gets a cached country and time');
  ok(!cached.nodes.find(node=>node.id===live.identity(german)).country,'a label-only country never becomes a cached measurement');
  cachedAI.checkedAt-=86401;
  h.prefs.values.set(cachedKey,JSON.stringify(cached));
  h.failGeo(true);
  equal(tags(await h.update(hybridParams)),['🇩🇪 DE PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'failed refresh retains the last verified flag');
  equal(lookedUp().at(-1),'🇺🇸 AI JUST FOR AGENT','expired measurement is refreshed through its current registered tag');
  h.failGeo(false);
  h.setScriptURL(compactScriptURL);
  equal(tags(await h.update(hybridParams)),['🇦🇹 AT PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'full mode still independently measures a known name');
  h.setScriptURL(fastScriptURL);
  const afterFull=lookedUp().length;
  equal(tags(await h.update(hybridParams)),['🇦🇹 AT PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'a verified mismatch survives switching to fast mode');
  equal(lookedUp().length,afterFull+2,'both measured nodes are refreshed during the download');
  h.setBody([german,row('changed-needs-only-ai.example','AI JUST FOR AGENT')].join('\n'));
  equal(tags(await h.update(hybridParams)),['🇦🇹 AT PublicNET 04','🏴‍☠️ AI JUST FOR AGENT'],'new routes never inherit another identity’s measurement');
  equal(lookedUp().length,afterFull+4,'only previously registered tags are probed; the new route waits for registration');
  equal(tags(await h.update(hybridParams)),['🇦🇹 AT PublicNET 04','🇺🇸 AI JUST FOR AGENT'],'the new route is measured on the next update');

  // If the retry bypasses the helper rewrite, the parser keeps existing nodes
  // instead of re-parsing by name, which would swap a measured flag for unknown.
  const bypassed=native(unlabelled,hybridParams,live.PREFIX+'stale').result;
  ok(bypassed.error&&!bypassed.content,'an unwrapped retry is an error that keeps existing nodes');
  ok(!native(unlabelled,hybridParams,'Stash').result.error,'ordinary UA retries are unaffected');

  // notify=1 adds one diagnostic notification per update.
  const diagnostic=configParse(template,compactParams+'&fast=1&notify=1');
  equal(diagnostic.content,compact.content.replace('#seed='+compactSeed,'#seed='+compactSeed+'.fast.notify'),'notify=1 is carried in the script argument');
  h=harness(unlabelled);h.setScriptURL(diagnostic.content.match(/https:\/\/\S+#seed=\S+/)[0]);
  await h.update(hybridParams);
  let notice=h.notices.at(-1);
  equal(notice[1],'实测 0 · 沿用记录 0 · 未知 1','first import counts the unknown node');
  ok(/第1步 \d+\.\d 秒/.test(notice[2])&&notice[2].includes('复用第1步的下载'),'timings and download reuse are shown');
  ok(notice[2].includes('🏴‍☠️ AI JUST FOR AGENT：记录里没有这个连接配置'),'the unknown reason names the node');
  await h.update(hybridParams);
  notice=h.notices.at(-1);
  equal(notice[1],'实测 1 · 沿用记录 0 · 未知 0');
  ok(notice[2].includes('同时查询'),'the probe during the download is reported');
  for(const secret of ['PRIVATE_NODE_PASSWORD','PRIVATE_SUB_TOKEN',compactSeed]) ok(!JSON.stringify(h.notices).includes(secret),'diagnostics never include credentials');

  // A probe slower than the download plus grace must not leave a never-measured
  // node unknown forever, and once measured, a slow probe keeps its flag.
  h=harness(unlabelled);h.setScriptURL(fastScriptURL);
  equal(tags(await h.update(hybridParams)),['🏴‍☠️ AI JUST FOR AGENT']);
  h.setGeoDelay(1500);
  equal(tags(await h.update(hybridParams)),['🇺🇸 AI JUST FOR AGENT'],'a slow first probe is completed in the retry round');
  for(let i=0;i<3;i++) equal(tags(await h.update(hybridParams)),['🇺🇸 AI JUST FOR AGENT'],'a measured node never falls back to unknown on slow probes');
  h.setGeoDelay(2);

  // Exercise the actual local installer in isolation, never the user's private setup.
  const os=require('node:os'), sandbox=fs.mkdtempSync(path.join(os.tmpdir(),'qx-compact-install-'));
  try {
    const sandboxScripts=path.join(sandbox,'repo','Scripts'),out=path.join(sandbox,'private');
    fs.mkdirSync(path.join(sandboxScripts,'geoip-live-src','vendor'),{recursive:true});
    fs.mkdirSync(out);
    fs.writeFileSync(path.join(out,'private-setup.json'),JSON.stringify({seed,hosts:['subscription.example']}));
    for(const file of ['prepare-geoip-live.cjs','geoip-live-src/vendor/nacl-fast.min.js']) fs.copyFileSync(path.join(repo,'Scripts',file),path.join(sandboxScripts,file));
    const installer=path.join(sandboxScripts,'prepare-geoip-live.cjs');
    execFileSync(process.execPath,[installer,out,'Subscription.Example','subscription.example','second.example']);
    const local=JSON.parse(fs.readFileSync(path.join(out,'private-setup.json'),'utf8'));
    equal(local,{seed,hosts:['subscription.example','second.example']},'installer reuses the existing signing seed and deduplicates domains');
    const links=JSON.parse(fs.readFileSync(path.join(out,'手机添加链接.json'),'utf8'));
    const addURL=new URL(links['04-添加真实订阅辅助规则-测试通过后再用']);
    const remote=JSON.parse(addURL.searchParams.get('remote-resource')).rewrite_remote[0];
    ok(remote.startsWith('https://raw.githubusercontent.com/hsdmore/QuantumultX/master/Scripts/geoip-live.snippet#'),
      'installer uses the shorter branch URL');
    ok(remote.includes('#geoip-key='+compactSeed+'&geoip-host=subscription.example+second.example'),'installer emits the compact real-resource link');
    ok(!remote.includes('replace=')&&!remote.includes(seed),'legacy replacement commands and long key are absent from the new link');
    const installed=configParse(template,remote.slice(remote.indexOf('#')+1).split(', opt-parser=')[0]);
    equal(installed.content,multiple.content,'generated add-resource link expands to exactly the tested multiple-host rules');
    const before=fs.readFileSync(path.join(out,'private-setup.json'),'utf8');
    execFileSync(process.execPath,[installer,out]);
    equal(fs.readFileSync(path.join(out,'private-setup.json'),'utf8'),before,'regenerating compact links never rotates an existing key');
    const published=JSON.parse(fs.readFileSync(path.join(sandboxScripts,'geoip-live-src','public-key.json'),'utf8'));
    equal(published,{publicKey:testKey},'only the matching public key is written into repository files');
  } finally {
    const resolved=path.resolve(sandbox);
    if(path.dirname(resolved)!==path.resolve(os.tmpdir())||!path.basename(resolved).startsWith('qx-compact-install-')) throw Error('Unsafe test cleanup path');
    fs.rmSync(resolved,{recursive:true,force:true});
  }
  console.log('PASS: '+checks+' live integration assertions; real-node registration/second-update flags, privacy, retries, rename, sorting and baseline parser behavior.');
})().catch(error=>{console.error(error.stack);process.exitCode=1;});
