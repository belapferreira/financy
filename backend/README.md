# Financy

<p align="center">
  <strong>Personal finance management server app</strong>
</p>

<p>&nbsp;</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="GraphQL" src="https://img.shields.io/badge/GraphQL-E10098?logo=graphql&logoColor=white">
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white">
  <img alt="Package license" src="https://img.shields.io/badge/license-MIT-49AA26">
</p>

<p align="center">
  <a href="#computer-features">Features</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#gear-settings">Settings</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#arrow_down_small-cloning-the-repository">Cloning the repository</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#beginner-starting-the-application">Starting the application</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#test_tube-running-the-tests">Running the tests</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#art-formatting-and-linting">Formatting and linting</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#building_construction-software-architecture">Software Architecture</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#world_map-system-design">System Design</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#wrench-techs--tools--resources">Techs | Tools | Resources</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#memo-license">License</a>
</p>

### :computer: Features

- [x] Register a user with a unique email and a hashed password;
- [x] Sign in, refresh the session, and sign out;
- [x] Retrieve a user profile by ID after authentication;
- [x] Create, list, update, and delete the authenticated user's transactions;
- [x] Record transactions as income or expense;
- [x] Create, list, update, and delete the authenticated user's categories;
- [x] Customize categories with a description, color, and icon.

> [!NOTE]
> GraphQL endpoint: <http://localhost:4000/graphql>
>
> The generated API schema is available in [schema.graphql](./schema.graphql).

### :gear: Settings

Install the following tools to run the application locally:

