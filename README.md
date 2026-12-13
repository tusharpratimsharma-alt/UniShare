# React + Vite

## Shared resource storage

Resource files are stored in Supabase Storage and metadata in Supabase Postgres.
The app subscribes to realtime updates, and previous uploads saved in this
browser's IndexedDB are migrated after setup.

1. Create a Supabase project and enable **Anonymous Sign-Ins** under Authentication.
2. Run [`supabase/setup.sql`](./supabase/setup.sql) in the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in the project URL and anon key
   from **Project Settings → API**.
4. Run `npm run dev` (restart the dev server after changing `.env.local`).

The app's existing student/admin sign-in is a demo flow; Supabase anonymous auth
provides the database identity. To grant moderation permissions, add the user's
Supabase Auth UUID to `public.resource_admins` from the Supabase SQL Editor.
Do not expose a Supabase service-role key in the client or `.env.local`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
