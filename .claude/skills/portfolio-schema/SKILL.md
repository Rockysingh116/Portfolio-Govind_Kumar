---
name: portfolio-schema
description: Change the structure of this portfolio's content or its admin panel - add, rename or remove a field, add a new content type or admin section, or edit the Supabase schema, RLS policies, mappers, admin forms, or the ai-assist edge function. Also use for admin save errors, permission denied errors, and fields that save but come back empty.
---

# Portfolio schema and admin

One field passes through several files, and most omissions fail without an error:

```
supabase/schema.sql  ⇄  src/lib/mappers.js  ⇄  src/admin/schema.js   (admin form)
  snake_case columns      row ⇄ app shape   →  src/components/*.jsx  (public site)
                                            ⇄  src/data/portfolio.js (fallback + migrate)
```

Components, admin forms and `portfolio.js` use camelCase app shapes. Only `mappers.js` and SQL know the column names.

## Add a field to an existing type

1. **`supabase/schema.sql`**: add the column to the `create table`, and also write `alter table public.<table> add column if not exists ...`. The existing database needs the `alter`, because `create table if not exists` skips tables that already exist.
2. **`src/lib/mappers.js`**: add it to **both** `xFromRow` and `xToRow`. Missing in `toRow`: edits are silently dropped. Missing in `fromRow`: the form reopens empty, and the next save overwrites the stored value.
3. **`src/admin/schema.js`**: add the field definition. `name` is the app-shape key, not the column.
4. **`src/data/portfolio.js`**: add it to static entries where it applies.
5. **The component**: render it conditionally, since existing rows won't have it.

Follow the neighbouring mapper lines for defaults: lists `?? []` going in and `|| []` coming out, booleans `!!`, optional text `|| undefined`.

**The SQL must run before the code deploys.** Once `toRow` sends a column the database lacks, every admin save for that type fails. You can't run it yourself: give the user the `alter` statement for the Supabase SQL Editor and say it comes first.

### Admin field types

`text`, `textarea`, `url`, `image`, `list` (array of strings), `boolean`, `select` (needs `options`). The header comment also lists `number` and `color`, but `ItemForm.jsx` has no case for them, so they render as plain text inputs that return strings. Add a case there before using one.

AI buttons: `ai: "text"` plus a `context` phrase for prose; `ai: "suggest"` plus `aiSource: "<field name>"` for tag lists.

## Add a new content type

Do everything above, plus:

- **`supabase/schema.sql`**: the table needs `id`, `sort_order`, `created_at` and `updated_at` (the queries order by them). Add its name to **both** `foreach ... array[...]` loops: one creates the trigger, the other the grants and RLS policies. Leaving it out of the second leaves RLS off and access undefined.
- **`supabase/fix-grants.sql`**: add it to the array.
- **`src/lib/mappers.js`**: `xFromRow`, `xToRow`, and an entry in `TABLES`.
- **`src/lib/content.js`**: an entry in `STATIC_FALLBACK`.
- **`src/admin/schema.js`**: an entry in `SECTIONS`; the CRUD screens are generated from it.
- **`src/admin/Dashboard.jsx`**: import the section's icon and add it to `ICONS`. A missing one crashes the dashboard.
- **`scripts/migrate.mjs`**: the mapper import, the destructured export, and a `seedTable` call.
- **The public section**: see the `portfolio-ui` skill.
- **`docs/ADMIN.md`**: the section list and table count.

For the user's existing database, hand over standalone SQL covering the new table, trigger, grants, RLS and policies.

Use `src/lib/mappers.js` `TABLES` keys consistently: the same key is used by `getContent`, `useContent`, `SECTIONS` and `STATIC_FALLBACK`.

## One-off settings

Single values (not lists) belong in the `site_content` JSON blob and need no SQL. `getSiteContent` merges only top-level keys, so a stored `personal` replaces the static `personal` whole. A new `personal.foo` is therefore `undefined` on the live site until it's saved in `/admin`; give it a default where it's read. Add an input in `SiteInfo.jsx` if it should be editable without Raw JSON.

## Security rules

- Every table: RLS on, public `select`, writes for `authenticated` only. Any logged-in user can write, so public sign-ups must stay disabled in Supabase.
- Because reads are public, nothing private goes in these tables. A `draft` flag only changes the UI; the row is still readable.
- `SUPABASE_SERVICE_ROLE_KEY` bypasses RLS and is for `migrate.mjs` only. Never give it a `VITE_` prefix (Vite would ship it to the browser), import it under `src/`, or print `.env`.
- Guard direct `supabase` use with `isSupabaseConfigured`; the client is `null` when env vars are missing.

## AI assistant

`supabase/functions/ai-assist/index.ts` is a Deno function that proxies to Google Gemini. A new action needs three changes: the allow-list and `buildPrompt` in the function, and `ACTIONS` in `src/admin/AIAssist.jsx`. Keep the `getUser()` check, which stops strangers from spending the API quota.

It doesn't deploy with the site; the user runs `supabase functions deploy ai-assist`. ESLint and the Vite build don't check it.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| `permission denied for table` | Missing grants: run `supabase/fix-grants.sql` |
| "Could not find the '...' column" on save | The `alter table` hasn't been run |
| Save succeeds, value gone on reopen | Missing from `toRow` or `fromRow` |
| Public site shows old static content | Fetch failed or table empty; in dev, look for `[content] ... fell back to static` in the console |

## Check

Run `npm run lint` and `npm run build`. Neither exercises Supabase, so say plainly that saving through `/admin` is untested unless the user confirms it. Don't test by writing to the live database or running `npm run migrate`, which wipes and reseeds it.
