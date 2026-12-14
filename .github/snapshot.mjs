/** Writes what a browser may not ask for itself to a file: node .github/snapshot.mjs live.json. Run every quarter of an hour by .github/workflows/live.yml; moving things are left out, they would be in the wrong place. */
import { writeFileSync } from 'node:fs';
import { once } from '../api/live.mjs';
const d = await once(['dom-stations', 'cynap-events', 'cynap-speeds', 'firms', 'eumetsat-li']); for (const h of d.health) console.log(h.id, h.state, h.entities + h.events);
if (!d.health.some((h) => h.state === 'ok')) { console.error('nothing answered; the last file stays'); process.exit(1); }
writeFileSync(process.argv[2], JSON.stringify(d)); process.exit(0);
