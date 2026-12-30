# AI Builder Academy

AI Builder Academy is a course-learning prototype built with Next.js, TypeScript, PostgreSQL, Drizzle, Better Auth, and OpenAI.

## Prototype scope

- Course 1: Foundations of AI-native development
- Learner dashboard
- Ordered lesson experience
- Authentication routes
- PostgreSQL-backed progress and course schema
- RAG ingestion, retrieval, and tutor boundaries
- OpenAI provider module

## Local setup

1. Copy `.env.example` to `.env.local` and set local values.
2. Start PostgreSQL:

   ```powershell
   docker compose up -d postgres
   ```

3. Install dependencies:

   ```powershell
   npm.cmd install
   ```

4. Start the web app:

   ```powershell
   npm.cmd run dev
   ```

Open `http://localhost:3000`.

## Commands

- `npm.cmd run dev` - development server
- `npm.cmd run build` - production build
- `npm.cmd run lint` - lint
- `npm.cmd run test` - unit tests
- `npm.cmd run db:generate` - generate migrations
- `npm.cmd run db:migrate` - apply migrations
- `npm.cmd run db:seed` - seed Course 1
- `npm.cmd run rag:ingest` - prepare and ingest course chunks
- `npm.cmd run rag:evaluate` - run the evaluation scaffold

## Environment variables

See `.env.example`. Do not commit secret values.

## Architecture notes

The Next.js route handlers are the initial application backend. Domain/course logic is kept in `src/content`, database access in `src/db`, and provider-specific model calls in `src/lib/model-provider.ts`. The tutor currently exposes a typed placeholder route; authentication, database persistence, vector retrieval, and generation need provider credentials and migrations before the complete vertical slice is operational.
