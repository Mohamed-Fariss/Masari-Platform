# Masari — منصة التوجيه

Next.js 16 + Tailwind 4. Plateforme dyal tawjih l talamid w talaba f l Maghrib.

## Tkhdem f PC dyalek

```powershell
npm install
npm run dev
```

7ell http://localhost:3000. (`npm run dev` kaykhdem b webpack 7it Turbopack ma khddamch f had l machine.)

## Login b Google (comptes)

Bla had l configuration, Masari kaykhdem 3adi b profil local (f navigateur). Mlli t3emmer 4 variables, kayban bouton **« المتابعة بحساب Google »** : ttalib kaydkhel b Gmail, kay3emmer mostawa w chi3ba **mra wa7da**, w l ma3lomat + natayij (RIASEC, n9at, madaris mfaddala, checklist) kaytsajlo f database. Ila dkhel men jihaz akhor, kayl9a kolchi.

### 1. Database (Neon Postgres, fabor)

- F Vercel : projet → **Storage** → **Create Database** → **Neon** → Connect l projet. Vercel kayzid `DATABASE_URL` wa7do.
- Wla f https://neon.tech : créer projet → copier « Connection string ».
- Les tables (`masari_users`, `masari_user_data`) kaytcreyaw wa7dhom f awal login.

### 2. Google OAuth

1. https://console.cloud.google.com → créer projet (ex. « Masari »).
2. **APIs & Services → OAuth consent screen** : External, smiya « Masari », email dyalek. Scopes : `openid`, `email`, `profile`.
3. **Credentials → Create credentials → OAuth client ID** → type **Web application**.
4. **Authorized redirect URIs** :
   - `http://localhost:3000/api/auth/callback/google`
   - `https://masari-platform-delta.vercel.app/api/auth/callback/google`
5. Copier **Client ID** w **Client secret**.

### 3. Variables

F `.env.local` (local, ma kaytla3ch l GitHub) w f Vercel → Settings → Environment Variables :

| Variable | Valeur |
|---|---|
| `AUTH_SECRET` | deja mgenerer f `.env.local` (l Vercel : `npx auth secret` wla copie nfs l valeur) |
| `AUTH_GOOGLE_ID` | Client ID |
| `AUTH_GOOGLE_SECRET` | Client secret |
| `DATABASE_URL` | Connection string dyal Neon |

Men b3d : 3awed `npm run dev` (local) wla redeploy f Vercel.

### Kifach khddam

- `src/auth.ts` — Auth.js (Google, session JWT 90 yom).
- `src/app/api/account` — GET profil + natayij, PUT profil, DELETE l compte (bouton f « مساري ديالي »).
- `src/app/api/account/data` — sauvegarde dyal natayij.
- `src/components/AccountSync.tsx` — kayjib l compte l navigateur w kaysauvegardi kol tbdil.
- Ila kan 3and ttalib natayij 9bel ma ydkhel b Google, kaytzadou l compte dyalo automatiquement.
