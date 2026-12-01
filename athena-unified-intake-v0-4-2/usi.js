/* v0.4.2 — name-first source + notebook read-only resolution before POS-Lite handoff.
 * Secure host port expected: window.PROAM_AUTHENTICATED_RESOLVER, injected in an
 * authenticated environment; the public Pages preview has no such binding.
 */
(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='proam.athena.usi.preview.handoff.v0.4.2',
 SCHEMA='proam.athena.usi.presentation/v0.4.2',core=window.PROAM_V42_RESOLUTION;
function select(existing){
 $('app-container').classList.toggle('usi-mode-existing',existing);
 $('usi-existing-panel').hidden=!existing;
 $('usi-choose-existing').classList.toggle('is-active',existing);
 $('usi-choose-new').classList.toggle('is-active',!existing);
 $('usi-choose-existing').setAttribute('aria-pressed',String(existing));
 $('usi-choose-new').setAttribute('aria-pressed',String(!existing));
 $('usi-choice-info').textContent=existing?
  'Enter the thread title. Athena resolves what it can and describes genuine connection gaps.':
  'Begin with your words. No model or external action is connected.';
}
function transfer(packet){
 try{
  sessionStorage.setItem(KEY,JSON.stringify(packet));
  if(!sessionStorage.getItem(KEY))throw Error('Missing same-tab readback');
  location.assign('../pos-lite-unified-intake-v0-4-2/');
 }catch(_){$('hv-entry-status').textContent='Same-tab handoff unavailable; your request has not been executed.';}
}
$('usi-choose-new').onclick=()=>select(false);
$('usi-choose-existing').onclick=()=>select(true);
$('usi-open-existing').onclick=async()=>{
 const title=$('hv-title').value.trim();
 if(title.length<2||title.length>160){$('hv-entry-status').textContent='Enter the thread name in 2–160 characters.';return}
 const button=$('usi-open-existing');button.disabled=true;$('hv-entry-status').textContent='Checking available connected resolver…';
 const port=window.PROAM_AUTHENTICATED_RESOLVER;
 let src,nb;
 try{
  const received=port&&typeof port.resolveSource==='function'?await port.resolveSource({title,operation:'SOURCE_READ_ONLY'}):null;
  src=core.source(title,received);
 }catch(_){src=core.hold('SOURCE_RESOLVER_ERROR','The source connection returned an error. No file was modified.');}
 try{
  const received=src.status==='LOADED'&&port&&typeof port.resolveNotebook==='function'?
    await port.resolveNotebook({title,sourceFingerprint:src.sourceFingerprint,operation:'NOTEBOOK_INVENTORY_READ_ONLY'}):null;
  nb=core.notebook(src,received);
 }catch(_){nb=core.hold('NOTEBOOK_RESOLVER_ERROR','The Notebook connection returned an error; no Notebook was created or imported.');}
 const at=Date.now();
 transfer({schema:SCHEMA,at,entry_mode:'BRING_EXISTING',fixture_class:'MACHINE_RESOLUTION_ENVELOPE',
  source:{id:'TITLE_'+at,title,kind:'THREAD_NAME_QUERY',provider:'HUMAN_SPECIFIED_TITLE',original_text:null,
   coverage:src.status==='LOADED'?src.coverage:'NOT_YET_DERIVED',preservation:src.status==='LOADED'?'PASS':'HOLD'},
  resolution:{source:src,notebook:nb},
  authority:{notebook_create:false,notebook_import:false,graph_promotion:false},
  thinking_graph:'NOT_CONNECTED'});
 button.disabled=false;
};
$('usi-open-new').onclick=()=>{
 const text=$('starting-context').value.trim();
 if(!text||text.length>3000){$('athena-status').textContent='Enter an observation in 1–3,000 characters.';return}
 const at=Date.now();
 try{sessionStorage.setItem('proam.athena.posLiteV4.handoff.v0.1',
  JSON.stringify({schema:'proam.athena.poslite-handoff/v0.1',text,at,source:'athena-unified-intake-v0-4-2'}))}catch(_){}
 transfer({schema:SCHEMA,at,entry_mode:'BEGIN_NEW',
  source:{id:'NEW_'+at,title:'New observation',kind:'OBSERVATION',provider:'DIRECT_HUMAN',original_text:text,coverage:'NOT_APPLICABLE',preservation:'LOCAL_ONLY'},
  authority:{notebook_create:false,notebook_import:false,graph_promotion:false},thinking_graph:'NOT_CONNECTED'});
};
select(false);
})();