# AnnoChat web client

Anonymous one-to-one text and video chat with strangers. Live at **https://annnochat.me**.

Built with Next.js (App Router), React 19 and Tailwind CSS 4. Chats run peer-to-peer over WebRTC
when possible and fall back to the server relay when a direct connection can't be made.
Matchmaking and signaling live in the [server repo](https://github.com/Muntajir11/Anonymous_Chat_Server).

## Pages

| Route      | What it is                     |
| ---------- | ------------------------------ |
| `/`        | Landing page (static)          |
| `/chat`    | Text chat                      |
| `/video`   | Video chat                     |
| `/privacy` | Privacy policy                 |

## Run locally

Requires Node 22+, plus the server and Redis running locally (see the server repo).

```bash
cp .env.example .env.local   # defaults point at http://localhost:5000
npm install
npm run dev                  # http://localhost:3000
```

## Checks

```bash
npm run lint
npm test            # unit tests (vitest)
npm run build
E2E=1 npm run test:e2e   # Playwright; needs Redis + server + `npm run dev` running
```

The e2e suite opens many connections from `127.0.0.1`. If tests start failing with
"Reconnecting…", the local server's rate limit was hit. Run `redis-cli flushdb` and retry.

## Environment

| Variable                          | Default (production)        |
| --------------------------------- | --------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | `https://annnochat.me`      |
| `NEXT_PUBLIC_SERVER_HTTP`         | `https://api.annnochat.me`  |
| `NEXT_PUBLIC_SERVER_WS`           | `wss://api.annnochat.me`    |
| `NEXT_PUBLIC_ENABLE_ANALYTICS`    | `false`                     |
| `NEXT_PUBLIC_TURN_URL/USER/PASS`  | empty (STUN only)           |
| `NEXT_PUBLIC_ICE_TRANSPORT_POLICY`| `all` (`relay` = TURN only) |
