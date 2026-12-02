/* proAM Labs Field Note presentation v0.4.5
 * Pure, offline-testable state model. No API access or provider writes.
 */
(function(root,build) {
  const api=build();
  if(root)root.PROAM_FIELD_NOTE_V45=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:null,function() {
'use strict';
const clean=x=>typeof x==='string'?x.trim():'';
function coverage(source) {
 if(source?.status!=='LOADED'||source?.preservation!=='PASS'||!clean(source.receiptRef)||!clean(source.sourceFingerprint))
  return {state:'NOT CHECKED',title:'We have not checked the completeness of this copy here.',
   explanation:'The secure source connection is unavailable in this public preview. That does not mean the saved conversation is missing. A connected worker needs to read the actual manifest.',exceptions:[]};
 if(source.coverage==='PARTIAL')
  return {state:'PARTIAL',title:'Your saved conversation may be missing some original details.',
   explanation:'The Extract was preserved, but it was not certified as a complete transcript. It may be enough for themes and reflections; exact quotations, original images, or chronology may need review.',
   exceptions:Array.isArray(source.exceptions)?source.exceptions.filter(x=>typeof x==='string').slice(0,10):[]};
 if(source.coverage==='COMPLETE')
  return {state:'CHECKED',title:'Source coverage was checked within the documented scope.',
   explanation:'The manifest supports coverage within its recorded limits, not an unlimited claim about every outside source.',exceptions:[]};
 return {state:'NOT VERIFIED',title:'We have not established how complete the saved copy is.',
  explanation:'That does not mean information is missing. The machine needs to reconcile the source inventory and evidence before making a completeness claim.',exceptions:[]};
}
function state(packet) {
 const title=clean(packet?.source?.title),source=packet?.resolution?.source,nb=packet?.resolution?.notebook;
 const sourceReady=!!(source?.status==='LOADED'&&source?.preservation==='PASS'&&clean(source.receiptRef)&&clean(source.sourceFingerprint));
 const notebookReady=!!(nb?.status==='READY'&&clean(nb.receiptRef));
 const cov=coverage(source),rows=[];
 const put=(name,status,value,explanation)=>rows.push({name,status,value,explanation});
 put('Conversation',title?'LOADED':'NOT LOADED',title||'No conversation chosen','The thread name is known; this does not by itself prove a Drive source exists.');
 put('Field Note',sourceReady?'SOURCE READY':'NOT LOADED',sourceReady?'Preserved Extract and context':'Private source not checked',
  sourceReady?'The source and manifest were verified. This page did not create a new canonical Field Note.':'The machine needs to read the saved Export and manifest. You do not need to provide IDs.');
 put('Drive folder and Extract',sourceReady?'FOUND':'NOT CHECKED',sourceReady?'Located':'Secure lookup pending',
  sourceReady?'Source identity and preservation receipt were confirmed.':'The public website cannot inherit your ChatGPT Drive connection.');
 put('Export manifest',sourceReady?'LOADED':'NOT READ',sourceReady?'Manifest readback complete':'Not read from this website',
  sourceReady?'The machine can identify actual known coverage limitations.':'A connected worker must read the real supporting record.');
 put('Source coverage',cov.state,cov.title,cov.explanation);
 put('Gemini Notebook account',notebookReady?'CONNECTED':'NOT CHECKED',notebookReady?'Identity verified':'Connection not verified',
  notebookReady?'Notebook identity and inventory were qualified.':'Gemini Notebook uses separate account authorization from Drive.');
 put('Notebook and embedded sources',notebookReady?'CHECKED':'NOT CHECKED',
  notebookReady?(nb.mode==='OPEN_EXISTING'?'Exact source already included':nb.mode==='IMPORT_ONE'?'Existing Notebook identified':'No matching source established'):'Inventory not checked',
  notebookReady?'Destination is based on independently qualified source inventory.':'The machine must check for existing Notebooks and duplicate sources, not ask you to guess.');
 put('Transfer','NOT EXECUTED','No Notebook operation completed','Displaying a status or preparing an instruction is not a transfer.');
 return {title,sourceReady,notebookReady,coverage:cov,rows,
  next:!sourceReady?'The private Field Note resolver is not connected to this public website. That is a connection gap, not evidence your earlier work has disappeared.':
   !notebookReady?'The Field Note source is ready. Athena still needs to verify the Gemini Notebook account and existing-source inventory.':
   'The Field Note and Notebook destination have qualified evidence; you can now choose the appropriate next action.'};
}
const actionCodes={CREATE:'CREATE_NEW_NOTEBOOK',ADD:'ADD_TO_EXISTING_NOTEBOOK',PRESERVE:'PRESERVE_ONLY',REVIEW:'REVIEW_FIELD_NOTE'};
function choice(code,view) {
 const operation=actionCodes[code];
 if(!operation)return {kind:'NONE',operation:null,message:'Select one of the four outcomes.'};
 if(code==='PRESERVE')return {kind:'LOCAL_ONLY',operation,
  message:view.sourceReady?'Keep the preserved Field Note without a Notebook transfer.':'No Notebook transfer is requested; this page has not independently verified your existing saved copy.'};
 if(code==='REVIEW')return {kind:'READ_ONLY',operation,
  message:'Review actual missing details and decide later whether the Extract needs improvement. No Notebook write.'};
 return {kind:'WORK',operation,message:code==='CREATE'?
  'First check for an existing Notebook or imported source. Create one new Notebook only when eligible and authorized.':
  'Identify the correct existing Notebook and make sure the Field Note has not already been added.'};
}
return {coverage,state,choice};
});