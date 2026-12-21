/* RTS v0.3 shared evidence-state recognition
 * Read-only parser for governed tracker records. No milestone writes.
 * Loaded before gallery and tracker workspace to prevent conflicting status labels.
 */
(function(){
 'use strict';
 function str(x){return x==null?'':String(x).trim();}
 function httpsUrl(url){
   var raw=str(url);
   if(!/^https:\/\//i.test(raw))return false;
   try{return new URL(raw).protocol==='https:';}catch(e){return false;}
 }
 function alignmentAccepted(record){
   var s=str(record);
   return /^CP3 ALIGNMENT_REVIEWED\s*[—:-]\s*CANDIDATE ACCEPTED\b/i.test(s) ||
          /\bcheckpoint\s*3\b[\s:—-]*accepted\b/i.test(s);
 }
 function submissionVerified(record){
   if(!record)return false;
   var s=str(record.application);
   // Explicit dated verification or an affirmative receipt state with valid URL.
   // Negative or qualified phrases ("NOT VERIFIED", "RECEIPT NOT VERIFIED") are never enough.
   return (/^verified$/i.test(s)&&!!str(record.submissionDate)) ||
          (httpsUrl(record.receiptUrl)&&/^(verified|submission verified|receipt verified)$/i.test(s));
 }
 // Register-backed records use the ten-step engagement view; legacy records retain their
 // original checkpoint semantics. Explicit route markers outrank descriptive notes.
 function careerWorkflow(r){
   if(!r)return null;
   var provenance=str(r.activityBasis), notes=str(r.notes), lifecycle=str(r.lifecycle),
       alignment=str(r.alignment), resume=str(r.resumeState), auth=str(r.authorization);
   if(!/^Opportunity Register\b/i.test(provenance))return null;
   var closed=/^closed$/i.test(lifecycle), submitted=submissionVerified(r),
       reported=/user.reported.submitted/i.test(str(r.application)),
       prepared=/^prepared\b/i.test(resume), generic=/^generic trinity\b/i.test(resume),
       hold=/\bhold\b/i.test(alignment), aligned=alignmentAccepted(alignment),
       ready=/^(authorized|ready to submit)(?:\b|$)/i.test(auth),
       prepOnly=/preparation.only authorization/i.test(notes),
       marker=(provenance.match(/\bRTS_PATH=(FULL|EXPEDITED|LEGACY|UNSELECTED)\b/i)||[])[1],
       route=marker?marker.toUpperCase():generic?'EXPEDITED':
         /direct human submission|human quick apply/i.test(notes)&&submitted?'EXPEDITED':
         prepOnly?'FULL':'UNSELECTED';
   if(route==='LEGACY')return null;
   var path=route==='FULL'?'Full qualification':route==='EXPEDITED'?
     (generic?'Expedited · Quick Apply':'Expedited · human review'):'Path not selected';
   var qualification=closed?'Closed':aligned?'Alignment accepted':hold?'Qualification in progress':'Qualification not established';
   var application=submitted?'Submission verified':reported?'Reported · receipt pending':closed?'Not submitted':'Not submitted';
   var next=closed?'Preserve closure; renew only on a new live signal':
      submitted?'Track employer response; reconcile outstanding qualification evidence':
      reported?'Verify the employer acknowledgement; do not reapply':
      /ATS unavailable/i.test(notes)?'Revalidate employer posting / ATS; continue qualification':
      hold?'Resolve mutual alignment and remaining QA; no submission authorization':
      ready?'Review actual application before Alpha submits':'Complete qualification and confirm the appropriate resume';
   if(submitted&&aligned)next='Track employer response; reconcile any remaining application evidence';
   var steps=[
    ['OPPORTUNITY_PRESENTED','Capture opportunity'],
    ['OPPORTUNITY_PRESENTED','Validate source & currentness'],
    ['ALIGNMENT_REVIEWED','Mutual alignment assessment'],
    ['QUALIFIED_TO_WORK','Qualification / preparation decision'],
    ['RESUME_PRESENTED','Select Trinity expression'],
    ['RESUME_PRESENTED','Prepare resume package'],
    ['RESUME_VERIFIED','Resume QA & human review'],
    ['READY_TO_SUBMIT','Application review & authorization'],
    ['SUBMISSION_VERIFIED','Submission & receipt'],
    ['OUTCOME_OBSERVED','Outcome & renewal']
   ].map(function(p){return {key:p[0],name:p[1],kind:'unknown',note:'Not established in public tracker'}});
   function mark(i,k,n){steps[i].kind=k;steps[i].note=n;}
   mark(0,'recorded','Register identity and source recorded');
   if(closed)mark(1,'hold','Source unavailable; no application action');
   else if(/ATS unavailable/i.test(notes))mark(1,'hold','Employer ATS unavailable at last recorded attempt');
   else mark(1,'recorded','Source recorded; live availability requires renewal');
   if(aligned)mark(2,'accepted','Candidate accepted alignment');
   else if(hold)mark(2,'hold','Preliminary mutual assessment recorded; unresolved conditions remain');
   if(prepOnly)mark(3,'recorded','Preparation-only permission; not final qualification');
   else if(prepared||generic)mark(3,'recorded','Preparation occurred; formal qualification not established');
   if(prepared||generic)mark(4,'recorded',generic?'Generic Trinity expression used; exact final file not verified':'Trinity-based package prepared; final selection not independently verified');
   if(prepared||generic)mark(5,'recorded',generic?'Modified generic resume reported':'Package prepared; private files remain internal');
   if(/checkpoint 5.{0,75}accepted/i.test(resume))mark(6,'accepted','Resume QA acceptance recorded');
   else if(prepared||generic)mark(6,'hold',generic?'Final modified resume QA not established':'Preparation QA performed; formal release QA remains HOLD');
   if(ready)mark(7,'accepted','Readiness authorization recorded; Alpha alone submits');
   else if(submitted)mark(7,'unknown','Direct human submission; final form review and delegated readiness not established');
   else if(!closed)mark(7,'hold','No submission authorization recorded');
   if(submitted)mark(8,'accepted','Employer acknowledgement verified'+(str(r.atsUsed)?' · '+str(r.atsUsed):'')+'; receipt retained internally unless a public reference is recorded');
   else if(reported)mark(8,'reported','Owner report only; employer receipt not verified');
   else if(closed)mark(8,'unknown','No submission recorded; source closed');
   if(str(r.outcome)&&! /^(open|unknown|not verified|closed)/i.test(str(r.outcome)))mark(9,'recorded','Outcome recorded; inspect provenance');
   else if(closed)mark(9,'recorded','Closure recorded; renew only on changed source');
   return {path:path,route:route,qualification:qualification,application:application,next:next,steps:steps,closed:closed,submitted:submitted,hold:hold,prepOnly:prepOnly};
 }
 Object.defineProperty(window,'__RTS_EVIDENCE_STATUS__',{
   value:Object.freeze({alignmentAccepted:alignmentAccepted,submissionVerified:submissionVerified,careerWorkflow:careerWorkflow}),
   writable:false,configurable:false
 });
})();
