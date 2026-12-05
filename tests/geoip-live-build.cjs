'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const repo=path.resolve(__dirname,'..');
const outputs=['resource-parser.js','geoip-live-rewrite.js','geoip-live-demo.js'];
const inputs=['build-geoip-live.cjs','resource-parser.js','geoip-src/common.js','geoip-src/country-codes.json',
  'geoip-live-src/codec.js','geoip-live-src/config.js','geoip-live-src/public-key.json','geoip-live-src/rewrite.js',
  'geoip-live-src/demo.js','geoip-live-src/vendor/nacl-fast.min.js'];
const expected=outputs.map(name=>fs.readFileSync(path.join(repo,'Scripts',name),'utf8'));
const sandbox=fs.mkdtempSync(path.join(os.tmpdir(),'qx-live-build-'));
try {
  for(const crlf of [false,true]) {
    const root=path.join(sandbox,crlf?'crlf':'lf');
    for(const file of inputs) {
      const target=path.join(root,'Scripts',file);
      fs.mkdirSync(path.dirname(target),{recursive:true});
      let source=fs.readFileSync(path.join(repo,'Scripts',file),'utf8');
      if(crlf)source=source.replace(/\r?\n/g,'\r\n');
      fs.writeFileSync(target,source);
    }
    for(let pass=0;pass<2;pass++) {
      execFileSync(process.execPath,['Scripts/build-geoip-live.cjs'],{cwd:root});
      outputs.forEach((file,index)=>assert.equal(fs.readFileSync(path.join(root,'Scripts',file),'utf8'),expected[index],file+' must rebuild identically'));
    }
  }
  console.log('PASS: deterministic live build, repeated generation and CRLF checkout with compact configuration included.');
} finally {
  const resolved=path.resolve(sandbox);
  if(path.dirname(resolved)!==path.resolve(os.tmpdir())||!path.basename(resolved).startsWith('qx-live-build-'))throw Error('Unsafe test cleanup path');
  fs.rmSync(resolved,{recursive:true,force:true});
}
