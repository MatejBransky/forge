# State machines and visual logic proofs

Status: **draft policy** · Version 0.2 · Decision thread: [ADR-0019](https://github.com/MatejBransky/forge/discussions/25)

## Why

Most of the product is behaviour, not rendering: tool modes, gestures,
selection, panels, AI sessions, approvals, imports, solver jobs and navigation.
Those behaviours should be explicit, inspectable and testable. Prose is not
enough; every discussion, issue and pull request must carry a visual artifact
that can be opened and tested in Stately Studio or an equivalent viewer.

## Scope

Use a state machine for **stateful behaviour**:

- app boot, project lifecycle, save/open, migration
- workspace and shell navigation
- tool modes: select, wall, dimension, furniture placement
- gestures: idle → press → drag → preview → commit/cancel
- panels, dialogs, bottom sheets and mobile layouts
- command approval and rule gates
- AI session: plan → propose → approve → apply → verify
- import/export and solver jobs
- drawing sheet workflows

Do **not** wrap pure logic in machines:

- geometry algorithms, offsets, intersections, booleans
- constraint solving and diagnostics
- validation rules and data transforms
- formatting and pure calculations

Pure functions stay pure. Machines orchestrate them.

## Architecture

```text
UI event / AI event / script event
        │
        ▼
XState machine (behaviour, guards, effects)
        │  commands / queries
        ▼
Command bus + document + Effect services
        │
        ▼
Geometry · constraints · storage · render · rules
```

Machines are **controllers**. They hold ephemeral interaction state — draft
points, hover, open panel, pending approval — and emit commands/queries. They
must not duplicate the document.

## Runtime

- XState v6 beta with `@xstate/effect` behind the `@utilize/machines` adapter.
  This is the accepted choice; there is no v5 fallback.
- Effect services own IO, clocks, tracing and resource lifetime.
- Pin exact versions; the integration is experimental but intentional.
- Right-size the model: complex stateful behaviour becomes a machine; simple,
  linear code stays as it is. We do not wrap every function in a machine.
- Machine source is TypeScript, co-located with its module:
  `packages/core-2d/src/machines/select.machine.ts`,
  `modules/bim/src/machines/wall-tool.machine.ts`.

## Stately workflow

1. Stately Studio imports the repository or a single machine file.
2. `statelyai open <file>` edits the diagram and writes TypeScript back.
3. `statelyai push` / `pull` keep a linked Studio project in sync.
4. `statelyai diff <file> <machine-id> --fail-on-changes` gates semantics in CI.
5. `@statelyai/sdk` embeds the editor and inspector in a dev-only Logic panel.
6. Every machine has an `@statelyai` id when linked.

### Linking a machine in a PR or issue

Stately can open a machine directly from a GitHub file:

```text
https://github.stately.ai/<owner>/<repo>/blob/<branch-or-sha>/<path>
```

For a PR, use the head SHA so the link is stable. Stately documents that the
import works for files in any branch, private/public repository and pull
request. This is the primary review link.

### When Stately access is not available

A Stately account/GitHub access may be required. The fallback is a **static
machine gallery** on GitHub Pages or Vercel, built from the same machine source
at build time. It can show Mermaid/SVG or a read-only `@statelyai/sdk` viewer.
This is a spike in M0, not a committed per-machine documentation set.

## Required visual proof in a discussion, issue or PR

Visual artefacts belong to the discussion/issue/PR, not to a permanent
per-machine docs folder. The codebase holds machine source and only stable
architecture-level diagrams. This avoids stale generated docs.

Use this block:

```md
## Logic
- Machine: `WallTool`
- Source: `modules/bim/src/machines/wall-tool.machine.ts`
- Stately: https://github.stately.ai/MatejBransky/forge/blob/<head-sha>/modules/bim/src/machines/wall-tool.machine.ts
- Diagram: Mermaid or screenshot attached to this issue/PR
- Scenarios: first point, chain, close room, cancel, invalid snap
- Tests: `pnpm machines:test --filter wall-tool`
```

For a PR add:

- before/after diagram or a semantic diff
- a short recording of the interaction
- the test paths that cover the changed states
- confirmation that the document was not duplicated in machine context
- confirmation that no generated per-machine diagram was committed

## CI

- `statelyai scan` — every machine is discoverable.
- `statelyai diff ... --fail-on-changes` — local source vs Studio semantics.
- `machines:check` — compile machines and check the Stately links.
- `machines:test` — model-based tests for reachable states, guards, terminal
  states, cancellation and error paths.
- Playwright/browser tests drive the real UI and assert machine snapshots.
- A PR comment publishes the generated Mermaid diagram and Stately link; nothing
  generated is committed to the docs tree.

## Example: wall tool

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Drawing: activate(W)
    Drawing --> Drawing: click(point)
    Drawing --> Drawing: move(cursor)
    Drawing --> Drawing: backspace()
    Drawing --> Committed: enter / close
    Drawing --> Cancelled: escape
    Committed --> Idle: reset
    Cancelled --> Idle: reset
    Drawing --> Error: invalid geometry
    Error --> Drawing: retry
    Error --> Idle: cancel
```

The machine does not own the wall. On commit it sends `AddWall`/`AddWalls` and
the command bus updates the document.

## Open questions

- Is XState v6 beta + `@xstate/effect` acceptable as the production bet?
- Which model-based testing package works with v6?
- Stately project visibility, API key and CI secret policy?
- Commit generated diagrams, post PR comments, or both?
- Which machine context is allowed before it duplicates document state?
- Do custom modules ship their own Studio project or share one?
