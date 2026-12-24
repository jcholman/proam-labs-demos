'use strict';
// Candidate-only resolver. Provider reads and provenance receipts are supplied
// by an authorized backend. This module makes NO API/network calls or writes.
const n=s=>String(s||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const outcome=(state,reason,choices=[],action='HOLD_NO_WRITE')=>({
 schema:'proam.notebook.destination-resolution/v0.1',state,reason,choices,action
});
function resolve(input){
 if(!input?.account||input.account.verified!==true||!input.account.key)
  return outcome('HOLD_ACCOUNT_NOT_VERIFIED','OAuth account not independently qualified');
 if(!input?.thread?.title) return outcome('HOLD_THREAD_MISSING','No user thread name');
 if(!input?.source?.driveId||!input.source.sha256)
  return outcome('HOLD_SOURCE_IDENTITY','Must read exact Drive export and hash first');
 if(input.source.coverage==='NOT_VERIFIED')
  return outcome('HOLD_SOURCE_COVERAGE','Manifest not qualified');
 if(!input.inventoryComplete||!Array.isArray(input.notebooks))
  return outcome('HOLD_NOTEBOOK_INVENTORY','Notebook pagination incomplete');
 const notebooks=input.notebooks;
 const sourceSets=input.sourceSets||{};
 const missing=notebooks.some(nb=>!sourceSets[nb.name]?.complete||!Array.isArray(sourceSets[nb.name]?.sources));
 if(missing)return outcome('HOLD_SOURCE_INVENTORY','Source listings incomplete, cannot declare absence');
 const ledger=Array.isArray(input.importReceipts)?input.importReceipts:[];
 const matches=ledger.filter(x=>x.accountKey===input.account.key&&x.driveId===input.source.driveId);
 const exact=matches.filter(x=>x.sha256===input.source.sha256);
 if(matches.length&&!exact.length)
  return outcome('HOLD_SOURCE_CHANGED','Prior import exists for a different source version');
 if(exact.length>1)
  return outcome('HOLD_MULTIPLE_IMPORT_RECEIPTS','Multiple verified import receipts');
 if(exact.length===1){
  const r=exact[0],nb=notebooks.find(v=>v.name===r.notebookName),source=sourceSets[r.notebookName]?.sources.find(v=>v.name===r.sourceName);
  if(!nb||!source)return outcome('HOLD_RECEIPT_MISMATCH','Import receipt does not match provider inventory');
  if(source.state!=='ACTIVE')return outcome('HOLD_EXISTING_SOURCE_NOT_ACTIVE','Processing or failed source', [{notebook:nb.name,source:source.name,state:source.state}]);
  return outcome('ALREADY_IMPORTED_CONFIRMED','Exact source ID, version and ACTIVE readback', [{notebook:nb.name,title:nb.displayName,source:source.name}], 'OPEN_EXISTING_NO_IMPORT');
 }
 const titles=new Set([n(input.thread.title),n(input.source.displayName),n('CHAT EXPORT — '+input.thread.title)].filter(Boolean));
 const suspected=[];
 for(const nb of notebooks)for(const src of sourceSets[nb.name].sources){
  if(titles.has(n(src.displayName)))suspected.push({notebook:nb.name,title:nb.displayName,source:src.name,state:src.state});
 }
 if(suspected.length)return outcome('HOLD_POSSIBLE_EMBEDDED_SOURCE','Title match without source provenance is not proof',suspected);
 const same=notebooks.filter(nb=>n(nb.displayName)===n(input.thread.title));
 if(same.length>1)return outcome('HOLD_MULTIPLE_NOTEBOOKS','Multiple exact-title notebooks',same.map(nb=>({notebook:nb.name,title:nb.displayName})));
 if(same.length===1)return outcome('REUSE_NOTEBOOK_CANDIDATE','Exact title and complete source inventory without embedded source', [{notebook:same[0].name,title:same[0].displayName}], 'AUTHORIZE_ONE_SOURCE_IMPORT');
 return outcome('CREATE_NOTEBOOK_CANDIDATE','Complete inventory: no matching Notebook or source', [], 'AUTHORIZE_ONE_NOTEBOOK_AND_SOURCE');
}
module.exports={resolve};
