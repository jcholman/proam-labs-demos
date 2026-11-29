/* Candidate v0.2 static contract regression; run in Node.js >=20.
   Source-preserving structural checks, not a mobile browser or independent qualification. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const athena=read('athena-unified-intake-v0-1/index.html');
const pos=read('pos-lite-unified-intake-v0-1/index.html');
const js=read('mobile-continuity-v0-2/ui.js');
const css=read('mobile-continuity-v0-2/ui.css');
const oldA=read('athena-integrity-agent-v0-1/index.html');
const oldP=read('pos-lite-v4-0-shell/index.html');
let passed=0;function check(name,fn){fn();passed++;console.log('PASS '+name)}
check('Athena original cinematic source retained',()=>assert.match(oldA,/athena-stage-emblem/));
check('POS v4 source retained',()=>assert.match(oldP,/run-standard/));
check('Athena existing title remains de-identified',()=>assert.match(athena,/Committee decision conversation · public example/));
check('Existing-source details collapsed by default',()=>assert.match(athena,/<details[^>]+id="ci-athena-detail"[^>]*>/));
check('Athena choice and existing handoff retained',()=>{assert.match(athena,/id="usi-open-existing"/);assert.match(athena,/id="usi-choose-new"/);assert.match(athena,/id="usi-choose-existing"/)});
check('POS queue has title status and next action',()=>['ci-source-title','ci-status-line','ci-next-action','ci-warning'].forEach(id=>assert.ok(pos.includes('id="'+id+'"'))));
check('Source/stages and legacy controls are collapsible',()=>{assert.match(pos,/id="ci-source-details"/);assert.match(pos,/id="ci-workspace-details"/);assert.match(pos,/id="usi-stage-title"/);assert.match(pos,/id="run-both"/)});
check('Native detail disclosure keyboard accessible',()=>assert.match(pos,/<summary>/));
check('Source to Signal remains explicit',()=>assert.match(pos,/id="usi-select-signal"/));
check('No public private CFP IDs',()=>{for(const t of [athena,pos,js,css])assert.doesNotMatch(t,/1REG8VZ|12KZOkX|1c2mW6Hb|1DOowC_/);});
check('No service networking in additive client',()=>assert.doesNotMatch(js,/fetch\s*\(|XMLHttpRequest|WebSocket|axios|https?:\/\//));
check('Candidate limitation always visible',()=>{assert.match(pos,/Public fixture/i);assert.match(js,/PARTIAL/);assert.match(js,/NOT EVALUATED/);});
check('JS syntactically valid',()=>new Function(js));
check('Disclosures remembered per tab',()=>assert.match(js,/sessionStorage\.setItem\(UI_KEY/));
check('Legacy model execution stays disabled',()=>{assert.match(pos,/<button disabled id="run-standard"/);assert.match(pos,/<button disabled id="run-athena"/)});
check('No authenticated resume claim',()=>assert.match(pos,/No authenticated work queue connected/));
console.log(passed+' mobile continuity contract checks passed (static / Node only)');
