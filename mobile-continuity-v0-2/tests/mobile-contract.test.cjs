/* Candidate v0.2 static contract regression; run in Node.js >=20.
   Source-preserving structural checks, not a mobile browser or independent qualification. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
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
check('No private Source identifiers or credentials added to client',()=>{for(const t of [athena,pos,js,css])assert.doesNotMatch(t,/drive\.google\.com\/drive\/folders\/|BEGIN PRIVATE KEY|Authorization: Bearer/);const intake=read('athena-unified-intake-v0-1/usi.js');assert.match(intake,/source_identity_verified:false/);assert.match(intake,/original_text:null/);});
check('No service networking in additive client',()=>assert.doesNotMatch(js,/fetch\s*\(|XMLHttpRequest|WebSocket|axios|https?:\/\//));
check('Candidate limitation always visible',()=>{assert.match(pos,/Public fixture/i);assert.match(js,/PARTIAL/);assert.match(js,/NOT EVALUATED/);});
check('JS syntactically valid',()=>new Function(js));
check('Disclosures remembered per tab',()=>assert.match(js,/sessionStorage\.setItem\(UI_KEY/));
check('Legacy model execution stays disabled',()=>{assert.match(pos,/<button disabled id="run-standard"/);assert.match(pos,/<button disabled id="run-athena"/)});
check('No authenticated resume claim',()=>assert.match(pos,/No authenticated work queue connected/));

function gitBlobSha(text){const bytes=Buffer.from(text,'utf8');return crypto.createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex')}
check('Original Athena blob SHA byte-exact',()=>assert.equal(gitBlobSha(oldA),'8f2ed02e10741e08a4e19e8d509d24a747d289f8'));
check('Original POS v4 blob SHA byte-exact',()=>assert.equal(gitBlobSha(oldP),'0429f1f687b64140ef3a04d2ebc97f7d07a54381'));
function simulate(record,desktop=false){
  const store={};if(record)store['proam.athena.usi.preview.state.v0.1']=JSON.stringify({state:record});
  const nodes={};for(const id of ['ci-queue','ci-source-title','ci-source-subtitle','ci-next-action','ci-status-line','ci-warning','ci-inspect-source','ci-source-details','ci-workspace-details']){
    nodes[id]={id,open:false,textContent:'',handlers:{},addEventListener(kind,fn){this.handlers[kind]=fn},scrollIntoView(){this.scrolled=true},querySelector(){return {focus(){}}}};
  }
  const document={getElementById:id=>nodes[id]||null,querySelectorAll:selector=>selector==='details[data-ci-disclosure]'?[nodes['ci-source-details'],nodes['ci-workspace-details']]:[]};
  const sessionStorage={getItem:key=>store[key]||null,setItem(key,value){store[key]=value}};
  const window={matchMedia:()=>({matches:desktop}),location:{assign(path){window.redirect=path}}};
  new Function('document','sessionStorage','window',js)(document,sessionStorage,window);
  return {nodes,store,window};
}
const fixture={schema:'proam.athena.usi.presentation/v0.1',entry_mode:'BRING_EXISTING',fixture_class:'DEIDENTIFIED_PUBLIC_FIXTURE',source:{id:'PUBLIC_FIXTURE_USI_02',title:'Committee decision conversation · public example',coverage:'PARTIAL',provider:'CHATGPT'},signal:null};
const original={schema:'proam.athena.usi.presentation/v0.1',entry_mode:'BEGIN_NEW',source:{id:'LOCAL_CANDIDATE_NOT_PERSISTED',title:'New original observation',provider:'DIRECT_HUMAN'},signal:null};
const existing=simulate(fixture),fresh=simulate(original),empty=simulate(null),wide=simulate(fixture,true);
check('Actual public fixture renders title and correct pending step',()=>{assert.match(existing.nodes['ci-source-title'].textContent,/public example/);assert.equal(existing.nodes['ci-next-action'].textContent,'Verify Notebook connection')});
check('PARTIAL coverage and semantic unknown retained',()=>{assert.match(existing.nodes['ci-warning'].textContent,/PARTIAL/);assert.match(existing.nodes['ci-warning'].textContent,/NOT EVALUATED/)});
check('Mobile investigation hidden initially',()=>{assert.equal(existing.nodes['ci-source-details'].open,false);assert.equal(existing.nodes['ci-workspace-details'].open,false)});
existing.nodes['ci-inspect-source'].handlers.click();
check('Inspect explicitly expands and scrolls to Source',()=>{assert.equal(existing.nodes['ci-source-details'].open,true);assert.equal(existing.nodes['ci-source-details'].scrolled,true)});
check('Expansion remembered within tab',()=>assert.equal(JSON.parse(existing.store['proam.athena.mobile-continuity.ui.v0.2'])['ci-source-details'],true));
check('New observation remains unrecorded candidate',()=>assert.match(fresh.nodes['ci-status-line'].textContent,/No automatic recording/));
check('No source shows honest empty state',()=>assert.equal(empty.nodes['ci-source-title'].textContent,'No Source selected'));
empty.nodes['ci-inspect-source'].handlers.click();
check('Empty source goes to Athena, never invents restoration',()=>assert.equal(empty.window.redirect,'../athena-unified-intake-v0-1/'));
check('Desktop preserves expanded investigative layout',()=>{assert.equal(wide.nodes['ci-source-details'].open,true);assert.equal(wide.nodes['ci-workspace-details'].open,true)});
console.log(passed+' mobile continuity contract checks passed (static / Node only)');
