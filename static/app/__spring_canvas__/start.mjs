import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const port = process.env.PORT || '7999';
const child = spawn(
  process.execPath,
  [
    path.join(root, 'node_modules/@rsbuild/core/bin/rsbuild.js'),
    'dev',
    '--config',
    path.join(here, 'rsbuild.spring.config.ts'),
  ],
  {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      PORT: port,
      SENTRY_UI_DEV_ONLY: '1',
      SENTRY_WEBPACK_PROXY_PORT: port,
      SENTRY_WEBPACK_PROXY_HOST: '127.0.0.1',
    },
  }
);
child.on('close', code => process.exit(code ?? 0));
