# gateway

The only public service. Port **4000**. The admin app talks only to the gateway.

For every `/api/...` request it does two things:
1. **Checks login.** Every request needs `Authorization: Bearer <token>`, except `POST /api/auth/login`. It then passes the admin's id to the service in the `x-admin-id` header. An `x-admin-id` sent by the browser is always removed.
2. **Forwards** the request to the service that owns the path, removing `/api`:

| Public path | Service |
|---|---|
| `/api/auth/...` | auth-service (4001) |
| `/api/products/...` | product-service (4002) |
| `/api/orders/...` | order-service (4003) |

If a service is down, the gateway answers `502` with the service's name. `JWT_SECRET` must match auth-service's.
There's no database, so the layout is just `src/index.ts`, `src/check-login.ts` and `src/routes.ts`.
