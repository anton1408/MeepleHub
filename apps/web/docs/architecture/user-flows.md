# User Flows

This document describes the current web journey and planned product journeys. API
endpoint contracts are maintained in [`apps/api/README.md`](../../../api/README.md).

## Current web journey

The web app currently has a minimal home page, a game search autocomplete in the
header, and a game-details page. Search and details still use the web's BGG client
directly; migrating them to the NestJS API is the next integration step.

```txt
Home
-> Search in header
-> Select BGG search result
-> Game details
```

## Authentication API flow

The API supports registration, login, and retrieval of the current user. There is
not yet a web registration/login interface or persistent browser session.

```txt
POST /auth/register
-> POST /auth/login
-> receive access token
-> GET /auth/me with Bearer token
```

The registration endpoint does not automatically log the user in. See the API
README for request/response examples and error statuses.

## Planned personal collection flow

```txt
Log in
-> Search for a game
-> Open game details
-> Add game to personal collection
-> Set collection status and personal details
```

The collection model and API endpoints are not implemented yet.

## Planned play logging flow

```txt
Collection or game details
-> Start a new play record
-> Choose participants
-> Enter date, duration, and results
-> Save play
-> View updated game/player statistics
```

## Planned BGG collection import

```txt
Connect or identify BGG account
-> Request collection data from BGG
-> Preview imported games
-> Resolve duplicates/editions
-> Confirm import into MeepleHub collection
```

Import and account synchronization are future work. The source-of-truth and
conflict-resolution rules must be decided before implementation.
