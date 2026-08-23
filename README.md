# Quietbench

Free, no-signup developer utilities — JSON formatting, regex testing, cron scheduling, contrast checking, API testing, and .env to YAML conversion, all in one place.

**Live site:** [quietbench.dev](https://quietbench.dev)

## Why

Most bookmarked dev-tool sites get slower and more ad-heavy over time, or start gating basic features behind an account. Quietbench is a small collection of the utilities I reach for most often, built to stay fast, free, and signup-free.

## Tools

- **JSON Formatter** — format, validate, and minify JSON with a collapsible tree view
- **Regex Tester** — live match highlighting with a plain-English breakdown of what your pattern does
- **Cron Builder** — build cron expressions visually and preview the next 5 run times
- **Contrast Checker** — check color pairs against WCAG AA/AAA thresholds with suggested fixes
- **API Tester** — send HTTP requests directly from the browser, with headers, body, and request history
- **.env to YAML** — convert .env files to Docker Compose and Kubernetes YAML (ConfigMaps & Secrets) with automatic secret detection

Everything runs client-side. No accounts, no server-side data storage.

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for build tooling
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React Router](https://reactrouter.com/) for routing
- [Zustand](https://github.com/pmndrs/zustand) for state management
- Deployed on [Cloudflare Pages](https://pages.cloudflare.com/)

## Running locally

**Prerequisites:** Node.js 20+

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Type-check
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

The site deploys to Cloudflare Pages:

```bash
npm run deploy
```

This runs a production build and publishes the `dist/` folder via Wrangler.

## Project structure

```
src/
  components/   # Shared UI components
  lib/          # Utility functions (cron parsing, etc.)
  pages/        # Route-level pages, one per tool + supporting content pages
  store/        # Zustand stores (theme, toasts)
public/         # Static assets, favicons, redirects, headers config
```

## Contributing

Found a bug or an edge case one of the tools gets wrong? Feel free to open an issue or a pull request.

## License

All rights reserved, unless stated otherwise.
