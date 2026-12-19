# Human Side of Code

Astro 5 with a standalone Node adapter. Most pages are pre-rendered. Run the Node server for form submissions.

## Development

Use Node 22.18+ and Yarn Classic. Run `yarn install --frozen-lockfile` then `yarn start`. Use `yarn build` for type checking and a production build, then `node dist/server/entry.mjs` to serve it. Run `node --experimental-strip-types --test tests/*.mjs` to exercise enquiry routing with mocked HTTP requests.

## Configuration

Supply only the variables you need. Secrets belong in the hosting environment.

- Set `HYGRAPH_ENDPOINT` and `HYGRAPH_ACCESS_TOKEN` at build time to create the article archive and individual posts. Without both, builds generate the article index and individual pages from the six published snapshots in `src/data/articles` and their diagrams in `public/articles/illustrations`. Set both variables in production to include new or revised posts.
- Set `BREVO_API_KEY` on the Node server. Verify the sender hello@humansideofcode.org and recipient keeghan@humansideofcode.org in Brevo. General, Engineering and Advisory enquiries (including separate fractional CTO and technical review subjects) use list 7. Coaching uses 6, Academy 5, and optional article subscriptions 2. An enquiry only reports success after Brevo accepts the notification. There is no automatic customer copy.
- Set the PostHog public project key in `POSTHOG_API_KEY` and optionally `POSTHOG_HOST` at build time to enable consent controls and analytics. Do not use a personal access token.
- `PUBLIC_STUDIO_PREVIEW=true` is for a private static review build only. It previews enquiries locally and disables subscriptions. Leave unset for production.

## Editing

Service and case study copy lives in `src/lib/studio.ts`. The service route generates four pages. Legacy consulting, mentoring and bootcamps URLs redirect to the corresponding service. For the homepage, `Knot.astro` uses local WebP stills and a web worker. The illustrations are drawn by `Glyph.astro` and `Poster.astro`. Instrument Sans is self-hosted under the licence in `public/fonts/OFL.txt`.
