# ApplyPilot — Setup Guide

## Prerequisites
- Node.js 18+
- A Supabase account (free at supabase.com)

---

## Step 1 — Install dependencies

```bash
npm install
```

---

## Step 2 — Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New project
2. Give it a name (e.g. `applypilot`) and set a strong password
3. Wait for it to provision (~1 min)

---

## Step 3 — Set up the database

1. In your Supabase dashboard, go to **SQL Editor** → **New query**
2. Paste the entire contents of `supabase-schema.sql`
3. Click **Run**

---

## Step 4 — Get your keys

1. Go to **Settings** → **API** in your Supabase project
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public** key → `sb_publishable_MMzHDJuI1t2TOg140uZCzQ_aBse4oZI`

---

## Step 5 — Create your .env.local file

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and paste your keys:

```env
NEXT_PUBLIC_SUPABASE_URL= sb_publishable_MMzHDJuI1t2TOg140uZCzQ_aBse4oZI
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

---

## Step 6 — Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Step 7 — Enable Email auth in Supabase

1. Go to **Authentication** → **Providers**
2. Make sure **Email** is enabled
3. For local dev, disable "Confirm email" under **Auth Settings** → **Email** (optional, easier to test)

---

## Project Structure

```
applypilot/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx        # Login page
│   │   └── signup/page.tsx       # Signup page
│   ├── dashboard/
│   │   ├── layout.tsx            # Dashboard layout (auth guard)
│   │   ├── page.tsx              # Overview/stats page
│   │   ├── board/page.tsx        # Kanban board
│   │   └── profile/page.tsx      # Profile form
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── ui/                       # Reusable UI components
│   └── sidebar.tsx               # Dashboard sidebar
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client
│   │   └── server.ts             # Server Supabase client
│   └── utils.ts                  # cn() helper
├── types/index.ts                # TypeScript types
├── middleware.ts                  # Auth middleware
├── supabase-schema.sql           # Run this in Supabase SQL editor
└── .env.local.example            # Copy to .env.local and fill in keys
```

---

## What's next (Step 2 — Chrome Extension)

The Chrome extension folder will be added in the next step. It will:
- Read your profile from localStorage (synced from the app)
- Detect form fields on internship sites
- Autofill name, email, phone, LinkedIn, GitHub etc.
