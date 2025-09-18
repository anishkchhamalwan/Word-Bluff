# Copilot Instructions for Word-Bluff

## Overview
Word-Bluff is a real-time multiplayer word game with a React + Vite client and a Node.js/Express/Socket.IO server. The architecture is split into two main folders:
- `client/`: React frontend, communicates with the server via Socket.IO
- `server/`: Express server with Socket.IO for real-time events

## Architecture & Data Flow
- The client connects to the server at `http://localhost:3000` using Socket.IO (`socket.io-client`).
- Players join rooms and send/receive messages and game actions via socket events (`joinRoom`, `playWord`, `message`).
- The server manages rooms and broadcasts events to all clients in a room.

## Key Files & Patterns
- `client/src/components/Game.jsx`: Main game logic and socket event handling on the client.
- `server/server.js`: All server logic, including room management and event broadcasting.
- `client/src/App.jsx`: Loads the main `Game` component.
- No Redux or global state management; all state is local to React components.
- No TypeScript; all code is JavaScript (ESM for client, CJS for server).

## Developer Workflows
### Client
- **Start dev server:** `npm run dev` (from `client/`)
- **Build for production:** `npm run build`
- **Lint:** `npm run lint`
- **Preview build:** `npm run preview`
- Uses Vite for fast refresh and builds.
- ESLint config: see `client/eslint.config.js` (uses React Hooks and Vite plugins).

### Server
- **Start server:** `node server.js` (from `server/`)
- No test scripts or frameworks configured.
- All server logic is in a single file.

## Conventions & Integration
- Socket event names are lowercase and descriptive (`joinRoom`, `playWord`, `message`).
- All cross-component communication is via props or local state; no context or external state libraries.
- No API routes; all communication is via Socket.IO.
- No authentication or persistent storage; all state is in-memory.
- Client expects server to run on `localhost:3000`.

## Extending the Project
- To add new game features, update both `Game.jsx` (client) and `server.js` (server) with new socket events.
- For new UI screens, add components under `client/src/components/` and route via `App.jsx`.
- For new server logic, extend `server/server.js`.

## Examples
- To broadcast a new event, emit from client and handle in server's `io.on('connection', ...)`.
- To add a new client-side feature, use React hooks and local state as in `Game.jsx`.

---
For questions about project structure or workflows, see this file or the top-level `README.md` in each folder.
