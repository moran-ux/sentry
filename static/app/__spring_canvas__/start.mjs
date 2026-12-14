const port = process.env.PORT || '7999';
Object.assign(process.env, {
  SENTRY_UI_DEV_ONLY: '1',
  SENTRY_WEBPACK_PROXY_PORT: port,
  SENTRY_WEBPACK_PROXY_HOST: '127.0.0.1',
});
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
process.chdir(root);
const {loadConfig, createRsbuild} = await import('@rsbuild/core');
const {content} = await loadConfig({cwd: root});
const cfg = {...content};
cfg.server = {...cfg.server};
delete cfg.server.https;
cfg.dev = {...cfg.dev, hmr: false, liveReload: false};
cfg.plugins = (cfg.plugins || []).filter(p => !(p && /ssl/i.test(p.name || '')));
const rsbuild = await createRsbuild({cwd: root, config: cfg});
await rsbuild.startDevServer();
