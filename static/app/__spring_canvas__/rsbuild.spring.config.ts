import base from '../../../rsbuild.config.ts';

const server: any = {
  ...(base as any).server,
  host: '127.0.0.1',
  port: Number(process.env.PORT),
};
delete server.https;
delete server.proxy;
delete server.setup;
server.headers = {...server.headers, 'Access-Control-Allow-Origin': '*'};

export default {
  ...(base as any),
  plugins: [],
  dev: {...(base as any).dev, hmr: false, liveReload: false, client: {overlay: false}},
  server,
};
