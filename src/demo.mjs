import {search,openFromHome,openFromManagement} from './domain.mjs';
const access=['north'];
for (const r of search('Family',access)) {
  console.log(r.id, openFromHome(r.id,r.store,access).photos, openFromManagement(r.id,r.store,access).photos);
}
