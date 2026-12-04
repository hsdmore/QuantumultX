'use strict';
// Verify the upstream changes across the merged parser's custom finish hook.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const cp=require('node:child_process'),assert=require('node:assert/strict');
const repo=path.resolve(__dirname,'..');
const merged=fs.readFileSync(path.join(repo,'Scripts/resource-parser.js'),'utf8');
const upstream=cp.execFileSync('git',['show','6d6c524:Scripts/resource-parser.js'],{cwd:repo,encoding:'utf8',maxBuffer:2e6});
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++;};
const ok=(value)=>{assert.ok(value);checks++;};
const plain=value=>JSON.parse(JSON.stringify(value));
function run(source,body,params='',type='server',user_agent='') {
  let result,calls=0;
  const context=vm.createContext({$resource:{type,content:body,link:'https://example.com/sub'+(params?'#'+params:''),tag:'Test',user_agent},
    $environment:{version:'Quantumult X build973'},$notify(){},console:{log(){}},$done(value){result=plain(value);calls++;return value;}});
  const completion=vm.runInContext(source,context,{timeout:6000});
  eq(calls,1);eq(plain(completion),result);
  return {result,context};
}
const decode=result=>Buffer.from(result.content||'','base64').toString('utf8');
for(const [body,params,ua] of [
  ['<html><title>Please use Stash</title></html>','',''],
  ['<html><title>Unsupported client</title></html>','',''],
  ['<html><title>Please use Stash</title></html>','UA=0',''],
  ['<html><title>Please use Stash</title></html>','','Stash'],
  ['{"error":"subscription expired"}','',''],['[]','',''],
  ['shadowsocks=node.example:443, method=aes-128-gcm, password=test, tag=Node','user-agent=Custom%2F1','']
]) eq(run(merged,body,params,'server',ua).result,run(upstream,body,params,'server',ua).result);
eq(run(merged,'<html><title>Please use Stash</title></html>').result.retry.user_agent,'Stash');
ok(!run(merged,'<html><title>Please use Stash</title></html>','UA=0').result.retry);

const pin='a'.repeat(64),publicPin='b'.repeat(64);
const hy2='hysteria2://test-password@hy.example.com:443?pinSHA256='+pin+'#HY2';
for(const params of ['', 'cert=-1', 'psha='+publicPin, 'cert=verify.example.com']) {
  const result=run(merged,hy2,params).result;
  eq(result,run(upstream,hy2,params).result);
  ok(!result.error&&decode(result).startsWith('hysteria2='));
}
ok(decode(run(merged,hy2).result).includes('tls-cert-sha256='+pin));
const disabled=decode(run(merged,hy2,'cert=-1').result);
ok(disabled.includes('tls-verification=false')&&!disabled.includes('tls-cert-sha256='));
const overridden=decode(run(merged,hy2,'psha='+publicPin).result);
ok(overridden.includes('tls-pubkey-sha256='+publicPin)&&!overridden.includes('tls-cert-sha256='));

const rules=JSON.stringify([{enabled:true,outboundTag:'block',domain:['domain:ads.example.com','full:bad.example.com'],ip:['192.0.2.0/24']}]);
const converted=run(merged,rules,'','filter').result;
eq(converted,run(upstream,rules,'','filter').result);
ok(converted.content.includes('host-suffix, ads.example.com, reject'));
ok(converted.content.includes('host, bad.example.com, reject'));
ok(converted.content.includes('ip-cidr, 192.0.2.0/24, reject'));

const vmess=JSON.stringify([{v:'2',ps:'JSON Node',add:'vmess.example.com',port:'443',
  id:'11223344-5566-7788-99aa-bbccddeeff00',aid:'0',net:'tcp',type:'none',tls:''}]);
const loon='[Proxy]\nLoon Node = Shadowsocks, loon.example.com, 443, aes-128-gcm, "test-password"\n[Remote Proxy]\n';
for(const body of [vmess,loon]) {
  const result=run(merged,body).result;
  eq(result,run(upstream,body).result);ok(!result.error&&decode(result).includes('tag='));
}
const context=run(merged,'shadowsocks=node.example:443, method=aes-128-gcm, password=test, tag=Node').context;
const ui=plain(context.$parser.hashToUI('UA=0'));
ok(JSON.stringify(ui).includes('UA=0'),'visual editor preserves explicitly disabled automatic retry');
console.log('PASS: '+checks+' upstream compatibility assertions (automatic UA retry, TLS pins/overrides, v2rayN routes/JSON and Loon imports).');
