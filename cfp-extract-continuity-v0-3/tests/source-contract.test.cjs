/* Public CFP Extract Continuity v0.3 offline regression.
 * node cfp-extract-continuity-v0-3/tests/source-contract.test.cjs
 * PASS does not establish mobile browser acceptance, real NotebookLM or agent execution. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(ROOT,p),'utf8');
const hash=s=>{const b=Buffer.from(s,'utf8');return crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex')};
const dataJs=read('cfp-extract-continuity-v0-3/public-source.js');
const ctx={window:{}};vm.runInNewContext(dataJs,ctx);
const data=ctx.window.PROAM_CFP_PUBLIC_SOURCE;
const html=read('pos-lite-unified-intake-v0-3/index.html');
const athena=read('athena-unified-intake-v0-3/index.html');
const scripts=[
read('cfp-extract-continuity-v0-3/workbench.js'),
read('mobile-continuity-v0-3/ui.js'),
read('pos-lite-unified-intake-v0-3/usi.js'),
read('athena-unified-intake-v0-3/usi.js')
];
let count=0;const check=(name,fn)=>{fn();count++;process.stdout.write('PASS '+name+'\n')};
check('CFP approved public source metadata',()=>assert.equal(data.publication_scope,'USER_APPROVED_PUBLIC_CFP_CASE_ONLY'));
check('Exact source identity and manifest recorded',()=>{assert.match(data.source_document.url,/1REG8VZ/);assert.match(data.manifest.url,/12KZOkX/);});
check('10 chronological M01-M10 source sections',()=>{assert.equal(data.source_sections.length,10);data.source_sections.forEach((s,i)=>assert.equal(s.id,'M'+String(i+1).padStart(2,'0')));});
check('Original source paragraphs retained with locators',()=>{const all=data.source_sections.flatMap(s=>s.paragraphs);assert.ok(all.length>=400);assert.ok(all.every(p=>Number.isInteger(p.p)&&typeof p.text==='string'));});
check('Correct CFP content, Indiana analysis and Medium article retained',()=>{const str=data.source_sections.map(x=>x.paragraphs.map(p=>p.text).join('\n')).join('\n');for(const word of ['Indiana','College Football Playoff','Medium'])assert.ok(str.includes(word));});
check('M10 does not include the source appendix',()=>{const s=data.source_sections.at(-1).paragraphs.map(p=>p.text).join('\n');assert.ok(!s.includes('ATTACHMENT IMAGE APPENDIX'));});
check('Coverage remains PARTIAL, preservation independently read back',()=>{assert.equal(data.coverage.status,'PARTIAL');assert.equal(data.coverage.authoritative_inventory_verified,false);assert.equal(data.preservation.independent_readback,true);});
check('Original standalone image fidelity is not claimed',()=>assert.equal(data.attachment_summary.standalone_original_binaries_verified,false));
check('Notebook intent is separate from actual authorization',()=>{assert.equal(data.notebooklm.route_intent,'CREATE_NEW_NOTEBOOK');assert.equal(data.notebooklm.notebook_create,'NOT_AUTHORIZED');assert.equal(data.notebooklm.account_adapter,'HOLD');});
check('Source cannot self-certify graph or semantic understanding',()=>{assert.equal(data.semantic_understanding,'NOT_EVALUATED');assert.equal(data.thinking_graph,'NOT_CONNECTED');});
check('Accepted Athena Front Porch predecessor unchanged',()=>assert.equal(hash(read('athena-integrity-agent-v0-1/index.html')),'8f2ed02e10741e08a4e19e8d509d24a747d289f8'));
check('Accepted POS v4 predecessor unchanged',()=>assert.equal(hash(read('pos-lite-v4-0-shell/index.html')),'0429f1f687b64140ef3a04d2ebc97f7d07a54381'));
check('v0.2 predecessor copy retained',()=>{assert.match(read('mobile-continuity-v0-2/README.md'),/v0.2/);assert.match(read('pos-lite-unified-intake-v0-2/index.html'),/v0.2/);});
check('Versioned real-Extract routes configured',()=>{assert.match(scripts[3],/pos-lite-unified-intake-v0-3/);assert.match(html,/cfp-extract-continuity-v0-3\/public-source.js/);});
check('Source case is visible and all five objects remain distinct',()=>{assert.match(html,/id="cfp-workbench"/);assert.match(html,/id="cfp-matter"/);assert.match(html,/id="cfp-evidence"/);assert.match(html,/id="cfp-purpose"/);assert.match(html,/id="cfp-preflight"/);});
check('All workbench DOM dependencies exist',()=>{const script=scripts[0];const ids=[...new Set([...script.matchAll(/\bget\(['"]([^'"]+)['"]\)/g)].map(m=>m[1]))];for(const id of ids)assert.ok(html.includes('id="'+id+'"'),'Missing ID '+id);});
check('Inherited POS recording, revision, disabled model controls remain',()=>{for(const id of ['record','revise','export','run-standard','run-athena','run-both'])assert.ok(html.includes('id="'+id+'"'));});
check('All additive scripts parse',()=>scripts.forEach(s=>new Function(s)));
check('No provider or server requests in candidate scripts',()=>scripts.forEach(s=>assert.doesNotMatch(s,/\bfetch\s*\(|XMLHttpRequest|sendBeacon/)));
check('No secret-bearing credential patterns in source bundle',()=>assert.doesNotMatch(dataJs,/BEGIN (?:RSA |OPENSSH )?PRIVATE KEY|Authorization:\s*Bearer/i));
check('Workbench only creates unqualified candidate record',()=>{assert.match(scripts[0],/NOT_INDEPENDENTLY_QUALIFIED/);assert.match(scripts[0],/authorized_writes:\[\]/);});
check('Begin-new and Bring-existing versioned handoff remains',()=>{assert.match(scripts[3],/pos-lite-unified-intake-v0-3/);assert.match(scripts[3],/BEGIN_NEW/);assert.match(scripts[3],/BRING_EXISTING/);});
console.log('OFFLINE STATIC CONTRACT PASS '+count+'/'+count+'. Mobile, model, Notebook and graph remain separate HOLDs.');
