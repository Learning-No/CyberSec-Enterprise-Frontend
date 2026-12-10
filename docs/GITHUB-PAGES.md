# GitHub Pages deployment

The frontend is exported as a static Next.js site and deployed by
`.github/workflows/deploy-pages.yml`.

## Repository Pages settings

After merging the deployment workflow, open **Settings → Pages** and set
**Build and deployment → Source** to **GitHub Actions**. Do not select
`Deploy from a branch`; the generated website lives in the workflow's
`out/` artifact, not in the repository root.

The site URL is:

https://learning-no.github.io/CyberSec-Enterprise-Frontend/

## What works on GitHub Pages

The public landing page and statically generated curriculum pages can be
served as static files. The application is configured with the repository
base path so Next.js assets and internal links resolve beneath the project URL.

## Backend-dependent features

GitHub Pages cannot run the EOSP API or a Next.js server. Sign-in, account
registration, learner progress, bookmarks, assessments, and other API-backed
features require the backend to be deployed separately and
`NEXT_PUBLIC_API_BASE_URL` to point to that hosted API. Do not point a
published site at localhost.
