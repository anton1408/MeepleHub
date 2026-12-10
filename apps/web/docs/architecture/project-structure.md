# Project Structure

> Snapshot of the **actual** repository layout (kept in sync with the tree on disk).
> This is the source of truth for the file/folder structure — hand this to any tool or
> agent that needs an accurate map of the monorepo.
>
> Backend setup, API contracts, Prisma instructions, and API test behavior are maintained in [`apps/api/README.md`](../../../api/README.md).

## Stack

- **Monorepo:** pnpm workspaces + Turborepo (`turbo.json`, `pnpm-workspace.yaml` with a version `catalog`).
- **Web:** Next.js (App Router), React 19, Tailwind CSS v4, TanStack Query (client-side data).
- **UI kit:** React + Tailwind + Shadcn UI (as a scaffolding source only — see conventions).
- **API:** `@meeplehub/api` — NestJS 12 backend (Express, native ESM, Vitest + Supertest).
- **BGG clients:** the web app currently consumes `@meeplehub/bgg-client` server-side; the API has a temporary local copy in `apps/api/src/bgg/` until web migrates to the API.
- **Storybook:** component workshop for the UI kit (Storybook 10, `@storybook/react-vite`, Tailwind v4, light/dark themes).
- **i18n:** shared locale package with `en` and `uk` resources (not yet wired into the web UI).
- **Tooling:** ESLint (flat config), Prettier, Husky (pre-commit: `check-types` + `format:check`), Vitest.

## Workspace layout

```
MeepleHub/
├── apps/
│   ├── web/                                # @meeplehub/web — Next.js App Router
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── game/
│   │   │   │   │   └── [id]/                # dynamic route — game details by BGG ID (RSC)
│   │   │   │   │       ├── page.tsx         # server component, currently fetches via shared/api/bgg
│   │   │   │   │       ├── loading.tsx
│   │   │   │   │       └── not-found.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── providers.tsx            # TanStack Query provider (client component)
│   │   │   │   └── globals.css
│   │   │   ├── features/                    # FSD layer
│   │   │   │   └── game-search/
│   │   │   │       ├── api/
│   │   │   │       │   └── searchGames.ts   # server action → bgg.search
│   │   │   │       ├── ui/
│   │   │   │       │   └── GameSearch.tsx   # autocomplete + useQuery
│   │   │   │       └── index.ts
│   │   │   ├── shared/                      # FSD layer
│   │   │   │   ├── api/
│   │   │   │   │   └── bgg.ts               # server-only; mock/real BGG client switch
│   │   │   │   ├── lib/
│   │   │   │   │   └── useDebouncedValue.ts
│   │   │   │   └── ui/
│   │   │   │       └── Logo/
│   │   │   │           ├── Logo.tsx
│   │   │   │           └── index.ts
│   │   │   ├── styles/
│   │   │   │   └── theme.css                # app-level theme (moved here from ui-kit)
│   │   │   └── widgets/                     # FSD layer
│   │   │       └── header/
│   │   │           ├── index.ts
│   │   │           └── ui/
│   │   │               └── Header.tsx
│   │   │   # NOTE: entities/ and middleware.ts are planned (FSD) but NOT created yet
│   │   │
│   │   ├── docs/
│   │   │   └── architecture/
│   │   │       ├── vision.md
│   │   │       ├── domain-model.md
│   │   │       ├── information-architecture.md
│   │   │       ├── user-flows.md
│   │   │       ├── roadmap.md
│   │   │       ├── bgg-integration.md        # BGG client, mock/real switch, token security
│   │   │       └── project-structure.md     # this file
│   │   │
│   │   ├── .env.example                     # web-side BGG_USE_MOCK/BGG_API_TOKEN; .env.local is git-ignored
│   │   ├── next.config.ts
│   │   ├── next-env.d.ts
│   │   ├── postcss.config.mjs
│   │   ├── eslint.config.js
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── api/                                # @meeplehub/api — NestJS backend (port 8080)
│   │   ├── src/
│   │   │   ├── main.ts                      # bootstrap — listens on PORT (default 8080)
│   │   │   ├── app.module.ts                # root module
│   │   │   ├── auth/                         # registration, login, JWT strategy, protected profile
│   │   │   ├── bgg/                          # typed BGG client and mock implementation
│   │   │   ├── games/                        # games API and PostgreSQL cache
│   │   │   └── prisma/                       # Prisma service and module
│   │   ├── test/
│   │   │   ├── auth.e2e-spec.ts              # auth route tests (Supertest)
│   │   │   └── games.e2e-spec.ts             # games route tests (Supertest)
│   │   ├── .env.example                     # PORT, DATABASE_URL, JWT_SECRET, BGG settings
│   │   ├── eslint.config.mjs                # shared base + type-aware no-floating-promises
│   │   ├── nest-cli.json
│   │   ├── tsconfig.json                    # extends typescript-config/nestjs.json
│   │   ├── tsconfig.build.json              # build: src only, specs excluded
│   │   ├── turbo.json                       # build outputs (dist/**) + PORT passthrough for dev
│   │   ├── vitest.config.ts
│   │   ├── vitest.config.e2e.ts
│   │   ├── README.md
│   │   └── package.json
│   │
│   ├── mobile/                             # placeholder (.gitkeep) — React Native, future
│   └── storybook/                          # @meeplehub/storybook — Storybook for the UI kit
│       ├── .storybook/
│       │   ├── main.ts                      # stories glob + addons + react-vite framework
│       │   ├── preview.ts                   # light/dark theme switcher (addon-themes)
│       │   └── preview.css                  # ui-kit styles + palette + @source over stories
│       ├── src/
│       │   └── UiButton.stories.tsx         # stories live here (separate from ui-kit)
│       ├── vite.config.ts                   # react() + @tailwindcss/vite
│       ├── vite-env.d.ts
│       ├── eslint.config.mjs
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   ├── ui-kit/                             # @meeplehub/ui-kit — shared UI library
│   │   ├── src/
│   │   │   ├── ui/                          # one folder per component, `Ui`-prefixed
│   │   │   │   ├── UiButton/                # ⭐ reference component (see conventions)
│   │   │   │   │   ├── UiButton.tsx
│   │   │   │   │   ├── UiButton.style.ts    # styles via `cva` (→ Tailwind Variants later)
│   │   │   │   │   ├── UiButton.test.tsx    # the ONLY component with tests (demo)
│   │   │   │   │   └── index.ts
│   │   │   │   ├── UiCard/
│   │   │   │       ├── UiCard.tsx
│   │   │   │       ├── UiCard.style.ts
│   │   │   │       └── index.ts
│   │   │   │   ├── UiInput/                 # input primitive
│   │   │   │   └── UiAutocomplete/          # search autocomplete primitive
│   │   │   ├── icons/
│   │   │   │   └── index.ts
│   │   │   ├── style/
│   │   │   │   ├── index.css
│   │   │   │   └── theme.css
│   │   │   ├── temp/                        # staging area for Shadcn CLI output + shared helpers
│   │   │   │   └── utils.ts                 # `cn()` helper (clsx + tailwind-merge)
│   │   │   ├── feature/                     # placeholder (.gitkeep)
│   │   │   └── index.ts                     # public entry point (re-exports)
│   │   │
│   │   ├── components.json                  # Shadcn UI config (CLI outputs into src/temp)
│   │   ├── vitest.config.ts
│   │   ├── vitest.setup.ts
│   │   ├── eslint.config.mjs
│   │   ├── tsconfig.json
│   │   ├── README.md
│   │   └── package.json
│   │
│   ├── i18n/                               # @meeplehub/i18n — shared localization
│   │   ├── src/
│   │   │   ├── locales/
│   │   │   │   ├── en/common.json
│   │   │   │   └── uk/common.json
│   │   │   ├── i18n.ts
│   │   │   ├── locales.ts
│   │   │   ├── resources.ts
│   │   │   └── index.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── bgg-client/                          # @meeplehub/bgg-client — BGG client (mock + real)
│   │   ├── src/
│   │   │   ├── bgg/
│   │   │   │   ├── client.ts                # BggHttpClient — real XML API2 (fast-xml-parser)
│   │   │   │   ├── types.ts                 # BggClient, BggSearchResult, BggGame
│   │   │   │   ├── index.ts                 # subpath entry (@meeplehub/bgg-client/bgg) — re-exports
│   │   │   │   └── mock/
│   │   │   │       ├── client.ts            # MockBggClient
│   │   │   │       └── data.ts              # MOCK_GAMES fixtures
│   │   │   └── index.ts                     # package entry (@meeplehub/bgg-client)
│   │   ├── data/                            # .gitkeep — reserved (future CSV source)
│   │   ├── .gitignore
│   │   ├── eslint.config.mjs
│   │   ├── tsconfig.json
│   │   ├── README.md
│   │   └── package.json
│   ├── eslint-config/                     # base.js · next.js · react-internal.js
│   └── typescript-config/                 # base.json · nextjs.json · nestjs.json · react-library.json
│
├── .husky/
│   └── pre-commit                          # check-types + format:check
│
├── package.json                            # @meeplehub/monorepo (root)
├── pnpm-workspace.yaml                     # workspaces + version catalog
├── turbo.json
├── prettier.config.js
├── .prettierignore
├── .gitignore
└── README.md
```

