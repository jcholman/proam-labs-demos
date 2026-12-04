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
 Object.defineProperty(window,'__RTS_EVIDENCE_STATUS__',{
   value:Object.freeze({alignmentAccepted:alignmentAccepted,submissionVerified:submissionVerified}),
   writable:false,configurable:false
 });
})();