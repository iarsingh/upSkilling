# Roadmap

A store platform for Indian D2C brands: a free online store, plus cash-on-delivery, payments and shipping handled for the seller. LadyOra is the first store.

## Architecture

```
 Admin app (Next.js)      Storefront app (Next.js)
            \                    /
             ───►  gateway  ◄───            the only public service
                      │  HTTP + JSON
  ┌──────────┬────────┼───────────┬────────────┬───────────────┬────────────┐
 auth      product   order      payment      shipping      notification   store
 (P1)       (P1)     (P1)        (P3)         (P4)            (P5)        (P7)
  │          │        │           │            │               │            │
 auth_db  product_db order_db  payment_db   shipping_db      (none)     store_db
                              Razorpay      Shiprocket      MSG91 SMS
```

- One Postgres server, one database per service. No service touches another's tables.
- Services talk over plain HTTP. There's no message queue until a feature truly needs one.
- (P1) = the phase in which a service is added.

## Phases

| # | Phase | What the owner gets | Adds | Done when |
|---|---|---|---|---|
| 1 | **Admin dashboard** | Log in; manage products and stock; see and move orders | gateway, auth, product, order, admin app | Owner manages products and moves orders new → delivered |
| 2 | Storefront | Buyers browse, add to cart, place COD orders | storefront app; buyer phone login; order reduces stock | A COD order placed on the store shows up in admin |
| 3 | Payments | Online payment (UPI, cards) | payment-service + Razorpay | A prepaid test order is confirmed automatically |
| 4 | Shipping | Book courier, get AWB, live tracking | shipping-service + Shiprocket | A booked parcel's status updates the order |
| 5 | Messages | Order SMS to buyers | notification-service + MSG91 (DLT registration takes days; start early) | Buyer gets order-confirmed and shipped SMS |
| 6 | **Go live: LadyOra** | Real store on a real domain | One server (Docker Compose), HTTPS, daily backups | **50 real orders delivered** |
| 7 | Many sellers | Other brands get their own store | store-service, seller signup, custom domains, 3% fee billing | 3–5 sellers live |
| 8 | Growth | Fewer returns, better margins | RTO risk checks, COD confirmation, sales reports | RTO rate drops vs. Phase 6 |

Each phase gets its own short plan before building starts.

## Phase 1 status: done

| Part | Port | Status |
|---|---|---|
| gateway | 4000 | done |
| auth-service | 4001 | done |
| product-service | 4002 | done |
| order-service | 4003 | done |
| admin app | 3000 | done |

Next: Phase 2, the storefront.
