# Frontend authentication

The sign-in and registration pages call the EOSP API:

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

The API returns a short-lived bearer token and a public user profile. The frontend keeps the token in React memory only; it does not write the token to local storage or session storage. This means a full browser refresh clears the in-memory session and the learner must sign in again.

## Configuration

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_BASE_URL` to the API base URL.

## Security notes

- Public registration creates learner accounts only.
- Role and account status must always be enforced by the backend.
- The current in-memory token approach is a development foundation, not a complete production session design.
- Before production, implement a secure HttpOnly cookie session with CSRF protection, session revocation, and appropriate HTTPS and origin settings.
