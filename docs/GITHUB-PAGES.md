# GitHub Pages deployment

The frontend is exported as a static Next.js site and deployed by
`.github/workflows/deploy-pages.yml`.

## Repository Pages settings

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
The generated website lives in the workflow's `out/` artifact, not in the
repository root.

The site URL is:

https://learning-no.github.io/CyberSec-Enterprise-Frontend/

## Standalone preview behavior

The public landing page, full bundled 16-module curriculum, lesson reader,
and browser-only workspace are designed to run as static files on GitHub Pages.
The frontend does not connect to the backend during this phase.

Demo sign-in uses local identities documented in `docs/AUTHENTICATION.md`.
Progress, bookmarks, practice quiz scores, assignment examples, review actions,
and private notes stay in the current browser. They are not shared, backed up,
or synchronized. The administrator and instructor screens are simulated
interface previews, not real privileged operations.

## Future backend integration

The API remains in its own repository and is intentionally disconnected.
When a hosted backend and database are ready, replace the local adapter in
`src/lib/api.ts` with the approved server integration, implement production
authentication and authorization, configure CORS, and perform end-to-end
security testing. Do not set a production API URL during the standalone phase.
