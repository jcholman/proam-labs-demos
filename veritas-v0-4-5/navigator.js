/* Veritas v0.4.5 — optional human recognition layer.
 * Fixture-only while authenticated inventory binding is HOLD.
 * All displayed project names/descriptions are fictional examples; no source or provider reads.
 */
(function(){'use strict';
var host=document.getElementById('veritas-navigator-slot');if(!host)return;
var isAthena=!!document.getElementById('usi-existing-panel');
var navKey='proam.veritas.navigator.v0.4.5';
var projects=[
{id:'p1',createdAt:'2026-11-30T09:00:00Z',title:'Team Coordination Study',desc:'A fictional project about dividing responsibilities, coordinating handoffs and verifying outcomes independently.',state:'DEMO · PARTIAL',art:'Illustrative banner · no verified delivery',hasImage:true},
{id:'p2',createdAt:'2026-12-02T09:00:00Z',title:'Career Direction Notes',desc:'An example of reflecting on work history, professional alignment and the next useful step.',state:'DEMO · NOT VERIFIED',art:'Example article draft · no verified thumbnail',hasImage:false},
{id:'p3',createdAt:'2026-11-28T09:00:00Z',title:'Morning Recognition Journal',desc:'A hypothetical record of reflections, emerging insights and possible future analyses.',state:'DEMO · PARTIAL',art:'Example reflection only',hasImage:false},
{id:'p4',createdAt:'2026-10-12T09:00:00Z',title:'Community Planning Notes',desc:'An illustrative early idea for helping neighbors, with several directions still open.',state:'DEMO · NOT VERIFIED',art:'No derivative artwork',hasImage:false}
];
// Synthetic creation timestamps solely exercise newest-first ordering. Authenticated inventory must sort verified folder creation time.
projects.sort(function(a,b){return (Date.parse(b.createdAt)||0)-(Date.parse(a.createdAt)||0)||a.title.localeCompare(b.title)});
var selected=null;
try{var saved=sessionStorage.getItem(navKey);if(projects.some(function(p){return p.id===saved}))selected=saved}catch(_){}
if(!isAthena){try{var sourceState=JSON.parse(sessionStorage.getItem('proam.athena.usi.preview.state.v0.4.5')||'null');var handoffTitle=sourceState&&sourceState.state&&sourceState.state.source&&sourceState.state.source.title;if(handoffTitle&&(!selected||!projects.some(function(p){return p.id===selected&&p.title===handoffTitle}))){selected=null;sessionStorage.removeItem(navKey)}}catch(_){}}
host.className='veritas-navigator';
host.setAttribute('aria-label','Veritas browseable Project Navigator demo');
host.innerHTML='<div class="veritas-eyebrow">VERITAS · PROJECT NAVIGATOR v0.4.5</div>'+
'<h3>Change gears — return to prior work</h3>'+
'<p class="veritas-disclosure">Browse Parent Project folder names. These are <strong>fictional examples</strong> because authenticated Drive inventory is not connected.</p>'+
'<div class="veritas-controls"><div class="veritas-select-group"><label for="veritas-project-select">Browse Parent Project folders · newest first</label><select id="veritas-project-select" aria-describedby="veritas-inventory-status"></select></div>'+
'<div class="veritas-search-group"><label for="veritas-project-search">Filter projects (optional)</label><input id="veritas-project-search" type="search" placeholder="Filter after browsing, if useful" autocomplete="off"></div></div>'+
'<p class="veritas-disclosure" id="veritas-inventory-status" role="status"></p>'+
'<div class="veritas-summary"><div class="veritas-image" id="veritas-cover"><span class="veritas-placeholder">Optional image preview</span></div><div>'+
'<strong id="veritas-current">Select a project to preview</strong><p class="veritas-desc" id="veritas-desc">See available project context before you choose.</p>'+
'<p class="veritas-state" id="veritas-state">Actual source, Notebook and derivative states: NOT VERIFIED</p>'+
'<span class="veritas-asset" id="veritas-asset">No live provider discovery</span>'+
'<div class="veritas-actions"><button type="button" id="veritas-enlarge" hidden>Enlarge preview</button><button type="button" id="veritas-clear">Show all folders</button></div></div></div>'+
'<p class="veritas-disclosure" id="veritas-context-note">Original thread title is a browsing clue, not authoritative observation metadata. Source coverage and the four execution choices remain separately qualified.</p>';
var search=document.getElementById('veritas-project-search'),select=document.getElementById('veritas-project-select');
var source=document.getElementById('hv-title');
var cover=document.getElementById('veritas-cover');
var modal=document.createElement('dialog');modal.className='veritas-preview-dialog';
modal.innerHTML='<h3>Example visual asset</h3><img alt="Synthetic abstract Veritas banner, not a source photograph" src="../veritas-v0-4-5/sample-cover.svg"><p>Static review illustration only. Real thumbnails require authenticated, permission-checked provenance and image-readback qualification.</p><button type="button" id="veritas-close-preview">Close preview</button>';
document.body.appendChild(modal);
document.getElementById('veritas-close-preview').addEventListener('click',function(){modal.close()});
function find(){return projects.find(function(p){return p.id===selected})}
function list(){
var term=search.value.trim().toLowerCase(),results=projects.filter(function(p){return p.title.toLowerCase().includes(term)});
select.replaceChildren();
var opt=document.createElement('option');opt.value='';opt.textContent=results.length?'Browse example folders · choose one':'No matching example folders';select.appendChild(opt);
results.forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=p.title;select.appendChild(o)});
select.value=results.some(function(p){return p.id===selected})?selected:'';
select.disabled=!results.length;
document.getElementById('veritas-inventory-status').textContent='DEMO INVENTORY — '+results.length+' of '+projects.length+' fictional folders shown · newest examples first by synthetic folder creation date. Real folder scanning: NOT CONNECTED.';
}
function paint(){
var p=find(),current=document.getElementById('veritas-current'),desc=document.getElementById('veritas-desc'),state=document.getElementById('veritas-state'),asset=document.getElementById('veritas-asset'),enlarge=document.getElementById('veritas-enlarge');
cover.replaceChildren();enlarge.hidden=true;
if(!p){current.textContent='Select a project to preview';desc.textContent='Browse a parent folder name without needing to recall its exact title.';state.textContent='Actual source / coverage / Notebook: NOT VERIFIED';asset.textContent='No qualified image required';var blank=document.createElement('span');blank.className='veritas-placeholder';blank.textContent='Optional image preview';cover.append(blank);return}
current.textContent=p.title;desc.textContent=p.desc;state.textContent='Illustrative source coverage: '+p.state+'. Actual Drive source: NOT VERIFIED.';asset.textContent=p.art+' · Notebook NOT VERIFIED';
if(p.hasImage){var img=document.createElement('img');img.src='../veritas-v0-4-5/sample-cover.svg';img.alt='Synthetic abstract banner example, not recovered source art';img.addEventListener('click',show);cover.append(img);enlarge.hidden=false}
else{var empty=document.createElement('span');empty.className='veritas-placeholder';empty.textContent='No image available — selection still works';cover.append(empty)}
if(!isAthena){var status=document.getElementById('hv-status');if(status&&!document.querySelector('#hv-facts .hv-fact[data-state="SOURCE READY"]'))status.textContent='Project preview selected: '+p.title+'. No authenticated source lookup or Notebook inventory was performed.';}
}
function show(){if(modal.showModal)modal.showModal()}
document.getElementById('veritas-enlarge').addEventListener('click',show);
document.getElementById('veritas-clear').addEventListener('click',function(){search.value='';list();select.focus()});
search.addEventListener('input',list);
function hasDraft(){return Array.from(document.querySelectorAll('textarea')).some(function(el){return el.value.trim()!==''})}
function switchProject(id){
if(!projects.some(function(p){return p.id===id}))return;
if(!isAthena&&selected!==id&&hasDraft()&&!window.confirm('You have local text in this project. Changing projects will leave this tab\'s current draft. Continue?')){list();return;}
if(!isAthena&&selected!==id){
 // Invalidate old handoff and operation eligibility before reloading into a source-unverified preview.
 try{['proam.athena.usi.preview.handoff.v0.4.5','proam.athena.usi.preview.state.v0.4.5','proam.fieldnote.choice.v0.4.5','proam.fieldnote.continuity-feedback.v0.4.5','proam.veritas.local-fieldnote.v0.4.5'].forEach(function(k){sessionStorage.removeItem(k)});sessionStorage.setItem(navKey,id)}
 catch(_){document.getElementById('veritas-context-note').textContent='Browser tab storage unavailable. Project context was not switched.';list();return}
 location.reload();return;
}
selected=id;
try{sessionStorage.setItem(navKey,id)}catch(_){}
if(isAthena&&source){source.value=find().title;document.getElementById('hv-entry-status').textContent='Example folder selected. The title is a suggested lookup string only. Real source and manifest verification remain unavailable on this public page.'}
list();paint();
}
select.addEventListener('change',function(){if(select.value)switchProject(select.value)});
list();paint();
}());
