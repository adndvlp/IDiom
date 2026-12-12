import assert from 'node:assert/strict';
import {once} from 'node:events';
import {setTimeout} from 'node:timers/promises';
import {chromium, devices} from '@playwright/test';
import {createStaticServer} from '../tests/support/static-server.mjs';

const server = createStaticServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}`;

let browser;
const samples = [];
try {
  browser = await chromium.launch();
  for (let run = 1; run <= 5; run++) {
    const context = await browser.newContext({...devices['Pixel 7'], locale: 'es-MX', viewport: {width: 360, height: 800}});
    try {
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', {cacheDisabled: true});
      await cdp.send('Network.emulateNetworkConditionsByRule', {
        offline: false,
        matchedNetworkConditions: [{urlPattern: '', latency: 150, downloadThroughput: 200_000, uploadThroughput: 93_750}],
      });
      await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
      await page.addInitScript(() => {
        const metrics = {lcpMs: null, cls: 0};
        window.idiomMetrics = metrics;
        new PerformanceObserver((list) => {
          metrics.lcpMs = list.getEntries().at(-1)?.startTime ?? metrics.lcpMs;
        }).observe({type: 'largest-contentful-paint', buffered: true});

        let session = 0;
        let first = -Infinity;
        let last = -Infinity;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.hadRecentInput) continue;
            if (entry.startTime - last >= 1000 || entry.startTime - first >= 5000) {
              first = entry.startTime;
              session = 0;
            }
            last = entry.startTime;
            session += entry.value;
            metrics.cls = Math.max(metrics.cls, session);
          }
        }).observe({type: 'layout-shift', buffered: true});
      });
      const response = await page.goto(origin + '/IDiom/');
      assert.equal(response?.status(), 200);
      await page.waitForFunction(() => window.idiomMetrics.lcpMs !== null);
      await setTimeout(1000);
      const metrics = await page.evaluate(() => window.idiomMetrics);
      samples.push(metrics);
      if (run === 1 && process.env.IDIOM_SCREENSHOT) {
        await page.screenshot({path: process.env.IDIOM_SCREENSHOT});
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser?.close();
  server.close();
}

const median = (key) => samples.map((sample) => sample[key]).sort((a, b) => a - b)[2];
const report = {samples, medianLcpMs: median('lcpMs'), medianCls: median('cls')};
console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--check')) {
  assert.ok(report.medianLcpMs <= 2500, 'La mediana de LCP supera 2 500 ms.');
  assert.ok(report.medianCls <= 0.1, 'La mediana de CLS supera 0,1.');
}
