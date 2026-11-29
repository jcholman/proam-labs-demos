
'use strict';
(function(){
const KEY='proam.athena.posLiteV4.handoff.v0.1';
const field=document.getElementById('observation');
const status=document.getElementById('status');
field.addEventListener('input',()=>{document.getElementById('chars').textContent=field.value.length+' / 3000 characters'});
document.getElementById('fixture').addEventListener('click',()=>{field.value="I have an idea for helping neighbors, but I don't know how to start.";field.dispatchEvent(new Event('input'));status.textContent='Synthetic AT-01 fixture loaded, not recorded or submitted.';});
document.getElementById('continue').addEventListener('click',()=>{
 const text=field.value.trim();if(!text){status.textContent='Enter an observation or select the synthetic example.';field.focus();return;}
 if(text.length>3000){status.textContent='The handoff accepts 3000 characters maximum.';return;}
 const packet={schema:'proam.athena.poslite-handoff/v0.1',text,at:Date.now(),source:'athena-signal-journey-candidate-v0.1'};
 try{sessionStorage.setItem(KEY,JSON.stringify(packet));if(sessionStorage.getItem(KEY)!==JSON.stringify(packet))throw new Error('Handoff readback failed');window.location.assign('../pos-lite-signal-journey-v0-1/');}
 catch(e){status.textContent='Handoff unavailable. Copy your observation manually and open Signal Journey directly.';}
});
})();

