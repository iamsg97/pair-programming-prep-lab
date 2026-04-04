# Pair Programming Prep Lab

Pair Programming Prep Lab is now a Turborepo-based Next.js application built for JavaScript and TypeScript interview preparation, especially pair-programming style rounds for product companies.

The app uses:

- Next.js App Router
- TypeScript
- Material UI (MUI)
- TanStack Query
- Next.js API routes
- Turbo with npm workspaces
- Vitest for targeted unit testing

## Monorepo structure

```text
.
├── apps
│   └── web
│       ├── src/app
│       ├── src/components
│       ├── src/features
│       ├── src/lib
│       └── src/types
├── turbo.json
├── tsconfig.base.json
└── package.json
```

## What the web app does

- Loads prep content from a Next.js backend API route at `/api/prep-content`
- Fetches that content on the client through TanStack Query
- Renders a warm, high-signal MUI interface with the earlier visual direction preserved
- Shows skeleton cards during the initial loading phase
- Lazy-loads additional cards as the user scrolls
- Animates card entry smoothly
- Provides a bottom-right scroll toggle that jumps to the bottom and back to the top
- Supports search and filtering by mode, category, and difficulty

## Data flow

1. The typed prep curriculum lives in `apps/web/src/lib/prep-content.ts`.
2. The API route in `apps/web/src/app/api/prep-content/route.ts` exposes that content as JSON.
3. The client fetcher in `apps/web/src/features/prep-lab/prep-lab.api.ts` requests the API.
4. TanStack Query caches and manages the request lifecycle.
5. The prep lab UI renders the results and handles filtering, skeletons, and lazy loading.

## Scripts

Run these from the repository root:

```bash
npm run dev
npm run build
npm run lint
npm run test
npm run typecheck
```

## Local development

Install dependencies:

```bash
npm install
```

Start the monorepo in development mode:

```bash
npm run dev
```

The web app will run from the `web` workspace using Next.js.

## Testing

Vitest is configured in `apps/web/vitest.config.ts`.

The current tests cover the prep-lab filtering and visible-count utilities, giving the repo a real test path that can grow with the application.

## Build notes

- Root scripts are orchestrated through Turbo.
- The `web` app owns build, lint, test, and typecheck tasks.
- The repo uses npm workspaces instead of pnpm so setup stays simple in environments where pnpm is not already installed.

## Future directions

- Add progress tracking and saved study sessions
- Add output-prediction quizzes for event loop practice
- Add executable coding challenges with hidden solutions
- Add resume-aware personalization on top of the curriculum API
