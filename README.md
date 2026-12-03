# A Little Place Called Us 🌷

A private shared scrapbook for two partners. Built with Next.js App Router, TypeScript, Tailwind, Firebase Auth/Firestore/Storage, browser camera APIs, HTML Canvas, and Spotify OAuth.

## Included

- Editorial romantic homepage and responsive navigation.
- Firebase email/password signup, login, logout and password reset.
- Couple invitation UI scaffold; trusted server invitation endpoint remains a required setup item.
- Shared Memory Lane with image/video upload, captions, realtime list updates, reactions and owner deletion.
- Bidirectional letter composition and shared inbox feed with Open When metadata and media attachment support.
- Hug requests and partner response chips.
- Browser camera photobooth, three captures per session participant, Firebase Storage uploads, six-frame Canvas PNG export/download, and automatic Memory Lane save.
- Spotify OAuth authorization-code flow, httpOnly access/refresh cookies, real track search and shared collection.
- Daily date-based fortune, boutique route, settings and dashboard scaffolds.
- Firestore and Storage rules, environment template, database and deployment docs.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

The app shell loads without credentials; account and shared-data features require Firebase configuration. See `.env.example`. OAuth integration requires Spotify credentials. Never put service account private keys or Spotify secrets into `NEXT_PUBLIC_*` variables.

## Exact remaining setup

1. Configure Firebase Auth, Firestore, Storage and the environment variables.
2. Add a trusted Firebase Admin endpoint for invitation issue/acceptance and linking; current rules deny these operations intentionally. Until then, a shared couple cannot be created, so couple-scoped flows cannot be used.
3. Configure Spotify app credentials and callback URL for live search.
4. Install dependencies where npm registry access is available; run typecheck, lint and production build.
5. Complete the listed feature gaps under Current limits, then deploy and verify with two real accounts.

## Firebase setup

Create a Firebase project, enable Email/Password Authentication, create Firestore and Storage, set the six `NEXT_PUBLIC_FIREBASE_*` values, then deploy rules:

```bash
npx firebase-tools login
npx firebase-tools use YOUR_PROJECT_ID
npx firebase-tools deploy --only firestore:rules,storage
```

Add local and production domains in Firebase Authentication. For production use, configure App Check and monitor Storage costs. Storage uploads validate type and size client-side and in rules.

## Spotify setup

Create a Spotify developer application, configure its callback as `http://localhost:3000/api/spotify/callback` locally, and set `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REDIRECT_URI`. OAuth state is random and checked against an HTTP-only cookie. Tokens remain server-side in HTTP-only cookies; reconnect if an access token expires. Search uses Spotify Web API. Track playback opens in Spotify; this app does not claim universal in-browser playback.

## Checks and deployment

```bash
npm run typecheck
npm run lint
npm run build
```

See [docs/database.md](docs/database.md) and [docs/deployment.md](docs/deployment.md). Deployment needs configured Firebase/Spotify accounts and Vercel project credentials; no live URL is claimed.

## Current limits

This implementation provides a substantial functional foundation, but not every item in the aspirational product brief is complete: secure partner invitation/linking is blocked until a trusted Admin endpoint is deployed; couple creation is deliberately blocked by rules. Server push notifications, voice recording, full profile/photo settings, editable album metadata, letter replies/favorites/unread states, live synchronized shutter, checkout/fulfillment, persistent cart, saved city time/moon display, secret-room unlock enforcement, thumbnails, and production-grade server/Admin authorization endpoints remain to be completed. Real commerce requires a payment and fulfillment provider. Do not treat the included client-auth flows/rules as a substitute for a production security review before storing highly sensitive media.
