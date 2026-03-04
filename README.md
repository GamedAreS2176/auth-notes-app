## JWT-Secured Notes API (TypeScript + Express)

A small REST API where users can sign up, log in, and manage their own notes. All non-auth routes are protected by JWT, and there is a basic admin role with an admin-only endpoint.

### Tech stack

- **Runtime**: Node.js, Express 5
- **Language**: TypeScript
- **Auth**: JSON Web Tokens (JWT)
- **Security**: bcrypt password hashing
- **Storage**: In-memory arrays (no external database; for learning/demo only)

### Features

- **User registration & login**
  - Register with email and password.
  - Passwords are hashed with `bcrypt` before being stored.
  - Login returns a signed JWT containing `userId`, `email`, and `role`.

- **JWT authentication**
  - `Authorization: Bearer <token>` header is required for all non-auth routes.
  - Tokens are signed with `JWT_SECRET` and expire after `TOKEN_EXPIRATION`.
  - Invalid, missing, or expired tokens receive a `401 Unauthorized` response.

- **Per-user notes CRUD**
  - `GET /notes` – lists notes for the logged-in user only.
  - `POST /notes` – creates a note owned by the logged-in user.
  - `PUT /notes/:id` – updates a note only if it belongs to the logged-in user.
  - `DELETE /notes/:id` – deletes a note only if it belongs to the logged-in user.

- **Roles & admin route**
  - Users have a `role` of `"user"` or `"admin"`.
  - An admin user is seeded on startup.
  - `GET /admin/users` – admin-only route that lists all users without password hashes.

### Project structure

- **`src/index.ts`**: App entry point, Express setup, JSON parsing, route mounting, admin seeding.
- **`src/config.ts`**: Loads environment variables and exports `PORT`, `JWT_SECRET`, and `TOKEN_EXPIRATION`.
- **`src/models.ts`**: TypeScript types for `User` and `Note`.
- **`src/dataStore.ts`**: In-memory arrays for `users` and `notes`.
- **`src/utils/validation.ts`**: Basic validation helpers for email, password, and note fields.
- **`src/routes/auth.ts`**: `/auth/register` and `/auth/login` routes.
- **`src/routes/notes.ts`**: Notes CRUD routes (`/notes`, `/notes/:id`).
- **`src/routes/admin.ts`**: Admin-only `/admin/users` route.
- **`src/middleware/auth.ts`**: JWT authentication middleware that attaches the decoded user to `req.user`.
- **`src/middleware/roles.ts`**: Role-based authorization middleware (`requireRole`).

### Getting started

#### Prerequisites

- **Node.js**: v18+ recommended.
- **Package manager**: npm (comes with Node.js).

#### Installation

- **Clone the repository**:
  - `git clone <your-repo-url>`
  - `cd auth-notes-app`
- **Install dependencies**:
  - `npm install`

#### Environment variables

- **Create your `.env` file**:
  - Copy `.env.example` to `.env`.
  - Set the values:
    - **`PORT`**: Port for the HTTP server (defaults to `3030` if unset).
    - **`JWT_SECRET`**: Any random secret string used to sign JWTs.
    - **`TOKEN_EXPIRATION`**: JWT expiration (e.g. `1h`, `15m`).

### Running the app

- **Development mode (TypeScript directly)**:
  - `npm run dev`
  - Starts the server with hot-reload using `tsx` on `src/index.ts`.

- **Production build & run**:
  - `npm run build` – compiles TypeScript to `dist`.
  - `npm start` – runs `node dist/index.js`.

By default, the server listens on `http://localhost:<PORT>` (e.g. `http://localhost:3030`).

### Seeded admin user

- **On startup**, the application seeds a default admin user in memory if it does not already exist:
  - **Email**: `admin@example.com`
  - **Password**: `admin123`
  - **Role**: `admin`

Use this account to obtain an admin JWT and access admin-only routes.

### API overview

#### Auth

- **`POST /auth/register`**
  - **Body**:
    - `email` – string, must contain `@`.
    - `password` – string, must be longer than 10 characters.
  - **Responses**:
    - `201` – user created.
    - `400` – invalid email or password format.
    - `409` – user already exists.

- **`POST /auth/login`**
  - **Body**:
    - `email`
    - `password`
  - **Responses**:
    - `200` – returns a signed JWT token string.
    - `401` – user not found or incorrect password.

#### Notes (JWT required)

All notes routes require `Authorization: Bearer <token>`:

- **`GET /notes`**
  - Returns only notes belonging to the logged-in user.

- **`POST /notes`**
  - **Body**:
    - `title` – non-empty string.
    - `content` – non-empty string.
  - **Responses**:
    - `201` – note created.
    - `400` – missing title or content.

- **`PUT /notes/:id`**
  - **Body**:
    - `title`
    - `content`
  - **Responses**:
    - `200` – note successfully edited.
    - `400` – invalid title/content.
    - `401` – unauthorized (no/invalid token).
    - `403` – note does not belong to the user.
    - `404` – note not found.

- **`DELETE /notes/:id`**
  - **Responses**:
    - `200` – note successfully deleted.
    - `401` – unauthorized.
    - `403` – note does not belong to the user.
    - `404` – note not found.

#### Admin (JWT + admin role required)

- **`GET /admin/users`**
  - Requires:
    - Valid JWT.
    - `role` of `"admin"` in the token payload.
  - Returns a list of users with `passwordHash` removed.
  - Non-admin or unauthenticated requests receive `403 Forbidden` or `401 Unauthorized`.

### Health/check route

- **`GET /check`**
  - Requires a valid JWT (protected by `authMiddleware`).
  - Simple endpoint to confirm that authentication is working.

### Limitations

- **In-memory storage only**:
  - Users and notes are stored in arrays, so all data is lost when the server restarts.
  - This is intentional to keep the project simple and focused on auth concepts.

- **Not production-ready**:
  - No rate limiting, logging, or real database.
  - Intended as a learning project and portfolio piece showing:
    - TypeScript + Express API design.
    - JWT-based authentication middleware.
    - Role-based authorization.
    - Clean separation of routes, middleware, and configuration.

### Possible future improvements

- **Persistence**: Swap the in-memory store for a real database (e.g. PostgreSQL + Prisma).
- **Validation**: Use a schema validation library for request bodies.
- **Testing**: Add automated tests for auth, notes, and admin routes.
- **Observability**: Add logging and better error reporting.

