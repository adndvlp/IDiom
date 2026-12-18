import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, resolve, sep} from 'node:path';
import {audioMimeTypes} from '../../src/domain/audio/assets.mts';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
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
      const extension = extname(file);
      const audio = audioMimeTypes[extension.slice(1)];
      const headers = {'Content-Type': audio ?? types[extension] ?? 'application/octet-stream'};
      const range = audio && request.headers.range;
      if (audio) headers['Accept-Ranges'] = 'bytes';
      let start = 0;
      let end = bytes.length - 1;
      if (range) {
        const parts = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (parts?.[1]) {
          start = Number(parts[1]);
          if (parts[2]) end = Math.min(end, Number(parts[2]));
        } else if (parts?.[2]) start = Math.max(0, bytes.length - Number(parts[2]));
        if (!parts || (!parts[1] && !parts[2]) || start > end) {
          response.writeHead(416, {'Content-Range': `bytes */${bytes.length}`}).end();
          return;
        }
        headers['Content-Range'] = `bytes ${start}-${end}/${bytes.length}`;
      }
      headers['Content-Length'] = end + 1 - start;
      response.writeHead(range ? 206 : 200, headers);
      response.end(request.method === 'HEAD' ? undefined : bytes.subarray(start, end + 1));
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
