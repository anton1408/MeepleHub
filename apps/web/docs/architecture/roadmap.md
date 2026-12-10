# Web Roadmap

This roadmap tracks the web application and its integration with the backend. API setup, endpoint contracts, database work, API tests, and backend plans live in [`apps/api/README.md`](../../../api/README.md).

## Current web foundation

- [x] Next.js App Router application in the pnpm/Turborepo monorepo
- [x] Shared UI kit with Storybook
- [x] Header with game-search autocomplete
- [x] TanStack Query provider and debounced search input
- [x] Game-details route (`/game/[id]`)
- [x] Web-side BGG client integration with mock and real implementations
- [ ] Replace the placeholder home page with a useful landing page

## Next: use the MeepleHub API

- [ ] Create a typed web API client and configure the API base URL
- [ ] Choose direct browser requests with restricted CORS or a Next.js BFF/Route Handler
- [ ] Move search from the direct BGG client to `GET /games/search`
- [ ] Move game details from the direct BGG client to `GET /games/:bggId`
- [ ] Add loading, empty, not-found, and API-error states
- [ ] Remove web's direct BGG dependency after all required flows use the API

## Authentication UI

The API already supports registration, login, JWT bearer authentication, and `GET /auth/me`; see the API README for exact contracts.

- [ ] Decide how the browser session will store/forward the access token
- [ ] Build the login form and connect it to `POST /auth/login`
- [ ] Load the current user from `GET /auth/me`
- [ ] Add logged-in/logged-out navigation and logout behavior
- [ ] Cover form, success, and error states with UI tests

## Personal features

- [ ] Design and implement a user-owned game collection with the API
- [ ] Connect collection views and actions to the API
- [ ] Add plays, players, wishlist, and statistics as their backend contracts become available

## Release readiness

- [ ] Review responsive behavior and accessibility across public and personal flows
- [ ] Keep API and web documentation aligned with implemented behavior
- [ ] Prepare production configuration and deploy web + API + PostgreSQL
- [ ] Add end-to-end smoke checks for the deployed user journey
