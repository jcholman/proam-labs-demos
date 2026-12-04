/* RTS governed presentation preference resolver (read-only public metadata).
 * Selecting a browser preview never writes a canonical preference.
 * Source-of-truth: Presentation Preferences in the governed RTS workbook.
 */
(function(){
 'use strict';
 var sheet='14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M',gid='2026120402';
 var labels={proam:'proAM CLASSIC',balanced:'BALANCED',clean:'CLEAN',classic:'CLASSIC'};
 var defaultChoice={key:'proam',label:labels.proam,contractId:'PC-02-PROAM-CLASSIC',version:'v1.1',source:'dated-fallback',scope:'candidate-default'};
 var liveDefault=null,overrides={},inFlight=false,serial=0;
 function value(x){return x==null?'':String(x.f!=null?x.f:x.v!=null?x.v:'').trim();}
 function checkedPreference(row){
   var x=(row.c||[]).map(value),key=x[4];
   if(!labels[key]||x[7]!=='ACTIVE'||x[1]!=='Alpha — Candidate')return null;
   return {key:key,label:labels[key],contractId:x[5],version:x[6],scope:x[2],opportunity:x[3],selected:x[8],source:'live-register'};
 }
 function current(caseKey){
   var key=String(caseKey||'').trim();
   var o=key&&overrides[key];
   return Object.assign({},o||liveDefault||defaultChoice);
 }
 function publish(){
   try{window.dispatchEvent(new CustomEvent('rts:presentation-preference-updated',{detail:{defaultPreference:current(),source:(liveDefault||defaultChoice).source}}));}catch(e){}
 }
 function load(){
   if(inFlight)return;inFlight=true;var idx=++serial,handler='__proamRtsPresentationPref',script=document.createElement('script'),finished=false;
   var clock=setTimeout(function(){finish(null);},10500);
   function finish(data){
     if(finished||idx!==serial)return;finished=true;clearTimeout(clock);inFlight=false;script.remove();
     try{delete window[handler];}catch(e){window[handler]=undefined;}
     try{
       if(data&&data.status==='ok'&&data.table&&Array.isArray(data.table.rows)){
         var foundDefault=null,foundOverrides={};
         data.table.rows.forEach(function(row){var p=checkedPreference(row);if(!p)return;
           if(p.scope==='CANDIDATE_DEFAULT')foundDefault=p;
           if(p.scope==='OPPORTUNITY_OVERRIDE'&&p.opportunity)foundOverrides[p.opportunity]=p;
         });
         if(foundDefault){liveDefault=foundDefault;overrides=foundOverrides;}
       }
     }catch(e){}
     publish();
   }
   window[handler]=finish;script.onerror=function(){finish(null);};
   script.src='https://docs.google.com/spreadsheets/d/'+sheet+'/gviz/tq?gid='+gid+
     '&range=A1:M80&headers=1&tqx='+encodeURIComponent('out:json;responseHandler:'+handler)+'&_='+Date.now();
   document.head.append(script);
 }
 window.__RTS_PRESENTATION_PREF__=Object.freeze({get:current,refresh:load,registerUrl:'https://docs.google.com/spreadsheets/d/'+sheet+'/edit?gid='+gid+'#gid='+gid});
 load();
 document.addEventListener('visibilitychange',function(){if(!document.hidden)load();});
})();