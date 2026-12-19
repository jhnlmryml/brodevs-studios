
# BRODEVS STUDIOS

## Work playlist setup

Set `YOUTUBE_API_KEY` and `YOUTUBE_PLAYLIST_ID` in `.env.local`. The key must have YouTube Data API v3 enabled. The Work section loads the playlist through the server API, caches each page for 15 minutes, and loads more videos as the list is scrolled. Keep the API key server-side; do not prefix it with `NEXT_PUBLIC_`.

## Contact email setup

Copy `.env.example` to `.env.local` and set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_FORM_SECRET`. The Gmail account needs 2-Step Verification and a 16-character [App Password](https://support.google.com/mail/answer/185833). Set `CONTACT_TO_EMAIL` if inquiries should go to a different inbox; otherwise they go to `GMAIL_USER`.

The contact route uses Gmail SMTP over TLS on port 465 by default. `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` are available for local SMTP testing. Never prefix server credentials with `NEXT_PUBLIC_` or commit `.env.local`.

The form validates on the server, uses a signed time-based token and honeypot, and limits submissions per IP in each running server instance. For a deployment with multiple instances, put a shared rate limiter at the edge or replace the in-memory store with a shared backend.
