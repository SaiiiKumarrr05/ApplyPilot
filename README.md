# ApplyPilot ✈️

> Your personal internship & job application command center.

ApplyPilot is a full-stack web app that helps you organize and track every job/internship application in one place — with a visual Kanban board, a centralized profile, and a Chrome extension (coming soon) that autofills application forms so you never retype your details again.

---

## Features

- **Kanban Board** — drag applications through stages (Applied → Interview → Offer → Rejected) at a glance
- **Dashboard Overview** — stats and a summary of your pipeline
- **Profile Manager** — store your name, email, phone, LinkedIn, GitHub, and more in one place
- **Auth** — secure sign up / log in powered by Supabase Auth
- **Chrome Extension** *(coming soon)* — reads your profile and autofills internship application forms across the web

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI + `shadcn/ui` patterns |
| Backend / DB | [Supabase](https://supabase.com) (Postgres + Auth) |
| Icons | Lucide React |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A free [Supabase](https://supabase.com) account

### 1. Clone & install

```bash
git clone https://github.com/SaiiiKumarrr05/ApplyPilot.git
cd ApplyPilot
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. In the Supabase dashboard, go to **SQL Editor → New query**
3. Paste the contents of `supabase-schema.sql` and click **Run**
4. Go to **Settings → API** and copy your **Project URL** and **anon/public key**

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Enable Email auth

In Supabase → **Authentication → Providers**, make sure **Email** is enabled.  
For local development, you can disable "Confirm email" under **Auth Settings → Email** to skip email verification.

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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
│   │   ├── page.tsx              # Overview / stats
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
│   └── utils.ts                  # cn() utility
├── types/index.ts                # Shared TypeScript types
├── middleware.ts                  # Route auth protection
├── supabase-schema.sql           # Database schema (run in Supabase)
└── .env.local.example            # Environment variable template
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## Roadmap

- [x] Auth (sign up / log in)
- [x] Dashboard with stats
- [x] Kanban board for application tracking
- [x] Profile manager
- [ ] Chrome extension — autofill application forms
- [ ] Resume / document storage
- [ ] Email reminders and follow-up nudges
- [ ] Analytics & insights on your job search

---

## Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to open an issue or submit a pull request.

---

## License

This project is open source. See [LICENSE](LICENSE) for details.
