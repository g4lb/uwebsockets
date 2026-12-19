import { App } from 'uWebSockets.js';
import type { TemplatedApp } from 'uWebSockets.js';

const decoder = new TextDecoder();

export function createServer(): TemplatedApp {
  return App().ws('/*', {
    open: (ws) => {
      console.log('A client connected');
      ws.send('Welcome to the server!');
    },
    message: (ws, message) => {
      // The ArrayBuffer is only valid during this callback, so decode it now.
      const text = decoder.decode(message);
      console.log('Received message:', text);
      ws.send(`You sent: ${text}`);
    },
    close: () => {
      console.log('A client disconnected');
    },
  });
}
