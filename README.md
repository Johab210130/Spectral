# SPECTRA Lab — Academic Research Laboratory Website

**Spectroscopic Perception & Explainable Computer-Vision for Transdisciplinary Research using Artificial Intelligence Lab (SPECTRA Lab)**  
Department of Computer Science and Engineering (CSE)  
Pabna University of Science and Technology (PUST), Pabna, Bangladesh

---

## 1. Project Overview
A full-stack, production-ready academic research laboratory web application built with Next.js App Router, TypeScript, and Tailwind CSS. It includes all public academic pages, global search, BibTeX citation tools, a protected Admin Dashboard with CRUD management, and a repository-based data layer designed for seamless future migration to MongoDB Atlas.

## 2. Technology Stack
- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React, `next-themes`
- **Forms & Validation:** React Hook Form, Zod
- **Authentication:** HMAC-SHA256 signed HTTP-only cookie sessions, `bcryptjs` password hashing, rate limiting
- **Data Layer:** Repository pattern with `mock` provider (default) and isolated `mongodb` adapter

## 3. Installation Instructions
```bash
npm install
```

## 4. Development Commands
```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build production bundle
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # Run TypeScript type check
```

## 5. Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `DATA_PROVIDER`: `"mock"` (default) or `"mongodb"`
- `MONGODB_URI`: MongoDB Atlas connection string (when `DATA_PROVIDER=mongodb`)
- `MONGODB_DB_NAME`: Database name (default `spectra_lab`)
- `AUTH_SECRET`: Strong random secret (`openssl rand -base64 32`)
- `ADMIN_INITIAL_EMAIL`: Initial administrator email
- `ADMIN_INITIAL_NAME`: Initial administrator name
- `ADMIN_INITIAL_PASSWORD`: Initial administrator password
- `NEXT_PUBLIC_SITE_URL`: Public URL for SEO sitemap and canonical links

## 6. Admin Setup
1. Set `ADMIN_INITIAL_EMAIL`, `ADMIN_INITIAL_NAME`, and `ADMIN_INITIAL_PASSWORD` in `.env.local`.
2. Navigate to `/admin/login` and sign in.
3. Manage People, Publications, Research Areas, Projects, Resources, News, Opportunities, and Website Settings from `/admin/dashboard`.

## 7. Mock Data Configuration
By default (`DATA_PROVIDER=mock`), the application runs with clearly labeled `[DEMO / PLACEHOLDER]` data in `src/lib/data/providers/mock/seed.ts`. No database server is required during initial development.

## 8. Connecting MongoDB Atlas Later
1. Install the official driver: `npm install mongodb`
2. Implement the repository mappings in `src/lib/data/providers/mongodb/index.ts`.
3. Set `DATA_PROVIDER=mongodb` and `MONGODB_URI=<your-atlas-uri>` in `.env.local`.
4. No UI or component changes are required.

## 9. Deployment (Vercel)
Push to GitHub and import into Vercel. Configure all environment variables from `.env.example` in the Vercel project settings.

## 10. Laboratory Logo
The official laboratory logo is stored at `public/logo/spectra-logo.png` and preserved without modification.

## 11–14. Managing Content
- **People:** `/admin/people` (supports Current Members, Previous Research Assistants, and Alumni).
- **Publications:** `/admin/publications` (supports DOI, PDF links, abstract, and BibTeX).
- **Projects & Research Areas:** `/admin/projects` and `/admin/research`.
- **Customize Website & About Page:** `/admin/settings`.

## 15. Security Considerations
- Never commit `.env.local` or real credentials.
- Change `AUTH_SECRET` and `ADMIN_INITIAL_PASSWORD` before deploying to production.
- All admin API routes enforce server-side session and role checks.
