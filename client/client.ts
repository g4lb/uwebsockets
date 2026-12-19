import WebSocket from 'ws';

const url = process.env.URL ?? 'ws://localhost:8080';
const ws = new WebSocket(url);

ws.on('open', () => {
  console.log('Connected to the server');
  ws.send('Hello, server!');
});

ws.on('message', (message) => {
  console.log('Received message:', message.toString());
});

ws.on('close', (code, reason) => {
  console.log('Connection closed:', code, reason.toString());
});

ws.on('error', (error) => {
  console.error('WebSocket error:', error);
});
