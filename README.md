# Educase — School Management API

REST API built with **Node.js**, **Express**, and **MySQL** to register schools and list them sorted by distance from a user-provided location (Haversine distance in kilometers).

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- MySQL 5.7+ or 8.x

## Quick start

### 1. Database

Create the database and table:

```bash
mysql -u root -p < sql/schema.sql
```

### 2. Environment

Copy the example env file and edit values for your MySQL instance:

```bash
cp .env.example .env
```


| Variable      | Description                                                        |
| ------------- | ------------------------------------------------------------------ |
| `PORT`        | HTTP port (default `3000`)                                         |
| `DB_HOST`     | MySQL host                                                         |
| `DB_USER`     | MySQL user                                                         |
| `DB_PASSWORD` | MySQL password                                                     |
| `DB_NAME`     | Database name (`school_management` if you used `schema.sql` as-is) |


### 3. Install and run

```bash
npm install
npm start
```

Development with auto-restart on file changes:

```bash
npm run dev
```

Health check: `GET http://localhost:3000/health` → `{ "ok": true }`

### Add school

- **Method / path:** `POST /addSchool`
- **Body (JSON):** `name`, `address`, `latitude`, `longitude`
- **Validation:** Non-empty `name` / `address`; `latitude` ∈ [-90, 90]; `longitude` ∈ [-180, 180]
- **Success:** `201` — `{ "message": "School created", "school": { ... } }`
- **Validation error:** `400` — `{ "error": "Validation failed", "details": [...] }`

### List schools by proximity

- **Method / path:** `GET /listSchools`
- **Query:** `latitude`, `longitude` (same valid ranges as above)
- **Success:** `200` — `{ "count": n, "schools": [ { ..., "distance_km": number }, ... ] }`  
Schools are ordered nearest first. `distance_km` uses Earth radius 6371 km.

## Project layout

```
src/
  server.js              # Entry: loads env, starts HTTP server
  app.js                 # Express app, middleware, routes
  db.js                  # MySQL connection pool
  routes/schools.js      # Route definitions
  controllers/schoolController.js
  validators/schoolValidators.js
  middleware/error.js
sql/
  schema.sql
postman/
  School-Management-API.postman_collection.json
```

## Postman

1. In Postman: **Import** → select `postman/School-Management-API.postman_collection.json`.
2. Set collection or environment variable `**baseUrl`** to your server (e.g. `http://localhost:3000`).
3. Run **Add School**, then **List Schools** with query `latitude` / `longitude`.

