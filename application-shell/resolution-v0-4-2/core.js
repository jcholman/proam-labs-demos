/* proAM Labs v0.4.2: Pure, fail-closed source and notebook resolution presentation contract.
 * A qualified, authenticated service must supply the evidence. This static code
 * performs NO Drive/Notebook calls and accepts no private API credentials.
 */
(function(root, factory) {
  const api=factory();
  if(root)root.PROAM_V42_RESOLUTION=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:null,function(){
'use strict';
const clean=x=>typeof x==='string'?x.trim():'';
const hold=(code,detail)=>({status:'HOLD',code,detail});
function source(title,raw){
 if(!raw)return hold('DRIVE_RESOLVER_UNAVAILABLE','The secure Drive source resolver is not connected to this public preview. The thread name was retained; no document IDs are required from you.');
 if(raw.status!=='LOADED')return hold(clean(raw.code)||'SOURCE_LOOKUP_FAILED',clean(raw.detail)||'The connected resolver could not prove a unique preserved Extract.');
 if(clean(raw.title)!==clean(title))return hold('SOURCE_IDENTITY_MISMATCH','The resolved source title does not match the requested conversation.');
 if(raw.exportLocated!==true||raw.manifestReadback!=='PASS'||raw.preservation!=='PASS'
    ||!['PARTIAL','COMPLETE'].includes(raw.coverage)
    ||!clean(raw.receiptRef)||!clean(raw.sourceFingerprint))
    return hold('SOURCE_RECEIPT_INCOMPLETE','The source lacks an independently readable export, manifest, preserved-state evidence, or source identity fingerprint.');
 return {status:'LOADED',title:clean(raw.title),coverage:raw.coverage,preservation:'PASS',
         evidence:'WORKER_RECEIPT',receiptRef:clean(raw.receiptRef),
         sourceFingerprint:clean(raw.sourceFingerprint),exceptions:Array.isArray(raw.exceptions)?raw.exceptions.slice(0,20):[]};
}
function notebook(sourceState,raw){
 if(sourceState?.status!=='LOADED')return hold('NOTEBOOK_REQUIRES_SOURCE','First establish a source-backed Extract and manifest. Notebook identity cannot be inferred from a title.');
 if(!raw)return hold('NOTEBOOK_ADAPTER_UNAVAILABLE','The Gemini Notebook read-only connection is not bound in this public preview. The machine must check inventory and embedded sources before a write.');
 if(raw.status!=='READY')return hold(clean(raw.code)||'NOTEBOOK_PREFLIGHT_HOLD',clean(raw.detail)||'Notebook account or source lookup was not qualified.');
 if(raw.accountVerified!==true||raw.inventoryComplete!==true||raw.sourceScanComplete!==true||!clean(raw.receiptRef))
    return hold('NOTEBOOK_EVIDENCE_INCOMPLETE','Account identity, complete notebook inventory, source readback and qualification receipt are required.');
 const modes={ALREADY_IMPORTED_CONFIRMED:'OPEN_EXISTING',REUSE_NOTEBOOK_CANDIDATE:'IMPORT_ONE',CREATE_NOTEBOOK_CANDIDATE:'CREATE_ONE_AND_IMPORT_ONE'};
 const mode=modes[raw.disposition];
 if(!mode)return hold('NOTEBOOK_DISPOSITION_UNKNOWN','The Notebook resolver returned an unsupported or ambiguous destination.');
 if(mode!=='CREATE_ONE_AND_IMPORT_ONE'&&!clean(raw.notebookTitle))
    return hold('NOTEBOOK_IDENTITY_UNKNOWN','An existing destination must include the actual Notebook title.');
 return {status:'READY',disposition:raw.disposition,mode,notebookTitle:clean(raw.notebookTitle)||sourceState.title,
         hasExistingSource:mode==='OPEN_EXISTING',evidence:'WORKER_RECEIPT',receiptRef:clean(raw.receiptRef)};
}
function summary(packet){
 const name=clean(packet?.source?.title);
 const src=packet?.resolution?.source||hold('NO_RESOLUTION','Source lookup not performed');
 const nb=packet?.resolution?.notebook||hold('NO_NOTEBOOK_READBACK','Notebook lookup not performed');
 return {thread:{status:name?'LOADED':'HOLD',value:name||'No thread supplied'},
  source:{status:src.status==='LOADED'?'LOADED':'HOLD',value:src.status==='LOADED'?'Preserved Extract + manifest':'Connection or source qualification required',detail:src.status==='HOLD'?src.detail:'Preservation PASS · '+src.coverage+' coverage'},
  coverage:{status:src.status==='LOADED'?'LOADED':'HOLD',value:src.status==='LOADED'?src.coverage:'Not determined',detail:src.status==='LOADED'?'Inherited from verified manifest':'The system must read the source manifest'},
  notebook:{status:nb.status==='READY'?'READY':'HOLD',value:nb.status==='READY'?nb.notebookTitle:'Destination unavailable',detail:nb.status==='READY'?nb.disposition:nb.detail},
  action:nb.status==='READY'?nb.mode:'REQUIRES_CONNECTED_WORKER'};
}
return{source,notebook,summary,hold};
});