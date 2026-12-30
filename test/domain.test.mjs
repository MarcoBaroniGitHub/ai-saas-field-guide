import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveStore,search,openFromHome,openFromManagement,captureDate,fetchSessions,simulateWrite} from '../src/domain.mjs';
test('four calls: two entry points, two distinct records',()=>{
 const rows=search('Family',['north']);
 assert.deepEqual(rows.map(x=>x.id),['s-001','s-002']);
 for(const [id,photo] of [['s-001','a.jpg'],['s-002','b.jpg']]){
  assert.deepEqual(openFromHome(id,'north',['north']).photos,[photo]);
  assert.deepEqual(openFromManagement(id,'north',['north']).photos,[photo]);
 }
});
test('authorization fails closed, no ambiguous fallback',()=>{
 assert.equal(resolveStore(null,['north','south']),null);
 assert.equal(resolveStore('south',['north']),null);
 assert.equal(resolveStore(null,['north']),'north');
 assert.equal(openFromHome('s-003','south',['north']),null);
});
test('unknown capture date stays unknown; invalid date is rejected',()=>{
 assert.equal(captureDate({importedAt:'2026-10-08',copiedAt:'2026-10-07'}),null);
 assert.equal(captureDate({cameraDate:'2026-02-31'}),null);
 assert.equal(captureDate({cameraDate:'2026-10-05'}),'2026-10-05');
});
test('batch contract calls adapter once with deduplicated stores',async()=>{
 let calls=0;
 const actual=await fetchSessions(['north','south','north'],async stores=>{calls++;return stores});
 assert.equal(calls,1); assert.deepEqual(actual,['north','south']);
});
test('simulated request success precedes transaction completion',async()=>{
 const events=[];
 await new Promise(resolve=>simulateWrite({onSuccess:()=>events.push('success'),onComplete:()=>{events.push('complete');resolve()}}));
 assert.deepEqual(events,['success','complete']);
});
