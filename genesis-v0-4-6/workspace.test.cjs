/* Run: node genesis-v0-4-6/workspace.test.cjs */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const match=html.match(/<script>\n([\s\S]*?)<\/script>/);
assert(match,'Main script must exist');new Function(match[1]);
assert(html.includes("const KEY='proam.genesis.v0.4.6.preview.v1'"));
assert(!html.includes("const KEY='proam.genesis.live.v1'"));
assert(html.includes("id=\"workbenchDock\"")&&html.includes("DEVICE LOCAL · UNVERIFIED"));
const script=match[1],start=script.indexOf('const WORKSPACE_TABS='),end=script.indexOf('\nfunction rawFrom(n){');
assert(start>=0&&end>start);
let nextId=0;
const c={id:'desktop',title:'Desktop',nodes:[{id:'n1',draft:'Original',revisions:[],source:{coverage:'USER_AUTHORED_UNVERIFIED'},position:{x:0,y:0},size:{w:200,h:200}}],edges:[],view:{x:0,y:0,z:1},snapshots:[]};
const doc={schema:'proam.living-canvas.v0.2',active_canvas_id:c.id,canvases:[c],events:[]},records=new Map();
const prefix='let dirty=false,focusedId=null,note="";const current=()=>doc.canvases.find(c=>c.id===doc.active_canvas_id);const syncSizes=()=>{},fitCanvasToView=()=>{},render=()=>{},warn=x=>{note=x},alert=x=>{note=x};const el=()=>({appendChild(){}}),$=()=>null;const localSave=()=>{captureCurrentTab(current());records.set("active",JSON.stringify(doc));return true};';
const suffix=';return {current,ensureWorkspaceTabs,captureCurrentTab,switchWorkspaceTab,setDirty:x=>{dirty=x},getNote:()=>note};';
const harness=new Function('structuredClone','now','uid','doc','records',prefix+script.slice(start,end)+suffix)(
 structuredClone,()=>new Date(2026,11,4).toISOString(),p=>p+'-'+(++nextId),doc,records);
harness.ensureWorkspaceTabs(c);assert.equal(c.active_tab,'EXPLORER');assert.equal(c.tab_workspaces.EXPLORER.nodes[0].draft,'Original');
assert(harness.switchWorkspaceTab('EXPERIMENTER'));harness.current().nodes[0].draft='Trial';harness.captureCurrentTab(harness.current());
assert(harness.switchWorkspaceTab('ARCHITECT'));harness.current().nodes[0].draft='Design';harness.captureCurrentTab(harness.current());
assert(harness.switchWorkspaceTab('EXPLORER'));assert.equal(harness.current().nodes[0].draft,'Original');
assert(harness.switchWorkspaceTab('EXPERIMENTER'));assert.equal(harness.current().nodes[0].draft,'Trial');
harness.setDirty(true);assert.equal(harness.switchWorkspaceTab('ARCHITECT'),false);
harness.setDirty(false);assert(harness.switchWorkspaceTab('ARCHITECT'));assert.equal(harness.current().nodes[0].draft,'Design');
const saved=JSON.parse(records.get('active'));assert.deepEqual(Object.keys(saved.canvases[0].tab_workspaces).sort(),['ARCHITECT','EXPERIMENTER','EXPLORER']);
const engine=require('./merge.js');engine.validate(saved);assert.equal(engine.merge(saved,structuredClone(saved)).document.canvases.length,1);
console.log('PASS: syntax, isolated storage, device-clock label, three-tab persistence, dirty guard, JSON merge');
