# Moartform — Next.js website

Migrated from the original static HTML/CSS/JavaScript website. All six existing public pages, layout, styles, project image assets, navigation, contact form integration, SEO metadata and structured data are retained in Next.js App Router. Project cards are now rendered by React on the server (with client-side filters and gallery controls).

## Local development

Requirements: Node.js 20.9+ and npm.

```sh
npm ci
npm run dev
npm test
npm run build
npm start
```

Open http://localhost:3000. No Supabase credentials are required to preview the migrated site: the original 13 portfolio records are bundled in `data/projects.json`. This fallback is only used when both environment variables are absent.

## Connect the owner's separate Supabase account

1. Create a **new Moartform project** in the owner's Supabase account. Do not run this setup in CompetitiveGuru or an unrelated database.
2. In that project's SQL Editor, run `supabase/setup.sql`. It creates the `projects` table, enables Row Level Security, allows anonymous visitors to read only published records, denies public writes, and seeds the original 13 projects without overwriting existing IDs.
3. From the new Supabase project's Connect/API Keys panel, copy the project URL and **publishable key** (not a secret/service-role key).
4. Copy `.env.example` to `.env.local` and fill the values:

```dotenv
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Alternatively, use the pair `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` supplied by Supabase. The server-only pair takes precedence when set; use one complete pair and never mix credentials between projects. Keep your real values in the ignored `.env.local` file or the hosting provider environment settings.

5. Configure the same variables on your hosting provider, rebuild, and deploy. The Home, Projects, and Construction pages fetch published records from Supabase on the server, with a 60-second revalidation interval. The first build and database access must succeed. A configured-but-empty database displays an empty portfolio, not stale seed projects. A configured-but-failing database causes the relevant build/request to fail rather than republishing removed or draft records.
6. In the Supabase Table Editor, add/edit rows, set `published` to true when ready, or false to hide. Changes should appear after the next successful revalidation. No public client is granted write access.

Only public portfolio data belongs in this table. Keep private client information, contracts, costings and internal files in separate protected tables/buckets. An authenticated admin dashboard is not included in this migration; use the owner's Table Editor for now.

### Project images
The original images are preserved in `public/images` and referenced via site-relative paths in the database. They have not been reuploaded to Storage. For a new public portfolio image, upload to a public Supabase Storage bucket (only the owner should be able to write), then add its HTTPS public URL to the row's `images` array. Avoid public URLs for confidential images. The existing Mandap project (ID 12) pointed to a directory instead of an image in the original JavaScript, so its row is retained with an empty gallery until the actual photo is provided.

### Hosting and production cutover
The existing static `.html` URLs permanently redirect to the corresponding Next.js routes; the sitemap and canonical URLs use those new routes. Use a Next.js-capable Node.js hosting platform (for example Vercel) rather than a plain static host such as GitHub Pages for server-side Supabase reads and revalidation. If using a root domain, preserve the current Moartform DNS records until the preview is tested and then switch to the new deployment.

The existing EmailJS public configuration is retained for enquiries. Test actual delivery using an authorized test address after deployment; automated tests do not send emails.

## Verification

`npm test` checks the project data reader against a mocked Supabase endpoint, the original dataset, empty data, bad config, errors, and image validation. `npm run build` creates the production Next.js output.