## Conventions

### UI-kit component workflow

`UiButton` is the **reference implementation** — the template every future component
should follow. It is intentionally the only fully built-out example for now; other
components are added the same way, one at a time, as they are needed.

Components are **customized, not vendored as-is**. The flow is:

1. **Scaffold** with the Shadcn CLI — output lands in `src/temp/` (the staging area):
   ```sh
   pnpm dlx shadcn@latest add [component-name] --cwd packages/ui-kit
   ```
2. **Manually move & refactor** the component out of `src/temp/` into `src/ui/`, adapting
   it to the project's own convention (this manual step is where customization happens —
   the raw Shadcn output is never used directly). Each component becomes a `Ui`-prefixed
   folder:
   ```
   src/ui/UiButton/
   ├── UiButton.tsx        # markup + logic
   ├── UiButton.style.ts   # styles extracted into a `cva` / style object
   └── index.ts            # local re-export
   ```
3. **Re-export** from `src/index.ts` so consumers can import it.

Notes:

- **Styling:** currently `cva` (class-variance-authority); migration to Tailwind Variants planned.
- **Tests:** demonstrated on `UiButton` only — other components are added without tests for now; tests come later once the library matures.
- `src/temp/` also holds shared helpers that haven't been given a permanent home yet (e.g. `cn`).

### Package naming

- Root: `@meeplehub/monorepo`; web app: `@meeplehub/web`.
- Shared packages use the `@meeplehub/*` scope: `@meeplehub/ui-kit`, `@meeplehub/i18n`.

### Web app (FSD)

The web app follows Feature-Sliced Design. The `app`, `features` (`game-search`), `shared`
(`api`, `lib`, `ui`) and `widgets` (`header`) layers exist today. `entities/` and
`middleware.ts` are planned and will be added as the product grows.

## Placeholders (exist as `.gitkeep`, not yet implemented)

- `apps/mobile/` — React Native (future)
- `packages/bgg-client/data/` — reserved for a CSV data source (future)
- `packages/ui-kit/src/feature/` — reserved
