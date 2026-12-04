/* Run: node genesis-v0-4-6/workspace.test.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const match=html.match(/<script>\n([\s\S]*?)<\/script>/);
assert(match,'Main script exists');new Function(match[1]);
assert(html.includes("const KEY='proam.genesis.v0.4.6.preview.v1'"));
assert(!html.includes("const KEY='proam.genesis.live.v1'"));
assert(html.includes('id="workbenchDock"')&&html.includes('id="tabSwitchDialog"'));
assert(html.includes('Save &amp; Open')&&html.includes('Keep Editing'));
const code=match[1],start=code.indexOf('const WORKSPACE_TABS='),end=code.indexOf('\nfunction rawFrom(n){');
assert(start>=0&&end>start,'Working tab functions present');
const dateStart=code.indexOf('const GENESIS_MONTHS='),dateEnd=code.indexOf('\nfunction refreshDeviceClock(){');
assert(dateStart>=0&&dateEnd>dateStart);
const formatCalendar=new Function(code.slice(dateStart,dateEnd)+'\nreturn formatDeviceCalendar;')();
assert.deepEqual(formatCalendar(new Date(2026,11,4,12)),{weekday:'FRI',display:'DEC-04-2026',iso:'2026-12-04'});
assert.deepEqual(formatCalendar(new Date(2027,0,1,12)),{weekday:'FRI',display:'JAN-01-2027',iso:'2027-01-01'});
assert.equal(formatCalendar(new Date(2028,1,29,12)).display,'FEB-29-2028');
const c={id:'desktop',title:'Desktop',nodes:[{id:'n1',draft:'Original',revisions:[],source:{coverage:'USER_AUTHORED_UNVERIFIED'},position:{x:0,y:0},size:{w:200,h:200}}],edges:[],view:{x:0,y:0,z:1},snapshots:[]};
const doc={schema:'proam.living-canvas.v0.2',active_canvas_id:c.id,canvases:[c],events:[]};
const records=new Map(),els=new Map();let nextId=0;
function element(id){
 if(!els.has(id)){
  const flags=new Set();
  els.set(id,{textContent:'',disabled:false,classList:{add:x=>flags.add(x),remove:x=>flags.delete(x),contains:x=>flags.has(x)},focus(){}});
 }
 return els.get(id);
}
const fakeDocument={querySelector:()=>({focus(){}})};
const prefix=[
 "let dirty=false,focusedId=null,note='',saveCalls=0,saveOutcome=true,fitCalls=0;",
 "const current=()=>doc.canvases.find(c=>c.id===doc.active_canvas_id);",
 "const syncSizes=()=>{},fitCanvasToView=()=>{current().view.z=.85;fitCalls++},render=()=>{},warn=x=>{note=x},alert=x=>{note=x};",
 "const el=()=>({appendChild(){}}),$=id=>element(id);",
 "const localSave=()=>{captureCurrentTab(current());records.set('active',JSON.stringify(doc));return true};",
 "const save=async()=>{saveCalls++;if(!saveOutcome)return false;dirty=false;return localSave()};",
 "const closeFocus=()=>{focusedId=null};"
].join('\n');
const suffix=";return {current,ensureWorkspaceTabs,captureCurrentTab,switchWorkspaceTab,saveAndOpenRequestedTab,closeTabSwitchPrompt,setDirty:v=>{dirty=v},setSaveOutcome:v=>{saveOutcome=v},stats:()=>({saveCalls,fitCalls,note}),pending:()=>pendingWorkspaceTab};";
const harness=new Function('structuredClone','now','uid','doc','records','element','document',prefix+code.slice(start,end)+suffix)(
 structuredClone,()=>new Date(2026,11,4).toISOString(),p=>p+'-'+(++nextId),doc,records,element,fakeDocument);
async function run(){
 harness.ensureWorkspaceTabs(c);
 assert.equal(c.active_tab,'EXPLORER');assert.equal(c.tab_workspaces.EXPLORER.nodes[0].draft,'Original');
 assert(harness.switchWorkspaceTab('EXPERIMENTER'));
 assert.equal(harness.stats().fitCalls,1,'Fresh tab fitted');
 assert.equal(JSON.parse(records.get('active')).canvases[0].view.z,.85,'Zoom persisted before save');
 harness.current().nodes[0].draft='Trial';harness.captureCurrentTab(harness.current());
 assert(harness.switchWorkspaceTab('ARCHITECT'));
 harness.current().nodes[0].draft='Design';harness.captureCurrentTab(harness.current());
 assert(harness.switchWorkspaceTab('EXPLORER'));assert.equal(harness.current().nodes[0].draft,'Original');
 assert(harness.switchWorkspaceTab('EXPERIMENTER'));assert.equal(harness.current().nodes[0].draft,'Trial');
 harness.setDirty(true);assert.equal(harness.switchWorkspaceTab('ARCHITECT'),false);
 assert.equal(harness.pending(),'ARCHITECT');
 assert(element('tabSwitchDialog').classList.contains('show'),'Save prompt visible');
 assert.equal(harness.current().active_tab,'EXPERIMENTER','No switch before save');
 assert.match(element('tabSwitchSave').textContent,/Save & Open ARCHITECT/);
 harness.closeTabSwitchPrompt();
 assert.equal(harness.current().active_tab,'EXPERIMENTER');assert(!element('tabSwitchDialog').classList.contains('show'));assert.equal(harness.pending(),null);
 harness.switchWorkspaceTab('ARCHITECT');
 const calls=harness.stats().saveCalls;await harness.saveAndOpenRequestedTab();
 assert.equal(harness.stats().saveCalls,calls+1);assert.equal(harness.current().active_tab,'ARCHITECT');
 assert.equal(harness.current().nodes[0].draft,'Design');assert(!element('tabSwitchDialog').classList.contains('show'));
 harness.setDirty(true);harness.setSaveOutcome(false);harness.switchWorkspaceTab('EXPLORER');
 await harness.saveAndOpenRequestedTab();
 assert.equal(harness.current().active_tab,'ARCHITECT');assert.equal(harness.pending(),'EXPLORER');
 assert(element('tabSwitchDialog').classList.contains('show'));
 assert.match(element('tabSwitchError').textContent,/Could not save/);
 harness.setSaveOutcome(true);await harness.saveAndOpenRequestedTab();
 assert.equal(harness.current().active_tab,'EXPLORER');assert.equal(harness.current().nodes[0].draft,'Original');
 const saved=JSON.parse(records.get('active'));assert.deepEqual(Object.keys(saved.canvases[0].tab_workspaces).sort(),['ARCHITECT','EXPERIMENTER','EXPLORER']);
 const engine=require('./merge.js');engine.validate(saved);
 assert.equal(engine.merge(saved,structuredClone(saved)).document.canvases.length,1);
 console.log('PASS v0.4.6 — Save & Open, cancel, failure guard, fitted surfaces, date and merge');
}
run().catch(err=>{console.error(err);process.exitCode=1});
