# Masari — منصة التوجيه

Masari is a free guidance platform for Moroccan high-school pupils and students choosing what to study after the baccalaureate. The interface is in Arabic (right-to-left).

**Live site:** https://masari-platform-delta.vercel.app

## Features

- **Interest test (RIASEC):** 6 short stages, with progress saved between visits. It suggests careers and schools that match the pupil's profile.
- **Admission simulator:**
  - computes the national exam grade from subject marks and their coefficients;
  - computes the pre-selection score (75% national + 25% regional);
  - shows which schools are within reach, and the national grade still needed for the others.
- **School guide (25 institutions):** access rules, accepted streams, thresholds with their source and year, selection steps, cities and careers. It can be filtered by field, stream, city and access type.
- **School comparison:** up to 3 schools side by side.
- **Career guide:** 16 careers, each with its tasks, useful qualities, study path and the schools that lead to it. A starting salary is shown only where a source gives one.
- **Grants and housing:** the Minhaty university grant, ONOUSC student housing and CPGE grants, with dates and links to the official portals.
- **Grade analysis**, **admissions calendar** and a personal dashboard (**مساري ديالي**).
- **No account needed:** data stays in the browser. Signing in with Google is optional and syncs results across devices.

All thresholds and figures are indicative and come from orientation websites. Each one shows its source, and pupils should always check the official portals (cursussup.gov.ma, cpge.ac.ma, minhaty.ma).

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Auth.js v5 (Google), Neon Postgres, hosted on Vercel.

## Run it locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. The dev script uses webpack (`next dev --webpack`) because Turbopack's dev server crashes on some Windows machines. `npm run build` uses Turbopack and works normally.

## Google sign-in (optional)

Without this setup, Masari works fully with a local profile stored in the browser. Once the 4 variables below are set, a **« المتابعة بحساب Google »** button appears. Pupils then sign in with Gmail and fill in their level and stream once. Their profile and results (RIASEC, grades, favourite schools, checklist) are saved in the database and appear on any device.

### 1. Database (Neon Postgres, free tier)

You can create the database in either of two ways:

- **From Vercel:** open the project, then **Storage → Create Database → Neon** and connect it to the project. Vercel adds `DATABASE_URL` automatically.
- **From Neon:** create a project at https://neon.tech and copy its connection string.

The tables (`masari_users`, `masari_user_data`) are created automatically on the first sign-in.

### 2. Google OAuth

1. In https://console.cloud.google.com, create a project.
2. Under **Google Auth Platform**:
   - **Branding:** add the app name, the home page and a privacy policy link (`/confidentialite`).
   - **Audience:** choose External, then publish the app (**In production**).
   - **Scopes:** `openid`, `email` and `profile` only.
3. Under **Clients**, create an OAuth client of type **Web application**:
   - **Authorized JavaScript origins:** `http://localhost:3000` and your production URL.
   - **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback/google` and `https://<your-domain>/api/auth/callback/google`.
4. Copy the **Client ID** and **Client secret**.

### 3. Environment variables

Set these in `.env.local` for local development (this file is git-ignored) and in Vercel under **Settings → Environment Variables**:

| Variable | Value |
|---|---|
| `AUTH_SECRET` | A random secret (`npx auth secret`) |
| `AUTH_GOOGLE_ID` | Google Client ID |
| `AUTH_GOOGLE_SECRET` | Google Client secret |
| `DATABASE_URL` | Neon connection string |

Then restart `npm run dev`, or redeploy on Vercel.

## Project structure

- **`src/data/`**
  - `schools.ts`: the school guide.
  - `careers.ts`: the career guide.
  - `coefficients.ts`: national exam coefficients.
  - `riasec.ts`: RIASEC profiles.
- **`src/lib/`**
  - `bac.ts`: bac and pre-selection score formulas.
  - `storage.ts`: local storage hooks.
  - `db.ts`: database access.
- **Accounts**
  - `src/auth.ts`: Auth.js with Google, using JWT sessions.
  - `src/app/api/account`: get, update or delete the account and its data.
  - `src/app/api/account/data`: saves results.
  - `src/components/AccountSync.tsx`: syncs browser data with the account. Results saved before sign-in are added to the account automatically.

## Privacy

What Masari stores, and how to delete it, is explained on the privacy page: https://masari-platform-delta.vercel.app/confidentialite
