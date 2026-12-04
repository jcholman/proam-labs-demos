/* Trinity approved-public-preview link resolver
   Nonvisual read-only helper: preserves original Trinity card layout.
   Never presents private working or employer-specific artifacts.
*/
(function(){
 'use strict';
 var sheet='14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M',gid='2026120401';
 var approvedOrigin='https://jcholman.github.io';
 var pathPrefix='/proam-labs-demos/showcase/trinity/';
 var approvedFiles={MASTER:'master.html',TRINITY_BI:'business-intelligence.html',TRINITY_AI:'ai-product.html',TRINITY_DATA:'data-governance.html',COVER_GENERIC:'cover-letter.html'};
 var allowed={MASTER:true,TRINITY_BI:true,TRINITY_AI:true,TRINITY_DATA:true,COVER_GENERIC:true};
 var loading=false;
 function text(cell){return cell==null?'':String(cell.f!=null?cell.f:cell.v==null?'':cell.v).trim();}
 function validPreview(item){
   if(item.approved!=='YES'||!item.version||!item.url)return false;
   try{
     var u=new URL(item.url);
     return u.origin===approvedOrigin&&u.pathname.startsWith(pathPrefix)&&u.pathname.endsWith('/'+approvedFiles[item.key])&&!/\/ups[-_/]/i.test(u.pathname);
   }catch(e){return false;}
 }
 function apply(data){
   if(!data||data.status!=='ok'||!data.table||!Array.isArray(data.table.rows))return;
   var found={};
   data.table.rows.forEach(function(r){
     var c=r.c||[],item={key:text(c[0]),version:text(c[5]),url:text(c[6]),approved:text(c[7])};
     if(allowed[item.key]&&!found[item.key]&&validPreview(item))found[item.key]=item;
   });
   Object.keys(found).forEach(function(key){
     var node=document.querySelector('[data-asset-key="'+key+'"]');
     if(!node)return;
     var anchor=key==='COVER_GENERIC'?node:node.querySelector('a');
     if(!anchor)return;
     anchor.href=found[key].url; // approved GitHub Pages preview only
     if(key!=='COVER_GENERIC'){
       var small=node.querySelector('small');
       if(small){
         // Keep source-specific historic wording when v0.3.1 is the approved public version.
         if(found[key].version!=='v0.3.1')small.textContent='Published preview '+found[key].version+' · from RTS register';
       }
     }
   });
 }
 function reload(){
   if(loading)return;loading=true;
   var name='__proamTrinityPublishedCallback',script=document.createElement('script'),done=false;
   var timer=setTimeout(function(){finish(null);},10000);
   function finish(data){
     if(done)return;done=true;loading=false;clearTimeout(timer);script.remove();
     try{delete window[name];}catch(e){window[name]=undefined;}
     try{apply(data);}catch(e){}
   }
   window[name]=function(x){finish(x);};
   script.onerror=function(){finish(null);};
   script.src='https://docs.google.com/spreadsheets/d/'+sheet+'/gviz/tq?gid='+gid+
    '&range=A1:K100&headers=1&tqx='+encodeURIComponent('out:json;responseHandler:'+name)+'&_='+Date.now();
   document.head.append(script);
 }
 reload();
 window.setInterval(function(){if(!document.hidden)reload();},60000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)reload();});
})();
