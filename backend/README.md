# Todo API

Express API for the React todo app, backed by PostgreSQL.

## Configure PostgreSQL

1. Create a PostgreSQL database named `mini_project` (for example, in pgAdmin's Query Tool while connected to the default `postgres` database):

	```sql
	CREATE DATABASE mini_project;
	```

2. Set `PGPASSWORD` in `backend/.env` to the password for the PostgreSQL user in `PGUSER`. The other connection values are already listed there.
3. Start the API. On startup it runs `database/schema.sql` to create the `todos` table and its index if they do not exist.

## Start

From this folder, run `npm install` once and then `npm run dev`. The API listens on `http://localhost:5000`. Check `http://localhost:5000/api/health`; a working database returns `{ "status": "ok", "database": "connected" }`.

The old workspace-level `local-data/todos.json` file is no longer used by the API; its records are not automatically imported into PostgreSQL.

## Endpoints

- `GET /api/health` — API health check
- `GET /api/todos` — list todos
- `POST /api/todos` — create a todo with `{ "text": "..." }`
- `PATCH /api/todos/:id` — update completion with `{ "completed": true }`
- `DELETE /api/todos/:id` — delete one todo
- `DELETE /api/todos/completed` — delete completed todos