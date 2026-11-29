
/* USI v0.1 - a public frontend-only presentation projection. No credentials or provider calls. */
(()=>{
'use strict';
const app=document.getElementById('app-container'), field=document.getElementById('starting-context');
const newButton=document.getElementById('usi-choose-new'), existingButton=document.getElementById('usi-choose-existing');
const examplePanel=document.getElementById('usi-existing-panel'), info=document.getElementById('usi-choice-info'),legacy='proam.athena.posLiteV4.handoff.v0.1';
const KEY='proam.athena.usi.preview.handoff.v0.1',SCHEMA='proam.athena.usi.presentation/v0.1';
if(!app||!field||!newButton||!existingButton) return;
function choose(mode){
 const existing=mode==='BRING_EXISTING';
 app.classList.toggle('usi-mode-existing',existing);
 existingButton.classList.toggle('is-active',existing);newButton.classList.toggle('is-active',!existing);
 existingButton.setAttribute('aria-pressed',String(existing));newButton.setAttribute('aria-pressed',String(!existing));
 examplePanel.hidden=!existing;
 info.textContent=existing?'De-identified read-only illustration of a preserved Extract. No real account, document or NotebookLM access.':'Begin with your words. Existing Athena functions are still available; no model execution or automatic recording.';
}
function beginNew(){
 const text=field.value.trim(),status=document.getElementById('athena-status');
 if(!text){status.textContent='Enter an observation or choose an example before proceeding.';field.focus();return;}
 if(text.length>3000){status.textContent='Unified candidate intake accepts a maximum of 3,000 characters.';return;}
 const now=Date.now();
 const preview={schema:SCHEMA,entry_mode:'BEGIN_NEW',at:now,fixture_class:'SYNTHETIC_OR_PUBLIC_USER_INPUT',
   source:{id:'LOCAL_CANDIDATE_NOT_PERSISTED',kind:'OBSERVATION',provider:'DIRECT_HUMAN',title:'New original observation',original_text:text,
   coverage:'NOT_APPLICABLE',preservation:'LOCAL_CANDIDATE',source_identity_verified:false},signal:null,understanding:'NOT_EVALUATED',
   permissions:{notebook_create:false,notebook_import:false,finalizer:false,publication:false,graph_promotion:false},thinking_graph:'NOT_CONNECTED'};
 const standard={schema:'proam.athena.poslite-handoff/v0.1',text,at:now,source:'athena-unified-intake-v0-1'};
 try{
   sessionStorage.setItem(KEY,JSON.stringify(preview));sessionStorage.setItem(legacy,JSON.stringify(standard));
   if(!sessionStorage.getItem(KEY)||!sessionStorage.getItem(legacy))throw Error('storage readback failed');
   window.location.assign('../pos-lite-unified-intake-v0-1/');
 }catch(err){status.textContent='Browser handoff unavailable. Your original text remains in this field.';}
}
function bringExisting(){
 /* Only public presentation fields, never exact Google Drive IDs or private transcript. */
 const preview={schema:SCHEMA,entry_mode:'BRING_EXISTING',at:Date.now(),fixture_class:'DEIDENTIFIED_PUBLIC_FIXTURE',
  source:{id:'PUBLIC_FIXTURE_USI_02',kind:'CONVERSATION_EXTRACT',provider:'CHATGPT',title:'Committee decision conversation · de-identified example',
    original_text:null,coverage:'PARTIAL',preservation:'VERIFIED_HISTORICAL_RECEIPT',source_identity_verified:false,
    boundary:'10 attributed sections in an authorized private source; contents not included here',
    gaps:['Full authoritative conversation inventory not verified','Exact original timestamps unavailable','Original image binaries not independently archived']},
  signal:null,understanding:'NOT_EVALUATED',downstream:{notebook:'HOLD_DESTINATION_PREFLIGHT'},
  permissions:{notebook_create:false,notebook_import:false,finalizer:false,publication:false,graph_promotion:false},
  thinking_graph:'NOT_CONNECTED'};
 const status=document.getElementById('usi-choice-info');
 try{
  sessionStorage.removeItem(legacy);
  sessionStorage.setItem(KEY,JSON.stringify(preview));
  if(!sessionStorage.getItem(KEY))throw Error('no readback');
  window.location.assign('../pos-lite-unified-intake-v0-1/');
 }catch(err){status.textContent='Local source preview unavailable. Nothing was imported.';}
}
newButton.addEventListener('click',()=>choose('BEGIN_NEW'));
existingButton.addEventListener('click',()=>choose('BRING_EXISTING'));
document.getElementById('usi-open-new').addEventListener('click',beginNew);
document.getElementById('usi-open-existing').addEventListener('click',bringExisting);
choose('BEGIN_NEW');
})();
