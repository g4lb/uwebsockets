import { createServer } from './server.ts';

const port = Number(process.env.PORT ?? 8080);

createServer().listen(port, (socket) => {
  if (socket) {
    console.log(`uWebSockets server started on port ${port}`);
  } else {
    console.error(`Failed to listen on port ${port}`);
    process.exitCode = 1;
  }
});
