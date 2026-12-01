/* Athena name-first same-tab handoff v0.4.1 — no network */
(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='proam.athena.usi.preview.handoff.v0.4.1',SCHEMA='proam.athena.usi.presentation/v0.4.1';
function select(existing){$('app-container').classList.toggle('usi-mode-existing',existing);$('usi-existing-panel').hidden=!existing;
 $('usi-choose-existing').classList.toggle('is-active',existing);$('usi-choose-new').classList.toggle('is-active',!existing);
 $('usi-choose-existing').setAttribute('aria-pressed',String(existing));$('usi-choose-new').setAttribute('aria-pressed',String(!existing));
 $('usi-choice-info').textContent=existing?'Thread name only. Source discovery belongs to the connected worker.':'Begin with your words. No model is running.';}
function handoff(data){try{sessionStorage.setItem(KEY,JSON.stringify(data));if(!sessionStorage.getItem(KEY))throw Error('storage');
 location.assign('../pos-lite-unified-intake-v0-4-1/')}catch(_){$('hv-entry-status').textContent='Tab-local handoff failed. No operation executed.'}}
$('usi-choose-new').onclick=()=>select(false);$('usi-choose-existing').onclick=()=>select(true);
$('usi-open-existing').onclick=()=>{const title=$('hv-title').value.trim();if(title.length<2||title.length>160){$('hv-entry-status').textContent='Enter the existing thread name (2–160 characters).';return}
 const at=Date.now();handoff({schema:SCHEMA,at,entry_mode:'BRING_EXISTING',fixture_class:'THREAD_TITLE_ONLY',
 source:{id:'TITLE_'+at,title,kind:'THREAD_NAME_QUERY',provider:'HUMAN_SPECIFIED_TITLE',original_text:null,
 coverage:'AWAITING_MANIFEST_READBACK',preservation:'AWAITING_CONNECTED_DISCOVERY',lookup_status:'NOT_EXECUTED',
 document_url:null,manifest_url:null,source_identity_verified:false},
 downstream:{mode:'CREATE_NEW_NOTEBOOK',notebook:'NOT_VERIFIED'},permissions:{notebook_create:false,notebook_import:false,graph_promotion:false},
 thinking_graph:'NOT_CONNECTED'});};
$('usi-open-new').onclick=()=>{const text=$('starting-context').value.trim();if(!text||text.length>3000){$('athena-status').textContent='Enter 1–3,000 characters.';return}
 const at=Date.now();try{sessionStorage.setItem('proam.athena.posLiteV4.handoff.v0.1',JSON.stringify({schema:'proam.athena.poslite-handoff/v0.1',text,at,source:'athena-unified-intake-v0-4-1'}))}catch(_){}
 handoff({schema:SCHEMA,at,entry_mode:'BEGIN_NEW',source:{id:'NEW_'+at,title:'New observation',kind:'OBSERVATION',provider:'DIRECT_HUMAN',original_text:text,
 coverage:'NOT_APPLICABLE',preservation:'LOCAL_ONLY'},permissions:{notebook_create:false,notebook_import:false,graph_promotion:false},thinking_graph:'NOT_CONNECTED'});};
select(false);})();