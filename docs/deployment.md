# Deployment

The deployment target workspace requested by the project owner was `C:\Users\naman\Downloads\Avnu`; that directory is empty. The existing project is stored in `C:\Users\naman\OneDrive\Avnu` (the Downloads path is not a junction). No `.git` repository, `.vercel` project link, Vercel CLI, Firebase environment configuration, or Spotify credentials were present during the deployment audit. This deployment was therefore not run and no production URL exists yet.

1. Create a Firebase project; enable Email/Password Authentication, Firestore, and Storage.
2. Deploy `firestore.rules` and `storage.rules` using `firebase deploy --only firestore:rules,storage`.
3. Add localhost and the production domain to Firebase Auth authorized domains.
4. Create a Spotify developer app; set the callback URI to `https://YOUR_DOMAIN/api/spotify/callback`.
5. Copy `.env.example` to `.env.local`; fill Firebase public config and server-only Spotify credentials. Set `SPOTIFY_REDIRECT_URI` and `NEXT_PUBLIC_APP_URL` to the production HTTPS values.
6. Add the same variables to Vercel project settings. Deploy with `vercel --prod` after connecting the Vercel project.
7. Verify auth, partner invitation, Firestore access, Storage upload, camera access on HTTPS, Spotify callback/search, and mobile layout with two separate accounts.

No deployment has been run from this workspace. Firebase and Spotify credentials plus a linked Vercel project are required before the app can be operational in production.
