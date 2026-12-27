import type { Plugin } from 'vite';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
// this is vibecoded but:
// vibecoding is mantainable (imo) when you keep it away from ur code
// and dynamo is vibecoded anyways and lowk fucked
// heres the vibeslop:




// dynamo-proxy: sw.js, client.js, the conduit files and epoxy.js are loaded by URL
// (service worker, SharedWorker, proxied pages), so they stay separate files under /dynamo/.
const resolve = (spec: string) => fileURLToPath(import.meta.resolve(spec));
const dist = join(resolve('dynamo-proxy'), '..', '..', 'dist'); // "." resolves to server/index.js
const BASE = '/dynamo/';
const FILES: Record<string, string> = {
  'sw.js': join(dist, 'sw.js'),
  'client.js': join(dist, 'client.js'),
  'conduit-bridge.js': join(dist, 'conduit-bridge.js'),
  'conduit-worker.js': join(dist, 'conduit-worker.js'),
  'epoxy.js': resolve('@mercuryworkshop/epoxy-tls/epoxy-bundled'), // AGPL-3.0-only
};

/** serves the dynamo files in dev, emits them into the build */
export function dynamoAssets(): Plugin {
  return {
    name: 'dynamo-assets',
    // 0.3.1 has no "dynamo-proxy/host" export yet
    config: () => ({ resolve: { alias: { 'dynamo-proxy/host': join(dist, 'host.mjs') } } }),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? '').split('?')[0];
        const file = url.startsWith(BASE) ? FILES[url.slice(BASE.length)] : undefined;
        if (!file) return next();
        res.setHeader('content-type', 'text/javascript; charset=utf-8');
        res.setHeader('cache-control', 'no-cache');
        res.end(readFileSync(file));
      });
    },
    generateBundle() {
      for (const [name, file] of Object.entries(FILES))
        this.emitFile({ type: 'asset', fileName: BASE.slice(1) + name, source: readFileSync(file) });
    },
  };
}
