/* Mobile Continuity v0.2 — offline contract and DOM-mock tests.
   Run: node mobile-continuity-v0-2/tests/mobile-contract.test.cjs
   Passing does not qualify live iPhone interaction or private-source acquisition. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const origAthena=read('athena-integrity-agent-v0-1/index.html');
const origPos=read('pos-lite-v4-0-shell/index.html');
const oldAthena=read('athena-unified-intake-v0-1/index.html');
const oldPos=read('pos-lite-unified-intake-v0-1/index.html');
const athena=read('athena-unified-intake-v0-2/index.html');
const athenaJs=read('athena-unified-intake-v0-2/usi.js');
const pos=read('pos-lite-unified-intake-v0-2/index.html');
const posJs=read('pos-lite-unified-intake-v0-2/usi.js');
const ui=read('mobile-continuity-v0-2/ui.js');
const css=read('mobile-continuity-v0-2/ui.css');
let count=0;
function check(name,fn){fn();count++;console.log('PASS '+name)}
function sha(s){const b=Buffer.from(s,'utf8');return crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex')}
check('Original Athena predecessor unchanged',()=>assert.equal(sha(origAthena),'8f2ed02e10741e08a4e19e8d509d24a747d289f8'));
check('Original POS predecessor unchanged',()=>assert.equal(sha(origPos),'0429f1f687b64140ef3a04d2ebc97f7d07a54381'));
check('v0.1 intake preserved on main equivalent',()=>{assert.match(oldAthena,/UNIFIED INTAKE · CANDIDATE v0.1/);assert.match(oldPos,/v4.0_shell/);});
check('v0.2 Athena title and version',()=>{assert.match(athena,/Decisions and CFP Committee/);assert.match(athena,/UNIFIED INTAKE · CANDIDATE v0.2/);});
check('v0.2 route links stay versioned',()=>{assert.match(athenaJs,/pos-lite-unified-intake-v0-2/);assert.match(pos,/athena-unified-intake-v0-2/);});
check('Public named reference keeps exact source status',()=>{assert.match(athenaJs,/PUBLIC_REFERENCE_CASE/);assert.match(athenaJs,/coverage:'PARTIAL'/);assert.match(athenaJs,/signal:null/);assert.match(athenaJs,/original_text:null/);assert.match(athenaJs,/notebook_create:false/);});
check('No private identifiers or secrets',()=>{for(const data of [athena,athenaJs,pos,posJs,ui,css])assert.doesNotMatch(data,/drive\.google\.com\/drive\/folders\/|BEGIN PRIVATE KEY|Authorization: Bearer|api[_-]?key\s*[:=]/i)});
check('Native expandable source/operational panels',()=>{for(const id of ['ci-athena-detail','ci-source-details','ci-workspace-details'])assert.ok((athena+pos).includes('id="'+id+'"'));assert.match(pos,/<summary>/);});
check('Original v4 record and model-disabled controls retained',()=>{for(const id of ['record','revise','export','run-standard','run-athena','run-both','usi-select-signal'])assert.ok(pos.includes('id="'+id+'"'));assert.match(pos,/disabled id="run-standard"/);});
check('No provider network in added presentation JavaScript',()=>assert.doesNotMatch(ui,/fetch\s*\(|XMLHttpRequest|WebSocket|axios|https?:\/\//));
check('Versioned session schema prevents old/new collisions',()=>{assert.match(posJs,/presentation\/v0.2/);assert.match(ui,/preview.state.v0.2/);assert.match(athenaJs,/preview.handoff.v0.2/);});
check('Valid added JavaScript',()=>{new Function(ui);new Function(posJs);new Function(athenaJs);});
function simulate(record,desktop=false){
 const store={};if(record)store['proam.athena.usi.preview.state.v0.2']=JSON.stringify({state:record});
 const nodes={};for(const id of ['ci-queue','ci-source-title','ci-source-subtitle','ci-next-action','ci-status-line','ci-warning','ci-inspect-source','ci-source-details','ci-workspace-details']){
  nodes[id]={id,open:false,textContent:'',handlers:{},addEventListener(k,f){this.handlers[k]=f},scrollIntoView(){this.scrolled=true},querySelector(){return {focus(){}}}};
 }
 const document={getElementById:id=>nodes[id]||null,querySelectorAll:selector=>selector==='details[data-ci-disclosure]'?[nodes['ci-source-details'],nodes['ci-workspace-details']]:[]};
 const sessionStorage={getItem:key=>store[key]||null,setItem(k,v){store[k]=v}};
 const window={matchMedia:()=>({matches:desktop}),location:{assign(p){window.redirect=p},reload(){window.reloaded=true}}};
 new Function('document','sessionStorage','window',ui)(document,sessionStorage,window);
 return {nodes,store,window};
}
const fixture={schema:'proam.athena.usi.presentation/v0.2',entry_mode:'BRING_EXISTING',fixture_class:'PUBLIC_REFERENCE_CASE',source:{id:'PUBLIC_REFERENCE_USI_02',title:'Decisions and CFP Committee',coverage:'PARTIAL',provider:'CHATGPT'},signal:null};
const original={schema:'proam.athena.usi.presentation/v0.2',entry_mode:'BEGIN_NEW',source:{id:'LOCAL_CANDIDATE_NOT_PERSISTED',title:'New original observation',provider:'DIRECT_HUMAN'},signal:null};
const existing=simulate(fixture),fresh=simulate(original),empty=simulate(null),wide=simulate(fixture,true);
check('Named reference is not de-identified',()=>assert.equal(existing.nodes['ci-source-title'].textContent,'Decisions and CFP Committee'));
check('Notebook preflight is next, not complete',()=>assert.equal(existing.nodes['ci-next-action'].textContent,'Verify Notebook account and adapter'));
check('Source status qualification visible without opening details',()=>assert.match(existing.nodes['ci-warning'].textContent,/PARTIAL.*NOT EVALUATED/));
check('Narrow layout is collapsed by default',()=>{assert.equal(existing.nodes['ci-source-details'].open,false);assert.equal(existing.nodes['ci-workspace-details'].open,false);});
existing.nodes['ci-inspect-source'].handlers.click();
check('Inspect opens and scrolls to source',()=>{assert.equal(existing.nodes['ci-source-details'].open,true);assert.equal(existing.nodes['ci-source-details'].scrolled,true);});
check('Expansion remembered in tab session',()=>assert.equal(JSON.parse(existing.store['proam.athena.mobile-continuity.ui.v0.2'])['ci-source-details'],true));
check('New observation remains local and unrecorded',()=>assert.match(fresh.nodes['ci-status-line'].textContent,/No automatic recording/));
check('Direct entry shows named reference before import',()=>assert.equal(empty.nodes['ci-source-title'].textContent,'Decisions and CFP Committee'));
empty.nodes['ci-inspect-source'].handlers.click();
check('Direct entry requires explicit click to load reference',()=>{const packet=JSON.parse(empty.store['proam.athena.usi.preview.handoff.v0.2']);assert.equal(packet.signal,null);assert.equal(packet.permissions.notebook_create,false);assert.equal(packet.fixture_class,'PUBLIC_REFERENCE_CASE');assert.equal(empty.window.reloaded,true);});
check('Desktop investigative content starts expanded',()=>{assert.equal(wide.nodes['ci-source-details'].open,true);assert.equal(wide.nodes['ci-workspace-details'].open,true);});
console.log(count+' offline/mobile contract checks PASS; live browser, authenticated backend and Notebook remain NOT VERIFIED');
