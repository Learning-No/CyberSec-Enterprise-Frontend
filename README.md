# EOSP — Frontend

The web interface for the **Enterprise Offensive Security Program (EOSP)**, built with Next.js App Router, React and TypeScript.

## Interface

- Public landing page and learner sign-in / registration.
- Responsive learner workspace with a collapsible desktop sidebar and mobile navigation.
- Four-domain curriculum catalogue and lesson reader.
- Learner dashboard, progress, learning history, bookmarks and assignments.
- Instructor assignment review and content-proposal screens.
- Administrator overview, account controls, content governance and audit-event views.
- Career, portfolio, resources, community, settings and controlled-lab information areas.
- Accessible focus states, reduced-motion support, route loading feedback, recoverable errors and a not-found page.

## Technology

- Next.js 15 and React 19
- TypeScript
- Lucide icons
- CSS design tokens and responsive layouts

## Run locally

1. Install Node.js 20 or later.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_API_BASE_URL` to the reachable EOSP API base URL.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

Create a production build with `npm run build` and run it with `npm start`.

## Frontend boundaries

Some screens are intentionally informational until their supporting services exist. Community posting, editable profile and notification preferences, portfolio evidence management, and live practical labs are not represented as working features. Security labs remain read-only; the frontend does not provide public-target testing or attack execution.

The frontend consumes the EOSP API for authentication, learner progress, bookmarks, assessments, assignments, instructor review and administrator operations. These features require a separately running and correctly configured backend.

## Authentication and security

The current frontend keeps the bearer token in React memory. A full browser refresh clears the session and requires the learner to sign in again. This is documented in [Authentication](docs/AUTHENTICATION.md). A production-ready persistent session requires a secure HttpOnly-cookie design, CSRF protection, session revocation and coordinated backend support.

Authorization must always be enforced by the backend; hiding a control in the interface is not a security boundary. Never put secrets in `NEXT_PUBLIC_*` variables.

## Quality checks

GitHub Actions runs the Next.js production build on frontend branch pushes and pull requests. A successful build verifies compilation and Next.js type checks; it does not by itself establish production readiness, live API availability, accessibility certification or deployment.

## Repository scope

This repository contains the EOSP frontend only. The API and canonical curriculum source are maintained separately.
