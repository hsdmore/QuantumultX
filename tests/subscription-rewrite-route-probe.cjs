'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../Scripts/subscription-rewrite-route-probe.js'),'utf8');
const target='http://example.com/?qx_probe=20261204';let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};const ok=a=>{assert.ok(a);checks++};
function harness({url=target,policy,answers={},notifyThrows=false,task=true,timer=true}={}) {
 let time=0,sequence=0;const events=[],done=[],notices=[],calls=[];
 class Clock extends Date {static now(){return 1796346000000+time}}
 const schedule=(fn,delay)=>events.push({fn,at:time+delay,id:sequence++});
 const sandbox={$request:{url},$response:{body:'PRIVATE_SUBSCRIPTION'},Date:Clock,
  $environment:{variables:{policy}},$done:r=>done.push(JSON.parse(JSON.stringify(r))),
  $notify:(...args)=>{notices.push(args);if(notifyThrows)throw Error('disabled')}};
 if(timer)sandbox.setTimeout=schedule;
 if(task)sandbox.$task={fetch:r=>{
  calls.push(r);const key=r.url.startsWith('https://api.ip.sb/')?'REAL_GEO':r.url.split('&case=')[1];
  const answer=answers[key]||{kind:'ok'};
  if(answer.kind==='throw')throw Error('PRIVATE_ERROR');
  if(answer.kind==='invalid')return {};
  return {then(resolve,reject){
   if(answer.kind==='never')return;
   schedule(()=>{
    if(answer.kind==='reject') {
     const message=(answer.message||'Could not connect to <policy> using <url>').replace('<policy>',r.opts.policy).replace('<url>',r.url);
     reject({error:message});
    }else resolve({statusCode:answer.status||200,body:answer.body===undefined?
     (key==='REAL_GEO'?' {"country_code":"US","ip":"198.51.100.22","organization":"PRIVATE_ORG"}':'<h1>Example Domain</h1>'):answer.body});
   },answer.delay===undefined?50:answer.delay);
  }};
 }};
 vm.runInNewContext(source,sandbox,{timeout:1000});
 function advance(until){while(true){events.sort((a,b)=>a.at-b.at||a.id-b.id);if(!events.length||events[0].at>until)break;const e=events.shift();time=e.at;e.fn()}time=until}
 return {done,notices,calls,advance,report:()=>JSON.parse(notices[0][2])};
}
for(const url of ['https://example.com/?qx_probe=20261204',target+'&extra=1','https://private.invalid/sub?key=SECRET']){
 const h=harness({url});eq(h.done,[{}]);eq(h.calls.length,0);eq(h.notices.length,0);
}
let h=harness({policy:'PRIVATE_POLICY_NAME',answers:{KNOWN:{kind:'reject'},MISSING:{kind:'reject',message:'Policy <policy> does not exist'},INLINE:{kind:'reject',message:'Policy <policy> does not exist'}}});
eq(h.calls.length,6);eq(h.done.length,0);
ok(h.calls.every(c=>c.url!==target && ['example.com','api.ip.sb'].includes(new URL(c.url).hostname)));
eq(h.calls.filter(c=>c.opts.policy==='PRIVATE_POLICY_NAME').length,2);
h.advance(599);eq(h.done.length,0);h.advance(600);eq(h.done.length,1);
eq(h.report().conclusion,'EXISTING_POLICY_GEOIP_VERIFIED');
eq(h.report().inlineResult,'INLINE_STRING_REJECTED_AS_UNKNOWN_POLICY');
eq(h.report().requests.KNOWN.outcome,'CN');eq(h.report().requests.MISSING.outcome,'NF');
eq(h.report().requests.MISSING.fingerprint,h.report().requests.INLINE.fingerprint);
ok(h.done[0].body.includes('QX_V3_D_OK_R_OK_G_US'));
eq(h.done[0].body.split('\n').length,6);
const serialized=JSON.stringify({done:h.done,notices:h.notices});
for(const secret of ['PRIVATE_POLICY_NAME','PRIVATE_SUBSCRIPTION','198.51.100.22','PRIVATE_ORG','does not exist','Could not connect'])ok(!serialized.includes(secret));
h.advance(30000);eq(h.done.length,1);eq(h.notices.length,1);
for(const message of ['Unknown policy: <policy>','Cannot find the server <policy>','Node <policy> not found','找不到节点 <policy>','策略 <policy> 不存在']){
 h=harness({answers:{MISSING:{kind:'reject',message}}});h.advance(600);eq(h.report().requests.MISSING.outcome,'NF');
}
h=harness({answers:{MISSING:{kind:'reject',message:'The request timed out (-1001)'},INLINE:{kind:'reject',message:'The request timed out (-1001)'}}});
h.advance(600);eq(h.report().requests.INLINE.outcome,'TO');eq(h.report().inlineResult,'INCONCLUSIVE');
for(const [message,expected] of [['Invalid server configuration <policy>','PI'],['Unknown server protocol <policy>','UP']]) {
 h=harness({answers:{MISSING:{kind:'reject',message},INLINE:{kind:'reject',message}}});h.advance(600);
 eq(h.report().requests.INLINE.outcome,expected);eq(h.report().inlineResult,'INCONCLUSIVE');
}
h=harness({answers:{REAL_HTTP:{kind:'reject',message:'Unknown policy <policy>'}}});h.advance(600);eq(h.report().conclusion,'INCONCLUSIVE');
for(const [body,expected] of [['not json','BJ'],['{"ip":"PRIVATE_IP"}','NC'],['{"country_code":"TOO_LONG"}','NC'],['{"country_code":"jp"}','OK']]){
 h=harness({answers:{REAL_GEO:{kind:'ok',body}}});h.advance(600);eq(h.report().requests.REAL_GEO.outcome,expected);
}
h=harness({answers:{REAL_GEO:{kind:'ok',status:403}}});h.advance(600);eq(h.report().requests.REAL_GEO.outcome,'H403');eq(h.report().conclusion,'INCONCLUSIVE');
h=harness({answers:{INLINE:{kind:'ok',delay:20000}}});h.advance(6000);eq(h.done.length,1);eq(h.report().requests.INLINE.outcome,'WL');h.advance(30000);eq(h.done.length,1);
h=harness({answers:{KNOWN:{kind:'throw'},MISSING:{kind:'invalid'}}});h.advance(600);eq(h.report().requests.KNOWN.outcome,'CE');eq(h.report().requests.MISSING.outcome,'NP');
h=harness({notifyThrows:true});h.advance(600);eq(h.done.length,1);
for(const options of [{task:false},{timer:false}]){h=harness(options);h.advance(6000);eq(h.calls.length,0);eq(h.done.length,1);eq(h.report().conclusion,'INCONCLUSIVE')}
h=harness();h.advance(600);eq(h.calls[4].opts.policy,'US');eq(h.report().conclusion,'EXISTING_POLICY_GEOIP_VERIFIED');eq(h.report().inlineResult,'INCONCLUSIVE');
console.log('PASS: '+checks+' route-probe checks; native iPhone outcomes still pending.');
