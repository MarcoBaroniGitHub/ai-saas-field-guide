import test from 'node:test';
import assert from 'node:assert/strict';
import {assertDemoStage} from '../server/modules/environment.mjs';
test('only synthetic local and preview',()=> {
 assert.equal(assertDemoStage().stage,'local');
 assert.equal(assertDemoStage({stage:'preview'}).data,'synthetic');
 for(const stage of ['production','qa','unknown']) assert.throws(()=>assertDemoStage({stage}));
 assert.throws(()=>assertDemoStage({stage:'preview',data:'production'}));
});
