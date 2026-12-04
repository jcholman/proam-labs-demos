/* Genesis v0.4.6 stable release, browser-local migration test. node genesis/release-migration.test.cjs */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const inline=html.match(/<script>\n([\s\S]*?)<\/script>/)?.[1];
assert(inline,'Genesis inline app logic missing');
new Function(inline);
assert.match(html,/Genesis v0\.4\.6/);
assert.match(html,/const KEY='proam\.genesis\.v0\.4\.6\.live\.v1'/);
assert.doesNotMatch(html,/const KEY='proam\.genesis\.live\.v1'/);
const merge=require('./merge.js'),start=inline.indexOf('let doc,migrated=false'),end=inline.indexOf('let dirty=false',start);
assert(start>=0&&end>start,'Stable boot logic missing');
const keys=[
 "const KEY='proam.genesis.v0.4.6.live.v1';",
 "const SOURCE_V046_PREVIEW_KEY='proam.genesis.v0.4.6.preview.v1';",
 "const SOURCE_PREVIEW_KEY='proam.genesis.import-preview.v0.1';",
 "const SOURCE_LIVE_KEY='proam.genesis.live.v1';",
 "const PRIOR_KEY='proam.genesis.v0.4.3';",
 "const OLDER_KEY='proam.genesis.v0.4.2';",
 "const OLDER2_KEY='proam.genesis.v0.4.1';",
 "const OLDER3_KEY='proam.genesis.v0.4';",
 "const LEGACY_KEY='proam.livingCanvas.genesis.v0.3';",
 "const OLDEST_KEY='proam.livingCanvas.genesis.v0.2';"
].join('\n');
const initialize=new Function('window','localStorage','structuredClone','now','genesis',keys+'\n'+inline.slice(start,end)+'\nreturn {doc,migrated,bootBlocked,bootWarning,migrationReport};');
const canvas=(id,draft)=>({id,title:id,theme:'night',view:{x:0,y:0,z:1},nodes:[{id:'n1',title:'Note',draft,position:{x:20,y:24},size:{w:420,h:320},revisions:[{id:'r1',text:draft}]}],edges:[],snapshots:[]});
const library=(...canvases)=>({schema:'proam.living-canvas.v0.2',active_canvas_id:canvases[0].id,canvases,events:[]});
const clone=x=>JSON.parse(JSON.stringify(x));
function storage(values={}){
 const records=new Map(Object.entries(values));let writes=0;
 return {getItem:k=>records.get(k)??null,setItem:(k,v)=>{writes++;records.set(k,v)},writes:()=>writes,records};
}
const preview=library(canvas('same','newer preview thought'),canvas('preview-only','phone'));
const older=library(canvas('same','older stable thought'),canvas('desktop-only','desktop'));
const empty=()=>library(canvas('new-start',''));
function boot(stored){return initialize({GenesisMerge:merge},stored,clone,()=> '2026-12-04T16:00:00.000Z',empty)}
const existing=storage({'proam.genesis.v0.4.6.preview.v1':JSON.stringify(preview),'proam.genesis.live.v1':JSON.stringify(older)});
const first=boot(existing);
assert(first.migrated&&!first.bootBlocked);
assert.equal(first.doc.canvases.length,4);
assert(first.doc.canvases.some(x=>x.import_origin?.source_canvas_id==='same'));
assert.equal(existing.writes(),0,'Never mutate historical browser records during bootstrap');
merge.validate(first.doc);
const active=storage({'proam.genesis.v0.4.6.live.v1':JSON.stringify(first.doc),'proam.genesis.live.v1':JSON.stringify(older)});
const second=boot(active);assert(!second.migrated);assert.equal(second.doc.canvases.length,4);
const corrupted=storage({'proam.genesis.v0.4.6.live.v1':'{ invalid'});
assert(boot(corrupted).bootBlocked);assert.equal(corrupted.writes(),0);
const desktopOnly=boot(storage({'proam.genesis.live.v1':JSON.stringify(older)}));
assert.equal(desktopOnly.doc.canvases.length,2);
const previewOnly=boot(storage({'proam.genesis.v0.4.6.preview.v1':JSON.stringify(preview)}));
assert.equal(previewOnly.doc.canvases.length,2);
assert.equal(html.includes('id="tabSwitchDialog"'),true);
assert.equal(html.includes('id="workbenchDock"'),true);
console.log('PASS Genesis v0.4.6: migration, conflict retention, read-only sources, idempotent stable load, corruption guard, workspace UI');
