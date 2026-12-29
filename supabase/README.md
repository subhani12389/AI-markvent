# Supabase Setup — AiMarkVent Customer Portal

1. Create a new Supabase project.
2. Open the **SQL Editor** and run `schema.sql`.
3. Optionally run `seed.sql` to load clearly marked sample NTR District vendors.
4. In **Authentication → Providers**, enable **Email** and (for mobile OTP) configure your preferred SMS provider under **Phone**.
5. Copy `frontend/.env.example` to `frontend/.env.local` and paste your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
6. Restart `npm run dev` in `frontend/`.

> **Note:** While `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are unset, the portal automatically runs in **Demo Mode** with clearly marked sample data persisted in `localStorage` so Stage 1 flows can be reviewed immediately without external credentials.
