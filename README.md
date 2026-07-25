# 👑 The 48 Laws of Power — Daily Trainer

A standalone app for embedding Robert Greene's *48 Laws of Power* deep into
memory and instinct through **daily repetition and real-world practice** —
not just reading them once.

It's a self-contained React + Vite app with no backend; all progress is stored
locally in your browser.

## How it trains you

- **☀️ Today** — one law per day, rotating through all 48 (then it cycles
  again). Each law comes with its essence, the key move, and the *reversal*
  (when the law backfires). A daily **real-world mission** asks you to apply
  the law in your actual day, and an **evening reflection** prompt captures
  where you saw it in action.
- **🗡️ Drill** — practice sessions of day-to-day scenarios (negotiations,
  meetings, family, group chats). Pick the power move, get an explanation.
  Answers feed a **Leitner-box spaced-repetition** system (1 / 2 / 4 / 7 / 14 /
  30-day intervals) so each law resurfaces right before you'd forget it.
- **📜 Library** — all 48 laws with mastery bars and a detail view for each.
- **📓 Journal** — your saved reflections, tagged by law and date.
- **📈 Progress** — streak, XP, accuracy, and a memory-ladder view of how many
  laws sit in each repetition box.

## Run it locally

```bash
cd 48-laws-of-power
npm install
npm run dev
```

Then open the printed URL (defaults to http://localhost:5180).

## Build for hosting

```bash
npm run build     # outputs a static site to dist/
npm run preview   # preview the production build
```

`dist/` is a plain static site — drop it on any host (Vercel, Netlify, GitHub
Pages, S3).

## Deploy to Vercel

This folder is Vercel-ready (see `vercel.json`). Because it lives inside a
larger repo, point Vercel at this subfolder:

1. Go to **vercel.com → Add New → Project** and import the
   `Ammarne90/tfg-command-center` repo.
2. Set **Root Directory** to `48-laws-of-power`.
3. Framework preset **Vite** is auto-detected (build `npm run build`, output
   `dist`). Click **Deploy**.

Every push to the branch redeploys automatically.

## Install on your phone (PWA)

It's an installable Progressive Web App — it runs full-screen like a native
app and works offline once opened.

- **iPhone (Safari):** open the deployed URL → Share → **Add to Home Screen**.
- **Android (Chrome):** open the URL → menu → **Install app** / **Add to Home
  Screen**.

A crown icon lands on your home screen; launching it opens the trainer
full-screen with no browser chrome.

## Cloud sync & login (Supabase)

The app works fully offline with local storage. Add a Supabase project and it
gains **real accounts + automatic cross-device sync** — no server to run, it all
happens from the browser. Sync activates only when the two env vars are set; with
them absent the app stays local-only (that's how the standalone Claude page runs).

**One-time setup:**

1. **Create a project** at [supabase.com](https://supabase.com) (free tier is fine).
2. **Create the table:** open the project's **SQL Editor**, paste the contents of
   [`supabase-setup.sql`](./supabase-setup.sql), and **Run**.
3. **Get your keys:** Project Settings → API → copy the **Project URL** and the
   **anon public** key.
4. **Set env vars** — locally copy `.env.example` to `.env` and fill them in; in
   **Vercel**, add the same two under Settings → Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. **Auth settings (Supabase → Authentication):**
   - For instant email+password signup, turn **off** "Confirm email" (or leave it
     on and confirm via the email link).
   - Set **Site URL** to your deployed Vercel domain so magic links redirect back.
6. Redeploy. A **Sync** button appears in the header — sign in once per device and
   your streak, journal and mastery follow you everywhere.

Sign-in is email + password, or a passwordless **magic link**. Progress merges
safely across devices (it keeps the furthest-along value for every field, so
nothing is lost).

## Data & privacy

Without Supabase, everything — streaks, mastery, journal — lives only in this
browser's `localStorage` (`tfg_48laws_v1`); nothing leaves the device. With
Supabase configured and signed in, your data also syncs to your own private,
row-secured Supabase row. You can always export a backup file from
**Progress → Backup & Restore**.

---

The scenarios train the *strategic lens* of the laws; apply them with your own
ethics and judgment.
