# Rules for AI coding agents

These rules apply to every AI agent working in this repository (Claude Code, Codex, Cursor, Copilot, and others).
The owner reads and maintains this code. Write code that a developer with basic TypeScript knowledge can follow without help.

## 1. Keep it simple

- Build only what was asked. No extra features, options, or "nice to have" logic.
- Write the simplest code that works. Prefer plain functions and plain objects.
- Do not add caching, retries, queues, feature flags, or config switches unless the task asks for them.
- Do not create an abstraction (helper, base class, generic, factory) until the same code appears three times.
- Do not handle edge cases nobody mentioned. Handle the ones that would lose data or money, and say which ones you handled.
- If a simpler approach exists than the one requested, say so before writing code.

## 2. Make it readable

- Use clear, full names: `orderTotal`, not `ot`; `findProductById`, not `fpb`.
- One file does one job. Keep files short (aim for under 200 lines).
- Keep functions short and flat. Use early returns instead of deep nesting.
- No clever one-liners, chained ternaries, or heavy generics. Two clear lines beat one clever line.
- Comments explain *why*, not *what*. Skip comments that repeat the code.
- Every new file starts with a one-line comment saying what it is for.
- Error messages say what went wrong in plain words, e.g. "Product not found", "Price must be more than 0".

## 3. Microservice rules

- Each service owns its own database. Never read or write another service's tables.
- Services talk to each other over HTTP with JSON. Only the gateway is public.
- A service does not import code from another service's folder.
- Every service has the same layout (see below). Copy an existing service when creating a new one.
- Ask the owner before adding a new service, database, or message queue.

### Service layout

```
services/<name>-service/
  src/
    index.ts        starts the server
    routes.ts       URL → handler mapping
    handlers/       one file per resource (products.ts, orders.ts)
    db.ts           database client
  prisma/schema.prisma
  .env.example
  package.json
```

## 4. Conventions

- Language: TypeScript everywhere. Stack: Node.js, Express, Prisma, PostgreSQL, Next.js.
- Money is stored as whole paise (integers): ₹499.50 is `49950`. Never use floats for money.
- Validate request bodies at the start of each handler with `zod`. Trust nothing from the client.
- Secrets live in `.env` files, which are never committed. Every setting goes in `.env.example` with a short comment.
- Dates are stored in UTC and shown in Indian time (`en-IN`).
- Do not add a new npm package if a few lines of plain code would do. Ask before adding any large dependency.

## 5. How to work

- For anything bigger than a small fix, write a short plan and get approval before coding.
- Change only what the task needs. Do not reformat or "clean up" unrelated code.
- After a change, run the service and check that it works. Say exactly what you tested.
- Keep `README.md` accurate: how to run, what each service does.
- Commit in small steps, with messages that say what changed and why.
