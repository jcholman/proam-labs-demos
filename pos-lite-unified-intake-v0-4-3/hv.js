/* v0.4.3 Field Note continuity: no private provider/network calls. */
(()=>{'use strict';
const $=id=>document.getElementById(id),model=window.PROAM_FIELD_NOTE_V43;
let handoff=null;
try{handoff=JSON.parse(sessionStorage.getItem('proam.athena.usi.preview.state.v0.4.3')||'null')?.state}catch(_){}
const view=model.state(handoff);
for(const r of view.rows){
 const box=document.createElement('div'),label=document.createElement('small'),value=document.createElement('strong'),note=document.createElement('p');
 box.className='hv-fact';box.dataset.state=r.status;label.textContent=r.name;value.textContent=r.status+' · '+r.value;
 note.className='hv-detail';note.textContent=r.explanation;box.append(label,value,note);$('hv-facts').append(box);
}
$('hv-status').textContent=view.title?'Thread LOADED: '+view.title+'. Field Note '+(view.sourceReady?'source READY.':'source not verified here.')+' Notebook '+(view.notebookReady?'destination READY.':'destination not checked.'):'No conversation selected. Return to Athena.';
$('hv-coverage-title').textContent=view.coverage.title;
$('hv-coverage-text').textContent=view.coverage.explanation;
$('hv-coverage-source').textContent=view.coverage.exceptions.length?'Actual exceptions from the verified manifest:':'This public preview cannot display verified exceptions until a connected worker reads the manifest.';
for(const msg of view.coverage.exceptions){
 const li=document.createElement('li');li.textContent=msg;$('hv-exceptions').append(li);
}
$('hv-next').textContent=view.next;
// A missing Athena handoff must never disable *design-path selection*.
// It only prevents preparing an actionable Work request without a source.
const hasSourceHandoff=!!(handoff&&handoff.entry_mode==='BRING_EXISTING'&&view.title);
function sourceRequired(){
 $('hv-execution-status').textContent='Your path is selected, but no conversation was handed off. Start from Athena, enter the thread title, and return here. No Work or Notebook action occurred.';
 const a=document.createElement('a');
 a.href='../athena-unified-intake-v0-4-3/';
 a.textContent='Start from Athena v0.4.3';
 $('hv-execution-status').append(' ',a);
}
let selected=null,instruction='';
const PICK='proam.fieldnote.choice.v0.4.3';
try{const old=JSON.parse(sessionStorage.getItem(PICK)||'null');if(old?.title===view.title)selected=old.option||null}catch(_){}
const choices=[...document.querySelectorAll('[data-hv-option]')];
const validOptions=new Set(choices.map(b=>b.dataset.hvOption));
if(!validOptions.has(selected))selected=null;
function update(){
 for(const [i,b] of choices.entries()){
  b.setAttribute('aria-checked',String(b.dataset.hvOption===selected));
  b.tabIndex=selected? (b.dataset.hvOption===selected?0:-1):(i===0?0:-1);
 }
 const dec=model.choice(selected,view);
 $('hv-continue').disabled=!selected;
 $('hv-continue').textContent=dec.kind==='LOCAL_ONLY'?'Keep Field Note as-is':dec.kind==='READ_ONLY'?'Prepare review':'Prepare Work handoff';
 $('hv-choice-explanation').textContent=selected?'Selected one path: '+dec.message:'Choose one path; selecting another replaces the prior choice. No transfer occurs until separately authorized.';
}
function choose(value,focus){
 if(!validOptions.has(value))return;
 selected=value;
 try{sessionStorage.setItem(PICK,JSON.stringify({title:view.title,option:selected,at:Date.now()}))}catch(_){}
 instruction='';$('hv-instruction').textContent='No request prepared.';$('hv-copy').disabled=true;update();
 if(focus){const b=choices.find(x=>x.dataset.hvOption===selected);b?.focus();}
}
for(const [index,b] of choices.entries()){
 b.addEventListener('click',()=>choose(b.dataset.hvOption,false));
 b.addEventListener('keydown',event=>{
  const k=event.key;
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(k))return;
  event.preventDefault();
  const next=k==='Home'?0:k==='End'?choices.length-1:
   (index+(k==='ArrowRight'||k==='ArrowDown'?1:-1)+choices.length)%choices.length;
  choose(choices[next].dataset.hvOption,true);
 });
}
update();
function makeRequest(operation){
 const review=operation==='REVIEW_FIELD_NOTE',add=operation==='ADD_TO_EXISTING_NOTEBOOK';
 const newNotebook=operation==='CREATE_NEW_NOTEBOOK';
 const intended=review?'Review source fidelity and possible amendment before any transfer':
  newNotebook?'Create one new Gemini Notebook and add one Field Note':'Add one Field Note to an existing Gemini Notebook';
 const lines=[
  'proAM Labs — Field Note continuity v0.4.3',
  'Alpha — Human Product Owner',
  'THREAD: '+view.title,
  'INTENDED OUTCOME: '+intended,
  '',
  'I authorize this bounded workflow when I submit the instruction in ChatGPT Work:',
  '1. Resolve the exact saved conversation by title using connected Drive; read the existing Export, manifest, provenance and actual coverage exceptions. Do not ask me for document IDs or a coverage category.',
  review?'2. Explain material omissions and the smallest review or amendment option. Do not modify the original, create a Notebook, or import a source.':
  '2. Qualify the Gemini Notebook account, full notebook/source inventory, exact source provenance and duplicate check before any write.'
 ];
 if(!review){
  lines.push(add?
  '3. Identify one verified existing Notebook. If several or none qualifies, HOLD. Never create a new Notebook. If eligible, add only the one approved Field Note source.':
  '3. If the exact source is already imported or a matching Notebook conflicts, HOLD and show the actual candidate. Otherwise, if all identity/authority gates pass, create at most one new Notebook and add one approved Field Note.');
  lines.push('4. Independently read back Notebook ID, source ID, processing state and provenance receipt. Preserve PARTIAL source coverage.');
 }
 lines.push('No unrelated attachments, speculative retries, Studio generation, publication, Thinking Graph promotion, Cloud Run changes, IAM or billing changes.');
 lines.push('Report evidence-based PASS/PARTIAL/HOLD. System Performance and Human Agency Value are independent. No operation occurs merely by preparing this instruction.');
 return lines.join('\n');
}
$('hv-continue').addEventListener('click',()=>{
 const dec=model.choice(selected,view);
 if(!hasSourceHandoff){sourceRequired();return;}
 if(dec.kind==='LOCAL_ONLY'){
  $('hv-execution-status').textContent='Preserve-only selected. No Notebook transfer or new Drive file occurred. Your choice is stored only in this tab.';
  $('hv-instruction').textContent='No Work operation requested.';$('hv-copy').disabled=true;return;
 }
 if(dec.kind==='NONE')return;
 instruction=makeRequest(dec.operation);
 $('hv-instruction').textContent=instruction;$('hv-instruction-details').open=true;$('hv-copy').disabled=false;
 $('hv-execution-status').textContent='Work handoff prepared, NOT EXECUTED. Copy and submit in ChatGPT Work to begin the scoped operation.';
});
$('hv-copy').addEventListener('click',async()=>{
 if(!instruction)return;
 try{await navigator.clipboard.writeText(instruction);$('hv-execution-status').textContent='Copied. Submit it in ChatGPT Work to begin.'}
 catch(_){$('hv-execution-status').textContent='Clipboard unavailable; select and copy the text displayed.'}
});
const VOTE='proam.fieldnote.continuity-feedback.v0.4.3';
let chosen=null;try{chosen=JSON.parse(sessionStorage.getItem(VOTE)||'null')}catch(_){}
if(chosen?.title!==view.title)chosen=null;
const voteButtons=[...document.querySelectorAll('[data-hv-vote]')];
function paintVotes(){for(const b of voteButtons)b.setAttribute('aria-pressed',String(b.dataset.hvVote===chosen?.vote))}
paintVotes();
for(const b of voteButtons)b.addEventListener('click',()=>{
 chosen={title:view.title,vote:b.dataset.hvVote,at:new Date().toISOString(),status:'LOCAL_SELF_REPORT_ONLY'};
 try{sessionStorage.setItem(VOTE,JSON.stringify(chosen));$('hv-vote-status').textContent='Saved locally: '+chosen.vote.toUpperCase()+'. No external feedback was sent.'}
 catch(_){$('hv-vote-status').textContent='Could not save feedback in this tab.'}
 paintVotes();
});
})();