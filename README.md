# BeaMode Learning

24-week study dashboard for **AI/ML**, **EEG/BCI**, and **Electric Circuits** — with daily email reminders via Vercel Cron.

---

## Stack
- **Framework** — Next.js 14
- **Email** — [Resend](https://resend.com) (free, 3k/month)
- **Scheduler** — Vercel Cron Jobs
- **Storage** — localStorage (no database)

---

## Setup

### 1. Install
```bash
npm install
```

### 2. Get a Resend API key
Sign up free at [resend.com](https://resend.com) → API Keys → Create. Starts with `re_`.

### 3. Configure environment
```bash
cp .env.example .env.local
```

Fill in `.env.local`:
```
RESEND_API_KEY=re_xxxx
TO_EMAIL=you@gmail.com
SITE_URL=https://your-app.vercel.app   # update after deploy
START_DATE=2025-01-06                  # the Monday you start (YYYY-MM-DD)
NEXT_PUBLIC_START_DATE=2025-01-06      # same value, used by the UI
CRON_SECRET=any-random-secret-string
```

> `START_DATE` drives everything — the app calculates your current week and phase from it automatically.

### 4. Deploy to Vercel
1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com) 
3. Add all 6 env vars under **Settings → Environment Variables** 
4. Redeploy 

### 5. Update SITE_URL
Copy your live Vercel URL, update `SITE_URL` in env vars, redeploy.

---

## Daily Email

Fires every day at **8:00am UTC** via Vercel Cron. Tells you what to study, which phase you're in, today's resources, and links to your dashboard.

**Change the time** — edit `vercel.json`:
```json
{ "crons": [{ "path": "/api/send-daily-email", "schedule": "0 8 * * *" }] }
```

**Test manually:**
```bash
curl -H "Authorization: Bearer your-cron-secret" https://your-app.vercel.app/api/send-daily-email
```

---

## Local Dev
```bash
npm run dev         # dashboard at http://localhost:3000
```

---

## Customizing
| What | Where |
|---|---|
| Topics & resources | `lib/curriculum.js` |
| Email send time | `vercel.json` → `schedule` |
| Start date | `START_DATE` + `NEXT_PUBLIC_START_DATE` env vars |
