import {once} from 'node:events';
import {createServer} from 'node:http';
import {chromium, firefox, webkit} from '@playwright/test';

const channel = process.argv[2] ?? 'chromium';
const browsers = {chrome: chromium, chromium, firefox, webkit};
if (!Object.hasOwn(browsers, channel)) throw new Error('Elige chrome, chromium, firefox o webkit.');

const server = createServer((_, response) => {
  response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}).end('<!doctype html><title>Translator availability</title>');
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
let browser;
try {
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await browsers[channel].launch(channel === 'chrome' ? {channel} : {});
  const page = await browser.newPage();
  await page.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const secure = globalThis.isSecureContext;
    const identity = navigator.userAgentData && {
      platform: navigator.userAgentData.platform, mobile: navigator.userAgentData.mobile,
      ...await navigator.userAgentData.getHighEntropyValues(['fullVersionList']),
    };
    if (!globalThis.Translator) return {secure, identity, available: false};
    const pairs = ['es', 'en'].flatMap((locale) => ['zh-Hans', 'fr', 'ru', 'de'].flatMap((studied) => [[locale, studied], [studied, locale]]));
    const availability = await Promise.all(pairs.map(async ([sourceLanguage, targetLanguage]) => {
      let deadline;
      let status;
      try {
        status = await Promise.race([
          Translator.availability({sourceLanguage, targetLanguage}),
          new Promise((resolve) => { deadline = setTimeout(() => resolve('probe-timeout'), 5_000); }),
        ]);
      } catch (error) {
        status = error.name;
      } finally {
        clearTimeout(deadline);
      }
      return [`${sourceLanguage} → ${targetLanguage}`, status];
    }));
    return {secure, identity, available: true, pairs: Object.fromEntries(availability)};
  });
  console.log(JSON.stringify({channel, version: browser.version(), ...result}, null, 2));
} finally {
  await browser?.close();
  server.close();
}
