# Architecture Context

## Stack

| Layer            | Technology              | Role                                                           |
| ---------------- | ----------------------- | -------------------------------------------------------------- |
| Framework        | Next.js 16 + TypeScript | Component composition an styLIng                               |
| UI               | Tailwind + shadcn/ui    | User identity and route protection                             |
| Auth             | Clerk                   | Relational metadata: projects, collaborators, specs, task runs |
| Database         | Prisma + PostgreSQL     | User identity and route protection                             |
| Canvas           | Liveblocks + reactFlow  | Real-time collaborative canvas, presence and cursors           |
| Background Task  | Trigger.dev             | Durable Al generation workflows                                |
| Artifact Storage | Vercel Blob             | Canvas snapshots and generated Markdown specs                  |

## System Boundaries

- app/api — Authenticated request handlers: input validation, ownership checks,
  task triggering, and persistence.
- Long-running background jobs: Al design generation and spec
  trigger
  generation.
- lib — Shared infrastructure: Prisma client, access control helpers, and utilities.
- components — Ul composition: canvas surfaces, sidebars, dialogs, and
  interactive elements.
- prisma — Database schema and generated client output.
- data — Legacy local directory. Not used for new artifacts.

## Storage Model

- Database: metadata, ownership, relationships, and task run records.
- Vercel Blob: generated artifacts — canvas snapshots at
- and specs at specs/{projectId}/{specId}.md .
- Project records, spec records, and task run records belong in PostgreSQL.
- Canvas content and Markdown output are stored in and retrieved from Vercel
  Blob.
- The blob URL is stored in the database ( canvasJsonPath , filePath ) as the
  reference to the artifact.

## Auth and Collabration Model

• Every project has a single owner (Clerk user ID).
• Projects can include additional collaborators.
• Only authenticated users can access protected routes.
• Only the owner or a collaborator can mutate project resources.
• Liveblocks room tokens are issued only after verifying project membership.

## start system design

-Prebuilt templates are static canvas snapshots stored in the codebase.
-Templates are loaded into the active Liveblocks room when a user imports one.
-Import can occur on canvas creation or from within the editor at any time.
-Template data follows the same node/edge schema as user-created canvas project in database

## Invariant

1 . Request handlers do not run long-lived Al work — that belongs in background
tasks. 2. Metadata and large generated artifacts are stored in separate layers. 3. Auth and ownership are enforced at every mutation boundary. 4. Client components are used only where browser interactivity or real-time state
requires them. 5. The canvas schema must remain consistent between user-created content and
imported templates.
