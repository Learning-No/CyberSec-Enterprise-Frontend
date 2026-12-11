# Open-access preview

The frontend currently opens directly in guest learner mode. No sign-in, registration, remote identity provider, or backend authentication is active.

The legacy `/login` and `/register` routes redirect visitors to the curriculum. The preview identity only allows the learner interface to load; it is not a verified identity and does not grant server permissions.

## Local data and limitations

Progress, bookmarks, practice scores, assignments, review records, and workspace notes are stored in the browser. They are not synchronized to a server or other devices. Clearing browser site data resets the local preview.

Do not enter real personal information, secrets, credentials, customer data, or confidential records. A local practice quiz is not an official or secure assessment.

## Future production requirements

Before connecting the separate backend, implement and verify real identity verification, server-side authorization on every protected operation, secure HttpOnly-cookie sessions with CSRF protection, session revocation, account recovery, rate limits, audit controls, HTTPS, and end-to-end tests. Never rely on frontend role checks or local storage to protect resources.
