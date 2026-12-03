/* Node.js deterministic, offline Genesis merge tests. Run: node genesis/merge.test.cjs */
const assert=require("node:assert/strict");
const {validate,preview,merge,fingerprint}=require("./merge.js");
function canvas(id,content="thought",title="Canvas") {return {id,title,theme:"night",view:{x:0,y:0,z:1},nodes:[{id:"n1",title:"Thought",draft:content,position:{x:12,y:24},size:{w:400,h:260},revisions:[{id:"r1",text:content}]}],edges:[],snapshots:[],parent_canvas_id:null};}
function doc(...xs){return {schema:"proam.living-canvas.v0.2",active_canvas_id:xs[0].id,canvases:xs,events:[]};}
let count=0;function test(name,fn){fn();count++;console.log("PASS",name);}
test("Different IDs merge without replacing existing",()=>{const b=doc(canvas("A")),i=doc(canvas("B"));const r=merge(b,i);assert.deepEqual(r.document.canvases.map(c=>c.id),["A","B"]);assert.equal(r.document.active_canvas_id,"A");assert.equal(b.canvases.length,1);});
test("Repeated import is idempotent",()=>{const b=doc(canvas("A")),i=doc(canvas("B"));const once=merge(b,i).document,twice=merge(once,i).document;assert.equal(twice.canvases.length,2);assert.equal(twice.events.length,once.events.length);});
test("Same ID and identical state is a no-op",()=>{const b=doc(canvas("A"));const r=merge(b,structuredClone(b));assert.equal(r.summary.unchanged,1);assert.equal(r.document.canvases.length,1);});
test("Same ID with divergent source preserved as distinct conflict",()=>{const b=doc(canvas("A","desktop")),i=doc(canvas("A","phone"));const r=merge(b,i);assert.equal(r.summary.conflicts,1);assert.equal(r.document.canvases[0].nodes[0].draft,"desktop");assert.equal(r.document.canvases[1].nodes[0].draft,"phone");assert.equal(r.document.canvases[1].import_origin.source_canvas_id,"A");});
test("Repeat conflicting import is idempotent",()=>{const b=doc(canvas("A","desktop")),i=doc(canvas("A","phone"));const once=merge(b,i).document;const twice=merge(once,i).document;assert.equal(twice.canvases.length,2);});
test("Matching titles with different IDs both retained",()=>{const r=merge(doc(canvas("A")),doc(canvas("B")));assert.equal(r.document.canvases.length,2);});
test("Edge endpoints, snapshots and branch metadata survive",()=>{const a=canvas("A"),b=canvas("B");b.nodes.push({id:"n2",title:"Derived",draft:"copy",position:{x:480,y:20},size:{w:400,h:250},revisions:[]});b.edges.push({id:"e1",from:"n1",to:"n2",type:"derived_from"});b.snapshots.push({id:"s1",state:{nodes:structuredClone(b.nodes),edges:structuredClone(b.edges)}});b.parent_canvas_id="origin";const r=merge(doc(a),doc(b));assert.deepEqual(r.document.canvases[1].edges,b.edges);assert.deepEqual(r.document.canvases[1].snapshots,b.snapshots);assert.equal(r.document.canvases[1].parent_canvas_id,"origin");});
test("Malformed and unsupported documents reject without mutating base",()=>{const b=doc(canvas("A"));const before=JSON.stringify(b);assert.throws(()=>merge(b,{schema:"wrong",canvases:[]}));const incoming=doc(canvas("B"));incoming.canvases[0].edges.push({id:"broken",from:"n1",to:"missing"});assert.throws(()=>merge(b,incoming));assert.equal(JSON.stringify(b),before);});
test("Preview exposes new and conflicting counts without mutation",()=>{const b=doc(canvas("A","desktop"));const i=doc(canvas("A","phone"),canvas("B"));const v=preview(b,i);assert.equal(v.added,1);assert.equal(v.conflicts,1);assert.equal(b.canvases.length,1);});
test("Existing and incoming event histories survive, duplicates deduplicated",()=>{const b=doc(canvas("A")),i=doc(canvas("B"));b.events=[{type:"SOURCE",id:"1"}];i.events=[{type:"SOURCE",id:"1"},{type:"SOURCE",id:"2"}];const r=merge(b,i).document;assert.equal(r.events.filter(x=>x.type==="SOURCE").length,2);});
test("Round trip JSON retains inventory and source identities",()=>{const r=merge(doc(canvas("A")),doc(canvas("B"))).document;const copy=JSON.parse(JSON.stringify(r));validate(copy);assert.deepEqual(copy.canvases.map(c=>c.id),["A","B"]);assert.equal(fingerprint(r),fingerprint(copy));});
test("Conflicting imported edges remain valid in separate canvas namespace",()=>{const a=canvas("A","first"),b=canvas("A","second");b.nodes.push({id:"n2",position:{x:2,y:3},size:{w:3,h:4},revisions:[]});b.edges=[{id:"e1",from:"n1",to:"n2"}];const r=merge(doc(a),doc(b)).document;validate(r);assert.equal(r.canvases[1].edges[0].to,"n2");});
function browserStorage(initial,failOnKey){
  const values=new Map(initial||[]);
  return {getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>{if(k===failOnKey)throw Error("SIMULATED_STORAGE_FAILURE");values.set(k,v)},removeItem:k=>values.delete(k)};
}
const tx={key:"live",pointerKey:"lastImport",backupPrefix:"backups/"};
test("Transaction creates pre-import backup and verifies merged readback",()=>{
  const before=doc(canvas("A")),after=merge(before,doc(canvas("B"))).document;
  const storage=browserStorage([["live",JSON.stringify(before)]]);
  const receipt=require("./merge.js").commit(storage,{...tx,current:before,next:after});
  assert.equal(receipt.readback,true);
  assert.equal(JSON.parse(storage.getItem("live")).canvases.length,2);
  assert.equal(storage.getItem(receipt.backupKey),JSON.stringify(before));
});
test("Rollback on quota failure preserves live library",()=>{
  const before=doc(canvas("A")),after=merge(before,doc(canvas("B"))).document;
  const storage=browserStorage([["live",JSON.stringify(before)]],"live");
  assert.throws(()=>require("./merge.js").commit(storage,{...tx,current:before,next:after}));
  assert.equal(storage.getItem("live"),JSON.stringify(before));
});
test("Undo restores pre-import library while backing up imported state",()=>{
  const before=doc(canvas("A")),after=merge(before,doc(canvas("B"))).document;
  const storage=browserStorage([["live",JSON.stringify(before)]]);
  require("./merge.js").commit(storage,{...tx,current:before,next:after});
  const result=require("./merge.js").undoImport(storage,{...tx,current:after});
  assert.deepEqual(result.restored,before);
  assert.equal(JSON.parse(storage.getItem(result.backupOfImported)).canvases.length,2);
  assert.equal(storage.getItem("lastImport"),null);
});
test("Undo refuses to erase modifications made after import",()=>{
  const before=doc(canvas("A")),after=merge(before,doc(canvas("B"))).document;
  const storage=browserStorage([["live",JSON.stringify(before)]]);
  require("./merge.js").commit(storage,{...tx,current:before,next:after});
  const edited=merge(after,doc(canvas("C"))).document;
  storage.setItem("live",JSON.stringify(edited));
  assert.throws(()=>require("./merge.js").undoImport(storage,{...tx,current:edited}));
  assert.equal(JSON.parse(storage.getItem("live")).canvases.length,3);
});
console.log(count+" deterministic merge tests passed.");
