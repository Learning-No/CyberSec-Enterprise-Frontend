# GitHub Pages deployment

The frontend is exported as a static Next.js site and deployed by
`.github/workflows/deploy-pages.yml`.

## Repository Pages settings

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
The generated website lives in the workflow's `out/` artifact, not in the
repository root.

The site URL is:

https://learning-no.github.io/CyberSec-Enterprise-Frontend/

## What works on GitHub Pages

The public landing page and statically generated curriculum pages can be
served as static files. The application is configured with the repository
base path so Next.js assets and internal links resolve beneath the project URL.

## Connect the backend

GitHub Pages cannot run the EOSP API or a Next.js server. Sign-in, account
registration, learner progress, bookmarks, assessments, and other API-backed
features require the backend to be deployed separately.

After the backend has a public HTTPS URL:

1. Open the frontend repository **Settings → Secrets and variables → Actions → Variables**.
2. Create a repository variable named `NEXT_PUBLIC_API_BASE_URL`.
3. Set its value to the public API base URL ending in `/api/v1`, for example
   `https://YOUR-API-HOST.example/api/v1`.
4. Run the **Deploy EOSP to GitHub Pages** workflow again, or push a frontend
   change to `main`.

The Pages workflow reads this variable at build time. If it is not set, the
public site shows a clear API-not-configured error for API-backed actions; it
does not send production requests to localhost.

On the backend, set `CORS_ORIGINS=https://learning-no.github.io`. CORS uses the
browser origin only, not the repository path. Never put backend secrets in a
frontend variable.
