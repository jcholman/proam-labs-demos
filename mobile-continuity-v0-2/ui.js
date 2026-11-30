
/* proAM Labs Mobile Continuity v0.2 — public fixture display only.
   Reads browser reference presentations; never invokes providers, retrieves private documents or changes authority. */
(()=>{
 'use strict';
 const UI_KEY='proam.athena.mobile-continuity.ui.v0.2';
 const STATE_KEY='proam.athena.usi.preview.state.v0.2';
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
   if(raw&&raw.state&&raw.state.schema==='proam.athena.usi.presentation/v0.2')item=raw.state;
 }catch(_){item=null}
 const loaded=Boolean(item&&item.source&&item.source.id);
 const fixture=loaded&&item.entry_mode==='BRING_EXISTING'&&item.fixture_class==='PUBLIC_REFERENCE_CASE';
 const original=loaded&&item.entry_mode==='BEGIN_NEW'&&item.source.provider==='DIRECT_HUMAN';
 if(fixture){
   set('ci-source-title',item.source.title||'Preserved conversation · public example');
   set('ci-source-subtitle','ChatGPT Extract · Historical preservation receipt');
   set('ci-next-action','Verify Notebook account and adapter');
   set('ci-status-line','Extract saved · Notebook pending');
   set('ci-warning','Coverage PARTIAL · Understanding NOT EVALUATED · Historical reference');
 }else if(original){
   set('ci-source-title',item.source.title||'New original observation');
   set('ci-source-subtitle','Your original wording · Browser tab only');
   set('ci-next-action','Review your observation');
   set('ci-status-line','Local candidate · No automatic recording');
   set('ci-warning','No cloud preservation · Signal NOT SELECTED · No model connected');
 }else{
   set('ci-source-title','Decisions and CFP Committee');
   set('ci-source-subtitle','Reference case · ChatGPT Extract');
   set('ci-next-action','Review the historical Source status');
   set('ci-status-line','Extract preserved · Notebook not created');
   set('ci-warning','Coverage PARTIAL · No live account connection');
 }
 const action=field('ci-inspect-source');
 if(action){
   action.textContent=loaded?'Inspect Source and stages':'Inspect reference Source';
   action.addEventListener('click',()=>{
     if(!loaded){
       const reference={schema:'proam.athena.usi.presentation/v0.2',entry_mode:'BRING_EXISTING',at:Date.now(),fixture_class:'PUBLIC_REFERENCE_CASE',
         source:{id:'PUBLIC_REFERENCE_USI_02',kind:'CONVERSATION_EXTRACT',provider:'CHATGPT',title:'Decisions and CFP Committee',
           original_text:null,coverage:'PARTIAL',preservation:'VERIFIED_HISTORICAL_RECEIPT',source_identity_verified:false,
           boundary:'10 attributed conversation entries and three embedded images in the historical Extract'},
         signal:null,understanding:'NOT_EVALUATED',downstream:{notebook:'HOLD_DESTINATION_PREFLIGHT'},
         permissions:{notebook_create:false,notebook_import:false,finalizer:false,publication:false,graph_promotion:false},
         thinking_graph:'NOT_CONNECTED'};
       try{
         sessionStorage.setItem('proam.athena.usi.preview.handoff.v0.2',JSON.stringify(reference));
         if(!sessionStorage.getItem('proam.athena.usi.preview.handoff.v0.2'))throw Error('no readback');
         window.location.reload();
       }catch(_){set('ci-warning','Browser storage unavailable · Source not opened');}
       return;
     }
     const details=field('ci-source-details');
     if(details){details.open=true;persist();details.scrollIntoView({behavior:'auto',block:'start'});details.querySelector('summary')?.focus()}
   });
 }
})();
