# English Hujur Academy — V18 (Brand-New Fresh Neon PostgreSQL + Next.js 14)

100% clean JavaScript-only project with **zero connection** to any old database, old files, or `localStorage` hacks.

## Quick Fresh Setup
1. Create a brand-new Neon PostgreSQL project (`Singapore ap-southeast-1`).
2. Copy `.env.example` to `.env` and fill in your **NEW** `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. Run:
   ```bash
   npm install
   npm run db:setup
   npm run dev
   ```
4. Open:
   - Website: `http://localhost:3000`
   - Books Storefront: `http://localhost:3000/books`
   - Admin Panel: `http://localhost:3000/admin`
5. Push to a **new** GitHub repo and connect to a **new** Vercel project (add `DATABASE_URL` and `SESSION_SECRET` in Vercel Environment Variables).
