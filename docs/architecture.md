# Architecture Notes

## Goal

Build an online Guandan game where the server only helps players find each other and establish a connection. After setup, gameplay traffic should use browser-to-browser WebRTC data channels.

## Recommended MVP Shape

Use a host-authoritative peer model first:

- One player creates the room and becomes the host peer.
- Other players join the room and connect to the host through WebRTC.
- The host deals cards, validates turns, and broadcasts game-state updates over RTCDataChannel.
- The server handles room codes, player presence, and WebRTC signaling messages.

This is simpler than a full mesh between all four players, and it gives the project one clear place to validate game state during the first playable version.

## Vercel Fit

Vercel is a good fit for the Next.js app itself and can be used for a small signaling path during an MVP. Keep the following constraints in mind:

- Serverless functions are not a good place to store room state in memory.
- WebSocket signaling needs either a runtime that supports long-lived connections or a managed realtime service.
- Production rooms should store short-lived room metadata in an external service such as Redis.
- WebRTC often needs STUN servers, and some networks require TURN relay servers.

## Suggested Components

- `src/app`: Next.js App Router UI.
- `src/app/api`: HTTP routes for room creation and health checks.
- `src/server/signaling`: signaling message schemas and room coordination.
- `src/game`: card model, rules, scoring, and turn validation.
- `src/webrtc`: browser-side peer connection and RTCDataChannel setup.

## First Playable Milestones

1. Local-only game model and rule tests.
2. Room creation and join flow.
3. WebRTC signaling exchange.
4. Host-to-player data channel messaging.
5. Four-player table UI.
6. Reconnect and host migration strategy.
