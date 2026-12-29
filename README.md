# AiMarkVent Customer Portal — NTR District Pilot

Responsive, bilingual (**English & Telugu**) event booking portal piloting in **NTR District, Andhra Pradesh**. Built with **React, TypeScript, Tailwind CSS v4, and Supabase** (auth, PostgreSQL database with Row-Level Security, and private storage).

## Key Features
- **Register / Login** — Mobile OTP or Email login, account recovery, consent to terms & privacy policy.
- **Dashboard** — Upcoming events with the signature marigold **Garland Status Timeline**, pending actions, new quotations, permission alerts, and Book an Event CTA.
- **Book an Event** — 5-step wizard across NTR District's 3 revenue divisions (*Vijayawada, Nandigama, Tiruvuru*), event types including MICE, event characteristics, per-service budget, save draft, submit (with clear enquiry-not-booking notice), and live preliminary department-routing preview.
- **My Event Details** — Summary, Garland Status Timeline (*Submitted → Quotes received → Confirmed → Completed*), event readiness checklist, next step, and change/cancellation requests.
- **Service Budget** — Budget per service comparing planned against quoted amounts with over-budget warnings.
- **Vendor Quotations** — Side-by-side comparison sheet (stacked on mobile), 3-stage verification breakdown, service radius & capacity, per-service variance, filters, print/PDF view, and accept/reject/request changes actions.
- **Documents Vault** — Upload, download, delete, checklist, receipts & NOCs (RLS-protected private bucket).
- **Permission Tracking** — Clearly marked placeholder departments, audit trail, clarification requests & resubmissions, external submission notice, and competent-authority disclaimer.
- **Booking History & Payments** — Current & past bookings, printable invoices, payment & refund statuses, and one-click repeat booking (*online payments deferred to Phase 2*).
- **Profile & Support** — Edit profile (incl. customer segment & consent record), raise/track complaints, rate vendors after completed events, and bilingual FAQ.
- **Supporting Screens** — `/vendor` (vendor enquiry & itemized quote submission) and `/staff` (internal permission updates, vendor verification, and ticket responses).

## Demo Mode vs. Live Supabase
- When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are **unset**, the portal runs in **Demo Mode** using clearly marked sample data persisted in `localStorage` (OTP accepts `123456`).
- To connect live Supabase, see [`supabase/README.md`](supabase/README.md), run [`supabase/schema.sql`](supabase/schema.sql) and optional [`supabase/seed.sql`](supabase/seed.sql), and copy `frontend/.env.example` to `frontend/.env.local`.

## Local Development
```bash
cd frontend
npm install
npm run dev
```

## Build
```bash
cd frontend
npm run build
```
