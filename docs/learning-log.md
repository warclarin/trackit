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
