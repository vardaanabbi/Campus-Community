# Campus Community

A centralised, role-based digital campus platform connecting students, faculty, class representatives, clubs/societies and college administration.

## Problem

College communication is fragmented across WhatsApp groups, emails, notice boards and informal networks. Important information is missed or difficult to retrieve, and official announcements are often mixed with student-generated content.

## Purpose

Create one unified platform for college communication, targeted information sharing, campus communities and event participation.

## Core capabilities

- College-account authentication and verified onboarding
- Scoped role-based access for students, CRs, faculty, DSA and Club Heads
- Personalised central feed and dedicated community feeds
- Targeted announcements by college, department, year, section and community
- Club/society communities with membership approval
- Event publishing and registration
- Notifications, search, moderation and administration

## Approved Version 1 rules

- Students are read-only in Version 1.
- CRs publish only to their assigned class/section.
- Faculty publish only within authorised departments/academic groups.
- Only DSA can publish college-wide announcements.
- Club Heads publish and manage memberships only in their own community.
- Faculty delegation is explicit, scoped and revocable.
- Department/class memberships are provisioned from verified academic identity.
- Club membership requires approval.
- Official institutional content is visibly distinguished from CR and club content.

## Technology

- Frontend: React + TypeScript + Vite
- Backend platform: Supabase
- Database: PostgreSQL
- Authentication: Supabase Auth + Google OAuth
- Authorisation: PostgreSQL Row Level Security (RLS) and scoped role assignments
- Files: Supabase Storage
- Realtime: Supabase Realtime
- Trusted workflows: PostgreSQL RPC and Supabase Edge Functions
- Frontend libraries: React Router, TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS, shadcn/ui and Lucide React
- Hosting: Vercel (or equivalent)

## Initial implementation order

1. Configure Supabase project, Google OAuth and environment variables.
2. Create departments, profiles, academic groups and academic memberships.
3. Implement scoped role assignments and RLS.
4. Create communities and membership workflows.
5. Implement posts, targets, tags and attachments.
6. Implement personalised feed and announcement publishing RPC.
7. Add events and registration.
8. Add notifications, moderation, search and admin tools.
9. Test security with separate accounts for every role.
10. Deploy and prepare seeded demonstration data.

## Security principles

- Never expose the Supabase service-role key in the browser.
- Never trust frontend role checks as the security boundary.
- Derive the acting user from `auth.uid()` in database functions.
- Do not allow users to self-assign privileged roles.
- Verify department, year, class and staff status through an institutional roster or administrator-approved process.
- Apply RLS to every exposed table and appropriate policies to Storage objects.
- Audit role grants, revocations, delegations and moderation actions.

## Important implementation note

These documents describe the approved product and a logical architecture baseline. The database specification is not yet a ready-to-run migration. Before implementation, finalise SQL enum names, table creation order, foreign keys, scope constraints, indexes, RLS policies and function signatures. Test all policies using multiple role-specific accounts, including negative access tests.
