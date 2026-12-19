/* proAM Labs · workflow surfaces · candidate v0.1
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
stage('m1','M1 · Scope','Accepted host baseline; reuse evidence.','ACCEPTED'),
stage('m2','M2 · Environment','Accepted isolated environment.','ACCEPTED'),
stage('m3','M3 · Runtime','Independent PASS; Alpha acceptance not recorded in snapshot.','QUALIFIED'),
stage('m4','M4 · Bounded worker','Synthetic execution and delegated capability remain unresolved.','HOLD'),
stage('m5','M5 · Readback','Synthetic export, evidence and independent oracle comparison.','HOLD')];
const rts=[stage('rts-intent','Recognize signal','Identify intent and scope.'),stage('rts-contract','Select RTS contract','Resolve approved capability and conditions.'),stage('rts-execute','Bounded execution','Obtain authorization before action.'),stage('rts-receipt','Receipt & review','Record result; independent review when required.')];
const demo=[stage('demo-intent','Demo intent','Identify experience and target environment.'),stage('demo-build','Build candidate','Prepare Basic Demo candidate.'),stage('demo-qualify','Qualify','Validate behavior, evidence and release boundary.'),stage('demo-release','Release decision','Explicit Alpha approval for any PREVIEW / PRODUCTION promotion.')];
const depth=[
stage('observation','Observation','Source, provenance, purpose and scope.'),
stage('crp','CRP','Inspect the CRP package boundary; exact contract binding pending.'),
stage('psi','Ψ(u) package','Inspect the observation-specific understanding package; binding pending.'),
stage('c01','C01','Observation component · contract and evidence not bound.'),
stage('c02','C02','Observation component · contract and evidence not bound.'),
stage('c03','C03','Observation component · contract and evidence not bound.'),
stage('c04','C04','Observation component · contract and evidence not bound.'),
stage('c05','C05','Observation component · contract and evidence not bound.'),
stage('c06','C06','Observation component · contract and evidence not bound.'),
stage('c07','C07','Observation component · contract and evidence not bound.'),
stage('convergence','Convergence','Relate qualified package evidence; actual observation replay not authorized.'),
stage('review','Independent qualification','Evidence, readback, disposition and human acceptance.'),
stage('learning','Learning Graph','Preserve qualified understanding; ingestion does not imply canonization.')];
const lanes=[{title:'Article publication',summary:'11 amended prompts · 2 organizational packages · 8 copied publication assets',stages:editorial},{title:'Qualification · M1–M5',summary:'2 accepted · 1 independently qualified · 2 HOLD',stages:qualification},{title:'RTS',summary:'Contract selection candidate · work count not connected',stages:rts},{title:'Demo publication',summary:'Release workflow candidate · work count not connected',stages:demo}];
const all=[...lanes.flatMap(l=>l.stages),...depth], byId=new Map(all.map(s=>[s.id,s]));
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
 const render=()=>{root.replaceChildren();root.classList.add('wf-surface');const top=node('div','wf-top');const heading=node('div');heading.append(node('h2','',mode==='depth'?'Convergence · observation depth':'Operational workflows · breadth'),node('p','wf-note',mode==='depth'?'Candidate relationship view · contract sequence and per-component counts not yet qualified.':'Dated reference counts, not live telemetry · December 18–19, 2026.'));const settings=node('button','','Manage contract links');settings.type='button';settings.onclick=()=>showBindings();top.append(heading,settings);root.append(top);
 if(mode==='depth'){const wrap=node('div','wf-depth');const add=s=>{if(wrap.children.length)wrap.append(node('div','wf-down','↓'));wrap.append(stageCard(s))};depth.slice(0,3).forEach(add);wrap.append(node('div','wf-down','↓'));const group=node('section','wf-component-group');group.append(node('h3','','Observation components · C01–C07'),node('p','wf-note','7 component slots · qualified observation counts unavailable.'));const tiles=node('div','wf-components');depth.slice(3,10).forEach(s=>tiles.append(stageCard(s)));group.append(tiles);wrap.append(group);depth.slice(10).forEach(add);root.append(wrap)}
 else {for(const lane of lanes){const section=node('section','wf-lane');section.append(node('h3','',lane.title),node('p','wf-note',lane.summary));const row=node('div','wf-row');row.tabIndex=0;row.setAttribute('aria-label',lane.title+' stages, scroll horizontally');lane.stages.forEach((s,i)=>{if(i)row.append(node('span','wf-arrow','→'));row.append(stageCard(s))});section.append(row);root.append(section)}}
 root.append(node('p','wf-note','Athena contract selection and execution are future integration capabilities. This surface opens references only; no automatic execution, qualification, publication or canonical promotion.'))};
 render();window.addEventListener('proam-contract-links-changed',render)
}
const css=document.createElement('style');css.textContent='.wf-surface{margin:18px 0;padding:20px;border:1px solid var(--line,var(--border));border-radius:18px;background:var(--panel,var(--glass));color:var(--ink)}.wf-top{display:flex;justify-content:space-between;align-items:start;gap:12px;flex-wrap:wrap}.wf-top h2,.wf-lane h3,.wf-stage h3,.wf-component-group h3{margin:0}.wf-note{color:var(--muted);font-size:.9em;line-height:1.5;margin:5px 0 12px}.wf-lane{border-top:1px solid var(--line,var(--border));padding:16px 0}.wf-row{display:flex;align-items:stretch;gap:8px;overflow-x:auto;padding:4px 2px 12px;scroll-snap-type:x proximity}.wf-stage{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;padding:13px;border:1px solid var(--line,var(--border));background:var(--surface,var(--control));border-radius:12px;scroll-snap-align:start}.wf-row .wf-stage{flex:0 0 205px}.wf-stage h3{font-size:1em}.wf-stage p{font-size:.88em;color:var(--muted);margin:0 0 6px;flex:1}.wf-stage button{font-size:.8em;padding:6px 9px}.wf-status{font-size:.65em;font-weight:700;letter-spacing:.04em;color:var(--muted)}.wf-status.accepted,.wf-status.qualified,.wf-status.amended{color:var(--pass,var(--edge))}.wf-status.hold{color:var(--hold,var(--edge))}.wf-arrow,.wf-down{color:var(--gold,var(--edge));align-self:center;font-size:1.3em;font-weight:bold}.wf-depth{max-width:820px;margin:20px auto;display:grid;gap:8px}.wf-depth>.wf-stage{width:min(100%,440px);justify-self:center}.wf-depth .wf-down{text-align:center}.wf-component-group{border:1px dashed var(--line,var(--border));padding:12px;border-radius:14px}.wf-components{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.wf-dialog{max-width:min(620px,94vw);max-height:88vh;overflow:auto;color:var(--ink);background:var(--panel,var(--control));border:1px solid var(--line,var(--border));border-radius:15px;padding:20px;font:14px/1.45 system-ui;z-index:100}.wf-dialog::backdrop{background:#0009}.wf-dialog h2{margin:0}.wf-dialog form{display:flex;flex-wrap:wrap;gap:8px}.wf-dialog label{display:grid;gap:4px;width:100%;font-weight:600}.wf-dialog textarea,.wf-dialog input,.wf-dialog select{width:100%;padding:8px;color:var(--ink);background:var(--surface,var(--control));border:1px solid var(--line,var(--border));border-radius:8px;font:inherit}.wf-dialog textarea{font-family:monospace}.wf-dialog button{padding:7px 10px}.wf-dialog [role=status]{width:100%}.wf-contract-mini{font-size:11px;white-space:nowrap}';
document.head.append(css);
window.ProamWorkflows={lanes,depth,byId,openContract,showBindings,mount,linkFor};
})();