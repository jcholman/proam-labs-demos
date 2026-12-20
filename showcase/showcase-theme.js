/* Showcase-only shared theme and accessible disclosure navigation. */
(function(){
 var root=document.documentElement,key='proam-showcase-theme-v1',saved;
 try{saved=localStorage.getItem(key)}catch(_){}
 var theme=(saved==='day'||saved==='night')?saved:(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'night':'day');
 root.dataset.showcaseTheme=theme;
 function select(next,persist){
  if(next!=='day'&&next!=='night')return;
  root.dataset.showcaseTheme=next;
  var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',next==='day'?'#f6f5f1':'#051021');
  document.querySelectorAll('[data-showcase-theme]').forEach(function(b){if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String(b.dataset.showcaseTheme===next));});
  if(persist)try{localStorage.setItem(key,next)}catch(_){}
 }
 function init(){
  select(theme,false);
  document.querySelectorAll('button[data-showcase-theme]').forEach(function(b){b.addEventListener('click',function(){select(b.dataset.showcaseTheme,true);});});
  document.querySelectorAll('details.showcase-menu').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)document.querySelectorAll('details.showcase-menu[open]').forEach(function(other){if(other!==d)other.open=false;});});});
  document.addEventListener('click',function(e){document.querySelectorAll('details.showcase-menu[open]').forEach(function(d){if(!d.contains(e.target))d.open=false;});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('details.showcase-menu[open]').forEach(function(d){d.open=false;d.querySelector('summary').focus();});});
  document.querySelectorAll('.showcase-menu-items a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false;});});
  window.addEventListener('storage',function(e){if(e.key===key)select(e.newValue,false);});
  window.addEventListener('pageshow',function(){try{var latest=localStorage.getItem(key);if(latest==='day'||latest==='night')select(latest,false);}catch(_){} });
 }
 document.addEventListener('DOMContentLoaded',init);
})();