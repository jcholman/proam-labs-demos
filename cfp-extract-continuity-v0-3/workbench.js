
/* proAM Labs: public CFP Extract v4 continuity workbench v0.3
 * Source-backed human processing, no semantic Finalizer, provider call, or execution authority.
 * Every source passage and source metadata comes from an identified user-approved public copy.
 */
(()=>{
'use strict';
const source=window.PROAM_CFP_PUBLIC_SOURCE;
const root=document.getElementById('cfp-workbench');
if(!root) return;
const get=id=>document.getElementById(id);
const status=get('cfp-status');
if(!source||source.schema!=='proam.athena.public-extract-mirror/v0.1'||!Array.isArray(source.source_sections)||source.source_sections.length!==10){
  if(status)status.textContent='SOURCE LOAD FAILED — The preserved conversation bundle is unavailable or has an unexpected version.';
  return;
}
const STORE='proam.athena.cfp.workbench/v0.3';
const INTAKE='proam.athena.usi.preview.state.v0.3';
function read(k){try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(_){return null}}
const intake=read(INTAKE);
const isFreshNew=intake&&intake.state?.entry_mode==='BEGIN_NEW'&&intake.state?.schema==='proam.athena.usi.presentation/v0.3';
if(isFreshNew){root.hidden=true;return;}
const rev=source.source_document.revision_id;
let saved=read(STORE);
let state=saved&&saved.schema==='proam.athena.cfp.continuity-workbench/v0.3'&&saved.source_revision===rev
  ?saved:{schema:'proam.athena.cfp.continuity-workbench/v0.3',source_revision:rev,message_id:'M01',evidence:[],matter:'',interpretation:'',purpose:'UNDECIDED',decision:'UNDECIDED',card:null,preflight:null};
let shown=12,filter='';
function persist(){try{sessionStorage.setItem(STORE,JSON.stringify(state));return true}catch(_){get('cfp-feedback').textContent='Session storage unavailable. Nothing was saved; you may still inspect the public source.';return false;}}
function make(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e}
function locate(section,p){return section.id+' · source paragraph '+p.p}
function sectionText(section){return section.paragraphs.map(x=>x.text).join('\n').toLowerCase()}
function selectedMessage(){return source.source_sections.find(x=>x.id===state.message_id)||source.source_sections[0]}
function renderList(){
 const q=filter.toLowerCase().trim();
 const hits=source.source_sections.filter(x=>!q||x.id.toLowerCase().includes(q)||x.role.toLowerCase().includes(q)||sectionText(x).includes(q));
 get('cfp-hit-count').textContent=hits.length+' of 10 messages match';
 const holder=get('cfp-messages');holder.replaceChildren();
 for(const s of hits){
  const b=make('button','cfp-msg-button'+(s.id===state.message_id?' active':''),s.id+' · '+s.role);
  b.type='button';b.setAttribute('aria-pressed',String(s.id===state.message_id));
  const summary=s.paragraphs.find(x=>x.text.trim()&&!/^[═\-]{5,}/.test(x.text))?.text.trim()||'Preserved source entry';
  b.append(make('small','',summary.slice(0,120)+(summary.length>120?'…':'')));
  b.addEventListener('click',()=>{state.message_id=s.id;shown=12;persist();renderList();renderMessage();});
  holder.append(b);
 }
 if(!hits.length)holder.append(make('p','cfp-note','No matching messages. Try another phrase.'));
}
function renderMessage(){
 const s=selectedMessage();
 get('cfp-current-message').textContent=s.id+' · '+s.role+' · exact times not available';
 const holder=get('cfp-paragraphs');holder.replaceChildren();
 const meaningful=s.paragraphs.filter(p=>p.text.trim()&&!/^[═\-]{5,}/.test(p.text.trim()));
 for(const p of meaningful.slice(0,shown)){
   const row=make('div','cfp-paragraph');
   row.append(make('div','cfp-locator',locate(s,p)));
   row.append(make('p','',p.text));
   const key=s.id+':'+p.p;
   const already=state.evidence.some(x=>x.key===key);
   const btn=make('button','secondary',already?'Evidence selected ✓':'Use this as evidence');
   btn.type='button';btn.disabled=already;
   btn.addEventListener('click',()=>addEvidence(s,p));
   row.append(btn);holder.append(row);
 }
 const more=get('cfp-show-more');more.hidden=shown>=meaningful.length;
 if(!more.hidden)more.textContent='Show '+Math.min(12,meaningful.length-shown)+' more paragraphs ('+(meaningful.length-shown)+' remaining)';
 get('cfp-source-notes').textContent='Preserved '+meaningful.length+' readable source paragraphs in '+s.id+'. Original formatting was flattened; image binaries are not contained in this page.';
}
function addEvidence(s,p){
 const key=s.id+':'+p.p;
 if(state.evidence.some(x=>x.key===key))return;
 if(state.evidence.length>=8){get('cfp-feedback').textContent='Up to eight evidence anchors per candidate card. Remove an anchor to add another.';return;}
 const quote=p.text.slice(0,1800);
 const anchor={key,message_id:s.id,source_paragraph:p.p,quote,quoted_characters:quote.length,full_paragraph_characters:p.text.length,excerpt_truncated:p.text.length>quote.length};
 state.evidence.push(anchor);
 persist();renderPins();renderMessage();
 get('cfp-feedback').textContent='Source evidence anchored: '+locate(s,p)+'. No interpretation or qualification was assigned.';
}
function renderPins(){
 const el=get('cfp-evidence');el.replaceChildren();
 get('cfp-pin-count').textContent=state.evidence.length+' anchored passages';
 for(const e of state.evidence){
  const row=make('div','cfp-pin');
  row.append(make('small','',e.message_id+' · source paragraph '+e.source_paragraph+(e.excerpt_truncated?' · partial excerpt':'')));
  row.append(make('p','',e.quote.slice(0,240)+(e.quote.length>240?'…':'')));
  const b=make('button','secondary','Remove anchor');b.type='button';
  b.addEventListener('click',()=>{state.evidence=state.evidence.filter(x=>x.key!==e.key);state.card=null;persist();renderPins();renderMessage();renderOutput();});
  row.append(b);el.append(row);
 }
 if(!state.evidence.length)el.append(make('p','cfp-note','No evidence anchors selected. Open a preserved message and tap “Use this as evidence.”'));
}
function currentForm(){
 return {matter:get('cfp-matter').value.trim(),interpretation:get('cfp-interpretation').value.trim(),purpose:get('cfp-purpose').value,decision:get('cfp-decision').value};
}
function buildCard(){
 const f=currentForm();
 if(f.matter.length<8){get('cfp-feedback').textContent='Describe a specific matter to explore (at least eight characters).';get('cfp-matter').focus();return;}
 if(!state.evidence.length){get('cfp-feedback').textContent='Select at least one source paragraph first; a candidate Signal needs a traceable evidence anchor.';return;}
 if(f.matter.length>700||f.interpretation.length>900){get('cfp-feedback').textContent='Please shorten the matter or interpretation field.';return;}
 state={...state,...f,card:{
  schema:'proam.athena.source-backed-candidate-card/v0.3',
  type:'HUMAN_AUTHORED_LOCAL_CANDIDATE',
  created_at:new Date().toISOString(),
  source_title:source.title,
  source_type:'CHATGPT_EXTRACT_THREAD_V4',
  source_document_url:source.source_document.url,
  source_manifest_url:source.manifest.url,
  source_revision_id:rev,
  coverage:'PARTIAL',
  preservation:'VERIFIED_FOR_IDENTIFIED_DRIVE_FILES',
  original_message_range:'M01–M10',
  evidence:state.evidence.map(x=>({...x})),
  candidate_signal:{human_selected_matter:f.matter,interpretation:f.interpretation||null,interpretation_status:f.interpretation?'HUMAN_CANDIDATE':'NOT_EVALUATED',purpose:f.purpose,decision_candidate:f.decision},
  qualification:{semantic:'NOT_INDEPENDENTLY_QUALIFIED',AQJ:'NOT_EVALUATED',human_value:'NOT_EVALUATED'},
  authority:{notebook_create:false,notebook_import:false,finalizer:false,publication:false,thinking_graph_promotion:false},
  operations:[],thinking_graph:'NOT_CONNECTED',
  next_gate:'Read-only NotebookLM account/adapter and exact-source identity preflight, separately authorized if requested',
  caveat:'Preserved source with PARTIAL source coverage; not a Recognition Package, verified model output, editorial approval or authorized action.'
 }};
 persist();renderOutput();
 get('cfp-feedback').textContent='Candidate continuity card created in this browser tab. Source and evidence are linked; no agent or external operation ran.';
}
function renderOutput(){
 const card=state.card,box=get('cfp-output'),actions=get('cfp-export-actions');
 box.replaceChildren();
 if(!card){box.append(make('p','cfp-note','Choose a matter and one or more source passages, then prepare a candidate continuity card.'));actions.hidden=true;return}
 const title=make('strong','',card.candidate_signal.human_selected_matter);box.append(title);
 box.append(make('p','cfp-note',card.evidence.length+' exact source anchors · Source coverage PARTIAL · Understanding not independently qualified'));
 const lines=[
 'Source: '+card.source_title+' · '+card.original_message_range,
 'Human-selected matter: '+card.candidate_signal.human_selected_matter,
 'Purpose: '+card.candidate_signal.purpose+' · Decision candidate: '+card.candidate_signal.decision_candidate,
 'Evidence: '+card.evidence.map(x=>x.message_id+':p'+x.source_paragraph).join(', '),
 'Next gated operation: '+card.next_gate,
 'No Finalizer or NotebookLM operation executed.'
 ];box.append(make('pre','',lines.join('\n')));
 actions.hidden=false;
}
function download(name,data){
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function preparePreflight(){
 state.preflight={
  schema:'proam.athena.notebooklm-readonly-preflight-request/v0.1',
  status:'CANDIDATE_REQUEST_ONLY',
  source_title:source.title,
  exact_extract_document:source.source_document.url,
  exact_manifest:source.manifest.url,
  original_destination_intent:source.notebooklm.route_intent,
  notebook_account:'NOT_VERIFIED',
  adapter_readiness:'HOLD',
  operations_performed:[],
  authorized_writes:[],
  requested_check:'READ_ONLY_NOTEBOOK_ACCOUNT_ADAPTER_AND_DESTINATION_IDENTITY_PREFLIGHT',
  subsequent_write_gate:'Notebook creation and source import require separate exact human authorization; no action may occur from this local card',
  source_coverage:'PARTIAL'
 };
 persist();
 const el=get('cfp-preflight-output');el.hidden=false;el.textContent=
  'Read-only preflight request prepared locally.\nDestination intent: CREATE_NEW_NOTEBOOK\nCurrent status: HOLD\nNo notebook created or sources imported.\nUse “Export preflight request” to carry this evidence to an authorized operator.';
 get('cfp-preflight-export').disabled=false;
}
get('cfp-search').addEventListener('input',e=>{filter=e.target.value||'';renderList()});
get('cfp-show-more').addEventListener('click',()=>{shown+=12;renderMessage()});
get('cfp-materialize').addEventListener('click',buildCard);
get('cfp-export').addEventListener('click',()=>{if(state.card)download('CFP_source-backed_continuity_candidate_v0.3.json',state.card)});
get('cfp-copy').addEventListener('click',async()=>{
 if(!state.card)return;
 try{await navigator.clipboard.writeText(JSON.stringify(state.card,null,2));get('cfp-feedback').textContent='Candidate card JSON copied.'}
 catch(_){get('cfp-feedback').textContent='Clipboard permission unavailable; use Export JSON instead.'}
});
get('cfp-preflight').addEventListener('click',preparePreflight);
get('cfp-preflight-export').addEventListener('click',()=>{if(state.preflight)download('CFP_NotebookLM_READ_ONLY_preflight_request.json',state.preflight)});
get('cfp-clear').addEventListener('click',()=>{
 state.evidence=[];state.card=null;state.preflight=null;state.matter='';state.interpretation='';state.purpose='UNDECIDED';state.decision='UNDECIDED';
 ['cfp-matter','cfp-interpretation'].forEach(id=>get(id).value='');
 get('cfp-purpose').value='UNDECIDED';get('cfp-decision').value='UNDECIDED';
 get('cfp-preflight-output').hidden=true;get('cfp-preflight-export').disabled=true;
 persist();renderPins();renderMessage();renderOutput();
 get('cfp-feedback').textContent='Local working selections cleared. The preserved Source remains unchanged.';
});
get('cfp-matter').value=state.matter||'';
get('cfp-interpretation').value=state.interpretation||'';
get('cfp-purpose').value=state.purpose||'UNDECIDED';
get('cfp-decision').value=state.decision||'UNDECIDED';
get('cfp-preflight-output').hidden=!state.preflight;
get('cfp-preflight-export').disabled=!state.preflight;
if(state.preflight)get('cfp-preflight-output').textContent='Read-only preflight request previously prepared locally. No external action occurred.';
get('cfp-status').textContent='Real Extract text loaded from Alpha-approved public snapshot · M01–M10 · '+source.source_sections.reduce((n,s)=>n+s.paragraphs.length,0)+' source paragraphs.';
renderList();renderMessage();renderPins();renderOutput();
})();
