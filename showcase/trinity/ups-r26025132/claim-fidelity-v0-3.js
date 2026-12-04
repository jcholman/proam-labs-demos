/* RTS Claim Fidelity v0.3 — candidate evidence qualification pilot.
 * The alignment chart's coverage states are NOT proof of candidate claims.
 * This public page stores nothing server-side. Candidate drafts require a governed
 * Master evidence reconciliation and explicit Alpha authorization.
 */
(function(){
'use strict';
var list={
 '01':{title:'IBM watsonx.governance support',qualifier:'UNSUPPORTED',label:'Unsupported exact-platform claim',
  source:'IBM InfoSphere governance evidence is related, but does not establish watsonx.governance operation.',
  prompt:'Did you personally administer IBM watsonx.governance? If not, leave the exact claim unsupported; describe distinct InfoSphere work separately.'},
 '02':{title:'AI intake, assessment and review',qualifier:'NEEDS_CONFIRMATION',label:'Needs candidate confirmation',
  source:'proAM governed pilot appears in the historical review; corporate model inventory ownership is not established.',
  prompt:'Which intake or assessment workflow did you personally implement? Was this pilot, prototype or production? Identify supporting records.'},
 '03':{title:'Workflows, forms and inventories',qualifier:'TRANSFERABLE',label:'Transferable evidence',
  source:'Candidate-reviewed SharePoint, PowerApps, Power BI and quality workflow history, not the exact UPS AI-platform workflow.',
  prompt:'Specify an exact workflow you configured, your role and the business result. Did you operate forms or inventories directly?'},
 '04':{title:'Records and data quality',qualifier:'SOURCE_SUPPORTED',label:'Source-supported candidate evidence',
  source:'Historical Master / Humana Consumer 360, Golden Record, identity, consent and data completeness accounts.',
  prompt:'Is there a distinct, previously omitted example of personally owned data-quality or record-governance work?'},
 '05':{title:'Issue coordination and escalation',qualifier:'TRANSFERABLE',label:'Transferable evidence',
  source:'Quality Database defect process, cross-functional ownership and issue coordination; ServiceNow expertise is not established.',
  prompt:'Describe a concrete issue-management system and escalation workflow you actually operated; name ServiceNow only if you used it.'},
 '06':{title:'Metrics and operational reporting',qualifier:'SOURCE_SUPPORTED',label:'Source-supported candidate evidence',
  source:'Historical Master / Humana BI, Power BI, Azure Synapse, accuracy and capacity reporting evidence.',
  prompt:'What additional report, metric, scope or operational decision did you personally own? Use measured results only if evidenced.'},
 '07':{title:'Training and user enablement',qualifier:'TRANSFERABLE',label:'Transferable evidence',
  source:'Candidate history of clinical onboarding, reporting adoption and stakeholder enablement.',
  prompt:'Describe a training session or enablement initiative, the audience, your role and any verifiable impact.'},
 '08':{title:'Process improvement',qualifier:'SOURCE_SUPPORTED',label:'Source-supported candidate evidence',
  source:'Historical Master reported cycle-time and quality/adherence improvements; externally certified figures are not assumed.',
  prompt:'Do you have another distinct documented process outcome? Name the source and do not round or invent metrics.'},
 '09':{title:'AI lifecycle and governance frameworks',qualifier:'NEEDS_CONFIRMATION',label:'Needs candidate confirmation',
  source:'Purdue applied GenAI specialization and proAM governance research/pilot; enterprise production implementation not established.',
  prompt:'Which framework or model-lifecycle review have you actually applied, and at what maturity? Separate coursework, prototype and production.'},
 '10':{title:'Communication and organization',qualifier:'SOURCE_SUPPORTED',label:'Source-supported candidate evidence',
  source:'Historical Master / technical product ownership, BI team leadership and stakeholder coordination.',
  prompt:'Name a specific cross-functional situation where your communication or coordination changed the outcome.'}
};
var types={
 SOURCE_SUPPORTED:{text:'SOURCE-SUPPORTED · qualified candidate source',cls:'supported'},
 TRANSFERABLE:{text:'TRANSFERABLE · related capability, not direct claim',cls:'transferable'},
 NEEDS_CONFIRMATION:{text:'NEEDS CONFIRMATION · invite candidate evidence',cls:'confirm'},
 UNSUPPORTED:{text:'UNSUPPORTED · exclude exact claim until evidence changes',cls:'unsupported'}
};
var $=function(id){return document.getElementById(id);};
var selectedId='',draft=null;
function make(tag,txt,klass){
 var e=document.createElement(tag);
 if(txt!==undefined&&txt!==null)e.textContent=txt;
 if(klass)e.className=klass;
 return e;
}
function invalidate(){
 draft=null;
 $('claim-download').disabled=true;
 $('claim-copy').disabled=true;
 $('claim-output').hidden=true;
 $('claim-message').textContent='';
}
function bindCard(card){
 var kind=card.querySelector('.kind');
 if(!kind)return;
 var match=/·\s*(\d{2})/.exec(kind.textContent||'');
 if(!match)return;
 var id=match[1],r=list[id];
 if(!r||card.querySelector('.fidelity'))return;
 card.dataset.requirementId=id;
 var area=make('div',null,'fidelity');
 var tag=make('span',types[r.qualifier].text,'fidelity-label '+types[r.qualifier].cls);
 var source=make('span','Evidence basis: '+r.source,'fidelity-source');
 var btn=make('button',r.qualifier==='NEEDS_CONFIRMATION'?'I have more experience to add':'Add or clarify my evidence','evidence-propose');
 btn.type='button';btn.setAttribute('aria-label','Propose candidate evidence for requirement '+id+' '+r.title);
 btn.addEventListener('click',function(){
  $('claim-requirement').value=id;
  updatePrompt();
  document.querySelector('#claim-fidelity').scrollIntoView({behavior:'smooth',block:'start'});
  $('claim-context').focus();
 });
 area.append(tag,source,btn);card.append(area);
}
function updatePrompt(){
 selectedId=$('claim-requirement').value;
 var x=list[selectedId];
 $('candidate-prompt').textContent=x?selectedId+' · '+x.title+' — '+x.prompt:'Select a requirement to prepare an evidence candidate.';
 invalidate();
}
function readCandidate(){
 var form=$('candidate-evidence');
 if(!form.reportValidity())return null;
 var id=$('claim-requirement').value,rec=list[id];
 var context=$('claim-context').value.trim(),action=$('claim-action').value.trim(),confirmed=$('claim-affirm').checked;
 if(!rec||!confirmed||context.length<3||action.length<20){
  $('claim-message').textContent='Choose a requirement and describe real personal experience (at least 20 characters), including context and attestation.';
  return null;
 }
 var source=$('claim-source').value.trim();
 return {
  schema:'rts.alignment.candidate-evidence-proposal.v0.1',
  disposition:'CANDIDATE_DRAFT_PENDING_EVIDENCE_QA',
  opportunity:{employer:'UPS',requisition:'R26025132',snapshot:'historical-alignment-v0.2',enhancement:'claim-fidelity-v0.3'},
  requirement:{id:id,name:rec.title,prior_coverage:findPriorCoverage(id),current_qualifier:rec.qualifier},
  candidate_observation:{context:context,dates:$('claim-dates').value.trim(),maturity:$('claim-maturity').value,
   personally_performed:action,outcome:$('claim-outcome').value.trim(),
   evidence_source:source||'CANDIDATE_SELF_ATTESTED_SOURCE_DETAILS_PENDING',
   attested_actual_experience:true},
  qualification_workflow:['REVIEW_SOURCE','VERIFY_SCOPE_DATES_TOOLS_AND_OUTCOMES','RECONCILE_WITH_CURRENT_MASTER',
    'CHECK_DUPLICATED_OUTCOMES','PREPARE_EXACT_MASTER_CHANGE','ALPHA_ACCEPT_OR_DECLINE','RERUN_ALIGNMENT'],
  master_changed:false,alignment_changed:false,resume_changed:false,employer_submission_changed:false,
  client_observed_at_unverified:new Date().toISOString()
 };
}
function findPriorCoverage(id){
 var card=document.querySelector('[data-requirement-id="'+id+'"]');
 return card?card.getAttribute('data-kind')||'UNKNOWN':'UNKNOWN';
}
function summary(x){
 return 'Requirement '+x.requirement.id+' ('+x.requirement.current_qualifier+'): '+x.requirement.name+
 '. Candidate example: '+x.candidate_observation.context+' — '+x.candidate_observation.personally_performed+
 '. Source: '+x.candidate_observation.evidence_source+
 '. Status: CANDIDATE DRAFT ONLY; requires source and Master QA before any publication.';
}
function download(x){
 var b=new Blob([JSON.stringify(x,null,2)+'\n'],{type:'application/json'});
 var u=URL.createObjectURL(b),a=document.createElement('a');
 a.href=u;a.download='RTS_UPS_R26025132_Requirement_'+x.requirement.id+'_Master_Evidence_CANDIDATE.json';
 document.body.append(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(u);},2500);
}
var nodes=Array.from(document.querySelectorAll('.req[data-kind]'));
nodes.forEach(bindCard);
var select=$('claim-requirement');
Object.keys(list).sort().forEach(function(id){
 var opt=make('option',id+' · '+list[id].title+(list[id].qualifier==='NEEDS_CONFIRMATION'?' · REVIEW FIRST':''));
 opt.value=id;select.append(opt);
});
select.addEventListener('change',updatePrompt);
['claim-context','claim-dates','claim-maturity','claim-action','claim-outcome','claim-source','claim-affirm'].forEach(function(id){
 $(id).addEventListener('input',invalidate);$(id).addEventListener('change',invalidate);
});
$('candidate-evidence').addEventListener('submit',function(e){e.preventDefault();});
$('claim-prepare').addEventListener('click',function(){
 var x=readCandidate();
 if(!x)return;
 draft=x;
 $('claim-output').hidden=false;
 $('claim-preview').textContent=summary(x);
 $('claim-message').textContent='Candidate evidence draft prepared in this browser session; it has not been written to the Master or RTS register.';
 $('claim-download').disabled=false;$('claim-copy').disabled=false;
});
$('claim-download').addEventListener('click',function(){if(draft)download(draft);});
$('claim-copy').addEventListener('click',async function(){
 if(!draft)return;
 try{
  await navigator.clipboard.writeText(JSON.stringify(draft,null,2));
  $('claim-message').textContent='Copied evidence candidate. Paste it into your private RTS review conversation for source qualification and Master-change approval.';
 }catch(e){
  $('claim-message').textContent='Clipboard unavailable. Download the JSON candidate instead.';
 }
});
$('claim-clear').addEventListener('click',function(){
 $('candidate-evidence').reset();selectedId='';invalidate();
 $('candidate-prompt').textContent='Select a requirement to prepare an evidence candidate.';
});
window.__RTS_CLAIM_FIDELITY__=Object.freeze({
 version:'0.3',requirementCount:Object.keys(list).length,readOnly:true,canWriteMaster:false,
 qualifierCounts:Object.keys(list).reduce(function(acc,id){var q=list[id].qualifier;acc[q]=(acc[q]||0)+1;return acc;},{})
});
})();
