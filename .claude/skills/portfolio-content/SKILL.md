---
name: portfolio-content
description: Add, edit or remove what this portfolio site says - projects, experience, articles, testimonials, certifications, education, skills, stats, bio, contact details, tech logos, images, or the resume PDF. Also use when a content edit "doesn't show up" on the site, or before running npm run migrate.
---

# Portfolio content

## Decide where the edit belongs

Content lives in two places:

- **Supabase**, edited at `/admin`. This is what visitors see when it is configured and has rows.
- **`src/data/portfolio.js`**, the first-render value and the fallback when Supabase is unconfigured, errors, or returns nothing.

So editing `portfolio.js` alone usually does **not** change the live site for Supabase-backed content; it flashes briefly, then the database value replaces it. `CONTENT_GUIDE.md` predates Supabase and doesn't mention this.

| Content | Source visitors see | How to change it |
| --- | --- | --- |
| projects, experience, articles, testimonials, certifications, education | Supabase table | `/admin`; mirror in `portfolio.js` to keep the fallback current |
| `personal`, `about`, `stats` in Hero / About / Contact; `languages` | Supabase `site_content` row | `/admin` → Site info (Raw JSON for stats, languages, bio lists) |
| `personal` in the nav, footer, command palette, `Logo`, GitHub section | `portfolio.js` | Edit the file and deploy |
| `skillCategories`, `repoDescriptions` | `portfolio.js` | Edit the file and deploy |
| Page title, meta tags, JSON-LD | `index.html` | Edit the file and deploy |

`personal` is read from both places. Changing an email, social link or resume URL needs **both** edits, or the nav and hero will disagree.

You can't log in to `/admin` for the user. Make the file edit, then tell them exactly which admin fields to change.

## Don't use migrate to publish an edit

`npm run migrate` deletes every row in the six content tables, re-inserts them from `portfolio.js`, and overwrites `site_content`. Anything changed only in `/admin` is lost. It uses the service-role key against the live database.

Run it only when the user explicitly asks, after telling them this and suggesting an export from the Supabase Table Editor. `npm run migrate -- --append` keeps existing rows but duplicates entries already there, and still overwrites `site_content`.

## Writing entries

Copy the shape of a neighbouring entry in `portfolio.js`; templates are in `CONTENT_GUIDE.md`. Things the shape doesn't tell you:

- **Never invent facts.** This is a real person's portfolio: no made-up metrics, employers, dates, credentials or testimonial quotes. Ask for missing details.
- **Order is display order.** Experience goes newest first.
- **Projects**: `category` is `"Work"` or `"Personal"`. A technology becomes a filter chip once two or more projects use the exact same string, so match existing spelling (`"Node.js"`, not `"NodeJS"`).
- **Experience**: `tag` is `"Engineering"`, `"Data"` or `"People"`. Anything else is styled as Engineering.
- **Articles**: a card is clickable only with `draft: false` **and** a `link`.
- **Testimonials** named "Add a name" are filtered out; the section shows once one has a real name.
- **`domain`** (`"company.com"`, no protocol) loads a logo from logo.dev; without it, initials are shown.
- **`icon`** strings must exist in the consuming component's map: `iconMap` in `About.jsx`, `catIcon` in `Skills.jsx`. For a new icon, import it from `lucide-react` and add it to the map.

## Images

- Hero portrait: `personal.photo` (`public/profile.jpg`). `about.image` is no longer displayed.
- Remote URL, or a file in `public/` referenced as `"/name.webp"`.
- Bundled: add a `.webp` to `src/assets/`, export it from `src/assets/index.jsx`, use `image.Name`. It must sit directly in `src/assets/` for migrate to upload it.

## Tech logos

Add the SVG (simpleicons.org) to `src/assets/logos/`, then import and register it in `src/data/techStack.js` with its brand color. Set `dark: true` for near-black logos so they stay visible in dark mode. `resolveTech` falls back to substring matching in registry order, so check that a new name doesn't resolve to a shorter existing one.

## Replacing the resume

Simplest: overwrite `public/GOVIND_KUMAR.pdf`, keeping the name. Nothing else changes.

If the filename or format changes, update all of these:

1. `personal.resumeUrl` in `src/data/portfolio.js`
2. Every hardcoded `download="..."` / `link.download`: find them with `grep -rn "GOVIND_KUMAR" src`
3. The `hint: "PDF"` on the resume command in `src/App.jsx`, if the format changed
4. **Resume URL** in `/admin` → Site info, which overrides the file for Hero and About

A missed URL fails quietly: `vercel.json` rewrites unknown paths to `index.html`, so the visitor downloads HTML named as a PDF. `.docx` files are gitignored and won't deploy.

## Check

Run `npm run lint` and `npm run build`. Then tell the user which changes ship with a deploy and which they still need to make in `/admin`.
