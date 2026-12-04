'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../Scripts/subscription-rewrite-probe.js'),'utf8');
const target='http://example.com/?qx_probe=20261204';
let checks=0;
function eq(a,b) { assert.deepEqual(a,b); checks++; }
function ok(a) { assert.ok(a); checks++; }
function harness({url=target,task=true,timer=true,notifyThrows=false,answers={}}={}) {
  let time=0,id=0; const events=[],done=[],notices=[],calls=[];
  const baseTime=Date.UTC(2026,11,4);
  const schedule=(fn,delay)=>events.push({fn,at:time+delay,id:id++});
  class Clock extends Date { static now(){return baseTime+time} }
  const sandbox={$request:{url,headers:{Authorization:'PRIVATE_HEADER_MUST_NOT_LEAK'}},
    $response:{body:'PRIVATE_SUBSCRIPTION_MUST_NOT_LEAK'}, Date:Clock,
    $done:r=>done.push(JSON.parse(JSON.stringify(r))),$notify:(...args)=>{
      notices.push(args); if(notifyThrows)throw new Error('notification disabled');
    }};
  if(timer)sandbox.setTimeout=schedule;
  if(task)sandbox.$task={fetch:request=>{
    calls.push(request); const key=request.url.split('&case=')[1],answer=answers[key] || {kind:'ok',delay:50};
    if(answer.kind==='throw')throw new Error('PRIVATE_ERROR_MUST_NOT_LEAK');
    if(answer.kind==='invalid')return {};
    return {then(resolve,reject) {
      if(answer.kind==='never')return;
      schedule(()=>{
        if(answer.kind==='reject')reject({error:'PRIVATE_ERROR_MUST_NOT_LEAK'});
        else resolve({statusCode:answer.status||200,body:answer.body===undefined?'<h1>Example Domain</h1>':answer.body,
          headers:{secret:'PRIVATE_RESPONSE_HEADER_MUST_NOT_LEAK'}});
      },answer.delay===undefined?50:answer.delay);
    }};
  }};
  vm.runInNewContext(source,sandbox,{timeout:1000});
  function advance(until) {
    while(true){events.sort((a,b)=>a.at-b.at||a.id-b.id); if(!events.length||events[0].at>until)break;
      const e=events.shift();time=e.at;e.fn();}
    time=until;
  }
  const report=()=>JSON.parse(notices[0][2]);
  return {done,notices,calls,advance,report};
}
for(const url of ['https://example.com/?qx_probe=20261204','http://example.com/','http://private.invalid/sub?key=SECRET',target+'0',target+'&other=1']) {
  const h=harness({url}); eq(h.done,[{}]); eq(h.calls.length,0); eq(h.notices.length,0);
}
let h=harness({answers:{KNOWN:{kind:'never'}}});
eq(h.done.length,0); eq(h.calls.length,4);
ok(h.calls.every(c=>c.url!==target && new URL(c.url).hostname==='example.com'));
eq(h.calls.map(c=>typeof c.opts.policy),['string','string','string','string']);
ok(h.calls[3].opts.policy.startsWith('shadowsocks=192.0.2.1:1,'));
ok(h.calls[3].opts.policy.includes('tag=QX_NEVER_IMPORTED_'));
h.advance(5999);eq(h.done.length,0);
h.advance(6000);eq(h.done.length,1);eq(h.report().conclusion,'INLINE_NOT_USED');
eq(h.report().requests.KNOWN.outcome,'WAIT_LIMIT');
ok(h.done[0].body.includes('tag=QX_SCRIPT_ASYNC_OK'));
eq(h.done[0].body.split('\n').length,6);
h.advance(30000);eq(h.done.length,1);eq(h.notices.length,1);
h=harness({answers:{KNOWN:{kind:'reject'},INLINE:{kind:'reject'}}});
h.advance(599);eq(h.done.length,0);h.advance(600);eq(h.done.length,1);
eq(h.report().conclusion,'INLINE_NEEDS_CONFIRMATION');
ok(!JSON.stringify(h.report()).includes('SUPPORTED'));
h=harness({answers:{KNOWN:{kind:'reject'},MISSING:{kind:'reject'},INLINE:{kind:'reject'}}});
h.advance(600);eq(h.report().conclusion,'INCONCLUSIVE');
h=harness({answers:{DIRECT:{kind:'ok',status:403},KNOWN:{kind:'never'}}});
h.advance(6000);eq(h.report().conclusion,'INCONCLUSIVE');eq(h.report().requests.DIRECT.outcome,'HTTP_403');
h=harness({answers:{DIRECT:{kind:'ok',body:'Captive portal'},KNOWN:{kind:'throw'},MISSING:{kind:'invalid'},INLINE:{kind:'ok',status:429}}});
h.advance(600);eq(h.report().requests.DIRECT.outcome,'HTTP_200');
eq(h.report().requests.KNOWN.outcome,'CALL_ERROR');eq(h.report().requests.MISSING.outcome,'NO_PROMISE');eq(h.report().requests.INLINE.outcome,'HTTP_429');
h=harness({answers:{KNOWN:{kind:'ok',delay:20000}}});
h.advance(6000);eq(h.done.length,1);h.advance(30000);eq(h.done.length,1);eq(h.report().requests.KNOWN.outcome,'WAIT_LIMIT');
h=harness({task:false});h.advance(600);eq(h.calls.length,0);ok(h.done[0].body.includes('QX_SCRIPT_NO_FETCH'));
h=harness({timer:false});eq(h.calls.length,0);ok(h.done[0].body.includes('QX_SCRIPT_NO_TIMER'));
h=harness({notifyThrows:true});h.advance(600);eq(h.done.length,1);
const captured=JSON.stringify({done:h.done,notices:h.notices});
ok(!captured.includes('PRIVATE_'));ok(!captured.includes('Example Domain'));
ok(h.done[0].body.split('\n').every(line=>line.startsWith('shadowsocks=192.0.2.1:1,')));
console.log('PASS: '+checks+' checks; simulated callbacks only, phone v2 execution pending.');
