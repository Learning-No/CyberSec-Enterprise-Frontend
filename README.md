# EOSP — Frontend

The web interface for the **Enterprise Offensive Security Program (EOSP)**, built with Next.js App Router, React and TypeScript.

## Interface

- Open-access landing page and public learner workspace; no sign-in or registration is required in this preview.
- Linux-inspired dark interface with terminal details, high-contrast lime accents, responsive navigation and accessible focus states.
- Five dedicated learning domains; each domain opens its own page and shows only its own modules.
- All 22 published lessons bundled into the static frontend.
- Structured lesson reader with objectives, takeaways, safe activities and local knowledge checks.
- Browser-local progress, bookmarks, assignments, and learning history.
- Interactive career, portfolio, resources, community, settings, and controlled-lab workspaces.
- Keyboard navigation, reduced-motion support, route loading feedback, recoverable errors, and a not-found page.

## Technology

- Next.js 15 and React 19
- TypeScript
- Lucide icons
- CSS design tokens and responsive layouts

## Run locally

1. Install Node.js 20 or later.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.
4. Open [http://localhost:3000](http://localhost:3000).

Create a production build with `npm run build`.

## Open-access preview

The frontend currently opens directly in guest learner mode. Sign-in and registration are disabled; the legacy `/login` and `/register` routes send visitors to the curriculum.

Progress, practice scores, bookmarks, assignment examples, and private notes are saved in this browser's local storage. Data is not synchronized to a server or other devices. Clearing browser site data clears the local preview.

Guest mode is only a navigation convenience, not authentication or authorization. Do not enter real passwords, secrets, personal records, customer data, or confidential information. Local practice scores are not official assessment results.

## Frontend boundaries

- Practical labs are learning briefs only; no target execution, public-target testing, or attack tooling is provided.
- Red Team learning focuses on authorization, tabletop simulation, defensive telemetry, and governance.
- Community and learner workspaces are local previews and do not communicate with other users.
- Local data is not synchronized between browsers or devices.

## Future backend integration

The backend remains in its separate repository and is intentionally disconnected during this phase. The frontend's data access functions are isolated in `src/lib/api.ts`; when server integration is approved later, that adapter can be replaced without redesigning the lesson catalogue and main page components.

Before production use, implement real authentication, server-side authorization, secure sessions, persistent data storage, audit controls, rate limits, monitoring, and end-to-end security testing. Never treat browser storage or guest mode as a security boundary.

## Quality checks

GitHub Actions runs the Next.js production build on frontend branch pushes and pull requests. A successful build verifies compilation and type checks; it does not by itself establish production readiness, security certification, or live service availability.

## Repository scope

This repository contains the EOSP frontend and a bundled static lesson snapshot. The canonical lesson source remains in `Learning-No/CyberSec-Enterprise-Content`. The API remains separate in `Learning-No/CyberSec-Enterprise-Backend`.
