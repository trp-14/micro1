# Arus

A marketing website for Arus, a fictional company that helps Indonesian businesses pay overseas suppliers. This is a solo portfolio project, not a real payment service.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npx playwright install chromium firefox webkit
npm run dev
```

Open http://localhost:3000. It redirects to `/en`. The Indonesian site is at `/id`.

No settings are needed for development. Before publishing, set `NEXT_PUBLIC_SITE_URL` to the site's public address, then build. Search engines and shared links use it. To set it on your computer, copy `.env.example` to `.env.local`.

## Commands

| Command             | What it does                                               |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Starts the development server                              |
| `npm run build`     | Builds the site for production                             |
| `npm run start`     | Serves the production build                                |
| `npm run lint`      | Checks code with ESLint and formatting with Prettier       |
| `npm run format`    | Fixes formatting                                           |
| `npm run typecheck` | Checks types                                               |
| `npm run test`      | Runs unit tests                                            |
| `npm run test:e2e`  | Runs browser tests on the production build, so build first |

The browser tests run in Chromium, Firefox and WebKit, the engine of Safari. To use only one, add `-- --project=chromium --no-deps`.

GitHub runs every check on each pull request and each push to `main`. The steps are in `.github/workflows/ci.yml`. When browser tests fail, their report is attached to the run.

## Folders

- `src/app/[lang]/`: pages, grouped by language
- `src/content/`: the text of each page, in every language
- `src/i18n/`: published languages
- `tests/e2e/`: browser tests
