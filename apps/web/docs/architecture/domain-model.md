# Domain Model

This document distinguishes the data models currently persisted by the API from
product concepts that are still planned. The Prisma schema and its migrations are
the source of truth for the implemented database model; see [`apps/api/README.md`](../../../api/README.md).

## Implemented database models

### Game

Represents a board game record cached by MeepleHub. BGG is currently the source for
game metadata.

Persisted fields in `apps/api/prisma/schema.prisma`:

- `id` — MeepleHub's internal primary key.
- `bggId` — unique numeric BoardGameGeek identifier.
- `name`, `description`, `yearPublished`, `image`, `thumbnail`.
- `minPlayers`, `maxPlayers`, `playingTime`, `averageRating`.
- `bggSyncedAt` — when BGG data was last synchronized.
- `createdAt`, `updatedAt`.

`Game` is not currently related to a user or a collection item. `GET /games/:id`
uses the numeric BGG ID in the URL, not the internal `Game.id`.

### User

Represents a MeepleHub account.

Persisted fields:

- `id` — internal primary key.
- `email` — unique, normalized to lowercase during registration/login.
- `name` and optional `bggUsername`.
- `passwordHash` — Argon2 hash; never returned by the API.
- `emailVerifiedAt` — nullable timestamp reserved for future email verification.
- `createdAt`, `updatedAt`.

Registration, login, JWT authentication, and the protected current-user endpoint
are implemented. The user is not yet related to games, plays, or collections.

## Planned product concepts

The following concepts are product planning ideas, not current Prisma models. Their
fields and relationships may change when the collection and play-tracking features
are designed.

### CollectionItem

Represents one user's relationship to a game, such as owned, wishlist, or previously
played. It will need to reference both `User` and `Game`; a uniqueness rule should
prevent duplicate entries for the same user and game unless the domain model later
distinguishes game editions as separate records.

Potential fields to evaluate include status, personal rating, play count, notes, and
the BGG edition/version selected by the user.

### Play and participants

A future play-session model may record when a game was played, its duration, notes,
and the participating players and their results. These entities are not implemented.

### Statistics

Statistics should be derived from collection items, plays, and participants where
possible, rather than stored as duplicated values without a clear consistency rule.
