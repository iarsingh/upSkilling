# auth-service

Admin accounts and login for the admin app. Port **4001**, database `auth_db`.

| Method | Path | What it does |
|---|---|---|
| POST | `/auth/login` | `{ email, password }` → `{ token, admin }`. The token is valid for 7 days. |
| GET | `/auth/me` | The logged-in admin. Needs the `x-admin-id` header, which the gateway sets after checking the token. |

Setup: copy `.env.example` to `.env`, fill it in, then `npm run db:setup`. The seed creates the admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
