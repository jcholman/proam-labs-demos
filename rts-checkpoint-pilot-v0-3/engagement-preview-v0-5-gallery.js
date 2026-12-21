
(function () {
  'use strict';
  // Public, read-only companion to the v0.3 browser-local checkpoint instrument.
  // Google Sheets is the live navigation/state source; verified version links in snapshot are a dated archive.
  var SHEET_ID='14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M', GID='1043935481';
  var SHEET_URL='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/edit?gid='+GID+'#gid='+GID;
  var root=document.getElementById('rtsSheetGallery'); if(!root)return;
  var el=function(id){return document.getElementById(id);};
  var snapshot=[],cases=[],selected=null,source='loading',lastChecked='',inFlight=false;
  var packageRecords={},packageInFlight=false,packageStatus='unavailable';
  var status=el('sgStatus'),track=el('sgTrack'),detail=el('sgDetail'),position=el('sgPosition');
  var filters={search:'',type:'all',path:'ALL'};
  var preferredCase=(new URLSearchParams(window.location.search).get('case')||'').trim();
  var explicitInitialCase=Boolean(preferredCase),userNavigated=false;
  function applyRequestedSelection(){
    var match=cases.find(function(x){return preferredCase && (x.requisition===preferredCase || key(x)===preferredCase);});
    var autoNewest=source==='live'&&!explicitInitialCase&&!userNavigated;
    if(!match && (!selected||autoNewest)) match=filtered()[0]||null; // latest confirmed work first
    if(match && (!selected || preferredCase || autoNewest)){selected=key(match);preferredCase='';}
  }
  window.__RTS_GALLERY_READ_ONLY__={
    getCurrent:function(){return cases.find(function(x){return key(x)===selected;})||null;},
    getSource:function(){return source;},
    select:function(identity){var found=filtered().find(function(x){return x.requisition===identity || key(x)===identity;});if(found)select(found);return !!found;},
    all:function(){return cases.slice().sort(byRecentActivity);},
    visible:function(){return filtered();},pathOf:pathOf,pathBadge:pathBadge
  };
  var headers=['Opportunity','Qualified','Aligned','Resume presented','Resume verified','Ready to submit','Receipt verified','Outcome observed'];

  function str(x){return x==null?'':String(x).trim();}
  function safeUrl(value){
    // An empty or relative value is NOT a receipt. Never resolve missing evidence to this page.
    var input=str(value);
    if(!input || input.slice(0,8).toLowerCase()!=='https://')return null;
    try{var url=new URL(input);return url.protocol==='https:'?url.href:null;}catch(e){return null;}
  }
  function key(x){return [x.company||'',x.requisition||x.role||''].join('|');}
  function safePackageUrl(raw){
    var u=safeUrl(raw);
    if(!u)return null;
    try{
      var p=new URL(u);
      return (p.hostname==='drive.google.com'&&/^\/file\/d\/[-\w]+\/view/.test(p.pathname))?p.href:null;
    }catch(e){return null;}
  }
  function currentPackage(requisition){
    return source==='live'&&packageStatus==='live'&&packageRecords[requisition]||null;
  }

  function output(name,value,klass){
    var e=document.createElement(name);if(value!=null)e.textContent=str(value);if(klass)e.className=klass;return e;
  }
  // Inline Lucide outline paths keep action icons available without third-party runtime scripts.
  var lucidePaths={
    'route':'<circle cx="6" cy="18" r="2"/><path d="M9 18h6.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="4" r="2"/>',
    'shield-check':'<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.3-2.7a1 1 0 0 1 1.4 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
    'zap':'<path d="M4 14a1 1 0 0 1-.8-1.6l10-11a.5.5 0 0 1 .8.5l-2 7h7a1 1 0 0 1 .8 1.6l-10 11a.5.5 0 0 1-.8-.5l2-7Z"/>',
    'circle-help':'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4"/><path d="M12 17h.01"/>',
    'folder':'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-9l-2-3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
    'file-text':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'clipboard-check':'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><path d="m9 14 2 2 4-4"/>',
    'file-user':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="12" cy="13" r="2"/><path d="M9 19a3 3 0 0 1 6 0"/>',
    'receipt':'<path d="M4 2v20l4-2 4 2 4-2 4 2V2l-4 2-4-2-4 2-4-2Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/>',
    'external-link':'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'book-open':'<path d="M12 7v14"/><path d="M3 18V5a1 1 0 0 1 1-1h4a4 4 0 0 1 4 4 4 4 0 0 1 4-4h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5a3 3 0 0 0-3 3 3 3 0 0 0-3-3H4a1 1 0 0 1-1-1Z"/>',
    'chart-no-axes-combined':'<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.5 8.5-5-5L2 13"/><path d="M16 3h6v6"/>'
  };
  function lucide(name){
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');
    svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
    svg.setAttribute('width','19');svg.setAttribute('height','19');svg.setAttribute('aria-hidden','true');
    svg.classList.add('sg-lucide');
    svg.innerHTML=lucidePaths[name]||lucidePaths['file-text'];
    return svg;
  }
  function link(label,href,hint,iconName,local){
    // Relative navigation is only allowed for explicitly marked same-site UI routes.
    // Source documents, ATS URLs and receipt evidence must remain explicit HTTPS.
    var resolved=null;
    if(local){try{resolved=new URL(href,window.location.href);if(resolved.origin!==window.location.origin)resolved=null;}catch(e){resolved=null;}}
    else resolved=safeUrl(href);
    if(!resolved)return null;
    var a=output('a',null,iconName?'sg-action-link':'');
    a.href=resolved.href||resolved;a.target='_blank';a.rel='noopener noreferrer';
    if(iconName){
      a.append(lucide(iconName));
      var copy=output('span',null,'sg-action-copy');
      copy.append(output('strong',label));
      if(hint)copy.append(output('em',hint));
      a.append(copy,lucide('external-link'));
    }else{
      a.textContent=label;
      if(hint)a.append(output('em',hint));
    }
    return a;
  }
  function safeCell(cell){if(!cell)return'';return str(cell.f!=null?cell.f:cell.v);}
  function normalizeTable(payload){
    if(!payload||payload.status!=='ok'||!payload.table||!Array.isArray(payload.table.rows))throw Error('The sheet returned no usable table.');
    var out=payload.table.rows.map(function(r,i){
      var a=Array.from({length:30},function(_,j){return safeCell((r.c||[])[j]);});
      return {
        row:i+5,qualified:a[0],company:a[1],role:a[2],requisition:a[3],location:a[4],
        sourceDescription:a[5],lifecycle:a[6],package:a[7],alignment:a[8],resumeState:a[9],
        authorization:a[10],application:a[11],submissionDate:a[12],interview:a[13],
        outcome:a[14],risk:a[16],sourceUrl:a[20],folderUrl:a[18],
        alignmentUrl:a[21],resumeUrl:a[22],applicationUrl:a[23],receiptUrl:a[24],
        atsUsed:a[25],employerAtsUrl:a[26],notes:a[27],activityDate:a[28],activityBasis:a[29]
      };
    }).filter(function(x){return x.company&&x.role&&x.company.toLowerCase()!=='company';});
    if(!out.length)throw Error('The public tracker returned no opportunity rows.');
    return out.map(function(x){
      var old=snapshot.find(function(y){return key(y)===key(x);});
      x.archives=old?old.archives||[]:[];
      x.warning=old?old.warning||'':'';
      return x;
    });
  }
  function submissionVerified(x){
    // Shared read-only interpretation keeps gallery and checkpoint mirror consistent.
    var evidence=window.__RTS_EVIDENCE_STATUS__;
    return !!(evidence&&evidence.submissionVerified(x));
  }
  function usableResume(x){
    // Refuse to endorse the GEHA-named file as the Advantage Tech role's resume.
    if(x.company==='Advantage Tech'&&x.role==='Sr. AI Context Engineer')return false;
    return !!safeUrl(x.resumeUrl)||(x.archives||[]).some(function(v){return v.type==='PDF'||v.type==='Word';});
  }
  function stages(x){
    var qual=/qualified to work|in preparation|ready to submit|submitted/i.test(x.lifecycle);
    // Same governed CP3 interpretation as the read-only checkpoint journey.
    var evidence=window.__RTS_EVIDENCE_STATUS__;
    var acceptAlign=!!(evidence&&evidence.alignmentAccepted(x.alignment));
    var align=acceptAlign||/historical alignment completed/i.test(x.alignment);
    var presented=/checkpoint 4.{0,90}accepted/i.test(x.resumeState);
    var verified=/checkpoint 5.{0,50}accepted/i.test(x.resumeState);
    var ready=/^authorized|^ready to submit|\bready_to_submit\b/i.test(x.authorization);
    var submitted=submissionVerified(x);
    var outcome=x.outcome&&!/^(open|unknown|not verified|not measured)/i.test(x.outcome);
    return [
      'recorded',qual?'recorded':'open',acceptAlign?'accepted':align?'historical':'open',
      presented?'accepted':usableResume(x)?'historical':'open',
      verified?'accepted':'open',ready?'accepted':'open',
      submitted?'accepted':'open',outcome?'recorded':'open'
    ];
  }
  function ownerReported(x){return /user.reported.submitted/i.test(str(x.application));}
  function career(x){return window.__RTS_EVIDENCE_STATUS__?.careerWorkflow(x)||null;}
  var pathDefs={
    LEGACY:{name:'Original RTS',icon:'route',subtitle:'Eight-step checkpoint workflow',description:'Historical process, measurements and proof of work.'},
    FULL:{name:'Fully Qualified Engagement',icon:'shield-check',subtitle:'Ten-step career engagement',description:'Mutual alignment, bespoke preparation, QA and human review.'},
    EXPEDITED:{name:'Expedited Review',icon:'zap',subtitle:'Quick QA or Trinity Quick Apply',description:'Human-led action while outstanding qualification remains visible.'},
    UNSELECTED:{name:'Path not selected',icon:'circle-help',subtitle:'Awaiting path decision',description:'No workflow route is established in the available evidence.'}
  };
  function pathOf(x){
    var c=career(x),route=c?c.route:'LEGACY',def=pathDefs[route]||pathDefs.UNSELECTED;
    return {route:pathDefs[route]?route:'UNSELECTED',name:def.name,icon:def.icon,subtitle:def.subtitle,description:def.description,detail:c&&route==='EXPEDITED'?c.path:def.subtitle};
  }
  function pathBadge(x){
    var p=pathOf(x),badge=output('span',null,'sg-path-badge path-'+p.route.toLowerCase());
    badge.append(lucide(p.icon),output('span',p.name));
    return badge;
  }
  function renderPaths(){
    var counts={LEGACY:0,FULL:0,EXPEDITED:0,UNSELECTED:0};
    cases.forEach(function(x){counts[pathOf(x).route]++;});
    var target=el('sgPaths');
    ['LEGACY','FULL','EXPEDITED'].forEach(function(route){
      var def=pathDefs[route],button=target.querySelector('[data-path="'+route+'"]');
      if(!button){
        button=output('button',null,'sg-path-button path-'+route.toLowerCase());
        button.type='button';button.dataset.path=route;
        var header=output('span',null,'sg-path-button-head');
        header.append(lucide(def.icon),output('strong',def.name),output('span','0','sg-path-count'));
        button.append(header,output('span',def.subtitle,'sg-path-subtitle'),output('span',def.description,'sg-path-description'));
        button.addEventListener('click',function(){setPath(filters.path===route?'ALL':route);});
        target.append(button);
      }
      button.querySelector('.sg-path-count').textContent=counts[route];
      button.setAttribute('aria-pressed',String(filters.path===route));
    });
    el('sgPathAll').setAttribute('aria-pressed',String(filters.path==='ALL'));
    el('sgPathAllCount').textContent='('+cases.length+')';
    el('sgPathNote').textContent=(filters.path==='ALL'?'Showing all paths.':('Filtering: '+pathDefs[filters.path].name+'.'))+
      (counts.UNSELECTED?' '+counts.UNSELECTED+' awaiting path selection; available under All paths.':'');
  }
  function setPath(route){filters.path=route;userNavigated=true;render();track.scrollLeft=0;}

  function stateName(x){var c=career(x);if(c)return c.closed?'Closed · source unavailable':c.submitted?'Submission verified · '+(c.hold?'qualification open':'review status recorded'):c.prepOnly?'Preparation only · qualification open':/ATS unavailable/i.test(x.notes)?'ATS unavailable · qualification open':c.qualification;return submissionVerified(x)?(x.requisition==='R26025132'?'Submitted · Workday Pending':'Submission verified'):/blocked/i.test(x.package)?'Artifact blocked':ownerReported(x)?'Owner reports submitted · receipt pending':/not authorized/i.test(x.authorization)?'Readiness not authorized':x.lifecycle||'Status not recorded';}
  function validDate(s){return /^20\d{2}-(?:0[1-9]|1[0-2])-(?:[0-2]\d|3[01])$/.test(str(s))?str(s):'';}
  function byRecentActivity(a,b){
    // The authoritative activity date is explicitly maintained in the RTS tracker.
    // Older rows/snapshots fall back to submitted or qualification dates without fabricating a work event.
    var aDate=validDate(a.activityDate)||validDate(a.submissionDate)||validDate(a.qualified);
    var bDate=validDate(b.activityDate)||validDate(b.submissionDate)||validDate(b.qualified);
    if(aDate!==bDate)return aDate>bDate?-1:1;
    var aQual=validDate(a.qualified),bQual=validDate(b.qualified);
    if(aQual!==bQual)return aQual>bQual?-1:1;
    return (b.row||0)-(a.row||0);
  }
  function filtered(){
    return cases.filter(function(x){
      if(filters.path!=='ALL'&&pathOf(x).route!==filters.path)return false;
      if(filters.type==='resume'&&!usableResume(x))return false;
      if(filters.type==='verified'&&!submissionVerified(x))return false;
      if(filters.type==='qualifying'&&!(career(x)&&!career(x).closed&&career(x).hold))return false;
      if(filters.type==='unsubmitted'&&(submissionVerified(x)||ownerReported(x)||/^closed$/i.test(x.lifecycle)))return false;
      if(filters.type==='closed'&&!/^closed$/i.test(x.lifecycle))return false;
      var q=filters.search.trim().toLowerCase();
      return !q||[x.company,x.role,x.requisition,x.location,x.lifecycle].join(' ').toLowerCase().indexOf(q)>=0;
    }).sort(byRecentActivity);
  }
  function render(){
    renderPaths();
    var visible=filtered(),count=cases.filter(submissionVerified).length;
    el('sgTotals').textContent=cases.length+' opportunities · '+count+' submission-verified · '+cases.filter(function(x){var c=career(x);return c&&!c.closed&&c.hold;}).length+' qualification open · '+cases.filter(function(x){return /^closed$/i.test(x.lifecycle);}).length+' closed';
    var candidate=visible.find(function(x){return key(x)===selected;});
    if(!candidate){candidate=visible[0]||null;selected=candidate?key(candidate):null;}
    position.textContent=candidate?(visible.indexOf(candidate)+1)+' of '+visible.length:'No matches';
    el('sgPrev').disabled=!candidate||visible.indexOf(candidate)===0;
    el('sgNext').disabled=!candidate||visible.indexOf(candidate)===visible.length-1;
    track.replaceChildren();
    visible.forEach(function(x){
      var button=output('button',null,'sg-tile');button.type='button';
      button.setAttribute('aria-pressed',String(key(x)===selected));
      button.append(output('span',x.company,'sg-company'));
      button.append(output('strong',x.role));
      button.append(output('span',x.requisition||x.location||'No requisition recorded','small muted'));
      var latest=validDate(x.activityDate),reference=latest||validDate(x.submissionDate)||validDate(x.qualified);
      if(reference)button.append(output('span',(latest&& !/fallback/i.test(x.activityBasis)?'Last RTS activity':'Date basis: qualification/submission')+' · '+reference,'small muted'));
      button.append(pathBadge(x));
      button.append(output('span',stateName(x),'sg-foot'));
      button.addEventListener('click',function(){select(x);});
      track.append(button);
    });
    detail.replaceChildren();
    if(candidate)renderDetail(candidate);
    else detail.append(output('p','No opportunities match this filter.','sg-placeholder'));
    window.dispatchEvent(new CustomEvent('rts:sheet-opportunity-selected',{detail:{record:candidate,source:source,checkedAt:lastChecked}}));
  }
  function select(x){
    userNavigated=true;
    selected=key(x);
    // Keep the shareable deep link aligned with the case a person actually selected.
    // This changes navigation only; it is not an RTS state or evidence write.
    try{
      var currentUrl=new URL(window.location.href),chosen=x.requisition||key(x);
      if(currentUrl.searchParams.get('case')!==chosen){
        currentUrl.searchParams.set('case',chosen);
        window.history.replaceState(window.history.state,'',currentUrl.href);
      }
    }catch(e){}
    render();
    var active=track.querySelector('[aria-pressed="true"]');
    if(active){var left=active.offsetLeft-track.offsetLeft-(track.clientWidth-active.clientWidth)/2;track.scrollTo({left:Math.max(0,left),behavior:'smooth'});}
  }
  function renderDetail(x){
    var head=output('div',null,'sg-detail-head'),info=output('div');
    info.append(output('span',x.company.toUpperCase()+(x.requisition?' · '+x.requisition:''),'sg-company'));
    info.append(output('h3',x.role));
    info.append(output('p',[x.location,x.lifecycle,x.package?'Package: '+x.package:''].filter(Boolean).join(' · '),'sg-overview'));
    head.append(info,output('span',stateName(x),'sg-state'+(!submissionVerified(x)?' warn':'')));
    detail.append(head,pathBadge(x));
    var c=career(x);
    if(c){
      var summary=output('div',null,'sg-qa-status-grid');
      [['Workflow path',c.path],['Qualification',c.qualification],['Application',c.application]].forEach(function(p){
        var card=output('div',null,'sg-qa-status-card');card.append(output('strong',p[0]),output('p',p[1]));summary.append(card);
      });
      detail.append(summary,output('p','Next action: '+c.next,'sg-overview'));
    }else{
    detail.append(output('p','Workflow path: Original RTS · eight checkpoints','sg-overview'));
    var timeline=output('div',null,'sg-checkpoints');timeline.setAttribute('aria-label','Eight RTS stage signals, evidence-based; historical stages are not the same as accepted checkpoints.');
    var vals=stages(x);
    headers.forEach(function(title,i){
      var st=vals[i],tile=output('div',null,'sg-stage '+(st==='accepted'||st==='recorded'?'done':st==='historical'?'estimated':''));
      tile.title=title+' — '+(st==='historical'?'Historical evidence only':st==='recorded'?'Source recorded':st==='accepted'?'Accepted or verified':'Not established by sheet');
      tile.append(output('b',String(i+1)));
      tile.append(output('span',title));
      tile.append(output('small',st==='historical'?'History':st==='accepted'?'Accepted':st==='recorded'?'Recorded':'Not verified'));
      timeline.append(tile);
    });
    detail.append(timeline);
    }
    if(ownerReported(x)&&!submissionVerified(x)){
      detail.append(output('p','Owner reports application submitted; no matching external receipt has been verified in the tracker. This does not independently establish readiness authorization or placement time.','sg-warning'));
    }
    // Full-width, two-column action controls on desktop; QA follows below.
    var workflow=output('div',null,'sg-workflow');
    var actions=output('section',null,'sg-workflow-section');
    actions.append(output('h4','Opportunity evidence & current source'));
    var links=output('div',null,'sg-action-grid');
    function addAction(label,url,hint,iconName,local){
      var a=link(label,url,hint,iconName,local);
      if(a)links.append(a);
    }
    // JD -> decision-first alignment -> supporting evidence -> resume -> onward workflow.
    if(safeUrl(x.sourceUrl))addAction(c&&c.closed?'Historical posting':'Original job description',x.sourceUrl,c&&c.closed?'Archived source · not a live application action':'Review employer source and requirements','file-text');
    if(x.company==='UPS' && x.requisition==='R26025132'){
      addAction('Visual alignment · Claim Fidelity','../showcase/trinity/ups-r26025132/alignment-evidence-v0-3.html',
        '7 / 2 / 1 coverage plus ten evidence qualifiers · capture genuine missing experience for Master review',
        'chart-no-axes-combined',true);
      addAction('Prior alignment snapshot · v0.2','../showcase/trinity/ups-r26025132/',
        'Preserved historical candidate fit snapshot — unchanged', 'history',true);
    }else if(safeUrl(x.alignmentUrl)){
      // Until a governed graphical summary is published for this case, its alignment record is the first decision artifact.
      addAction('Candidate alignment assessment',x.alignmentUrl,'Candidate-facing opportunity fit · evidence and disposition','clipboard-check');
    }
    if(safeUrl(x.alignmentUrl) && x.company==='UPS' && x.requisition==='R26025132')
      addAction('Detailed alignment evidence',x.alignmentUrl,'Preserved source-grounded requirement analysis','clipboard-check');
    if(safeUrl(x.resumeUrl)&&!(x.company==='Advantage Tech'&&x.role==='Sr. AI Context Engineer')){
      var acceptedUPS=x.requisition==='R26025132'&&/checkpoint 5.{0,75}accepted/i.test(x.resumeState);
      addAction(acceptedUPS?'Accepted Skills PDF · v0.4.2':source==='live'?'Latest tracker-linked resume':'Resume in dated snapshot',x.resumeUrl,
        acceptedUPS?'Candidate accepted PDF-only final resume; Word and historic ZIPs unchanged':source==='live'?'Working derivative · review status separate':'Dated fallback · inspect current RTS tracker','file-user');
    }
    var pkg=currentPackage(x.requisition);
    if(pkg&&safePackageUrl(pkg.url)){
      var archived=pkg.status==='ARCHIVED_NOT_SUBMITTED';
      addAction(archived?'Historical review ZIP · not submitted':'Alpha application review package',pkg.url,
        archived?'Prior Word/PDF resume and cover-letter package · not the accepted Skills PDF':
          'Resume Word/PDF · purpose-led cover letter · '+pkg.status+' · CP6 '+(pkg.cp6||'NOT VERIFIED'),
        'folder');
      if(x.requisition==='R26025132'&&!submissionVerified(x))
        addAction('CP5 optional improvements — interactive','./optional-improvements.html?case=R26025132',
          'Apply / Hold / Decline · no edits by default · return to original employer source',
          'clipboard-check',true);
    }
    if(safeUrl(x.folderUrl))addAction('Canonical opportunity folder',x.folderUrl,'Full source and derivative inventory','folder');
    if(!c)addAction('Proof of work · printable overview','./proof-of-work.html?case='+encodeURIComponent(x.requisition||x.company+'|'+x.role),'Review preserved evidence and resume history','book-open',true);
    addAction('Trinity professional expressions','../showcase/trinity/','Master and three professional expressions · approved public previews','book-open',true);
    if(safeUrl(x.receiptUrl))addAction(submissionVerified(x)?'Employer submission confirmation':'Recorded receipt reference',x.receiptUrl,
       submissionVerified(x)?'Application Submitted · preserved screenshot; exact confirmation number not shown':'Check receipt provenance and verification status','receipt');
    if(submissionVerified(x)&&safeUrl(x.applicationUrl))
      addAction(x.requisition==='R26025132'?'Workday My Applications · Pending':'Recorded application evidence',x.applicationUrl,x.requisition==='R26025132'?'Active application listing · submitted December 4, 2026':'Review recorded application evidence','clipboard-check');
    if(x.requisition==='R26025132'&&submissionVerified(x))
      addAction('Workday account · track application','https://hcmportal.wd5.myworkdayjobs.com/en-US/Search/userHome',
        'View your active application and any future employer updates','external-link');
    if(safeUrl(x.employerAtsUrl)&&!(c&&c.closed))addAction('Employer ATS'+(x.atsUsed?' · '+x.atsUsed:''),x.employerAtsUrl,submissionVerified(x)?'Employer portal · do not duplicate submission':'Open employer source for human review','external-link');
    if(!links.children.length)actions.append(output('p','No available source links are recorded for this opportunity.','sg-placeholder'));
    else actions.append(links);
    workflow.append(actions);

    var qa=output('section',null,'sg-workflow-section sg-workflow-qa');
    qa.append(output('h4','Resume progression & evidence status'));
    var stateGrid=output('div',null,'sg-qa-status-grid');
    function stateCard(title,value){
      var c=output('div',null,'sg-qa-status-card');
      c.append(output('strong',title));
      c.append(output('p',value||'NOT VERIFIED'));
      return c;
    }
    var liveResume=safeUrl(x.resumeUrl) && !(x.company==='Advantage Tech'&&x.role==='Sr. AI Context Engineer');
    stateGrid.append(stateCard('Tracker resume',liveResume?x.requisition==='R26025132'&&submissionVerified(x)?'PDF v0.4.2 · candidate accepted; ATS file checksum not inspected':'Linked · review status in tracker':(c&&/^prepared|^generic trinity/i.test(x.resumeState)?'Prepared / used · private artifact': 'No supported live resume link')));
    stateGrid.append(stateCard('Readiness',c&&c.submitted?'Human submitted · formal readiness separate':x.authorization||'NOT VERIFIED'));
    if(!c)stateGrid.append(stateCard('Submission',submissionVerified(x)?(x.requisition==='R26025132'?'VERIFIED · 2026-12-04 · Workday Pending':'VERIFIED'):(x.application||'NOT VERIFIED')));
    qa.append(stateGrid);
    var versions=output('div',null,'sg-archive-links');
    (x.archives||[]).forEach(function(a){
      if(safeUrl(a.url)){
        var saved=link(a.label,a.url,a.type+' · '+a.status,'file-user');
        if(saved)versions.append(saved);
      }
    });
    if(versions.children.length){
      qa.append(output('p','Additional archived versions in the published snapshot:','sg-qa-caption'));
      qa.append(versions);
    }else if(!c){
      qa.append(output('p',liveResume?
        'The current tracker contains a resume link. No additional same-opportunity versions have been independently included in the dated public archive.':
        'No same-opportunity archived resume version is recorded in the dated public snapshot.','sg-placeholder'));
    }
    workflow.append(qa);
    detail.append(workflow);
    if(x.warning)detail.append(output('p',x.warning,'sg-warning'));
    var small=output('div',null,'sg-smallprint');
    small.append(output('span',c?'Tracker row '+x.row+' · '+(x.activityBasis||'Register provenance not recorded'):'Tracker row '+x.row+' · Authorization: '+(x.authorization||'NOT VERIFIED')+' · Placement: '+(x.application||'NOT VERIFIED')));
    small.append(link('Inspect RTS inventory',SHEET_URL));
    detail.append(small);
  }
  function changeStatus(label,kind){
    status.textContent=label;status.className='sg-status'+(kind?' '+kind:'');
  }
  function acceptLive(payload){
    try{
      var live=normalizeTable(payload);cases=live;source='live';applyRequestedSelection();lastChecked=new Date().toLocaleString();
      changeStatus('LIVE GOOGLE SHEET · checked '+lastChecked,'live');render();
    }catch(e){
      changeStatus('SNAPSHOT ONLY · live read unavailable','failed');
      el('sgNotice').textContent='The public sheet could not be read in this browser. Showing a dated snapshot instead; open the source tracker for the current record.';
      if(!cases.length){cases=snapshot;render();}
    }
  }
  function refresh(){
    if(inFlight)return;inFlight=true;
    if(source!=='live')changeStatus('Checking Google Sheet…','');
    var callback='__proamRtsSheetResponse',script=document.createElement('script'),settled=false;
    var timer=setTimeout(function(){finish(false);},12000);
    function finish(ok,payload){
      if(settled)return;settled=true;clearTimeout(timer);inFlight=false;script.remove();
      try{delete window[callback];}catch(e){window[callback]=undefined;}
      if(ok){acceptLive(payload);el('sgNotice').textContent='Live opportunity state is read directly from the shared Google Sheet. File-version links are a published, verified archive snapshot.';}
      else{changeStatus('SNAPSHOT · live read unavailable','failed');el('sgNotice').textContent='Showing published snapshot; the Google Sheet did not respond. Check source tracker for current information.';}
    }
    window[callback]=function(data){finish(true,data);};
    script.onerror=function(){finish(false);};
    var tqx='out:json;responseHandler:'+callback;
    script.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?gid='+GID+
      '&range=A4:AD500&headers=1&tqx='+encodeURIComponent(tqx)+'&_='+Date.now();
    document.head.append(script);
  }

  // Secondary governed register: package URL and readiness status are distinct from the latest resume pointer.
  // Public read-only metadata; never creates a package or authorizes CP5/CP6.
  function refreshPackages(){
    if(packageInFlight)return;packageInFlight=true;
    var handler='__proamRtsApplicationPackages',script=document.createElement('script'),done=false;
    var timeout=setTimeout(function(){finish(null);},11000);
    function cell(v){return v==null?'':String(v.f!=null?v.f:v.v!=null?v.v:'').trim();}
    function finish(payload){
      if(done)return;done=true;clearTimeout(timeout);packageInFlight=false;script.remove();
      try{delete window[handler];}catch(e){window[handler]=undefined;}
      try{
        if(!payload||payload.status!=='ok'||!payload.table||!Array.isArray(payload.table.rows))throw Error('unavailable');
        var seen={};
        payload.table.rows.forEach(function(row){
          var c=(row.c||[]).map(cell),req=c[2],url=safePackageUrl(c[10]);
          if(!req||!url||!/^(?:CANDIDATE_REVIEW|READY_FOR_REVIEW|APPROVED|ARCHIVED_NOT_SUBMITTED)$/.test(c[9]))return;
          seen[req]={url:url,status:c[9],packageId:c[0],cp5:c[13],cp6:c[14]};
        });
        packageRecords=seen;packageStatus='live';
        if(cases.length)render();
      }catch(e){
        // Never show old package links under a live-current label after source error.
        packageStatus='unavailable';packageRecords={};if(cases.length)render();
      }
    }
    window[handler]=finish;script.onerror=function(){finish(null);};
    script.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?gid=2026120403'+
      '&range=A1:S200&headers=1&tqx='+encodeURIComponent('out:json;responseHandler:'+handler)+'&_='+Date.now();
    document.head.append(script);
  }
  refreshPackages();
  setInterval(function(){if(!document.hidden)refreshPackages();},60000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)refreshPackages();});

  el('sgPathAll').addEventListener('click',function(){setPath('ALL');});
  el('sgSearch').addEventListener('input',function(e){filters.search=e.target.value;render();});
  el('sgFilter').addEventListener('change',function(e){filters.type=e.target.value;render();});
  el('sgRefresh').addEventListener('click',refresh);
  function step(dir){var list=filtered(),i=list.findIndex(function(x){return key(x)===selected;});if(list[i+dir])select(list[i+dir]);}
  el('sgPrev').addEventListener('click',function(){step(-1);});
  el('sgNext').addEventListener('click',function(){step(1);});
  track.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(1);}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}});
  fetch('./sheet-gallery-snapshot.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw Error('Snapshot fetch failed');return r.json();}).then(function(data){
    snapshot=Array.isArray(data.records)?data.records:[];cases=snapshot.slice();source='snapshot';applyRequestedSelection();
    changeStatus('SNAPSHOT · '+(data.capturedDate||'date unknown'),'');
    render();refresh();
    // Keep the read-only tracker current without requiring a hard refresh.
    setInterval(function(){if(!document.hidden)refresh();},60000);
    document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh();});
  }).catch(function(){
    changeStatus('Tracker records unavailable','failed');
    el('sgNotice').textContent='Unable to load the published snapshot. Live Sheet retrieval will still be attempted.';
    refresh();
  });
})();

