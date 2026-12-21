(function(){
'use strict';
/* Live tracker mirror of RTS v0.3.0. This is intentionally READ ONLY.
   Browser-local checkpoint pilot remains unchanged and independent. */
var $=function(id){return document.getElementById(id);};
var panel=$('rtsTrackerMirror');if(!panel)return;
var selected=null,source='loading',checked='',mode='tracker',records=[];
var stages=[
  ['OPPORTUNITY_PRESENTED','Opportunity / JD presented'],
  ['QUALIFIED_TO_WORK','Qualified to work'],
  ['ALIGNMENT_REVIEWED','Alignment reviewed'],
  ['RESUME_PRESENTED','Resume presented'],
  ['RESUME_VERIFIED','Resume verified'],
  ['READY_TO_SUBMIT','Ready to submit'],
  ['SUBMISSION_VERIFIED','Submission verified'],
  ['OUTCOME_OBSERVED','Outcome observed']
];
// Static Lucide outline glyphs. Decorative only; accessible step text and state remain visible.
var stageGlyphs={
 OPPORTUNITY_PRESENTED:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
 QUALIFIED_TO_WORK:'<path d="M4 12.5 9 17l11-11"/><circle cx="12" cy="12" r="10"/>',
 ALIGNMENT_REVIEWED:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><path d="m9 14 2 2 4-4"/>',
 RESUME_PRESENTED:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="12" cy="13" r="2"/><path d="M9 19a3 3 0 0 1 6 0"/>',
 RESUME_VERIFIED:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
 READY_TO_SUBMIT:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
 SUBMISSION_VERIFIED:'<path d="M4 2v20l4-2 4 2 4-2 4 2V2l-4 2-4-2-4 2-4-2Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/>',
 OUTCOME_OBSERVED:'<path d="M4 22V4"/><path d="M4 4c4-4 8 4 12 0v12c-4 4-8-4-12 0"/>'
};
function stageIcon(name){
 var icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('fill','none');
 icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.8');
 icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');
 icon.setAttribute('aria-hidden','true');icon.setAttribute('focusable','false');
 icon.classList.add('tm-lucide');icon.innerHTML=stageGlyphs[name]||stageGlyphs.OPPORTUNITY_PRESENTED;
 return icon;
}
function str(x){return x==null?'':String(x).trim();}
function token(s){return str(s).toLowerCase().replace(/[^a-z0-9]+/g,' ');}
function ownerReported(x){return /user.reported.submitted/i.test(str(x.application));}
function fromSource(x){return Boolean(x&&x.company&&x.role);}
function receiptVerified(x){
 var evidence=window.__RTS_EVIDENCE_STATUS__;
 return !!(evidence&&evidence.submissionVerified(x));
}
function put(id,text){var e=$(id);if(e)e.textContent=str(text);}
function statusClass(kind){return kind==='accepted'?'tm-accepted':kind==='recorded'?'tm-recorded':kind==='history'?'tm-history':kind==='reported'?'tm-reported':kind==='hold'?'tm-hold':'tm-unknown';}
function make(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=str(text);if(cls)e.className=cls;return e;}
function safe(href){var raw=str(href);if(!/^https:\/\//i.test(raw))return null;try{var u=new URL(raw);return u.protocol==='https:'?u.href:null;}catch(e){return null;}}
function link(label,url,extra){
 var a=make('a',label);a.href=safe(url)||(/^\.\//.test(str(url))?url:'#');a.target='_blank';a.rel='noopener noreferrer';
 if(extra)a.append(make('small',extra));return a;
}
function evidenceStages(r){
 var huma=r.requisition==='R-425570',blocked=/blocked/i.test(r.package)||/unresolved/i.test(r.company);
 var out=stages.map(function(p){return {key:p[0],name:p[1],kind:'unknown',note:'No checkpoint acceptance documented'};});
 function mark(i,k,n){out[i].kind=k;out[i].note=n;}
 if(!blocked && (r.sourceUrl||r.qualified))mark(0,huma?'accepted':'recorded',huma?'Checkpoint 1 acceptance reported in original pilot thread':'Opportunity source or historical qualification recorded');
 if(!blocked && /qualified|in preparation|ready|submitted/i.test(r.lifecycle))mark(1,huma?'accepted':'recorded',huma?'Checkpoint 2 accepted at 11:03 AM EST (user-reported)':'Tracker records qualified work; acceptance time not established');
 if(window.__RTS_EVIDENCE_STATUS__&&window.__RTS_EVIDENCE_STATUS__.alignmentAccepted(r.alignment))
  mark(2,'accepted','Candidate accepted alignment; exact acceptance time and separate continuity feedback are not measured');
 else if(/historical alignment completed/i.test(r.alignment))mark(2,'history','Historical alignment mentioned; checkpoint acceptance not independently established');
 if(/checkpoint 4.{0,150}accepted/i.test(r.resumeState))
    mark(3,'accepted',huma?'Draft review accepted at 11:46 AM EST; first presentation time NOT_MEASURED':'Candidate accepted the presented resume; exact acceptance time NOT_MEASURED');
 else if(r.resumeUrl||r.archives&&r.archives.length)mark(3,'recorded','Derived resume file preserved; acceptance not established');
 if(/checkpoint 5.{0,75}accepted/i.test(r.resumeState))
    mark(4,'accepted',huma?'Human resume verification accepted; historical 12:23 PM inferred from context':'Candidate explicitly accepted resume PDF v0.4.2 with Skills; review time NOT_MEASURED');
 if(huma&&/not authorized/i.test(r.authorization))mark(5,'hold','Checkpoint 6 on HOLD; v3 PDF font QA failed and prior ATS application check remains unresolved');
 else if(!huma&&receiptVerified(r)&&/not authorized/i.test(r.authorization))
    mark(5,'hold','Separate CP6 readiness authorization was not documented before the candidate submitted directly; retain historical evidence gap');
 else if(/^authorized|^ready to submit|\bready_to_submit\b/i.test(r.authorization))mark(5,'accepted','Readiness authorization recorded in tracker');
 if(receiptVerified(r))mark(6,'accepted',r.requisition==='R26025132'?'Workday submission confirmation and Active/Pending application screenshots preserved; submitted 2026-12-04; no receipt ID shown':'External receipt verification recorded; reference available only if provided');
 else if(ownerReported(r))mark(6,'reported','Candidate reports submitted; exact receipt/date/channel not independently verified');
 if(r.outcome&&!/open|unknown|not verified/i.test(r.outcome))mark(7,'recorded','An outcome is recorded in tracker; inspect source for provenance');
 if(blocked)mark(1,'hold','Recruiter/client identity unresolved; export and placement remain blocked');
 return out;
}
function stateLabel(kind){return {accepted:'Accepted',recorded:'Recorded',history:'Historical',reported:'Owner report',hold:'HOLD',unknown:'Not verified'}[kind]||'Not verified';}
function sourceName(){return source==='live'?'LIVE GOOGLE SHEET':source==='snapshot'?'DATED SNAPSHOT':'TRACKER LOADING';}
function render(){
 if(mode!=='tracker')return;
 var gallery=window.__RTS_GALLERY_READ_ONLY__,selector=$('tmRecordSelect');
 selector.replaceChildren();
 records.forEach(function(x){var o=make('option',x.company+' — '+x.role+(x.requisition?' · '+x.requisition:''));o.value=x.requisition||x.company+'|'+x.role;selector.append(o);});
 var pathTarget=$('tmSelectedPath');pathTarget.replaceChildren();
 if(!fromSource(selected)){
  selector.append(make('option','No opportunities match the filters'));selector.disabled=true;
  pathTarget.textContent='No opportunity selected';put('tmPathDetail','Change or clear filters to select an opportunity.');panel.hidden=true;return;
 }
 selector.disabled=false;panel.hidden=false;
 if(gallery){var path=gallery.pathOf(selected);pathTarget.append(gallery.pathBadge(selected));put('tmPathDetail',path.detail);}
 var r=selected,c=window.__RTS_EVIDENCE_STATUS__?.careerWorkflow(r),history=c?c.steps:evidenceStages(r),count=history.filter(function(x){return ['accepted','recorded','history'].includes(x.kind);}).length;
 put('tmTitle',r.company+' — '+r.role+(r.requisition?' · '+r.requisition:''));
 put('tmSource',sourceName()+(checked?' · checked '+checked:''));
 panel.classList.toggle('tm-career',!!c);
 put('tmJourneyTitle',c?'02 · Career engagement journey':'02 · Checkpoint journey');
 put('tmProgress',count+' / '+history.length);put('tmProgressHint','Stage evidence, not necessarily eight accepted decisions');
 var huma=r.requisition==='R-425570';
 put('tmTrust',huma?'4 / 4':'—');put('tmTrustHint',huma?'YES in four documented checkpoint feedback responses':'Not measured in tracker');
 put('tmContinuity',huma?'4 / 4':'—');put('tmContinuityHint',huma?'YES in four documented checkpoint feedback responses':'Not measured in tracker');
 put('tmImpact','—');put('tmImpactHint','No verified active effort or time savings');
 // Display the next human decision, without implying the local checkpoint clock was started.
 var resumeReviewDue=history[2].kind==='accepted' && history[3].kind==='recorded' && history[4].kind==='unknown';
 put('tmCurrent',c?c.next:receiptVerified(r)?'CP7 · SUBMISSION VERIFIED':huma?'CP6 · HOLD':/blocked/i.test(r.package)?'HOLD · Identity':resumeReviewDue?'CP5 · RESUME REVIEW':'Read tracker');
 put('tmCurrentDetail',c?c.path+' · '+c.qualification+' · '+c.application:receiptVerified(r)?
   (r.requisition==='R26025132'?'UPS Workday submitted December 4, 2026; ATS listing Pending. CP5 PDF-only acceptance recorded; CP6 earlier approval not independently captured.':'External employer acknowledgement verified; earlier readiness evidence remains separate'):
   huma?'PDF typography and Workday prior-submission evidence pending':resumeReviewDue?'Alignment accepted and working resume recorded; factual/presentation verification pending. Elapsed time NOT_MEASURED.':'No actual checkpoint interval measurement grounded');
 ['tmCycle','tmSubmissionElapsed','tmReviewElapsed'].forEach(function(id){put(id,'Not measured');});
 put('tmNotes','Google Sheet is the navigation/state source. Historical and user-reported events do not automatically establish verified checkpoint acceptance or elapsed-time measurements.');
 var list=$('tmStages');list.replaceChildren();
 history.forEach(function(s,i){
  var li=make('li',null,'tm-step '+statusClass(s.kind));
  li.append(make('span',String(i+1),'tm-number'));
  var b=make('div',null,'tm-step-content'),head=make('div',null,'tm-step-heading');
  head.append(stageIcon(s.key),make('strong',s.name),make('span',stateLabel(s.kind),'tm-marker'));
  b.append(head,make('p',s.note));li.append(b);list.append(li);
 });
 var desc=$('tmReview');desc.replaceChildren();
 var upsSubmitted=r.requisition==='R26025132'&&receiptVerified(r);
 var heading=make('h3',c?'Decision & evidence':huma?'Checkpoint 6 — readiness reconciliation':upsSubmitted?'Workday submission — Pending':'Current tracker disposition');desc.append(heading);
 desc.append(make('p',c?c.next:huma?'Verified v3 DOCX is preserved; the exported PDF has a recorded font substitution. The four-year AI production experience risk and Workday prior-application check remain open.':
   upsSubmitted?'Workday acknowledges the UPS application as submitted and displays it under Active Applications with status Pending. The candidate accepted the Skills PDF v0.4.2; the exact uploaded attachment checksum and any separate CP6 pre-submit approval are not established.':
   'The tracker contains a historical opportunity package. This read-only view cannot infer missing checkpoint approvals, application receipts, or outcomes.','small muted'));
 var info=make('dl',null,'tm-facts');
 (c?[[ 'Workflow path',c.path ],['Qualification',c.qualification],['Application',c.application],['Submission date',r.submissionDate||'Not recorded'],['ATS',r.atsUsed||'Not recorded'],['Outcome',r.outcome||'Not observed']]:[[ 'Lifecycle',r.lifecycle||'Not recorded' ],
 [ 'Authorization',r.authorization||'Not verified' ],
 [ 'Application',r.application||'Not verified' ],
 [ 'Submission',receiptVerified(r)?'VERIFIED'+(r.submissionDate?' · '+r.submissionDate:''):'NOT VERIFIED' ],
 [ 'ATS Used',r.atsUsed||'Not recorded' ],
 [ 'Outcome',r.outcome||'Not observed' ]]).forEach(function(pair){
  info.append(make('dt',pair[0]),make('dd',pair[1]));
 });desc.append(info);
 // Contract is selected once during candidate setup and inherited by opportunities.
 // This read-only view cannot record a new choice or imply CP5 verification.
 var prefTool=window.__RTS_PRESENTATION_PREF__;
 var pref=prefTool?prefTool.get(r.requisition||''):null;
 var effective=pref?(pref.label+' '+pref.version):'Not loaded';
 var contractPanel=make('section',null,'tm-presentation-pref');
 contractPanel.append(make('strong','Presentation contract · '+effective));
 contractPanel.append(make('p',(pref&&pref.scope==='OPPORTUNITY_OVERRIDE'?'Explicit opportunity override':'Inherited candidate default')+
   (pref&&pref.source==='live-register'?' · verified against RTS register':' · register refresh pending')+
   '. The same presentation contract applies before the document is rendered; content and evidence remain governed separately.','small muted'));
 if(!c&&history[4].kind!=='accepted'){
   contractPanel.append(make('p','At CP5: Do you want to KEEP '+effective+' or CHANGE to another contract? Reconfirm the selected visual output before Ready to Submit. No approval is recorded by displaying this prompt.','tm-pref-question'));
 }else if(!c){
   contractPanel.append(make('p','CP5 content verification alone does not establish presentation fidelity; confirm that the approved document matches its selected contract.','tm-pref-question'));
 }
 if(prefTool&&prefTool.registerUrl)contractPanel.append(link('Inspect recorded presentation preference',prefTool.registerUrl));
 if(!c||!c.closed&&!c.submitted)desc.append(contractPanel);
 if(ownerReported(r)&&!receiptVerified(r)){
  desc.append(make('p','Candidate statement: submitted. This is NOT yet independently verified placement evidence; exact submission date and channel remain unestablished.','tm-warning'));
 }
 if(huma&&receiptVerified(r)){desc.append(make('p','Workday submission is verified for R-425570. The earlier Checkpoint 6 HOLD / NOT AUTHORIZED state remains preserved rather than being retroactively rewritten.','tm-warning'));}
 if(upsSubmitted)desc.append(make('p','CP6 is a historical workflow evidence gap, not a claim that the candidate lacked authority to submit their own application. The cover letter and portfolio were not verified as Workday uploads; recruiter sharing is a separate pending action.','tm-warning'));
 else if(huma){desc.append(make('p','There is an unresolved difference between the earlier Checkpoint 6 HOLD and the owner’s later submission report. Do not infer authorization or submission timing from either record.','tm-warning'));}
 if(!c&&/blocked/i.test(r.package)){desc.append(make('p','BLOCKED — employer/client identity unresolved. No resume submission established.','tm-warning'));}
 var actions=make('div',null,'tm-actions');
 if(safe(r.folderUrl))actions.append(link('Canonical opportunity folder',r.folderUrl));
 if(safe(r.resumeUrl)&&!(r.company==='Advantage Tech'&&r.role==='Sr. AI Context Engineer'))
   actions.append(link(upsSubmitted?'Accepted Skills resume · PDF v0.4.2':'Tracker-linked resume',r.resumeUrl));
 if(upsSubmitted&&safe(r.receiptUrl))actions.append(link('Workday submission confirmation',r.receiptUrl));
 if(upsSubmitted&&safe(r.applicationUrl))actions.append(link('Workday My Applications · Pending screenshot',r.applicationUrl));
 if(upsSubmitted)actions.append(link('Workday account · track application','https://hcmportal.wd5.myworkdayjobs.com/en-US/Search/userHome'));
 if(source==='live' && r.requisition==='R26025132' && history[4].kind!=='accepted')
   actions.append(link('Interactive CP5 optional improvements','./optional-improvements.html?case=R26025132'));
 if(safe(r.employerAtsUrl)&&!(c&&c.closed))actions.append(link((c&&c.submitted?'View Employer ATS':'Open Employer ATS')+(r.atsUsed?' — '+r.atsUsed:''),r.employerAtsUrl));
 var c=r.requisition||r.role,caseUrl='./proof-of-work.html?case='+encodeURIComponent(c);
 if(!c)actions.append(link('Proof-of-work companion ↗',caseUrl));
 desc.append(actions);
 var select=$('tmRecordSelect');var choice=r.requisition||r.company+' — '+r.role;
 select.replaceChildren();
 records.forEach(function(x){var o=make('option',x.company+' — '+x.role+(x.requisition?' · '+x.requisition:''));o.value=x.requisition||x.company+'|'+x.role;select.append(o);});
 select.value=r.requisition||r.company+'|'+r.role;
}
function setMode(next){
 mode=next==='pilot'?'pilot':'tracker';
 $('rtsLocalCaseControls').hidden=mode!=='pilot';
 $('rtsLocalSummary').hidden=mode!=='pilot';
 $('rtsLocalTiming').hidden=mode!=='pilot';
 $('rtsLocalCheckpointPanels').hidden=mode!=='pilot';
 $('rtsLocalHistory').hidden=mode!=='pilot';
 panel.hidden=mode!=='tracker';
 $('rtsTrackerChooser').hidden=mode!=='tracker';
 $('rtsModeTracker').setAttribute('aria-pressed',String(mode==='tracker'));
 $('rtsModePilot').setAttribute('aria-pressed',String(mode==='pilot'));
 put('rtsWorkspacePrivacy',mode==='tracker'?'Read-only · Google Sheet':'Private to this browser');
 put('casehead',mode==='tracker'?'Selected opportunity · live tracker':'Local checkpoint measurement pilot');
 if(mode==='tracker')render();
}
$('rtsModeTracker').addEventListener('click',function(){setMode('tracker');});
$('rtsModePilot').addEventListener('click',function(){setMode('pilot');});
$('tmRecordSelect').addEventListener('change',function(e){
 var gallery=window.__RTS_GALLERY_READ_ONLY__;if(gallery)gallery.select(e.target.value);
});
window.addEventListener('rts:presentation-preference-updated',function(){if(mode==='tracker' && selected)render();});
window.addEventListener('rts:sheet-opportunity-selected',function(e){
 if(!e.detail)return;
 selected=e.detail.record;source=e.detail.source;checked=e.detail.checkedAt||'';
 var gallery=window.__RTS_GALLERY_READ_ONLY__;
 if(gallery)records=gallery.visible();
 render();
});
setMode('tracker');
var gallery=window.__RTS_GALLERY_READ_ONLY__;
if(gallery){selected=gallery.getCurrent();source=gallery.getSource();records=gallery.visible();render();}
})();
