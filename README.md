# EOSP — Frontend

The user interface for the Enterprise Offensive Security Program (EOSP).

## Stack
- Next.js App Router
- React
- TypeScript
- Accessible, responsive dark enterprise UI

## Responsibilities
- Public landing and authentication experiences
- Learner dashboard and curriculum navigation
- Instructor and administrator workspaces
- Progress and portfolio views
- Calls the EOSP backend through a typed, authenticated API client

## Local development
1. Install Node.js LTS.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local` and configure the backend URL.
4. Run `npm run dev`.

## Security
Authentication and authorization must be enforced by the backend. Hiding UI controls is not an authorization boundary. Never place secrets in client-side environment variables. Lab launch remains unavailable until isolated lab infrastructure and server-side authorization are implemented.

## Repository status
Initial repository setup. Features are implemented incrementally and must not be described as production-ready until build, tests, accessibility, and security checks pass.
