import fs from 'node:fs';
const now = Date.now();
const proj = {
  fe: {id: '11', slug: 'web-frontend', name: 'web-frontend', platform: 'javascript-react'},
  be: {id: '12', slug: 'api-backend', name: 'api-backend', platform: 'python-django'},
};
const rows = [
  ['WEB-FRONTEND-2K', 'TypeError', "Cannot read properties of undefined (reading 'map')", 'app/components/ProjectList.tsx', proj.fe, 'error', 4821, 312, 'high', 'ongoing'],
  ['API-BACKEND-4F', 'OperationalError', 'connection to server at "db.internal" failed: timeout expired', 'django.db.backends.postgresql.base in connect', proj.be, 'fatal', 1290, 87, 'high', 'escalating'],
  ['WEB-FRONTEND-2J', 'ChunkLoadError', 'Loading chunk 482 failed.', 'webpack/runtime/load script', proj.fe, 'error', 903, 241, 'medium', 'ongoing'],
  ['API-BACKEND-4A', 'ValueError', 'invalid literal for int() with base 10: "abc"', 'api/views/orders.py in get_order', proj.be, 'warning', 211, 34, 'low', 'new'],
  ['WEB-FRONTEND-1Z', 'NetworkError', 'Failed to fetch /api/cart', 'app/utils/api.ts in request', proj.fe, 'warning', 76, 19, 'low', 'regressed'],
];
const stats = base => Array.from({length: 24}, (_, i) => [Math.floor((now - (24 - i) * 3600e3) / 1000), Math.max(0, Math.round(base / 24 * (0.5 + ((i * 7) % 10) / 10)))]);
const issues = rows.map((r, i) => ({
  id: String(1000 + i), shortId: r[0], title: `${r[1]}: ${r[2]}`, culprit: r[3], permalink: '', logger: null,
  level: r[5], status: 'unresolved', statusDetails: {}, substatus: r[9], isPublic: false, platform: r[4].platform,
  project: {...r[4]}, type: 'error',
  metadata: {type: r[1], value: r[2], filename: r[3], function: 'handler', display_title_with_tree_label: false},
  numComments: i % 3, assignedTo: i === 1 ? {type: 'user', id: '1', name: 'Jane Doe', email: 'jane@acme.dev'} : null,
  isBookmarked: false, isSubscribed: false, subscriptionDetails: null, hasSeen: i > 2, annotations: [], isUnhandled: i < 2,
  issueType: 'error', issueCategory: 'error', count: String(r[6]), userCount: r[7],
  firstSeen: new Date(now - (20 - i * 3) * 86400e3).toISOString(), lastSeen: new Date(now - (i + 1) * 420e3).toISOString(),
  priority: r[8], priorityLockedAt: null, shareId: null, seerFixabilityScore: 0.6,
  stats: {'24h': stats(r[6])}, lifetime: {count: String(r[6]), userCount: r[7], firstSeen: new Date(now - 20 * 86400e3).toISOString(), lastSeen: new Date(now - 420e3).toISOString(), stats: {'24h': stats(r[6])}},
  filtered: null, inbox: null, pluginActions: [], pluginIssues: [], pluginContexts: [],
}));
fs.writeFileSync('static/app/__spring_canvas__/issues.json', JSON.stringify(issues));
