# Backend

Install dependencies with `npm install`, then start the server with `npm run dev`.

Run `npm run prisma:generate` after installing dependencies and whenever
`prisma/schema.prisma` changes. The `prisma-client` generator writes to
`src/generated/prisma`; import `PrismaClient` from that generated client's
`client.js` entry point. The shared SQLite client is exported as `prismaClient`
from `prisma/prisma.ts` and reads `DATABASE_URL` from `.env`.

TypeScript is pinned to the 6.0 release line, which is supported by the installed
`typescript-eslint` version. TypeScript 7 is outside its supported peer range.

## Formatting and linting

In VS Code, install the recommended **ESLint** and **Prettier - Code formatter**
extensions. Workspace settings work when opening either the repository root or
the backend folder. Saving a JavaScript or TypeScript file explicitly (Ctrl+S)
formats it, applies ESLint fixes, and organizes imports, including removing unused
imports. ESLint also sorts imports when run from the terminal.

Prettier uses two spaces, an 80-column wrapping target, single quotes, semicolons,
parentheses only when needed for arrow parameters, double quotes in JSX, and ES5
trailing commas. These options live in `.prettierrc.json`. ESLint checks code and
sorts imports; `eslint-config-prettier` disables conflicting formatting rules.

Run these commands from this folder:

- `npm run lint`: check code and import ordering.
- `npm run lint:fix`: apply available ESLint fixes and sort imports.
- `npm run format`: format files with Prettier.
- `npm run format:check`: check formatting without changing files.

To fix and format everything, run `npm run lint:fix` followed by `npm run format`.
