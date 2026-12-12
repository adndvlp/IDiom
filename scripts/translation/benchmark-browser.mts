import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {stripTypeScriptTypes} from 'node:module';
import type {AddressInfo} from 'node:net';
import type {BrowserContext} from '@playwright/test';
import type {BenchmarkInput} from './benchmark.mts';
import type {} from './benchmark-page.mts';

const entry = 'scripts/translation/benchmark-page.mts';
const modules = [
  entry, 'scripts/translation/benchmark.mts',
  'src/domain/translation/policy.mts', 'src/services/translation/browser.mts',
];

export async function benchmarkInBrowser(context: BrowserContext, input: BenchmarkInput, allowDownload: boolean) {
  const sources = new Map<string, string>(await Promise.all(modules.map(async (path) => {
    const source = await readFile(path, 'utf8');
    return [`/${path}`, stripTypeScriptTypes(source)] as const;
  })));
  const server = createServer((request, response) => {
    if (request.method !== 'GET') {
      response.writeHead(405, {Allow: 'GET'}).end();
    } else if (request.url === '/') {
      response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      response.end(`<!doctype html><html lang="es"><title>Medición de traducción</title>
        <link rel="icon" href="data:,"><button type="button">Preparar traducción</button>
        <script type="module" src="/${entry}"></script></html>`);
    } else {
      const source = sources.get(request.url ?? '');
      if (source === undefined) response.writeHead(404).end();
      else response.writeHead(200, {'Content-Type': 'text/javascript; charset=utf-8'}).end(source);
    }
  });

  const page = await context.newPage();
  const version = context.browser()?.version() ?? 'unknown';
  let offline = false;
  let blockedOfflineRequests = 0;
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    await page.route('**/*', (route) => {
      if (offline) blockedOfflineRequests++;
      return !offline && new URL(route.request().url()).origin === origin ? route.continue() : route.abort();
    });
    await page.goto(origin);
    await page.waitForFunction(() => Boolean(window.idiomTranslationBenchmark));
    const environment = await page.evaluate(({input, version, allowDownload}) =>
      window.idiomTranslationBenchmark.configure(input, version, allowDownload), {input, version, allowDownload});
    const identity = {source: input.source, target: input.target, version, ...environment};
    const {capability} = environment;
    if (capability !== 'ready' && (capability !== 'download-required' || !allowDownload)) {
      return {...identity, status: 'blocked' as const};
    }

    async function switchOffline() {
      offline = true;
      await context.setOffline(true);
      await page.waitForFunction(() => navigator.onLine === false);
    }
    if (capability === 'ready') await switchOffline();
    await page.getByRole('button', {name: 'Preparar traducción'}).click();
    const preparation = await page.evaluate(() => window.idiomTranslationBenchmark.preparation());
    if (preparation.status !== 'prepared') return {...identity, status: 'blocked' as const, preparation};

    if (!offline) await switchOffline();
    const measured = await page.evaluate(() => window.idiomTranslationBenchmark.measure());
    if (measured.status !== 'measured') {
      return {...identity, status: 'blocked' as const, preparation, failure: measured.kind};
    }
    const {metrics} = measured;
    const warmLimitMs = environment.mobile ? 10_000 : 5_000;
    return {
      ...identity, status: 'measured' as const, preparation, metrics, blockedOfflineRequests,
      network: 'browser-context-offline', warmLimitMs, withinWarmLimit: metrics.warm.p95Ms <= warmLimitMs,
      downloadBytes: null, peakModelMemoryBytes: null,
    };
  } finally {
    server.closeAllConnections();
    server.close();
    await page.close();
  }
}
