/* Static human value v0.4.1: prepare Work request, no network calls. */
(()=>{'use strict';const $=id=>document.getElementById(id);
let state=null;try{state=JSON.parse(sessionStorage.getItem('proam.athena.usi.preview.state.v0.4.1')||'null')?.state}catch(_){}
const s=state?.source;let instruction='';
function status(t){$('hv-feedback').textContent=t}
function fact(k,v){const d=document.createElement('div'),small=document.createElement('small'),strong=document.createElement('strong');small.textContent=k;strong.textContent=v;d.append(small,strong);$('hv-facts').append(d)}
function val(){return{before:$('hv-before').value,after:$('hv-after').value,agency:$('hv-agency').value,avoidable_interruptions:$('hv-interruptions').value,notes:$('hv-notes').value}}
function exportJson(o){const u=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='proam-human-value-v0.4.1.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)}
if(!s||state.entry_mode!=='BRING_EXISTING'){$('hv-state').textContent='No existing thread selected. Return to Athena and choose Bring existing.';fact('Source','NOT PRESENT');return;}
$('hv-state').textContent='Thread selected: '+s.title+'. Machine source discovery PENDING.';
[['Thread',s.title],['Source folder','LOOKUP NOT RUN'],['Manifest qualifier','NOT YET READ'],['Gemini Notebook account','NOT VERIFIED'],['Notebook creation/import','NOT EXECUTED'],['Connected worker','NOT BOUND TO THIS PAGE']].forEach(x=>fact(...x));
$('hv-workflow').disabled=false;$('hv-export').disabled=false;
$('hv-workflow').onclick=()=>{
const create=$('hv-mode').value==='CREATE_NEW_NOTEBOOK';
instruction=[
'proAM Labs — Begin Extract Thread to Gemini Notebook workflow',
'Alpha — Human Product Owner',
'Thread title: '+s.title,
'Requested operation: '+(create?'Create a new Gemini Notebook and import the exact preserved Extract':'Read-only reconcile an existing Gemini Notebook'),
'',
'I authorize this bounded Work operation when I submit this instruction:',
'1. Using connected Google Drive, resolve the exact-title conversation folder under the designated Extract Thread export root. If ambiguous, stop for the smallest necessary identification.',
'2. Find the preserved CHAT EXPORT, EXPORT MANIFEST and attachment inventory; independently read back provenance, coverage status, verification addenda and exceptions. Do not ask me for identifiers or to classify coverage.',
'3. Verify my signed-in Gemini Notebook account and available existing notebooks. Reconcile duplicates before creating anything.',
...(create?[
'4. If authorized account, exact source, adapter, source access and duplicate checks PASS, I authorize creation of at most ONE new Gemini Notebook with that thread title and import of the exact preserved CHAT EXPORT as ONE source.',
'5. Independently read back the notebook ID, imported source ID, provenance and actual result. Preserve the source coverage limitations and record the receipt in the already-authorized workspace if permitted.'
]:[
'4. Do not create or import. Return verified Notebook candidates and the smallest next action.'
]),
'Hard boundaries: no duplicate creation, no retries after ambiguous writes, no extraneous attachments, publication, Studio generation, Thinking Graph promotion, IAM, billing or Cloud Run change.',
'If the Notebook connection is unavailable, fail closed with a precise integration gap, preserving the original intent and last verified state.',
'Do not mistake a prepared instruction for executed work. Assess System Performance and Human Value separately.'
].join('\n');
$('hv-instruction').textContent=instruction;$('hv-copy').disabled=false;
status('Instruction prepared locally. Copy and submit in ChatGPT Work to actually begin. Nothing executed yet.');
};
$('hv-copy').onclick=async()=>{if(!instruction)return;try{await navigator.clipboard.writeText(instruction);status('Copied. Submit in ChatGPT Work to begin.')}catch(_){status('Clipboard unavailable: select the displayed instruction and copy it.')}};
$('hv-export').onclick=()=>{exportJson({schema:'proam.athena.human-value/v0.4.1',thread_title:s.title,source_resolution:'NOT_EXECUTED',notebook:'NOT_EXECUTED',workflow_prepared:!!instruction,human_value:val(),system_performance:'NOT_EVALUATED'});status('Local human-value receipt exported; no external operation.');};
})();