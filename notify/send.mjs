// Sends one push message to the phone. The phone writes the text itself from the app's saved data.
import webpush from 'web-push';
const type = process.argv[2] || 'test';
const raw = process.env.PUSH_CONFIG || '';
if (!raw.trim()) { console.log('PUSH_CONFIG secret is not set yet. In the app: More → Notifications.'); process.exit(0); }
let cfg;
try { cfg = JSON.parse(raw); } catch { console.error('PUSH_CONFIG is not valid JSON. Copy the code again from the app.'); process.exit(1); }
const sub = cfg.s || cfg.subscription;
if (!sub || !sub.endpoint || !sub.keys || !cfg.pub || !cfg.priv) { console.error('PUSH_CONFIG is missing parts. Copy the code again from the app.'); process.exit(1); }
const subject = 'https://github.com/' + (process.env.GITHUB_REPOSITORY || 'barnamg');
webpush.setVapidDetails(subject, cfg.pub, cfg.priv);
const ttl = { water: 2 * 3600, day: 3 * 3600, night: 6 * 3600, test: 3600 }[type] || 3600;
try {
  const r = await webpush.sendNotification(sub, JSON.stringify({ t: type, at: Date.now() }), { TTL: ttl, urgency: 'normal', topic: type });
  console.log('sent', type, r.statusCode);
} catch (e) {
  console.error('send failed', e.statusCode || '', e.body || e.message);
  if (e.statusCode === 404 || e.statusCode === 410) console.error('The phone subscription expired. In the app: More → Notifications → اعمل كود جديد, then update the PUSH_CONFIG secret.');
  process.exit(1);
}
