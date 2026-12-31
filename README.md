# AI Builder Academy

AI Builder Academy is a course-learning prototype built with Next.js, TypeScript, PostgreSQL, Drizzle, Better Auth, and OpenAI.

## Prototype scope

- Course 1: Foundations of AI-native development
- Learner dashboard
- Ordered lesson experience
- Email/password sign-up and sign-in
- PostgreSQL schema for future progress and course features
- RAG ingestion and tutor placeholders
- OpenAI provider module

## Local setup

1. Copy `.env.example` to `.env.local`. Set `DATABASE_URL`, `BETTER_AUTH_URL`,
   and a unique `BETTER_AUTH_SECRET` of at least 32 characters. Keep the
   secret private. The example database credentials are for local use only.
2. Start PostgreSQL:

   ```powershell
   docker compose up -d postgres
   ```

3. Install dependencies:

   ```powershell
   npm.cmd install
   ```

4. Apply the migrations to a **new, empty** database with pgvector
   available:

   ```powershell
   npm.cmd run db:migrate
   ```

   The migration enables the `vector` extension; the database role needs
   permission to create it. For an existing database, reconcile its schema
   before applying the initial migration. If you have already applied the
   initial migration, run the same command to apply subsequent migrations.

5. Start the web app:

   ```powershell
   npm.cmd run dev
   ```

Open `http://localhost:3000`.

New users can create an account at `/sign-up`. Registration requires their
name, age, industry, email, and password; their learning reason is optional. The age stored is
the number entered at registration, not a birth date or automatically updated
age. Profile fields are stored in PostgreSQL and are not returned in auth
responses. A production deployment still needs a privacy/retention policy
and account-data deletion process.

## Commands

- `npm.cmd run dev` - development server
- `npm.cmd run build` - production build
- `npm.cmd run lint` - lint
- `npm.cmd run test` - unit tests
- `npm.cmd run db:generate` - generate migrations
- `npm.cmd run db:migrate` - apply migrations
- `npm.cmd run db:seed` - seed placeholder (does not write data)
- `npm.cmd run rag:ingest` - embedding placeholder (does not store chunks)
- `npm.cmd run rag:evaluate` - run the evaluation scaffold

## Environment variables

See `.env.example`. Do not commit secret values.

## Architecture notes

The Next.js route handlers are the initial application backend. Domain/course logic is kept in `src/content`, database access in `src/db`, and provider-specific model calls in `src/lib/model-provider.ts`. Registration and sign-in use Better Auth and PostgreSQL. The dashboard and lessons are still public placeholders: route protection, progress persistence, tutor retrieval, and generation are not implemented. Do not deploy the application for real users until those features and the necessary privacy and security controls are in place.
