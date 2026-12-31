/* proAM Labs · workflow surfaces · reconciled candidate v0.4
   Only redacted, dated aggregate snapshots. Contract URLs are browser-local. */
(function(){
'use strict';
const KEY='proam.workflow-contract-links.v1';
const stage=(id,title,detail,status='CANDIDATE')=>({id,title,detail,status});
const editorial=[
stage('destination','Destination','Choose PERSONAL / PROAM / BOTH; inherit within the run.','AMENDED'),
stage('lesson','Lesson','Preserve the recognition and its context.','AMENDED'),
stage('medium','Medium recognition','Develop and review the article expression.','AMENDED'),
stage('friends','Tell Your Friends','Create the audience-facing expression.','AMENDED'),
stage('norman','Norman Print','Preserve an accessible visual expression.','AMENDED'),
stage('assets','Publication assets','Article, LinkedIn copy, hero image, short description.','AMENDED'),
stage('inventory','Editorial inventory','Reconcile once; preserve the existing canonical tracker.','AMENDED'),
stage('extract','Extract Thread v4','Preserve source, manifest and destination handoff.','AMENDED'),
stage('audio','Audio overview','Notebook routing and production remain separately authorized.','AMENDED'),
stage('publish','Release','Local first; channel release only after human approval.')];
const qualification=[
stage('m1','M1 · Host foundation','Qualified host foundation; preserve custody evidence, no rerun.','QUALIFIED'),
stage('m2','M2 · Ubuntu environment','Alpha accepted; preserve accepted powered-off environment.','ACCEPTED'),
stage('m3','M3 · Offline runtime','Independent certification PASS on Dec 18; Alpha acceptance and reconciliation of remaining original identity/custody checkpoints pending.','QUALIFIED'),
stage('m4','M4 · Synthetic transaction','Qualify complete synthetic offline transaction, assess outputs independently and obtain Alpha acceptance.','HOLD'),
stage('m5','M5 · Delegated replay','Qualify deterministic replay against an accepted comparison baseline; independently assess equivalence and obtain Alpha acceptance. Actual OBS-017 source use is separately gated.','HOLD')];
const infra=[
stage('infra-c01','C01 · Host foundation baseline','Reconcile host foundation baseline.','QUALIFIED'),
stage('infra-c02','C02 · M1 receipts','Historical evidence preserved; primary receipt recheck recorded.','PRESERVED'),
stage('infra-c03','C03 · Ubuntu installation','Reconcile installed environment and powered-off state.','PASS'),
stage('infra-c04','C04 · Bound host package','Preserve v0.2 bound host package.','PASS'),
stage('infra-c05','C05 · Independent host certification','Independent certification of host and installed environment.','PASS'),
stage('infra-c06','C06 · Alpha M2 decision','Human acceptance of M2 recorded.','ACCEPTED'),
stage('infra-c07','C07 · Offline runtime specification','Successor runtime independently qualified; milestone acceptance pending.','QUALIFIED'),
stage('infra-c08-11','C08–C11 · M3 remainder','Original identity and custody checkpoint requirements need reconciliation; no individual dispositions asserted.','UNRESOLVED'),
stage('infra-c12-15','C12–C15 · M4','Synthetic qualification; individual checkpoint definitions not reproduced here.','HOLD'),
stage('infra-c16-21','C16–C21 · M5','Delegated replay; individual checkpoint definitions not reproduced here.','HOLD')];
const priorRts=[stage('rts-intent','Recognize signal','Identify intent and scope.'),stage('rts-contract','Select RTS contract','Resolve approved capability and conditions.'),stage('rts-execute','Bounded execution','Obtain authorization before action.'),stage('rts-receipt','Receipt & review','Record result; independent review when required.')];
const rts=[
stage("rts-01","01 · Inbox & signal routing","Reclaim inbox; route career signals into the Opportunity Observatory. Preserve source and consent; routing automation completion not established.","CONTRACT"),
stage("rts-02","02 · Career Alignment Contract","Confirm individual purpose, priorities and constraints before qualification; retain the human’s authority. Preparation-only rule accepted.","ACCEPTED"),
stage("rts-03","03 · Opportunity Register","Register, deduplicate and assess opportunities; 29 retained in the reported register. Preserve ACT / HOLD / BURY and unresolved conditions.","REGISTERED"),
stage("rts-04","04 · Folder & package structure","Approve structured opportunity folders and versioned evidence / deliverable packages aligned to Master and Trinity expressions.","CONTRACT"),
stage("rts-05","05 · Reconfirm & qualify","Verify source and opening; assess Alpha→opportunity (Alignment Assessment) and opportunity→Alpha (Market-Alignment Report). Qualification Receipt: QUALIFIED_TO_WORK for preparation only; mutual fit HOLD. 17 requirements assessed, 3 unresolved conditions.","PREPARATION ONLY"),
stage("rts-06","06 · Derive tailored résumé","Select Trinity expression against source-backed capability and requirements; preserve gaps and never invent claims. Trinity II derivative prepared.","PREPARED"),
stage("rts-07","07 · Render & RTS QA","Render DOCX/PDF; evidence, page, link and clipping QA reported PASS. Three pages, 30 bullets, six skills groups. Formal proAM_CLASSIC renderer qualification HOLD.","PARTIAL"),
stage("rts-08","08 · Persist & deliver package","Eight newly persisted files byte-for-byte verified; DOCX/PDF delivered for human review. READY_TO_ACT HOLD; AUTHORIZED_TO_SUBMIT requires explicit Alpha decision. No external submission authorized.","DELIVERED"),
stage("rts-09","09 · Integrate RTS references","Connect package, governing contracts, Opportunity Register and RTS site/app references. RTS application synchronization not yet established.","HOLD"),
stage("rts-10","10 · Qualify bounded worker","Demonstrate and independently qualify repeatable execution; capture receipts, successful and unsuccessful results, and reflective learning. No delegated worker qualification asserted.","CANDIDATE")];
const demo=[stage('demo-intent','Demo intent','Identify experience and target environment.'),stage('demo-build','Build candidate','Prepare Basic Demo candidate.'),stage('demo-qualify','Qualify','Validate behavior, evidence and release boundary.'),stage('demo-release','Release decision','Explicit Alpha approval for any PREVIEW / PRODUCTION promotion.')];
const depth=[
stage('observation','Observation','Immutable source evidence · provenance and temporal boundaries.','SOURCE'),
stage('crp','Derived Meaning / Final CRP','Preserved and recoverable contextual meaning.','CONTRACT'),
stage('recognition-telemetry','Recognition Package + Session Telemetry','Recognitions, relationships and measured performance; distinguish what became meaningful from what occurred.','CONTRACT'),
stage('psi','Ψ(u) · Qualified understanding','Multidimensional understanding profile; explicitly not a single numerical score. Qualification governs understanding before Thinking Graph assimilation.','CONTRACT'),
stage('review','Independent qualification','Fidelity, evidence, governance and exceptions; certify or hold based on scoped evidence.','CONTRACT'),
stage('human-value','Human acceptance and value','Agency, understanding and decision readiness; deterministic or semantic PASS alone does not establish quantified human value.','CONTRACT'),
stage('learning','Thinking / Learning Graph','Qualified understanding can be considered for assimilation; preservation, acceptance and graph mutation are distinct, separately governed acts.','CANDIDATE')];
const controls=[
stage('land-c1','C1 · Source and time boundary','Immutable source and temporal spans → verified evidence boundary. Exact source, hashes and intervals; fail closed on mismatch.','QUALIFIED'),
stage('land-c2','C2 · Deterministic identity','Source-bound response/event identifiers → reproducible identities. Canonical serialization, uniqueness and collision checks.','QUALIFIED'),
stage('land-c3','C3 · Evidence completeness','Claims, source references and comparison baselines → traceable findings. Support material findings; missing baselines stay unresolved.','QUALIFIED'),
stage('land-c4','C4 · Controlled vocabulary and conditional governance','Candidate evaluations and policies → valid governed result. Reject unsupported scope, classifications or promotion.','QUALIFIED'),
stage('land-c5','C5 · Recovery with lineage','Failed candidate and bounded correction → requalified successor. Preserve original failure; independently assess correction, no silent meaning change.','QUALIFIED'),
stage('land-c6','C6 · Qualified-failure reporting','Defects and recovery evidence → classified exceptions. Establish materiality and recoverability; never bypass mandatory gates.','QUALIFIED')];
const lenses=[
stage('fidelity','All-and-Only Fidelity Certifier','11 semantic dimensions; overreach (unsupported additions), underreach (omissions), intent alignment (governed meaning, modality and boundaries), epistemic integrity and authority. Certify, reject, requalify or fail closed.','CONTRACT'),
stage('relationships','V10.5 · Response Relationship Telemetry','OBS-017 corrected evaluation independently passed after an original FAIL/HOLD with one material fidelity finding. 7 aligned · 1 extended · 3 conflicting · 7 unresolved. These are classifications, not accuracy or intent scores.','QUALIFIED'),
stage('qa-understand','Human QA · Pass 1 UNDERSTAND','Source → CRP → recognition; verify faithful preservation of meaning. OBS-017 baseline PASS.','PASS'),
stage('qa-govern','Human QA · Pass 2 GOVERN','Recognition → telemetry → Ψ; verify qualification and authority boundaries. OBS-017 baseline PASS.','PASS'),
stage('qa-persist','Human QA · Pass 3 PERSIST','Governed observation package: durable possession, completeness and continuity. OBS-017 QUICK_QA_PASS; Alpha accepted Nov 22. Not M5 completion.','PASS')];
const metrics=[['3 / 5','Infrastructure milestones independently qualified'],['27 / 27','Bounded DEV/QA control suite tests passed'],['7 / 7','OBS-017 responses evaluated'],['18 / 18','Independently supported relationship events'],['0','Remaining material fidelity findings after correction'],['16','Accepted v0.2 package files'],['3 / 3','Human Quick QA passes (Nov 22 baseline)'],['45m 27s','M3 attended session elapsed time'],['0','Unauthorized Thinking Graph mutations · OBS-017 v0.2 qualification']];
const notebook=[
stage('nb-01','01 · Preserve Extract & manifest','Save and independently read back source and manifest. Preserve PARTIAL coverage; attachment references are not binaries.','PASS'),
stage('nb-02','02 · Adapter readiness','Historical supervised CLI evidence reconciled. Current local executable, session and organizational account not verified; official API is separate.','HOLD'),
stage('nb-03','03 · Identity & authorization','Reconcile exact Notebook title, duplicate status, account, adapter and approved source set. Stop on ambiguity.','HOLD'),
stage('nb-04','04 · Create & verify Notebook','Create only with explicit authority; independently read back exact Notebook ID. No blind retry.','NOT ATTEMPTED'),
stage('nb-05','05 · Import & verify sources','Import only authorized source IDs; check source identity, count and processing readiness. Source coverage remains unchanged.','NOT ATTEMPTED'),
stage('nb-06','06 · Artifact folders','Initialize or reuse approved artifact folders and independently verify parent relationships.','NOT ATTEMPTED'),
stage('nb-07','07 · Editorial handoff','Human owns source curation, Studio generation and release. No downstream authority inherited.','HOLD'),
stage('nb-08','08 · Reflect & improve','Capture successes, failures, exception receipts and measured effort where available; qualify repeated practice before production.','CANDIDATE')];
const v03Lanes=[{title:'Article publication',summary:'11 amended prompts · 2 organizational packages · 8 copied publication assets',stages:editorial},{title:'Qualification · M1–M5',summary:'3 of 5 independently qualified · M2 Alpha accepted · M3 Alpha acceptance pending · M4–M5 HOLD',stages:qualification},{title:'Infrastructure readiness · C01–C21 register',summary:'C01–C07 detailed excerpt; C08–C21 grouped by milestone. Not the C1–C6 observation controls.',stages:infra},{title:'RTS',summary:'Career Opportunity Engagement · 10 steps · redacted Trinity II worked example · 29 opportunities retained / 17 requirements assessed / 8 newly persisted files · delivered for review, submission HOLD · Dec 18–19 reported snapshot',stages:rts},{title:'Demo publication',summary:'Release workflow candidate · work count not connected',stages:demo}];
const lanes=[...v03Lanes,{title:'Gemini Notebook · supervised lifecycle',summary:'Dec 20 readiness snapshot · preservation PASS / coverage PARTIAL · historical supervised CLI evidence · current runtime/account HOLD · no Notebook mutation',stages:notebook}];
const legacy=[...Array.from({length:7},(_,i)=>stage('c0'+(i+1),'Legacy placeholder C0'+(i+1),'Unreconciled v0.1 binding; do not use as a current qualification contract.','SUPERSEDED')),stage('convergence','Legacy Convergence','Unreconciled v0.1 relationship; preserve previous local reference only.','SUPERSEDED')];
const priorLanes=v03Lanes.map(l=>l.title==='RTS'?{title:'RTS',summary:'Contract selection candidate · work count not connected',stages:priorRts}:l);
const all=[...lanes.flatMap(l=>l.stages),...priorRts,...depth,...controls,...lenses,...legacy], byId=new Map(all.map(s=>[s.id,s]));
const links=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
function validURL(u){try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password?x.href:null}catch{return null}}
function linkFor(id){return validURL(links()[id])}
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function showBindings(id){
 const target=byId.get(id);const d=node('dialog','wf-dialog');
 const h=node('h2','','Operational contract links');d.append(h,node('p','wf-note','Browser-local links only. Opening a contract does not execute it, grant access or authorize a workflow. Do not store secrets.'));
 const form=node('form');form.method='dialog';const msg=node('p','wf-note');msg.setAttribute('role','status');
 const label=node('label','','Component');const select=node('select');all.forEach(s=>{const o=node('option','',s.title);o.value=s.id;select.append(o)});select.value=target?id:all[0].id;label.append(select);
 const urlLabel=node('label','','Contract URL (HTTPS)');const input=node('input');input.type='url';input.placeholder='https://…';input.value=linkFor(select.value)||'';urlLabel.append(input);select.onchange=()=>{input.value=linkFor(select.value)||'';msg.textContent=''};
 const save=node('button','','Save link');save.type='button';const remove=node('button','','Remove link');remove.type='button';const open=node('button','','Open registered contract');open.type='button';
 function persist(v){try{localStorage.setItem(KEY,JSON.stringify(v));msg.textContent='Saved in this browser.';window.dispatchEvent(new Event('proam-contract-links-changed'));return true}catch{msg.textContent='Could not save browser storage.';return false}}
 save.onclick=()=>{const u=validURL(input.value.trim());if(!u){msg.textContent='Enter a valid HTTPS URL.';return}persist({...links(),[select.value]:u})};
 remove.onclick=()=>{const v=links();delete v[select.value];if(persist(v))input.value=''};
 open.onclick=()=>{const u=linkFor(select.value);if(u)window.open(u,'_blank','noopener,noreferrer');else msg.textContent='Register a contract link first.'};
 const importLabel=node('label','','Import or edit link map (JSON)');const area=node('textarea');area.rows=8;area.value=JSON.stringify(links(),null,2);importLabel.append(area);const merge=node('button','','Merge link map');merge.type='button';merge.onclick=()=>{try{const x=JSON.parse(area.value);if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Expected an object.');const next={...links()};for(const [k,v] of Object.entries(x)){if(!byId.has(k)||!validURL(v))throw Error('Invalid or unknown component: '+k);next[k]=validURL(v)}if(persist(next)){area.value=JSON.stringify(next,null,2);input.value=linkFor(select.value)||''}}catch(e){msg.textContent=e.message}};
 const close=node('button','','Done');close.value='close';form.append(label,urlLabel,save,remove,open,importLabel,merge,msg,close);d.append(form);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();select.focus();
}
function openContract(id){const u=linkFor(id);if(u)window.open(u,'_blank','noopener,noreferrer');else showBindings(id)}
function stageCard(s){const e=node('article','wf-stage');const status=node('small','wf-status '+s.status.toLowerCase(),s.status);const b=node('button','wf-contract',linkFor(s.id)?'Open contract ↗':'Bind contract');b.type='button';b.onclick=()=>openContract(s.id);b.dataset.wfContract=s.id;e.append(status,node('h3','',s.title),node('p','',s.detail),b);return e}
function mount(root,mode){
 const render=()=>{root.replaceChildren();root.classList.add('wf-surface');const top=node('div','wf-top');const heading=node('div');heading.append(node('h2','',mode==='depth'?'Convergence · observation depth':'Operational workflows · breadth'),node('p','wf-note',mode==='depth'?'Source-reconciled informational view · December 19, 2026. Scope-limited evidence; not live telemetry or new authority.':'Dated reference counts, not live telemetry · December 18–20, 2026.'));const settings=node('button','','Manage contract links');settings.type='button';settings.onclick=()=>showBindings();top.append(heading,settings);root.append(top);
 if(mode==='depth'){
 const metricsBox=node('section','wf-component-group');metricsBox.append(node('h3','','Qualified reference metrics'),node('p','wf-note','Reported snapshot · scoped to distinct milestones, controls and accepted OBS-017 baseline; not equivalent to overall model accuracy or human value.'));const grid=node('div','wf-components');metrics.forEach(([v,label])=>{const tile=node('article','wf-stage');tile.append(node('strong','wf-metric',v),node('p','',label));grid.append(tile)});metricsBox.append(grid,node('p','wf-note','Human effort, guest processing duration, isolated AI consumption, comparative efficiency and quantified human value are not measured or not exposed.'));root.append(metricsBox);
 const wrap=node('div','wf-depth');depth.forEach((s,i)=>{if(i)wrap.append(node('div','wf-down','↓'));wrap.append(stageCard(s))});root.append(wrap);
 const group=(title,note,stages)=>{const g=node('section','wf-component-group');g.append(node('h3','',title),node('p','wf-note',note));const tiles=node('div','wf-components');stages.forEach(s=>tiles.append(stageCard(s)));g.append(tiles);root.append(g)};
 group('Reusable observation controls · C1–C6','27/27 focused tests passed; independently qualified in bounded DEV/QA candidate PR #51, which remains unmerged. Not six standalone intelligence scores; no verified seventh control. LIVE expansion and universal applicability not established.',controls);
 group('Independent evaluation · three complementary lenses','Fidelity certifier · relationship telemetry · three-pass human Quick QA. Classifications and scoped PASS do not quantify human value.',lenses);
 }
 else {for(const lane of lanes){const section=node('section','wf-lane');section.append(node('h3','',lane.title),node('p','wf-note',lane.summary));const row=node('div','wf-row');row.tabIndex=0;row.setAttribute('aria-label',lane.title+' stages, scroll horizontally');lane.stages.forEach((s,i)=>{if(i)row.append(node('span','wf-arrow','→'));row.append(stageCard(s))});section.append(row);root.append(section)}}
 root.append(node('p','wf-note','Athena contract selection and execution are future integration capabilities. This surface opens references only; no automatic execution, qualification, publication or canonical promotion.'))};
 render();window.addEventListener('proam-contract-links-changed',render)
}
const css=document.createElement('style');css.textContent='.wf-surface{margin:18px 0;padding:20px;border:1px solid var(--line,var(--border));border-radius:18px;background:var(--panel,var(--glass));color:var(--ink)}.wf-top{display:flex;justify-content:space-between;align-items:start;gap:12px;flex-wrap:wrap}.wf-top h2,.wf-lane h3,.wf-stage h3,.wf-component-group h3{margin:0}.wf-note{color:var(--muted);font-size:.9em;line-height:1.5;margin:5px 0 12px}.wf-lane{border-top:1px solid var(--line,var(--border));padding:16px 0}.wf-row{display:flex;align-items:stretch;gap:8px;overflow-x:auto;padding:4px 2px 12px;scroll-snap-type:x proximity}.wf-stage{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;padding:13px;border:1px solid var(--line,var(--border));background:var(--surface,var(--control));border-radius:12px;scroll-snap-align:start}.wf-row .wf-stage{flex:0 0 205px}.wf-stage h3{font-size:1em}.wf-stage p{font-size:.88em;color:var(--muted);margin:0 0 6px;flex:1}.wf-stage button{font-size:.8em;padding:6px 9px}.wf-status{font-size:.65em;font-weight:700;letter-spacing:.04em;color:var(--muted)}.wf-status.accepted,.wf-status.qualified, .wf-status.amended,.wf-status.pass{color:var(--pass,var(--edge))}.wf-metric{font-size:1.65rem;font-weight:700;color:var(--ink)}.wf-status.delivered,.wf-status.prepared,.wf-status.registered{color:var(--pass,var(--edge))}.wf-status.partial,.wf-status.hold{color:var(--hold,var(--edge))}.wf-arrow,.wf-down{color:var(--gold,var(--edge));align-self:center;font-size:1.3em;font-weight:bold}.wf-depth{max-width:820px;margin:20px auto;display:grid;gap:8px}.wf-depth>.wf-stage{width:min(100%,440px);justify-self:center}.wf-depth .wf-down{text-align:center}.wf-component-group{margin:14px 0;border:1px dashed var(--line,var(--border));padding:12px;border-radius:14px}.wf-components{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.wf-dialog{max-width:min(620px,94vw);max-height:88vh;overflow:auto;color:var(--ink);background:var(--panel,var(--control));border:1px solid var(--line,var(--border));border-radius:15px;padding:20px;font:14px/1.45 system-ui;z-index:100}.wf-dialog::backdrop{background:#0009}.wf-dialog h2{margin:0}.wf-dialog form{display:flex;flex-wrap:wrap;gap:8px}.wf-dialog label{display:grid;gap:4px;width:100%;font-weight:600}.wf-dialog textarea,.wf-dialog input,.wf-dialog select{width:100%;padding:8px;color:var(--ink);background:var(--surface,var(--control));border:1px solid var(--line,var(--border));border-radius:8px;font:inherit}.wf-dialog textarea{font-family:monospace}.wf-dialog button{padding:7px 10px}.wf-dialog [role=status]{width:100%}.wf-contract-mini{font-size:11px;white-space:nowrap}';
document.head.append(css);
window.ProamWorkflows={lanes,v03Lanes,priorLanes,depth,controls,lenses,metrics,byId,openContract,showBindings,mount,linkFor};
})();