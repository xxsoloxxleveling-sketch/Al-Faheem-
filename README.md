# Al Faheem Technical Services

Bilingual Dubai service website with a responsive admin console. Built for Node 24 and Vercel Functions.

## Deployment

Import the repository in Vercel, use the Other framework preset and connect a dedicated **private** Vercel Blob store to the project. Set ADMIN_USER and the sensitive ADMIN_HASH for production. Generate a fresh scrypt verifier locally by piping the password from a secure prompt into node scripts/password.mjs. Keep credentials and production data outside the repository.

Run npm install and npm test. The tests use an isolated in-memory storage fixture. The build bundles the page templates and styles in dist. Only public contains static files.

## Management

Open /admin to log in. On a phone use More → Settings to change the password and download a JSON backup. Images are referenced by URL and live separately in the private store. Publishing a new ADMIN_HASH resets the password and invalidates sessions. Sessions last up to 12 hours. Five failed attempts temporarily pause login for ten minutes.

The admin dashboard manages photos, site content, services, customer requests and quotations. Configure business contact numbers and Google IDs in Settings. Replace sample gallery, pricing and review content with approved business details.

The private store keeps site content, inquiries and authentication records separately. Do not expose its credentials or give untrusted preview deployments production access. The included fonts are distributed under their respective licenses in public.


## Studio V2 preview

Use Node 24. Run `npm test` to build and exercise the routes and an isolated HTTP fixture. For a local preview, run `npm run demo` and open the printed address. This demo uses Node's built-in HTTP server and only listens on the local computer. Use test data only. Open `/admin` in the same browser and select **Open demo dashboard**. The preview stores test content and uploads in memory per browser. They can disappear when the instance changes, restarts or reaches its session limit. The Vercel preview never writes to the production store.

With development dependencies installed, run `npm run check:browser` on Linux to run the responsive Chromium checks against the disposable instance. Vercel runs them automatically for preview builds. Review the browser results before merging. Keep production credentials scoped to production.

From the dashboard, use **Homepage** to reorder or hide sections and preview a draft. **Inquiries** supports private attachments, status tracking, Dubai visit times, a quotation scope and an AED total. Use the print dialog to save a quote as a PDF. **Settings** keeps the last eight published content versions. Restoring content leaves the inbox unchanged. Customer files stay private and are excluded from the JSON backup. The estimator, reviews and project case studies will appear when approved rates, reviews and projects are published.
