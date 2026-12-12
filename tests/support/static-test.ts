import {once} from 'node:events';
import {test as baseTest} from '@playwright/test';
import type {Page} from '@playwright/test';
import {createStaticServer} from './static-server.mjs';

export function localePicker(page: Page) {
  return page.locator('.idiom-locale-selector summary');
}

export function staticTest(projectBuild?: string) {
  return baseTest.extend<{}, {staticOrigin: string}>({
    staticOrigin: [async ({}, use) => {
      const server = createStaticServer(projectBuild);
      server.listen(0, '127.0.0.1');
      await once(server, 'listening');
      const address = server.address();
      if (!address || typeof address === 'string') throw new Error('No se abrió el servidor de pruebas.');
      try {
        await use(`http://127.0.0.1:${address.port}`);
      } finally {
        await new Promise<void>((resolve, reject) => {
          server.close((error) => error ? reject(error) : resolve());
          server.closeAllConnections();
        });
      }
    }, {scope: 'worker'}],
    baseURL: async ({staticOrigin}, use) => {
      await use(staticOrigin);
    },
  });
}
