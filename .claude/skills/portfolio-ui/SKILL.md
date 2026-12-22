---
name: portfolio-ui
description: Build or restyle the public pages of this portfolio (React 19, Vite, Tailwind 3, Framer Motion) - add or reorder a section, change a component, colors, theme, dark mode, navigation, command palette, animation, or bundle size. Use for any visual or component work under src/components, src/App.jsx or src/index.css.
---

# Portfolio UI

## Visual style

Noir, modeled on a reference the owner chose (ranitbhowmick.com): near-black page with film grain, very heavy headings (`font-black tracking-tight`), light body text (`font-light` from 16px up, normal below), small tracked labels (`.label`) and **one hot accent** (`--accent`, vermilion). Dark is the default; light is on the toggle. Take the style from the reference, never its text or images. The owner rejected pastel, multi-color, illustrated and plain white editorial versions. One typeface, Montserrat, self-hosted via `@fontsource-variable`; `font-mono` only for dates and `CodeTexture`.

Every section uses `Section` (label, title, optional intro). `band` gives it the raised background; alternate it with its neighbours. Lists use `Entry` rows; `--ghost` is for oversized decorative words only.

**Alignment rule:** nav, sections and footer all use `.wrap`. Headings and content start at its left edge. Never center a narrower block (`mx-auto max-w-4xl`) inside it; limit text with `max-w-[65ch]` instead.

Colors come from CSS variables that switch with the theme, so most elements need no `dark:` variant:

| Use | Write |
| --- | --- |
| Text | `text-[var(--text)]`, `text-[var(--text-muted)]` |
| Accent | `text-[var(--accent)]`, `bg-[var(--accent)]`, `bg-[var(--accent-soft)]` |
| Borders | `border-[var(--border)]` |
| Section | the `Section` component |
| Text on a solid accent | `text-[var(--on-accent)]`, never `text-white` (the dark accent is pale) |
| Translucent bars | `glass`; `bg-[var(--bg)]/85` generates no CSS in Tailwind 3 |
| Components | `link`, `btn-primary`, `btn-secondary`; `card` and `chip` are mainly for the admin and the command palette |

Avoid raw palette classes (`bg-white`, `text-gray-500`, `text-indigo-600`): they break in one theme. Status colors are the exception and need a `dark:` pair. A new variable must be defined under both `:root` and `.dark`.

The button classes set color and shape but no padding, so add it (`px-4 py-2`).

## Reuse first

- `Section` (`id`, `label`, `title`, `intro`, `band`) and `Entry` (`meta`, `title`, `subtitle`, `body`; children make it expandable)
- `ProjectCard`: screenshot with the title over it; without a real screenshot it shows `CodeTexture`, made of the project's own tech words
- `BrandLogo` (company, by `domain`)
- `realImage(url)` from `src/lib/display.js`: returns null for empty and Unsplash stock images.
- `Carousel` (testimonials), `ProjectModal`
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
    <Section id="things" label="Things" title="What I made." band>
      <ul>
        {things.map((t) => (
          <Entry key={t.id || t.title} title={t.title} body={t.description} />
        ))}
      </ul>
    </Section>
  );
};

export default Things;
```

Pass the static array as the initial value; it's what renders before Supabase responds. For one-off settings use `const { data: site } = useSiteContent()` and `site.key ?? staticKey`. A new Supabase-backed type also needs the `portfolio-schema` skill.

Then in `src/App.jsx`:

1. Add a `lazy(() => import(...))` line. Only `Hero` is imported eagerly.
2. Add it to the array inside `<main>`; array order is page order.
3. If it belongs in the nav, add it to `navLinks` and `SECTION_ICONS`. The `id` must match the section's `id`; it drives scrolling, active highlighting and the command palette. The desktop bar appears at `lg` and holds six links, so mark extra ones `menuOnly` and check 1024px.

## Animation

- Animate only `opacity` and transforms. Blur was removed because it caused jank.
- House easing is `[0.22, 1, 0.36, 1]`, at roughly 0.5-0.6s.
- Reduced motion is handled by `MotionConfig` in `App.jsx` and a media query in `index.css`. JS timers (`Carousel`) must check it themselves.
- Reveals play once (`viewport={{ once: true }}`).
- Hero: the name is large plain type between faint word rows. The owner disliked it boxed on a colored plate over moving words. Signature motion: the word rows drift (CSS, stopped for reduced motion), screenshots emerge from their text layer, and `Preloader` plays once per session. Everything else is a single fade-up.
- Favicon `public/Logo.svg` is a vector "G"; the site itself uses the text wordmark in `Logo.jsx`.
- The theme is stored under `theme-choice`, read in both `index.html` and `useTheme.js`.
- Shared variants go in `motion/variants.js`, not in component files, to keep Fast Refresh working.

## Conventions

- Plain JavaScript, no TypeScript. Relative imports include the extension (`./Logo.jsx`).
- Lucide icons are imported by name. An icon named by a string in the data needs an entry in that component's map.
- External links: `target="_blank" rel="noopener noreferrer"`. Icon-only buttons: `aria-label`. Images below the fold: `loading="lazy"`.
- `/admin` is a separate lazy chunk. Don't import from `src/admin/` in public components.
- Env vars reach the browser only with a `VITE_` prefix, and then they are public. The contact form reads `VITE_WEB3FORMS_KEY`.

## Check

Run `npm run lint` and `npm run build`; there is no test suite. Neither catches visual problems, so for visible changes look at the page (`npm run dev`) in light and dark, at mobile and desktop widths. If you can't view it, say so.
