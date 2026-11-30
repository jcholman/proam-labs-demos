
/* Source-level Unified Intake Preview v0.3, no network calls or graph assimilation. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const KEY='proam.athena.usi.preview.handoff.v0.3',STATE='proam.athena.usi.preview.state.v0.3',SCHEMA='proam.athena.usi.presentation/v0.3';
const stages=[
 ['What was actually observed?','Inspect original source or source-backed matter, provenance, coverage and uncertainty.','Aletheia · source fidelity. No semantic qualification.'],
 ['What might it mean?','Explore candidate explanations, alternatives and possible intentions. No inference is promoted.','Aletheia + Andreas · candidate only.'],
 ['What persists or changed?','Preserve checkpoints and revisions. Deeper cross-thread continuity requires verified Thinking Graph access.','Andreas · Thinking Graph HOLD.'],
 ['Could it serve a legitimate purpose?','Research, demonstration, publication, professional evidence, communication, composite or no action are possible perspectives, not conclusions.','Andreas + Athena · Ψ(u) candidate; purpose not certified.'],
 ['Is the next step Actionable, Qualified, Justified?','AQJ must be separately evaluated for the proposed purpose and exact operation.','Athena + independent evaluator · NOT EVALUATED.'],
 ['What does the human choose?','WATCH, HOLD, ESCALATE, ACT, SHARE or BURY remains a human decision.','Human authority · no decision recorded by browsing this panel.'],
 ['What was actually completed?','Require the exact approved operation, result and independent readback receipt.','Application Shell · no external operations performed.']
];
let state=null,selected=null,stage=0;
function read(k){try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){return null}}
function persist(){try{sessionStorage.setItem(STATE,JSON.stringify({state,selected,stage}));return true}catch(e){return false}}
function displayFacts(items){const root=$('usi-source-facts');root.replaceChildren();items.forEach(([label,value])=>{const div=document.createElement('div');div.className='usi-fact';const a=document.createElement('span');a.textContent=label;const b=document.createElement('strong');b.textContent=String(value);div.append(a,b);root.append(div)})}
function status(msg){$('usi-origin-state').textContent=msg}
function selection(msg){$('usi-selection-state').textContent=msg}
function renderStage(){stage=Math.min(6,Math.max(0,stage));$('usi-stage-title').textContent=stages[stage][0];$('usi-stage-description').textContent=stages[stage][1];$('usi-stage-gate').textContent=stages[stage][2];document.querySelectorAll('[data-usi-stage]').forEach(b=>{const active=Number(b.dataset.usiStage)===stage;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
function render(){
 if(!state){status('No Unified Intake source transferred. Open the new Athena entry route.');displayFacts([['Source','NOT PRESENT'],['Signal','NOT SELECTED'],['Semantic understanding','NOT EVALUATED'],['Thinking Graph','NOT CONNECTED']]);$('usi-select-signal').disabled=true;$('usi-inspect-only').disabled=true;$('usi-export').disabled=true;selection('No source or candidate Signal exists here.');return;}
 const s=state.source;
 status(state.entry_mode==='BRING_EXISTING'?'USI-02 · authentic preserved source mirrored as public text; no live Drive account connection.':'USI-01 · new local observation; no cloud preservation or qualification.');
 displayFacts([['Entry',state.entry_mode],['Source',s.title],['Provider',s.provider],['Coverage',s.coverage],['Preservation',s.preservation],['Understanding',state.understanding],['Signal',selected?'LOCAL CANDIDATE · NOT QUALIFIED':'NOT SELECTED'],['Notebook',state.downstream?.notebook||'NOT REQUESTED']]);
 $('usi-select-signal').disabled=false;$('usi-inspect-only').disabled=false;$('usi-export').disabled=false;
 selection(selected?'Candidate matter selected: '+selected.matter+' · not independently qualified.':'Signal: NOT SELECTED. Inspecting a Source is a valid outcome.');
}
const packet=read(KEY);
const fresh=packet&&packet.schema===SCHEMA&&Number.isFinite(packet.at)&&Date.now()>=packet.at&&Date.now()-packet.at<15*60*1000;
if(fresh&&packet.source&&['BEGIN_NEW','BRING_EXISTING'].includes(packet.entry_mode)){
 const s=packet.source;
 if(packet.entry_mode==='BEGIN_NEW'&&typeof s.original_text==='string'&&s.original_text.length<=3000&&s.provider==='DIRECT_HUMAN'){state=packet;selected=null;stage=0;}
 else if(packet.entry_mode==='BRING_EXISTING'&&packet.fixture_class==='PUBLIC_SOURCE_SNAPSHOT'&&s.id==='CFP_PUBLIC_SNAPSHOT_M01_M10'&&s.original_text===null&&s.coverage==='PARTIAL'&&s.provider==='CHATGPT'&&packet.signal===null){state=packet;selected=null;stage=0;}
}
try{sessionStorage.removeItem(KEY)}catch(e){}
if(!state){const old=read(STATE);if(old&&old.state&&old.state.schema===SCHEMA&&old.state.source&&old.state.source.id&&old.state.source.id!=='VERIFIED_DRIVE_RESOURCE'){state=old.state;selected=old.selected||null;stage=Number.isInteger(old.stage)?old.stage:0;}}

// Direct entry is a real Source-level case rather than an empty or fabricated Signal.
if(!state&&window.PROAM_CFP_PUBLIC_SOURCE){
 const src=window.PROAM_CFP_PUBLIC_SOURCE;
 state={
  schema:SCHEMA,entry_mode:'BRING_EXISTING',at:Date.now(),fixture_class:'PUBLIC_SOURCE_SNAPSHOT',
  source:{id:'CFP_PUBLIC_SNAPSHOT_M01_M10',kind:'CONVERSATION_EXTRACT',provider:'CHATGPT',title:src.title,
    original_text:null,coverage:src.coverage.status,preservation:'VERIFIED_HISTORICAL_RECEIPT',
    source_identity_verified:true,boundary:src.transcript_boundary,
    gaps:src.coverage.known_gaps.slice()},
  signal:null,understanding:'NOT_EVALUATED',downstream:{notebook:'HOLD_DESTINATION_PREFLIGHT'},
  permissions:{notebook_create:false,notebook_import:false,finalizer:false,publication:false,graph_promotion:false},
  thinking_graph:'NOT_CONNECTED'
 };
 selected=null;stage=0;
}

if(state)persist();
document.querySelectorAll('[data-usi-stage]').forEach(b=>b.addEventListener('click',()=>{stage=Number(b.dataset.usiStage);renderStage();persist()}));
$('usi-select-signal').addEventListener('click',()=>{
 if(!state)return;const matter=$('usi-matter').value.trim();
 if(!matter){selection('Enter a specific matter to follow. Source intake cannot infer a Signal for you.');$('usi-matter').focus();return;}
 if(matter.length>600){selection('Please use at most 600 characters.');return;}
 const previous=selected;selected={local_id:'LOCAL-CANDIDATE-'+Date.now(),matter,source_id:state.source.id,selected_at:new Date().toISOString(),qualification:'CANDIDATE_NOT_QUALIFIED',semantic_finalizer:'NOT_PERFORMED',authorized_operations:[]};
 if(!persist()){selected=previous;selection('Tab storage unavailable; candidate selection was not saved.');return;}render();
});
$('usi-inspect-only').addEventListener('click',()=>{if(!state)return;const prev=selected;selected=null;if(!persist()){selected=prev;selection('Tab storage unavailable.');return;}render()});
$('usi-export').addEventListener('click',()=>{
 if(!state)return;
 const payload={schema:'proam.athena.usi.public-demo-snapshot/v0.3',fixture_class:state.fixture_class,created_at:new Date().toISOString(),
 source:state.source,entry_mode:state.entry_mode,signal_candidate:selected,semantic_understanding:'NOT_EVALUATED',thinking_graph:'NOT_CONNECTED',operations:[],
 authority:{notebook_create:false,notebook_import:false,publication:false,graph_promotion:false},qualification:'UNVERIFIED_PUBLIC_DEMO'};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download='athena-usi-candidate-snapshot-v0.3.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
renderStage();render();
})();
