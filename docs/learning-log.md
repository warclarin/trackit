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

## 2026-12-20

**Issue:** #5 [L1] Create Redux Toolkit store and applications slice

**Learned:**

- A slice is like a namespaced Vuex module: `name` is the namespace, `initialState` is `state`, and `reducers` are like mutations (synchronous, `(state, payload)`). Unlike Pinia, where each `defineStore` is its own store, every slice is combined into one store, so I read state from the root with `s.applications.items`.
- `createSlice` generates the action creators, so I call `dispatch(add(x))` instead of `commit('applications/add', x)` with a string I could misspell.
- I derive `RootState` and `AppDispatch` from the store with `typeof` rather than writing them by hand, then make typed hooks with `useSelector.withTypes<RootState>()`. Plain `useSelector` doesn't know the state's shape.
- With an empty `reducer: {}`, Redux logs "Store does not have a valid reducer" with `console.error`. It appears in the browser console, not the terminal running Vite, so I didn't see it at first.
- Reducers must be pure, so `nanoid()` can't go inside one. A `prepare` callback runs when `add(...)` is called, adds the `id` to the payload, and the reducer only receives the finished action. Callers now pass `Omit<Application, 'id'>`.
- Immer gives the reducer a draft, which is a Proxy like in Vue 3, but here it records the changes and builds a new state object from them. `state.items = state.items.filter(...)` works because it changes a property of the draft. `state = ...` would only rebind a local variable. `find()` returns a draft too, so `application.status = ...` is recorded.
- `{ items: [] } as ApplicationsState` is a cast and would also accept `{}`. `const initialState: ApplicationsState = ...` actually checks the type.
- Actions belong in the slice file, not re-exported from `store/index.ts`. The store imports the slices, so a slice importing from `@/store` would create a circular import.

## 2026-12-21

**Issue:** #6 [L1] Persist applications to localStorage

**Learned:**

- Redux state only lives in memory, so a refresh wipes it. Persisting it takes two parts: load once when the store is created, and save after every change. This is what `vuex-persistedstate` does for Vuex.
- `preloadedState` in `configureStore` replaces the slice's `initialState`. It runs before React renders, so the first render already has the data. Loading in a `useEffect` would render an empty list first.
- `store.subscribe()` runs after every dispatch, even if nothing changed, unlike Vue's `watch`. The callback gets no arguments, so I call `store.getState()` inside it, and pass only `.applications` because it returns the whole root state.
- Saving can't go in a reducer because writing to `localStorage` is a side effect and reducers must be pure.
- My first `loadApplications()` returned `[]` when nothing was saved, but the slice's state is `{ items: [] }`, so the first `add` would have crashed. TypeScript missed it because `JSON.parse` returns `any`, which made the whole function return `any`. Adding the return type `ApplicationsState` makes it an error.
- The return type doesn't check what is really in `localStorage`. The parsed data is still trusted.
- `JSON.parse` throws on corrupted data, unlike PHP's `json_decode`, which returns `null` by default. Without `try/catch` the store would fail to load and the page would be blank.
- `loadApplications()` can't return `RootState`, because `RootState` is derived from the store and the store now depends on that function, which makes the type circular.

## 2026-12-22

**Issue:** #7 [L1] Add / edit application form with React Hook Form + Zod

**Learned:**

- A Zod schema is like the rules in a Laravel `FormRequest`, and React Hook Form is like VeeValidate. `zodResolver` connects them. `useForm<ApplicationFormValues>()` alone only gives types, which don't exist at runtime, so nothing was validated until I added the resolver.
- `z.infer` derives the form type from the schema, so I don't write it twice. `ApplicationFormValues` has no `id` because a new application doesn't have one yet, while `Application` is a saved one.
- An empty input gives `''`, not `undefined`. An optional link needs `.or(z.literal(''))`, and required text needs `.min(1)`. Plain `z.url()` also accepts `javascript:` links, so I limit the protocol to http(s).
- An empty number input with `valueAsNumber` gives `NaN`, which `z.number()` rejects. `z.coerce.number()` would turn it into `0`.
- `refine` on the whole object compares two fields, and `path` chooses which one shows the error. `deps: ['salaryMax']` re-checks the maximum when the minimum changes, otherwise the old error stays.
- `register` works on native inputs. The Base UI `Select` isn't one, so it needs `Controller`, with `value` and `onValueChange` doing the job of `v-model`.
- `Controller` without `control` looks for a `FormProvider` and crashed with "Cannot read properties of undefined (reading 'array')". TypeScript missed it because `control` is optional.
- The form takes an `onSubmit` prop, like `emit('submit', values)`, instead of dispatching itself. That lets the same form dispatch `add` for create and `update` for edit.
- `dispatch(add(values))` is like Vuex's `commit`. Calling `add(values)` alone only creates the action object and changes nothing.

## 2026-12-27

**Issue:** #8 [L1] Delete application with confirmation

**Learned:**

- `AlertDialog` fits a delete better than `Dialog`. Clicking outside doesn't close it, so I have to choose Cancel or Delete, and screen readers announce it as an alert.
- It isn't like `window.confirm()`, which returns true or false. The delete code goes in the confirm button's `onClick`.
- `onClick={dispatch(remove(id))}` would run during render and delete the item straight away. `onClick` needs a function, so I pass `handleDelete`. Vue's `@click="remove(id)"` wraps the call for me, but JSX doesn't.
- In the Base UI version, `AlertDialogCancel` closes the dialog but `AlertDialogAction` is only a styled button. I didn't need to close it myself, because removing the item from the store unmounts its `<li>`, and the dialog inside it goes too.
- That is why this dialog has no `useState`, while the edit dialog does: its `<li>` is still there after saving, so my code has to close it.
- Passing `open` and `onOpenChange` makes a component controlled, a bit like `v-model:open` in Vue. Without them, the dialog keeps track of its own state.
- The shadcn example text still said "delete your account from our servers". Lint, `tsc` and the build all passed with it, so copied text needs reading.
