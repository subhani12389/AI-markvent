# AiMarkVent — Applied Ideas Aligned

Modular web platform for **AiMarkVent**, an AI-enabled, single-window digital ecosystem for event management, vendor operations, and regulatory compliance.

## Connected Portals
| Portal | Path / Branch | Description |
| --- | --- | --- |
| **Main Website** | [`./`](./) (`main_UI`) | Public bilingual (`EN`/`తెలుగు`) site, 2D animated explainer videos, interactive Budget & NOC Estimator, Sample NOC Dossier preview, Voice Assistant & `Ctrl+K` palette |
| **Vendor Portal** | [`./vendor-portal/`](./vendor-portal/) (`main_UI`) | Bilingual vendor dashboard: enquiries, quotes, bookings, payments, services, availability calendar, reviews, support & in-portal assistant |
| **Internal Management Portal** | [`./internal-portal/`](./internal-portal/) (`main_UI`) | Role-based internal operations & single-window approvals portal for Field/Backend teams, Government Officers, Associate & Master Admins |
| **Customer Portal (React + Supabase)** | [Live on Vercel](https://aimarkvent-customer-portal.vercel.app/) · [`customer-portal` branch](https://github.com/subhani12389/AI-markvent/tree/customer-portal) | React/TypeScript/Tailwind/Supabase customer booking & tracking portal |

## Project Structure (`main_UI`)
```text
AI-markvent/
├── index.html                  # Main website markup & SVG icon sprite
├── css/
│   └── styles.css              # Design system, responsive layout & animations
├── js/
│   ├── translations.js         # English / Telugu (TE) dictionary
│   ├── app.js                  # Routing, portal links, videos, estimator, dossier & Ctrl+K palette
│   ├── explainer.js            # 4-chapter 2D animated explainer video reel (Canvas + .webm export)
│   └── voice.js                # Bilingual EN/TE Voice Assistant
├── assets/
│   ├── aimarkvent-logo.png     # Shared AiMarkVent logo
│   └── ap-government-logo.webp # Shared Government of Andhra Pradesh emblem
├── vendor-portal/
│   ├── index.html
│   ├── css/styles.css
│   └── js/app.js
├── internal-portal/
│   ├── index.html
│   ├── css/styles.css
│   └── js/app.js
└── README.md
```

## Preview Locally
Run a local server from the repo root:

```bash
python -m http.server 8765
```
Then visit:
- Main site: `http://127.0.0.1:8765/`
- Vendor Portal: `http://127.0.0.1:8765/vendor-portal/`
- Internal Management Portal: `http://127.0.0.1:8765/internal-portal/`
