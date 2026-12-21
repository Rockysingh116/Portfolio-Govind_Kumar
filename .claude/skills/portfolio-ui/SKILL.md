---
name: portfolio-ui
description: Build or restyle the public pages of this portfolio (React 19, Vite, Tailwind 3, Framer Motion) - add or reorder a section, change a component, colors, theme, dark mode, navigation, command palette, animation, or bundle size. Use for any visual or component work under src/components, src/App.jsx or src/index.css.
---

# Portfolio UI

## Visual style

Warm and colorful: off-white paper, ink text, hairline borders, and **four tones**: `tone-indigo` (also the default), `tone-coral`, `tone-teal`, `tone-amber`. A tone class re-points `--accent` for everything inside it, so keep using `var(--accent)` and add a tone to the section or card. For lists use `toneAt(i)` from `src/lib/tones.js`. `--vivid-*` colors are for decorative shapes only; they are too light for text. No gradients or glow. Headings use Bricolage Grotesque, body text Instrument Sans, both self-hosted via `@fontsource-variable`.

**Alignment rule:** nav, sections and footer all use `.wrap`. Headings and content start at its left edge. Never center a narrower block (`mx-auto max-w-4xl`) inside it; limit text with `max-w-[65ch]` instead.

Colors come from CSS variables that switch with the theme, so most elements need no `dark:` variant:

| Use | Write |
| --- | --- |
| Text | `text-[var(--text)]`, `text-[var(--text-muted)]` |
| Accent | `text-[var(--accent)]`, `bg-[var(--accent)]`, `bg-[var(--accent-soft)]` |
| Borders | `border-[var(--border)]` |
| Section | `section` (vertical spacing) plus `surface`, or `surface-tint` with a tone |
| Text on a solid accent | `text-[var(--on-accent)]`, never `text-white` (the dark accent is pale) |
| Translucent bars | `glass`; `bg-[var(--bg)]/85` generates no CSS in Tailwind 3 |
| Components | `card`, `chip`, `btn-primary`, `btn-secondary` |

Avoid raw palette classes (`bg-white`, `text-gray-500`, `text-indigo-600`): they break in one theme. Status colors are the exception and need a `dark:` pair, as in `tagStyles` in `Experience.jsx`. A new variable must be defined under both `:root` and `.dark`.

The button classes set color and shape but no padding, so add it (`px-4 py-2`).

## Reuse first

- `SectionHeading`: every section title; takes `subtitle`.
- `BrandLogo` (company, by `domain`); `resolveTech` for technology logos
- `Carousel`, `ProjectModal`, `ArticleCover`
- `useToast()` from `Toast.jsx`: `toast.success(...)`, `toast.error(...)`
- `motion/Reveal`, `motion/RevealGroup` + `RevealItem` for scroll reveals

`Constellation`, `CursorGlow`, `Magnetic` and `ScrollBackground` in `motion/` are currently unused leftovers from an earlier design.

## Add a section

`Certifications.jsx` is the smallest complete example. The pattern:

```jsx
import { things as staticThings } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

const Things = () => {
  const { data: things } = useContent("things", staticThings);
  if (!things?.length) return null;

  return (
    <section id="things" className="section surface">
      <div className="wrap">
        <SectionHeading subtitle="...">Things</SectionHeading>
        {/* ... */}
      </div>
    </section>
  );
};

export default Things;
```

Pass the static array as the initial value; it's what renders before Supabase responds. For one-off settings use `const { data: site } = useSiteContent()` and `site.key ?? staticKey`. A new Supabase-backed type also needs the `portfolio-schema` skill.

Then in `src/App.jsx`:

1. Add a `lazy(() => import(...))` line. Only `Hero` is imported eagerly.
2. Add it to the array inside `<main>`; array order is page order.
3. Keep `surface` / `surface-tint` alternating with its neighbours.
4. If it belongs in the nav, add it to `navLinks` and `SECTION_ICONS`. The `id` must match the section's `id`; it drives scrolling, active highlighting and the command palette. The desktop bar already holds eight links and appears at `xl`, so check 1280px.

## Animation

- Animate only `opacity` and transforms. Blur was removed because it caused jank.
- House easing is `[0.22, 1, 0.36, 1]`, at roughly 0.5-0.6s.
- Reduced motion is handled by `MotionConfig` in `App.jsx` and a media query in `index.css`. JS timers (`TypingText`, `Carousel`) must check it themselves.
- Reveals play once (`viewport={{ once: true }}`).
- Hover lift: `card lift`. It uses the CSS `translate` property because Framer Motion owns `transform`.
- Logo: `LogoMark.jsx` (site, loading screen) and `public/Logo.svg` (favicon) hold the same paths; change both, and regenerate `public/og-image.png`.
- `FloatingShapes` is for the hero only; `SectionHeading` animates its own words, so pass it a plain string.
- Shared variants go in `motion/variants.js`, not in component files, to keep Fast Refresh working.

## Conventions

- Plain JavaScript, no TypeScript. Relative imports include the extension (`./Logo.jsx`).
- Lucide icons are imported by name. An icon named by a string in the data needs an entry in that component's map.
- External links: `target="_blank" rel="noopener noreferrer"`. Icon-only buttons: `aria-label`. Images below the fold: `loading="lazy"`.
- `/admin` is a separate lazy chunk. Don't import from `src/admin/` in public components.
- Env vars reach the browser only with a `VITE_` prefix, and then they are public. The contact form reads `VITE_WEB3FORMS_KEY`.

## Check

Run `npm run lint` and `npm run build`; there is no test suite. Neither catches visual problems, so for visible changes look at the page (`npm run dev`) in light and dark, at mobile and desktop widths. If you can't view it, say so.
