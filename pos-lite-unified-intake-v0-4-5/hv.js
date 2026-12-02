/* v0.4.5 Field Note continuity: no private provider/network calls. */
(()=>{'use strict';
const $=id=>document.getElementById(id),model=window.PROAM_FIELD_NOTE_V45;
let handoff=null;
try{handoff=JSON.parse(sessionStorage.getItem('proam.athena.usi.preview.state.v0.4.5')||'null')?.state}catch(_){}
const view=model.state(handoff);
for(const r of view.rows){
 const box=document.createElement('div'),label=document.createElement('small'),value=document.createElement('strong'),
  short=document.createElement('span'),details=document.createElement('details'),summary=document.createElement('summary'),note=document.createElement('p');
 box.className='hv-fact';box.dataset.state=r.status;
 label.textContent=r.name;
 value.textContent=r.status+(r.name==='Conversation'?' · '+r.value:'');
 short.className='hv-fact-short';short.textContent=r.name==='Conversation'?'':r.value;
 details.className='hv-fact-explanation';summary.textContent='Why this status?';note.className='hv-detail';note.textContent=r.explanation;
 details.append(summary,note);box.append(label,value,short,details);$('hv-facts').append(box);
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
 a.href='../athena-unified-intake-v0-4-5/';
 a.textContent='Start from Athena v0.4.5';
 $('hv-execution-status').append(' ',a);
}
let selected=null;
const PICK='proam.fieldnote.choice.v0.4.5';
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
 const remote=dec.kind==='WORK',canPreserveLocally=!!(handoff?.entry_mode==='BEGIN_NEW'&&handoff?.source?.original_text),hasVerifiedSource=view.sourceReady;
 $('hv-continue').disabled=!selected||remote||(dec.kind==='LOCAL_ONLY'&&!canPreserveLocally&&!hasVerifiedSource);
 $('hv-continue').textContent=remote?(selected==='CREATE'?'Create Notebook · unavailable':'Add to Notebook · unavailable'):
  dec.kind==='LOCAL_ONLY'?(hasVerifiedSource?'Keep verified Field Note as-is':'Preserve new observation locally'):dec.kind==='READ_ONLY'?'Review source status':'Choose a path';
 $('hv-choice-explanation').textContent=!selected?'Choose one of four paths. Veritas will handle eligible work inside the application.':
  remote?'This operation is on HOLD: no authenticated Notebook identity, source qualification or authorized execution connection. Veritas cannot perform it here yet.':
  dec.kind==='LOCAL_ONLY'&&!canPreserveLocally&&!hasVerifiedSource?'Source content is not verified or loaded. A title alone cannot be preserved as a complete Field Note.':
  'Selected one path: '+dec.message;
}
function choose(value,focus){
 if(!validOptions.has(value))return;
 selected=value;
 try{sessionStorage.setItem(PICK,JSON.stringify({title:view.title,option:selected,at:Date.now()}))}catch(_){}
 update();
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
/* Direct action contract: no generated prompts, clipboard handoff or implicit execution.
 * Local-only paths work inside Veritas. Remote operations HOLD pending a qualified backend.
 */
$('hv-continue').addEventListener('click',()=>{
 const dec=model.choice(selected,view);
 if(!selected||dec.kind==='NONE')return;
 if(dec.kind==='WORK'){$('hv-execution-status').textContent='HOLD · Secure Veritas execution is not connected. No Notebook operation occurred.';return}
 if(dec.kind==='LOCAL_ONLY'){
  if(view.sourceReady){$('hv-execution-status').textContent='Verified preserved Field Note kept as-is. No new copy, Notebook transfer or external operation occurred.';return}
  if(!(handoff?.entry_mode==='BEGIN_NEW'&&handoff?.source?.original_text)){$('hv-execution-status').textContent='A thread title alone is not a Field Note. No new content was preserved.';return}
  const record={schema:'proam.veritas.fieldnote-local/v0.4.5',title:handoff.source.title,
   source:handoff.source,recordedAt:new Date().toISOString(),
   sourceCoverage:view.coverage.state,notebook:'NOT_EXECUTED',storage:'BROWSER_TAB_ONLY'};
  try{sessionStorage.setItem('proam.veritas.local-fieldnote.v0.4.5',JSON.stringify(record));
   $('hv-execution-status').textContent='Saved locally in this browser tab only. No Google Drive or Notebook file was created or modified.'}
  catch(_){$('hv-execution-status').textContent='Tab storage unavailable. The Field Note was not saved; no external operation occurred.'}
  return;
 }
 if(dec.kind==='READ_ONLY'){
  const section=document.querySelector('[aria-labelledby="hv-coverage-title"]');
  const details=section?.querySelector('details');
  if(details)details.open=true;
  if(section&&typeof section.scrollIntoView==='function')section.scrollIntoView({block:'start',behavior:'auto'});
  $('hv-execution-status').textContent='Opened Field Note coverage for review. Source limitations remain evidence-bound; no external operation occurred.';
 }
});
const VOTE='proam.fieldnote.continuity-feedback.v0.4.5';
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