/**
 * Unified Intake v0.1 · offline DOM contract regression.
 * Node.js >=20. No browser, network, account, provider or Thinking Graph access.
 * Run: node unified-intake-preview-v0-1/tests/contract.test.cjs
 * This is a behavior simulation, NOT an independent live-mobile qualification.
 */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const getSha=p=>{const b=Buffer.from(read(p),'utf8');return crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex')};
const oldAthena='athena-integrity-agent-v0-1/index.html',oldPos='pos-lite-v4-0-shell/index.html';
const athena=read('athena-unified-intake-v0-1/usi.js'),pos=read('pos-lite-unified-intake-v0-1/usi.js');
const athenaPage=read('athena-unified-intake-v0-1/index.html'),posPage=read('pos-lite-unified-intake-v0-1/index.html');
const suite=[];
function check(name,fn){try{fn();suite.push({name,status:'PASS'})}catch(err){suite.push({name,status:'FAIL',error:String(err)});throw err}}
function el(id){const listeners={},classes=new Set();return {id,value:'',textContent:'',hidden:false,disabled:false,children:[],classList:{toggle:(v,on)=>on===true?classes.add(v):on===false?classes.delete(v):classes.has(v)?classes.delete(v):classes.add(v),contains:x=>classes.has(x)},setAttribute(k,v){this[k]=v},addEventListener(k,fn){listeners[k]=fn},click(){listeners.click?.()},focus(){},append(...children){this.children.push(...children)},replaceChildren(...children){this.children=children}}}
function env(ids,stages=0){const elements=new Map(ids.map(id=>[id,el(id)]));const buttons=Array.from({length:stages},(_,i)=>{const b=el('stage'+i);b.dataset={usiStage:String(i)};return b});return {elements,buttons,document:{getElementById:k=>elements.get(k)||null,querySelectorAll:k=>k==='[data-usi-stage]'?buttons:[],createElement:tag=>el(tag),body:el('body')}}}
const map=new Map(),store={setItem:(k,v)=>map.set(k,v),getItem:k=>map.has(k)?map.get(k):null,removeItem:k=>map.delete(k)};
const e=env(['app-container','starting-context','usi-choose-new','usi-choose-existing','usi-existing-panel','usi-choice-info','athena-status','usi-open-new','usi-open-existing']);
const navigated=[],windowMock={location:{assign:url=>navigated.push(url)}};
const P='proam.athena.usi.preview.handoff.v0.1',STATE='proam.athena.usi.preview.state.v0.1';
check('Accepted original Athena untouched',()=>assert.equal(getSha(oldAthena),'8f2ed02e10741e08a4e19e8d509d24a747d289f8'));
check('Accepted original POS-Lite v4 untouched',()=>assert.equal(getSha(oldPos),'0429f1f687b64140ef3a04d2ebc97f7d07a54381'));
check('Sibling Athena preserves cinematic and prior controls',()=>{assert.ok(athenaPage.includes('front-porch-final-backdrop'));assert.ok(athenaPage.includes('Continue to POS-Lite v4.0_shell'));assert.ok(athenaPage.includes('athena-modern-logo-clearance-v05'));});
check('Sibling POS preserves Standard / Athena / Both controls',()=>{for(const s of ['run-standard','run-athena','run-both','record','request-json'])assert.ok(posPage.includes('id="'+s+'"'));});
check('Seven stages and AQJ visible',()=>{assert.equal((posPage.match(/data-usi-stage="/g)||[]).length,7);for(const s of ['Actionable','Qualified','Justified'])assert.ok(posPage.includes(s))});
check('No provider calls in additive scripts',()=>{assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon/.test(athena+pos));});
check('Additive script syntax',()=>{new Function(athena);new Function(pos);});
new Function('document','window','sessionStorage',athena)(e.document,windowMock,store);
check('Existing mode toggles without replacing original input',()=>{e.elements.get('usi-choose-existing').click();assert.equal(e.elements.get('usi-existing-panel').hidden,false);});
e.elements.get('usi-open-existing').click();const old=JSON.parse(store.getItem(P));
check('Existing routes same-origin',()=>assert.equal(navigated.at(-1),'../pos-lite-unified-intake-v0-1/'));
check('Existing is deidentified source, not Signal',()=>{assert.equal(old.entry_mode,'BRING_EXISTING');assert.equal(old.signal,null);assert.equal(old.source.coverage,'PARTIAL');assert.equal(old.source.original_text,null);});
check('Private exact IDs never in public handoff',()=>{for(const id of ['1REG8VZ','12KZOkX'])assert.ok(!JSON.stringify(old).includes(id));});
check('No creation or graph authorization',()=>{assert.equal(old.permissions.notebook_create,false);assert.equal(old.permissions.graph_promotion,false);});
const p=env(['usi-source-facts','usi-origin-state','usi-select-signal','usi-inspect-only','usi-export','usi-selection-state','usi-matter','usi-stage-title','usi-stage-description','usi-stage-gate'],7);
new Function('document','window','sessionStorage',pos)(p.document,windowMock,store);
check('No automatic Signal on import',()=>assert.ok(p.elements.get('usi-selection-state').textContent.includes('NOT SELECTED')));
check('Coverage distinction preserved',()=>assert.ok(p.elements.get('usi-source-facts').children.some(x=>x.children[1]?.textContent==='PARTIAL')));
check('Blank Signal selection rejected',()=>{p.elements.get('usi-select-signal').click();assert.ok(p.elements.get('usi-selection-state').textContent.startsWith('Enter a specific matter'));});
p.elements.get('usi-matter').value='What decision evidence should be retained?';p.elements.get('usi-select-signal').click();
check('Human selection creates unqualified candidate only',()=>{const s=JSON.parse(store.getItem(STATE));assert.equal(s.selected.qualification,'CANDIDATE_NOT_QUALIFIED');assert.equal(s.selected.source_id,'PUBLIC_FIXTURE_USI_02');});
p.buttons[4].click();
check('AQJ navigation changes no qualification',()=>assert.equal(JSON.parse(store.getItem(STATE)).selected.qualification,'CANDIDATE_NOT_QUALIFIED'));
p.elements.get('usi-inspect-only').click();
check('Inspect source only preserves Source and clears Signal',()=>{const s=JSON.parse(store.getItem(STATE));assert.equal(s.selected,null);assert.equal(s.state.source.coverage,'PARTIAL');});
e.elements.get('usi-choose-new').click();
const obs='I have an idea for helping neighbors, but I don’t know how to start.';e.elements.get('starting-context').value=obs;e.elements.get('usi-open-new').click();
check('Verbatim new observation retained',()=>assert.equal(JSON.parse(store.getItem(P)).source.original_text,obs));
check('Original POS v4 packet still works',()=>assert.equal(JSON.parse(store.getItem('proam.athena.posLiteV4.handoff.v0.1')).text,obs));
check('Navigation sends no user text in URL',()=>assert.ok(navigated.every(x=>x==='../pos-lite-unified-intake-v0-1/')));
console.log(JSON.stringify({status:'PASS',checks:suite.length,tests:suite},null,2));
