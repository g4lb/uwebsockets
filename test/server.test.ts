import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { us_socket_local_port } from 'uWebSockets.js';
import WebSocket from 'ws';
import { createServer } from '../server/server.ts';

const app = createServer();
let url: string;

before(async () => {
  const port = await new Promise<number>((resolve, reject) => {
    // Port 0 asks the OS for a free port.
    app.listen('127.0.0.1', 0, (socket) => {
      if (socket) resolve(us_socket_local_port(socket));
      else reject(new Error('Failed to listen'));
    });
  });
  url = `ws://127.0.0.1:${port}`;
});

after(() => {
  app.close();
});

test('welcomes a client and echoes its message', { timeout: 5000 }, async () => {
  const ws = new WebSocket(url);

  const [welcome] = await once(ws, 'message');
  assert.equal(welcome.toString(), 'Welcome to the server!');

  ws.send('Hello, server! ✓');
  const [echo] = await once(ws, 'message');
  assert.equal(echo.toString(), 'You sent: Hello, server! ✓');

  ws.close();
  await once(ws, 'close');
});
