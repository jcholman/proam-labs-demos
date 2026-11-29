
/* proAM Labs Mobile Continuity v0.2 — public fixture display only.
   Reads existing browser presentation envelopes; never invokes providers or changes authority. */
(()=>{
 'use strict';
 const UI_KEY='proam.athena.mobile-continuity.ui.v0.2';
 const STATE_KEY='proam.athena.usi.preview.state.v0.1';
 const disclosures=Array.from(document.querySelectorAll('details[data-ci-disclosure]'));
 let saved={};
 try{saved=JSON.parse(sessionStorage.getItem(UI_KEY)||'{}')||{}}catch(_){saved={}}
 const desktop=typeof window.matchMedia==='function'&&window.matchMedia('(min-width:850px)').matches;
 function persist(){
   try{const record={};disclosures.forEach(d=>{record[d.id]=d.open});sessionStorage.setItem(UI_KEY,JSON.stringify(record))}
   catch(_){/* native details remains functional without storage */}
 }
 disclosures.forEach(d=>{
   if(typeof saved[d.id]==='boolean')d.open=saved[d.id];
   else d.open=desktop&&d.id!=='ci-athena-detail'&&d.id!=='ci-athena-options';
   d.addEventListener('toggle',persist);
 });
 const card=document.getElementById('ci-queue');if(!card)return;
 const field=id=>document.getElementById(id);
 const set=(id,value)=>{const node=field(id);if(node)node.textContent=value};
 let item=null;
 try{
   const raw=JSON.parse(sessionStorage.getItem(STATE_KEY)||'null');
   if(raw&&raw.state&&raw.state.schema==='proam.athena.usi.presentation/v0.1')item=raw.state;
 }catch(_){item=null}
 const loaded=Boolean(item&&item.source&&item.source.id);
 const fixture=loaded&&item.entry_mode==='BRING_EXISTING'&&item.fixture_class==='DEIDENTIFIED_PUBLIC_FIXTURE';
 const original=loaded&&item.entry_mode==='BEGIN_NEW'&&item.source.provider==='DIRECT_HUMAN';
 if(fixture){
   set('ci-source-title',item.source.title||'Preserved conversation · public example');
   set('ci-source-subtitle','ChatGPT Extract · Historical preservation receipt');
   set('ci-next-action','Verify Notebook connection');
   set('ci-status-line','Extract saved · Notebook pending');
   set('ci-warning','Coverage PARTIAL · Understanding NOT EVALUATED · Public fixture only');
 }else if(original){
   set('ci-source-title',item.source.title||'New original observation');
   set('ci-source-subtitle','Your original wording · Browser tab only');
   set('ci-next-action','Review your observation');
   set('ci-status-line','Local candidate · No automatic recording');
   set('ci-warning','No cloud preservation · Signal NOT SELECTED · No model connected');
 }else{
   set('ci-source-title','No Source selected');
   set('ci-source-subtitle','Start with a new observation or preserved Source');
   set('ci-next-action','Open Athena to begin');
   set('ci-status-line','No authenticated work queue connected');
   set('ci-warning','This page cannot retrieve private records or resume across devices');
 }
 const action=field('ci-inspect-source');
 if(action){
   action.textContent=loaded?'Inspect Source and stages':'Open Athena Intake';
   action.addEventListener('click',()=>{
     if(!loaded){window.location.assign('../athena-unified-intake-v0-1/');return}
     const details=field('ci-source-details');
     if(details){details.open=true;persist();details.scrollIntoView({behavior:'auto',block:'start'});details.querySelector('summary')?.focus()}
   });
 }
})();
