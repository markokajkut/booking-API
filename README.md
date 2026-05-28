# Booking API

REST API for managing company resource bookings — vehicles, parking spots, meeting rooms, and office equipment.

Users can browse available resources, submit booking requests, and manage their own reservations. Administrators can approve or reject bookings, manage resources, and define company holidays.

## Tech stack

- **Runtime:** Node.js 22, TypeScript
- **Framework:** Express 5
- **Database:** PostgreSQL 16, TypeORM
- **Validation:** Zod
- **Auth:** JWT (HTTP-only cookies)
- **Docs:** Swagger UI (OpenAPI 3)

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [pnpm](https://pnpm.io/) 10+
- [Docker](https://www.docker.com/) (optional, for containerized setup)

## Getting started

### 1. Clone and install

```bash
git clone <repository-url>
cd booking-API
pnpm install
```

### 2. Environment variables

Copy the example env file and adjust values if needed:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port (host-mapped when using Docker) | `5444` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `postgres` |
| `DB_NAME` | Database name | `booking_api` |
| `PORT` | API server port | `3005` |
| `JWT_SECRET` | Secret for signing JWTs | — |
| `ACCESS_TOKEN_EXPIRES_IN_MINUTES` | Access token TTL | `30` |
| `REFRESH_TOKEN_EXPIRES_IN_MINUTES` | Refresh token TTL | `60` |

### 3. Start the database

**Option A — Docker (recommended)**

```bash
docker compose up db -d
```

Postgres will be available at `localhost:5444` (or whatever `DB_PORT` is set to in `.env`).

**Option B — Local PostgreSQL**

Create a database matching `DB_NAME` and update `DB_HOST` / `DB_PORT` in `.env`.

### 4. Seed the database (optional)

Populates the database with sample data: 1 admin user, 10 vehicles, 10 parking spots, 10 meeting rooms, and 10 equipment items. Safe to run multiple times — existing records are skipped.

```bash
pnpm run seed
```

**Default admin credentials** (matches Swagger examples):

| Field | Value |
|---|---|
| Email | `jane@example.com` |
| Password | `secret123` |

### 5. Run the API

**Development** (hot reload):

```bash
pnpm run dev
```

**Production build:**

```bash
pnpm run build
pnpm run prod
```

The API will be available at `http://localhost:3005` (or your configured `PORT`).

### 6. API documentation

Interactive Swagger UI:

```
http://localhost:3005/docs
```

OpenAPI JSON spec:

```
http://localhost:3005/docs.json
```

## Docker (full stack)

Run both the database and the API in containers:

```bash
docker compose up --build
```

The app container connects to Postgres over the internal Docker network (`DB_HOST=db`, `DB_PORT=5432`). Your host `.env` values for `DB_HOST` and `DB_PORT` apply only to local development and the seed script — they are not passed into the app container.

After the stack is up, seed from your host machine:

```bash
pnpm run seed
```

## Scripts

| Command | Description |
|---|---|
| `pnpm run dev` | Start dev server with hot reload |
| `pnpm run start` | Start without watch |
| `pnpm run build` | Compile TypeScript to `dist/` |
| `pnpm run prod` | Run compiled production build |
| `pnpm run typecheck` | Type-check without emitting |
| `pnpm run seed` | Seed database with sample data |
| `pnpm run migration:run` | Apply pending migrations |
| `pnpm run migration:revert` | Revert last migration |
| `pnpm run migration:generate -- <Name>` | Generate migration from entity diff |

## Database migrations

In **development**, TypeORM `synchronize` keeps the schema in sync automatically.

In **production** (`NODE_ENV=production`), synchronize is disabled. Apply migrations before starting the app:

```bash
pnpm run migration:generate -- InitialSchema   # after entity changes
pnpm run migration:run                          # apply migrations
```

## Authentication

Protected endpoints require a valid JWT. Tokens are issued at login/register and stored in HTTP-only cookies (`access_token`, `refresh_token`). When the access token expires, the refresh token is used automatically to reissue both.

Use `GET /auth/me` to retrieve the current user's profile.

## Booking rules

- Start time must be before end time
- Bookings cannot be created in the past
- Weekends and company holidays are blocked by default
- Working hours are enforced by default (08:00–17:00)
- Resources can opt in to `allowWeekends` or `allowOutsideWorkingHours`
- Overlapping active (PENDING / CONFIRMED) bookings on the same resource are rejected

Pending bookings older than 48 hours are automatically rejected (hourly job). Expired bookings are marked every 15 minutes.

## Project structure

```
src/
├── auth/           # Auth routes and schemas
├── booking/        # Booking routes and schemas
├── config/         # DataSource and env config
├── controllers/    # Route handlers
├── docs/           # Swagger / OpenAPI spec
├── entities/       # TypeORM entities
├── jobs/           # Background cron jobs
├── middlewares/    # Auth, validation
├── migrations/     # Database migrations
├── scripts/        # Seed and migration CLI scripts
└── utils/          # Shared utilities
```
