# Data model

All shared Firestore documents carry `coupleId`, `ownerId` and `createdAt`. Couple membership is resolved through `/users/{uid}` and guarded in Firestore rules. Couple records contain exactly two `memberIds`.

| Collection | Main fields | Access |
|---|---|---|
| `users` | displayName, email, coupleId, photoURL, preferences | Self; linked partner profile fields |
| `couples` | memberIds (exactly two), anniversary | Members only |
| `invitations` | ownerId, status, expiresAt, acceptedBy | Creator and invitee; one-use |
| `memories` | caption, description, date, location, media[], hearts | Couple members |
| `letters` | title, message, senderId, recipientId, openWhen, unlockDate, status, read, favourite | Couple members |
| `photoboothSessions` | code, status, participants[], captures map | Couple members |
| `playlistTracks` | trackId, title, artists, image, url, addedBy | Couple members |
| `hugRequests` | message, reply, senderName | Couple members |
| `dailyFortunes` | message | Couple members |

Media bytes live in Storage, never Firestore. Current UI uses couple-private Storage uploads, Firestore realtime snapshots, and server-side Spotify OAuth. Add indexes through Firebase's console when Firestore prompts for composite indexes; current shared lists query `coupleId` and descending `createdAt`.

## Production hardening follow-up

Couple creation and invitation operations are intentionally denied by current rules. Implement trusted Firebase Admin callable/route handlers for couple linking before enabling the invitations UI. Also move letter delivery/read receipts, media deletion, and notification fan-out to trusted handlers. Keep Admin credentials server-only. Add App Check, per-user rate limits, audit logs, and indexes for the chosen filters. Never use a service-account key in the browser.
