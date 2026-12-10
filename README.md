# EOSP — Frontend

The web interface for the **Enterprise Offensive Security Program (EOSP)**, built with Next.js App Router, React and TypeScript.

## Interface

- Public landing page and browser-only learner sign-in / profile creation.
- Responsive workspace with collapsible desktop navigation and mobile navigation.
- Four-domain catalogue with all 16 detailed lessons bundled into the static frontend.
- Structured lesson reader with headings, lists, tables, code examples, objectives, takeaways, and safe activities.
- Browser-local progress, practice knowledge checks, bookmarks, assignments, and learning history.
- Instructor review and content-proposal workflows simulated locally.
- Administrator overview, demo account controls, content review, and audit-event views simulated locally.
- Interactive career, portfolio, resources, community, settings, and controlled-lab workspaces with search, private notes, and review marks.
- Accessible focus states, keyboard navigation, reduced-motion support, route loading feedback, recoverable errors, and a not-found page.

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

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Create a production build with `npm run build` and run it with `npm start`.

## Demo access

The site currently runs as a **standalone browser demo**. It does not call or connect to the EOSP backend.

Use one of these demo identities on the sign-in page (any non-empty password works):

- `admin@eosp.local` — simulated administrator workspace.
- `instructor@eosp.local` — simulated instructor workspace.
- `learner@eosp.local` — simulated learner workspace.

You can also create a local learner profile. Progress, practice scores, bookmarks, assignment examples, review records, and private notes are saved in this browser's local storage. The Settings page can reset local learning data. Clearing browser site data also clears the demo.

These demo roles are not real authentication or authorization. Do not enter passwords you use elsewhere, secrets, personal records, customer data, or confidential information. Local practice scores are not official assessment results.

## Frontend boundaries

- Practical labs are learning briefs only; no target execution, public-target testing, or attack tooling is provided.
- Red Team learning focuses on authorization, tabletop simulation, defensive telemetry, and governance.
- Community and instructor/admin operations are local simulations and do not communicate with other users.
- Local data is not synchronized between browsers or devices.

## Future backend integration

The backend remains in its separate repository and is intentionally disconnected during this phase. The frontend's data access functions are isolated in `src/lib/api.ts`; when server integration is approved later, that adapter can be replaced without redesigning the lesson catalogue and main page components.

Before production use, implement real authentication, server-side authorization, secure sessions, persistent data storage, audit controls, rate limits, monitoring, and end-to-end security testing. Never treat local demo role checks or browser storage as security boundaries.

## Quality checks

GitHub Actions runs the Next.js production build on frontend branch pushes and pull requests. A successful build verifies compilation and type checks; it does not by itself establish production readiness, security certification, or live service availability.

## Repository scope

This repository contains the EOSP frontend and a bundled static lesson snapshot. The canonical lesson source remains in `Learning-No/CyberSec-Enterprise-Content`. The API remains separate in `Learning-No/CyberSec-Enterprise-Backend`.
