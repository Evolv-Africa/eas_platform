# Evolv Africa

The website for Evolv Africa, formerly LinkedIn Local Nigeria: the community, its summit, its team and its stories.

Live at [eas-platform.vercel.app](https://eas-platform.vercel.app).

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Home page |
| `/about-us` | The story and vision |
| `/team` | How the team works, and who is in it |
| `/events` | The summit: schedule, speakers and registration |
| `/blogs`, `/blogs/:slug` | Blog list and posts |
| `/wrapped` | The year in review, as a full-screen story |
| `/studio` | Sanity Studio, where content is edited |

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, React Router and Motion. Content comes from [Sanity](https://www.sanity.io), and Vercel hosts the site.

## Run it locally

You need Node.js 20.19+ or 22.12+, and [pnpm](https://pnpm.io/installation) 10 or newer.

```bash
git clone https://github.com/Evolv-Africa/eas_platform.git
cd eas_platform
pnpm install
cp .env.example .env
```

Fill in `.env` (see below), then start the site:

```bash
pnpm dev
```

It runs at `http://localhost:5173`.

### Environment variables

| Variable | Value |
| --- | --- |
| `VITE_SANITY_PROJECT_ID` | Sanity project ID. Required. |
| `VITE_SANITY_DATASET` | Dataset name. Required. |
| `VITE_SANITY_API_VERSION` | API version, as a date such as `2025-01-01` |
| `VITE_SANITY_USE_CDN` | `true` for cached reads, `false` for the newest content |
| `VITE_SANITY_API_WRITE_TOKEN` | Leave empty. No page needs it. |

Ask a maintainer for the project ID and dataset. To load content locally, `http://localhost:5173` must also be an allowed CORS origin in the Sanity project.

Never put a secret in a variable that starts with `VITE_`. Vite can include those values in the files every visitor downloads.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the local site |
| `pnpm build` | Checks types and builds into `dist/` |
| `pnpm preview` | Serves the built site |
| `pnpm lint` | Runs ESLint |
| `pnpm lint:fix` | Runs ESLint and fixes what it can |
| `pnpm lint:file-length` | Fails if a TypeScript file is over 300 lines |

## Where things live

```text
src/
  pages/            One folder per page
  components/
    core/           Shared pieces such as buttons, cards and icons
    landing-pages/  Sections, grouped by page
    layouts/        Navbar, footer and page frame
    animations/     Reusable motion effects
  constants/        Fixed content and links
  services/         Sanity client and queries
  studio/           Sanity Studio setup and content types
  router/           Page routes
```

## Change content

- **Blog posts, events, speakers, sponsors and team members:** edit them in Sanity Studio at `/studio`.
- **Wrapped slides:** edit `src/constants/wrapped.ts`.
- **Navigation and volunteer links:** edit `src/constants/header.ts`.
- **Registration link:** change it in both `src/constants/header.ts` and `src/pages/home/Home.tsx`.
- **Icons:** see the [icon guide](src/components/core/icon/README.md).

## Contribute

1. Create a branch from `main`. A hook blocks commits made directly on `main` or `develop`.
2. Commit your change. The same hook lints staged files, checks file lengths and runs the build.
3. Open a pull request into `main`. Vercel adds a preview link to it.

Merging into `main` deploys the site.

Match the letter case of image folders exactly. `src/assets/Images` and `src/assets/images` are the same folder on most Macs but two different ones on Vercel, so a wrong path works locally and fails when deployed.
