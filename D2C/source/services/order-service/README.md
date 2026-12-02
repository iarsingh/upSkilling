# order-service

Orders and their status. Port **4003**, database `order_db`.
Item names and prices are copied into each order, so editing a product never changes old orders. Money is in whole paise.

Status flow: `NEW → PACKED → SHIPPED → DELIVERED`. An order can be `CANCELLED` while it is NEW or PACKED.

| Method | Path | What it does |
|---|---|---|
| GET | `/orders?status=` | All orders with items, newest first. Optional status filter. |
| GET | `/orders/summary` | `{ ordersToday, revenueTodayPaise, ordersToPack }`. "Today" is Indian time; revenue leaves out cancelled orders. |
| GET | `/orders/:id` | One order with items, plus `nextStatuses`: the statuses it can move to now. |
| PATCH | `/orders/:id/status` | `{ status }` moves the order on. Gives 409 if the move isn't allowed, or if someone else changed the order at the same moment. |

Orders come from the seed for now (15 samples over the last 6 days). The storefront will create real ones in Phase 2.
Setup: copy `.env.example` to `.env`, then `npm run db:setup`.