- [Git](https://git-scm.com/);
- [Node.js](https://nodejs.org/) 24 or a compatible version supported by the
  installed dependencies;
- [npm](https://www.npmjs.com/), included with Node.js.

SQLite runs through an embedded driver, so a separate database server is not
required.

### :arrow_down_small: Cloning the repository

Through the terminal, go to the directory where you want to clone the repository
and run:

```bash
git clone https://github.com/belapferreira/financy.git
cd financy/backend
```

### :beginner: Starting the application

1. In the `backend` directory, copy [.env.example](./.env.example) to `.env`.

   ```bash
   cp .env.example .env
   ```

   In PowerShell, run `Copy-Item .env.example .env`. The example points
   `DATABASE_URL` at the local `dev.db` SQLite file and allows
   `http://localhost:5173` through `CORS_ORIGINS`. If you run the frontend at a
   different origin, set `CORS_ORIGINS` to a JSON array containing that origin.
   Generate a random value and use it to replace the example `JWT_SECRET`.

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Generate the Prisma client:

   ```bash
   npm run prisma:generate
   ```

4. Apply the committed database migrations:

   ```bash
   npx prisma migrate deploy --config ./prisma7.config.ts
   ```

   Pass the configuration path explicitly because this project names its Prisma
   configuration file `prisma7.config.ts`.

   If Prisma prints `Schema engine error:` with no details on Windows, clear the
   `RUST_LOG` override in your PowerShell session and retry.

   ```powershell
   Remove-Item Env:RUST_LOG -ErrorAction SilentlyContinue
   npx prisma migrate deploy --config ./prisma7.config.ts
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The server listens on <http://localhost:4000/graphql>. The development command uses
`tsx watch` to restart the application when source files change. The port is
currently set to `4000` in [src/index.ts](./src/index.ts).

Run `npm run prisma:generate` after installing dependencies and whenever
`prisma/schema.prisma` changes. The generator writes to `src/generated/prisma`;
import `PrismaClient` from its `client.js` entry point. The shared SQLite client is
exported as `prismaClient` from [prisma/prisma.ts](./prisma/prisma.ts) and reads
`DATABASE_URL` from `.env`.

For a new database schema change during development, create a migration with:

```bash
npx prisma migrate dev --name describe_change --config ./prisma7.config.ts
npm run prisma:generate
```

### :test_tube: Running the tests

Automated tests and an `npm test` script are not configured yet. The available
code quality checks are:

```bash
npm run lint
npm run format:check
npx --no-install tsc --noEmit
```

### :art: Formatting and linting

In VS Code, install the recommended **ESLint** and **Prettier - Code formatter**
extensions. Workspace settings work when opening either the repository root or
the backend folder. Saving a JavaScript or TypeScript file explicitly (Ctrl+S)
formats it, applies ESLint fixes, and removes unused imports. ESLint also sorts
imports when run from the terminal.

Prettier uses two spaces, an 80-column wrapping target, single quotes, semicolons,
parentheses only when needed for arrow parameters, double quotes in JSX, and ES5
trailing commas. These options live in [.prettierrc.json](./.prettierrc.json).
ESLint checks code and sorts imports; `eslint-config-prettier` disables conflicting
formatting rules.

Run these commands from the backend directory:

| Command                | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `npm run lint`         | Check code and import ordering.                |
| `npm run lint:fix`     | Apply available ESLint fixes and sort imports. |
| `npm run format`       | Format files with Prettier.                    |
| `npm run format:check` | Check formatting without changing files.       |

To fix and format everything, run `npm run lint:fix` followed by `npm run format`.

TypeScript is pinned to the 6.0 release line, which is supported by the installed
`typescript-eslint` version. TypeScript 7 is outside its supported peer range.

### :building_construction: Software Architecture

The backend uses a **layered monolithic architecture**. Authentication, users,
transactions, and categories run in one Node.js application, with code organized
by responsibility.

```mermaid
flowchart TD
    Resolvers[GraphQL resolvers] --> Services[Application services]
    Services --> Prisma[Shared Prisma client]
    Prisma --> Database[(SQLite)]
    Inputs[Input DTOs] -.-> Resolvers
    Models[GraphQL models and output DTOs] -.-> Resolvers
```

#### Layers and responsibilities

| Layer            | Location                             | Responsibility                                                                                            |
| ---------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Bootstrap        | `src/index.ts`                       | Configure Express and Apollo, build the GraphQL schema, format application errors, and start the server.  |
| API              | `src/resolvers/`                     | Define queries, mutations, and field resolvers; apply authentication and delegate operations to services. |
| Application      | `src/services/`                      | Handle registration, login, record ownership checks, and database operations.                             |
| API contracts    | `src/dtos/` and `src/models/`        | Define GraphQL inputs and exposed response fields.                                                        |
| Request identity | `src/graphql/` and `src/middleware/` | Build request context, verify tokens, load the current user, and protect resolvers.                       |
| Persistence      | `prisma/`                            | Define the database schema, track migrations, and provide the shared Prisma client.                       |
| Utilities        | `src/utils/`                         | Hash and compare passwords, and sign and verify JWTs.                                                     |

Resolvers instantiate services directly. Services call Prisma directly and accept
the input DTOs defined for GraphQL. These dependencies keep the structure simple
while coupling the application layer to its API and persistence libraries. The
`@GraphqlUser()` parameter decorator also queries Prisma to load the current user.

#### Project structure

```text
backend/
|-- prisma/
|   |-- migrations/       # Database migration history
|   |-- prisma.ts         # Shared Prisma client and SQLite adapter
|   `-- schema.prisma     # Database models and relations
|-- src/
|   |-- dtos/
|   |   |-- input/        # Mutation inputs
|   |   `-- output/       # Authentication responses
|   |-- generated/prisma/ # Generated Prisma client (ignored by Git)
|   |-- graphql/
|   |   |-- context/      # Request context and JWT verification
|   |   `-- decorators/   # Current-user parameter decorator
|   |-- middleware/       # Authentication guard
|   |-- models/           # GraphQL object types
|   |-- resolvers/        # Auth, user, transaction, and category operations
|   |-- services/
|   |   `-- errors/       # Application errors and their codes
|   |-- utils/            # Password and JWT helpers
|   `-- index.ts          # Application entry point
|-- prisma7.config.ts     # Prisma CLI configuration
`-- schema.graphql       # Generated GraphQL schema
```

#### GraphQL schema and error handling

The API follows a **code-first** approach. TypeGraphQL reads decorators such as
`@ObjectType`, `@InputType`, `@Query`, and `@Mutation` to build the schema at
startup. It also generates `schema.graphql`; update the TypeScript definitions
when changing the API.

GraphQL models describe the public API, while Prisma models describe database
storage. For example, the stored user includes a password hash, but `UserModel`
exposes only `id`, `name`, `email`, and `createdAt`.

Application errors extend `AppError`. Apollo's error formatter exposes their
messages, names, and codes through GraphQL errors. Defined codes include
`INVALID_CREDENTIALS`, `RESOURCE_ALREADY_EXISTS`, and `RESOURCE_NOT_FOUND`.

### :world_map: System Design

The [React frontend](../frontend/README.md) calls the GraphQL backend, which
reads and writes an embedded SQLite database file.

```mermaid
flowchart LR
    Client[Client application]
    subgraph Backend[Node.js backend process]
        Express[Express HTTP server]
        Apollo[Apollo Server and TypeGraphQL]
        Application[Resolvers and services]
        Prisma[Prisma with better-sqlite3 adapter]
        Express --> Apollo --> Application --> Prisma
    end
    Database[(SQLite database file)]
    Client <-->|HTTP /graphql on port 4000| Express
    Prisma <--> Database
```

#### Authentication and request flow

Registration checks for an existing email, hashes the password with bcrypt, and
stores the user. Login checks the stored password hash. Both operations return
the user and an access token valid for **30 minutes**. They also set an HTTP-only
refresh cookie for a session that lasts **two days**. The `refreshSession`
mutation rotates the refresh token, and `logout` revokes the session and clears
the cookie.

For protected operations, send the access token in the HTTP headers:

```http
Authorization: Bearer <access-token>
```

Creating a transaction follows this sequence:

```mermaid
sequenceDiagram
    participant Client
    participant API as GraphQL API
    participant Identity as Context and authentication
    participant Resolver as TransactionResolver
    participant Service as TransactionService
    participant DB as Prisma / SQLite

    Client->>API: createTransaction(data) with Bearer token
    API->>Identity: Verify JWT and check authentication
    Identity->>DB: Load current user with GraphqlUser
    DB-->>Identity: User
    Identity-->>API: Authenticated user
    API->>Resolver: Execute mutation with input and user
    Resolver->>Service: createTransaction(data, user.id)
    Service->>DB: Insert transaction with userId
    DB-->>Service: Created transaction
    Service-->>Resolver: Transaction
    Resolver-->>API: Result
    API-->>Client: Requested GraphQL fields
```

Transaction and category list operations filter by the authenticated user's ID.
Updates and deletions include both the record ID and user ID in database
conditions. The client supplies the record data, and the backend derives
ownership from the authenticated user.

#### Data model

The [Prisma schema](./prisma/schema.prisma) defines five application tables:

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : owns
    USER ||--o{ CATEGORY : owns
    CATEGORY ||--o{ TRANSACTION : classifies
    USER ||--o{ AUTH_SESSION : starts
    AUTH_SESSION ||--o{ REFRESH_TOKEN : issues

    USER {
        string id PK
        string name
        string email UK
        string password
        datetime createdAt
    }
    TRANSACTION {
        string id PK
        string type
        string description
        datetime date
        float amount
        string categoryId FK
        string userId FK
        datetime createdAt
    }
    CATEGORY {
        string id PK
        string title
        string description
        string color
        string icon
        string userId FK
        datetime createdAt
    }
    AUTH_SESSION {
        string id PK
        string userId FK
        datetime createdAt
        datetime expiresAt
        datetime revokedAt
    }
    REFRESH_TOKEN {
        string id PK
        string sessionId FK
        string tokenHash UK
        datetime createdAt
        datetime usedAt
    }
```

IDs are generated as UUIDs. User emails are unique. Transactions and categories
reference their owner through `userId`. Transactions also reference a category
through `categoryId`. The API requires that category to belong to the transaction
owner. Deleting a category deletes its associated transactions. Transaction
types are restricted to `income` and `expense`. Category colors and icons also
have predefined enum values.

#### Current scope and design considerations

- **Amounts:** transaction amounts use `Float`. Exact monetary arithmetic would
  require an explicit precision strategy, such as integer minor units.
- **Profile access:** `getUser(id)` allows an authenticated caller to look up
  the profile for a supplied user ID.
- **Validation:** GraphQL enforces schema types and required inputs. Additional
  input validation through TypeGraphQL is disabled with `validate: false`.
- **Listing and nested fields:** both lists are paginated. The transaction list
  supports filters for description, type, category, and date range. Requesting
  the nested `user` field performs a separate lookup for each record.
- **Runtime topology:** the implementation uses an embedded database and one
  backend process. Multiple instances sharing data would need a database and
  storage strategy. Caching, queues, background workers, and production deployment
  configuration are not included in the current application.

### :wrench: Techs | Tools | Resources

This project was developed using mainly the following resources:

- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- [dotenv](https://github.com/motdotla/dotenv)
- [ESLint](https://eslint.org/)
- [Express](https://expressjs.com/)
- [GraphQL](https://graphql.org/)
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)
- [Node.js](https://nodejs.org/)
- [Prettier](https://prettier.io/)
- [Prisma ORM](https://www.prisma.io/)
- [SQLite](https://sqlite.org/)
- [tsx](https://tsx.is/)
- [TypeGraphQL](https://typegraphql.com/)
- [TypeScript](https://www.typescriptlang.org/)

### :memo: License

The backend is licensed under the [MIT License](../LICENSE).

---

Developed by [Bela Ferreira](https://github.com/belapferreira) :blue_heart:

Contact: [LinkedIn](https://www.linkedin.com/in/belapferreira) :blush:
