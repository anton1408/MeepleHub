# @meeplehub/bgg-client

Shared BoardGameGeek (BGG) client package currently consumed by the web application. It exposes a **BGG client abstraction** with two interchangeable implementations behind a single `BggClient` interface:

- **Mock client** (`MockBggClient`) — in-memory, backed by static TypeScript fixtures for local development and tests.
- **Real client** (`BggHttpClient`) — sends HTTP requests to the [BGG XML API2](https://boardgamegeek.com/wiki/page/BGG_XML_API2), parses XML responses, and maps them to MeepleHub domain types.

Call sites depend only on the `BggClient` interface, so the mock and real implementations can be swapped without changing consumers.

> The NestJS API currently has its own local BGG client implementation. This duplication is intentional while the web app migrates its search and game-details requests to the API. Once web no longer imports this package for BGG access, the package can be reviewed for removal.

## Data — BGG ranks dump

An optional local **board game ranks** data dump can be kept here for data exploration or future seeding. The current mock client uses the static fixtures in `src/bgg/mock/data.ts`; it does not load this CSV. The dump is **not committed** to the repository — it is large (~11 MB, ~180k rows) and updated daily — so each developer downloads it locally if needed.

**1. Download the dump.** Grab `boardgames_ranks.csv` from BGG (you must be logged into a BGG account):

<https://boardgamegeek.com/data_dumps/bg_ranks>

**2. Place it here:**

```
packages/bgg-client/data/boardgames_ranks.csv
```

The `data/` directory is kept in the tree via `.gitkeep`, and `*.csv` inside it is gitignored — so the dump will never be accidentally committed.

The CSV columns are:

```
id, name, yearpublished, rank, bayesaverage, average, usersrated, is_expansion,
abstracts_rank, cgs_rank, childrensgames_rank, familygames_rank, partygames_rank,
strategygames_rank, thematic_rank, wargames_rank
```

## Scripts

- `pnpm lint`: Run code style linting.
- `pnpm check-types`: Run TypeScript type checking.

## Structure

- `src/bgg/types.ts`: Domain types and the `BggClient` interface.
- `src/bgg/client.ts`: Real BGG XML API2 client (`BggHttpClient`).
- `src/bgg/mock/`: Mock client (`MockBggClient`) and its fixtures.
- `src/bgg/index.ts` / `src/index.ts`: Package entry points.
- `data/`: Local, gitignored location for the BGG ranks dump (see above).
