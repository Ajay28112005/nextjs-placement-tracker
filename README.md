# Placement Tracker (Next.js)

A small Next.js App Router app for tracking 2027-batch job applications.
Built to learn Next.js basics honestly before adding it to a resume:
pages, shared layout, and a REST API route handler.

## Run locally — one click (easiest)

**Mac:** double-click `run.command`. It installs packages the first time,
starts the dev server, and opens http://localhost:3000 in your browser.
Press Ctrl+C in the Terminal window to stop.

- First time, macOS may block it ("Apple could not verify...").
  Right-click `run.command` → **Open** → **Open**. If there is no Open
  button, go to Settings → Privacy & Security → **Open Anyway**.
  Do **not** click Move to Bin.
- If double-click opens it as text instead, run once in Terminal:
  `chmod +x run.command`, then double-click again.

**Windows:** double-click `run.bat`. Same behaviour; browser opens
http://localhost:3000. Press Ctrl+C to stop.

You need Node.js installed first (https://nodejs.org, LTS version).
Check with `node -v` and `npm -v` in a terminal.

## Run manually

```bash
npm install
npm run dev
```
Open http://localhost:3000
Also try the API: http://localhost:3000/api/jobs

## What it shows
- App Router pages (`app/page.js`, `app/jobs/page.js`)
- Shared layout (`app/layout.js`)
- A REST API route handler (`app/api/jobs/route.js`) returning JSON
- Component-based UI with inline styles

## Deploy on Vercel (free)

1. Push this folder to a GitHub repo (e.g. `nextjs-placement-tracker`).
2. Go to https://vercel.com and log in with GitHub.
3. Click **Add New… → Project**, import the repo.
4. Keep the defaults (Framework: Next.js, no env vars needed) and click **Deploy**.
5. Copy your live URL (like `https://nextjs-placement-tracker.vercel.app`)
   and add it to your resume / GitHub repo description.

## Interview talking points
- Next.js is a React framework; App Router uses folders under `app/`
  where each `page.js` is a route.
- `app/layout.js` wraps every page (shared header/footer).
- `app/api/jobs/route.js` is a route handler — a backend endpoint
  in the same app, returning JSON with `Response.json(...)`.
- Honest level: "Next.js (basics)" — pages, layout, API route.
