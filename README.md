# Task Manager Backend (implementation cleanup)

Node.js + Express + MongoDB native driver API. This pass repairs the project wiring and gives the core user/task endpoints a consistent baseline. It is not yet a fully production-hardened auth service.

## Run locally

1. Install Node.js and run MongoDB locally, or provide a MongoDB URI.
2. Copy `.env.example` to `.env` and set two different long JWT secrets.
3. From the project root run:
   ```sh
   npm install
   npm start
   ```
4. Server listens on `http://localhost:3000`; `GET /health` checks the HTTP server.

## Routes

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/user/signup` | No | Create account |
| POST | `/user/login` | No | Login; returns access + refresh token |
| GET | `/user/me` | Bearer access token | Current user |
| POST | `/tasks` | Bearer access token | Create task |
| GET | `/tasks` | Bearer access token | List signed-in user's tasks |
| PATCH | `/tasks/:taskId` | Bearer access token | Update task fields |
| DELETE | `/tasks/:taskId` | Bearer access token | Delete task |
| GET | `/health` | No | HTTP health check |

Task statuses: `todo`, `in_progress`, `done`. Task records are scoped to the authenticated user; client-provided user IDs are not used for ownership.

## Example request bodies

Signup:
```json
{"name":"Alex","email":"alex@example.com","password":"at-least-8-chars","age":20}
```
Login:
```json
{"email":"alex@example.com","password":"at-least-8-chars"}
```
Create task:
```json
{"title":"Finish API routes","description":"Implement and test REST endpoints","status":"todo"}
```
Update task:
```json
{"status":"in_progress"}
```

For protected routes send `Authorization: Bearer <accessToken>`.

## Current limitations / next engineering pass

- Refresh tokens are stored hashed but refresh, rotation, and logout/revocation endpoints are not implemented yet.
- Add automated integration tests and a unique index for normalized user email before treating this as complete.
- Add request validation, rate limiting, centralized error handling, pagination, and deployment configuration.
- `GET /health` currently checks the HTTP process only, not MongoDB readiness.
