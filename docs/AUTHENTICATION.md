# Standalone demo access

The current frontend does not call an authentication API. Sign-in and registration are local preview flows intended to make the static workspace navigable while the backend remains separate.

## Demo identities

- `admin@eosp.local` opens simulated administrator navigation.
- `instructor@eosp.local` opens simulated instructor navigation.
- `learner@eosp.local` opens the learner workspace.

Any non-empty password is accepted for these demo identities. Do not use a real password. New profiles created through the registration page receive the learner role.

The current demo session is stored in browser local storage so a refresh does not immediately sign the user out. Sign out removes the demo session. Local demo role checks are only for interface preview and are not security controls.

## Local data and limitations

Progress, bookmarks, practice scores, assignments, review records, and account examples are stored in the browser. They are not synchronized to a server or other devices. The Settings page can reset local workspace data.

Do not enter real personal information, secrets, credentials, customer data, or confidential records. A local practice quiz is not an official or secure assessment.

## Future production requirements

Before connecting the separate backend, implement and verify real identity verification, server-side authorization on every protected operation, secure HttpOnly-cookie sessions with CSRF protection, session revocation, account recovery, rate limits, audit controls, HTTPS, and end-to-end tests. Never rely on frontend role checks or local storage to protect resources.
