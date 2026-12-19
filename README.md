# uWebSockets.js TypeScript example

[![CI](https://github.com/g4lb/uwebsockets/actions/workflows/ci.yml/badge.svg)](https://github.com/g4lb/uwebsockets/actions/workflows/ci.yml)

A small WebSocket server and client in TypeScript. The server uses [uWebSockets.js](https://github.com/uNetworking/uWebSockets.js) and the client uses [ws](https://github.com/websockets/ws).

## Quick start

You need Node.js 22.18 or later, and git.

```shell
git clone https://github.com/g4lb/uwebsockets.git
cd uwebsockets
npm install
npm run dev
```

In a second terminal:

```shell
npm run client
```

The client prints:

```
Connected to the server
Received message: Welcome to the server!
Received message: You sent: Hello, server!
```

Press `Ctrl + C` to stop either one.

## Installing uWebSockets.js with npm 12

uWebSockets.js is not in the npm registry. It is installed from GitHub:

```shell
npm install uNetworking/uWebSockets.js#v20.72.0
```

npm 12 blocks git dependencies by default, so this command fails with `EALLOWGIT`. To allow the git dependencies that your own `package.json` lists, add this line to the `.npmrc` file in your project:

```ini
allow-git=root
```

This repository already has that file.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the server and restarts it when a file changes |
| `npm run client` | Runs the example client |
| `npm test` | Starts the server on a free port and tests it with a real client |
| `npm run typecheck` | Checks the types |
| `npm run build` | Compiles to `dist/` |
| `npm start` | Runs the compiled server |

Set `PORT` to change the server port (default `8080`). Set `URL` to change the address that the client connects to.

## Project structure

- `server/server.ts`: the WebSocket handlers
- `server/main.ts`: starts the server
- `client/client.ts`: the example client
- `test/server.test.ts`: the end-to-end test

## License

[ISC](LICENSE). uWebSockets.js has its own license, Apache 2.0.
