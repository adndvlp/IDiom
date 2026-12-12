import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, resolve, sep} from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

export function createStaticServer(projectBuild = 'build-pages') {
  const mounts = [
    {prefix: '/IDiom/', dir: resolve(projectBuild)},
    {prefix: '/', dir: resolve('build')},
  ];
  return createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, {Allow: 'GET, HEAD'}).end();
      return;
    }

    const pathname = new URL(request.url, 'http://localhost').pathname;
    const {prefix, dir} = mounts.find(({prefix}) => pathname.startsWith(prefix));
    const relative = pathname.slice(prefix.length);
    const file = resolve(dir, pathname.endsWith('/') ? relative + 'index.html' : relative);
    if (!file.startsWith(dir + sep)) {
      response.writeHead(404).end();
      return;
    }

    try {
      const bytes = await readFile(file);
      response.writeHead(200, {'Content-Type': types[extname(file)] ?? 'application/octet-stream'});
      response.end(request.method === 'HEAD' ? undefined : bytes);
    } catch (error) {
      if (!['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code)) {
        response.writeHead(500).end();
        return;
      }

      const fallback = await readFile(resolve(dir, '404.html')).catch(() => undefined);
      response.writeHead(404, {'Content-Type': types['.html']});
      response.end(request.method === 'HEAD' ? undefined : fallback);
    }
  });
}
