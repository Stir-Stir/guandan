# Guandan

An online Guandan game built with Next.js.

The first version is planned as a lightweight browser game:

- Next.js serves the app UI and lightweight API routes.
- A signaling service helps players discover a room and exchange WebRTC offers, answers, and ICE candidates.
- After peers connect, gameplay messages should move over WebRTC data channels instead of through the server.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Useful Commands

```bash
npm run dev
npm run lint
npm run build
```

## Architecture Direction

See [docs/architecture.md](docs/architecture.md) for the initial deployment and networking plan.

## First Milestone

1. Create the lobby and room flow.
2. Add WebRTC signaling.
3. Establish reliable data channels between players.
4. Implement game state, dealing, turn validation, and reconnect handling.
5. Deploy the UI and signaling path.
