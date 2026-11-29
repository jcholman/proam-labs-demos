
'use strict';
(function(){
 const SESSION='proam.signalJourney.candidate.v0.1';
 const HANDOFF='proam.athena.posLiteV4.handoff.v0.1';
 const LEGACY='proam.posLiteV4.session.v0.1';
 const MAX_RECORDS=25,MAX_CHARS=3000;
 const $=id=>document.getElementById(id);
 const stages=[
  {name:'Signal',title:'What was actually observed?',description:'Preserve the person’s words, source, context and uncertainty separately from interpretation.',question:'What happened or what was expressed?',agents:'Aletheia · opening and recognition',boundary:'A recorded browser candidate is not a qualified external source or LAND event.'},
  {name:'Clarity',title:'What might it mean?',description:'Distinguish what is observed from candidate explanations and possible intentions.',question:'What is known, and what is merely inferred?',agents:'Aletheia + Andreas · candidate roles',boundary:'Interpretation is not confirmation; preserve competing hypotheses.'},
  {name:'Continuity',title:'What persists, changes or contradicts?',description:'Compare available revisions and observations over time. Deeper cross-thread lineage requires qualified Thinking Graph integration.',question:'What evidence repeats, and what has changed?',agents:'Andreas · synthesis and continuity',boundary:'Thinking Graph assimilation and longitudinal qualification remain on HOLD.'},
  {name:'Actionability',title:'What useful job might this perspective serve?',description:'Explore research, demonstration, publication, professional evidence, communication, composite purpose—or no action.',question:'What candidate expression would actually help?',agents:'Andreas + Athena · understanding to possibility',boundary:'Purpose classification is a candidate hypothesis, not a validated human objective.'},
  {name:'Decision Readiness',title:'Is the next step AQJ?',description:'Separate Actionable, Qualified and Justified. Review source confidence, permission, dependencies, rights and proportionality for this particular use.',question:'Is the evidence sufficient, and is the step authorized?',agents:'Athena + independent evaluation · candidate',boundary:'A recommendation is not a human decision; qualification is not authorization.'},
  {name:'Decision',title:'What does the human choose?',description:'WATCH, HOLD, ESCALATE, ACT, SHARE or BURY are options requiring context and a recorded human rationale.',question:'What choice is appropriate now—and why?',agents:'Human authority supported by Athena',boundary:'No decision is implied by viewing or selecting a stage.'},
  {name:'Action',title:'What was actually materialized and verified?',description:'Only separately authorized operations produce real artifacts, outcomes, independent readbacks and receipts.',question:'What was done, by whom, under what authority?',agents:'Authorized execution services; operator controls',boundary:'No external worker, agent, NotebookLM or Thinking Graph action exists in this preview.'}
 ];
 const roles={
  aletheia:{kind:'THE OPENING AGENT',title:'Recognition without presumption',description:'Preserve the reality of an observed signal. Give uncertainty room without assigning a purpose before it is understood.',boundary:'Role design only · no agent model invoked'},
  andreas:{kind:'THE UNDERSTANDING AGENT',title:'Ψ(u) · Understanding in context',description:'Develop candidate meaning, compare perspectives and continuity, and identify possible jobs for a Signal without presenting hypotheses as facts.',boundary:'Candidate contract and role · no independent understanding qualification'},
  athena:{kind:'WISDOM & INTEGRITY AGENT',title:'Materialize their intent—when justified',description:'Help a person make sense of tradeoffs, decide what matters and create the smallest inspectable expression. Human authority remains primary.',boundary:'Profile/Contract v0.1 source exists · candidate, not bound to a model'}
 };
 const purposes={research:'Research could become an investigation, evidence comparison or qualified brief.',demo:'A demonstration could materialize reproducible proof of capability with synthetic inputs.',publication:'Publication requires content provenance, review, rights and separate release approval.',professional:'A resume or portfolio expression requires real, attributable and qualification-scoped evidence.',communication:'A communication may help explain understanding, options or opportunities to a defined audience.',composite:'One Signal can produce multiple independently qualified perspective branches; no one branch automatically qualifies another.'};
 let state={records:[],selected:null,draftPurposes:[],purposeHistory:[],audit:[],viewStage:1,viewRole:'aletheia'};
 let draftSource='direct';let revisionOf=null;let view='signal';
 function freshId(){return (typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID():'local-'+Date.now()+'-'+Math.random().toString(16).slice(2)}
 function read(key){try{return JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){return null}}
 function write(){try{sessionStorage.setItem(SESSION,JSON.stringify(state));return true}catch(e){return false}}
 function audit(event,details={}){state.audit.push({event,at:new Date().toISOString(),...details});state.audit=state.audit.slice(-100)}
 function msg(id,text){$(id).textContent=text}
 function h(value){return typeof value==='string'?value:''}
 function load(){const saved=read(SESSION);if(saved&&Array.isArray(saved.records)){
   state.records=saved.records.filter(r=>r&&typeof r.id==='string'&&typeof r.text==='string'&&r.text.length<=MAX_CHARS).slice(-MAX_RECORDS);
   state.selected=state.records.some(r=>r.id===saved.selected)?saved.selected:null;
   state.draftPurposes=Array.isArray(saved.draftPurposes)?saved.draftPurposes.filter(p=>p in purposes):[];
   state.purposeHistory=Array.isArray(saved.purposeHistory)?saved.purposeHistory.slice(-30):[];
   state.audit=Array.isArray(saved.audit)?saved.audit.slice(-100):[];
   state.viewStage=Number.isInteger(saved.viewStage)&&saved.viewStage>=0&&saved.viewStage<=6?saved.viewStage:1;
   state.viewRole=saved.viewRole in roles?saved.viewRole:'aletheia';
 }
 const packet=read(HANDOFF);try{sessionStorage.removeItem(HANDOFF)}catch(e){}
 if(packet&&packet.schema==='proam.athena.poslite-handoff/v0.1'&&typeof packet.at==='number'&&Date.now()>=packet.at&&Date.now()-packet.at<15*60*1000&&typeof packet.text==='string'&&packet.text.length<=MAX_CHARS){$('signal-input').value=packet.text;draftSource=h(packet.source)||'athena-front-porch';msg('handoff-status','Observation received from Athena via a tab-local handoff. Review it before recording.');audit('front_porch_handoff_received',{source:draftSource,chars:packet.text.length});write()}
 else if(packet){msg('handoff-status','Invalid or expired Front Porch handoff ignored. No source was recorded.');}
 $('character-count').textContent=$('signal-input').value.length+' / 3000';
 }
 function selectedRecord(){return state.records.find(r=>r.id===state.selected)||null}
 function renderHistory(){const root=$('history-list');root.replaceChildren();const current=selectedRecord();
  $('history-count').textContent=state.records.length+' records';$('observations-metric').textContent=state.records.length;
  $('revise-signal').disabled=!current;
  if(!state.records.length){const p=document.createElement('p');p.className='hint';p.textContent='No tab-local candidates recorded.';root.append(p)}
  for(const r of [...state.records].reverse()){
   const b=document.createElement('button');b.className='history-item'+(state.selected===r.id?' active':'');b.type='button';
   const s=document.createElement('span');s.textContent=r.text.slice(0,100)+(r.text.length>100?'…':'');
   const small=document.createElement('small');small.textContent=(r.revises?'Revision · ':'Original · ')+new Date(r.at).toLocaleString();
   b.append(s,small);b.addEventListener('click',()=>{state.selected=r.id;write();renderHistory()});root.append(b);
  }
  msg('signal-id-label',current?'CANDIDATE '+current.id.slice(0,7).toUpperCase():'NO RECORD');
  msg('signal-source-label',current?'CANDIDATE · NOT QUALIFIED':'NOT VERIFIED');
 }
 function renderStage(){const st=stages[state.viewStage];msg('orbit-stage',st.name);msg('orbit-summary',st.title);msg('stage-number','STAGE '+(state.viewStage+1)+' · '+st.name.toUpperCase());msg('stage-name',st.title);msg('stage-description',st.description);msg('stage-question',st.question);msg('stage-agent',st.agents);msg('stage-boundary',st.boundary);document.querySelectorAll('[data-stage]').forEach(el=>{const active=Number(el.dataset.stage)===state.viewStage;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))})}
 function renderRole(){const r=roles[state.viewRole];msg('role-kind',r.kind);msg('role-heading',r.title);msg('role-description',r.description);msg('role-boundary',r.boundary);document.querySelectorAll('[data-role]').forEach(el=>{const active=el.dataset.role===state.viewRole;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))})}
 function renderPurpose(){document.querySelectorAll('[data-purpose]').forEach(el=>el.setAttribute('aria-pressed',String(state.draftPurposes.includes(el.dataset.purpose))));$('purpose-metric').textContent=state.draftPurposes.length;
  msg('purpose-summary',state.draftPurposes.length?state.draftPurposes.map(k=>purposes[k]).join(' '):'No purpose selected. It is acceptable to preserve a Signal without choosing an outcome.');}
 function switchView(next){view=next;document.querySelectorAll('[data-screen]').forEach(el=>el.classList.toggle('active-mobile',el.dataset.screen===next));document.querySelectorAll('[data-view]').forEach(el=>{let active=el.dataset.view===next;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});window.scrollTo(0,0)}
 function record(){const text=$('signal-input').value.trim();if(!text){msg('save-status','Enter a candidate observation first.');$('signal-input').focus();return;}if(text.length>MAX_CHARS){msg('save-status','Observation exceeds 3000-character limit.');return;}if(state.records.length>=MAX_RECORDS){msg('save-status','25-record limit reached. Export then clear your tab-local history to continue.');return;}
 const r={id:freshId(),text,at:new Date().toISOString(),source:draftSource,revises:revisionOf,qualification:'CANDIDATE_NOT_QUALIFIED',thinking_graph:'NOT_PERFORMED'};
 const old=JSON.stringify(state);state.records.push(r);state.selected=r.id;audit('local_candidate_recorded',{id:r.id,revisionOf});if(!write()){state=JSON.parse(old);msg('save-status','Browser storage was unavailable; candidate was not saved.');return;}
 revisionOf=null;draftSource='direct';renderHistory();msg('save-status','Candidate recorded in this tab only. No model, Drive or Thinking Graph execution.');}
 function exportJson(){const payload={schema:'proam-signal-journey-candidate-telemetry/v0.1',exported_at:new Date().toISOString(),authority:'HUMAN_REVIEW_REQUIRED',kind:'UNVERIFIED_LOCAL_SESSION',source_limitations:['Session tab only','Not a Thinking Graph record','No independent evaluator','No external backend receipt'],model_execution:'NOT_PERFORMED',thinking_graph:'HOLD_NOT_BOUND',stage_selection_is_qualification:false,data:{...state}};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='proam-signal-journey-candidate-session.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 $('signal-input').addEventListener('input',()=>msg('character-count',$('signal-input').value.length+' / 3000'));
 $('load-at01').addEventListener('click',()=>{$('signal-input').value="I have an idea for helping neighbors, but I don't know how to start.";draftSource='synthetic-at-01';revisionOf=null;$('signal-input').dispatchEvent(new Event('input'));msg('save-status','Synthetic AT-01 loaded. Not recorded, submitted or evaluated.')});
 $('record-signal').addEventListener('click',record);
 $('revise-signal').addEventListener('click',()=>{const r=selectedRecord();if(!r)return;revisionOf=r.id;draftSource='local-revision';$('signal-input').value=r.text;$('signal-input').dispatchEvent(new Event('input'));msg('save-status','Editing a proposed linked revision. Recording will create a new record and preserve the original.');switchView('signal');$('signal-input').focus()});
 $('import-prior').addEventListener('click',()=>{const old=read(LEGACY);if(!old||!Array.isArray(old.records)||!old.records.length){msg('save-status','No accessible POS-Lite v4 records in this tab. Nothing imported.');return;}const chosen=old.records.find(r=>r.id===old.selected)||old.records[old.records.length-1];if(!chosen||typeof chosen.text!=='string'||!chosen.text.trim()||chosen.text.length>MAX_CHARS){msg('save-status','No valid v4 source available for review.');return;}$('signal-input').value=chosen.text;$('signal-input').dispatchEvent(new Event('input'));draftSource='import-from-v4-preview';revisionOf=null;msg('save-status','Prior tab-local record placed in the editor for review. Click Record candidate to preserve a new copy; nothing was auto-imported.');});
 document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{state.viewStage=Number(b.dataset.stage);renderStage();write()}));
 document.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{state.viewRole=b.dataset.role;renderRole();write()}));
 document.querySelectorAll('[data-purpose]').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.purpose;state.draftPurposes=state.draftPurposes.includes(p)?state.draftPurposes.filter(x=>x!==p):[...state.draftPurposes,p];renderPurpose();msg('purpose-status','Draft selection only. Use Record selected candidates to keep a tab-local interpretation.');}));
 $('record-purpose').addEventListener('click',()=>{if(!state.draftPurposes.length){msg('purpose-status','No purposes selected. Preserving without a purpose is valid.');return;}const old=JSON.stringify(state);state.purposeHistory.push({at:new Date().toISOString(),signal_id:state.selected,labels:[...state.draftPurposes],qualification:'CANDIDATE_UNVERIFIED'});audit('candidate_purposes_recorded',{count:state.draftPurposes.length});if(!write()){state=JSON.parse(old);msg('purpose-status','Session storage unavailable, no candidate interpretation saved.');return;}msg('purpose-status','Candidate purposes saved within this browser tab, NOT qualified or confirmed by an agent.')});
 $('export').addEventListener('click',exportJson);
 $('clear').addEventListener('click',()=>{if(!window.confirm('Clear this candidate session in this tab? Export first if you need a copy.'))return;state={records:[],selected:null,draftPurposes:[],purposeHistory:[],audit:[],viewStage:1,viewRole:'aletheia'};revisionOf=null;try{sessionStorage.removeItem(SESSION)}catch(e){};$('signal-input').value='';$('signal-input').dispatchEvent(new Event('input'));renderHistory();renderStage();renderRole();renderPurpose();msg('save-status','Candidate session cleared from this tab.');});
 document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>switchView(el.dataset.view)));
 load();renderHistory();renderStage();renderRole();renderPurpose();switchView('signal');
})();

