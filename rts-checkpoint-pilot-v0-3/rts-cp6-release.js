/* proAM Labs RTS — CP6 candidate release handoff (public, READ ONLY).
 * Candidate click creates a LOCAL release-intent receipt and opens original ATS.
 * It NEVER writes CP6, dispatches an ATS submission, or modifies artifacts.
 */
(function(){
'use strict';
var workbook='14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M';
var caseKey=(new URLSearchParams(window.location.search).get('case')||'R26025132').trim();
var el=function(id){return document.getElementById(id);};
if(!el('cp6Approve'))return;
var state={opportunity:null,packages:[],loaded:false,failed:false,receipt:null};
var choiceNodes=function(){return Array.from(document.querySelectorAll('select[data-item]'));};
function cell(x){return x==null?'':String(x.f!=null?x.f:x.v!=null?x.v:'').trim();}
function safeUrl(raw){
 try{
  var u=new URL(String(raw||''));
  return u.protocol==='https:'&&u.hostname&&u.username===''&&u.password===''?u.href:null;
 }catch(e){return null;}
}
function sourceRows(data){
 if(!data||data.status!=='ok'||!data.table||!Array.isArray(data.table.rows))throw Error('Live source unavailable');
 return data.table.rows.map(function(r){return (r.c||[]).map(cell);});
}
function readSheet(gid,range,handler){
 return new Promise(function(resolve,reject){
  var name='__RTS_CP6_'+handler,tag=document.createElement('script'),ended=false;
  var timer=setTimeout(function(){finish(new Error('Workbook source timed out'));},10000);
  function finish(err,data){
   if(ended)return;ended=true;clearTimeout(timer);tag.remove();
   try{delete window[name];}catch(e){window[name]=undefined;}
   if(err)reject(err);else resolve(data);
  }
  window[name]=function(data){finish(null,data);};
  tag.onerror=function(){finish(new Error('Workbook feed inaccessible'));};
  tag.src='https://docs.google.com/spreadsheets/d/'+workbook+
   '/gviz/tq?gid='+gid+'&range='+encodeURIComponent(range)+'&headers=1&tqx='+
   encodeURIComponent('out:json;responseHandler:'+name)+'&t='+Date.now();
  document.head.append(tag);
 });
}
function parseOpportunity(rows){
 var matches=rows.filter(function(a){return a[3]===caseKey;});
 if(matches.length!==1)throw Error('Opportunity source ambiguous or missing');
 var a=matches[0];
 return {company:a[1],requisition:a[3],role:a[2],lifecycle:a[6],application:a[11],
   submissionDate:a[12],employerUrl:safeUrl(a[26]),resumeUrl:safeUrl(a[22])};
}
function parsePackages(rows){
 return rows.filter(function(a){return a[2]===caseKey;}).map(function(a){
  return {id:a[0],company:a[1],requisition:a[2],role:a[3],contract:a[5],
    resumeVersion:a[6],letterVersion:a[7],status:a[9],url:safeUrl(a[10]),
    cp5:a[13],cp6:a[14],cp7:a[15],changeState:a[21],
    qualification:a[22],manifestSha:a[23],qaReceipt:safeUrl(a[24]),
    diffReceipt:a[25],employerUrl:safeUrl(a[26])};
 });
}
function selected(){
 return choiceNodes().map(function(node){return {id:node.dataset.item,decision:node.value,
  target:node.value==='APPLY'?el(node.dataset.item+'-target').value:'',
  instructions:node.value==='APPLY'?el(node.dataset.item+'-instruction').value.trim():''};});
}
function outcome(){
 var r=document.querySelector('input[name="outcome"]:checked');
 return r?r.value:'';
}
function sha(x){return /^[0-9a-f]{64}$/i.test(String(x||''));}
function approvedDiff(s){
 try{
  var x=JSON.parse(s);
  if(!x||!Array.isArray(x.approved_ids)||!safeUrl(x.url)||!sha(x.source_sha256)||!sha(x.target_sha256))return null;
  return {url:safeUrl(x.url),approvedIds:x.approved_ids,sourceSha:x.source_sha256,targetSha:x.target_sha256};
 }catch(e){return null;}
}
function assess(op,records,review){
 if(!op)return {ready:false,reason:'The original employer opportunity is not verified.'};
 if(/^(?:SUBMITTED|HIRED|CLOSED)$/i.test(op.lifecycle)||/^(?:VERIFIED|SUBMITTED)$/i.test(op.application))
  return {ready:false,alreadySubmitted:true,reason:'Already submitted in the employer ATS. Preserve the historical CP6 record; do not backfill an approval.'};
 if(!op.employerUrl)return {ready:false,reason:'Original employer ATS destination is not verified.'};
 var open=records.filter(function(x){return x.qualification==='READY_FOR_ALPHA_RELEASE';});
 if(!open.length)return {ready:false,reason:'No newly qualified, immutable package is marked READY_FOR_ALPHA_RELEASE in RTS.'};
 var x=open[open.length-1];
 if(!x.url||x.status==='ARCHIVED_NOT_SUBMITTED')return {ready:false,reason:'The package is archived or has no grounded source link.'};
 if(!sha(x.manifestSha)||!x.qaReceipt)return {ready:false,reason:'A verified manifest hash and independent QA receipt are required.'};
 if(x.employerUrl&&x.employerUrl!==op.employerUrl)return {ready:false,reason:'Employer link conflicts with original JD source.'};
 var apply=review.choices.filter(function(i){return i.decision==='APPLY';});
 if(review.outcome==='HOLD_PACKAGE')return {ready:false,reason:'The candidate chose to hold this package.'};
 if(review.outcome==='KEEP_CURRENT'){
  if(apply.length)return {ready:false,reason:'Apply proposals must be resolved before accepting unchanged documents.'};
  if(x.changeState!=='UNCHANGED_VERIFIED')return {ready:false,reason:'The unchanged package has not been independently qualified.'};
  return {ready:true,route:'UNCHANGED',package:x,employerUrl:op.employerUrl};
 }
 if(review.outcome==='REQUEST_SCOPED_CHANGES'){
  if(!apply.length)return {ready:false,reason:'No change proposal is selected.'};
  if(x.changeState!=='SCOPED_DIFF_VERIFIED')return {ready:false,reason:'A new package with approved exact changes and independent QA is required.'};
  var diff=approvedDiff(x.diffReceipt);
  if(!diff)return {ready:false,reason:'Approved before/after diff receipt and source/target hashes are missing.'};
  var chosen=apply.map(function(i){return i.id;}).sort().join('|');
  var approved=diff.approvedIds.slice().sort().join('|');
  if(chosen!==approved)return {ready:false,reason:'The verified diff does not match the precise selected improvement IDs.'};
  if(apply.some(function(i){return !i.target||i.instructions.length<10;}))
   return {ready:false,reason:'Each proposed change must have an exact target and instruction.'};
  return {ready:true,route:'SCOPED_CHANGE_VERIFIED',package:x,diff:diff,employerUrl:op.employerUrl};
 }
 return {ready:false,reason:'Select Keep current documents or request only selected changes.'};
}
function reviewSnapshot(){return {outcome:outcome(),choices:selected()};}
function view(){
 if(!state.loaded){
  el('cp6State').textContent=state.failed?'Live RTS qualification could not be read; approval remains unavailable.':'Checking the live release qualification…';
  el('cp6Approve').disabled=true;el('cp6Authorize').disabled=true;el('cp6Authorize').checked=false;return;
 }
 var test=assess(state.opportunity,state.packages,reviewSnapshot());
 var card=el('cp6State');
 card.textContent=test.ready?
  'Release candidate: '+test.package.id+' · '+test.route+' · independent QA linked. Review and check the exact-artifact authorization below.':
  test.reason;
 el('cp6Authorize').disabled=!test.ready;
 if(!test.ready)el('cp6Authorize').checked=false;
 el('cp6Approve').disabled=!(test.ready&&el('cp6Authorize').checked);
 el('cp6Approve').dataset.release=test.ready?test.route:'BLOCKED';
 el('cp6Route').textContent=test.ready?test.route:'HOLD';
}
function localReceipt(result){
 var p=result.package,o=state.opportunity;
 return {schema:'rts.cp6.release-intent.v0.1',kind:'LOCAL_ALPHA_AUTHORIZATION_NOT_YET_CANONICAL',
  candidate_authority:'Alpha — human candidate',
  opportunity:{company:o.company,requisition:o.requisition,role:o.role},
  release_path:result.route,package:{id:p.id,source:p.url,contract:p.contract,
   resume_version:p.resumeVersion,letter_version:p.letterVersion,manifest_sha256:p.manifestSha},
  independent_qa_receipt:p.qaReceipt,authorized_diff_receipt:result.diff||null,
  reviewed_choices:reviewSnapshot(),original_employer_ats_url:result.employerUrl,
  explicit_click:true,cp5:'CANDIDATE_RELEASE_ACCEPTED_LOCAL_ONLY',
  cp6:'LOCAL_RELEASE_INTENT_PENDING_GOVERNED_RECORD',cp7:'NOT_VERIFIED_BY_THIS_ACTION',
  client_observed_at_unverified:new Date().toISOString()};
}
function downloadReceipt(receipt){
 var data=JSON.stringify(receipt,null,2)+'\n';
 var blob=new Blob([data],{type:'application/json'}),url=URL.createObjectURL(blob);
 var anchor=document.createElement('a');
 anchor.href=url;anchor.download=(caseKey||'RTS')+'_CP6_Release_Intent_LOCAL.json';
 document.body.append(anchor);anchor.click();anchor.remove();
 setTimeout(function(){URL.revokeObjectURL(url);},3000);
}
el('cp6Authorize').addEventListener('change',view);
document.querySelectorAll('input[name="outcome"]').forEach(function(r){r.addEventListener('change',function(){
 el('cp6Authorize').checked=false;state.receipt=null;el('cp6Result').classList.add('hidden');view();
});});
document.addEventListener('change',function(e){
 if(e.target&&e.target.matches&&e.target.matches('select[data-item],select[id$="-target"]')){
  el('cp6Authorize').checked=false;state.receipt=null;el('cp6Result').classList.add('hidden');view();
 }
});
document.addEventListener('input',function(e){
 if(e.target&&e.target.matches&&e.target.matches('textarea[id$="-instruction"]')){
  el('cp6Authorize').checked=false;state.receipt=null;el('cp6Result').classList.add('hidden');view();
 }
});
el('cp6Approve').addEventListener('click',function(){
 var evaluation=assess(state.opportunity,state.packages,reviewSnapshot());
 if(!evaluation.ready||!el('cp6Authorize').checked){view();return;}
 // Explicit human click. No implicit ATS submission, account action or backend write.
 var receipt=localReceipt(evaluation);state.receipt=receipt;
 el('cp6Result').classList.remove('hidden');
 el('cp6ReceiptStatus').textContent='Local release intent prepared and downloaded. It is NOT yet a canonical CP6 receipt. Provide it to RTS for governed recording. Opening the employer site does not submit an application.';
 el('cp6Employer').href=evaluation.employerUrl;
 downloadReceipt(receipt);
 // Synchronous navigation from direct user gesture. Safe original employer URL only.
 window.open(evaluation.employerUrl,'_blank','noopener,noreferrer');
});
el('cp6Copy').addEventListener('click',function(){
 if(!state.receipt)return;
 navigator.clipboard.writeText(JSON.stringify(state.receipt,null,2)).then(function(){
  el('cp6ReceiptStatus').textContent='Copied local release receipt. Send this to RTS for canonical recording; no ATS submission has been performed.';
 }).catch(function(){
  el('cp6ReceiptStatus').textContent='Clipboard unavailable; use the downloaded release-intent JSON.';
 });
});
function load(){
 // The surrounding CP5 worksheet is UPS-specific; never reuse its suggestions for another case.
 if(caseKey!=='R26025132'){
  state.failed=true;state.loaded=false;
  el('cp6State').textContent='This worksheet belongs to UPS R26025132. A separate candidate-specific worksheet is required for this opportunity.';
  el('cp6Approve').disabled=true;el('cp6Authorize').disabled=true;return;
 }
 Promise.all([
  readSheet('1043935481','A4:AD500','Opportunity'),
  readSheet('2026120403','A1:AA150','Packages')
 ]).then(function(data){
  state.opportunity=parseOpportunity(sourceRows(data[0]));
  state.packages=parsePackages(sourceRows(data[1]));
  state.loaded=true;view();
 }).catch(function(){
  state.failed=true;state.loaded=false;view();
 });
}
window.__RTS_CP6_RELEASE__=Object.freeze({assess:assess,selected:selected});
view();load();
})();