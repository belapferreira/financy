# Financy

<p align="center">
  <strong>Personal finance management web app</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white">
  <img alt="GraphQL" src="https://img.shields.io/badge/GraphQL-E10098?logo=graphql&logoColor=white">
  <img alt="Package license" src="https://img.shields.io/badge/license-MIT-49AA26">
</p>

<p align="center">
  <a href="#computer-features">Features</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#gear-settings">Settings</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#arrow_down_small-cloning-the-repository">Cloning the repository</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#beginner-starting-the-application">Starting the application</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#test_tube-building-and-checking-the-project">Building and checking the project</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#building_construction-software-architecture">Software architecture</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#wrench-techs--tools--resources">Techs | Tools | Resources</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#memo-license">License</a>
</p>

### :computer: Features

- Create an account, sign in, and sign out.
- View balances, monthly income and expenses, and recent transactions on the dashboard.
- Create, edit, delete, and filter income and expense transactions.
- Create, edit, and delete categories with a description, icon, and color.
- View the signed-in user's profile.

### :gear: Settings

Use Git and Node.js 24 with its bundled npm. The frontend connects to the
[Financy backend](../backend/README.md) over GraphQL. The default local addresses
are <http://localhost:5173> for the web app and
<http://localhost:4000/graphql> for the API.

### :arrow_down_small: Cloning the repository

```bash
git clone https://github.com/belapferreira/financy.git
cd financy/frontend
```

### :beginner: Starting the application

1. Set up and start the API in a separate terminal using the
   [backend instructions](../backend/README.md#beginner-starting-the-application).
2. From the `frontend` directory, copy [.env.example](./.env.example) to `.env`.

   ```bash
   cp .env.example .env
   ```

   PowerShell users can run `Copy-Item .env.example .env`.
   `VITE_BACKEND_URL` contains the full GraphQL endpoint, including `/graphql`.

3. Install dependencies and start Vite.

   ```bash
   npm ci
   npm run dev
   ```

4. Open <http://localhost:5173> and register an account.

The backend allows `http://localhost:5173` by default. If you use a different
frontend host or port, add its exact origin to `CORS_ORIGINS` in the backend
`.env` and restart the API.

### :test_tube: Building and checking the project

Run these commands from the `frontend` directory.

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm run build`        | Check TypeScript and build the production bundle.  |
| `npm run preview`      | Serve the production build locally after building. |
| `npm run typecheck`    | Check TypeScript.                                  |
| `npm run lint`         | Check code with ESLint.                            |
| `npm run lint:fix`     | Apply available ESLint fixes.                      |
| `npm run format:check` | Check formatting with Prettier.                    |
| `npm run format`       | Apply Prettier formatting.                         |

### :building_construction: Software architecture

React Router defines the application routes. At `/`, signed-in users see the
dashboard and guests see the login screen. Visiting `/login` redirects to `/`.

| Route           | Screen               |
| --------------- | -------------------- |
| `/`             | Dashboard or sign in |
| `/login`        | Redirects to `/`     |
| `/register`     | Registration         |
| `/transactions` | Transactions         |
| `/categories`   | Categories           |
| `/profile`      | Profile              |

| Location                               | Responsibility                                      |
| -------------------------------------- | --------------------------------------------------- |
| [`src/routes.tsx`](./src/routes.tsx)   | Route definitions and authentication guards.        |
| [`src/pages`](./src/pages)             | Page components for the six screens.                |
| [`src/components`](./src/components)   | Shared UI and the transaction and category dialogs. |
| [`src/lib/graphql`](./src/lib/graphql) | GraphQL queries and mutations used by the web app.  |
| [`src/stores`](./src/stores)           | Authentication state and session restoration.       |

Apollo Client sends GraphQL requests and attaches the access token to
authenticated calls. Zustand manages authentication state. Tailwind CSS and
shadcn/ui provide styling and UI components. React Hook Form and Zod handle form
state and validation.

### :wrench: Techs | Tools | Resources

- [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), and [Vite](https://vite.dev/) for application development and builds.
- [React Router](https://reactrouter.com/) for navigation and route guards.
- [GraphQL](https://graphql.org/) and [Apollo Client](https://www.apollographql.com/docs/react/) for API requests and caching.
- [Zustand](https://zustand.docs.pmnd.rs/) for authentication state.
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) for styling and UI components.
- [React Hook Form](https://react-hook-form.com/) and [Zod](https://zod.dev/) for forms and validation.
- [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/) for linting and formatting.

### :memo: License

The frontend is licensed under the [MIT License](../LICENSE).
