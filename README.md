# Al Faheem Technical Services

Bilingual Dubai service website with a responsive admin console. Built for Node 24 and Vercel Functions.

## Deployment

Import the repository in Vercel, use the Other framework preset and connect a dedicated **private** Vercel Blob store to the project. Set ADMIN_USER and the sensitive ADMIN_HASH for production. Generate a fresh scrypt verifier locally by piping the password from a secure prompt into node scripts/password.mjs. Keep credentials and production data outside the repository.

Run npm install and npm test. The tests use an isolated in-memory storage fixture. The build bundles the page templates and styles in dist. Only public contains static files.

## Management

Open /admin to log in. On a phone use More → Settings to change the password and download a JSON backup. Images are referenced by URL and live separately in the private store. Publishing a new ADMIN_HASH resets the password and invalidates sessions. Sessions last up to 12 hours. Five failed attempts temporarily pause login for ten minutes.

The admin dashboard manages photos, site content, services, customer requests and quotations. Configure business contact numbers and Google IDs in Settings. Replace sample gallery, pricing and review content with approved business details.

The private store keeps site content, inquiries and authentication records separately. Do not expose its credentials or give untrusted preview deployments production access. The included fonts are distributed under their respective licenses in public.

