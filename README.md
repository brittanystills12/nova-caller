# TasteBuds API

This project exposes a fully local, file-backed REST API for the TasteBuds social dining experience. It pairs with the provided front-end to power group-based restaurant rankings and AI-assisted recommendations.

## Getting started

```bash
npm start
```

The API will boot on [http://localhost:3000](http://localhost:3000). During startup a `src/data/storage.json` file is created (or updated) with the current dataset so that the service can preserve any new users, groups, restaurants, or rankings that are created.

### Available routes

All endpoints return JSON. Body payloads should use the `application/json` content type.

#### Health
- `GET /health` — simple status probe used by deployment pipelines or uptime checks.

#### Users `/api/users`
- `GET /api/users` — list every user profile with their preferences and follow graph.
- `GET /api/users/:id` — fetch a specific user.
- `POST /api/users` — create a new user (requires `name`, `username`, and `email`).
- `PATCH /api/users/:id` — update profile details and preferences.
- `POST /api/users/:id/follow` — follow another user (`{ "targetUserId": "..." }`).
- `DELETE /api/users/:id/follow/:targetUserId` — remove a follow relationship.

#### Restaurants `/api/restaurants`
- `GET /api/restaurants` — browse the catalog, optionally filtering by `city`, `country`, `cuisine`, `priceTier`, or a text `search` query.
- `GET /api/restaurants/:id` — fetch a restaurant with live aggregate rating stats and the latest group rankings.
- `POST /api/restaurants` — add a new restaurant to the catalog.

#### Groups `/api/groups`
- `GET /api/groups` — retrieve groups along with membership and top restaurant summaries.
- `GET /api/groups/:id` — detailed view containing members, leaderboard data, and AI-powered recommendations.
- `POST /api/groups` — create a new dining group (requires `name`, `city`, `country`, and `creatorId`).
- `POST /api/groups/:id/members` — add a member to a group (`{ "userId": "..." }`).
- `DELETE /api/groups/:id/members/:userId` — remove a member from the group.
- `GET /api/groups/:id/leaderboard` — ranked breakdown of restaurants by the group’s combined scores.
- `POST /api/groups/:id/rankings` — submit a restaurant ranking for the group (needs scores for cuisine, price, and location).
- `DELETE /api/groups/:id/rankings/:rankingId` — remove an existing ranking.
- `GET /api/groups/:id/recommendations` — AI-style recommendation set including a “new experience”, “staple”, “trusted pick”, and backup options calculated from the group’s activity and personal preferences.

### Recommendation engine

The recommendation endpoint relies on a rules-based heuristic that mirrors the product requirements:
- **New experience** surfaces a restaurant in the group’s city that no member has ranked yet but matches their collective cuisine and price affinities.
- **Staple** highlights a consistently high-scoring choice reviewed by most members.
- **Trusted pick** champions a restaurant loved by a subset of diners with high predicted affinity for everyone else.
- **Backup options** provide additional high-scoring choices if the group wants alternatives.

These suggestions are derived from each member’s saved cuisines, price preferences, location, and the group’s historical rankings.

## Development notes

- The server uses only the built-in Node.js `crypto.randomUUID` utility for identifiers to keep dependencies minimal.
- Cross-origin requests are supported through a lightweight middleware defined in `src/middleware/cors.js`.
- All persistent state lives in `src/data/storage.json`; delete this file to reset the API to its seed dataset found in `src/data/seed-data.js`.
