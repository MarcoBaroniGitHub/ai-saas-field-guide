// Synthetic, dependency-free example. Not a real authentication backend.
const records = Object.freeze([
  Object.freeze({id:'s-001',store:'north',label:'Family',photos:Object.freeze(['a.jpg']),captureDate:null}),
  Object.freeze({id:'s-002',store:'north',label:'Family',photos:Object.freeze(['b.jpg']),captureDate:'2026-10-05'}),
  Object.freeze({id:'s-003',store:'south',label:'Family',photos:Object.freeze(['c.jpg']),captureDate:null})
]);
export function resolveStore(requested, authorized) {
  const stores = [...new Set(authorized)];
  if (requested != null) return stores.includes(requested) ? requested : null;
  return stores.length === 1 ? stores[0] : null;
}
export function lookup(id, requested, authorized) {
  const store = resolveStore(requested, authorized);
  return store === null ? null : records.find(r => r.id === id && r.store === store) ?? null;
}
export function search(label, authorized) {
  return records.filter(r => authorized.includes(r.store) && r.label.toLowerCase().includes(label.toLowerCase()));
}
// Both independent UI entry points share a canonical lookup.
export const openFromHome = (id, store, access) => lookup(id, store, access);
export const openFromManagement = (id, store, access) => lookup(id, store, access);
// Capture date is distinct from copy/import dates. No fallback.
export function captureDate({cameraDate, importedAt, copiedAt}) {
  if (typeof cameraDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(cameraDate)) return null;
  const parsed = new Date(cameraDate + 'T00:00:00Z');
  return Number.isNaN(+parsed) || parsed.toISOString().slice(0,10) !== cameraDate ? null : cameraDate;
}
export async function fetchSessions(stores, fetchBatch) {
  if (stores.length === 0) return [];
  return fetchBatch([...new Set(stores)]);
}
// A minimal event-contract example, not a complete IndexedDB emulator.
export function simulateWrite({onSuccess,onComplete}) {
  queueMicrotask(() => { onSuccess(); queueMicrotask(onComplete); });
}
