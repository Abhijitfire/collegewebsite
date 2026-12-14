# CampusConnect

**Every Institution. One Connected Digital Experience.**

CampusConnect is a multi-tenant college website, enquiry management, and digital admission platform built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase PostgreSQL.

## Live Demo Institutions (Fictional Preview Data)

1. **North Bengal Nursing Academy** (`/demo/north-bengal-nursing`) — Template A (Nursing Institute, Forest Green + Ivory)
2. **Dooars Teacher Education College** (`/demo/dooars-teacher-education`) — Template B (B.Ed. / D.El.Ed., Navy Blue + Ivory)
3. **Himalayan Professional College** (`/demo/himalayan-professional`) — Template C (General & Vocational College, Burgundy + Warm White)

Each demo includes:
- Public pages: Home, About, Courses, Course Details, Admissions, 6-Step Online Application, Application Status Tracking, Facilities, Faculty, Notices, Gallery, Contact
- Admin Console: `/demo/[slug]/admin` (Overview KPIs, Recharts status chart, Admissions management, Enquiries management + CSV export, Audit Logs, Theme Settings)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/migrations/001_schema.sql` and `supabase/migrations/002_rls_policies.sql` in the SQL Editor.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`.
4. Never expose `SUPABASE_SERVICE_ROLE_KEY` in client/browser code.

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```
