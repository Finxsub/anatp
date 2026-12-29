// Run with Node, optionally passing the private render directory.
const fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path');
const src=path.resolve(__dirname,'../prototype'), pack=process.argv[2];
global.window=global;
for(const name of ['limbs','neuro','histology','charts','references'])require(path.join(src,name+'.js'));
const topics=[...histology,...limbs,...neuro,...charts],files=new Set();
for(const [i,n] of [47,20,20,20,20,20,20,9,20,20,11].entries())for(let p=1;p<=n;p++)files.add(i+'-'+p);
assert.equal(files.size,227);
for(const im of references){
 assert(fs.existsSync(path.join(src,im.src)),im.src);
 assert(im.url.startsWith('https://')&&im.source);
}
for(const t of topics){
 assert(t.pages.length&&t.qa.length&&t.viva.length>=2,t.name);
 for(const k of [...t.pages,...(t.blind?[t.blind]:[])])assert(files.has(k),t.name+' '+k);
 for(const [q,a] of t.qa)assert(q&&Array.isArray(a)&&a.every(Boolean),t.name);
 for(const [q,a] of t.viva)assert(q&&a,t.name);
}
assert.equal(new Set(topics.map(t=>t.ch)).size,9);
assert.equal(new Set(topics.map(t=>t.name)).size,topics.length);
if(pack){
 for(const k of [...files,...histology.map(t=>'s'+t.field)])assert(fs.statSync(path.join(pack,k+'.jpg')).size>512,k);
}
console.log(topics.length,'topics,',topics.flatMap(t=>t.viva).length,'viva questions,',references.length,'references,',files.size,'college pages'+(pack?' present':' indexed'));
