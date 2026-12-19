// Decides which notification (if any) is due now. Runs every hour from GitHub Actions.
import { readFileSync } from 'node:fs';
const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
const arg = (process.argv[2] || '').trim();
const at = new Date(Date.now() - 5 * 60 * 1000); // the run is scheduled at :05, so map it back to its hour
const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: cfg.tz, hour: '2-digit', day: '2-digit', hour12: false })
  .formatToParts(at).map(x => [x.type, x.value]));
const hour = Number(p.hour) % 24, day = Number(p.day);
let type = arg;
if (!type) { const s = cfg.slots.find(x => x.h === hour); type = s ? s.t : ''; }
const keep = !arg && cfg.keepalive && day === cfg.keepalive.day && hour === cfg.keepalive.h ? '1' : '0';
console.log(`type=${type}`);
console.log(`keepalive=${keep}`);
console.error(`[pick] ${cfg.tz} hour=${hour} day=${day} -> type=${type || '(none)'} keepalive=${keep}`);
