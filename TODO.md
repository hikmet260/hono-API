# Hono API Fix TODO

## Approved Plan Steps (1/7)

**Step 1: Create drizzle.config.ts** ✓ [Next]

1. Create `drizzle.config.ts` for `./db.sqlite`.
2. Replace src/db/index.ts with Drizzle `db` export.
3. Fix src/services/user.service.ts with createUser/getUsers.
4. Create src/routes/user.routes.ts (move route code), post/comment.routes.ts.
5. Move server to src/server.ts, update package.json dev script.
6. Minor schema.ts relations.
7. Migrations/test server.

