
# Tourist — Sri Lanka Travel Website

Custom Sri Lanka itineraries for every budget. Built with **Next.js 15**, **Tailwind CSS**, **Supabase** and deployed on **Vercel**.

## Tech Stack

| Layer      | Choice                  |
| ---------- | ----------------------- |
| Framework  | Next.js 15 (App Router) |
| Styling    | Tailwind CSS            |
| Database   | Supabase Postgres       |
| Auth       | Supabase Auth           |
| Storage    | Supabase Storage        |
| Email      | Resend                  |
| Hosting    | Vercel                  |
| Validation | Zod + React Hook Form   |

## Getting Started

### 1. Clone & install

```bash
git clone <repo-url>
cd tourist
npm install
```

### 2. Configure environment variables


```bash
cp .env.example .env.local
# Fill in your Supabase, Resend and other values
```

### 3. Set up the database

Open your Supabase project → SQL Editor and run:


```
supabase/migrations/0001_initial_schema.sql
```

### 4. Run locally


```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)


## Project Structure

```
app/
  (public)/          # Public-facing pages
    page.tsx           # Home
    destinations/      # Destinations list + detail
    plans/             # Travel plans list + detail
    testimonials/      # Testimonials + feedback form
    plan-my-trip/      # Enquiry form + thank-you
  admin/             # Admin dashboard (login-protected)
    login/
    (dashboard)/
  api/               # Route handlers (enquiry, feedback, upload)
  layout.tsx
components/
  layout/            # Header, Footer
  ui/                # WhatsApp button, cards, buttons, etc.
  admin/             # Admin-specific components
lib/
  supabase/          # client.ts, server.ts, middleware.ts
  validations.ts     # Zod schemas
  utils.ts           # Helper functions
types/               # Shared TypeScript types
supabase/
  migrations/        # SQL migration files
public/
  images/            # Static assets
```

## Deployment

1. Push to GitHub
2. Import the repository into [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy — Vercel handles the rest

## Admin Access

Navigate to `/admin/login` and sign in with the credentials you create in your Supabase Auth dashboard.
