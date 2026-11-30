
/* Athena/POS-Lite v0.3 mobile progressive disclosure and source-aware queue. */
/* Browser-only status derived from actual public source copy or human local observation. */
(()=>{
'use strict';
const UI_KEY='proam.athena.mobile-continuity.ui.v0.3';
const STATE_KEY='proam.athena.usi.preview.state.v0.3';
const d=id=>document.getElementById(id);
const disclosures=Array.from(document.querySelectorAll('details[data-ci-disclosure]'));
let saved={};try{saved=JSON.parse(sessionStorage.getItem(UI_KEY)||'{}')||{}}catch(_){saved={}}
const desktop=typeof window.matchMedia==='function'&&window.matchMedia('(min-width:850px)').matches;
function persist(){try{const next={};disclosures.forEach(x=>next[x.id]=x.open);sessionStorage.setItem(UI_KEY,JSON.stringify(next))}catch(_){}}
disclosures.forEach(x=>{
 if(typeof saved[x.id]==='boolean')x.open=saved[x.id];
 else x.open=desktop&&x.id!=='ci-athena-detail'&&x.id!=='ci-athena-options';
 x.addEventListener('toggle',persist);
});
if(!d('ci-queue'))return;
const set=(id,v)=>{const n=d(id);if(n)n.textContent=v};
let state=null;try{const saved=JSON.parse(sessionStorage.getItem(STATE_KEY)||'null');state=saved?.state?.schema==='proam.athena.usi.presentation/v0.3'?saved.state:null}catch(_){}
const beginning=state?.entry_mode==='BEGIN_NEW';
const publicCase=!beginning&&window.PROAM_CFP_PUBLIC_SOURCE?.source_sections?.length===10;
if(beginning){
 set('ci-source-title','New original observation');
 set('ci-source-subtitle','Your words · local source candidate only');
 set('ci-next-action','Inspect the original observation and choose what matters');
 set('ci-status-line','No automatic recording · No model execution');
 set('ci-warning','Source not cloud-preserved · Signal NOT SELECTED');
 set('ci-inspect-source','Inspect new observation & stages');
 const x=d('ci-queue')?.querySelector('.ci-demo');if(x)x.textContent='NEW SOURCE · LOCAL CANDIDATE';
}else if(publicCase){
 set('ci-source-title','Decisions and CFP Committee');
 set('ci-source-subtitle','Real Extract Thread v4 · M01–M10 · public preserved-text copy');
 set('ci-next-action','Read the messages → anchor evidence → prepare a continuity card');
 set('ci-status-line','Identified Extract preserved · Public text available in this demo');
 set('ci-warning','Coverage PARTIAL · Understanding NOT EVALUATED · Notebook preflight HOLD');
 set('ci-inspect-source','Continue this preserved Extract');
}else{
 set('ci-source-title','Source unavailable');
 set('ci-source-subtitle','No qualified public Source bundle loaded');
 set('ci-next-action','Return to Athena entry and choose a Source');
 set('ci-status-line','SOURCE NOT READY');
 set('ci-warning','Do not infer Source coverage or semantic meaning');
 set('ci-inspect-source','Return to Athena entry');
}
const action=d('ci-inspect-source');
if(!action)return;
action.addEventListener('click',()=>{
 if(beginning){
  const details=d('ci-source-details');
  if(details){details.open=true;persist();details.scrollIntoView({behavior:'auto',block:'start'});details.querySelector('summary')?.focus()}
 }else if(publicCase){
  const target=d('cfp-workbench');
  if(target){target.hidden=false;target.scrollIntoView({behavior:'auto',block:'start'});d('cfp-search')?.focus()}
 }else window.location.assign('../athena-unified-intake-v0-3/');
});
})();
