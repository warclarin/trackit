# Learning Log

Notes from building TrackIt, one entry per GitHub issue. New entries go at the bottom.

<!--
Entry template — copy below this line:

## YYYY-MM-DD

**Issue:** #__ <issue title>

**Learned:**

-
-->

## 2026-12-18

**Issue:** #1 [L1] Set up Vite + React + TypeScript project

**Did:**

- Created a Vite project with the React + TypeScript template
- Enabled strict mode in tsconfig
- Set up Prettier for formatting

**Learned:**

- Vite works with both Vue and React; the template you choose decides which one is used.
- Prettier handles formatting and ESLint handles code problems. `eslint-config-prettier` turns off the ESLint rules that would conflict.
- I first put `strict` in the root `tsconfig.json`, which did nothing.

## 2026-12-19

**Issue:** #2 [L1] Add Tailwind CSS and shadcn/ui

**Learned:**

- I removed the Vite starter CSS because it conflicts with Tailwind and shadcn. Replacing only `index.css` broke `App.css`, which still used the variables I had deleted.
- The `@/` import alias has to be set in three places: `paths` in `tsconfig.json` (read by the shadcn CLI) and `tsconfig.app.json` (read by the editor and `tsc`), plus `resolve.alias` in `vite.config.ts` so Vite can find the files when it runs.
- `baseUrl` is deprecated in TypeScript 6. `paths` works without it.
- shadcn isn't a library you install: `shadcn add` copies only the components I choose into `src/components/ui/`, and that code is mine to change.
- React has no named slots like Vue. Components like Dialog come in parts (`Dialog`, `DialogTrigger`, `DialogContent`) that I nest, and the parts share state through context.
- Base UI's `render` prop makes a component render as another element, e.g. `<DialogTrigger render={<Button />}>`, instead of putting a `<button>` inside a `<button>`.

## 2026-12-19

**Issue:** #3 [L1] Define the Application type and status enum

**Learned:**

- TypeScript's `enum` is a compile error here because Vite sets `erasableSyntaxOnly` in `tsconfig.app.json`. `enum` is one of the few TS features that outputs real JavaScript, so I used a string union instead (`'applied' | 'interview' | ...`), which only exists during type-checking.
- A union is like a PHP 8.1 backed enum without the runtime part. If I need to loop over the statuses later (e.g. for a `<select>`), I can write an `as const` array and derive the type with `(typeof arr)[number]`.
- I stored `dateApplied` as an ISO string, not a `Date`, because a `Date` doesn't survive `JSON.stringify` / `JSON.parse` (it comes back as a string).
- `field?: type` makes a field optional. I made `link` optional and kept salary required.
- `tsc` passing doesn't prove a type is right. My typo (`dateAppliied`) and a missing `role` field still compiled, because nothing used the type yet.
- With `verbatimModuleSyntax`, I need `import type { Application } from '@/types'` when importing types.

## 2026-12-20

**Issue:** #4 [L1] Set up React Router with list, board and detail pages

**Learned:**

- React Router v8 removed `react-router-dom`. Everything comes from `react-router`, except `RouterProvider`, which the docs import from `react-router/dom`.
- `createBrowserRouter` runs once at module level (in `src/router.tsx`), not inside a component, like `createRouter()` in Vue's `router/index.ts`.
- A parent route's `element` plus `<Outlet />` is the same as `App.vue` with `<router-view />`. When I forgot `element: <Layout />`, the pages still rendered but without the nav, because a parent with no `element` just renders its child.
- `index: true` is the child that renders at the parent's exact path, like a `path: ''` child in Vue Router. Child paths are relative (`'board'`, not `'/board'`).
- The 404 is `path: '*'`, which matches any URL no other route matched. A `/not-found` route only matches that exact URL. I put `*` inside the layout's children so the 404 page keeps the nav.
- `NavLink`'s `className` can be a function that gets `{ isActive }`. With `cn()`, `isActive && 'font-bold'` works because `cn` skips falsy values.
- `<NavLink to="/">` is only active at `/`, so it doesn't need `end`. Vue Router has no such exception. `end` matters for other parents, e.g. `/tasks` stays active on `/tasks/123` unless it has `end`.
- `useParams()` returns `string | undefined` for `:id`, even though the route always contains it.
