# Alumnx Assistant — Step 1

Next.js App Router, TypeScript and Tailwind landing page plus the initial PostgreSQL schema. No chatbot, login, database connection, job search or analytics is implemented yet.

## Local setup

Install Node.js 20.9 or newer. From this directory run `npm install`, then `npm run dev`. Open http://localhost:3000. Run `npm run build` to check a production build.

Copy `.env.example` to `.env.local` when you have credentials. Never commit real keys. The landing page runs without them. The requested Gemini model names are placeholders until you confirm model access. No pricing is configured yet.

## Database

Create a new Neon database. In its SQL Editor, paste and run `schema.sql` once. It creates six tables. This step does not connect the application to the database. Do not run this initial schema against an existing database with matching table names.

## Deploy

Push this folder to a new GitHub repository. Import that repository into Vercel, select Next.js, and deploy. The landing page requires no environment variables. Add server-side secrets in Vercel project settings when later steps use them, and redeploy after changing them. Do not prefix secrets with `NEXT_PUBLIC_`.
