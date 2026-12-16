// Saves what the app measured (compare/measure) into ./out. Listens only on this computer.
import fs from 'node:fs';
import http from 'node:http';

const out = new URL('./out/', import.meta.url);
fs.mkdirSync(out, { recursive: true });
http
  .createServer((request, response) => {
    let body = '';
    request.on('data', (chunk) => (body += chunk));
    request.on('end', () => {
      const name = /^\/(ios|android)-(light|dark)$/.exec(request.url);
      if (request.method === 'POST' && name) fs.writeFileSync(new URL(`${name[1]}_${name[2]}.json`, out), body);
      response.end('ok');
    });
  })
  .listen(8099, '127.0.0.1');
