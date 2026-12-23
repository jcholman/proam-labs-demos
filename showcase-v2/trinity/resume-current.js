/* proAM Labs RTS current-version resolver v0.1
 * Read-only public presentation over the governed RTS Resume View Register.
 * No private source document URL or referee data is consumed or published.
 * The register changes as RTS registers artifacts; site code remains unchanged.
 */
(function(){
 'use strict';
 var root=document.getElementById('rtsCurrentVersions');if(!root)return;
 var SHEET_ID='14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M';
 var GID='2026120401', publicPrefix='https://jcholman.github.io/proam-labs-demos/showcase/trinity/';
 var sourceUrl='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/edit?gid='+GID+'#gid='+GID;
 var state=document.getElementById('rvStatus'),cards=document.getElementById('rvCards'),refresh=document.getElementById('rvRefresh');
 var current=[],busy=false,requestSerial=0,refreshTimer=null,trackerLatest={},trackerBusy=false;
 var fallback=[
  {key:'MASTER',name:'The Master',type:'Master resume',working:'v3.1',state:'PRIVATE WORKING',publicVersion:'v0.3.1',publicUrl:publicPrefix+'v0-3-1/master.html',publicApproved:'YES',req:'',updated:'2026-12-04',note:'Private working version is not exposed through the public demo.'},
  {key:'TRINITY_BI',name:'Business Intelligence & Analytics Leadership',type:'Trinity expression',working:'v0.3.2 candidate',state:'DRAFT / NOT PUBLISHED',publicVersion:'v0.3.1',publicUrl:publicPrefix+'v0-3-1/business-intelligence.html',publicApproved:'YES',req:'',updated:'2026-12-04',note:'The published preview remains the prior version.'},
  {key:'TRINITY_AI',name:'AI & Technical Product Leadership',type:'Trinity expression',working:'v0.3.2 candidate',state:'DRAFT / NOT PUBLISHED',publicVersion:'v0.3.1',publicUrl:publicPrefix+'v0-3-1/ai-product.html',publicApproved:'YES',req:'',updated:'2026-12-04',note:'The published preview remains the prior version.'},
  {key:'TRINITY_DATA',name:'Data Governance & Integration Architecture',type:'Trinity expression',working:'v0.3.2 candidate',state:'DRAFT / NOT PUBLISHED',publicVersion:'v0.3.1',publicUrl:publicPrefix+'v0-3-1/data-governance.html',publicApproved:'YES',req:'',updated:'2026-12-04',note:'The published preview remains the prior version.'},
  {key:'UPS_R26025132',name:'UPS — Senior Analyst, AI Governance Platform',type:'Opportunity resume',working:'v0.3',state:'DRAFT — CANDIDATE REVIEW',publicVersion:'',publicUrl:'',publicApproved:'NO',req:'R26025132',updated:'2026-12-04',note:'Latest working document is linked from the live RTS tracker; not a released public resume.'},
  {key:'COVER_GENERIC',name:'Generic purpose-led cover letter',type:'Cover letter',working:'v0.2',state:'PRIVATE WORKING',publicVersion:'',publicUrl:'',publicApproved:'NO',req:'',updated:'2026-12-04',note:'Working template retained in governed documents.'},
  {key:'COVER_UPS_R26025132',name:'UPS purpose-led cover letter',type:'Cover letter',working:'v0.2',state:'DRAFT — CANDIDATE REVIEW',publicVersion:'',publicUrl:'',publicApproved:'NO',req:'R26025132',updated:'2026-12-04',note:'Stored in opportunity package; not approved for public preview.'}
 ];
 function cell(x){return x==null?'':String(x.f!=null?x.f:x.v!=null?x.v:'').trim();}
 function liveRows(payload){
  if(!payload||payload.status!=='ok'||!payload.table||!Array.isArray(payload.table.rows))throw Error('unavailable registry');
  var result=payload.table.rows.map(function(row){
   var c=(row.c||[]).map(cell);
   return {key:c[0],name:c[1],type:c[2],working:c[3],state:c[4],publicVersion:c[5],publicUrl:c[6],publicApproved:c[7],req:c[8],updated:c[9],note:c[10]};
  }).filter(function(x){return !!x.key&&!!x.name&&!/asset key/i.test(x.key);});
  var keys={};result=result.filter(function(x){if(keys[x.key])return false;keys[x.key]=true;return true;});
  if(!result.some(function(x){return x.key==='MASTER';})||!result.some(function(x){return x.key==='UPS_R26025132';}))throw Error('registry incomplete');
  return result;
 }
 function element(tag,cls,txt){
  var node=document.createElement(tag);if(cls)node.className=cls;if(txt!=null)node.textContent=txt;return node;
 }
 function publicPreviewURL(x){
  // Never render private Drive URLs, arbitrary external destinations or unapproved drafts as published previews.
  if(x.publicApproved!=='YES'||!x.publicVersion||!x.publicUrl)return null;
  try{var u=new URL(x.publicUrl);return u.protocol==='https:'&&u.href.indexOf(publicPrefix)===0?u.href:null;}catch(e){return null;}
 }
 function trackerURL(req){return 'https://jcholman.github.io/proam-labs-demos/rts-checkpoint-pilot-v0-3/?case='+encodeURIComponent(req)+'#rtsTrackerMirror';}
 function render(items,live){
  current=items.slice();cards.textContent='';
  items.forEach(function(x){
   var box=element('article','rv-card');
   var top=element('div','rv-meta');
   top.append(element('span','rv-kind',x.type||'Resume'));
   top.append(element('span','rv-date',x.updated||'Date not recorded'));
   box.append(top,element('h3','rv-title',x.name));
   var work=element('div','rv-version');work.append(element('strong',null,'Current work: '));work.append(element('span',null,x.working||'Not recorded'));box.append(work);
   box.append(element('p','rv-state',x.state||'Status not recorded'));
   var pub=publicPreviewURL(x);
   if(pub){
    var preview=element('a','rv-link', 'Open published preview · '+x.publicVersion);
    preview.href=pub;preview.target='_blank';preview.rel='noopener noreferrer';box.append(preview);
    if(x.working!==x.publicVersion)box.append(element('p','rv-note','Published preview is a prior approved version, not the current working draft.'));
   }else if(x.req){
    var latest=trackerLatest[x.req]||null;
    if(latest&&latest.url){
      var fileLink=element('a','rv-link','Open latest tracker-linked resume');
      fileLink.href=latest.url;fileLink.target='_blank';fileLink.rel='noopener noreferrer';box.append(fileLink);
      box.append(element('p','rv-note','LIVE TRACKER · '+(latest.version||'Working version recorded in RTS')+' · review required; not ready to submit.'));
    }
    var a=element('a','rv-secondary-link','Review the opportunity and history in RTS');
    a.href=trackerURL(x.req);box.append(a);
    if(!latest)box.append(element('p','rv-note','Open the live tracker to resolve the latest working file. No public-approved resume is registered.'));
   }else box.append(element('p','rv-note','Private working source; no public resume link.'));
   if(x.note)box.append(element('p','rv-note',x.note));
   cards.append(box);
  });
  var found=items.length,now=live?'LIVE REGISTER':'DATED FALLBACK';
  state.textContent=now+' · '+found+' version pointers · '+(live?'last checked '+new Date().toLocaleString():'reconnect for current status');
  root.setAttribute('data-source',live?'live':'fallback');
 }
 function safeTrackerDocument(url){
  // The existing public RTS Opportunity Inventory already makes its current document link public.
  // Do not trust arbitrary URLs, and never fetch any document bytes.
  var text=String(url||'').trim();
  if(!/^https:\/\//i.test(text))return null;
  try{
   var u=new URL(text);
   if(u.hostname==='docs.google.com'&&/^\/document\/d\/[-\w]+\/edit/.test(u.pathname))return u.href;
   if(u.hostname==='drive.google.com'&&/^\/file\/d\/[-\w]+\/view/.test(u.pathname))return u.href;
  }catch(e){}
  return null;
 }
 function loadOpportunityTracker(){
  if(trackerBusy)return;trackerBusy=true;
  var callback='__proamRtsResumeTrackerResponse',script=document.createElement('script'),settled=false;
  var timeout=setTimeout(function(){finish(null);},11000);
  function finish(payload){
   if(settled)return;settled=true;clearTimeout(timeout);trackerBusy=false;script.remove();
   try{delete window[callback];}catch(e){window[callback]=undefined;}
   try{
    if(!payload||payload.status!=='ok'||!Array.isArray(payload.table.rows))return;
    var changed={};
    payload.table.rows.forEach(function(row){
     var c=row.c||[];
     var req=cell(c[3]),url=safeTrackerDocument(cell(c[22])),resumeState=cell(c[9]);
     if(!req||!url)return;
     // The tracker is the latest working pointer; it does not grant ATS or publication authority.
     var ver=(resumeState.match(/\bv\d+(?:\.\d+){1,2}\b/i)||[])[0]||'';
     changed[req]={url:url,version:ver};
    });
    trackerLatest=changed;
    render(current.length?current:fallback,root.getAttribute('data-source')==='live');
   }catch(e){}
  }
  window[callback]=finish;
  script.onerror=function(){finish(null);};
  script.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?gid=1043935481'+
    '&range=A4:AB500&headers=1&tqx='+encodeURIComponent('out:json;responseHandler:'+callback)+'&_='+Date.now();
  document.head.append(script);
 }
 function refreshData(){
  if(busy)return;busy=true;var thisRequest=++requestSerial;
  state.textContent='Checking current version register…';
  var callback='__proamResumeViewResponse',script=document.createElement('script');
  var settled=false;
  var timeout=setTimeout(function(){finish(null);},11000);
  function finish(payload){
   if(settled||thisRequest!==requestSerial)return;settled=true;clearTimeout(timeout);busy=false;script.remove();
   try{delete window[callback];}catch(e){window[callback]=undefined;}
   try{if(payload){render(liveRows(payload),true);return;}}catch(e){}
   render(current.length?current:fallback,false);
  }
  window[callback]=function(payload){finish(payload);};
  script.onerror=function(){finish(null);};
  script.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?gid='+GID+
    '&range=A1:K100&headers=1&tqx='+encodeURIComponent('out:json;responseHandler:'+callback)+'&_='+Date.now();
  document.head.append(script);
 }
 function begin(){
  render(fallback,false);
  refreshData();loadOpportunityTracker();
  refresh.addEventListener('click',function(){refreshData();loadOpportunityTracker();});
  refreshTimer=window.setInterval(function(){if(!document.hidden){refreshData();loadOpportunityTracker();}},60000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden){refreshData();loadOpportunityTracker();}});
 }
 begin();
 window.__RTS_CURRENT_RESUMES_READ_ONLY__={
  getSource:function(){return root.getAttribute('data-source');},
  all:function(){return current.map(function(x){return {key:x.key,working:x.working,state:x.state,publicVersion:x.publicVersion,publicApproved:x.publicApproved};});},
  refresh:function(){refreshData();loadOpportunityTracker();},sourceUrl:sourceUrl
 };
})();