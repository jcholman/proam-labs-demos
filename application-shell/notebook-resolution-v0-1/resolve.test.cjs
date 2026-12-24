'use strict';
const test=require('node:test'),a=require('node:assert/strict'),{resolve}=require('./resolve.js');
const mk=()=>({thread:{title:'Synthetic Discussion'},account:{verified:true,key:'account-1'},
source:{driveId:'drive-fixture-1',sha256:'a'.repeat(64),coverage:'PARTIAL',displayName:'CHAT EXPORT — Synthetic Discussion'},
notebooks:[],inventoryComplete:true,sourceSets:{},importReceipts:[]});
const withNb=()=>{const x=mk();x.notebooks=[{name:'notebooks/one',displayName:'Synthetic Discussion'}];x.sourceSets['notebooks/one']={complete:true,sources:[]};return x};
test('connection missing HOLD',()=>{const x=mk();x.account.verified=false;a.equal(resolve(x).state,'HOLD_ACCOUNT_NOT_VERIFIED')});
test('source missing HOLD',()=>{const x=mk();x.source.sha256='';a.equal(resolve(x).state,'HOLD_SOURCE_IDENTITY')});
test('incomplete notebook list HOLD',()=>{const x=mk();x.inventoryComplete=false;a.equal(resolve(x).state,'HOLD_NOTEBOOK_INVENTORY')});
test('incomplete source list HOLD',()=>{const x=withNb();x.sourceSets['notebooks/one'].complete=false;a.equal(resolve(x).state,'HOLD_SOURCE_INVENTORY')});
test('qualified empty account proposes new Notebook',()=>a.equal(resolve(mk()).state,'CREATE_NOTEBOOK_CANDIDATE'));
test('matching notebook with no source proposes reuse',()=>a.equal(resolve(withNb()).state,'REUSE_NOTEBOOK_CANDIDATE'));
test('duplicate notebook titles HOLD',()=>{const x=withNb();x.notebooks.push({name:'notebooks/two',displayName:'Synthetic Discussion'});x.sourceSets['notebooks/two']={complete:true,sources:[]};a.equal(resolve(x).state,'HOLD_MULTIPLE_NOTEBOOKS')});
test('source title alone is not evidence of embedding',()=>{const x=withNb();x.sourceSets['notebooks/one'].sources=[{name:'notebooks/one/sources/old',displayName:'CHAT EXPORT — Synthetic Discussion',state:'ACTIVE'}];a.equal(resolve(x).state,'HOLD_POSSIBLE_EMBEDDED_SOURCE')});
test('exact import receipt plus provider state is confirmed',()=>{const x=withNb();x.notebooks[0].displayName='Other Project';x.sourceSets['notebooks/one'].sources=[{name:'notebooks/one/sources/a',displayName:'Prior source',state:'ACTIVE'}];x.importReceipts=[{accountKey:'account-1',driveId:'drive-fixture-1',sha256:'a'.repeat(64),notebookName:'notebooks/one',sourceName:'notebooks/one/sources/a'}];a.equal(resolve(x).state,'ALREADY_IMPORTED_CONFIRMED')});
test('source change never silently imports',()=>{const x=withNb();x.importReceipts=[{accountKey:'account-1',driveId:'drive-fixture-1',sha256:'b'.repeat(64),notebookName:'notebooks/one',sourceName:'notebooks/one/sources/a'}];a.equal(resolve(x).state,'HOLD_SOURCE_CHANGED')});
test('receipt without source readback HOLD',()=>{const x=withNb();x.importReceipts=[{accountKey:'account-1',driveId:'drive-fixture-1',sha256:'a'.repeat(64),notebookName:'notebooks/one',sourceName:'notebooks/one/sources/a'}];a.equal(resolve(x).state,'HOLD_RECEIPT_MISMATCH')});
