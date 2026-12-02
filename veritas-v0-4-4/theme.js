/* Theme is a CSS-only presentation preference; no provenance, execution or user workspace state. */
(function(){'use strict';
var key='proam.veritas.theme.v0.4.4',root=document.documentElement,btn=document.getElementById('veritas-theme-toggle');
if(!btn)return;
var choice=null;
try{choice=localStorage.getItem(key)}catch(_){}
var mode=(choice==='day'||choice==='night')?choice:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'day':'night');
function apply(next){
mode=next==='day'?'day':'night';root.setAttribute('data-proam-theme',mode);
var target=mode==='day'?'Night-time':'Day-time';
btn.textContent=(mode==='day'?'☼ Day-time':'☾ Night-time')+' · Switch to '+target;
btn.setAttribute('aria-label','Currently '+(mode==='day'?'Day-time':'Night-time')+'. Switch to '+target+' mode');
btn.setAttribute('aria-pressed',String(mode==='day'));
try{localStorage.setItem(key,mode)}catch(_){}
}
btn.addEventListener('click',function(){apply(mode==='day'?'night':'day')});apply(mode);
}());
