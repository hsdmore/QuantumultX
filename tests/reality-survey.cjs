'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../Scripts/geoip-live-src/reality-survey.js'),'utf8');
const Factory=vm.runInNewContext(source+'\nQXRealityTemplateSurvey');
const format=vm.runInNewContext(source+'\nQXRealitySurveyMessage');
const id='3ef5c0ce-7c0e-48d4-b999-a1eb8649d395',key='k4Uxez0sjl8bKaZH2Vgi8-WDFshML51QkxKFLWFIONk'; // Published example key, synthetic UUID.
function node(host='192.0.2.1',extras='') {return 'vless='+host+':443, method=none, password='+id+', obfs=over-tls, obfs-host=example.test, reality-base64-pubkey='+key+', reality-hex-shortid=0123456789abcdef, tag=PRIVATE_NODE'+extras;}
let checks=0;
function equal(a,b){assert.equal(a,b);checks++;}
function safe(report){const text=JSON.stringify(report);for(const secret of [id,key,'example.test','192.0.2.','PRIVATE_NODE','198.51.100.']){assert.ok(!text.includes(secret));checks++;}}
const survey=Factory();survey.add(node());survey.add(node('198.51.100.1'));survey.add(node('entry.test'));survey.add(node('[2001:db8::1]'));
let report=survey.result();equal(report.comparable,4);equal(report.templateGroups,1);equal(report.largestGroup,4);equal(report.ipv4Endpoints,2);equal(report.domainEndpoints,1);equal(report.ipv6Endpoints,1);safe(report);
for(const field of ['port','password','publicKey','shortId','sni','vision','other'])equal(report.distinct[field],1);
for(const [before,after] of [[id,'cf9ea74f-967f-4057-af65-a8b274dfc7c8'],[key,'A'.repeat(43)],['0123456789abcdef','abcdef0123456789'],[':443',':8443'],['example.test','other.test']]){
 const s=Factory();s.add(node());s.add(node('192.0.2.2').replace(before,after));equal(s.result().templateGroups,2);safe(s.result());
}
for(const option of [', vless-flow=xtls-rprx-vision',', fast-open=true',', udp-relay=true',', future-option=different']){
 const s=Factory();s.add(node());s.add(node('192.0.2.2',option));equal(s.result().templateGroups,2);
}
const quoted=Factory();quoted.add(node().replace('obfs-host=example.test','obfs-host="example.test"'));quoted.add(node('192.0.2.2'));
equal(quoted.result().templateGroups,1);
const invalid=Factory();
for(const value of [node().replace('obfs=over-tls','obfs=wss'),node().replace(', obfs-host=example.test',''),node().replace(id,'bad'),node('999.0.0.1'),node()+', password=duplicate',node().replace(':443',':65536'),node().replace('obfs-host=example.test','obfs-host="unterminated'),node().replace('obfs-host=example.test','obfs-host="example.test"junk'),undefined])invalid.add(value);
report=invalid.result();equal(report.comparable,0);safe(report);
const many=Factory();
for(let i=0;i<128;i++)many.add(node().replace(':443',':'+(4000+i)));
report=many.result();equal(report.templateGroups,128);equal(report.largestGroup,1);equal(report.distinct.port,128);equal(report.distinct.password,1);
const message=format({...report,outcome:'SURVEY_ONLY'});
assert.ok(message.length<500);assert.ok(message.split('\n').length<=12);assert.ok(!message.includes('groupSizes'));assert.ok(!/\n\s*1,/.test(message));checks+=4;
safe(message);
async function action(){
 let finish=0,read=0;const calls=[];
 const output=await new Promise((resolve,reject)=>{
  const guard=setTimeout(()=>reject(Error('Survey did not finish')),3000);
  vm.runInNewContext(source,{Promise,setTimeout,clearTimeout,$environment:{params:'PRIVATE_NODE'},
   $configuration:{sendMessage:async message=>{
    calls.push(message.action);
    if(message.action==='get_customized_policy')return {ret:{P:{candidates:['PRIVATE_NODE','PRIVATE_NODE','SECOND','direct']}}};
    if(message.action==='get_server_description'){read++;return {ret:{[message.content]:message.content==='PRIVATE_NODE'?node():node('192.0.2.2')}};}
    throw Error('Unexpected mutation');
   }},$task:{fetch(){throw Error('No network query allowed');}},$prefs:{setValueForKey(){throw Error('No persistence allowed');}},console:{log(){throw Error('No logs allowed');}},
   $done:value=>{finish++;clearTimeout(guard);resolve(JSON.parse(JSON.stringify(value)));}
  },{timeout:1000});
 });
 equal(finish,1);equal(read,2);assert.ok(output.message.includes('检查完成'));assert.ok(output.message.includes('已检查 2 个'));
 assert.ok(output.message.includes('相同设置分组：1 组'));assert.ok(output.message.includes('最大一组：2 个节点'));checks+=4;safe(output.message);
 assert.ok(calls.every(x=>['get_customized_policy','get_server_description'].includes(x)));checks++;
}
action().then(()=>console.log('Reality survey: '+checks+' assertions passed; counts only, no DNS/network/configuration/persistence changes')).catch(error=>{console.error(error);process.exitCode=1;});
