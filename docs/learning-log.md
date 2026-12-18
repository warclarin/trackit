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
