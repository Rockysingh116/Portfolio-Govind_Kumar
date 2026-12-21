# Govind Kumar — Portfolio

Personal portfolio built with React 19, Vite, Tailwind CSS and Framer Motion,
with a private `/admin` panel backed by Supabase.

## Run it

```bash
npm install
cp .env.example .env   # then fill in your keys
npm run dev
```

The site runs without any keys: it shows the content in
`src/data/portfolio.js`, and the admin panel and contact form stay disabled.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build in `dist/` |
| `npm run lint` | ESLint |
| `npm run migrate` | Replaces **all** Supabase content with `portfolio.js`. Overwrites admin edits. |

## Guides

- [CONTENT_GUIDE.md](CONTENT_GUIDE.md): changing what the site says
- [docs/ADMIN.md](docs/ADMIN.md): admin panel, database and deployment
