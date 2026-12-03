# Vividela Frontend

## Language for GitHub contributions

- Write all pull request titles and descriptions in English.
- Write all commit messages in English.

## Development commands

- Use Node 22 (the Docker build uses `node:22-alpine`) and npm; install from the lockfile with `npm ci`.
- `npm run dev` starts Vite on `http://localhost:5173` with HMR.
- `npm run build` creates the production bundle in `dist/`; Vite requires Node 20.19+ or 22.12+.
- `npm run preview` serves an existing production build locally.
- `npm run lint` runs `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`.
- To lint one source file, run `npx eslint src/path/to/file.jsx --report-unused-disable-directives --max-warnings 0`.
- The repository currently has no `eslint.config.(js|mjs|cjs)`, while ESLint is on v10, so `npm run lint` and single-file ESLint commands will not start until a flat config is added.
- No test runner or test script is configured in `package.json`; there is currently no single-test command.
- The backend is expected at `http://localhost:8080` during development. `/api` requests are proxied by `vite.config.js`.
- Container build: `docker build -t vividela-frontend .`. Runtime `BACKEND_URL` is supplied to the Nginx image (default: `http://backend:8080`).

## Architecture

- This is a React 18 single-page application built with Vite and styled primarily with Tailwind CSS.
- `src/main.jsx` installs React 18 `createRoot`, global CSS, and `react-toastify` styles.
- `src/App.jsx` owns the route tree and route guards. Public routes use `MainLayout`; authenticated dashboard routes use `ProtectedRoute` plus `DashboardLayout`; role-restricted routes use `RoleProtectedRoute`.
- `src/context/AuthContext.jsx` is the application auth state: a `useReducer`-based context restored from `localStorage`, with login/register/logout actions and role helpers. `src/hooks/useAuth.js` re-exports `useAuth`.
- `src/api/*.js` contains the HTTP modules. `authApi.js` exports the shared Axios instance used by every domain API module, including JWT request injection and centralized 401 handling. Pages and components should call API modules rather than constructing Axios requests or `fetch` calls.
- Backend responses commonly follow `ApiResponse<T>`; page loads usually unwrap domain data through `response.data?.data`.
- Domain feature code is organized by name across `src/pages`, `src/components/<domain>`, `src/api`, `src/types`, and `src/validations`.
- `src/utils/constants.js` is the source for route paths, role names/ranks, storage keys, API base URL, and shared enum values/labels. `src/types/*.jsx` adds UI-oriented column definitions, badges, avatars, and display helpers for those domain values.
- Nginx production configuration proxies `/api/` to `BACKEND_URL` and provides the SPA fallback required by `BrowserRouter`.

## Repository conventions

- Keep route strings and role names in `src/utils/constants.js`; do not duplicate route or role literals in components.
- Access the authenticated user and role checks through `useAuth()`. Server-side authorization remains the security authority; frontend `RoleProtectedRoute` and rank checks are for UX only.
- The 401 interceptor logs users out for protected API calls, but excludes `/auth/login` and `/auth/register` so credential failures stay inside the login/register forms. Preserve this distinction when changing auth behavior.
- JWT and user JSON are persisted under `STORAGE_KEYS.ACCESS_TOKEN` and `STORAGE_KEYS.USER_DATA`; clear both together.
- Domain API files export named functions and call the shared `apiClient`. Preserve relative URL paths such as `/orders` and `/customers/{id}/orders`.
- React components are JSX by convention (there are no TypeScript sources). Files in `src/types` are not runtime type definitions: they contain exported label maps and table/preview configuration used by components.
- Shared table behavior belongs in `src/components/common/DataTable.jsx`. Domain table column definitions belong in `src/types/<Domain>Type.jsx`.
- Form state and field validation are usually local to a page/modal. Add reusable field rules to `src/validations/<domain>Validations.js` and cross-field/auth rules to `src/utils/validators.js`.
- Use `react-toastify` for operation feedback; API modules do not generally show domain operation toasts.
- Shared enums and backend values are sensitive to drift. Constants in `src/utils/constants.js` and labels/statuses in `src/types/*.jsx` mirror Spring Java enums; update matching frontend/backend values together.
- UI styling uses Tailwind utility classes. Preserve existing color/status mappings and responsive class patterns rather than introducing a separate CSS framework.
- Vite environment variables must use the `VITE_` prefix and are embedded at build time. `VITE_API_URL` defaults to `/api`, `VITE_APP_NAME` to `Vividela`, and `VITE_TOKEN_EXPIRY_HOURS` to `24`.
