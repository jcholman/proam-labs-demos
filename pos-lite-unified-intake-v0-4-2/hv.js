/* POS-Lite v0.4.2 — Truthful LOADED/READY/HOLD state and one-tap wiki-like feedback.
 * The connected worker must be authenticated separately. No website credential
 * access, API calls, client-side IAM or Notebook writes occur in this preview.
 */
(()=>{'use strict';
const $=id=>document.getElementById(id),core=window.PROAM_V42_RESOLUTION;
const STATE='proam.athena.usi.preview.state.v0.4.2',FEEDBACK='proam.athena.human-value/v0.4.2';
let packet=null;try{packet=JSON.parse(sessionStorage.getItem(STATE)||'null')?.state}catch(_){}
const source=packet?.source||null;
const root=$('hv-facts'),summary=core.summary(packet);
function card(label,entry){
 const outer=document.createElement('div'),small=document.createElement('small'),value=document.createElement('strong'),detail=document.createElement('span');
 outer.className='hv-fact';outer.dataset.state=entry.status;small.textContent=label;value.textContent=entry.status+' · '+entry.value;detail.className='hv-detail';detail.textContent=entry.detail||'';
 outer.append(small,value,detail);root.append(outer);
}
card('Thread',summary.thread);
card('Preserved source',summary.source);
card('Manifest qualifier',summary.coverage);
card('Gemini Notebook destination',summary.notebook);
const src=packet?.resolution?.source,nb=packet?.resolution?.notebook;
if(!source||packet.entry_mode!=='BRING_EXISTING'){
 $('hv-status').textContent='No preserved thread handoff. Return to Athena and choose Bring existing.';
 $('hv-begin').disabled=true;return;
}
$('hv-status').textContent='Thread LOADED: '+source.title+'. '+(src.status==='LOADED'?'Preserved source LOADED.':'Source resolution HOLD.')+' '+(nb.status==='READY'?'Notebook destination READY.':'Notebook destination HOLD.');
const holds=[src,nb].filter(x=>x?.status==='HOLD');
if(holds.length){
 $('hv-discrepancy').hidden=false;
 $('hv-discrepancy-title').textContent='Machine-identified exception · '+holds.map(x=>x.code).join(' + ');
 $('hv-discrepancy-text').textContent=holds.map(x=>x.detail).filter(Boolean).join(' ');
 $('hv-discrepancy-next').textContent='The connected worker owns source and Notebook reconciliation. No document identifiers, coverage choices, or duplicate self-report are required from you.';
}
const mode=nb?.status==='READY'?nb.mode:'RECONCILE_AND_CONDITIONALLY_EXECUTE';
$('hv-next').textContent=mode==='OPEN_EXISTING'?
 'The exact imported source already exists. Open the verified Notebook; do not duplicate its source.':
 mode==='IMPORT_ONE'?'The matched Notebook is ready for a bounded single-source import.':
 mode==='CREATE_ONE_AND_IMPORT_ONE'?'No matching Notebook/source was found in the qualified inventory. One Notebook and one source are eligible for authorization.':
 'A qualified worker must resolve the source, Notebook account and duplicate inventory. The current static preview cannot make that lookup.';
const workText=[
 'proAM Labs — Athena/POS-Lite v0.4.2 | BEGIN governed continuation',
 'Alpha — Human Product Owner',
 'THREAD: '+source.title,
 'GOAL: Continue the preserved Extract into the correct Gemini Notebook with no redundant setup.',
 '',
 'I authorize one bounded workflow when I submit this message in ChatGPT Work:',
 '1. In the connected private Drive export root, resolve exact title to one folder; verify CHAT EXPORT, EXPORT MANIFEST, coverage, attachment exceptions and independent receipt. Do not ask me for IDs or a coverage opinion.',
 '2. In the authenticated Gemini Notebook account, page through Notebook inventory and source inventories; reconcile the original source identity/version against import receipts and provider source IDs.',
 '3. If the exact imported source is already ACTIVE, open/reuse it without import. If a matching Notebook lacks that source, add it once. If neither exists, create at most one Notebook with the thread title and import the one exact authorized Extract.',
 '4. Preserve PARTIAL source coverage and exceptions. Use supported text/Markdown or file ingestion, not a raw private Docs URL as web content.',
 '5. Read back the actual Notebook/source IDs, destination account, processing state and receipt. Report result and unresolved HOLD separately from the human-value outcome.',
 'Hard stops: missing authenticated account/adapter, ambiguous or partial inventories, duplicate or changed source, uncertain write outcome, wrong account or permissions. No automatic retry, unrelated attachments, Studio generation, publication, Thinking Graph promotion, IAM, billing or Cloud Run change.',
 'Keep routine steps inside the bounded approval. Return to Alpha only for consequential ambiguity or missing authority.',
 'No operation is claimed merely because this static public page prepared this instruction.'
].join('\n');
$('hv-begin').disabled=false;
const canStart=window.PROAM_AUTHORIZED_WORKER && typeof window.PROAM_AUTHORIZED_WORKER.begin==='function';
$('hv-begin').textContent=canStart&&nb?.status==='READY'?'Begin verified operation':'Prepare Work execution handoff';
$('hv-begin').onclick=async()=>{
 if(canStart&&nb?.status==='READY'){
  $('hv-begin').disabled=true;$('hv-work-feedback').textContent='Submitting scoped request to the authorized worker…';
  try{
   const result=await window.PROAM_AUTHORIZED_WORKER.begin({threadTitle:source.title,disposition:nb.disposition,operation:mode,authorization:'EXPLICIT_HUMAN_BUTTON'});
   if(result?.status==='PASS'&&result?.verifiedReadback===true){
    $('hv-work-feedback').textContent='Worker receipt received: PASS. Verify the returned Notebook and source IDs in the qualified receipt.';
   }else $('hv-work-feedback').textContent='Worker returned '+(result?.status||'HOLD')+'. No operation is claimed successful without verified readback.';
  }catch(_){$('hv-work-feedback').textContent='Worker execution unavailable or failed; no success is claimed.'}
  $('hv-begin').disabled=false;
  return;
 }
 $('hv-work-instruction').textContent=workText;
 $('hv-copy').disabled=false;
 $('hv-work-feedback').textContent='Work instruction READY TO SUBMIT, not executed. Copy it and submit in ChatGPT Work. The worker, not you, resolves the remaining evidence.';
};
$('hv-copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(workText);$('hv-work-feedback').textContent='Copied. Submit in Work to begin the governed operation.'}
 catch(_){$('hv-work-feedback').textContent='Clipboard unavailable. Select and copy the displayed Work instruction.'}
};
let prior=null;try{prior=JSON.parse(sessionStorage.getItem(FEEDBACK)||'null')}catch(_){}
if(prior?.threadTitle!==source.title)prior=null;
const voteButtons=[...document.querySelectorAll('[data-hv-vote]')];
function highlight(){for(const b of voteButtons)b.setAttribute('aria-pressed',String(b.dataset.hvVote===prior?.vote))}
highlight();
voteButtons.forEach(b=>b.onclick=()=>{
 const vote=b.dataset.hvVote;
 prior={schema:'proam.human-value.continuity/v0.4.2',threadTitle:source.title,vote,recordedAt:new Date().toISOString(),status:'LOCAL_SELF_REPORT_ONLY'};
 try{sessionStorage.setItem(FEEDBACK,JSON.stringify(prior));$('hv-vote-status').textContent='Continuity feedback saved in this tab: '+vote.toUpperCase()+'. Not transmitted or independently evaluated.'}
 catch(_){$('hv-vote-status').textContent='Local storage unavailable; feedback was not saved.'}
 highlight();
});
})();