/* Genesis Import & Merge — candidate v0.1. Pure browser/Node logic; no network or provider calls. */
(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.GenesisMerge = api;
})(typeof window !== "undefined" ? window : undefined, function() {
  "use strict";
  const SCHEMA = "proam.living-canvas.v0.2";
  const MAX_CANVASES = 500, MAX_NODES = 5000, MAX_EDGES = 20000;
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function canonical(v) {
    if (Array.isArray(v)) return "[" + v.map(canonical).join(",") + "]";
    if (v !== null && typeof v === "object") return "{" + Object.keys(v).sort().map(k => JSON.stringify(k)+":"+canonical(v[k])).join(",") + "}";
    return JSON.stringify(v);
  }
  // Stable, non-cryptographic identifier for merge idempotency; not a security receipt.
  function fingerprint(v) {
    let a=2166136261>>>0, b=2246822519>>>0;
    const s=canonical(v);
    for (let i=0;i<s.length;i++) { const c=s.charCodeAt(i); a=Math.imul(a^c,16777619)>>>0; b=Math.imul(b^(c+(i%251)),2246822519)>>>0; }
    return a.toString(16).padStart(8,"0")+b.toString(16).padStart(8,"0");
  }
  function assert(condition,message) { if(!condition) throw new Error(message); }
  function validName(s) { return typeof s==="string"&&s.length>0&&s.length<=256; }
  function validate(doc) {
    assert(doc&&typeof doc==="object"&&!Array.isArray(doc),"Invalid Genesis JSON document");
    assert(doc.schema===SCHEMA,"Unsupported Genesis schema; no changes made");
    assert(Array.isArray(doc.canvases)&&doc.canvases.length>=1&&doc.canvases.length<=MAX_CANVASES,"Invalid canvas inventory or excessive count");
    assert(validName(doc.active_canvas_id),"Missing active canvas identity");
    const canvasIds=new Set();
    for(const c of doc.canvases) {
      assert(c&&validName(c.id)&&!canvasIds.has(c.id),"Missing or duplicated canvas ID");
      canvasIds.add(c.id);
      assert(Array.isArray(c.nodes)&&c.nodes.length<=MAX_NODES,"Invalid nodes");
      assert(Array.isArray(c.edges)&&c.edges.length<=MAX_EDGES,"Invalid edges");
      assert(Array.isArray(c.snapshots),"Missing or invalid snapshots");
      assert(c.view && Number.isFinite(c.view.x)&&Number.isFinite(c.view.y)&&Number.isFinite(c.view.z)&&c.view.z>0,"Invalid camera view");
      const ids=new Set();
      for(const n of c.nodes){assert(n&&validName(n.id)&&!ids.has(n.id),"Missing or duplicated context identity");ids.add(n.id);assert(n.position&&Number.isFinite(n.position.x)&&Number.isFinite(n.position.y),"Invalid context position");assert(n.size&&Number.isFinite(n.size.w)&&Number.isFinite(n.size.h),"Invalid context dimensions");assert(Array.isArray(n.revisions),"Invalid source revision inventory");if(n.continuations!==undefined)assert(Array.isArray(n.continuations),"Invalid continuation inventory");}
      const edgeIds=new Set();
      for(const e of c.edges){assert(e&&validName(e.id)&&!edgeIds.has(e.id),"Missing or duplicated edge identity");edgeIds.add(e.id);assert(ids.has(e.from)&&ids.has(e.to),"Dangling edge endpoints");}
    }
    assert(canvasIds.has(doc.active_canvas_id),"Active canvas not found in inventory");
    if(doc.events!==undefined)assert(Array.isArray(doc.events),"Invalid event history");
    return true;
  }
  function preview(base, incoming) {
    validate(base);validate(incoming);
    const map=new Map(base.canvases.map(c=>[c.id,c]));
    let added=0,unchanged=0,conflicts=0;
    for(const c of incoming.canvases) {
      const prior=map.get(c.id);
      if(!prior){added++;continue;}
      const mark=fingerprint(c);
      const existingConflict=base.canvases.some(x=>x.import_origin&&x.import_origin.source_canvas_id===c.id&&x.import_origin.source_fingerprint===mark);
      if(canonical(prior)===canonical(c)||existingConflict)unchanged++;
      else conflicts++;
    }
    return {added,unchanged,conflicts,existing:base.canvases.length,incoming:incoming.canvases.length};
  }
  function merge(base, incoming, at) {
    validate(base);validate(incoming);
    const result=clone(base);
    const known=new Set(result.canvases.map(c=>c.id));
    const summary={added:0,unchanged:0,conflicts:0,existing:base.canvases.length,incoming:incoming.canvases.length};
    for(const item of incoming.canvases) {
      const prior=result.canvases.find(x=>x.id===item.id);
      if(!prior){result.canvases.push(clone(item));known.add(item.id);summary.added++;continue;}
      if(canonical(prior)===canonical(item) || result.canvases.some(x=>x.import_origin?.source_canvas_id===item.id&&x.import_origin.source_fingerprint===fingerprint(item))){summary.unchanged++;continue;}
      const sig=fingerprint(item);
      const prefix=item.id.slice(0,175)+"__import_"+sig;
      let id=prefix,n=2;
      while(known.has(id)){id=prefix+"_"+n++;}
      const fork=clone(item);
      fork.id=id;
      fork.title=(fork.title||"Untitled Canvas")+" · Imported conflict";
      fork.import_origin={source_canvas_id:item.id,source_fingerprint:sig,reason:"DIVERGENT_CANVAS_ID",source_status:"UNQUALIFIED_IMPORTED_SOURCE"};
      fork.conflict_of=item.id;
      // Node/edge identity remains scoped to each canvas; all internal references remain intact.
      result.canvases.push(fork);known.add(id);summary.conflicts++;
    }
    const seen=new Set((result.events||[]).map(canonical));
    result.events=result.events||[];
    for(const evt of incoming.events||[]){const token=canonical(evt);if(!seen.has(token)){result.events.push(clone(evt));seen.add(token);}}
    if(summary.added+summary.conflicts>0){
      result.events.push({type:"NONDESTRUCTIVE_IMPORT_MERGE",at:at||new Date().toISOString(),added:summary.added,conflicts:summary.conflicts,source_qualification:"NOT_VERIFIED",target_canvas_id:base.active_canvas_id});
    }
    // Never switch the person's active workbench as a side-effect of import.
    result.active_canvas_id=base.active_canvas_id;
    validate(result);
    return {document:result,summary};
  }

  // Stage a recoverable pre-import image before writing any merged library data.
  function commit(storage, config) {
    const {key,pointerKey,backupPrefix,current,next}=config;
    validate(current);validate(next);
    const stored=storage.getItem(key);
    if(stored && canonical(JSON.parse(stored))!==canonical(current)) throw new Error("Workbench changed in another tab; reload before importing");
    const before=stored||JSON.stringify(current);
    const backupKey=backupPrefix+Date.now()+"-"+fingerprint(current).slice(0,8);
    const previousPointer=storage.getItem(pointerKey);
    // Backup failure is fail-closed: the active library hasn't been touched.
    storage.setItem(backupKey,before);
    let applied=false;
    try {
      const serial=JSON.stringify(next);
      storage.setItem(key,serial);applied=true;
      const readback=storage.getItem(key);
      if(!readback||canonical(JSON.parse(readback))!==canonical(next)) throw new Error("Merged library readback mismatch");
      storage.setItem(pointerKey,JSON.stringify({backupKey,afterFingerprint:fingerprint(next),at:new Date().toISOString()}));
      return {backupKey,readback:true};
    } catch(err) {
      try {
        if(applied) {
          if(stored===null) storage.removeItem(key);
          else storage.setItem(key,stored);
        }
        if(previousPointer===null) storage.removeItem(pointerKey);
        else storage.setItem(pointerKey,previousPointer);
      } catch(rollbackError) {
        throw new Error("Import failed; rollback also failed. Recover from "+backupKey+". "+rollbackError.message);
      }
      throw new Error("Import aborted and prior browser library retained. "+err.message);
    }
  }
  function undoImport(storage,config) {
    const {key,pointerKey,backupPrefix,current}=config;
    const raw=storage.getItem(pointerKey);
    if(!raw) throw new Error("No recent import transaction to undo");
    const pointer=JSON.parse(raw);
    const after=storage.getItem(key);
    if(!after || fingerprint(JSON.parse(after))!==pointer.afterFingerprint || canonical(JSON.parse(after))!==canonical(current)) {
      throw new Error("Workbench changed after import; export your work and reconcile rather than undo");
    }
    const before=storage.getItem(pointer.backupKey);
    if(!before) throw new Error("Pre-import backup unavailable");
    const restored=JSON.parse(before);validate(restored);
    const currentBackup=backupPrefix+"pre-undo-"+Date.now()+"-"+fingerprint(current).slice(0,8);
    // Keep a second recovery point before removing any imported work.
    storage.setItem(currentBackup,after);
    try {
      storage.setItem(key,before);
      if(canonical(JSON.parse(storage.getItem(key)))!==canonical(restored)) throw new Error("Restore readback failed");
      storage.removeItem(pointerKey);
      return {restored,backupOfImported:currentBackup};
    }catch(err) {
      try {storage.setItem(key,after);storage.setItem(pointerKey,raw);} catch(e) {
        throw new Error("Undo failed and rollback failed; recovery backup: "+currentBackup);
      }
      throw new Error("Undo aborted and imported library retained. "+err.message);
    }
  }
  return {SCHEMA,canonical,fingerprint,validate,preview,merge,commit,undoImport};
});
