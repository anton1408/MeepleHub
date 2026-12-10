# Information Architecture

This document describes web routes and product navigation. API routes and their
contracts are documented separately in [`apps/api/README.md`](../../../api/README.md).

## Implemented web routes

```txt
/                 Minimal home page
/game/[id]        Game details by numeric BGG ID
```

The shared header provides game search. Search results currently come through the
web BGG client; the planned migration to the NestJS API is tracked in the
[web roadmap](./roadmap.md).

The API already has `/auth/register`, `/auth/login`, and `/auth/me`, but web pages
for registration and login have not been implemented.

## Planned route map

```txt
# Public
/                     Product home and game discovery
/games                Searchable game catalog
/game/[bggId]         Game details

# Personal
/login                Sign in
/register             Create an account
/dashboard            Activity overview
/collection           Owned games and wishlist
/plays                Play sessions
/plays/[playId]       Play details
/players              Players
/players/[playerId]   Player details
/statistics           Statistics
/settings             Account and app settings
```

## Planned page responsibilities

### Home (`/`)

Introduce MeepleHub and make game search the main public action. Any catalog
sections must be backed by real API data and clearly reflect the available API
behavior.

### Games (`/games`)

Browse and discover games with search, filters, and sorting as the API supports
those operations.

### Game details (`/game/[bggId]`)

Show BGG-sourced details and, when implemented, the current user's collection state,
play history, and actions such as adding the game to a collection or logging a play.

### Dashboard and personal pages

After authentication and collection/play features exist, provide an activity
overview, collection management, play history, player records, and statistics.

## Navigation principles

- Keep public discovery separate from user-specific data.
- Use domain-focused, stable route names; make external identifiers such as `bggId`
  explicit where they are used in a route.
- Add a web route only when its user-facing flow is ready; API authentication does
  not imply that matching web pages already exist.
- Keep the route map aligned with the actual App Router folders.
