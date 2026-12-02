# D2C SaaS

An online store platform for Indian D2C brands, built as small microservices. LadyOra is the first store.
See [docs/ROADMAP.md](docs/ROADMAP.md) for the plan and [AGENTS.md](AGENTS.md) for the coding rules (for people and AI agents).

## What's here (Phase 1: admin dashboard)

```
apps/admin  (Next.js, :3000)  ──►  gateway (:4000)  ──►  auth-service    (:4001)  auth_db
                                   checks login       ├─►  product-service (:4002)  product_db
                                                      └─►  order-service   (:4003)  order_db
```

| Part | What it does |
|---|---|
| [apps/admin](apps/admin) | The admin dashboard: login, today's numbers, products, orders. |
| [services/gateway](services/gateway) | The only public service. Checks the login token, forwards `/api/...` to the right service. |
| [services/auth-service](services/auth-service) | Admin accounts and login. |
| [services/product-service](services/product-service) | Products, variants, price and stock. |
| [services/order-service](services/order-service) | Orders and their status (new → packed → shipped → delivered). |

Each service has its own Postgres database and README.

## Run it locally

You need Node.js 24 and Docker.

```bash
npm install
npm run db:up        # start Postgres (creates auth_db, product_db, order_db)
```

Create each `.env` from its `.env.example`:
- `services/auth-service/.env`: set `JWT_SECRET` (a long random string) and the owner's `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- `services/gateway/.env`: set the **same** `JWT_SECRET`.
- `services/product-service/.env`, `services/order-service/.env` and `apps/admin/.env`: the defaults work as-is.

```bash
npm run db:setup     # create the tables and add sample data (owner account, 6 products, 15 orders)
npm run dev          # start everything
```

Open http://localhost:3000 and log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `services/auth-service/.env`.

## Changing a database table

Edit the service's `prisma/schema.prisma`, then from that service's folder run:

```bash
npm run db:migrate
```
